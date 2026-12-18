/* magic-cards-assets (v2026.12.359) – library of images and icons stored on the Home Assistant server
 * It needs the optional integration "Magic Cards Assets Library" (magic_cards_assets), which keeps the files in
 * <config>/www/magic-cards/{images,icons}/ – they are then available as /local/magic-cards/<kind>/<name>.
 * The card editor loads this file only when the library is opened (it does not slow down the dashboard).
 *
 * Talks to the integration through:
 *   websocket  magic_cards_assets/list | rename | delete
 *   HTTP       POST /api/magic_cards_assets/upload?kind=&name=[&overwrite=1]   (raw body = the file)
 *
 * window.MagicCardsAssets = { version, available(hass), open(ed, { h }, opts) }
 *   opts = { kind: 'all'|'images'|'icons', title, onPick(url, item) }
 */
(() => {
  if (window.MagicCardsAssets) return;
  const VERSION = '2026.12.359';
  const WS = 'magic_cards_assets/', UPLOAD = '/api/magic_cards_assets/upload';
  const MAX_W = 1920;
  const NAME_FIX = /[^\w .()\-]/gu;

  const fmtSize = (n) => (n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : n >= 1024 ? Math.round(n / 1024) + ' kB' : n + ' B');
  const extOf = (n) => (String(n).includes('.') ? String(n).split('.').pop().toLowerCase() : '');
  /* a file name the integration accepts (letters, digits, space, . _ - ( ) ; must start with a letter or digit) */
  const cleanName = (n) => {
    let s = String(n || '').normalize('NFC').replace(NAME_FIX, '_').replace(/\.{2,}/g, '.').trim();
    s = s.replace(/^[^\p{L}\p{N}]+/u, '');
    return s.slice(0, 120);
  };
  const guessKind = (n) => (extOf(n) === 'svg' ? 'icons' : extOf(n) === 'json' ? 'shapes' : 'images');
  const SHAPE_MARK = 'magic_cards_shape';
  const NS = 'http://www.w3.org/2000/svg';

  /* thumbnail of a stored shape: the outline drawn from the JSON file (the look is taken from the file as well) */
  const shapeCache = new Map();
  const loadShape = (it) => {
    const key = it.url + '?t=' + Math.round(it.mtime);
    if (!shapeCache.has(key)) shapeCache.set(key, fetch(key).then((r) => r.json()).catch(() => null));
    return shapeCache.get(key);
  };
  const shapeSvg = (doc) => {
    const sh = doc && doc.shp; if (!sh || typeof sh.d !== 'string') return null;
    const vw = +sh.vw > 0 ? +sh.vw : 100, vh = +sh.vh > 0 ? +sh.vh : 100, L = doc.look || {}, g = sh.grad || L.grad, sw = +(sh.sw != null ? sh.sw : L.sw) || 0, sc = sh.sc || L.sc || '';
    const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', `${-sw} ${-sw} ${vw + 2 * sw} ${vh + 2 * sw}`); svg.style.cssText = 'max-width:100%;max-height:100%;width:100%;height:100%';
    const pth = document.createElementNS(NS, 'path'); pth.setAttribute('d', sh.d); pth.setAttribute('fill-rule', sh.eo === false ? 'nonzero' : 'evenodd');
    let fill = typeof L.color === 'string' && !/[<>;{}]/.test(L.color) ? L.color : '#4da3ff';
    if (g && g.c1 && g.c2) {
      const id = 'g' + Math.random().toString(36).slice(2, 8), lg = document.createElementNS(NS, 'linearGradient'); lg.id = id; lg.setAttribute('gradientTransform', `rotate(${(+g.a || 0) - 90} .5 .5)`);
      [g.c1, g.c2].forEach((c, i) => { const st = document.createElementNS(NS, 'stop'); st.setAttribute('offset', i ? '100%' : '0%'); st.setAttribute('stop-color', String(c).replace(/[<>;{}]/g, '')); lg.append(st); });
      const df = document.createElementNS(NS, 'defs'); df.append(lg); svg.append(df); fill = `url(#${id})`;
    }
    pth.setAttribute('fill', fill);
    if (sw > 0 && sc) { pth.setAttribute('stroke', String(sc).replace(/[<>;{}]/g, '')); pth.setAttribute('stroke-width', String(sw)); }
    svg.append(pth); return svg;
  };

  /* is the integration installed? → the answer of magic_cards_assets/list, or null */
  const available = async (hass) => { try { return await hass.callWS({ type: WS + 'list' }); } catch (e) { return null; } };

  /* shrinks a big picture (PNG / JPEG / WebP wider than MAX_W) – the type stays the same */
  const shrink = async (file) => {
    const ext = extOf(file.name);
    if (!['png', 'jpg', 'jpeg', 'webp'].includes(ext)) return { blob: file, note: '' };
    let bmp;
    try { bmp = await createImageBitmap(file); } catch (e) { return { blob: file, note: '' }; }
    if (bmp.width <= MAX_W) { bmp.close && bmp.close(); return { blob: file, note: '' }; }
    const w = MAX_W, hgt = Math.round(bmp.height * MAX_W / bmp.width), cv = document.createElement('canvas');
    cv.width = w; cv.height = hgt; cv.getContext('2d').drawImage(bmp, 0, 0, w, hgt); bmp.close && bmp.close();
    const type = ext === 'png' ? 'image/png' : ext === 'webp' ? 'image/webp' : 'image/jpeg';
    const out = await new Promise((r) => cv.toBlob(r, type, 0.9));
    if (!out || out.size >= file.size) return { blob: file, note: '' };
    return { blob: out, note: `shrunk to ${w} × ${hgt} px (${fmtSize(file.size)} → ${fmtSize(out.size)})` };
  };

  const upload = async (hass, kind, name, blob, overwrite) => {
    const url = `${UPLOAD}?kind=${encodeURIComponent(kind)}&name=${encodeURIComponent(name)}${overwrite ? '&overwrite=1' : ''}`;
    const init = { method: 'POST', body: blob, headers: { 'Content-Type': 'application/octet-stream' } };
    let res;
    if (typeof hass.fetchWithAuth === 'function') res = await hass.fetchWithAuth(url, init);
    else { init.headers.Authorization = 'Bearer ' + (hass.auth && hass.auth.data && hass.auth.data.access_token); res = await fetch(url, init); }
    let j = {}; try { j = await res.json(); } catch (e) { /* */ }
    if (!res.ok) { const er = new Error(j.message || ('Upload failed (' + res.status + ')')); er.code = j.code || 'error'; throw er; }
    return j.item;
  };

  const download = async (it) => {
    const r = await fetch(it.url + '?t=' + Math.round(it.mtime)), b = await r.blob(), a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = it.name; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };

  const ui = (ed, H, opts) => {
    const { h } = H; opts = opts || {};
    const M = ed._modal(980); M.show();
    const scope = opts.kind === 'shapes' ? 'shapes' : opts.onPick && !opts.shapes ? 'pics' : 'manage'; /* shapes: a picker of shapes; pics: a picker of pictures (shapes hidden); manage: everything */
    const S = { scope, look: true, items: [], q: '', filter: !opts.shapes && (opts.kind === 'images' || opts.kind === 'icons') ? opts.kind : 'all', /* the shape picker starts with shapes and SVG icons together */ sort: 'name', err: '', msg: '', rename: null, del: null, imp: [], shrink: true, busy: false, info: null };
    const hass = () => ed._hass;
    const dlg = M.dlg;
    const body = h('div', { style: 'padding:12px 16px;overflow:auto;max-height:calc(90vh - 56px);min-height:320px' });
    const draw = () => {
      dlg.replaceChildren(M.head(opts.title || 'Images, icons and shapes library', 'mdi:image-multiple-outline'), body);
      body.replaceChildren(...view().filter((x) => x != null && x !== false));
    };
    const load = async () => {
      S.info = await available(hass());
      if (S.info) S.items = S.info.items || [];
      draw();
    };
    const fail = (e) => { S.err = (e && e.message) || String(e); S.msg = ''; draw(); };

    const notInstalled = () => [
      h('div', { style: 'padding:8px 0;line-height:1.5' },
        h('p', { style: 'margin:0 0 8px' }, h('b', {}, 'The Assets Library integration is not installed.')),
        h('p', { style: 'margin:0 0 8px' }, 'Images and icons are stored on your Home Assistant server (folder ', h('code', {}, 'www/magic-cards'), '), so they can be used on every device. For that the small integration ', h('b', {}, 'Magic Cards Assets Library'), ' (', h('code', {}, 'magic_cards_assets'), ') is needed.'),
        h('ol', { style: 'margin:0 0 8px 18px;padding:0' },
          h('li', {}, 'Copy the folder ', h('code', {}, 'magic_cards_assets'), ' into ', h('code', {}, 'custom_components'), ' (or install it with HACS) and restart Home Assistant.'),
          h('li', {}, 'Open ', h('b', {}, 'Settings → Devices & services → Add integration'), ' and add ', h('b', {}, 'Magic Cards Assets Library'), '.'),
          h('li', {}, 'Reload this page (Ctrl+Shift+R) and open the library again.')),
        h('p', { style: 'margin:0;opacity:.8' }, 'Only administrators can add, rename or delete files.')),
      h('div', {}, h('button', { class: 'tb', onclick: async () => { S.err = ''; await load(); } }, 'Check again'))];

    /* ── import: choose files → rename / pick the type → upload ── */
    const addFiles = async (files) => {
      S.err = ''; S.msg = ''; S.impMsg = null;
      for (const f of files) {
        const ext = extOf(f.name);
        const ok = (S.info.extensions || []).includes(ext);
        S.imp.push({ file: f, name: cleanName(f.name), kind: guessKind(f.name), over: false, state: ok ? '' : 'err', note: ok ? '' : `The file type '.${ext}' is not supported.`, url: ok && ext !== 'json' ? URL.createObjectURL(f) : '' });
      }
      draw();
    };
    const runImport = async () => {
      S.busy = true; draw();
      for (const r of S.imp) {
        if (r.state === 'ok' || r.state === 'err') continue;
        try {
          let blob = r.file, note = '';
          if (S.shrink) { const s = await shrink(r.file); blob = s.blob; note = s.note; }
          const it = await upload(hass(), r.kind, r.name, blob, r.over);
          r.state = 'ok'; r.note = 'Imported' + (note ? ' – ' + note : ''); r.item = it;
        } catch (e) { r.state = e.code === 'exists' ? 'exists' : 'err'; r.note = e.code === 'exists' ? 'Already exists in the library – rename it or tick Overwrite.' : e.message; }
      }
      /* imported files disappear from the list; only the ones that were not imported stay (already exist / errors) */
      const done = S.imp.filter((r) => r.state === 'ok');
      done.forEach((r) => r.url && URL.revokeObjectURL(r.url));
      S.imp = S.imp.filter((r) => r.state !== 'ok');
      S.impMsg = { ok: (S.impMsg ? S.impMsg.ok : 0) + done.length };
      S.busy = false;
      await load();
    };

    /* edit a stored shape in the shape editor; Apply writes it back into the same file */
    const editShape = async (it) => {
      try {
        const r = await fetch(it.url + '?t=' + Date.now()); const j = await r.json(), g = j && j.shp; if (!r.ok || !g || typeof g.d !== 'string') throw new Error('This file is not a Magic Cards shape.');
        if (!window.MagicCardsSvg && window.__mcdSvgLoad) await window.__mcdSvgLoad();
        if (!window.MagicCardsSvg) throw new Error('The file magic-cards-svg.js could not be loaded.');
        const vw = +g.vw > 0 ? +g.vw : 100, vh = +g.vh > 0 ? +g.vh : 100;
        window.MagicCardsSvg.open(ed, H, { shape: { w: +j.w > 0 ? +j.w : vw, h: +j.h > 0 ? +j.h : vh, d: g.d, vw, vh, src: g.src, onApply: async (d, nvw, nvh, src) => {
          try {
            g.d = d; g.vw = nvw; g.vh = nvh; if (src) g.src = src; else delete g.src;
            await upload(hass(), 'shapes', it.name, new Blob([JSON.stringify(j)], { type: 'application/json' }), true);
            shapeCache.clear(); S.msg = 'The shape was saved.'; S.err = ''; await load();
          } catch (e) { fail(e); }
        } } });
      } catch (e) { fail(e); }
    };
    const chip = (label, val, key) => h('button', { class: 'tb', style: 'padding:3px 10px;' + (S[key] === val ? 'background:var(--primary-color);color:#fff;border-color:var(--primary-color)' : ''), onclick: () => { S[key] = val; draw(); } }, label);

    const importPanel = () => {
      const okMsg = S.impMsg ? h('div', { style: 'font-size:13px;margin-bottom:8px;color:var(--success-color,#2e7d32)' }, S.impMsg.ok + (S.impMsg.ok === 1 ? ' file was imported.' : ' files were imported.')) : null;
      if (!S.imp.length) return S.impMsg ? h('div', { style: 'border:1px solid var(--divider-color);border-radius:10px;padding:10px;margin-bottom:12px;display:flex;align-items:center;gap:10px' }, h('div', { style: 'flex:1;font-size:13px;color:var(--success-color,#2e7d32)' }, S.impMsg.ok + (S.impMsg.ok === 1 ? ' file was imported.' : ' files were imported.')), h('button', { class: 'tb', onclick: () => { S.impMsg = null; draw(); } }, 'Close')) : null;
      const pending = S.imp.some((r) => r.state !== 'ok' && r.state !== 'err');
      return h('div', { style: 'border:1px solid var(--divider-color);border-radius:10px;padding:10px;margin-bottom:12px' }, okMsg,
        h('div', { style: 'display:flex;align-items:center;gap:10px;margin-bottom:8px' }, h('b', { style: 'flex:1' }, 'Import (' + S.imp.length + ')'),
          h('label', { style: 'display:flex;align-items:center;gap:6px;font-size:13px', title: 'Pictures (PNG / JPEG / WebP) wider than ' + MAX_W + ' px are shrunk before they are saved' },
            h('input', { type: 'checkbox', checked: S.shrink, onchange: (e) => { S.shrink = e.target.checked; } }), 'Shrink pictures wider than ' + MAX_W + ' px'),
          h('button', { class: 'tb', onclick: () => { S.imp.forEach((r) => r.url && URL.revokeObjectURL(r.url)); S.imp = []; S.impMsg = null; draw(); } }, 'Clear')),
        ...S.imp.map((r) => h('div', { style: 'display:flex;align-items:center;gap:8px;margin:6px 0;flex-wrap:wrap' },
          h('div', { style: 'width:44px;height:44px;border-radius:6px;background:repeating-conic-gradient(#ddd 0 25%,#fff 0 50%) 0 0/12px 12px;display:flex;align-items:center;justify-content:center;overflow:hidden;flex:none' }, r.url ? h('img', { src: r.url, style: 'max-width:100%;max-height:100%' }) : null),
          h('input', { type: 'text', value: r.name, style: 'flex:1;min-width:160px', disabled: r.state === 'ok' || S.busy, oninput: (e) => { r.name = e.target.value; if (r.state === 'exists' || (r.state === 'err' && r.file)) { r.state = ''; r.note = ''; } }, onchange: (e) => { r.name = e.target.value.trim(); } }),
          h('select', { disabled: r.state === 'ok' || S.busy, onchange: (e) => { r.kind = e.target.value; } }, ...(r.kind === 'shapes' ? [h('option', { value: 'shapes', selected: true }, 'SVG (saved shape)')] : [h('option', { value: 'images', selected: r.kind === 'images' }, 'Image'), h('option', { value: 'icons', selected: r.kind === 'icons' }, 'SVG')])),
          r.state === 'exists' ? h('label', { style: 'display:flex;align-items:center;gap:4px;font-size:13px' }, h('input', { type: 'checkbox', checked: r.over, onchange: (e) => { r.over = e.target.checked; r.state = ''; r.note = ''; draw(); } }), 'Overwrite') : null,
          h('span', { style: 'font-size:12px;min-width:120px;' + (r.state === 'ok' ? 'color:var(--success-color,#2e7d32)' : r.state ? 'color:var(--error-color,#c62828)' : 'opacity:.7') }, r.note || fmtSize(r.file.size)))),
        pending ? h('div', { style: 'margin-top:8px' }, h('button', { class: 'tb', disabled: S.busy, style: 'background:var(--primary-color);color:#fff;border-color:var(--primary-color)', onclick: runImport }, S.busy ? 'Importing…' : 'Import')) : null);
    };

    const card = (it) => {
      const k = it.kind + '/' + it.name;
      const isShape = it.kind === 'shapes';
      const th = h('div', { style: 'height:96px;border-radius:8px;background:repeating-conic-gradient(#ddd 0 25%,#fff 0 50%) 0 0/14px 14px;display:flex;align-items:center;justify-content:center;overflow:hidden' + (isShape ? ';padding:8px;box-sizing:border-box' : '') },
        isShape ? null : h('img', { src: it.url + '?t=' + Math.round(it.mtime), loading: 'lazy', style: 'max-width:100%;max-height:100%;object-fit:contain' }));
      let layers = 0, lab = null;
      if (isShape) loadShape(it).then((doc) => { const sv = shapeSvg(doc); if (sv) th.replaceChildren(sv); else th.textContent = '?'; layers = doc && doc.shp && doc.shp.src && doc.shp.src.shapes ? doc.shp.src.shapes.length : 0; if (layers > 1 && lab) lab.textContent = 'SVG · ' + layers + ' layers'; });
      const nameRow = S.rename === k
        ? h('input', { type: 'text', 'data-rn': true, value: it.name, style: 'width:100%;box-sizing:border-box', onkeydown: async (e) => {
          e.stopPropagation();
          if (e.key === 'Escape') { S.rename = null; draw(); }
          if (e.key === 'Enter') {
            const nn = e.target.value.trim(); if (!nn || nn === it.name) { S.rename = null; draw(); return; }
            try { await hass().callWS({ type: WS + 'rename', kind: it.kind, name: it.name, new_name: nn }); S.rename = null; S.msg = 'Renamed – objects that use the old name keep pointing to it.'; await load(); } catch (er) { fail(er); }
          }
        }, onblur: () => { S.rename = null; draw(); } })
        : h('div', { style: 'font-size:13px;font-weight:600;word-break:break-all;line-height:1.25', title: it.name }, it.name);
      const btn = (icon, title, fn, danger) => h('button', { class: 'tb', title, style: 'padding:2px 6px' + (danger ? ';color:var(--error-color,#c62828)' : ''), onclick: fn }, h('ha-icon', { icon, style: '--mdc-icon-size:18px;width:18px;height:18px' }));
      const act = S.del === k
        ? h('div', { style: 'display:flex;gap:6px;align-items:center;font-size:12px' }, 'Delete?',
          h('button', { class: 'tb', style: 'color:var(--error-color,#c62828)', onclick: async () => { try { await hass().callWS({ type: WS + 'delete', kind: it.kind, name: it.name }); S.del = null; S.msg = 'Deleted.'; await load(); } catch (er) { fail(er); } } }, 'Yes'),
          h('button', { class: 'tb', onclick: () => { S.del = null; draw(); } }, 'No'))
        : h('div', { style: 'display:flex;gap:4px;align-items:center' },
          opts.onPick ? h('button', { class: 'tb', style: 'padding:2px 10px;background:var(--primary-color);color:#fff;border-color:var(--primary-color)', onclick: () => { M.close(); opts.onPick(it.url, it, { look: S.look }); } }, 'Use') : null,
          h('span', { style: 'flex:1' }),
          it.kind === 'shapes' ? btn('mdi:vector-curve', 'Edit the shape in the editor', () => editShape(it)) : null,
          it.ext === 'svg' && ed._svgDlg ? btn('mdi:vector-curve', 'Edit in the SVG editor', () => ed._svgDlg({ src: it.url, name: it.name, onSaved: () => load() })) : null,
          btn('mdi:pencil', 'Rename', () => { S.rename = k; S.del = null; draw(); const i = body.querySelector('input[data-rn]'); if (i) { i.focus(); i.select(); } }),
          btn('mdi:download', 'Export (save the file to your computer)', async () => { try { await download(it); } catch (er) { fail(er); } }),
          btn('mdi:delete-outline', 'Delete', () => { S.del = k; S.rename = null; draw(); }, true));
      return h('div', { style: 'border:1px solid var(--divider-color);border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:6px;min-width:0' },
        th, nameRow,
        h('div', { style: 'font-size:11px;opacity:.7;display:flex;justify-content:space-between' }, lab = h('span', {}, isShape ? 'SVG' : it.kind === 'icons' ? 'SVG' : 'Image · ' + it.ext.toUpperCase()), h('span', {}, fmtSize(it.size))),
        act);
    };

    const view = () => {
      if (!S.info) return notInstalled();
      const oldSrv = !(S.info.kinds || []).includes('shapes'); /* an older version of the integration does not know shapes */
      /* one kind for the user: “SVG” = the SVG files (folder icons) and the older saved shapes (.json); the picker of the SVG object offers only these */
      const kindOk = (i) => S.filter === 'all' || (S.filter === 'svg' ? i.kind === 'icons' || i.kind === 'shapes' : i.kind === S.filter);
      let list = S.items.filter((i) => (S.scope === 'shapes' ? i.kind === 'shapes' || (i.kind === 'icons' && i.ext === 'svg') : S.scope === 'pics' ? i.kind !== 'shapes' && kindOk(i) : kindOk(i)) && (!S.q || i.name.toLowerCase().includes(S.q.toLowerCase())));
      list = list.slice().sort((a, b) => (S.sort === 'newest' ? b.mtime - a.mtime : S.sort === 'size' ? b.size - a.size : a.name.toLowerCase().localeCompare(b.name.toLowerCase())));
      const fi = h('input', { type: 'file', multiple: true, accept: (S.info.extensions || []).map((x) => '.' + x).join(','), style: 'display:none', onchange: (e) => { const f = [...e.target.files]; e.target.value = ''; if (f.length) addFiles(f); } });
      return [
        S.err ? h('div', { style: 'background:var(--error-color,#c62828);color:#fff;padding:8px 12px;border-radius:8px;margin-bottom:10px;font-size:13px' }, S.err) : null,
        S.msg ? h('div', { style: 'background:var(--success-color,#2e7d32);color:#fff;padding:8px 12px;border-radius:8px;margin-bottom:10px;font-size:13px' }, S.msg) : null,
        oldSrv && S.scope !== 'pics' ? h('div', { style: 'background:var(--warning-color,#ef6c00);color:#fff;padding:8px 12px;border-radius:8px;margin-bottom:10px;font-size:13px' }, 'Shapes need a newer version of the integration Magic Cards Assets Library (1.1.0). Copy its new files into custom_components/magic_cards_assets and restart Home Assistant.') : null,
        S.scope === 'shapes' && S.items.some((i) => i.kind === 'shapes') ? h('label', { style: 'display:flex;align-items:center;gap:6px;font-size:13px;margin-bottom:10px', title: 'An older saved shape also holds the fill color / gradient, stroke, shadow and animation' },
          h('input', { type: 'checkbox', checked: S.look, onchange: (e) => { S.look = e.target.checked; } }), 'Also apply the look of the shape (color, gradient, stroke, shadow, animation) when using it') : null,
        h('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px' },
          h('input', { type: 'search', placeholder: 'Search…', value: S.q, style: 'flex:1;min-width:160px', oninput: (e) => { S.q = e.target.value; const pos = e.target.selectionStart; draw(); const i = body.querySelector('input[type=search]'); if (i) { i.focus(); try { i.setSelectionRange(pos, pos); } catch (er) { /* */ } } } }),
          ...(S.scope === 'shapes' ? [] : [chip('All', 'all', 'filter'), chip('Images', 'images', 'filter'), chip('SVG', 'svg', 'filter')]),
          h('select', { title: 'Sort', onchange: (e) => { S.sort = e.target.value; draw(); } }, h('option', { value: 'name', selected: S.sort === 'name' }, 'Sort: name'), h('option', { value: 'newest', selected: S.sort === 'newest' }, 'Sort: newest'), h('option', { value: 'size', selected: S.sort === 'size' }, 'Sort: size')),
          fi, ed._svgDlg && S.scope !== 'shapes' ? h('button', { class: 'tb', title: 'Draw a new SVG icon or picture', onclick: () => ed._svgDlg({ onSaved: () => load() }) }, h('ha-icon', { icon: 'mdi:vector-curve', style: '--mdc-icon-size:16px' }), 'SVG editor') : null, h('button', { class: 'tb', style: 'background:var(--primary-color);color:#fff;border-color:var(--primary-color)', onclick: () => fi.click() }, 'Import files…')),
        importPanel(),
        list.length
          ? h('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px' }, list.map(card))
          : h('div', { style: 'padding:30px;text-align:center;opacity:.7' }, S.items.length ? 'Nothing matches the search.' : (S.scope === 'shapes' ? 'No SVG yet. Use “Import files…” to add one, or “Save to library…” in the SVG section of an object.' : 'The library is empty. Use “Import files…” to add images (PNG, JPEG, WebP, GIF, AVIF), SVG icons and shapes.')),
        h('div', { style: 'margin-top:12px;font-size:12px;opacity:.7' }, `${S.items.length} file${S.items.length === 1 ? '' : 's'} · stored in www/magic-cards on the server (/local/magic-cards/…) · SVG files must not contain scripts or external links.`)];
    };

    draw(); body.replaceChildren(h('div', { style: 'padding:30px;text-align:center;opacity:.7' }, 'Loading…'));
    load();
  };

  /* Save to library: a small dialog asking for the name; data = { magic_cards_shape: 1, w, h, shp, look } */
  const saveShape = async (ed, H, o) => {
    const { h } = H, M = ed._modal(460); M.show();
    const hass = ed._hass, info = await available(hass);
    const S = { name: cleanName(String(o.name || 'Shape').replace(/\.json$/i, '')) || 'Shape', err: '', busy: false, exists: false };
    const draw = () => {
      let inp;
      const go = async (over) => {
        const nm = cleanName(inp.value.trim().replace(/\.json$/i, '')) + '.json'; S.name = inp.value; S.busy = true; S.err = ''; draw();
        try { const it = await upload(hass, 'shapes', nm, new Blob([JSON.stringify(o.data)], { type: 'application/json' }), over); M.close(); o.onSaved && o.onSaved(it); }
        catch (e) { S.busy = false; S.exists = e.code === 'exists'; S.err = S.exists ? 'A shape with this name is already in the library.' : e.message; draw(); }
      };
      let body;
      if (!info) body = h('div', { style: 'padding:16px;line-height:1.5' }, 'The Assets Library integration is not installed (or not reachable). See the Assets Library button for the installation steps.');
      else if (!(info.kinds || []).includes('shapes')) body = h('div', { style: 'padding:16px;line-height:1.5' }, 'Shapes need a newer version of the integration Magic Cards Assets Library (1.1.0). Copy its new files into custom_components/magic_cards_assets and restart Home Assistant.');
      else {
        inp = h('input', { type: 'text', value: S.name, style: 'width:100%;box-sizing:border-box', onkeydown: (e) => { e.stopPropagation(); if (e.key === 'Enter') go(false); } });
        body = h('div', { style: 'padding:12px 16px;display:flex;flex-direction:column;gap:10px' },
          h('div', { style: 'font-size:13px;opacity:.8' }, 'The outline' + ((o.data.shp.src && o.data.shp.src.shapes && o.data.shp.src.shapes.length > 1) ? ' with its ' + o.data.shp.src.shapes.length + ' layers' : '') + ' and the look of the shape are stored in the library (www/magic-cards/shapes).'),
          h('label', { style: 'display:flex;flex-direction:column;gap:4px;font-size:12px' }, 'Name', inp),
          S.err ? h('div', { style: 'color:var(--error-color,#c62828);font-size:13px' }, S.err) : null,
          h('div', { style: 'display:flex;gap:8px;justify-content:flex-end' },
            S.exists ? h('button', { class: 'tb', disabled: S.busy, style: 'color:var(--error-color,#c62828)', onclick: () => go(true) }, 'Overwrite') : null,
            h('button', { class: 'tb', onclick: () => M.close() }, 'Cancel'),
            h('button', { class: 'tb', disabled: S.busy, style: 'background:var(--primary-color);color:#fff;border-color:var(--primary-color)', onclick: () => go(false) }, S.busy ? 'Saving…' : 'Save')));
      }
      M.dlg.replaceChildren(M.head('Save the shape to the library', 'mdi:vector-curve'), body);
      if (inp) setTimeout(() => { inp.focus(); inp.select(); }, 30);
    };
    draw();
  };

  window.MagicCardsAssets = { version: VERSION, available, open: ui, upload, cleanName, saveShape, loadShape, SHAPE_MARK };
})();
