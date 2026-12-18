/*!
 * magic-cards-action  (v2026.12.0) – part of the Magic Cards bundle
 * Helper for the "Call service" action (Magic Cards).
 *   1) pick a domain and a service – the list is loaded from Home Assistant (hass.services)
 *   2) the helper offers all service fields (name, description, required, type by selector: yes/no, number, select, entity, text, JSON…)
 *   3) each field can be a fixed value, the value of a Select object, a state or an entity attribute, JSON or a custom template [[[ ]]]
 * Template values are determined only at click time – the card evaluates the templates in the data when the action runs.
 *
 * Usage:  McdActionHelper.open({
 *   parent,      // the element the <dialog> is inserted into (e.g. the editor's shadowRoot)
 *   hass,        // the hass object
 *   service,     // e.g. 'media_player.play_media' (may be empty)
 *   data,        // the saved action data
 *   selects,     // [{ id, name, entity, pairs: [[value, name], …] }] – Select objects on the card
 *   entity,      // the object entity (for "state / attribute" without its own entity, the preview and the domain on top)
 *   target,      // the saved action target { entity_id } (empty = inherited entity); also used for the TEST
 *   onApply(data, service, target) })   // target = { entity_id } or null (inherited entity)

 */
(() => {
  'use strict';
  const VERSION = '2026.12.359';
  if (window.McdActionHelper && window.McdActionHelper.version === VERSION) return;
  const h = (tag, a, ...kids) => {
    const e = document.createElement(tag);
    Object.entries(a || {}).forEach(([k, v]) => {
      if (v == null || v === false) return;
      if (k === 'class') e.className = v; else if (k === 'style') e.style.cssText = v;
      else if (k.startsWith('on') && typeof v === 'function') e.addEventListener(k.slice(2), v);
      else if (k === 'value') e.value = v; else if (k === 'selected' || k === 'checked') e[k] = !!v; else e.setAttribute(k, v);
    });
    kids.flat(Infinity).forEach((c) => { if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(String(c))); });
    return e;
  };
  const J = (v) => JSON.stringify(v);
  const DYN_RE = /^\s*\[\[\[([\s\S]*)\]\]\]\s*$/;
  /* the same evaluation as in the card (a preview of what is sent) */
  function actData(d, hass, eid) {
    const st = (hass && hass.states) || {}, ent = eid ? st[eid] : undefined;
    const ev = (v) => {
      if (typeof v === 'string') { const m = DYN_RE.exec(v); if (!m) return v; let b = m[1]; if (!/\breturn\b/.test(b)) b = 'return (' + b + ');'; try { return new Function('states', 'entity', 'hass', 'user', b)(st, ent, hass || { states: {} }, hass && hass.user); } catch (e) { return ''; } }
      if (Array.isArray(v)) return v.map(ev);
      if (v && typeof v === 'object') { const r = {}; Object.keys(v).forEach((k) => { r[k] = ev(v[k]); }); return r; }
      return v;
    };
    return ev(d);
  }
  /* service fields from hass.services (also nested sections, e.g. "advanced_fields"); the "media" field is only a UI selector – the service wants media_content_id + media_content_type */
  function svcFields(hass, svc) {
    const [d, s] = String(svc || '').split('.'), def = (((hass && hass.services) || {})[d] || {})[s];
    const out = [];
    const add = (fs) => Object.keys(fs || {}).forEach((k) => {
      const f = fs[k] || {};
      if (f.fields && !f.selector) { add(f.fields); return; }
      if (/^(entity_id|device_id|area_id|floor_id|label_id)$/.test(k)) return;
      if (k === 'media') {
        out.push({ k: 'media_content_id', name: 'Content ID (media_content_id)', description: 'Media URL or ID, e.g. a link to a radio stream.', required: !!f.required, selector: { text: {} } });
        out.push({ k: 'media_content_type', name: 'Content type (media_content_type)', description: 'e.g. music, url, playlist, video', required: !!f.required, selector: { text: {} }, example: 'music' });
        return;
      }
      out.push({ k, name: f.name || k, description: f.description || '', required: !!f.required, selector: f.selector || {}, example: f.example, def: f.default });
    });
    add(def && def.fields);
    return { def, fields: out };
  }
  const selType = (sel) => { const t = Object.keys(sel || {})[0] || 'text'; return t; };
  const exTxt = (v) => (v === undefined || v === null ? '' : typeof v === 'string' ? v : J(v));
  /* styles (in the editor's shadow root its own ones also apply) */
  const CSS = `dialog::backdrop{background:rgba(0,0,0,.5)}
.ah{font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ah .tb{font:inherit;font-size:13px;cursor:pointer;border:1px solid var(--divider-color,#ccc);background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);border-radius:8px;padding:5px 10px;display:inline-flex;align-items:center;gap:4px}
.ah .tb.danger{color:var(--error-color,#db4437)}.ah .tb.pri{background:var(--primary-color,#03a9f4);color:#fff;border-color:transparent}
.ah .hint{font-size:12px;color:var(--secondary-text-color,#727272);line-height:1.4}
.ah input,.ah select,.ah textarea{font:inherit;font-size:14px;padding:6px 8px;border:1px solid var(--divider-color,#ccc);border-radius:8px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);box-sizing:border-box;width:100%;min-width:0}
.ah textarea{font:12px/1.4 ui-monospace,Consolas,monospace;min-height:38px;resize:vertical}
.ah ha-icon{--mdc-icon-size:16px}
.ah .svc{display:grid;grid-template-columns:1fr 1.6fr;gap:8px;margin:8px 0}
.ah .row{display:grid;grid-template-columns:minmax(120px,1fr) minmax(140px,1fr) 2fr auto;gap:6px;align-items:start;padding:6px 0;border-top:1px solid var(--divider-color,rgba(127,127,127,.25))}
.ah .row .k{font-size:13px;font-weight:500;word-break:break-word}.ah .row .k small{display:block;font-weight:400;font-size:11px;color:var(--secondary-text-color,#727272)}
.ah .row .k .req{color:var(--error-color,#db4437)}
.ah .lab{font-size:12px;color:var(--secondary-text-color,#727272);margin-bottom:2px}
.ah pre{font-size:12px;background:var(--secondary-background-color,#f5f5f5);padding:8px;border-radius:8px;white-space:pre-wrap;margin:10px 0 0}
.ah .warn{color:var(--error-color,#db4437);font-size:12px;margin-top:6px}
@media (max-width:560px){.ah .row{grid-template-columns:1fr 1fr}.ah .svc{grid-template-columns:1fr}}`;
  const KINDS = [['text', 'fixed value'], ['sel', 'value of the Select object'], ['state', 'entity state'], ['attr', 'entity attribute'], ['tog', 'switch by entity state (toggle)'], ['json', 'JSON (list, object)'], ['raw', 'custom template [[[ ]]]']];

  /* ───── simple YAML (writing and reading an action in the Home Assistant format) ───── */
  const yq = (s) => {
    s = String(s);
    if (s === '' || /^[\s]|[\s]$|^[-?:,\[\]{}#&*!|>'"%@`]|: | #|^(true|false|yes|no|on|off|null|~)$/i.test(s) || /^-?\d+(\.\d+)?$/.test(s) || /\n/.test(s)) return JSON.stringify(s);
    return s;
  };
  function yDump(v, ind) {
    ind = ind || '';
    if (Array.isArray(v)) { if (!v.length) return '[]'; return v.map((x) => ind + '- ' + (x && typeof x === 'object' ? yDump(x, ind + '  ').replace(/^\s+/, '') : yScalar(x))).join('\n'); }
    if (v && typeof v === 'object') {
      const ks = Object.keys(v); if (!ks.length) return '{}';
      return ks.map((k) => { const x = v[k]; if (x && typeof x === 'object' && (Array.isArray(x) ? x.length : Object.keys(x).length)) return ind + yq(k) + ':\n' + yDump(x, ind + '  '); return ind + yq(k) + ': ' + (x && typeof x === 'object' ? (Array.isArray(x) ? '[]' : '{}') : yScalar(x)); }).join('\n');
    }
    return ind + yScalar(v);
  }
  const yScalar = (x) => (x === null || x === undefined ? 'null' : typeof x === 'string' ? yq(x) : String(x));
  function yVal(s) {
    s = s.trim();
    if (s === '' || s === '~' || s === 'null') return null;
    if (/^"/.test(s)) { try { return JSON.parse(s); } catch (e) { return s.slice(1, -1); } }
    if (/^'/.test(s)) return s.slice(1, -1).replace(/''/g, "'");
    if (/^(true|false)$/i.test(s)) return /^true$/i.test(s);
    if (/^-?\d+(\.\d+)?$/.test(s)) return parseFloat(s);
    if (/^[[{]/.test(s)) {
      try { return JSON.parse(s); } catch (e) { /* */ }
      try { return JSON.parse(s.replace(/([{,]\s*)([A-Za-z_][\w.-]*)\s*:/g, '$1"$2":').replace(/:\s*([A-Za-z_][^,}\]]*?)\s*([,}\]])/g, (m, a, b) => ': ' + (/^(true|false|null)$/.test(a) ? a : JSON.stringify(a)) + b).replace(/\[\s*([^\]"{[]+)\]/g, (m, a) => '[' + a.split(',').map((x) => x.trim()).map((x) => (/^-?\d+(\.\d+)?$|^(true|false|null)$/.test(x) ? x : JSON.stringify(x))).join(',') + ']')); } catch (e) { /* */ }
    }
    return s.replace(/\s+#.*$/, '');
  }
  function yParse(txt) {
    const L = String(txt || '').replace(/\t/g, '  ').split(/\r?\n/).map((l) => ({ i: l.search(/\S/), t: l.trim(), raw: l })).filter((l) => l.i >= 0 && !/^#/.test(l.t) && l.t !== '---');
    let p = 0;
    const block = (ind) => {
      if (p >= L.length) return null;
      if (L[p].t.startsWith('- ') || L[p].t === '-') {
        const arr = [];
        while (p < L.length && L[p].i === ind && (L[p].t.startsWith('- ') || L[p].t === '-')) {
          const rest = L[p].t.slice(1).trim(), ci = L[p].i + 2;
          if (!rest) { p++; arr.push(p < L.length && L[p].i > ind ? block(L[p].i) : null); continue; }
          if (/^[^"'[{][^:]*:(\s|$)/.test(rest) || /^["'][^"']+["']\s*:(\s|$)/.test(rest)) { L[p] = { i: ci, t: rest }; arr.push(block(ci)); }
          else { p++; arr.push(yVal(rest)); }
        }
        return arr;
      }
      const obj = {};
      while (p < L.length && L[p].i === ind) {
        const m = /^("[^"]*"|'[^']*'|[^:]+?)\s*:(?:\s+(.*))?$/.exec(L[p].t);
        if (!m) { p++; continue; }
        const k = yVal(m[1]), v = m[2] == null ? '' : m[2]; p++;
        if (/^[>|][-+]?$/.test(v.trim())) {
          const fold = v.trim()[0] === '>', parts = []; let bi = -1;
          while (p < L.length && (L[p].i > ind)) { if (bi < 0) bi = L[p].i; parts.push(L[p].t); p++; }
          obj[k] = fold ? parts.join(' ') : parts.join('\n');
        } else if (v.trim() === '') obj[k] = p < L.length && (L[p].i > ind || (L[p].i === ind && L[p].t.startsWith('- '))) ? block(L[p].i) : null;
        else obj[k] = yVal(v);
      }
      return obj;
    };
    return L.length ? block(L[0].i) : {};
  }
  function open(opts) {
    opts = opts || {};
    const parent = opts.parent || document.body, hass = opts.hass || { states: {}, services: {} }, apply = opts.onApply || (() => {});
    const sels = opts.selects || [], SEL = () => window.__mcdSel || {};
    let svc = opts.service || '';
    /* target entity: empty = the inherited entity of the object / card */
    const t0 = opts.target && opts.target.entity_id; let tgtEnt = Array.isArray(t0) ? t0.join(', ') : (t0 || '');
    const tgtObj = () => { const v = String(tgtEnt || '').trim(); if (!v) return undefined; return { entity_id: /,/.test(v) && !/^\s*\[\[\[/.test(v) ? v.split(',').map((x) => x.trim()).filter(Boolean) : v }; };
    /* domains of the entered entities – only the usable services are offered for them */
    const tgtDoms = () => { const v = String(tgtEnt || '').trim(); if (!v || /^\s*\[\[\[/.test(v)) return []; return [...new Set(v.split(',').map((x) => x.trim().split('.')[0]).filter((x) => x && hass.states && Object.keys(hass.states).some((id) => id.startsWith(x + '.'))))]; };
    const svcOk = (d, s) => {
      const D = tgtDoms(); if (!D.length) return true;
      if (D.includes(d)) return true;
      const tg = ((((hass.services || {})[d] || {})[s] || {}).target || {}).entity; if (!tg) return false;
      const doms = [].concat(tg).flatMap((x) => [].concat((x && x.domain) || []));
      return !doms.length ? d === 'homeassistant' : D.every((x) => doms.includes(x));
    };
    const entDom = String(opts.entity || '').split('.')[0];
    const uid = 'ah' + Math.random().toString(36).slice(2, 8);
    /* row: { k, kind, v, oid, ent, attr, f (field description), opt (unfilled service field) } */
    const parse = (k, v, f) => {
      if (typeof v === 'string') {
        const m = /\/\*dv:([\s\S]*?)\*\//.exec(v); if (m) { try { return Object.assign({ k, f }, JSON.parse(m[1])); } catch (e) { /* */ } }
        if (DYN_RE.test(v)) return { k, f, kind: 'raw', v };
        return { k, f, kind: 'text', v };
      }
      /* a known service field (yes/no, number…) stays as a fixed value with its own control; an unknown one as JSON */
      if (f && (typeof v === 'boolean' || typeof v === 'number')) return { k, f, kind: 'text', v: String(v) };
      return { k, f, kind: 'json', v: J(v) };
    };
    let info = svcFields(hass, svc), rows = [];
    const data0 = opts.data || {};
    const fOf = (k) => info.fields.find((x) => x.k === k);
    rows = Object.keys(data0).filter((k) => !(k === 'media' && data0.media_content_id !== undefined)).map((k) => { const kk = k === 'media' ? 'media_content_id' : k; return parse(kk, data0[k], fOf(kk)); });
    /* on first open all service fields are offered (unfilled ones are not sent) */
    const fillFields = () => info.fields.forEach((f) => { if (!rows.some((r) => r.k === f.k)) rows.push({ k: f.k, f, kind: 'text', v: '', opt: true }); });
    if (!rows.length) fillFields();
    const selVal = (oid) => {
      const q = sels.find((x) => x.id === oid); if (!q) return '';
      if (q.entity && !DYN_RE.test(q.entity)) { const st = hass.states && hass.states[q.entity], v = st ? String(st.state) : ''; const p = (q.pairs || []).find(([, n]) => n === v); return p ? p[0] : v; }
      return SEL()[oid] || '';
    };
    const gen = (r) => {
      const meta = '/*dv:' + J({ kind: r.kind, oid: r.oid, ent: r.ent, attr: r.attr, tsv: r.tsv, ta: r.ta, tb: r.tb }).replace(/\*\//g, '* /') + '*/';
      if (r.kind === 'sel') {
        const q = sels.find((x) => x.id === r.oid);
        if (q && q.entity && !DYN_RE.test(q.entity)) {
          const V = {}; (q.pairs || []).forEach(([v, n]) => { if (n !== v) V[n] = v; });
          return Object.keys(V).length ? `[[[ ${meta} const s = String(states[${J(q.entity)}]?.state ?? ''); const V = ${J(V)}; return V[s] ?? s; ]]]` : `[[[ ${meta} return String(states[${J(q.entity)}]?.state ?? ''); ]]]`;
        }
        return `[[[ ${meta} return String((window.__mcdSel || {})[${J(r.oid || '')}] ?? ''); ]]]`;
      }
      if (r.kind === 'tog') return `[[[ ${meta} return String(${r.ent ? `states[${J(r.ent)}]` : 'entity'}?.state ?? '') === ${J(String(r.tsv ?? ''))} ? ${J(String(r.ta ?? ''))} : ${J(String(r.tb ?? ''))}; ]]]`;
      if (r.kind === 'state') return `[[[ ${meta} return ${r.ent ? `states[${J(r.ent)}]` : 'entity'}?.state ?? ''; ]]]`;
      if (r.kind === 'attr') return `[[[ ${meta} return ${r.ent ? `states[${J(r.ent)}]` : 'entity'}?.attributes?.[${J(r.attr || '')}] ?? ''; ]]]`;
      if (r.kind === 'json') { try { return JSON.parse(r.v); } catch (e) { return r.v; } }
      if (r.kind === 'text') {
        const t = String(r.v == null ? '' : r.v), tt = t.trim().toLowerCase(), ty = selType(r.f && r.f.selector);
        if (tt === 'true' || tt === 'false') return tt === 'true';
        if (ty === 'number' || (ty !== 'text' && /^-?\d+(\.\d+)?$/.test(t.trim()))) { const n = parseFloat(t); return isNaN(n) ? t : n; }
        if ((ty === 'object' || ty === 'color_rgb') && /^[[{]/.test(t.trim())) { try { return JSON.parse(t); } catch (e) { /* */ } }
        return t;
      }
      return r.v;
    };
    /* an empty fixed value is not sent */
    const filled = (r) => String(r.k || '').trim() && !(r.kind === 'tog' && String(r.ta ?? '') === '' && String(r.tb ?? '') === '') && !(r.kind === 'text' && String(r.v == null ? '' : r.v) === '');
    const build = () => { const d = {}; rows.forEach((r) => { if (filled(r)) d[r.k.trim()] = gen(r); }); return d; };

    const dlg = h('dialog', { class: 'ah', style: 'padding:0;border:0;border-radius:14px;max-width:min(820px,96vw);width:100%;max-height:92vh;overflow:auto;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);box-shadow:0 10px 40px rgba(0,0,0,.4)' });
    const body = h('div', { style: 'padding:14px 16px' });
    const close = () => { try { dlg.close(); } catch (e) { /* */ } dlg.remove(); };
    const pre = h('pre'), warn = h('div', { class: 'warn' });
    /* TEST: calls the service with the current data (saves nothing) and prints the result */
    const tres = h('span', { style: 'margin-right:auto;font-size:13px' });
    const testB = h('button', { class: 'tb', title: 'Call the service now – without saving', onclick: async () => {
      const [d, s] = String(svc || '').split('.');
      if (!d || !s) { tres.style.color = 'var(--error-color,#db4437)'; tres.textContent = '✗ Pick a service.'; return; }
      if (!hass || typeof hass.callService !== 'function') { tres.style.color = 'var(--error-color,#db4437)'; tres.textContent = '✗ The test works only in Home Assistant.'; return; }
      const data = actData(build(), hass, opts.entity), tg = tgtObj() ? actData(tgtObj(), hass, opts.entity) : (opts.entity ? { entity_id: opts.entity } : undefined);
      tres.style.color = ''; tres.textContent = '… sending'; testB.disabled = true;
      try { await hass.callService(d, s, data, tg); tres.style.color = 'var(--success-color,#43a047)'; tres.textContent = '✓ OK – the action ran' + (tg && tg.entity_id ? ' (' + [].concat(tg.entity_id).join(', ') + ')' : ''); }
      catch (e) { tres.style.color = 'var(--error-color,#db4437)'; tres.textContent = '✗ Error: ' + ((e && (e.message || e.code)) || String(e)); }
      finally { testB.disabled = false; }
    } }, h('ha-icon', { icon: 'mdi:play-circle-outline' }), 'TEST');
    /* action YAML as in Home Assistant (Developer tools → Actions): it is generated, or it can be pasted and loaded */
    let yEval = true, yEdit = false;
    const yTa = h('textarea', { spellcheck: 'false', style: 'min-height:130px' });
    const yMsg = h('span', { class: 'hint', style: 'margin-left:auto' });
    const yamlOf = () => {
      const d = build(), o = { action: /\.\w/.test(svc) ? svc : '' }, tg = tgtObj() || (opts.entity ? { entity_id: opts.entity } : null);
      if (tg) o.target = yEval ? actData(tg, hass, opts.entity) : tg;
      if (Object.keys(d).length) o.data = yEval ? actData(d, hass, opts.entity) : d;
      return yDump(o);
    };
    yTa.addEventListener('input', () => { yEdit = true; yMsg.textContent = 'edited – click “Load from YAML”'; });
    const yLoad = () => {
      let o; try { o = yParse(yTa.value); } catch (e) { yMsg.textContent = '✗ The YAML cannot be read: ' + e.message; return; }
      if (!o || typeof o !== 'object' || Array.isArray(o)) { yMsg.textContent = '✗ Waiting for an action (action:, target:, data:)'; return; }
      const act = o.action || o.service || o.perform_action, hasAct = typeof act === 'string';
      const data = hasAct || o.data || o.target ? (o.data || o.service_data || {}) : o;
      if (hasAct) { svc = act.trim(); info = svcFields(hass, svc); }
      const te = o.target && o.target.entity_id !== undefined ? o.target.entity_id : (o.entity_id !== undefined && hasAct ? o.entity_id : undefined);
      if (te !== undefined) tgtEnt = [].concat(te).join(', ');
      else if (hasAct && !o.target) tgtEnt = '';
      rows = Object.keys(data || {}).map((k) => parse(k, data[k], fOf(k)));
      if (!rows.length) fillFields();
      yEdit = false; draw(); yMsg.textContent = '✓ loaded from YAML';
    };
    const yBox = h('details', { style: 'margin-top:10px' }, h('summary', { style: 'cursor:pointer;font-size:14px;font-weight:500' }, 'YAML (as in Home Assistant)'),
      h('div', { class: 'hint', style: 'margin:4px 0' }, 'Action notation for Developer tools → Actions, automations and scripts. You can paste YAML from Home Assistant here and load it into the helper.'),
      h('label', { class: 'hint', style: 'display:inline-flex;gap:6px;align-items:center;cursor:pointer;margin-bottom:4px' }, (() => { const c = h('input', { type: 'checkbox', checked: yEval, style: 'width:auto' }); c.addEventListener('change', () => { yEval = c.checked; yEdit = false; prev(); }); return c; })(), 'current values (without card templates) – for use directly in HA'),
      yTa,
      h('div', { style: 'display:flex;gap:8px;align-items:center;margin-top:6px;flex-wrap:wrap' },
        h('button', { class: 'tb', onclick: yLoad }, h('ha-icon', { icon: 'mdi:file-import-outline' }), 'Load from YAML'),
        h('button', { class: 'tb', onclick: () => { yEdit = false; yMsg.textContent = ''; prev(); } }, 'Restore from the builder'),
        h('button', { class: 'tb', onclick: async () => { try { await navigator.clipboard.writeText(yTa.value); yMsg.textContent = '✓ copied'; } catch (e) { yTa.select(); document.execCommand('copy'); yMsg.textContent = '✓ copied'; } } }, h('ha-icon', { icon: 'mdi:content-copy' }), 'Copy'), yMsg));
    const prev = () => {
      const d = build();
      if (!yEdit) { try { yTa.value = yamlOf(); } catch (e) { /* */ } }
      try { pre.textContent = 'On click the following is now sent (' + (svc || 'no service') + ' → ' + [].concat((tgtObj() || {}).entity_id || opts.entity || '(no entity)').join(', ') + '):\n' + JSON.stringify(actData(d, hass, opts.entity), null, 2); } catch (e) { /* */ }
      const miss = info.fields.filter((f) => f.required && !rows.some((r) => r.k === f.k && filled(r))).map((f) => f.k);
      const svcOk = !svc || /\.$/.test(svc) || !!info.def;
      warn.textContent = (/\.$/.test(svc) ? 'Pick a service. ' : '') + (!svcOk ? 'Service “' + svc + '” does not exist in Home Assistant. ' : '') + (miss.length ? 'Required fields without a value: ' + miss.join(', ') + '.' : '')
        + (d.enqueue !== undefined && d.announce !== undefined ? ' The enqueue and announce fields cannot be sent together.' : '');
    };
    const inp = (val, ph, fn, list, type) => { const x = h('input', { type: type || 'text', value: val == null ? '' : val, placeholder: ph || '', list: list || null }); x.addEventListener('input', () => { fn(x.value); prev(); }); return x; };
    const sel = (opts2, cur, fn) => { const x = h('select', {}, opts2.map(([v, l]) => h('option', { value: v, selected: String(cur) === String(v) }, l))); x.addEventListener('change', () => { fn(x.value); prev(); }); return x; };
    const entList = h('datalist', { id: uid + '-ent' }, Object.keys(hass.states || {}).sort().map((i) => h('option', { value: i })));
    /* fixed value editor by field type (selector) */
    const fixedEd = (r) => {
      const f = r.f || {}, s = f.selector || {}, ty = selType(s), o = s[ty] || {}, ph = f.example !== undefined ? 'e.g. ' + exTxt(f.example) : (f.def !== undefined ? 'default: ' + exTxt(f.def) : 'hodnota');
      if (ty === 'boolean') return sel([['', '(do not send)'], ['true', 'yes (true)'], ['false', 'no (false)']], r.v || '', (v) => { r.v = v; });
      if (ty === 'select' && Array.isArray(o.options)) {
        const op = o.options.map((x) => (x && typeof x === 'object' ? [String(x.value), x.label || String(x.value)] : [String(x), String(x)]));
        if (o.custom_value) { const dl = h('datalist', { id: uid + '-o-' + r.k }, op.map(([v, l]) => h('option', { value: v, label: l }))); return h('div', {}, inp(r.v, ph, (v) => { r.v = v; }, uid + '-o-' + r.k), dl); }
        return sel([['', '(do not send)'], ...op], r.v || '', (v) => { r.v = v; });
      }
      if (ty === 'number') { const x = inp(r.v, ph + (o.min !== undefined || o.max !== undefined ? ' (' + (o.min ?? '') + '–' + (o.max ?? '') + (o.unit_of_measurement ? ' ' + o.unit_of_measurement : '') + ')' : ''), (v) => { r.v = v; }, null, 'number'); if (o.min !== undefined) x.min = o.min; if (o.max !== undefined) x.max = o.max; x.step = o.step === 'any' || !o.step ? 'any' : o.step; return x; }
      if (ty === 'entity') return inp(r.v, 'entity', (v) => { r.v = v.trim(); }, uid + '-ent');
      if (ty === 'object' || ty === 'color_rgb') { const t = h('textarea', { placeholder: ph }); t.value = r.v || ''; t.addEventListener('input', () => { r.v = t.value; prev(); }); return t; }
      if (ty === 'time') return inp(r.v, 'HH:MM:SS', (v) => { r.v = v; }, null, 'time');
      return inp(r.v, ph, (v) => { r.v = v; });
    };
    /* options offered for the watched entity: hvac_modes, options (select), or its current state */
    const togOpts = (r) => { const st = (hass.states || {})[r.ent || opts.entity || '']; const a = (st && st.attributes) || {}; const l = [].concat(a.hvac_modes || [], a.options || [], a.preset_modes || [], a.fan_modes || []); if (st) l.push(st.state); return [...new Set(l.map(String))]; };
    const togDefaults = (r) => {
      if (r.tsv !== undefined || r.ta !== undefined || r.tb !== undefined) return;
      const o = togOpts(r), on = o.find((x) => !['off', 'unavailable', 'unknown'].includes(x));
      r.tsv = 'off'; r.ta = on || 'on'; r.tb = 'off';
    };
    const domains = () => { const td = tgtDoms()[0] || entDom; return Object.keys(hass.services || {}).filter((d) => Object.keys(hass.services[d] || {}).some((s) => svcOk(d, s))).sort((a, b) => (a === td ? -1 : b === td ? 1 : 0) || a.localeCompare(b)); };
    const draw = () => {
      const [cd, cs] = String(svc || '').split('.');
      /* domain and service selection */
      const dSel = h('select', {}, h('option', { value: '' }, '— domain —'), domains().map((d) => h('option', { value: d, selected: d === cd }, d + ' (' + Object.keys(hass.services[d] || {}).filter((s) => svcOk(d, s)).length + ')')));
      const sList = cd && hass.services && hass.services[cd] ? Object.keys(hass.services[cd]).filter((s) => svcOk(cd, s) || s === cs).sort() : [];
      const sSel = h('select', {}, h('option', { value: '' }, cd ? '— service —' : '(pick a domain first)'), sList.map((s) => { const d = hass.services[cd][s] || {}; return h('option', { value: s, selected: s === cs, title: d.description || '' }, s + (d.name && d.name !== s ? ' – ' + d.name : '')); }));
      const setSvc = (nv) => {
        if (nv === svc) return; svc = nv; info = svcFields(hass, svc);
        /* values of fields with the same key stay, the other unfilled fields are replaced by the fields of the new service */
        /* after a service change only the filled fields that the new service also has stay; the others are dropped */
        rows = info.def ? rows.filter((r) => filled(r) && fOf(r.k)).map((r) => Object.assign(r, { f: fOf(r.k), opt: false })) : [];
        fillFields(); draw();
      };
      /* domain change: the fields are reset (the service is picked again; if the domain has a single service, it is picked automatically) */
      dSel.addEventListener('change', () => { const d = dSel.value; const list = d ? Object.keys(hass.services[d] || {}) : []; rows = []; svc = ''; info = svcFields(hass, ''); if (d && list.length === 1) setSvc(d + '.' + list[0]); else { svc = d ? d + '.' : ''; draw(); } });
      sSel.addEventListener('change', () => setSvc(cd + '.' + sSel.value));
      const sd = info.def;
      /* target entity – a list of all entities; after it is set only the services usable for it are offered */
      const tl = h('datalist', { id: uid + '-te' }, Object.keys(hass.states || {}).sort().map((i) => h('option', { value: i, label: ((hass.states[i] || {}).attributes || {}).friendly_name || '' })));
      const tIn = inp(tgtEnt, opts.entity ? 'empty = inherited entity (' + opts.entity + ')' : 'empty = inherited object / card entity', (v) => { tgtEnt = v; }, uid + '-te');
      tIn.addEventListener('change', () => draw());
      const D = tgtDoms();
      const tWrap = h('div', { style: 'margin:8px 0' }, h('div', { class: 'lab' }, 'Target entity (optional)'), h('div', { style: 'display:flex;gap:6px' }, tIn, h('button', { class: 'tb danger', title: 'Clear – the inherited entity is used', onclick: () => { tgtEnt = ''; tIn.value = ''; draw(); } }, '✕')), tl,
        h('div', { class: 'hint' }, D.length ? 'Only services usable for this are offered: ' + D.join(', ') + '.' + (cd && cs && !svcOk(cd, cs) ? ' The selected service does not fit this entity.' : '') : 'Separate multiple entities with a comma. If empty, the action runs on the entity of the object or card (also a dynamic one – by selection). Once an entity is set, only services that can be used on it are offered.'));
      const svcBox = h('div', {},
        h('div', { class: 'svc' }, h('div', {}, h('div', { class: 'lab' }, 'Domain'), dSel), h('div', {}, h('div', { class: 'lab' }, 'Service'), sSel)),
        sd ? h('div', { class: 'hint', style: 'margin:-2px 0 6px' }, [sd.name, sd.description].filter(Boolean).join(' – ')) : null);
      const list = rows.map((r, i) => {
        const f = r.f || fOf(r.k); r.f = f;
        const ks = sel(KINDS, r.kind, (v) => { r.kind = v; r.opt = false; if (v === 'sel' && !r.oid && sels[0]) r.oid = sels[0].id; if (v === 'tog') togDefaults(r); if (v === 'raw' && !DYN_RE.test(r.v || '')) r.v = '[[[ return ""; ]]]'; if (v === 'json' && r.v && !/^[[{"\d-tfn]/.test(r.v)) r.v = J(r.v); draw(); });
        let val;
        if (r.kind === 'sel') { const os = sel(sels.length ? sels.map((q) => [q.id, q.name || q.id]) : [['', '(there is no Select on the card)']], r.oid || '', (v) => { r.oid = v; draw(); }); val = h('div', {}, os, h('div', { class: 'hint' }, 'Now: ' + (selVal(r.oid) || '(nothing selected)'))); }
        else if (r.kind === 'state') val = inp(r.ent, 'empty = object entity', (v) => { r.ent = v.trim(); }, uid + '-ent');
        else if (r.kind === 'tog') {
          togDefaults(r);
          const dl2 = h('datalist', { id: uid + '-tg' + i }, togOpts(r).map((v) => h('option', { value: v })));
          const lab = (t) => h('div', { class: 'lab', style: 'margin-top:4px' }, t);
          val = h('div', {}, lab('Watched entity (empty = the entity of the object / card)'), inp(r.ent, opts.entity || 'entity', (v) => { r.ent = v.trim(); }, uid + '-ent'),
            lab('If its state is'), inp(r.tsv, 'e.g. off', (v) => { r.tsv = v; }, uid + '-tg' + i),
            lab('→ send this value'), inp(r.ta, 'e.g. heat', (v) => { r.ta = v; }, uid + '-tg' + i),
            lab('Otherwise (any other state) → send'), inp(r.tb, 'e.g. off', (v) => { r.tb = v; }, uid + '-tg' + i), dl2,
            h('div', { class: 'hint' }, 'A toggle: ' + (r.tsv ?? '') + ' → ' + (r.ta ?? '') + ', anything else → ' + (r.tb ?? '') + '. Evaluated on every click.'));
        }
        else if (r.kind === 'attr') val = h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:4px' }, inp(r.ent, 'entity (empty = object’s)', (v) => { r.ent = v.trim(); }, uid + '-ent'), inp(r.attr, 'attribute', (v) => { r.attr = v.trim(); }));
        else if (r.kind === 'text') { const ed = fixedEd(r); ed.addEventListener('input', () => { r.opt = false; }); ed.addEventListener('change', () => { r.opt = false; }); val = ed; }
        else { const t = h('textarea', { placeholder: r.kind === 'json' ? '["a", "b"]  or  {"x": 1}' : '[[[ return … ]]]' }); t.value = r.v || ''; t.addEventListener('input', () => { r.v = t.value; prev(); }); val = t; }
        const kEl = f ? h('div', { class: 'k', title: f.description || '' }, f.name !== f.k ? f.name : f.k, f.required ? h('span', { class: 'req' }, ' *') : null, h('small', {}, f.k + (f.description ? ' · ' + f.description : '')))
          : inp(r.k, 'key', (v) => { r.k = v; r.f = fOf(v.trim()); }, uid + '-k');
        return h('div', { class: 'row' }, kEl, ks, val, h('button', { class: 'tb danger', title: 'Remove field', onclick: () => { rows.splice(i, 1); draw(); } }, '✕'));
      });
      const unused = info.fields.filter((f) => !rows.some((r) => r.k === f.k));
      const addSel = h('select', { style: 'width:auto' }, h('option', { value: '' }, '+ Add field…'), unused.map((f) => h('option', { value: f.k }, f.name !== f.k ? f.name + ' (' + f.k + ')' : f.k)), h('option', { value: '__custom' }, 'custom key…'));
      addSel.addEventListener('change', () => { const v = addSel.value; if (!v) return; rows.push(v === '__custom' ? { k: '', kind: 'text', v: '' } : { k: v, f: fOf(v), kind: 'text', v: '' }); draw(); });
      body.replaceChildren(
        h('h3', { style: 'margin:0 0 4px;font-size:17px;font-weight:500' }, 'Action helper'),
        h('div', { class: 'hint' }, 'Pick a domain and a service from Home Assistant. Its fields are offered; each can be a fixed value, a value of the Select object, an entity state or attribute. Templates are evaluated only on click. Fields left empty are not sent.'),
        entList, h('datalist', { id: uid + '-k' }, info.fields.map((f) => h('option', { value: f.k }))),
        tWrap, svcBox, ...list,
        h('div', { style: 'margin-top:8px;display:flex;gap:8px;flex-wrap:wrap' }, addSel),
        warn, pre, yBox,
        h('div', { style: 'display:flex;justify-content:flex-end;align-items:center;gap:8px;margin-top:12px' }, tres, testB, h('button', { class: 'tb', onclick: close }, 'Cancel'),
          h('button', { class: 'tb pri', onclick: () => { const d = build(); close(); apply(d, /\.\w/.test(svc) ? svc : '', tgtObj() || null); } }, 'Use')));
      prev();
    };
    dlg.append(h('style', {}, CSS), body);
    dlg.addEventListener('cancel', (e) => { e.stopPropagation(); close(); });
    dlg.addEventListener('keydown', (e) => e.stopPropagation());
    dlg.addEventListener('mousedown', (e) => { if (e.target === dlg) close(); });
    parent.append(dlg); draw();
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    return { close };
  }
  window.McdActionHelper = { version: VERSION, open, actData, fields: svcFields, yaml: { dump: yDump, parse: yParse } };
  console.info('%c MAGIC-CARDS-ACTION %c ' + VERSION + ' ', 'color:#000;background:#ffa726;font-weight:700', 'color:#ffa726;background:#222');
})();
