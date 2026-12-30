/*!
 * magic-cards-template  (v2026.12.0) – part of the Magic Cards bundle
 * Helper for [[[ ]]] templates – for people who cannot write JavaScript.
 * The user builds a sentence by clicking:
 *      I want to find out  [state / attribute]  of entity  [ … ]
 *      then                [round / multiply / add text / translate values / if … then …]  …
 *      → the result is shown live right away and a ready template  [[[ … ]]]  is prepared
 *
 * The script has no dependencies. It can be used in three ways:
 *   1) functions:  McdTemplateHelper.generate(spec) → template text, McdTemplateHelper.evaluate(spec, hass) → result
 *   2) dialog:     McdTemplateHelper.open({ hass, spec, cardEntity, onApply(js, spec) })
 *                  with mode:'bool' a condition (true / false) is built and with raw:true only the function body without [[[ ]]] is returned
 *   3) element:    <magic-cards-template> (properties hass, value, cardEntity; event "template-changed")
 *   The element is also registered as a card  custom:magic-cards-template  for trying out.

 */
(() => {
  'use strict';
  const VERSION = '2026.12.384';
  if (window.McdTemplateHelper && window.McdTemplateHelper.version === VERSION) return;

  /* ───────────────────────── model ───────────────────────── */
  const J = (v) => JSON.stringify(v);
  const NUM = (v) => { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? 0 : n; };

  /* time: value → remaining seconds (a timestamp = the difference from now, "1 day, 3:20:00" / "27:20:00" = a duration, a number = seconds) */
  const TM_SRC = String.raw`const tm = (x) => { if (typeof x === 'number') return x; const s = String(x == null ? '' : x).trim(); if (s === '') return null; if (/^-?\d+(\.\d+)?$/.test(s)) return parseFloat(s); const m = s.match(/^(?:(\d+)\s*days?,?\s*)?(\d+):(\d{1,2})(?::(\d{1,2}))?$/); if (m) return (+m[1] || 0) * 86400 + (+m[2]) * 3600 + (+m[3]) * 60 + (+m[4] || 0); const t = Date.parse(s); return isNaN(t) ? null : (t - Date.now()) / 1000; };`;
  const tmFn = new Function(TM_SRC + ' return tm;')();
  const dhmsSec = (o) => NUM(o && o.d) * 86400 + NUM(o && o.h) * 3600 + NUM(o && o.m) * 60 + NUM(o && o.s);
  const fmtDur = (sec) => {
    if (sec == null || isNaN(sec)) return '—';
    const neg = sec < 0, a = Math.floor(Math.abs(sec)), d = Math.floor(a / 86400), hh = Math.floor(a % 86400 / 3600), mm = Math.floor(a % 3600 / 60), ss = a % 60;
    return (neg ? '−' : '') + (d ? d + ' d ' : '') + (d || hh ? hh + ' h ' : '') + (d || hh || mm ? mm + ' min ' : '') + ss + ' s';
  };

  /* step types: label = text in the list, fields = fields in the sentence, gen = code lines for the step */
  const STEPS = {
    round: {
      label: 'round',
      fields: [{ k: 'n', t: 'num', def: 1, pre: 'to', post: 'decimal places', min: 0, max: 10 }, { k: 'comma', t: 'chk', def: true, post: 'decimal comma instead of a dot' }],
      gen: (s) => [`{ const n = parseFloat(String(v).replace(',', '.')); if (!isNaN(n)) { v = n.toFixed(${Math.max(0, Math.min(10, Math.round(NUM(s.n))))})${s.comma ? ".replace('.', ',')" : ''}; } }`],
    },
    calc: {
      label: 'calculate',
      fields: [
        { k: 'op', t: 'sel', def: '*', opts: [['+', 'add'], ['-', 'subtract'], ['*', 'multiply by a number'], ['/', 'divide by a number']] },
        { k: 'val', t: 'num', def: 1, step: 'any' },
      ],
      gen: (s) => { const op = ['+', '-', '*', '/'].includes(s.op) ? s.op : '*'; return [`{ const n = parseFloat(String(v).replace(',', '.')); if (!isNaN(n)) { v = parseFloat((n ${op} ${NUM(s.val)}).toPrecision(12)); } }`]; },
    },
    percent: {
      label: 'convert to percent (e.g. brightness 0–255 → %)',
      fields: [{ k: 'max', t: 'num', def: 255, pre: 'a number in the range 0 to', post: '(255 = light brightness) convert to 0–100 %', min: 1, step: 'any' }],
      gen: (s) => [`{ const n = parseFloat(String(v).replace(',', '.')); if (!isNaN(n)) { v = Math.round(n / ${NUM(s.max) || 255} * 100); } }`],
    },
    dur: {
      label: 'seconds → time (e.g. 03:25 or 1:03:25)',
      fields: [
        { k: 'fmt', t: 'sel', def: 'auto', pre: 'format', opts: [['auto', 'm:ss, with hours only when needed (3:25 / 1:03:25)'], ['hms', 'hh:mm:ss (00:03:25)'], ['ms', 'mm:ss, minutes in total (205:09)'], ['custom', 'own pattern (below)']] },
        { k: 'pat', t: 'txt', def: '{hh}:{mm}:{ss}', ph: '{hh}:{mm}:{ss}', pre: 'own pattern  ({hh} {h} hours · {mm} {m} minutes · {ss} {s} seconds · {tm} total minutes)' },
      ],
      gen: (s) => {
        const f = ['auto', 'hms', 'ms', 'custom'].includes(s.fmt) ? s.fmt : 'auto';
        const ex = f === 'hms' ? "p(H) + ':' + p(M) + ':' + p(S)" : f === 'ms' ? "p(Math.floor(a / 60)) + ':' + p(S)" : f === 'custom' ? `${J(String(s.pat == null || s.pat === '' ? '{hh}:{mm}:{ss}' : s.pat))}.replace(/\{(hh|h|mm|m|ss|s|tm)\}/g, (m, k) => ({ hh: p(H), h: H, mm: p(M), m: M, ss: p(S), s: S, tm: Math.floor(a / 60) })[k])` : "H ? H + ':' + p(M) + ':' + p(S) : M + ':' + p(S)";
        return [`{ const n = parseFloat(String(v).replace(',', '.')); if (!isNaN(n)) { const a = Math.max(0, Math.floor(Math.abs(n))), H = Math.floor(a / 3600), M = Math.floor(a % 3600 / 60), S = a % 60, p = (x) => String(x).padStart(2, '0'); v = (n < 0 ? '-' : '') + (${ex}); } }`];
      },
    },
    attrtext: {
      label: 'add text from an attribute',
      fields: [{ k: 'pos', t: 'sel', def: 'after', opts: [['after', 'after the value'], ['before', 'before the value']] }, { k: 'sep', t: 'txt', def: ' / ', ph: 'e.g.  / ', pre: 'separator' },
        { k: 'attr', t: 'attr', def: '', pre: 'attribute' }, { k: 'entity', t: 'ent', def: '', pre: 'entity' }],
      /* e.g. artist / track title from two attributes; an empty entity = the same entity as in step 1 */
      gen: (s) => {
        const E = s.entity ? `states[${J(s.entity)}]` : '__ent', sep = J(String(s.sep == null ? '' : s.sep));
        return [`{ const a = ${E}?.attributes?.[${J(s.attr || '')}]; if (a !== undefined && a !== null && a !== '') v = (v === '' || v == null) ? __esc(String(a)) : ${s.pos === 'before' ? `__esc(String(a)) + ${sep} + String(v)` : `String(v) + ${sep} + __esc(String(a))`}; }`];
      }
    },
    statetext: {
      label: 'add text from the entity state',
      fields: [{ k: 'pos', t: 'sel', def: 'after', opts: [['after', 'after the value'], ['before', 'before the value']] }, { k: 'sep', t: 'txt', def: ' / ', ph: 'e.g.  / ', pre: 'separator' },
        { k: 'entity', t: 'ent', def: '', pre: 'entity state' }],
      /* state of another (or the same) entity; an unavailable / unknown state is left out */
      gen: (s) => {
        const E = s.entity ? `states[${J(s.entity)}]` : '__ent', sep = J(String(s.sep == null ? '' : s.sep));
        return [`{ const a = ${E}?.state; if (a !== undefined && a !== null && a !== '' && a !== 'unavailable' && a !== 'unknown') v = (v === '' || v == null) ? __esc(String(a)) : ${s.pos === 'before' ? `__esc(String(a)) + ${sep} + String(v)` : `String(v) + ${sep} + __esc(String(a))`}; }`];
      }
    },
    prefix: { label: 'add text before the value', fields: [{ k: 'text', t: 'txt', def: '', ph: 'e.g. Temperature: ' }], gen: (s) => [`v = ${J(String(s.text == null ? '' : s.text))} + v;`] },
    suffix: { label: 'add text after the value (e.g. a unit)', fields: [{ k: 'text', t: 'txt', def: ' °C', ph: 'e.g.  °C' }], gen: (s) => [`v = v + ${J(String(s.text == null ? '' : s.text))};`] },
    casing: {
      label: 'change letters',
      fields: [{ k: 'mode', t: 'sel', def: 'upper', opts: [['upper', 'to UPPERCASE'], ['lower', 'to lowercase'], ['first', 'first uppercase, rest lowercase']] }],
      gen: (s) => s.mode === 'lower' ? ['v = String(v).toLowerCase();'] : s.mode === 'first' ? ['v = String(v).charAt(0).toUpperCase() + String(v).slice(1).toLowerCase();'] : ['v = String(v).toUpperCase();'],
    },
    replace: {
      label: 'replace text',
      fields: [{ k: 'from', t: 'txt', def: '', ph: 'text to find', pre: 'text' }, { k: 'to', t: 'txt', def: '', ph: 'replace with', pre: 'replace with' }],
      gen: (s) => s.from ? [`v = String(v).split(${J(String(s.from))}).join(${J(String(s.to == null ? '' : s.to))});`] : [],
    },
    cut: { label: 'shorten text', fields: [{ k: 'n', t: 'num', def: 20, pre: 'to a maximum of', post: 'characters', min: 1 }], gen: (s) => [`v = String(v).slice(0, ${Math.max(1, Math.round(NUM(s.n)))});`] },
    map: {
      label: 'translate values',
      fields: [{ k: 'pairs', t: 'pairs', def: [['on', 'On'], ['off', 'Off']] }],
      gen: (s) => { const m = {}; (s.pairs || []).forEach((p) => { if (p && p[0] !== '' && p[0] != null) m[String(p[0])] = String(p[1] == null ? '' : p[1]); }); return Object.keys(m).length ? [`{ const m = ${J(m)}; if (Object.prototype.hasOwnProperty.call(m, String(v))) v = m[String(v)]; }`] : []; },
    },
    ranges: {
      label: 'text by numeric range',
      fields: [
        { k: 'rows', t: 'ranges', def: [{ from: '', to: '99', text: 'low' }, { from: '100', to: '149', text: 'just right' }, { from: '150', to: '', text: 'too much' }] },
        { k: 'else', t: 'txt', def: '', ph: 'keep the value', pre: 'if no range matches, show' },
      ],
      gen: (s) => {
        const R = (s.rows || []).filter((r) => r && (String(r.from) !== '' || String(r.to) !== '' || String(r.text) !== ''))
          .map((r) => [String(r.from) === '' ? null : NUM(r.from), String(r.to) === '' ? null : NUM(r.to), String(r.text == null ? '' : r.text)]);
        if (!R.length) return [];
        const el = s.else !== '' && s.else != null ? `v = ${J(String(s.else))};` : '';
        return [`{ const n = parseFloat(String(v).replace(',', '.')); if (!isNaN(n)) { const R = ${J(R)}; let hit = false; for (const r of R) { if ((r[0] === null || n >= r[0]) && (r[1] === null || n <= r[1])) { v = r[2]; hit = true; break; } }${el ? ' if (!hit) ' + el : ''} } }`];
      },
    },
    time: {
      label: 'time (compare the remaining time)',
      fields: [
        { k: 'op', t: 'sel', def: '<', pre: 'if the remaining time is', opts: [['<', 'less than'], ['>', 'greater than'], ['<=', 'less than or equal'], ['>=', 'greater than or equal']] },
        { k: 'dhms', t: 'dhms', def: 0 },
        { k: 'then', t: 'txt', def: 'yes', ph: 'yes', pre: 'then show' },
        { k: 'else', t: 'txt', def: 'no', ph: 'no', pre: 'otherwise show' },
      ],
      /* empty fields = yes / no (the step always replaces the value with the comparison result; if the time cannot be determined, the value is kept) */
      gen: (s) => {
        const op = ['<', '>', '<=', '>='].includes(s.op) ? s.op : '<', c = `sc ${op} ${dhmsSec(s)}`;
        const T = s.then === '' || s.then == null ? 'yes' : String(s.then), E = s.else === '' || s.else == null ? 'no' : String(s.else);
        return [`{ ${TM_SRC} const sc = tm(v); if (sc !== null) { v = ${c} ? ${J(T)} : ${J(E)}; } }`];
      },
    },
    has: {
      label: 'contains text (e.g. yes / no)',
      fields: [
        { k: 'val', t: 'txt', def: '', ph: 'text to look for', pre: 'if the value contains' },
        { k: 'ci', t: 'sel', def: 'yes', pre: 'ignore upper / lower case', opts: [['yes', 'yes'], ['no', 'no']] },
        { k: 'then', t: 'txt', def: 'yes', ph: 'yes', pre: 'then show' },
        { k: 'else', t: 'txt', def: 'no', ph: 'no', pre: 'otherwise show' },
      ],
      /* empty then / else = yes / no; an empty search text changes nothing */
      gen: (s) => {
        const val = s.val == null ? '' : String(s.val); if (val === '') return [];
        const T = s.then === '' || s.then == null ? 'yes' : String(s.then), E = s.else === '' || s.else == null ? 'no' : String(s.else);
        const c = s.ci === 'no' ? `String(v).includes(${J(val)})` : `String(v).toLowerCase().includes(${J(val.toLowerCase())})`;
        return [`v = ${c} ? ${J(T)} : ${J(E)};`];
      },
    },
    imgrule: {
      label: 'image by rule (state / attribute → image)',
      fields: [
        { k: 'rows', t: 'imgrules', def: [{ kind: 'val', entity: '', attr: '', op: 'eq', val: '', src: '' }] },
        { k: 'else', t: 'img', def: '', ph: 'keep the value', pre: 'if no rule matches (with an entity picture as the value: only when it is empty), show' },
      ],
      /* rows are checked from top to bottom, the first match sets the image address; otherwise the value stays (or the “otherwise” image is used) */
      gen: (s, srcSpec) => {
        const R = (s.rows || []).filter((r) => r && String(r.src || '') !== '' && (r.op === 'empty' || r.op === 'notempty' || String(r.val == null ? '' : r.val) !== ''))
          .map((r) => [r.kind === 'attr' ? String(r.attr || '') : '', String(r.entity || ''), ['eq', 'ne', 'has', 'empty', 'notempty'].includes(r.op) ? r.op : 'eq', String(r.val == null ? '' : r.val), String(r.src), r.kind === 'val' ? 'v' : '']);
        const el = s.else !== '' && s.else != null ? J(String(s.else)) : null;
        if (!R.length && !el) return [];
        return [`{ const R = ${J(R)}; let hit = null; for (const r of R) { const e = r[1] ? states[r[1]] : __ent; const a = r[5] === 'v' ? v : r[0] ? e?.attributes?.[r[0]] : e?.state; const t = a === undefined || a === null ? '' : String(a); const ok = r[2] === 'eq' ? t === r[3] : r[2] === 'ne' ? t !== r[3] : r[2] === 'has' ? t.toLowerCase().includes(r[3].toLowerCase()) : r[2] === 'empty' ? t === '' : t !== ''; if (ok) { hit = r[4]; break; } } if (hit !== null) v = hit;${el ? ` else if (${srcSpec && srcSpec.kind === 'tab' ? 'true' : "v === undefined || v === null || v === '' || v === 'unavailable' || v === 'unknown'"}) v = ${el}` : ''}; }`];
      },
    },
    cond: {
      label: 'if … then …',
      fields: [
        { k: 'op', t: 'sel', def: '>', pre: 'if the value is', opts: [['>', 'greater than'], ['<', 'less than'], ['>=', 'greater than or equal'], ['<=', 'less than or equal'], ['==', 'equal'], ['!=', 'not equal'], ['has', 'contains text']] },
        { k: 'val', t: 'txt', def: '', ph: 'compared value' },
        { k: 'then', t: 'txt', def: '', ph: 'keep', pre: 'then show' },
        { k: 'else', t: 'txt', def: '', ph: 'keep', pre: 'otherwise show' },
      ],
      gen: (s) => {
        const val = s.val == null ? '' : String(s.val);
        let c;
        if (['>', '<', '>=', '<='].includes(s.op)) c = `parseFloat(String(v).replace(',', '.')) ${s.op} ${NUM(val)}`;
        else if (s.op === '==') c = `String(v) === ${J(val)}`;
        else if (s.op === '!=') c = `String(v) !== ${J(val)}`;
        else c = `String(v).includes(${J(val)})`;
        const L = [];
        if (s.then !== '' && s.then != null) L.push(`if (${c}) v = ${J(String(s.then))};`);
        if (s.else !== '' && s.else != null) L.push(s.then !== '' && s.then != null ? `else v = ${J(String(s.else))};` : `if (!(${c})) v = ${J(String(s.else))};`);
        return L;
      },
    },
  };
  const STEP_ORDER = ['round', 'calc', 'percent', 'dur', 'prefix', 'suffix', 'attrtext', 'statetext', 'map', 'ranges', 'cond', 'has', 'imgrule', 'time', 'casing', 'replace', 'cut'];

  const newStep = (type) => { const d = STEPS[type]; const s = { type }; d.fields.forEach((f) => { if (f.t === 'dhms') { s.d = 0; s.h = 0; s.m = 5; s.s = 0; return; } s[f.k] = Array.isArray(f.def) ? JSON.parse(JSON.stringify(f.def)) : f.def; }); return s; };
  const defaultSpec = () => ({ source: { kind: 'state', entity: '', attr: '' }, fallback: '', steps: [], fallbackAttr: '', test: { op: '==', val: '', val2: '' } });

  /* condition (true / false) – the last step in 'bool' mode: compares the resulting value */
  const TESTS = [['tlt', 'remaining time less than'], ['tgt', 'remaining time greater than'], ['>', 'greater than'], ['<', 'less than'], ['>=', 'greater than or equal'], ['<=', 'less than or equal'], ['between', 'range'], ['==', 'equal'], ['!=', 'not equal'], ['has', 'contains text'], ['in', 'is one of (separate with a comma)']];
  const testCode = (t) => {
    t = t || {};
    const val = t.val == null ? '' : String(t.val), val2 = t.val2 == null ? '' : String(t.val2);
    const low = (x) => String(x).trim().toLowerCase();
    const num = "const n = parseFloat(String(v).replace(',', '.'));";
    /* "playing || paused" in one field = the value is one of them */
    const ors = val.split('||').map(low).filter((x) => x !== '');
    switch (t.op) {
      case 'tlt': case 'tgt': return `{ ${TM_SRC} const sc = tm(v); return sc !== null && sc ${t.op === 'tlt' ? '<' : '>'} ${dhmsSec(t)}; }`;
      case '>': case '<': case '>=': case '<=': return `{ ${num} return !isNaN(n) && n ${t.op} ${NUM(val)}; }`;
      case 'between': return `{ ${num} return !isNaN(n) && n >= ${NUM(val)} && n <= ${NUM(val2)}; }`;
      case '!=': return ors.length > 1 ? `return !${J(ors)}.includes(String(v).trim().toLowerCase());` : `return String(v).trim().toLowerCase() !== ${J(low(val))};`;
      case 'has': return ors.length > 1 ? `return ${J(ors)}.some((x) => String(v).toLowerCase().includes(x));` : `return String(v).toLowerCase().includes(${J(low(val))});`;
      case 'in': return `return ${J(val.split(',').map(low).filter((x) => x !== ''))}.includes(String(v).trim().toLowerCase());`;
      default: return ors.length > 1 ? `return ${J(ors)}.includes(String(v).trim().toLowerCase());` : `return String(v).trim().toLowerCase() === ${J(low(val))};`;
    }
  };
  /* a further comparison may read its own value (state / attribute of this or another entity) instead of the value above */
  const altSrc = (x, E0) => {
    const q = x && x.src; if (!q || (q.kind !== 'state' && q.kind !== 'attribute')) return '';
    const E = q.entity ? `states[${J(String(q.entity).trim())}]` : (E0 || 'entity');
    return `let v = ${q.kind === 'attribute' ? `${E}?.attributes?.[${J(q.attr || '')}]` : `${E}?.state`}; `;
  };
  /* condition with alternatives: the main comparison OR further ones (test.or = [{ op, val, val2 }, …]) */
  const testAll = (t, E0) => {
    const alts = [t || {}, ...(((t || {}).or) || []).filter((x) => x && String(x.val == null ? '' : x.val).trim() !== '')]; /* an empty "or" is ignored */
    if (alts.length < 2) return testCode(t);
    /* every further condition is joined by OR (||) or AND (&&); "and" is evaluated first (as in math) */
    return 'return ' + alts.map((x, i) => (i ? (x.join === 'and' ? ' && ' : ' || ') : '') + `(() => { ${altSrc(x, E0)}${testCode(x)} })()`).join('') + ';';
  };

  /* template body (without [[[ ]]]) – the first `upto` steps (for the step-by-step preview); mode 'bool' = the result is true / false */
  const body = (spec, upto, mode) => {
    spec = spec || defaultSpec();
    const bool = mode === 'bool';
    const src = spec.source || {}, eid = src.entity;
    const fb = !bool && spec.fallback !== '' && spec.fallback != null ? J(String(spec.fallback)) : null;
    const fbA = !bool && src.kind === 'attribute' && spec.fallbackAttr !== '' && spec.fallbackAttr != null ? J(String(spec.fallbackAttr)) : null;
    const none = bool ? 'false' : "''";
    /* an empty entity = the card entity (`entity`), otherwise `states["…"]`; `?.` handles a missing entity / attribute */
    const E = eid ? `states[${J(eid)}]` : 'entity';
    /* slider: the live value of a slider object of the card (slider.<object id>.value, or slider.value = the slider moved last); optionally followed by a value used until the slider has been moved */
    const sl = src.kind === 'slider', tbk = src.kind === 'tab', mlt = src.kind === 'multi';
    const keep = !!spec.keep && !sl && !tbk && !mlt; /* remember the last valid value and show it while the entity is unavailable / unknown */
    /* several entities: every row whose entity (state / attribute) matches adds its text; the texts are joined by the separator (the literal states["…"] lets the card redraw when any of the entities changes) */
    const mltEx = () => {
      const R = (src.rows || []).filter((r) => r && String(r.entity || '').trim());
      const L = ['(() => { const o = [];'];
      R.forEach((r) => {
        const op = ['eq', 'ne', 'has', 'gt', 'lt'].includes(r.op) ? r.op : 'eq', val = String(r.val == null ? '' : r.val), ent = String(r.entity).trim();
        const ors = J(val.split(',').map((x) => x.trim().toLowerCase()).filter((x) => x !== ''));
        const cmp = op === 'eq' ? `${ors}.includes(t)` : op === 'ne' ? `!${ors}.includes(t)` : op === 'has' ? `${ors}.some((x) => t.includes(x))` : op === 'gt' ? `(parseFloat(t) > ${NUM(val)})` : `(parseFloat(t) < ${NUM(val)})`;
        L.push(`{ const e = states[${J(ent)}]; if (e) { const a = ${r.attr ? `e.attributes?.[${J(String(r.attr).trim())}]` : 'e.state'}; const t = a === undefined || a === null ? '' : String(a).trim().toLowerCase(); if (${cmp}) o.push(${J(String(r.text || ''))} || __esc(e.attributes?.friendly_name || ${J(ent)})); } }`);
      });
      L.push(`return o.length ? ${J(String(src.pre || ''))} + o.join(${J(String(src.sep == null ? ', ' : src.sep))}) + ${J(String(src.post || ''))} : ${J(String(src.none || ''))}; })()`);
      return L.join(' ');
    };
    const SE = src.fbKind && src.fbKind !== 'none' ? (src.fbEnt ? `states[${J(src.fbEnt)}]` : 'entity') : null;
    const ex = mlt ? mltEx() : tbk ? `(window.__mcdTabCur || {})[${J(src.tid || '__last')}]?.${['name', 'value', 'id'].includes(src.tprop) ? src.tprop : 'name'}` : sl ? (src.sid ? `slider[${J(src.sid)}]?.value` : 'slider?.value') + (SE ? ' ?? ' + (src.fbKind === 'attribute' ? `${SE}?.attributes?.[${J(src.fbAttr || '')}]` : `${SE}?.state`) : '')
      : src.kind === 'attribute' ? `${E}?.attributes?.[${J(src.attr || '')}]` : `${E}?.state`;
    const steps = (spec.steps || []).slice(0, upto == null ? undefined : upto).filter((s) => STEPS[s.type]);
    /* the simplest case: just the value → return entity?.state; */
    /* Values of entities come from outside (a media title, a device name ...) and the result is written into HTML: < and > of such a value are escaped. Text typed into the steps stays as it is. A condition (true / false) compares the raw value. */
    const ESC = bool ? 'const __esc = (x) => x;' : "const __esc = (x) => typeof x === 'string' ? x.replace(/</g, '&lt;').replace(/>/g, '&gt;') : Array.isArray(x) ? x.map(__esc) : x;";
    const raw = mlt || tbk; /* several entities: each name is escaped where it is added; a tab name is typed by the user */
    if (!bool && !fb && !fbA && !steps.length && !keep) return mlt ? `${ESC}\nreturn ${ex};` : tbk ? `return ${ex};` : `${ESC}\nreturn __esc(${ex});`;
    const L = [ESC, `let v = ${ex};`];
    if (steps.some((x) => x.type === 'attrtext' || x.type === 'statetext' || x.type === 'imgrule')) L.push(`const __ent = ${E};`);
    const bad = src.kind === 'attribute' || sl || tbk || mlt ? "v === undefined || v === null || v === ''" : "v === undefined || v === null || v === '' || v === 'unavailable' || v === 'unknown'";
    if (keep) L.push(`{ const __e = ${E}; const __k = 'mcd-last:' + (__e ? __e.entity_id : '')${src.kind === 'attribute' ? ` + '|' + ${J(src.attr || '')}` : ''}; if (${bad}) { try { const __s = localStorage.getItem(__k); if (__s !== null) v = __s; } catch (e) { /* */ } } else { try { localStorage.setItem(__k, String(v)); } catch (e) { /* */ } } }`);
    if (!bool && !raw) L.push('v = __esc(v);');
    /* nothing remembered yet and the entity is unavailable: show the "show:" text, or nothing at all (not the word "unavailable") */
    if (keep && src.kind !== 'attribute') L.push(`if (${bad}) return ${fb || none};`);
    if (fbA) {
      /* a separate text for a missing attribute; the text for an unavailable entity takes precedence */
      if (fb) L.push(`if (!${E} || ${E}.state === 'unavailable' || ${E}.state === 'unknown') return ${fb};`);
      L.push(`if (${bad}) return ${fbA};`);
    } else L.push(fb ? `if (${bad}) return ${fb};` : !bool && steps.some((x) => x.type === 'attrtext' || x.type === 'statetext' || x.type === 'imgrule') ? 'if (v === undefined || v === null) v = \'\';' : `if (v === undefined || v === null) return ${none};`); /* when composing from attributes a missing first part is simply left out */
    /* a condition (true / false) ending with the "Time" step: the step itself returns true / false, the "Condition holds if…" row is not used */
    const tEnd = bool && steps.length && upto == null && steps[steps.length - 1].type === 'time';
    steps.forEach((s, k) => {
      if (tEnd && k === steps.length - 1) { const op = ['<', '>', '<=', '>='].includes(s.op) ? s.op : '<'; L.push(`{ ${TM_SRC} const sc = tm(v); return sc !== null && sc ${op} ${dhmsSec(s)}; }`); return; }
      STEPS[s.type].gen(s, spec.source).forEach((x) => L.push(x));
    });
    if (!tEnd) L.push(bool ? testAll(spec.test, E) : 'return v;');
    return L.join('\n');
  };
  const generate = (spec, mode) => {
    const b = body(spec, undefined, mode);
    return b.indexOf('\n') < 0 ? '[[[ ' + b + ' ]]]' : '[[[\n' + b.split('\n').map((x) => '  ' + x).join('\n') + '\n]]]';
  };

  /* runs the generated code over the real hass – so the preview is the same as the result in the card */
  const run = (src, hass, cardEntity) => {
    try {
      const st = (hass && hass.states) || {};
      const ent = cardEntity ? st[cardEntity] : undefined;
      const r = new Function('states', 'entity', 'hass', 'slider', src)(st, ent, hass || { states: {} }, {});
      return { ok: true, value: r == null ? '' : String(r) };
    } catch (e) { return { ok: false, value: 'Error: ' + e.message }; }
  };
  const evaluate = (spec, hass, cardEntity, mode) => run(body(spec, undefined, mode), hass, cardEntity).value;

  /* ───────────────────────── look ───────────────────────── */
  const CSS = `
:host{display:block;font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif);color:var(--primary-text-color,#212121)}
*{box-sizing:border-box}
.wrap{padding:12px;background:var(--card-background-color,#fff);border-radius:var(--ha-card-border-radius,12px)}
h3{margin:0 0 4px;font-size:17px;font-weight:500}
.hint{font-size:12px;color:var(--secondary-text-color,#727272);margin:2px 0 10px;line-height:1.4}
.row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;padding:8px;margin:6px 0;border:1px solid var(--divider-color,#e0e0e0);border-radius:10px;background:var(--secondary-background-color,#f7f7f7)}
.row .no{width:22px;height:22px;border-radius:50%;background:var(--primary-color,#03a9f4);color:#fff;font-size:12px;display:flex;align-items:center;justify-content:center;flex:none}
.row .w{font-size:13px;color:var(--secondary-text-color,#727272)}
.row .res{margin-left:auto;font-size:12px;color:var(--secondary-text-color,#727272);max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.row .res b{color:var(--primary-text-color,#212121);font-weight:600}
select,input[type=text],input[type=number]{font:inherit;font-size:14px;padding:6px 8px;border:1px solid var(--divider-color,#ccc);border-radius:8px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);min-width:0;max-width:100%}
input[type=number]{width:80px}input[type=text]{width:150px}input.ent{width:230px}
select:focus,input:focus{outline:2px solid var(--primary-color,#03a9f4);outline-offset:-1px}
.pairs{display:flex;flex-direction:column;gap:4px}.pairs .p{display:flex;gap:6px;align-items:center}.pairs input{width:120px}
button{font:inherit;font-size:13px;cursor:pointer;border:1px solid var(--divider-color,#ccc);background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);border-radius:8px;padding:6px 10px}
button:hover{border-color:var(--primary-color,#03a9f4)}
button.pri{background:var(--primary-color,#03a9f4);border-color:var(--primary-color,#03a9f4);color:#fff}
button.x{padding:2px 8px;line-height:1.2;color:var(--error-color,#db4437)}
.add{display:flex;gap:6px;align-items:center;margin:8px 0;flex-wrap:wrap}
.out{margin:10px 0;padding:10px 12px;border-radius:10px;background:var(--primary-color,#03a9f4);color:#fff}
.out small{display:block;opacity:.85;font-size:11px;margin-bottom:2px}.out .v{font-size:22px;font-weight:500;word-break:break-word}.out.err{background:var(--error-color,#db4437)}
textarea{width:100%;min-height:210px;font:12px/1.45 ui-monospace,Consolas,monospace;padding:8px;border:1px solid var(--divider-color,#ccc);border-radius:8px;background:var(--code-editor-background-color,var(--secondary-background-color,#f5f5f5));color:var(--primary-text-color,#212121);resize:vertical}
.bar{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0;align-items:center}.bar .sp{flex:1}
.cb{position:relative;display:inline-block;max-width:100%}
.sug{position:absolute;left:0;top:100%;margin-top:2px;min-width:100%;width:max-content;max-width:min(420px,86vw);max-height:230px;overflow:auto;z-index:20;background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#ccc);border-radius:8px;box-shadow:0 6px 18px rgba(0,0,0,.25)}
.sug div{padding:6px 10px;font-size:13px;cursor:pointer;display:flex;gap:10px;justify-content:space-between}.sug div small{color:var(--secondary-text-color,#727272);font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sug div.on,.sug div:hover{background:var(--primary-color,#03a9f4);color:#fff}.sug div.on small,.sug div:hover small{color:#fff}.sug .none{cursor:default;color:var(--secondary-text-color,#727272)}
.bad{color:var(--error-color,#db4437);font-size:12px;font-weight:600;line-height:1.4;margin-top:2px}.lim{font-size:12px;color:var(--secondary-text-color,#727272);line-height:1.4}.wn{flex-basis:100%}
.out .d{margin-top:6px;font-size:12px;opacity:.95;line-height:1.4}
.note{font-size:11px;color:var(--secondary-text-color,#727272);margin-top:6px;line-height:1.4}
`;

  const h = (tag, a, ...kids) => {
    const e = document.createElement(tag);
    Object.entries(a || {}).forEach(([k, v]) => { if (v == null || v === false) return; if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v); });
    kids.flat(Infinity).forEach((c) => { if (c != null) e.append(c.nodeType ? c : document.createTextNode(String(c))); });
    return e;
  };

  const PRESETS = [
    ['Temperature with a unit (21.5 °C)', { kind: 'state', steps: ['round', 'suffix'], over: [{ n: 1, comma: true }, { text: ' °C' }] }],
    ['On / Off instead of on / off', { kind: 'state', steps: ['map'] }],
    ['Power from W to kW', { kind: 'state', steps: ['calc', 'round', 'suffix'], over: [{ op: '/', val: 1000 }, { n: 2, comma: true }, { text: ' kW' }] }],
    ['Timer: less than 5 minutes remaining', { kind: 'attribute', attr: 'finishes_at', steps: ['time'], over: [{ op: '<', d: 0, h: 0, m: 5, s: 0, then: 'Ends', else: 'Running' }] }],
    ['Percent from an attribute (e.g. brightness 0–255 → %)', { kind: 'attribute', attr: 'brightness', steps: ['percent', 'suffix'], over: [{ max: 255 }, { text: ' %' }] }],
    ['Slider value while dragging (22.5 °C)', { kind: 'slider', steps: ['round', 'suffix'], over: [{ n: 1, comma: true }, { text: ' °C' }] }],
    ['Text by numeric range (low / just right / too much)', { kind: 'state', steps: ['ranges'] }],
    ['Text by value (if > 25 then Hot)', { kind: 'state', steps: ['cond'], over: [{ op: '>', val: '25', then: 'Hot', else: 'OK' }] }],
  ];

  /* allowed value range by entity / attribute (null = unknown) */
  const baseLimits = (hs, eid, kind, attr) => {
    const st = hs && hs.states && eid ? hs.states[eid] : null; if (!st) return null;
    const a = st.attributes || {}, dom = eid.split('.')[0];
    const n = (x) => (typeof x === 'number' && isFinite(x) ? x : null);
    const L = (min, max, why) => (min != null && max != null ? { min, max, why } : null);
    if (kind === 'attribute') {
      switch (attr) {
        case 'brightness': return L(0, 255, 'light brightness in Home Assistant has the range 0 to 255');
        case 'color_temp_kelvin': return L(n(a.min_color_temp_kelvin), n(a.max_color_temp_kelvin), 'according to min_color_temp_kelvin / max_color_temp_kelvin of this entity');
        case 'color_temp': return L(n(a.min_mireds), n(a.max_mireds), 'according to min_mireds / max_mireds of this entity');
        case 'temperature': case 'target_temp_high': case 'target_temp_low':
          return dom === 'climate' || dom === 'water_heater' ? L(n(a.min_temp), n(a.max_temp), 'according to min_temp / max_temp of this entity') : null;
        case 'humidity': case 'target_humidity': return n(a.min_humidity) != null && n(a.max_humidity) != null ? L(n(a.min_humidity), n(a.max_humidity), 'according to min_humidity / max_humidity of this entity') : L(0, 100, 'humidity is in the range 0 to 100 %');
        case 'current_position': case 'current_tilt_position': case 'percentage': case 'battery_level': return L(0, 100, 'the value is in the range 0 to 100 %');
        case 'volume_level': return L(0, 1, 'volume is in the range 0 to 1');
        default: return null;
      }
    }
    if (dom === 'number' || dom === 'input_number') return L(n(a.min), n(a.max), 'according to min / max of this entity');
    if (dom === 'sensor' && ['battery', 'humidity', 'moisture'].includes(a.device_class) && a.unit_of_measurement === '%') return L(0, 100, 'the value in % is in the range 0 to 100');
    return null;
  };
  /* how a step changes the allowed range (null = the result is no longer a number / the range cannot be determined) */
  const foldLimit = (lim, st) => {
    if (!lim) return null;
    if (st.type === 'round') return lim;
    if (st.type === 'percent') return { min: 0, max: 100, why: 'after conversion to percent' };
    if (st.type === 'calc') {
      const v = NUM(st.val); let a = lim.min, b = lim.max;
      if (st.op === '+') { a += v; b += v; } else if (st.op === '-') { a -= v; b -= v; } else if (st.op === '*') { a *= v; b *= v; } else if (st.op === '/') { if (!v) return null; a /= v; b /= v; } else return null;
      return { min: Math.min(a, b), max: Math.max(a, b), why: 'after recalculation' };
    }
    return null;
  };
  /* value kind (number / time / text) → only the steps and conditions usable for it are offered; an unknown value = everything */
  const kindOf = (x) => {
    const s = String(x == null ? '' : x).trim();
    if (s === '' || s === 'unavailable' || s === 'unknown' || s === 'null') return 'unknown';
    if (/^(true|false|on|off)$/i.test(s)) return 'bool';
    if (/^-?\d+([.,]\d+)?$/.test(s)) return 'num';
    if ((/^\d{4}-\d{2}-\d{2}/.test(s) && !isNaN(Date.parse(s))) || /^(?:\d+\s*days?,?\s*)?\d+:\d{1,2}(?::\d{1,2})?$/.test(s)) return 'time';
    return 'text';
  };
  const STEPS_FOR = { bool: ['map', 'cond', 'prefix', 'suffix', 'casing'], list: ['prefix', 'suffix', 'map', 'cond', 'has', 'imgrule', 'casing', 'replace', 'cut'], num: ['round', 'calc', 'percent', 'dur', 'prefix', 'suffix', 'map', 'ranges', 'cond', 'has', 'imgrule'], text: ['round', 'calc', 'prefix', 'suffix', 'map', 'cond', 'has', 'imgrule', 'casing', 'replace', 'cut'], time: ['time', 'prefix', 'suffix', 'map', 'cond', 'has', 'imgrule', 'replace', 'cut'] };
  const TESTS_FOR = { bool: ['==', '!='], list: ['==', '!=', 'has', 'in'], num: ['>', '<', '>=', '<=', 'between', '==', '!=', 'in'], text: ['==', '!=', 'has', 'in'], time: ['tlt', 'tgt'] };
  /* when there is currently no value (a switched-off device, a timer not running…), the kind is guessed from the entity domain and the attribute name */
  const AK = {};
  const AKS = (kind, names) => names.split(' ').forEach((n) => { AK[n] = kind; });
  AKS('num', 'volume_level brightness color_temp color_temp_kelvin min_color_temp_kelvin max_color_temp_kelvin current_temperature temperature target_temp_high target_temp_low target_temp_step current_humidity humidity min_temp max_temp min_humidity max_humidity current_position current_tilt_position percentage percentage_step battery_level media_duration media_position media_season media_episode');
  AKS('time', 'finishes_at remaining duration last_transition media_position_updated_at');
  AKS('bool', 'is_volume_muted shuffle oscillating');
  AKS('list', 'source_list sound_mode_list effect_list hvac_modes fan_modes preset_modes swing_modes available_modes fan_speed_list operation_list rgb_color hs_color xy_color rgbw_color supported_color_modes group_members');
  AKS('text', 'media_title media_artist media_album_name media_content_type media_content_id media_series_title source sound_mode repeat app_name entity_picture hvac_action fan_mode preset_mode swing_mode mode status fan_speed color_mode effect direction operation_mode unit_of_measurement device_class state_class friendly_name');
  const DK = { binary_sensor: 'bool', switch: 'bool', light: 'bool', input_boolean: 'bool', fan: 'bool', siren: 'bool', lock: 'text', cover: 'text', timer: 'text', media_player: 'text', climate: 'text', vacuum: 'text', person: 'text', device_tracker: 'text', alarm_control_panel: 'text', input_select: 'text', select: 'text', input_text: 'text', input_number: 'num', number: 'num', counter: 'num', input_datetime: 'time' };
  const STEP_OUT = { round: 'num', calc: 'num', percent: 'num', dur: 'text' };
  /* common states by domain – the entity may not report them right now (e.g. a timer in the idle state can also be active / paused) */
  const DS = { timer: ['idle', 'active', 'paused'], light: ['on', 'off'], switch: ['on', 'off'], fan: ['on', 'off'], input_boolean: ['on', 'off'], siren: ['on', 'off'], binary_sensor: ['on', 'off'], humidifier: ['on', 'off'], automation: ['on', 'off'], script: ['on', 'off'], update: ['on', 'off'], remote: ['on', 'off'],
    lock: ['locked', 'unlocked', 'locking', 'unlocking', 'jammed', 'open', 'opening'], cover: ['open', 'closed', 'opening', 'closing'], media_player: ['off', 'on', 'idle', 'playing', 'paused', 'standby', 'buffering'],
    climate: ['off', 'heat', 'cool', 'heat_cool', 'auto', 'dry', 'fan_only'], vacuum: ['cleaning', 'docked', 'idle', 'paused', 'returning', 'error'], person: ['home', 'not_home'], device_tracker: ['home', 'not_home'],
    alarm_control_panel: ['disarmed', 'armed_home', 'armed_away', 'armed_night', 'armed_vacation', 'armed_custom_bypass', 'pending', 'arming', 'disarming', 'triggered'], sun: ['above_horizon', 'below_horizon'],
    water_heater: ['off', 'eco', 'electric', 'performance', 'high_demand', 'heat_pump', 'gas'], lawn_mower: ['mowing', 'docked', 'paused', 'returning', 'error'], valve: ['open', 'closed', 'opening', 'closing'] };
  /* an attribute with a "current value" → an entity attribute with a list of options */
  const LISTS = { fan_mode: 'fan_modes', preset_mode: 'preset_modes', swing_mode: 'swing_modes', source: 'source_list', sound_mode: 'sound_mode_list', effect: 'effect_list', operation_mode: 'operation_list', mode: 'available_modes', fan_speed: 'fan_speed_list', hvac_mode: 'hvac_modes', color_mode: 'supported_color_modes', option: 'options' };
  const AV = { hvac_action: ['off', 'heating', 'cooling', 'drying', 'idle', 'fan', 'defrosting', 'preheating'], repeat: ['off', 'all', 'one'], direction: ['forward', 'reverse'] };
  const hintKind = (src, eid, steps) => {
    let k = src && src.kind === 'tab' ? 'text' : src && src.kind === 'slider' ? 'num' : src && src.kind === 'attribute' ? AK[src.attr || ''] : DK[String(eid || '').split('.')[0]]; /* the slider value is always a number */
    if (!k) return null;
    for (const st of steps) k = STEP_OUT[st.type] || 'text';
    return k;
  };
  const stepsFor = (kind, cur) => STEP_ORDER.filter((k) => k === cur || k === 'attrtext' || k === 'statetext' || !STEPS_FOR[kind] || STEPS_FOR[kind].includes(k));
  const testsFor = (kind, cur) => TESTS.filter(([k]) => (!/^t(lt|gt)$/.test(k) || k === cur || kind === 'time') && (k === cur || !TESTS_FOR[kind] || TESTS_FOR[kind].includes(k)));
  const fmtN = (x) => String(Math.round(x * 100) / 100).replace('.', ',');

  /* custom select list (the native datalist shows only matches after a value is selected, until the field is cleared) */
  const combo = (input, items, onpick) => {
    const box = h('div', { class: 'sug', style: 'display:none' });
    let idx = -1, rows = [];
    const hide = () => { box.style.display = 'none'; idx = -1; };
    const mark = () => rows.forEach((r, i) => r.classList.toggle('on', i === idx));
    const show = (filter) => {
      /* full search: several words in any order, regardless of diacritics and letter case, in the ID and in the name */
      const norm = (t) => String(t == null ? '' : t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      const toks = norm(filter).split(/[\s_.]+/).filter(Boolean);
      const all = items();
      if (!all.length) { hide(); return; }
      const list = toks.length ? all.map((x) => {
        const id = norm(x.value), hay = id + ' ' + id.replace(/[_.]/g, ' ') + ' ' + norm(x.label);
        if (!toks.every((t) => hay.includes(t))) return null;
        return { x, sc: toks.reduce((a, t) => a + (id.includes(t) ? 2 : 0) + (id.startsWith(t) || id.includes('_' + t) || id.includes('.' + t) ? 1 : 0), 0) };
      }).filter(Boolean).sort((a, b) => b.sc - a.sc).map((r) => r.x) : all;
      const cut = list.slice(0, 100);
      rows = cut.map((x) => {
        const r = h('div', null, h('span', null, x.value), x.label ? h('small', null, x.label) : null);
        r.addEventListener('mousedown', (e) => { e.preventDefault(); input.value = x.value; hide(); onpick(x.value); });
        return r;
      });
      box.replaceChildren(...(rows.length ? rows : [h('div', { class: 'none' }, 'Nothing found – you can also type the value by hand')]), ...(list.length > 100 ? [h('div', { class: 'none' }, 'Showing 100 of ' + list.length + ' – narrow the search by typing')] : []));
      idx = -1; box.style.display = 'block';
    };
    input.addEventListener('focus', () => show(''));
    input.addEventListener('click', () => { if (box.style.display === 'none') show(''); });
    input.addEventListener('input', () => show(input.value));
    input.addEventListener('blur', () => setTimeout(hide, 120));
    input.addEventListener('keydown', (e) => {
      if (box.style.display === 'none') return;
      if (e.key === 'ArrowDown') { e.preventDefault(); idx = Math.min(rows.length - 1, idx + 1); mark(); if (rows[idx]) rows[idx].scrollIntoView({ block: 'nearest' }); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); idx = Math.max(0, idx - 1); mark(); if (rows[idx]) rows[idx].scrollIntoView({ block: 'nearest' }); }
      else if (e.key === 'Enter' && idx >= 0 && rows[idx]) { e.preventDefault(); rows[idx].dispatchEvent(new MouseEvent('mousedown', { cancelable: true })); }
      else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); hide(); }
    });
    return h('span', { class: 'cb' }, input, box);
  };

  class TemplateHelperEl extends HTMLElement {
    constructor() {
      super();
      this._root = this.attachShadow({ mode: 'open' });
      this._spec = defaultSpec(); this._hass = null; this._ent = ''; this._mode = '';
      this._res = [];
    }
    /* card */
    setConfig(c) { this._cfg = c || {}; if (c && c.entity && !this._ent) this._ent = c.entity; this._render(); }
    getCardSize() { return 8; }
    static getStubConfig() { return {}; }
    /* properties */
    set hass(v) { const first = !this._hass; this._hass = v; if (first) { this._render(); } else this._refresh(); }
    get hass() { return this._hass; }
    set value(v) { this._spec = Object.assign(defaultSpec(), JSON.parse(JSON.stringify(v || {}))); this._spec.source = Object.assign({ kind: 'state', entity: '', attr: '' }, this._spec.source); this._spec.steps = this._spec.steps || []; this._spec.test = Object.assign({ op: '==', val: '', val2: '' }, this._spec.test); this._render(); }
    get value() { return JSON.parse(JSON.stringify(this._spec)); }
    set cardEntity(v) { const n = v || ''; const ch = n !== this._ent; this._ent = n; if (ch && this._hass) this._render(); else this._refresh(); }
    get cardEntity() { return this._ent; }
    /* '' = the result is text; 'bool' = the result is true / false (state conditions) */
    set mode(v) { this._mode = v === 'bool' ? 'bool' : ''; this._render(); }
    get mode() { return this._mode; }
    connectedCallback() {
      if (!this._built) this._render();
      /* conditions with time depend on the clock – the preview is recalculated every second */
      if (!this._tick) this._tick = setInterval(() => { const sp = this._spec; if (this._out && this._out.isConnected && sp && ((sp.steps || []).some((x) => x.type === 'time') || (sp.test && (sp.test.op === 'tlt' || sp.test.op === 'tgt')))) this._refresh(); }, 1000);
    }
    disconnectedCallback() { if (this._tick) { clearInterval(this._tick); this._tick = null; } }

    _changed(structure) { this.dispatchEvent(new CustomEvent('template-changed', { detail: { spec: this.value, js: generate(this._spec, this._mode) }, bubbles: true, composed: true })); if (structure) this._render(); else this._refresh(); }

    _entityIds() { return Object.keys((this._hass && this._hass.states) || {}).sort(); }
    /* value kind at a given place of the building blocks (by the real value, otherwise a guess by domain / attribute) */
    _kindAt(at) {
      const sp = this._spec; if (!sp) return 'unknown';
      let k = 'unknown';
      try { k = kindOf(run(body(sp, at), this._hass, this._ent).value); } catch (e) { k = 'unknown'; }
      if (k === 'unknown') k = hintKind(sp.source, sp.source.entity || this._ent, sp.steps.slice(0, at)) || 'unknown';
      return k;
    }
    /* known attributes by domain – the entity may not report them all the time (e.g. a switched-off player has no volume_level) */
    _knownAttrs(eid) {
      const K = {
        media_player: ['volume_level', 'is_volume_muted', 'media_title', 'media_artist', 'media_album_name', 'media_duration', 'media_position', 'media_position_updated_at', 'media_content_type', 'media_content_id', 'media_series_title', 'media_season', 'media_episode', 'source', 'source_list', 'sound_mode', 'sound_mode_list', 'shuffle', 'repeat', 'app_name', 'entity_picture', 'group_members'],
        light: ['brightness', 'color_mode', 'color_temp', 'color_temp_kelvin', 'min_color_temp_kelvin', 'max_color_temp_kelvin', 'hs_color', 'rgb_color', 'rgbw_color', 'xy_color', 'effect', 'effect_list', 'supported_color_modes'],
        climate: ['current_temperature', 'temperature', 'target_temp_high', 'target_temp_low', 'current_humidity', 'humidity', 'hvac_action', 'hvac_modes', 'fan_mode', 'fan_modes', 'preset_mode', 'preset_modes', 'swing_mode', 'swing_modes', 'min_temp', 'max_temp', 'target_temp_step'],
        cover: ['current_position', 'current_tilt_position'],
        fan: ['percentage', 'percentage_step', 'preset_mode', 'preset_modes', 'oscillating', 'direction'],
        humidifier: ['humidity', 'current_humidity', 'mode', 'available_modes', 'min_humidity', 'max_humidity'],
        vacuum: ['battery_level', 'fan_speed', 'fan_speed_list', 'status'],
        water_heater: ['temperature', 'current_temperature', 'operation_mode', 'operation_list', 'min_temp', 'max_temp'],
        timer: ['duration', 'remaining', 'finishes_at', 'last_transition'],
        sensor: ['unit_of_measurement', 'device_class', 'state_class'],
      };
      return K[String(eid || '').split('.')[0]] || [];
    }
    /* all values the chosen state / attribute can take: the current one, entity options, common domain states, values of other entities of the domain */
    _valueOpts() {
      const src = this._spec.source, eid = src.entity || this._ent, sts = (this._hass && this._hass.states) || {}, st = sts[eid];
      const out = [], seen = new Set(), isAttr = src.kind === 'attribute', dom = String(eid || '').split('.')[0];
      const add = (v, label) => { if (v == null || typeof v === 'object') return; v = String(v); if (v === '' || seen.has(v)) return; seen.add(v); out.push({ value: v, label: label || '' }); };
      const cur = st ? (isAttr ? st.attributes[src.attr] : st.state) : undefined;
      add(cur, '(now)');
      const numeric = typeof cur === 'number' || (cur != null && cur !== '' && cur !== true && cur !== false && !isNaN(parseFloat(String(cur))) && isFinite(cur));
      const list = (a) => { if (Array.isArray(a)) a.forEach((x) => add(x, 'entity suggestion')); };
      if (!isAttr) {
        if (st) { list(st.attributes.options); if (dom === 'climate') list(st.attributes.hvac_modes); }
        (DS[dom] || []).forEach((x) => add(x, 'usual state'));
        if (!numeric) { Object.keys(sts).forEach((id) => { if (id.split('.')[0] === dom) add(sts[id].state, 'another entity'); }); add('unavailable', 'unavailable'); add('unknown', 'unknown'); }
      } else {
        if (typeof cur === 'boolean') { add('true', ''); add('false', ''); }
        if (st && LISTS[src.attr]) list(st.attributes[LISTS[src.attr]]);
        (AV[src.attr] || []).forEach((x) => add(x, 'usual value'));
        if (!numeric && src.attr) { let n = 0; Object.keys(sts).forEach((id) => { if (n > 80 || id.split('.')[0] !== dom) return; const a = sts[id].attributes && sts[id].attributes[src.attr]; if (a != null && typeof a !== 'object') { add(a, 'another entity'); n++; } }); }
      }
      return out;
    }
    /* value field with a dropdown – only where it is compared with the raw state / attribute (before the steps are applied) */
    _valCombo(input, onpick, multi) {
      return combo(input, () => this._valueOpts(), (v) => {
        if (multi) { const prev = String(input.dataset.prev || '').trim(); const nv = prev && !prev.split(',').map((x) => x.trim()).includes(v) ? prev + ', ' + v : v; input.value = nv; onpick(nv); } else onpick(v);
      });
    }
    /* “Library…” button (only when the editor offers the image library) */
    _libBtn(onPick) { return this.pickImage ? h('button', { title: 'Pick an image from the Assets Library', onclick: () => this.pickImage(onPick) }, 'Library…') : null; }
    _attrs(eid) {
      const s = this._hass && this._hass.states && this._hass.states[eid || this._ent];
      return s && s.attributes ? Object.keys(s.attributes).sort() : [];
    }

    _field(step, f, onchange) {
      const v = step[f.k];
      const wrap = [];
      if (f.pre) wrap.push(h('span', { class: 'w' }, f.pre));
      let el;
      if (f.t === 'sel') {
        el = h('select', { onchange: (e) => { step[f.k] = e.target.value; onchange(); } }, f.opts.map(([val, lab]) => h('option', { value: val, selected: val === v }, lab)));
      } else if (f.t === 'num') {
        el = h('input', { type: 'number', value: v, step: f.step || 1, min: f.min, max: f.max, oninput: (e) => { step[f.k] = e.target.value; onchange(); } });
      } else if (f.t === 'ranges') {
        const box = h('div', { class: 'pairs' });
        const draw = () => {
          box.replaceChildren(h('div', { class: 'w', style: 'margin-bottom:2px' }, 'Ranges are checked from top to bottom, the first one that matches applies. Both “from” and “to” are inclusive (from 40 to 69 includes 40 and 69). Empty “from” = no lower bound, empty “to” = no upper bound.'),
            ...step.rows.map((r, i) => h('div', { class: 'p' },
              h('span', { class: 'w' }, 'from'), h('input', { type: 'number', step: 'any', value: r.from, placeholder: '…', oninput: (e) => { r.from = e.target.value; onchange(); } }),
              h('span', { class: 'w' }, 'to'), h('input', { type: 'number', step: 'any', value: r.to, placeholder: '…', oninput: (e) => { r.to = e.target.value; onchange(); } }),
              h('span', { class: 'w' }, 'show'), h('input', { type: 'text', value: r.text, placeholder: 'e.g. low', oninput: (e) => { r.text = e.target.value; onchange(); } }),
              h('button', { class: 'x', title: 'Remove range', onclick: () => { step.rows.splice(i, 1); draw(); onchange(); } }, '×'))),
            h('div', null, h('button', { onclick: () => { step.rows.push({ from: '', to: '', text: '' }); draw(); } }, '+ another range')));
        };
        draw(); el = box;
      } else if (f.t === 'img') {
        const inp = h('input', { type: 'text', value: v || '', placeholder: f.ph || '/local/image.jpg', oninput: (e) => { step[f.k] = e.target.value; onchange(); } });
        el = h('span', { style: 'display:inline-flex;gap:6px;align-items:center;flex-wrap:wrap' }, inp, this._libBtn((u) => { inp.value = u; step[f.k] = u; onchange(); }));
      } else if (f.t === 'imgrules') {
        const box = h('div', { class: 'pairs' });
        const OPS = [['eq', 'equals'], ['ne', 'does not equal'], ['has', 'contains'], ['empty', 'is empty / missing'], ['notempty', 'is not empty']];
        const draw = () => {
          box.replaceChildren(h('div', { class: 'w', style: 'margin-bottom:2px' }, 'Rules are checked from top to bottom, the first one that matches sets the image. Pick what to look at (usually the value coming from the steps above; or the state / an attribute of an entity – empty entity = the entity from step 1), how to compare it and which image to show.'),
            ...step.rows.map((r, i) => h('div', { class: 'p', style: 'flex-wrap:wrap;gap:4px 6px;border-bottom:1px solid rgba(127,127,127,.25);padding:4px 0' },
              h('span', { class: 'w' }, 'if'),
              h('select', { onchange: (e) => { r.kind = e.target.value; draw(); onchange(); } }, [['val', 'the value (result of the steps above)'], ['state', 'the state of an entity'], ['attr', 'an attribute of an entity']].map(([a, b]) => h('option', { value: a, selected: r.kind === a }, b))),
              r.kind === 'attr' ? this._field(r, { k: 'attr', t: 'attr' }, onchange) : null,
              r.kind === 'val' ? null : h('span', { class: 'w' }, 'of'),
              r.kind === 'val' ? null : this._field(r, { k: 'entity', t: 'ent' }, onchange),
              h('select', { onchange: (e) => { r.op = e.target.value; draw(); onchange(); } }, OPS.map(([a, b]) => h('option', { value: a, selected: r.op === a }, b))),
              r.op === 'empty' || r.op === 'notempty' ? null : (() => {
                const vi = h('input', { type: 'text', value: r.val, placeholder: 'e.g. channel', oninput: (e) => { r.val = e.target.value; onchange(); } });
                const sp = this._spec && this._spec.source, st0 = this._spec.steps.indexOf(step) === 0;
                if (r.kind === 'val' && st0 && sp && sp.kind === 'tab') {
                  const names = () => { const L = (this.tabs || []).filter((x) => !sp.tid || x.id === sp.tid), p = sp.tprop || 'name'; return [...new Set(L.flatMap((x) => (x.tabs || []).map((t) => String(t[p] == null ? '' : t[p]))).filter(Boolean))].map((n) => ({ value: n, label: '' })); };
                  return combo(vi, names, (nv) => { r.val = nv; onchange(); });
                }
                return vi;
              })(),
              h('span', { class: 'w' }, '→ image'),
              (() => { const inp = h('input', { type: 'text', value: r.src, placeholder: '/local/image.jpg', oninput: (e) => { r.src = e.target.value; onchange(); } }); return h('span', { style: 'display:inline-flex;gap:6px;align-items:center' }, inp, this._libBtn((u) => { inp.value = u; r.src = u; onchange(); })); })(),
              h('button', { class: 'x', title: 'Remove rule', onclick: () => { step.rows.splice(i, 1); draw(); onchange(); } }, '×'))),
            h('div', null, h('button', { onclick: () => { step.rows.push({ kind: 'val', entity: '', attr: '', op: 'eq', val: '', src: '' }); draw(); } }, '+ another rule')));
        };
        draw(); el = box;
      } else if (f.t === 'dhms') {
        const mk = (k, lab) => [h('input', { type: 'number', min: 0, step: 1, style: 'width:64px', value: step[k] == null ? 0 : step[k], oninput: (e) => { step[k] = e.target.value; onchange(); } }), h('span', { class: 'w' }, lab)];
        el = h('span', { class: 'dhms', style: 'display:inline-flex;flex-wrap:wrap;gap:4px 6px;align-items:center' }, mk('d', 'days'), mk('h', 'hours'), mk('m', 'minutes'), mk('s', 'seconds'));
      } else if (f.t === 'ent') {
        const inp = h('input', { type: 'text', class: 'ent', value: v || '', placeholder: 'empty = entity from step 1', oninput: (e) => { step[f.k] = e.target.value.trim(); onchange(); } });
        el = combo(inp, () => this._entityIds().map((id) => { const st = this._hass.states[id]; return { value: id, label: (st && st.attributes && st.attributes.friendly_name) || '' }; }), (nv) => { step[f.k] = nv; onchange(); this._changed(true); });
      } else if (f.t === 'attr') {
        const inp = h('input', { type: 'text', value: v || '', placeholder: 'e.g. media_title', oninput: (e) => { step[f.k] = e.target.value.trim(); onchange(); } });
        el = combo(inp, () => {
          const eid = step.entity || this._spec.source.entity || this._ent, st = this._hass && this._hass.states && this._hass.states[eid];
          const fmt = (x) => { x = x == null ? 'null' : typeof x === 'object' ? JSON.stringify(x) : String(x); return x.length > 40 ? x.slice(0, 40) + '…' : x; };
          const have = Object.keys((st && st.attributes) || {}), seen = new Set(have);
          return [...have.map((k) => ({ value: k, label: fmt(st.attributes[k]) })), ...this._knownAttrs(eid).filter((k) => !seen.has(k)).map((k) => ({ value: k, label: '(the entity does not report it now)' }))];
        }, (nv) => { step[f.k] = nv; onchange(); this._changed(true); });
      } else if (f.t === 'chk') {
        el = h('input', { type: 'checkbox', checked: !!v, onchange: (e) => { step[f.k] = e.target.checked; onchange(); } });
      } else if (f.t === 'pairs') {
        const box = h('div', { class: 'pairs' });
        const draw = () => {
          box.replaceChildren(...step.pairs.map((p, i) => h('div', { class: 'p' },
            h('span', { class: 'w' }, 'if'), (() => { const inp = h('input', { type: 'text', value: p[0], placeholder: 'e.g. on', oninput: (e) => { p[0] = e.target.value; onchange(); } }); return this._spec.steps.indexOf(step) === 0 ? this._valCombo(inp, (nv) => { p[0] = nv; onchange(); }) : inp; })(),
            h('span', { class: 'w' }, 'show'), h('input', { type: 'text', value: p[1], placeholder: 'e.g. On', oninput: (e) => { p[1] = e.target.value; onchange(); } }),
            h('button', { class: 'x', title: 'Remove pair', onclick: () => { step.pairs.splice(i, 1); draw(); onchange(); } }, '×'))),
            h('div', null, h('button', { onclick: () => { step.pairs.push(['', '']); draw(); } }, '+ another value')));
        };
        draw(); el = box;
      } else {
        el = h('input', { type: 'text', value: v, placeholder: f.ph || '', oninput: (e) => { step[f.k] = e.target.value; onchange(); } });
        if (step.type === 'cond' && f.k === 'val' && this._spec.steps.indexOf(step) === 0) {
          const inp = el, prevSet = () => { inp.dataset.prev = inp.value; };
          inp.addEventListener('focus', prevSet); inp.addEventListener('mousedown', prevSet);
          el = combo(inp, () => (['==', '!=', 'has', 'in'].includes(step.op) ? this._valueOpts() : []), (nv) => { if (step.op === 'in') { const prev = String(inp.dataset.prev || '').trim(); nv = prev && !prev.split(',').map((x) => x.trim()).includes(nv) ? prev + ', ' + nv : nv; inp.value = nv; } step[f.k] = nv; onchange(); });
        }
      }
      wrap.push(el);
      if (f.post) wrap.push(h('span', { class: 'w' }, f.post));
      return wrap;
    }

    _render() {
      this._built = true;
      const sp = this._spec, src = sp.source;
      const root = this._root;
      this._res = []; this._rw = []; this._sels = [];
      /* krok 1: zdroj */
      const entIn0 = h('input', { type: 'text', class: 'ent', value: src.entity, placeholder: this._ent ? 'empty = object / card entity (' + this._ent + ')' : 'pick an entity, e.g. sensor.temperature', oninput: (e) => { const v = e.target.value.trim(); src.entity = v && v === this._ent ? '' : v; this._changed(false); } });
      const entIn = combo(entIn0, () => this._entityIds().map((id) => { const st = this._hass.states[id]; return { value: id, label: (st && st.attributes && st.attributes.friendly_name) || '' }; }), (v) => { src.entity = v && v === this._ent ? '' : v; this._changed(src.kind === 'attribute'); });
      const kindSel = h('select', { onchange: (e) => { src.kind = e.target.value; this._changed(true); } },
        h('option', { value: 'state', selected: src.kind !== 'attribute' && src.kind !== 'slider' && src.kind !== 'tab' && src.kind !== 'multi' }, 'entity state (e.g. 21.5, on, off)'),
        h('option', { value: 'attribute', selected: src.kind === 'attribute' }, 'entity attribute (e.g. brightness, humidity)'),
        h('option', { value: 'slider', selected: src.kind === 'slider' }, 'slider value (live, changes while dragging)'),
        h('option', { value: 'tab', selected: src.kind === 'tab' }, 'active tab (of a Tabs object)'),
        h('option', { value: 'multi', selected: src.kind === 'multi' }, 'several entities – join texts of those that match'));
      const isSl = src.kind === 'slider';
      const sidIn = h('input', { type: 'text', class: 'ent', value: src.sid || '', placeholder: 'slider object id, e.g. slider_1 (empty = the slider moved last)', oninput: (e) => { src.sid = e.target.value.trim(); this._changed(false); } });
      const isTb = src.kind === 'tab';
      const tabsList = this.tabs || [];
      const tbHint = isTb ? h('div', { class: 'hint', style: 'margin:-4px 0 6px' }) : null;
      const tbUpd = () => { if (!tbHint) return; const p = src.tprop || 'name', L = tabsList.filter((x) => !src.tid || x.id === src.tid); tbHint.textContent = L.length ? L.map((x) => x.id + ': ' + (x.tabs || []).map((t) => '“' + (t[p] == null ? '' : t[p]) + '”').join(', ')).join('  |  ') : 'No Tabs object found in this card.'; };
      const tidIn0 = h('input', { type: 'text', class: 'ent', value: src.tid || '', placeholder: tabsList.length === 1 ? 'empty = ' + tabsList[0].id + ' (the only Tabs object)' : 'Tabs object id (empty = the one switched last)', oninput: (e) => { src.tid = e.target.value.trim(); tbUpd(); this._changed(false); } });
      const tidIn = combo(tidIn0, () => tabsList.map((x) => ({ value: x.id, label: (x.name || '') + (x.tabs && x.tabs.length ? ' – ' + x.tabs.map((t) => t.name).join(', ') : '') })), (v) => { src.tid = v; tbUpd(); this._changed(false); });
      const tpSel = h('select', { onchange: (e) => { src.tprop = e.target.value; tbUpd(); this._changed(false); } }, [['name', 'name (the tab title)'], ['value', 'value (the tab’s “value” field)'], ['id', 'id (internal object id)']].map(([a, b]) => h('option', { value: a, selected: (src.tprop || 'name') === a }, b)));
      tbUpd();
      const isMl = src.kind === 'multi';
      const row1 = h('div', { class: 'row' }, h('span', { class: 'no' }, '1'), h('span', { class: 'w' }, 'I want to find out'), kindSel, isMl ? null : isTb ? [tabsList.length > 1 ? [h('span', { class: 'w' }, 'of the Tabs object'), tidIn] : null, h('span', { class: 'w' }, tabsList.length > 1 ? 'and take the tab’s' : 'take the tab’s'), tpSel] : isSl ? [h('span', { class: 'w' }, 'of the slider object'), sidIn] : [h('span', { class: 'w' }, 'entity'), entIn]);
      let mlBox = null;
      if (isMl) {
        src.rows = src.rows || [{ entity: '', attr: '', op: 'eq', val: 'on', text: '' }];
        const entOpts = () => this._entityIds().map((id) => { const st = this._hass.states[id]; return { value: id, label: (st && st.attributes && st.attributes.friendly_name) || '' }; });
        const OPS = [['eq', 'is'], ['ne', 'is not'], ['has', 'contains'], ['gt', '> (number)'], ['lt', '< (number)']];
        const rowsBox = h('div', null);
        const drawRows = () => {
          rowsBox.replaceChildren(...src.rows.map((r, i) => {
            const e0 = h('input', { type: 'text', class: 'ent', value: r.entity || '', placeholder: 'entity, e.g. climate.living_room', oninput: (e) => { r.entity = e.target.value.trim(); this._changed(false); } });
            return h('div', { class: 'row' }, h('span', { class: 'w' }, 'If'), combo(e0, entOpts, (v) => { r.entity = v; this._changed(false); }),
              h('input', { type: 'text', style: 'width:110px', value: r.attr || '', title: 'Attribute (empty = the state)', placeholder: 'attribute (opt.)', oninput: (e) => { r.attr = e.target.value.trim(); this._changed(false); } }),
              h('select', { onchange: (e) => { r.op = e.target.value; this._changed(false); } }, OPS.map(([k, l]) => h('option', { value: k, selected: (r.op || 'eq') === k }, l))),
              h('input', { type: 'text', style: 'width:110px', value: r.val == null ? '' : r.val, placeholder: 'e.g. on, heat', oninput: (e) => { r.val = e.target.value; this._changed(false); } }),
              h('span', { class: 'w' }, 'add'), h('input', { type: 'text', style: 'width:150px', value: r.text || '', placeholder: 'text (empty = entity name)', oninput: (e) => { r.text = e.target.value; this._changed(false); } }),
              h('button', { class: 'x', title: 'Move up', style: 'color:inherit', onclick: () => { if (i > 0) { [src.rows[i - 1], src.rows[i]] = [src.rows[i], src.rows[i - 1]]; drawRows(); this._changed(false); } } }, '↑'),
              h('button', { class: 'x', title: 'Remove row', onclick: () => { src.rows.splice(i, 1); drawRows(); this._changed(false); } }, '×'));
          }), h('div', { class: 'add' }, h('button', { onclick: () => { src.rows.push({ entity: '', attr: '', op: 'eq', val: 'on', text: '' }); drawRows(); } }, '+ Add entity')));
        };
        drawRows();
        const tin = (k, ph, w, d) => h('input', { type: 'text', style: 'width:' + w + 'px', value: src[k] == null ? (d || '') : src[k], placeholder: ph, oninput: (e) => { src[k] = e.target.value; this._changed(false); } });
        mlBox = h('div', null, h('div', { class: 'hint' }, 'Every entity whose state (or attribute) matches adds its text; the texts are joined into one. Several values in one field: “on, heat”. Example for zone heating: entity = the valve / climate, attribute empty, is “on” (or attribute hvac_action is “heating”), text = the room name.'), rowsBox,
          h('div', { class: 'row' }, h('span', { class: 'w' }, 'Before the texts'), tin('pre', 'e.g. Heating: ', 150), h('span', { class: 'w' }, 'separator'), tin('sep', ', ', 90, ', '), h('span', { class: 'w' }, 'after'), tin('post', '', 90),
            h('span', { class: 'w' }, 'when nothing matches show'), tin('none', 'e.g. Heating is off', 170)));
      }
      let slRow = null;
      if (isSl) {
        const fk = src.fbKind || 'none';
        const fkSel = h('select', { onchange: (e) => { src.fbKind = e.target.value; this._changed(true); } },
          h('option', { value: 'none', selected: fk === 'none' }, 'nothing (the fallback text below)'),
          h('option', { value: 'state', selected: fk === 'state' }, 'the entity state'),
          h('option', { value: 'attribute', selected: fk === 'attribute' }, 'an entity attribute'));
        slRow = h('div', { class: 'row' }, h('span', { class: 'w' }, 'Until the slider has been moved, show'), fkSel);
        if (fk !== 'none') {
          const fe0 = h('input', { type: 'text', class: 'ent', value: src.fbEnt || '', placeholder: this._ent ? 'empty = object / card entity (' + this._ent + ')' : 'pick an entity, e.g. climate.living_room', oninput: (e) => { const v = e.target.value.trim(); src.fbEnt = v && v === this._ent ? '' : v; this._changed(false); } });
          slRow.append(h('span', { class: 'w' }, 'of'), combo(fe0, () => this._entityIds().map((id) => { const st = this._hass.states[id]; return { value: id, label: (st && st.attributes && st.attributes.friendly_name) || '' }; }), (v) => { src.fbEnt = v && v === this._ent ? '' : v; this._changed(false); }));
          if (fk === 'attribute') slRow.append(h('span', { class: 'w' }, 'attribute'), h('input', { type: 'text', value: src.fbAttr || '', placeholder: 'e.g. temperature', oninput: (e) => { src.fbAttr = e.target.value.trim(); this._changed(false); } }));
        }
      }
      if (src.kind === 'attribute') {
        const attrIn0 = h('input', { type: 'text', value: src.attr, placeholder: 'attribute name', oninput: (e) => { src.attr = e.target.value.trim(); this._changed(false); } });
        this._attrIn = combo(attrIn0, () => {
          const eid2 = src.entity || this._ent, st = this._hass && this._hass.states && this._hass.states[eid2];
          const have = this._attrs(src.entity), seen = new Set(have);
          const fmt = (v) => { v = v == null ? 'null' : typeof v === 'object' ? JSON.stringify(v) : String(v); return v.length > 40 ? v.slice(0, 40) + '…' : v; };
          const out = have.map((k) => ({ value: k, label: fmt(st.attributes[k]) }));
          this._knownAttrs(eid2).forEach((k) => { if (!seen.has(k)) { seen.add(k); out.push({ value: k, label: '(the entity does not report it now – state “' + (st ? st.state : '') + '“)' }); } });
          if (this._allAttrs) {
            /* all attributes of all entities in Home Assistant – first from the same domain, then the others */
            const dom = String(eid2 || '').split('.')[0], sts = (this._hass && this._hass.states) || {}, more = new Map();
            Object.keys(sts).forEach((id) => { const same = id.split('.')[0] === dom; Object.keys(sts[id].attributes || {}).forEach((k) => { if (seen.has(k)) return; const m = more.get(k); if (!m) more.set(k, { id, same, n: 1 }); else { m.n++; if (same && !m.same) { m.id = id; m.same = true; } } }); });
            [...more.entries()].sort((a, b) => (b[1].same - a[1].same) || a[0].localeCompare(b[0])).forEach(([k, m]) => out.push({ value: k, label: '(from another entity: ' + m.id + (m.n > 1 ? ' and ' + (m.n - 1) : '') + ')' }));
          }
          return out;
        }, (v) => { src.attr = v; this._changed(true); });
        this._attrAll = h('input', { type: 'checkbox', checked: !!this._allAttrs, onchange: (e) => { this._allAttrs = e.target.checked; this._attrIn.querySelector('input').focus(); } });
        row1.append(h('span', { class: 'w' }, 'attribute'), this._attrIn, h('label', { class: 'w', style: 'display:inline-flex;align-items:center;gap:4px;cursor:pointer' }, this._attrAll, 'show all attributes'));
      }
      const r1 = h('span', { class: 'res' }); row1.append(r1); this._res.push(r1);
      let tip = null;
      if (src.kind === 'attribute' && /^brightness$/i.test(src.attr || '') && !sp.steps.some((x) => x.type === 'percent')) {
        tip = h('div', { class: 'row', style: 'background:rgba(255,193,7,.15);border-color:rgba(255,193,7,.6)' },
          h('span', { class: 'w', style: 'color:var(--primary-text-color,#212121)' }, 'Note: the brightness attribute has a range of 0–255, not 0–100 %. If you want to work with percentages (ranges, rounding…), add a conversion:'),
          h('button', { onclick: () => { sp.steps.unshift(newStep('percent')); this._changed(true); } }, '+ Convert to percent'));
      }

      /* kroky */
      const tEnd = this._mode === 'bool' && sp.steps.length > 0 && sp.steps[sp.steps.length - 1].type === 'time';
      const rows = sp.steps.map((st, i) => {
        const d = STEPS[st.type] || STEPS.round;
        const typeSel = h('select', { onchange: (e) => { sp.steps[i] = newStep(e.target.value); this._changed(true); } }, STEP_ORDER.map((k) => h('option', { value: k, selected: k === st.type }, STEPS[k].label)));
        this._sels.push({ el: typeSel, at: i, cur: () => st.type, list: (k, c) => stepsFor(k, c).map((x) => [x, STEPS[x].label]), sig: null });
        const r = h('span', { class: 'res' }); this._res.push(r);
        const mv = (dir) => { const j = i + dir; if (j < 0 || j >= sp.steps.length) return; [sp.steps[i], sp.steps[j]] = [sp.steps[j], sp.steps[i]]; this._changed(true); };
        const wn = (st.type === 'ranges' || st.type === 'cond' || st.type === 'time') ? h('div', { class: 'wn' }) : null; if (wn) this._rw.push({ i, el: wn });
        return h('div', { class: 'row' }, h('span', { class: 'no' }, String(i + 2)), h('span', { class: 'w' }, 'Then'), typeSel,
          d.fields.filter((f) => !(tEnd && i === sp.steps.length - 1 && (f.k === 'then' || f.k === 'else'))).map((f) => this._field(st, f, () => this._changed(false))),
          r,
          h('button', { class: 'x', style: 'color:inherit', title: 'Move up', onclick: () => mv(-1) }, '↑'),
          h('button', { class: 'x', style: 'color:inherit', title: 'Move down', onclick: () => mv(1) }, '↓'),
          h('button', { class: 'x', title: 'Remove step', onclick: () => { sp.steps.splice(i, 1); this._changed(true); } }, '×'), wn);
      });

      const bool = this._mode === 'bool';
      let testRow = null; this._tw = null;
      if (bool && !tEnd) {
        const t = sp.test;
        const kd = this._kindAt(sp.steps.length);
        /* the value is a time → the condition is immediately "remaining time less / greater than" (an "equals" comparison makes no sense for time) */
        /* the source changed to a value that is not a time (e.g. from the finishes_at attribute to the entity state) → the time comparison no longer makes sense */
        if (kd !== 'time' && kd !== 'unknown' && /^t(lt|gt)$/.test(t.op)) { t.op = '=='; t.val = ''; t.val2 = ''; }
        if (kd === 'time' && !/^t(lt|gt)$/.test(t.op) && (t.op === '==' || !t.op) && !String(t.val || '').trim()) t.op = 'tlt';
        const opSel = h('select', { onchange: (e) => { t.op = e.target.value; this._changed(true); } }, testsFor(kd, t.op).map(([k, l]) => h('option', { value: k, selected: k === t.op }, l)));
        this._sels.push({ el: opSel, at: sp.steps.length, cur: () => t.op, list: (k, c) => testsFor(k, c), sig: null });
        const isT = t.op === 'tlt' || t.op === 'tgt';
        if (isT && t.m == null && t.d == null && t.h == null && t.s == null) { t.d = 0; t.h = 0; t.m = 5; t.s = 0; }
        const isNum = ['>', '<', '>=', '<=', 'between'].includes(t.op);
        const vIn = h('input', { type: 'text', value: t.val, placeholder: t.op === 'between' ? 'from' : t.op === 'in' ? 'e.g. on, home' : isNum ? 'number' : 'e.g. playing || paused', oninput: (e) => { t.val = e.target.value; this._changed(false); } });
        const vPlain = vIn;
        let vEl = vIn;
        if (!isNum && !isT && !sp.steps.length) { vIn.addEventListener('focus', () => { vIn.dataset.prev = vIn.value; }); vIn.addEventListener('mousedown', () => { vIn.dataset.prev = vIn.value; }); vEl = this._valCombo(vIn, (nv) => { t.val = nv; this._changed(false); }, t.op === 'in'); }
        const v2 = t.op === 'between' ? [h('span', { class: 'w' }, 'a'), h('input', { type: 'text', value: t.val2, placeholder: 'to', oninput: (e) => { t.val2 = e.target.value; this._changed(false); } })] : null;
        const r = h('span', { class: 'res' }); this._res.push(r);
        this._tw = h('div', { class: 'wn' });
        const addAlt = (join) => { (t.or = t.or || []).push(Object.assign({ op: t.op === 'between' || isNum ? t.op : join === 'and' ? '!=' : '==', val: '', val2: '' }, join === 'and' ? { join: 'and' } : {})); this._changed(true); };
        const orBtn = isT ? null : h('span', { style: 'display:inline-flex;gap:4px' },
          h('button', { title: 'Add another comparison – at least one must hold', onclick: () => addAlt('or') }, '+ or'),
          h('button', { title: 'Add another comparison – this one must hold too', onclick: () => addAlt('and') }, '+ and'));
        testRow = h('div', { class: 'row' }, h('span', { class: 'no' }, String(sp.steps.length + 2)), h('span', { class: 'w' }, isT ? 'The condition holds if' : 'The condition holds if the value is'), opSel, ...(isT ? this._field(t, { t: 'dhms' }, () => this._changed(false)) : [vEl, v2]), orBtn, r, this._tw);
        /* "or" alternatives */
        if (!isT && Array.isArray(t.or) && t.or.length) {
          const alts = t.or.map((a, i) => {
            const aNum = ['>', '<', '>=', '<=', 'between'].includes(a.op);
            const sel = h('select', { onchange: (e) => { a.op = e.target.value; this._changed(true); } }, testsFor(kd, a.op).filter(([k]) => k !== 'tlt' && k !== 'tgt').map(([k, l]) => h('option', { value: k, selected: k === a.op }, l)));
            const ai = h('input', { type: 'text', value: a.val || '', placeholder: a.op === 'between' ? 'from' : a.op === 'in' ? 'e.g. on, home' : aNum ? 'number' : 'e.g. paused', oninput: (e) => { a.val = e.target.value; this._changed(false); } });
            const aEl = !aNum && !sp.steps.length ? this._valCombo(ai, (nv) => { a.val = nv; this._changed(false); }, a.op === 'in') : ai;
            const a2 = a.op === 'between' ? [h('span', { class: 'w' }, 'a'), h('input', { type: 'text', value: a.val2 || '', placeholder: 'to', oninput: (e) => { a.val2 = e.target.value; this._changed(false); } })] : null;
            const jn = h('select', { style: 'font-weight:600;color:var(--primary-color,#03a9f4)', onchange: (e) => { if (e.target.value === 'and') a.join = 'and'; else delete a.join; this._changed(true); } },
              h('option', { value: 'or', selected: a.join !== 'and' }, 'OR'), h('option', { value: 'and', selected: a.join === 'and' }, 'AND'));
            /* what is compared: the value above (default) or the state / an attribute of an entity – e.g. "state = playing AND attribute contains /track/" */
            const sk = (a.src && a.src.kind) || '';
            const srcSel = h('select', { title: 'What this comparison looks at', onchange: (e) => { if (!e.target.value) delete a.src; else a.src = Object.assign({ entity: '', attr: '' }, a.src || {}, { kind: e.target.value }); this._changed(true); } },
              [['', 'if the value is'], ['state', 'if the state is'], ['attribute', 'if the attribute is']].map(([k, l]) => h('option', { value: k, selected: k === sk }, l)));
            const srcExtra = sk ? [h('input', { type: 'text', value: a.src.entity || '', placeholder: 'entity (empty = same)', style: 'max-width:190px', oninput: (e) => { a.src.entity = e.target.value.trim(); this._changed(false); } }),
              sk === 'attribute' ? h('input', { type: 'text', value: a.src.attr || '', placeholder: 'attribute', style: 'max-width:150px', oninput: (e) => { a.src.attr = e.target.value.trim(); this._changed(false); } }) : null] : [];
            return h('div', { class: 'row', style: 'margin-left:30px' }, jn, srcSel, ...srcExtra, sel, aEl, a2,
              h('button', { class: 'x', title: 'Remove', onclick: () => { t.or.splice(i, 1); if (!t.or.length) delete t.or; this._changed(true); } }, '✕'));
          });
          const mix = t.or.some((a) => a.join === 'and') && t.or.some((a) => a.join !== 'and');
          testRow = h('div', null, testRow, ...alts, mix ? h('div', { class: 'note', style: 'margin:0 0 6px 30px' }, 'In a combination “and” is evaluated before “or” (A and B or C = (A and B) or C).') : null);
        }
      }

      const addSel = h('select', { onchange: (e) => { if (e.target.value) { sp.steps.push(newStep(e.target.value)); this._changed(true); } } },
        h('option', { value: '' }, '+ Add another step…'), STEP_ORDER.map((k) => h('option', { value: k }, STEPS[k].label)));
      this._sels.push({ el: addSel, at: sp.steps.length, cur: () => '', list: (k) => [['', '+ Add another step…'], ...stepsFor(k, '').map((x) => [x, STEPS[x].label])], sig: null });
      const preSel = h('select', { onchange: (e) => { const p = PRESETS[+e.target.value]; if (!p) return; const o = p[1]; sp.source.kind = o.kind; sp.source.attr = o.attr || ''; sp.steps = o.steps.map((t, i) => Object.assign(newStep(t), (o.over || [])[i] || {})); this._changed(true); } },
        h('option', { value: '' }, 'Start from an example…'), PRESETS.map((p, i) => h('option', { value: i }, p[0])));
      const fbIn = h('input', { type: 'text', style: 'width:200px', value: sp.fallback, placeholder: 'e.g. —  (empty = nothing)', oninput: (e) => { sp.fallback = e.target.value; this._changed(false); } });
      const fbAIn = h('input', { type: 'text', style: 'width:200px', value: sp.fallbackAttr || '', placeholder: 'e.g. not working  (empty = as below)', oninput: (e) => { sp.fallbackAttr = e.target.value; this._changed(false); } });

      this._fbA = src.kind === 'attribute' ? h('div', { class: 'row' }, h('span', { class: 'w' }, 'If the entity does not report the attribute right now (e.g. in the idle state), show:'), fbAIn, this._libBtn((u) => { fbAIn.value = u; sp.fallbackAttr = u; this._changed(false); })) : null;
      this._fbE = h('div', { class: 'row' }, h('span', { class: 'w' }, src.kind === 'slider' ? 'If there is no value yet (the slider has not been moved and nothing is set above), show:' : 'If the entity does not exist, is unavailable or unknown, show:'), fbIn, this._libBtn((u) => { fbIn.value = u; sp.fallback = u; this._changed(false); }));
      /* remember the last value: while the entity is unavailable (e.g. a select of a vacuum while it cleans) the last valid value is shown (kept in this browser) */
      this._keepE = h('label', { class: 'row', style: 'cursor:pointer;gap:6px;align-items:center' }, h('input', { type: 'checkbox', checked: !!sp.keep, onchange: (e) => { if (e.target.checked) sp.keep = true; else delete sp.keep; this._changed(true); } }), h('span', { class: 'w' }, 'Remember the last value - while the entity is unavailable or unknown, show the last valid one (the text above is used only when there is none yet)'));
      this._out = h('div', { class: 'out' }, h('small', null, 'Result now'), h('div', { class: 'v' }));
      this._code = h('textarea', { readonly: true, spellcheck: 'false' });
      const copyBtn = h('button', { class: 'pri', onclick: async () => { try { await navigator.clipboard.writeText(this._code.value); } catch (e) { this._code.select(); document.execCommand('copy'); } copyBtn.textContent = 'Copied ✓'; setTimeout(() => { copyBtn.textContent = 'Copy the template'; }, 1500); } }, 'Copy the template');

      const style = h('style', null, CSS);
      root.replaceChildren(style, h('div', { class: 'wrap' },
        h('h3', null, bool ? 'Helper: condition (holds / does not hold)' : 'Template helper'),
        h('div', { class: 'hint' }, bool ? 'Build a condition from steps: find out the state or attribute of an entity, optionally adjust it, and at the end say when the condition should count as met. Below it you immediately see whether it holds now, and the finished template. You don’t need to program anything.' : 'Build a sentence from steps. Below it you immediately see the result and the finished template that you paste into a text or another field of the card. You don’t need to program anything.'),
        bool ? null : h('div', { class: 'bar' }, preSel),
        row1, mlBox, tbHint, slRow, tip, rows,
        h('div', { class: 'add' }, addSel),
        bool ? null : this._fbA,
        bool ? testRow : (isMl ? null : this._fbE),
        bool || isMl || src.kind === 'slider' || src.kind === 'tab' ? null : this._keepE,
        bool || src.kind !== 'attribute' ? null : (this._fbN = h('div', { class: 'hint', style: 'margin:-4px 0 6px' }, 'Only the text that currently applies according to what the entity reports is shown. The other text stays saved and is used when that situation occurs.')),
        this._out,
        h('div', { class: 'hint', style: 'margin-bottom:2px' }, 'Finished template (paste it into a field in the card):'),
        this._code,
        h('div', { class: 'bar' }, copyBtn),
        h('div', { class: 'note' }, 'The template is always evaluated over the real values in Home Assistant, so the preview is the same as the result in the card. For an entity from another card the template redraws itself after its state changes.')));
      this._refresh();
    }

    _limitAt(i) {
      const src = this._spec.source; if (src.kind === 'slider' || src.kind === 'tab' || src.kind === 'multi') return null; let lim = baseLimits(this._hass, src.entity || this._ent, src.kind, src.attr);
      for (let k = 0; k < i && lim; k++) lim = foldLimit(lim, this._spec.steps[k]);
      return lim;
    }
    /* warnings for ranges and conditions: values outside the allowed range of the entity */
    _stepWarn(st, i) {
      const lim = this._limitAt(i), out = [];
      const chk = (txt, from, to) => {
        const f = String(from) === '' || from == null ? null : NUM(from), t = String(to) === '' || to == null ? null : NUM(to);
        if (f !== null && t !== null && f > t) out.push(txt + ': „od“ (' + fmtN(f) + ') is greater than “to” (' + fmtN(t) + '), the range never matches.');
        if (!lim) return;
        if ((f !== null && f > lim.max) || (t !== null && t < lim.min)) out.push(txt + ' is entirely outside the allowed range ' + fmtN(lim.min) + ' – ' + fmtN(lim.max) + ', it never shows.');
        else {
          if (f !== null && f < lim.min) out.push(txt + ': „od“ ' + fmtN(f) + ' is below the lowest possible value ' + fmtN(lim.min) + '.');
          if (t !== null && t > lim.max) out.push(txt + ': „do“ ' + fmtN(t) + ' is above the highest possible value ' + fmtN(lim.max) + '.');
        }
      };
      if (st.type === 'ranges') (st.rows || []).forEach((r, k) => chk('Range ' + (k + 1), r.from, r.to));
      else if (st.type === 'test' && st.op === 'between') chk('Condition range', st.val, st.val2);
      else if ((st.type === 'cond' || st.type === 'test') && lim && ['>', '<', '>=', '<=', '=='].includes(st.op) && String(st.val) !== '' && !isNaN(parseFloat(String(st.val).replace(',', '.')))) {
        const v = NUM(st.val);
        if (v < lim.min || v > lim.max) out.push('The compared value ' + fmtN(v) + ' is outside the allowed range ' + fmtN(lim.min) + ' – ' + fmtN(lim.max) + '.');
      }
      return { lim, out };
    }
    /* explanation of why the result is empty */
    _diag() {
      const sp = this._spec, src = sp.source, hs = this._hass;
      if (src.kind === 'tab') return 'The active tab exists only in the card on the dashboard (the tab that is shown now) – this preview cannot switch tabs, so it is empty here. Add the steps and rules as usual; they work on the dashboard.';
      if (src.kind === 'slider') return 'The slider value exists only in the card on the dashboard (while the slider is being dragged and after it) – this preview cannot move a slider, so it is empty here unless a value for “until the slider has been moved” is set.';
      const eid = src.entity || this._ent;
      if (!eid) return 'No entity is selected (and the card has no entity of its own).';
      const st = hs && hs.states && hs.states[eid];
      if (!st) return 'Entity “' + eid + '” was not found in Home Assistant.';
      if (src.kind === 'attribute') {
        if (!src.attr) return 'Pick an attribute.';
        const keys = Object.keys(st.attributes || {});
        if (!keys.includes(src.attr)) return this._knownAttrs(eid).includes(src.attr) ? 'The attribute “' + src.attr + '” the entity does not report now – it is in the state “' + st.state + '”. It appears only when the device reports it (e.g. after turning on). The template is ready. Set the text for this period in the row “If the entity does not report the attribute right now”, otherwise the result will be empty.' : 'The entity has no attribute “' + src.attr + '”. It has: ' + keys.join(', ') + '.';
        const v = st.attributes[src.attr];
        if (v === null || v === undefined || v === '') return 'The attribute “' + src.attr + '” has an empty value now – the entity is currently in the state “' + st.state + '”. It gets a value once the device reports it (e.g. when the light is on).';
      } else if (st.state === 'unavailable' || st.state === 'unknown') return 'The entity is now in the state “' + st.state + '“.';
      return 'The result is empty.';
    }
    _fbMode() {
      const src = this._spec.source, hs = this._hass, eid = src.entity || this._ent;
      if (src.kind !== 'attribute') return 'ent';
      if (!hs || !hs.states || !eid) return 'both';
      const st = hs.states[eid];
      if (!st || st.state === 'unavailable' || st.state === 'unknown') return 'ent';
      const v = (st.attributes || {})[src.attr];
      return v === undefined || v === null || v === '' ? 'attr' : 'both';
    }
    _refresh() {
      if (!this._out) return;
      const sp = this._spec, hs = this._hass;
      const bool = this._mode === 'bool';
      const full = run(body(sp, undefined, this._mode), hs, this._ent);
      const noEnt = !!(sp.source.entity && hs && !(hs.states && hs.states[sp.source.entity]));
      const v = this._out.querySelector('.v'); v.textContent = bool ? (!full.ok ? full.value : full.value === 'true' ? '✔ holds (true)' : '✘ does not hold (false)') : (full.value === '' ? '(empty)' : full.value);
      this._out.classList.toggle('err', !full.ok);
      let dg = this._out.querySelector('.d'); if (!dg) { dg = h('div', { class: 'd' }); this._out.append(dg); }
      if (bool) { const dd = this._diag(); dg.textContent = full.ok && full.value === 'false' && dd !== 'The result is empty.' ? dd : ''; }
      else dg.textContent = full.ok && full.value === '' ? this._diag() : '';
      this._out.firstChild.textContent = noEnt ? 'Entity “' + sp.source.entity + '” was not found' : (bool ? 'Condition now' : 'Result now');
      this._code.value = generate(sp, this._mode);
      /* for an attribute only the text that currently applies is shown: entity available but the attribute not reported → the first; entity unavailable / missing → the second */
      if (this._fbA && this._fbE && this._fbMode) { const m = this._fbMode(); this._fbA.style.display = m === 'ent' ? 'none' : ''; this._fbE.style.display = m === 'attr' ? 'none' : ''; }
      /* offer of steps and conditions by the value kind at the given place */
      (this._sels || []).forEach((z) => {
        const kind = this._kindAt(z.at);
        const cur = z.cur(), sig = kind + '|' + cur;
        if (z.sig === sig) return; z.sig = sig;
        z.el.replaceChildren(...z.list(kind, cur).map(([val, lab]) => h('option', { value: val, selected: val === cur }, lab)));
      });
      /* preview step by step */
      (this._rw || []).forEach((w) => {
        const st = sp.steps[w.i]; if (!st) return;
        const r = this._stepWarn(st, w.i);
        const tinfo = st.type === 'time' ? [h('div', { class: 'lim' }, 'Remaining time now: ' + fmtDur(tmFn(run(body(sp, w.i), hs, this._ent).value)) + ' (compared value: ' + fmtDur(dhmsSec(st)) + ').')] : [];
        w.el.replaceChildren(...tinfo, ...(r.lim ? [h('div', { class: 'lim' }, 'Allowed range of this value: ' + fmtN(r.lim.min) + ' – ' + fmtN(r.lim.max) + ' (' + r.lim.why + ').')] : []), ...r.out.map((m) => h('div', { class: 'bad' }, '⚠ ' + m)));
      });
      if (this._tw) { const r = this._stepWarn(Object.assign({ type: 'test' }, sp.test), sp.steps.length); const tt = sp.test && (sp.test.op === 'tlt' || sp.test.op === 'tgt') ? [h('div', { class: 'lim' }, 'Remaining time now: ' + fmtDur(tmFn(run(body(sp, sp.steps.length), hs, this._ent).value)) + ' (compared value: ' + fmtDur(dhmsSec(sp.test)) + ').')] : []; this._tw.replaceChildren(...tt, ...(r.lim ? [h('div', { class: 'lim' }, 'Allowed range of this value: ' + fmtN(r.lim.min) + ' – ' + fmtN(r.lim.max) + ' (' + r.lim.why + ').')] : []), ...r.out.map((m) => h('div', { class: 'bad' }, '⚠ ' + m))); }
      this._res.forEach((el, i) => {
        const r = run(body(sp, i) /* i = number of steps before this row */, hs, this._ent);
        el.replaceChildren('→ ', h('b', null, r.value === '' ? '(empty)' : r.value));
      });
    }
  }
  if (!customElements.get('magic-cards-template')) customElements.define('magic-cards-template', TemplateHelperEl);
  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === 'magic-cards-template')) window.customCards.push({ type: 'magic-cards-template', name: 'Magic Cards – templates', description: 'Template helper [[[ ]]] – build a template by clicking' });

  /* ───────────────────────── Jinja helper ───────────────────────── */
  /* Jinja templates {{ }} are evaluated by Home Assistant (the server). The helper builds the template by clicking or from examples
   * and gets the preview directly from Home Assistant through the websocket render_template. */
  const JQ = (s) => "'" + String(s == null ? '' : s).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
  const JN = (v) => { const n = parseFloat(String(v).replace(',', '.')); return isNaN(n) ? 0 : n; };
  const JISNUM = (v) => /^\s*-?\d+([.,]\d+)?\s*$/.test(String(v == null ? '' : v));
  const JLIT = (v) => (JISNUM(v) ? String(JN(v)) : JQ(v));
  const jPairs = (txt) => String(txt || '').split(/\r?\n/).map((l) => l.trim()).filter(Boolean).map((l) => { const i = l.indexOf('='); return i < 0 ? [l, l] : [l.slice(0, i).trim(), l.slice(i + 1).trim()]; });
  const JDIV = { s: 1, min: 60, h: 3600, d: 86400 };
  const JUNITS = [['s', 'seconds'], ['min', 'minutes'], ['h', 'hours'], ['d', 'days']];

  const JSTEPS = {
    num: { label: 'convert to a number', fields: [{ k: 'def', t: 'num', def: 0, pre: 'if that is not possible, use' }], gen: (s) => `v | float(${JN(s.def)})` },
    round: { label: 'round', fields: [{ k: 'n', t: 'num', def: 1, pre: 'to', post: 'decimal places' }, { k: 'comma', t: 'chk', def: true, post: 'decimal comma' }],
      gen: (s) => { const n = Math.max(0, Math.min(10, Math.round(JN(s.n)))); const e = n === 0 ? 'v | float(0) | round(0) | int' : `v | float(0) | round(${n})`; return s.comma ? `(${e}) | string | replace('.', ',')` : e; } },
    calc: { label: 'calculate', fields: [{ k: 'op', t: 'sel', def: '/', opts: [['+', 'add'], ['-', 'subtract'], ['*', 'multiply by'], ['/', 'divide by']] }, { k: 'val', t: 'num', def: 1000, pre: 'the number' }],
      gen: (s) => `(v | float(0)) ${s.op || '/'} ${JN(s.val)}` },
    dur: { label: 'seconds → time', fields: [{ k: 'fmt', t: 'sel', def: 'auto', pre: 'format', opts: [['auto', 'm:ss, with hours only when needed (3:25 / 1:03:25)'], ['hms', 'hh:mm:ss (00:03:25)'], ['ms', 'mm:ss, minutes in total (205:09)']] }],
      gen: (s) => { const A = '(v | float(0) | abs | int)'; if (s.fmt === 'hms') return `'%02d:%02d:%02d' | format(${A} // 3600, ${A} % 3600 // 60, ${A} % 60)`; if (s.fmt === 'ms') return `'%02d:%02d' | format(${A} // 60, ${A} % 60)`; return `(('%d:%02d:%02d' | format(${A} // 3600, ${A} % 3600 // 60, ${A} % 60)) if ${A} >= 3600 else ('%d:%02d' | format(${A} // 60, ${A} % 60)))`; } },
    percent: { label: 'convert to percent', fields: [{ k: 'max', t: 'num', def: 255, pre: 'maximum is' }], gen: (s) => `((v | float(0)) / ${JN(s.max) || 1} * 100) | round(0) | int` },
    int: { label: 'integer', fields: [], gen: () => 'v | int(0)' },
    prefix: { label: 'add text before', fields: [{ k: 'text', t: 'text', def: 'Temperature: ' }], gen: (s) => `${JQ(s.text)} ~ v` },
    suffix: { label: 'add text after', fields: [{ k: 'text', t: 'text', def: ' °C' }], gen: (s) => `v ~ ${JQ(s.text)}` },
    statetext: { label: 'add text from the entity state', fields: [{ k: 'pos', t: 'sel', def: 'after', opts: [['after', 'after the value'], ['before', 'before the value']] }, { k: 'sep', t: 'text', def: ' / ', pre: 'separator' },
      { k: 'entity', t: 'text', def: '', pre: 'entity state (empty = from step 1)' }],
      gen: (s, src) => { const e = s.entity || (src && src.entity) || 'sensor.my_entity', a = `states(${JQ(e)})`;
        return `((${s.pos === 'before' ? `${a} ~ ${JQ(s.sep)} ~ v` : `v ~ ${JQ(s.sep)} ~ ${a}`}) if has_value(${JQ(e)}) else v)`; } },
    attrtext: { label: 'add text from an attribute', fields: [{ k: 'pos', t: 'sel', def: 'after', opts: [['after', 'after the value'], ['before', 'before the value']] }, { k: 'sep', t: 'text', def: ' / ', pre: 'separator' },
      { k: 'attr', t: 'text', def: 'media_title', pre: 'attribute' }, { k: 'entity', t: 'text', def: '', pre: 'entity (empty = from step 1)' }],
      gen: (s, src) => { const e = s.entity || (src && src.entity) || 'sensor.my_entity', a = `state_attr(${JQ(e)}, ${JQ(s.attr)})`;
        return `((${s.pos === 'before' ? `(${a} | string) ~ ${JQ(s.sep)} ~ v` : `v ~ ${JQ(s.sep)} ~ (${a} | string)`}) if ${a} not in [None, ''] else v)`; } },
    map: { label: 'translate values', fields: [{ k: 'pairs', t: 'area', def: 'on=On\noff=Off\nunavailable=Unavailable', post: 'each line value=text' }],
      gen: (s) => `{${jPairs(s.pairs).map(([a, b]) => JQ(a) + ': ' + JQ(b)).join(', ')}}.get(v | string, v)` },
    cmp: { label: 'if … then … else …', fields: [{ k: 'op', t: 'sel', def: '>', opts: [['==', 'equals'], ['!=', 'does not equal'], ['>', 'is greater than'], ['<', 'is less than'], ['>=', 'is at least'], ['<=', 'is at most'], ['in', 'contains text']] },
      { k: 'val', t: 'text', def: '25' }, { k: 'then', t: 'text', def: 'Warm', pre: 'then' }, { k: 'else', t: 'text', def: 'OK', pre: 'otherwise' }],
      gen: (s) => `${JQ(s.then)} if ${jCond('v', s.op, s.val)} else ${JQ(s.else)}` },
    ranges: { label: 'text by range', fields: [{ k: 'lines', t: 'area', def: '10=low\n25=just right', post: 'line limit=text (applies to a value less than the limit)' }, { k: 'else', t: 'text', def: 'too much', pre: 'otherwise' }],
      gen: (s) => { const L = jPairs(s.lines).filter(([a]) => JISNUM(a)); return L.length ? L.map(([a, b]) => `${JQ(b)} if (v | float(0)) < ${JN(a)} else `).join('') + JQ(s.else) : JQ(s.else); } },
    fallback: { label: 'if unavailable, show', fields: [{ k: 'text', t: 'text', def: '—' }], gen: (s) => `v if v not in [None, '', 'unknown', 'unavailable', 'none'] else ${JQ(s.text)}` },
    case: { label: 'letter case', fields: [{ k: 'f', t: 'sel', def: 'capitalize', opts: [['upper', 'UPPER'], ['lower', 'lower'], ['capitalize', 'First uppercase'], ['title', 'Every Word Uppercase']] }], gen: (s) => `v | string | ${s.f || 'capitalize'}` },
    replace: { label: 'replace text', fields: [{ k: 'a', t: 'text', def: '_', pre: 'replace' }, { k: 'b', t: 'text', def: ' ', pre: 'with' }], gen: (s) => `v | string | replace(${JQ(s.a)}, ${JQ(s.b)})` },
    trunc: { label: 'shorten text', fields: [{ k: 'n', t: 'num', def: 20, pre: 'to', post: 'characters' }], gen: (s) => `v | string | truncate(${Math.max(1, Math.round(JN(s.n)))}, true, '…', 0)` },
    dtfmt: { label: 'format date / time', fields: [{ k: 'f', t: 'sel', def: '%H:%M', opts: [['%H:%M', '14:05'], ['%H:%M:%S', '14:05:09'], ['%d.%m.%Y', '24.12.2026'], ['%d.%m.%Y %H:%M', '24.12.2026 14:05'], ['%d.%m.', '24.12.'], ['%A', 'weekday (in English)']] }],
      gen: (s) => `as_timestamp(v, 0) | timestamp_custom(${JQ(s.f || '%H:%M')})` },
    ago: { label: 'how much time has passed since', fields: [{ k: 'u', t: 'sel', def: 'min', opts: JUNITS, pre: 'v' }], gen: (s) => `((as_timestamp(now()) - as_timestamp(v, 0)) / ${JDIV[s.u] || 60}) | round(0) | int` },
    remain: { label: 'how much time remains until', fields: [{ k: 'u', t: 'sel', def: 'min', opts: JUNITS, pre: 'v' }], gen: (s) => `((as_timestamp(v, 0) - as_timestamp(now())) / ${JDIV[s.u] || 60}) | round(0) | int` },
    dur: { label: 'seconds to h:mm:ss', fields: [{ k: 'f', t: 'sel', def: 'hms', opts: [['hms', 'h:mm:ss'], ['hm', 'h:mm'], ['ms', 'mm:ss']] }],
      gen: (s) => s.f === 'hm' ? `'%d:%02d' % ((v | int(0)) // 3600, (v | int(0)) % 3600 // 60)` : s.f === 'ms' ? `'%02d:%02d' % ((v | int(0)) // 60, (v | int(0)) % 60)` : `'%d:%02d:%02d' % ((v | int(0)) // 3600, (v | int(0)) % 3600 // 60, (v | int(0)) % 60)` }
  };
  function jCond(x, op, val) {
    const ors = String(val == null ? '' : val).split('||').map((y) => y.trim()).filter(Boolean);
    if (ors.length > 1 && (op === '==' || op === '!=')) return `(${x} | string) ${op === '!=' ? 'not in' : 'in'} [${ors.map(JQ).join(', ')}]`;
    if (op === 'in') return `${JQ(val)} in (${x} | string)`;
    if (['>', '<', '>=', '<='].includes(op) || JISNUM(val)) return `(${x} | float(0)) ${op} ${JN(val)}`;
    return `(${x} | string) ${op === '!=' ? '!=' : '=='} ${JQ(val)}`;
  }
  const jDefault = () => ({ source: { kind: 'state', entity: '', attr: '' }, steps: [], out: 'text', test: { op: '==', val: 'on' } });
  function jSrc(src) {
    const e = src.entity || 'sensor.my_entity', [d, o] = e.split('.');
    switch (src.kind) {
      case 'attribute': return `state_attr(${JQ(e)}, ${JQ(src.attr || 'friendly_name')})`;
      case 'name': return `state_attr(${JQ(e)}, 'friendly_name')`;
      case 'changed': return /^[a-z_][a-z0-9_]*$/.test(o || '') ? `states.${d}.${o}.last_changed` : `(states | selectattr('entity_id', 'eq', ${JQ(e)}) | first).last_changed`;
      case 'now': return 'now()';
      default: return `states(${JQ(e)})`;
    }
  }
  function jGenerate(sp) {
    sp = sp || jDefault(); const src = jSrc(sp.source || {}), st = (sp.steps || []).filter((x) => JSTEPS[x.type]);
    const fin = (x) => (sp.out === 'bool' ? jCond(x, (sp.test || {}).op || '==', (sp.test || {}).val) : x);
    if (!st.length) return `{{ ${fin(src)} }}`;
    return [`{% set v = ${src} %}`, ...st.map((x) => `{% set v = ${JSTEPS[x.type].gen(x, sp.source)} %}`), `{{ ${fin('v')} }}`].join('\n');
  }

  /* ready examples; $E = the entity from the building blocks (if the domain fits), otherwise the example entity */
  const JEX = [
    ['Basics', [
      ['Entity state', 'sensor.temperature', "{{ states('$E') }}"],
      ['Entity attribute', 'light.obyvacka', "{{ state_attr('$E', 'brightness') }}"],
      ['Rounded number with a unit', 'sensor.temperature', "{{ states('$E') | float(0) | round(1) }} °C"],
      ['Decimal comma instead of a dot', 'sensor.temperature', "{{ (states('$E') | float(0) | round(1)) | string | replace('.', ',') }} °C"],
      ['Value with the unit from the entity', 'sensor.temperature', "{{ states('$E') }} {{ state_attr('$E', 'unit_of_measurement') }}"],
      ['Entity name (friendly_name)', 'sensor.temperature', "{{ state_attr('$E', 'friendly_name') }}"],
      ['On / Off', 'light.obyvacka', "{{ 'On' if is_state('$E', 'on') else 'Off' }}"],
      ['State translation (dictionary)', 'switch.zasuvka', "{% set t = {'on': 'On', 'off': 'Off', 'unavailable': 'Unavailable'} %}\n{{ t.get(states('$E'), states('$E')) }}"],
      ['A dash when the entity is unavailable', 'sensor.temperature', "{{ states('$E') if has_value('$E') else '—' }}"],
      ['Light brightness in %', 'light.obyvacka', "{{ ((state_attr('$E', 'brightness') | int(0)) / 255 * 100) | round(0) | int }} %"],
      ['Power from W to kW', 'sensor.vykon', "{{ (states('$E') | float(0) / 1000) | round(2) }} kW"]]],
    ['Counting and lists', [
      ['Number of lights on', '', "{{ states.light | selectattr('state', 'eq', 'on') | list | count }}"],
      ['Names of lights that are on', '', "{{ states.light | selectattr('state', 'eq', 'on') | map(attribute='name') | join(', ') or 'All off' }}"],
      ['Open windows and doors', '', "{{ states.binary_sensor\n   | selectattr('attributes.device_class', 'defined')\n   | selectattr('attributes.device_class', 'in', ['window', 'door'])\n   | selectattr('state', 'eq', 'on')\n   | map(attribute='name') | join(', ') or 'All closed' }}"],
      ['Average of several sensors', '', "{% set s = ['sensor.temperature_living_room', 'sensor.temperature_bedroom'] %}\n{{ (s | map('states') | map('float', 0) | sum / s | count) | round(1) }} °C"],
      ['Highest value from sensors', '', "{{ ['sensor.temperature_living_room', 'sensor.temperature_bedroom'] | map('states') | map('float', 0) | max }}"],
      ['Batteries below 20 %', '', "{% set ns = namespace(l=[]) %}\n{% for s in states.sensor if s.attributes.device_class == 'battery' and s.state | is_number and s.state | float < 20 %}\n  {% set ns.l = ns.l + [s.name ~ ' (' ~ s.state ~ ' %)'] %}\n{% endfor %}\n{{ ns.l | join(', ') or 'All batteries are fine' }}"],
      ['Lights on in a room', '', "{{ area_entities('Living room') | select('match', 'light\\\\.') | select('is_state', 'on') | list | count }}"],
      ['Group members that are on', 'group.lights', "{{ expand('$E') | selectattr('state', 'eq', 'on') | list | count }}"],
      ['Who is home', '', "{{ states.person | selectattr('state', 'eq', 'home') | map(attribute='name') | join(', ') or 'Nikto' }}"],
      ['Number of unavailable entities', '', "{{ states | selectattr('state', 'eq', 'unavailable') | list | count }}"]]],
    ['Date and time', [
      ['Current time', '', "{{ now().strftime('%H:%M') }}"],
      ['Weekday and date', '', "{% set days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] %}\n{{ days[now().weekday()] }} {{ now().strftime('%d.%m.%Y') }}"],
      ['Month name', '', "{% set m = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] %}\n{{ now().day }}. {{ m[now().month - 1] }} {{ now().year }}"],
      ['Greeting by time', '', "{% set h = now().hour %}\n{{ 'Good morning' if h < 10 else 'Good day' if h < 18 else 'Good evening' }}"],
      ['How many minutes ago the state changed', 'binary_sensor.door', "{% set m = ((now() - states.$E.last_changed).total_seconds() / 60) | int %}\npred {{ m }} min"],
      ['Remaining timer time (mm:ss)', 'timer.pracka', "{% set f = state_attr('$E', 'finishes_at') %}\n{% set z = ((as_datetime(f) - now()).total_seconds() | int) if f else 0 %}\n{{ '%02d:%02d' % (z // 60, z % 60) }}"],
      ['Sunrise and sunset', 'sun.sun', "Sunrise {{ as_timestamp(state_attr('$E', 'next_rising')) | timestamp_custom('%H:%M') }}, sunset {{ as_timestamp(state_attr('$E', 'next_setting')) | timestamp_custom('%H:%M') }}"],
      ['Days until a date', '', "{{ (strptime('24.12.' ~ now().year, '%d.%m.%Y').date() - now().date()).days }} days until Christmas"],
      ['Seconds to h:mm:ss', 'sensor.trvanie', "{% set s = states('$E') | int(0) %}\n{{ '%d:%02d:%02d' % (s // 3600, s % 3600 // 60, s % 60) }}"]]],
    ['Conditions (true / false)', [
      ['Is on', 'light.obyvacka', "{{ is_state('$E', 'on') }}"],
      ['The value is greater than', 'sensor.temperature', "{{ states('$E') | float(0) > 25 }}"],
      ['The value is in the range', 'sensor.temperature', "{{ 20 <= states('$E') | float(0) <= 24 }}"],
      ['Someone is home', '', "{{ states.person | selectattr('state', 'eq', 'home') | list | count > 0 }}"],
      ['Is night (sun below the horizon)', '', "{{ is_state('sun.sun', 'below_horizon') }}"],
      ['Between 22:00 and 6:00', '', "{{ now() >= today_at('22:00') or now() < today_at('06:00') }}"],
      ['Is weekend', '', "{{ now().weekday() >= 5 }}"],
      ['The state lasts more than 10 minutes', 'binary_sensor.door', "{{ is_state('$E', 'on') and (now() - states.$E.last_changed).total_seconds() > 600 }}"]]],
    ['Icons and colors', [
      ['Icon by state', 'light.obyvacka', "{{ 'mdi:lightbulb-on' if is_state('$E', 'on') else 'mdi:lightbulb-outline' }}"],
      ['Battery icon by %', 'sensor.bateria', "{% set b = states('$E') | int(0) %}\n{{ 'mdi:battery-alert' if b < 15 else 'mdi:battery-' ~ ((b / 10) | round(0, 'floor') | int * 10) if b < 100 else 'mdi:battery' }}"],
      ['Color by temperature', 'sensor.temperature', "{% set t = states('$E') | float(0) %}\n{{ 'red' if t > 25 else 'orange' if t > 22 else 'dodgerblue' }}"],
      ['Light color (rgb)', 'light.obyvacka', "{% set c = state_attr('$E', 'rgb_color') %}\n{{ 'rgb(%d, %d, %d)' % (c[0], c[1], c[2]) if c else 'gray' }}"]]]
  ];
  /* function cheat sheet – a click inserts the text at the cursor position */
  const JREF = [
    ["states('…')", "states('sensor.x')", 'entity state (always text)'], ["state_attr('…', '…')", "state_attr('light.x', 'brightness')", 'entity attribute'],
    ["is_state('…', '…')", "is_state('light.x', 'on')", 'true if the entity has the given state'], ["is_state_attr()", "is_state_attr('climate.x', 'hvac_action', 'heating')", 'true if the attribute has the given value'],
    ["has_value('…')", "has_value('sensor.x')", 'the entity has a valid value (not unknown / unavailable)'],
    ['| float(0)', ' | float(0)', 'to a decimal number (0 if not possible)'], ['| int(0)', ' | int(0)', 'to an integer'], ['| round(1)', ' | round(1)', 'round'],
    ["| default('…')", " | default('—')", 'fallback value for undefined'], ["iif(…)", "iif(is_state('light.x', 'on'), 'Yes', 'No')", 'if / then / else in one function'],
    ["| replace('a', 'b')", " | replace('_', ' ')", 'text replacement'], ['| upper / lower / title', ' | title', 'letter case'],
    ["| join(', ')", " | join(', ')", 'list to text'], ['| count', ' | count', 'number of items'], ['| sum / min / max', ' | sum', 'sum, minimum, maximum'],
    ["| selectattr()", " | selectattr('state', 'eq', 'on')", 'filter by property'], ["| map(attribute=…)", " | map(attribute='name')", 'pick a property from each item'],
    ["expand('…')", "expand('group.x')", 'group members'], ["area_entities('…')", "area_entities('Living room')", 'entities in a room'], ["area_name('…')", "area_name('light.x')", 'room of the entity'],
    ['now()', 'now()', 'current date and time'], ["today_at('…')", "today_at('22:00')", 'today at the given time'], ["as_timestamp(…)", 'as_timestamp(now())', 'time to seconds'],
    ["| timestamp_custom()", " | timestamp_custom('%H:%M')", 'seconds to formatted time'], ["as_datetime('…')", "as_datetime('2026-12-24 18:00')", 'text to date'],
    ["relative_time(…)", 'relative_time(states.light.x.last_changed)', 'how long ago (in English)'],
    ['{% if %}…{% endif %}', "{% if is_state('light.x', 'on') %}Svieti{% else %}Nesvieti{% endif %}", 'condition in a block'],
    ['{% set x = … %}', '{% set x = 1 %}', 'variable'], ['{% for %}…{% endfor %}', "{% for s in states.light %}{{ s.name }} {% endfor %}", 'cyklus']
  ];
  const JCSS = `
.tabs2{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}
.jt textarea{min-height:120px}
.exl{max-height:260px;overflow:auto;border:1px solid var(--divider-color,#e0e0e0);border-radius:10px;padding:4px}
.exl .cat{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--secondary-text-color,#727272);padding:8px 8px 2px}
.exl .it{padding:6px 8px;border-radius:7px;cursor:pointer;font-size:13px;display:flex;justify-content:space-between;gap:10px}
.exl .it code{font-size:11px;color:var(--secondary-text-color,#727272);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:55%}
.exl .it:hover{background:var(--primary-color,#03a9f4);color:#fff}.exl .it:hover code{color:#fff}
.chips{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}.chips button{font:11px ui-monospace,Consolas,monospace;padding:3px 7px}
details{margin:8px 0}summary{cursor:pointer;font-size:14px;font-weight:500;padding:4px 0}
.warn{font-size:12px;line-height:1.4;padding:8px 10px;border-radius:8px;background:rgba(255,193,7,.15);border:1px solid rgba(255,193,7,.6);margin:6px 0}
.out .ls{font-size:11px;opacity:.85;margin-top:4px}
.step textarea{min-height:58px;width:240px;font-size:12px}
:host([in-dialog]) .cpin{display:none}
`;
  class JinjaHelperEl extends HTMLElement {
    constructor() {
      super(); this._root = this.attachShadow({ mode: 'open' }); this._hass = null; this._ent = '';
      let sv = null; try { sv = JSON.parse(window.localStorage.getItem('mcd-jinja-helper') || 'null'); } catch (e) { sv = null; }
      this._spec = Object.assign(jDefault(), (sv && sv.spec) || {}); this._tpl = sv && typeof sv.tpl === 'string' ? sv.tpl : null; this._manual = !!(sv && sv.manual);
    }
    setConfig(c) { this._cfg = c || {}; if (c && c.entity && !this._ent) this._ent = c.entity; this._render(); }
    getCardSize() { return 8; }
    static getStubConfig() { return {}; }
    set hass(v) { const first = !this._hass; this._hass = v; if (first && this._built) this._render(); }
    get hass() { return this._hass; }
    set cardEntity(v) { this._ent = v || ''; if (this._ent && !this._spec.source.entity) this._spec.source.entity = this._ent; if (this._built) this._render(); }
    get value() { return this._ta ? this._ta.value : jGenerate(this._spec); }
    connectedCallback() { if (!this._built) this._render(); else this._live(); }
    disconnectedCallback() { this._stop(); }
    _save() { try { window.localStorage.setItem('mcd-jinja-helper', JSON.stringify({ spec: this._spec, tpl: this._ta ? this._ta.value : this._tpl, manual: this._manual })); } catch (e) { /* */ } }
    _ids() { return Object.keys((this._hass && this._hass.states) || {}).sort(); }
    _gen() { this._manual = false; const t = jGenerate(this._spec); if (this._ta) this._ta.value = t; this._tpl = t; this._warnUpd(); this._save(); this._live(); }
    _field(st, f) {
      const v = st[f.k] === undefined ? f.def : st[f.k], set = (x) => { st[f.k] = x; this._gen(); };
      let el;
      if (f.t === 'chk') el = h('label', { class: 'w', style: 'display:inline-flex;gap:4px;align-items:center;cursor:pointer' }, h('input', { type: 'checkbox', checked: !!v, onchange: (e) => set(e.target.checked) }), f.post || '');
      else if (f.t === 'sel') el = h('select', { onchange: (e) => set(e.target.value) }, f.opts.map(([a, b]) => h('option', { value: a, selected: String(v) === a }, b)));
      else if (f.t === 'area') { el = h('textarea', { oninput: (e) => set(e.target.value) }); el.value = v; }
      else el = h('input', { type: f.t === 'num' ? 'number' : 'text', value: v, step: 'any', oninput: (e) => set(e.target.value) });
      return [f.pre ? h('span', { class: 'w' }, f.pre) : null, el, f.post && f.t !== 'chk' ? h('span', { class: 'w' }, f.post) : null];
    }
    _render() {
      this._built = true; this._stop();
      const sp = this._spec, src = sp.source, root = this._root;
      if (!src.entity && this._ent) src.entity = this._ent;
      const entIn = combo(h('input', { type: 'text', class: 'ent', value: src.entity, placeholder: 'e.g. sensor.temperature', oninput: (e) => { src.entity = e.target.value.trim(); this._gen(); } }),
        () => this._ids().map((id) => { const s = this._hass.states[id]; return { value: id, label: (s && s.attributes && s.attributes.friendly_name) || '' }; }), (v) => { src.entity = v; this._render(); this._gen(); });
      const kindSel = h('select', { onchange: (e) => { src.kind = e.target.value; this._render(); this._gen(); } },
        [['state', 'entity state'], ['attribute', 'entity attribute'], ['name', 'entity name'], ['changed', 'time of the last change'], ['now', 'current time (now)']].map(([a, b]) => h('option', { value: a, selected: src.kind === a }, b)));
      const row1 = h('div', { class: 'row' }, h('span', { class: 'no' }, '1'), h('span', { class: 'w' }, 'I want to find out'), kindSel);
      if (src.kind !== 'now') row1.append(h('span', { class: 'w' }, 'entity'), entIn);
      if (src.kind === 'attribute') {
        const st = this._hass && this._hass.states && this._hass.states[src.entity];
        row1.append(h('span', { class: 'w' }, 'attribute'), combo(h('input', { type: 'text', value: src.attr, placeholder: 'attribute name', oninput: (e) => { src.attr = e.target.value.trim(); this._gen(); } }),
          () => Object.keys((st && st.attributes) || {}).map((k) => { let x = st.attributes[k]; x = x == null ? 'null' : typeof x === 'object' ? JSON.stringify(x) : String(x); return { value: k, label: x.length > 40 ? x.slice(0, 40) + '…' : x }; }),
          (v) => { src.attr = v; this._render(); this._gen(); }));
      }
      const rows = sp.steps.map((st, i) => {
        const d = JSTEPS[st.type]; if (!d) return null;
        return h('div', { class: 'row step' }, h('span', { class: 'no' }, String(i + 2)), h('span', { class: 'w' }, 'then'), h('b', { style: 'font-size:13px;font-weight:500' }, d.label), ...d.fields.map((f) => this._field(st, f)),
          h('span', { style: 'margin-left:auto;display:flex;gap:4px' },
            i > 0 ? h('button', { title: 'higher', onclick: () => { sp.steps.splice(i - 1, 0, sp.steps.splice(i, 1)[0]); this._render(); this._gen(); } }, '↑') : null,
            h('button', { class: 'x', title: 'remove', onclick: () => { sp.steps.splice(i, 1); this._render(); this._gen(); } }, '✕')));
      });
      const addSel = h('select', {}, h('option', { value: '' }, '— pick an adjustment —'), Object.entries(JSTEPS).map(([k, d]) => h('option', { value: k }, d.label)));
      const add = h('div', { class: 'add' }, h('span', { class: 'w', style: 'font-size:13px' }, 'Add an adjustment:'), addSel,
        h('button', { onclick: () => { const k = addSel.value; if (!k) return; const st = { type: k }; JSTEPS[k].fields.forEach((f) => { st[f.k] = f.def; }); sp.steps.push(st); this._render(); this._gen(); } }, '+ Add'));
      const outSel = h('select', { onchange: (e) => { sp.out = e.target.value; this._render(); this._gen(); } }, h('option', { value: 'text', selected: sp.out !== 'bool' }, 'text / number'), h('option', { value: 'bool', selected: sp.out === 'bool' }, 'condition (true / false)'));
      const outRow = h('div', { class: 'row' }, h('span', { class: 'w' }, 'The result is'), outSel);
      if (sp.out === 'bool') {
        const t = sp.test = sp.test || { op: '==', val: 'on' };
        outRow.append(h('span', { class: 'w' }, 'holds if the value'), h('select', { onchange: (e) => { t.op = e.target.value; this._gen(); } },
          [['==', 'equals'], ['!=', 'does not equal'], ['>', 'is greater than'], ['<', 'is less than'], ['>=', 'is at least'], ['<=', 'is at most'], ['in', 'contains text']].map(([a, b]) => h('option', { value: a, selected: t.op === a }, b))),
          h('input', { type: 'text', value: t.val, oninput: (e) => { t.val = e.target.value; this._gen(); } }));
      }
      /* examples */
      const ex = h('div', { class: 'exl' }, JEX.map(([cat, list]) => [h('div', { class: 'cat' }, cat), list.map(([lab, de, tpl]) => h('div', { class: 'it', title: tpl, onclick: () => this._insertEx(de, tpl) }, h('span', null, lab), h('code', null, tpl.split('\n').pop())))]));
      const chips = h('div', { class: 'chips' }, JREF.map(([lab, ins, tip]) => h('button', { title: tip + '\n' + ins, onclick: () => this._insert(ins) }, lab)));
      this._ta = h('textarea', { spellcheck: 'false', oninput: () => { this._manual = true; this._tpl = this._ta.value; this._warnUpd(); this._save(); this._liveSoon(); } });
      this._ta.value = this._tpl != null && this._manual ? this._tpl : jGenerate(sp);
      this._warn = h('div', { class: 'warn', style: 'display:none' }, 'The template was edited by hand or pasted from an example. A change in the builder overwrites it.');
      this._out = h('div', { class: 'out' }, h('small', null, 'Result from Home Assistant'), h('div', { class: 'v' }, '…'));
      this._cp = h('button', { class: 'pri cpin', onclick: () => this.copy() }, 'Copy the template');
      root.replaceChildren(h('style', null, CSS + JCSS), h('div', { class: 'wrap jt' },
        h('h3', null, 'Jinja {{ }} helper'),
        h('div', { class: 'hint' }, 'Jinja templates are evaluated by Home Assistant. They suit automations, scripts, template sensors and cards that support Jinja. The Magic Cards card does not use them yet – copy the template.'),
        h('details', { open: true }, h('summary', null, 'Builder'), row1, rows, add, outRow),
        h('details', { open: !!this._exOpen, ontoggle: (e) => { this._exOpen = e.target.open; } }, h('summary', null, 'Examples (a click inserts the template)'), h('div', { class: 'hint' }, 'If the builder has an entity of the same domain selected, it is filled into the example.'), ex),
        h('div', { class: 'bar' }, h('b', { style: 'font-size:14px;font-weight:500' }, 'Template'), h('span', { class: 'sp' }),
          h('button', { onclick: () => { this._gen(); } }, 'Restore from the builder'), h('button', { onclick: () => { this._ta.value = ''; this._manual = true; this._tpl = ''; this._warnUpd(); this._save(); this._live(); } }, 'Clear'), this._cp),
        this._warn, this._ta,
        h('details', null, h('summary', null, 'Function cheat sheet (a click inserts at the cursor)'), chips),
        this._out));
      this._warnUpd(); this._live();
    }
    _warnUpd() { if (this._warn) this._warn.style.display = this._manual ? '' : 'none'; }
    _insertEx(dflt, tpl) {
      const e = this._spec.source.entity || '', dom = (dflt || '').split('.')[0];
      const ent = dflt ? (e && e.split('.')[0] === dom ? e : dflt) : '';
      this._ta.value = tpl.split('$E').join(ent); this._manual = true; this._tpl = this._ta.value; this._warnUpd(); this._save(); this._live();
      this._ta.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    _insert(txt) {
      const ta = this._ta, a = ta.selectionStart == null ? ta.value.length : ta.selectionStart, b = ta.selectionEnd == null ? a : ta.selectionEnd;
      ta.value = ta.value.slice(0, a) + txt + ta.value.slice(b); ta.focus(); ta.selectionStart = ta.selectionEnd = a + txt.length;
      this._manual = true; this._tpl = ta.value; this._warnUpd(); this._save(); this._liveSoon();
    }
    async copy() {
      const t = this.value; let ok = false;
      try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(t); ok = true; } } catch (e) { ok = false; }
      if (!ok) { try { this._ta.focus(); this._ta.select(); ok = document.execCommand('copy'); } catch (e) { ok = false; } }
      if (this._cp) { const o = this._cp.textContent; this._cp.textContent = ok ? 'Copied ✓' : 'Select the text and press Ctrl+C'; setTimeout(() => { if (this._cp) this._cp.textContent = o; }, 1600); }
      return ok;
    }
    _stop() { clearTimeout(this._lt); const u = this._unsub; this._unsub = null; this._gen0 = (this._gen0 || 0) + 1; if (u) Promise.resolve(u).then((f) => { if (typeof f === 'function') f(); }, () => {}); }
    _liveSoon() { clearTimeout(this._lt); this._lt = setTimeout(() => this._live(), 450); }
    _show(v, err, extra) {
      if (!this._out) return; this._out.classList.toggle('err', !!err);
      this._out.replaceChildren(h('small', null, err ? 'Template error' : 'Result from Home Assistant'), h('div', { class: 'v' }, v), extra || null);
    }
    _live() {
      this._stop(); if (!this._ta) return; const tpl = this._ta.value, my = this._gen0;
      if (!tpl.trim()) return this._show('(empty template)');
      const conn = this._hass && this._hass.connection;
      if (!conn || typeof conn.subscribeMessage !== 'function') return this._show('The preview is available only in Home Assistant.');
      this._show('…');
      try {
        const p = conn.subscribeMessage((m) => {
          if (my !== this._gen0) return;
          if (m && m.error) { this._show(String(m.error), m.level !== 'warning'); return; }
          if (m && 'result' in m) {
            let r = m.result; r = r === '' ? '(empty)' : r === null ? 'None' : typeof r === 'object' ? JSON.stringify(r) : String(r);
            const L = m.listeners || {}, ne = (L.entities || []).length, nd = (L.domains || []).length;
            const ls = L.all ? 'It is recalculated when any entity changes.' : [ne ? 'watches ' + ne + ' ' + (ne === 1 ? 'entity' : 'entities') : '', nd ? 'domains: ' + L.domains.join(', ') : '', L.time ? 'every minute (now)' : ''].filter(Boolean).join(' · ');
            this._show(r, false, ls ? h('div', { class: 'ls' }, ls) : null);
          }
        }, { type: 'render_template', template: tpl, report_errors: true, strict: false, timeout: 3 });
        this._unsub = p;
        Promise.resolve(p).catch((e) => { if (my === this._gen0) this._show((e && (e.message || e.code)) || 'The template could not be evaluated.', true); });
      } catch (e) { this._show(e.message || String(e), true); }
    }
  }
  if (!customElements.get('magic-cards-jinja')) customElements.define('magic-cards-jinja', JinjaHelperEl);
  if (!window.customCards.some((c) => c.type === 'magic-cards-jinja')) window.customCards.push({ type: 'magic-cards-jinja', name: 'Magic Cards – Jinja', description: 'Jinja {{ }} template helper – builder, examples and a preview from Home Assistant' });

  /* ───────────────────────── dialog ───────────────────────── */
  /* dialog: native <dialog>.showModal() – lies in the browser "top layer", so it is above the Home Assistant editor dialog.
   * opts.parent = the element the dialog is inserted into (it must be inside the editor, otherwise the HA modal dialog would block it). */
  const open = (opts) => {
    opts = opts || {};
    const parent = opts.parent || document.body;
    const dlg = document.createElement('dialog');
    dlg.className = 'th-dlg';
    dlg.setAttribute('style', 'padding:0;border:0;margin:auto;max-width:min(760px,96vw);width:100%;max-height:92vh;overflow:auto;border-radius:14px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);box-shadow:0 10px 40px rgba(0,0,0,.4);font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif)');
    const el = document.createElement('magic-cards-template');
    /* the entity field stays empty until the user types one: empty = the object / card entity (the placeholder shows which) */
    let spec0 = opts.spec;
    if (spec0 && spec0.source && /^\s*\[\[\[/.test(spec0.source.entity || '')) { spec0 = JSON.parse(JSON.stringify(spec0)); spec0.source.entity = ''; } /* an old bug: a template instead of an entity */
    if (opts.pickImage) el.pickImage = opts.pickImage; if (opts.tabs) el.tabs = opts.tabs; if (opts.cardEntity) el.cardEntity = opts.cardEntity; if (opts.mode) el.mode = opts.mode; if (spec0) el.value = spec0; el.hass = opts.hass;
    let done = false;
    const close = () => { if (done) return; done = true; try { dlg.close(); } catch (e) { /* */ } dlg.remove(); };
    const bs = 'font:inherit;padding:8px 14px;border-radius:8px;cursor:pointer;';
    const bar = h('div', { style: 'display:flex;gap:8px;justify-content:flex-end;padding:8px 12px 12px;position:sticky;bottom:0;background:var(--card-background-color,#fff)' },
      h('button', { style: bs + 'border:1px solid var(--divider-color,#ccc);background:transparent;color:var(--primary-text-color,#212121)', onclick: () => { close(); if (opts.onCancel) opts.onCancel(); } }, 'Cancel'),
      h('button', { style: bs + 'border:0;background:var(--primary-color,#03a9f4);color:#fff', onclick: () => { const spec = el.value; close(); if (opts.onApply) opts.onApply(opts.raw ? body(spec, undefined, opts.mode) : generate(spec, opts.mode), spec); } }, opts.applyLabel || 'Use the template'));
    /* Esc and a click outside the dialog close it; Esc must not also close the parent editor dialog */
    dlg.addEventListener('cancel', (e) => { e.stopPropagation(); close(); });
    dlg.addEventListener('keydown', (e) => e.stopPropagation());
    dlg.addEventListener('mousedown', (e) => { if (e.target === dlg) close(); });
    /* JavaScript / Jinja tabs; Jinja is only a helper (the card does not use it yet) – the result is copied */
    let jel = null, tab = 'js';
    const apply = bar.lastElementChild, cancel = bar.firstElementChild;
    const copyB = h('button', { style: bs + 'border:0;background:var(--primary-color,#03a9f4);color:#fff;display:none', onclick: () => { if (jel) jel.copy().then((ok) => { copyB.textContent = ok ? 'Copied ✓' : 'Select the text and press Ctrl+C'; setTimeout(() => { copyB.textContent = 'Copy the template'; }, 1600); }); } }, 'Copy the template');
    bar.append(copyB);
    const tb = (id, label) => h('button', { 'data-t': id, style: 'font:inherit;font-size:14px;padding:8px 14px;border:0;border-bottom:3px solid transparent;background:transparent;color:var(--primary-text-color,#212121);cursor:pointer', onclick: () => sw(id) }, label);
    const tabs = h('div', { style: 'display:flex;gap:4px;padding:6px 12px 0;position:sticky;top:0;z-index:30;background:var(--card-background-color,#fff);border-bottom:1px solid var(--divider-color,#e0e0e0)' }, tb('js', 'JavaScript  [[[ ]]]'), tb('jinja', 'Jinja  {{ }}'));
    const sw = (id) => {
      tab = id;
      if (id === 'jinja' && !jel) { jel = document.createElement('magic-cards-jinja'); jel.setAttribute('in-dialog', ''); if (opts.cardEntity) jel.cardEntity = opts.cardEntity; jel.hass = opts.hass; dlg.insertBefore(jel, bar); }
      el.style.display = id === 'js' ? '' : 'none'; if (jel) jel.style.display = id === 'jinja' ? '' : 'none';
      apply.style.display = id === 'js' ? '' : 'none'; copyB.style.display = id === 'jinja' ? '' : 'none'; cancel.textContent = id === 'js' ? 'Cancel' : 'Close';
      tabs.querySelectorAll('button').forEach((b) => { const on = b.getAttribute('data-t') === id; b.style.borderBottomColor = on ? 'var(--primary-color,#03a9f4)' : 'transparent'; b.style.fontWeight = on ? '600' : '400'; });
    };
    dlg.append(h('style', null, 'dialog.th-dlg::backdrop{background:rgba(0,0,0,.55)}'), tabs, el, bar);
    sw(opts.tab === 'jinja' ? 'jinja' : 'js');
    parent.append(dlg);
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else { dlg.setAttribute('open', ''); dlg.style.position = 'fixed'; dlg.style.zIndex = '2147483647'; dlg.style.inset = '4vh 0 auto 0'; }
    return { close, element: el };
  };

  window.McdTemplateHelper = { version: VERSION, defaultSpec, generate, body, evaluate, open, steps: STEPS, jinja: { generate: jGenerate, defaultSpec: jDefault, steps: JSTEPS, examples: JEX } };
  console.info('%c MAGIC-CARDS-TEMPLATE %c ' + VERSION + ' ', 'color:#000;background:#66bb6a;font-weight:700', 'color:#66bb6a;background:#222');
})();
