/*!
 * magic-cards  (v2026.12.384) – part of the Magic Cards bundle
 * WYSIWYG card designer for Home Assistant – standalone, no dependency on custom:button-card.
 *   custom:magic-cards  – the card; drawn by its own renderer <mcd2-card>
 *   visual editor             – canvas (drag / resize), object tree,
 *                                 properties + arbitrary CSS
 * Based on the button-card-designer project (v1.0.174).

 */
/* ==== magic-cards-template: external file ====
 * The grid designer is in magic-cards-grid.js, the action helper in magic-cards-action.js, the popup in magic-cards-popup.js (same folder).
 * The template helper is in a separate file, magic-cards-template.js (same folder as this card), and is edited separately.
 * The card needs it only in the editor, so it is loaded when the editor is opened (it is not downloaded on the dashboard).
 * If magic-cards-template.js is also registered as a separate resource, that one is used. */
(() => {
  if (window.__mcdThLoad) return;
  let base = '';
  try { const cs = document.currentScript; if (cs && cs.src) base = cs.src; } catch (e) { /* */ }
  if (!base) { try { const m = /([a-z][a-z0-9+.-]*:\/\/[^\s)'"]*magic-cards[^\s)'":]*\.js)/.exec(new Error().stack || ''); if (m) base = m[1]; } catch (e) { /* */ } }
  if (!base) { try { const r = performance.getEntriesByType('resource').map((x) => x.name).find((n) => /magic-cards[^/]*\.js/.test(n) && !/magic-cards-(template|grid|action|popup|help|library|assets|svg)/.test(n)); if (r) base = r; } catch (e) { /* */ } }
  base = base ? base.replace(/[?#].*$/, '').replace(/[^/]*$/, '') : '/local/community/magic-cards/';
  let pr = null;
  window.__mcdThLoad = () => {
    if (window.McdTemplateHelper) return Promise.resolve(true);
    if (pr) return pr;
    pr = new Promise((res) => {
      const sc = document.createElement('script');
      sc.src = base + 'magic-cards-template.js?t=' + Date.now();
      sc.onload = () => { window.__mcdThFail = !window.McdTemplateHelper; window.dispatchEvent(new Event('mcd-th-ready')); res(!!window.McdTemplateHelper); };
      sc.onerror = () => { window.__mcdThFail = true; console.warn('[magic-cards] failed to load ' + sc.src); window.dispatchEvent(new Event('mcd-th-ready')); res(false); };
      document.head.append(sc);
    });
    return pr;
  };
})();
/* guide and examples (magic-cards-help.js) – loaded only when help / examples are opened in the editor */
(() => {
  if (window.__mcdHelpLoad) return;
  let base = '';
  try { const cs = document.currentScript; if (cs && cs.src) base = cs.src; } catch (e) { /* */ }
  if (!base) { try { const m = /([a-z][a-z0-9+.-]*:\/\/[^\s)'"]*magic-cards[^\s)'":]*\.js)/.exec(new Error().stack || ''); if (m) base = m[1]; } catch (e) { /* */ } }
  if (!base) { try { const r = performance.getEntriesByType('resource').map((x) => x.name).find((n) => /magic-cards[^/]*\.js/.test(n) && !/magic-cards-(template|grid|action|popup|help|library|assets|svg)/.test(n)); if (r) base = r; } catch (e) { /* */ } }
  base = base ? base.replace(/[?#].*$/, '').replace(/[^/]*$/, '') : '/local/community/magic-cards/';
  let pr = null;
  window.__mcdHelpLoad = () => {
    if (window.MagicCardsHelp) return Promise.resolve(true);
    if (pr) return pr;
    pr = new Promise((res) => {
      const sc = document.createElement('script');
      sc.src = base + 'magic-cards-help.js?t=' + Date.now();
      sc.onload = () => res(!!window.MagicCardsHelp);
      sc.onerror = () => { pr = null; console.warn('[magic-cards] failed to load ' + sc.src); res(false); };
      document.head.append(sc);
    });
    return pr;
  };
})();
/* template library (magic-cards-library.js) – loaded only when the Library is opened in the editor */
(() => {
  if (window.__mcdLibLoad) return;
  let base = '';
  try { const cs = document.currentScript; if (cs && cs.src) base = cs.src; } catch (e) { /* */ }
  if (!base) { try { const m = /([a-z][a-z0-9+.-]*:\/\/[^\s)'"]*magic-cards[^\s)'":]*\.js)/.exec(new Error().stack || ''); if (m) base = m[1]; } catch (e) { /* */ } }
  if (!base) { try { const r = performance.getEntriesByType('resource').map((x) => x.name).find((n) => /magic-cards[^/]*\.js/.test(n) && !/magic-cards-(template|grid|action|popup|help|library|assets|svg)/.test(n)); if (r) base = r; } catch (e) { /* */ } }
  base = base ? base.replace(/[?#].*$/, '').replace(/[^/]*$/, '') : '/local/community/magic-cards/';
  let pr = null;
  window.__mcdLibLoad = () => {
    if (window.MagicCardsLibrary) return Promise.resolve(true);
    if (pr) return pr;
    pr = new Promise((res) => {
      const sc = document.createElement('script');
      sc.src = base + 'magic-cards-library.js?t=' + Date.now();
      sc.onload = () => res(!!window.MagicCardsLibrary);
      sc.onerror = () => { pr = null; console.warn('[magic-cards] failed to load ' + sc.src); res(false); };
      document.head.append(sc);
    });
    return pr;
  };
})();
/* SVG editor (magic-cards-svg.js) – loaded only when it is opened */
(() => {
  if (window.__mcdSvgLoad) return;
  let base = '';
  try { const cs = document.currentScript; if (cs && cs.src) base = cs.src; } catch (e) { /* */ }
  if (!base) { try { const m = /([a-z][a-z0-9+.-]*:\/\/[^\s)'"]*magic-cards[^\s)'":]*\.js)/.exec(new Error().stack || ''); if (m) base = m[1]; } catch (e) { /* */ } }
  if (!base) { try { const r = performance.getEntriesByType('resource').map((x) => x.name).find((n) => /magic-cards[^/]*\.js/.test(n) && !/magic-cards-(template|grid|action|popup|help|library|assets|svg)/.test(n)); if (r) base = r; } catch (e) { /* */ } }
  base = base ? base.replace(/[?#].*$/, '').replace(/[^/]*$/, '') : '/local/community/magic-cards/';
  let ps = null;
  window.__mcdSvgLoad = () => {
    if (window.MagicCardsSvg) return Promise.resolve(true);
    if (ps) return ps;
    ps = new Promise((res) => {
      const sc = document.createElement('script');
      sc.src = base + 'magic-cards-svg.js?t=' + Date.now();
      sc.onload = () => res(!!window.MagicCardsSvg);
      sc.onerror = () => { ps = null; console.warn('[magic-cards] failed to load ' + sc.src); res(false); };
      document.head.append(sc);
    });
    return ps;
  };
})();

/* library of images and icons on the server (magic-cards-assets.js) – loaded only when it is opened in the editor */
(() => {
  if (window.__mcdAssetsLoad) return;
  let base = '';
  try { const cs = document.currentScript; if (cs && cs.src) base = cs.src; } catch (e) { /* */ }
  if (!base) { try { const m = /([a-z][a-z0-9+.-]*:\/\/[^\s)'"]*magic-cards[^\s)'":]*\.js)/.exec(new Error().stack || ''); if (m) base = m[1]; } catch (e) { /* */ } }
  if (!base) { try { const r = performance.getEntriesByType('resource').map((x) => x.name).find((n) => /magic-cards[^/]*\.js/.test(n) && !/magic-cards-(template|grid|action|popup|help|library|assets|svg)/.test(n)); if (r) base = r; } catch (e) { /* */ } }
  base = base ? base.replace(/[?#].*$/, '').replace(/[^/]*$/, '') : '/local/community/magic-cards/';
  let pr = null;
  window.__mcdAssetsLoad = () => {
    if (window.MagicCardsAssets) return Promise.resolve(true);
    if (pr) return pr;
    pr = new Promise((res) => {
      const sc = document.createElement('script');
      sc.src = base + 'magic-cards-assets.js?t=' + Date.now();
      sc.onload = () => res(!!window.MagicCardsAssets);
      sc.onerror = () => { pr = null; console.warn('[magic-cards] failed to load ' + sc.src); res(false); };
      document.head.append(sc);
    });
    return pr;
  };
})();
/* popup (magic-cards-popup.js) is part of the bundle: loaded right at startup so that magic_cards_popup: actions work on every dashboard.
   If it is also registered as a separate resource, it is not loaded twice. */
(() => {
  if (window.__mcPopupAuto) return; window.__mcPopupAuto = true;
  let base = '';
  try { const cs = document.currentScript; if (cs && cs.src) base = cs.src; } catch (e) { /* */ }
  if (!base) { try { const m = /([a-z][a-z0-9+.-]*:\/\/[^\s)'"]*magic-cards[^\s)'":]*\.js)/.exec(new Error().stack || ''); if (m) base = m[1]; } catch (e) { /* */ } }
  if (!base) { try { const r = performance.getEntriesByType('resource').map((x) => x.name).find((n) => /magic-cards[^/]*\.js/.test(n) && !/magic-cards-(template|grid|action|popup|help|library|assets|svg)/.test(n)); if (r) base = r; } catch (e) { /* */ } }
  base = base ? base.replace(/[?#].*$/, '').replace(/[^/]*$/, '') : '/local/community/magic-cards/';
  const go = () => {
    if (window.__magicCardsPopupLoaded || customElements.get('magic-cards-popup')) return;
    if ([...document.scripts].some((x) => /magic-cards-popup\.js/.test(x.src))) return;
    const sc = document.createElement('script');
    sc.src = base + 'magic-cards-popup.js?t=' + Date.now();
    sc.onerror = () => console.warn('[magic-cards] failed to load ' + sc.src);
    document.head.append(sc);
  };
  /* short delay: if the popup is also a separate resource, it gets to register first */
  setTimeout(go, 300);
})();

/* action data helper: separate file magic-cards-action.js in the same folder, loaded on first use */
(() => {
  if (window.__mcdAhLoad) return;
  let base = '';
  try { const cs = document.currentScript; if (cs && cs.src) base = cs.src; } catch (e) { /* */ }
  if (!base) { try { const m = /([a-z][a-z0-9+.-]*:\/\/[^\s)'"]*magic-cards[^\s)'":]*\.js)/.exec(new Error().stack || ''); if (m) base = m[1]; } catch (e) { /* */ } }
  if (!base) { try { const r = performance.getEntriesByType('resource').map((x) => x.name).find((n) => /magic-cards[^/]*\.js/.test(n) && !/magic-cards-(template|grid|action|popup|help|library|assets|svg)/.test(n)); if (r) base = r; } catch (e) { /* */ } }
  base = base ? base.replace(/[?#].*$/, '').replace(/[^/]*$/, '') : '/local/community/magic-cards/';
  let pa = null;
  window.__mcdAhLoad = () => {
    if (window.McdActionHelper) return Promise.resolve(true);
    if (pa) return pa;
    pa = new Promise((res) => {
      const sc = document.createElement('script');
      sc.src = base + 'magic-cards-action.js?t=' + Date.now();
      sc.onload = () => res(!!window.McdActionHelper);
      sc.onerror = () => { pa = null; console.warn('[magic-cards] failed to load ' + sc.src); res(false); };
      document.head.append(sc);
    });
    return pa;
  };
})();

/* grid designer: separate file magic-cards-grid.js in the same folder, loaded on first use
 * (its own block with its own helper loader) */
(() => {
  if (window.__mcdGdLoad) return;
  let base = '';
  try { const cs = document.currentScript; if (cs && cs.src) base = cs.src; } catch (e) { /* */ }
  if (!base) { try { const m = /([a-z][a-z0-9+.-]*:\/\/[^\s)'"]*magic-cards[^\s)'":]*\.js)/.exec(new Error().stack || ''); if (m) base = m[1]; } catch (e) { /* */ } }
  if (!base) { try { const r = performance.getEntriesByType('resource').map((x) => x.name).find((n) => /magic-cards[^/]*\.js/.test(n) && !/magic-cards-(template|grid|action|popup|help|library|assets|svg)/.test(n)); if (r) base = r; } catch (e) { /* */ } }
  base = base ? base.replace(/[?#].*$/, '').replace(/[^/]*$/, '') : '/local/community/magic-cards/';
  let pg = null;
  window.__mcdGdLoad = () => {
    if (window.McdGridDesigner) return Promise.resolve(true);
    if (pg) return pg;
    pg = new Promise((res) => {
      const sc = document.createElement('script');
      sc.src = base + 'magic-cards-grid.js?t=' + Date.now();
      sc.onload = () => { window.__mcdGdFail = !window.McdGridDesigner; window.dispatchEvent(new Event('mcd-gd-ready')); res(!!window.McdGridDesigner); };
      sc.onerror = () => { window.__mcdGdFail = true; console.warn('[magic-cards] failed to load ' + sc.src); window.dispatchEvent(new Event('mcd-gd-ready')); res(false); };
      document.head.append(sc);
    });
    return pg;
  };
})();

(() => {
  if (window.__mcDesigner2Loaded) return;
  window.__mcDesigner2Loaded = true;

  /* ═════════════ helper functions ═════════════ */
  const h = (tag, props, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k === 'style') e.style.cssText = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === 'value' || k === 'checked' || k === 'textContent') e[k] = v;
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of kids.flat()) {
      if (c === undefined || c === null || c === false) continue;
      e.append(c instanceof Node ? c : document.createTextNode(String(c)));
    }
    return e;
  };
  const clone = (o) => JSON.parse(JSON.stringify(o === undefined ? null : o));
  /* clipboard of the editor (Copy / Paste of actions and states): kept in localStorage, so it works between objects, states and after a reload */
  const clip = { get(k) { try { return JSON.parse(localStorage.getItem('mcd-clip-' + k) || 'null'); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem('mcd-clip-' + k, JSON.stringify(v)); } catch (e) { /* */ } } };
  const num = (v, d = 0) => { const n = parseFloat(v); return isNaN(n) ? d : n; };
  /* card dimensions: a number = px, a relative value (100 %, 50vh, calc(…)) is kept as is */
  const isRelDim = (v) => /^\s*(-?\d+(\.\d+)?\s*(%|vh|vw|rem|em)|calc\(.*\))\s*$/i.test(String(v == null ? '' : v));
    /* data that the "Open popup" action sends to the popup (overrides its settings): view, position, offset, closing time */
  const popupReq = (a) => {
    const r = { id: String(a.popup) };
    if (a.page) r.page = String(a.page);
    if (a.position) r.position = String(a.position);
    ['offset_x', 'offset_y', 'auto_close'].forEach((k) => { const x = parseFloat(String(a[k] == null ? '' : a[k]).replace(',', '.')); if (!isNaN(x)) r[k] = x; });
    return r;
  };
  const dimCss = (v, d) => (isRelDim(v) ? String(v).trim().replace(/\s+(?=%)/, '') : num(v, d) + 'px');
  const dimIn = (v) => { v = String(v).trim(); return isRelDim(v) ? v.replace(/\s+(?=%)/, '') : num(v); };
  /* help for object functions: [code, meaning] */
  const HELP = {
    slider: { title: 'Help – slider texts', intro: 'You can put placeholders into the slider text; the card replaces them with current values. Example: “Brightness: {value}”.', rows: [
      ['{value}', 'slider value with unit (e.g. 65%)'], ['{num}', 'just the number of the value, rounded to 1 decimal place'], ['{unit}', 'value unit (set in the “Value unit” field)'],
      ['{name}', 'name (friendly_name) of the controlled entity'], ['{min}', 'slider minimum'], ['{max}', 'slider maximum'],
      ['[[[ return … ]]]', 'JS template – evaluated by the card; its result may also contain the placeholders above'],
      ['slider.value', 'live slider value – use it in a template of ANOTHER object (e.g. a Text); it changes while the slider is dragged. Example: [[[ return "Set " + (slider.value ?? 0) + " °C"; ]]]'],
      ['slider.<object id>.value', 'value of one particular slider (the object ID, e.g. slider.slider_1.value); also .dragging, .min, .max'],
      ['slider.dragging', 'true while the slider is being dragged (false when released)']] },
    countdown: { title: 'Help – countdown texts', intro: 'Placeholders in the text are replaced with the current timer state (timer.*) and refreshed every second. Example: “Remaining {time}”.', rows: [
      ['{time}', 'remaining time by length: 3 d 4 h (more than a day), 1:05:09 (more than an hour), 05:09 (less than an hour)'], ['{hms}', 'always HH:MM:SS; hours can exceed 24 (e.g. 75:00:00)'],
      ['{d}', 'remaining whole days'], ['{h}', 'hours (00 – 23) after subtracting days, always 2 digits (01 – 09)'], ['{m}', 'minutes (00 – 59), always 2 digits (05)'], ['{s}', 'seconds (00 – 59), always 2 digits (09)'], ['{hh} {mm} {ss}', 'same as {h} {m} {s}'],
      ['{days}', 'remaining days rounded up (1 day and 1 second = 2)'], ['{mins}', 'total remaining minutes, rounded up'], ['{secs}', 'total remaining seconds'],
      ['{pct}', 'remaining time as a percentage of the timer length (100 = full, 0 = finished)'], ['{end}', 'time when the timer ends (with the date if it is more than 20 hours away)'],
      ['{value}', 'same as {time}'], ['{num}', 'same as {secs}'], ['{max}', 'timer length in seconds'], ['{min}', 'always 0'],
      ['[[[ return … ]]]', 'JS template – evaluated by the card; the result may contain the placeholders above']] },
    text: { title: 'Help – object text', intro: 'The text can be plain or HTML. If you write it as [[[ … ]]], it is evaluated as JavaScript and its result (return) is shown. If return is missing, the whole expression is used.', rows: [
      ['entity', 'card entity object (e.g. entity.state, entity.attributes.brightness)'], ['states', 'all entities: states["light.living_room"].state'], ['hass', 'the whole Home Assistant object'],
      ['user', 'logged-in user (user.name)'], ['variables', 'card variables (if provided)'], ['config', 'card configuration'], ['html(text)', 'returns the text unchanged (for compatibility)'],
      ['[[[ return entity.state ]]]', 'example: state of the card entity'], ['Template helper', 'the button above this help builds the template by clicking']] },
  };
  /* object center (pivot) = center of the box + offset (px); only the position of the center (crosshair) changes, the object stays in its box; the object rotates around the center */
  const ctrOf = (o) => ({ x: num(o.cx, 0), y: num(o.cy, 0) });
  const ORIGIN_RE = /^calc\(50% [+-] [\d.]+px\) calc\(50% [+-] [\d.]+px\)$/;
  function applyOrigin(o) {
    const c = ctrOf(o);
    if (c.x || c.y) o.css['transform-origin'] = `calc(50% ${c.x < 0 ? '-' : '+'} ${Math.abs(c.x)}px) calc(50% ${c.y < 0 ? '-' : '+'} ${Math.abs(c.y)}px)`;
    else if (ORIGIN_RE.test(o.css['transform-origin'] || '')) delete o.css['transform-origin'];
  }
  const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
  /* a key or a part of a path from the configuration that would write into Object.prototype */
  const badKey = (k) => k === '__proto__' || k === 'constructor' || k === 'prototype';
  const deepMerge = (a, b) => {
    for (const k of Object.keys(b || {})) {
      if (badKey(k)) continue;
      if (isObj(b[k]) && isObj(a[k])) deepMerge(a[k], b[k]); else a[k] = clone(b[k]);
    }
    return a;
  };
  let CLIP = null; /* layer clipboard (shared by all cards on the page) */
  const walk = (list, fn, parent = null) => (list || []).forEach((o, i) => {
    fn(o, list, i, parent);
    if (o.children) walk(o.children, fn, o);
  });

  /* ═════════════ colors (rgba) ═════════════ */
  function parseColor(v) {
    v = (v || '').trim(); let m;
    if (v.toLowerCase() === 'transparent') return { r: 0, g: 0, b: 0, a: 0 };
    if ((m = /^#([0-9a-f]{3,8})$/i.exec(v))) {
      let x = m[1];
      if (x.length === 3 || x.length === 4) x = x.split('').map((c) => c + c).join('');
      if (x.length === 6) x += 'ff';
      if (x.length !== 8) return null;
      return { r: parseInt(x.slice(0, 2), 16), g: parseInt(x.slice(2, 4), 16), b: parseInt(x.slice(4, 6), 16), a: parseInt(x.slice(6, 8), 16) / 255 };
    }
    if ((m = /^rgba?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*(?:[,/]\s*([\d.]+)(%?)\s*)?\)$/i.exec(v))) {
      let a = m[4] === undefined ? 1 : parseFloat(m[4]);
      if (m[5]) a /= 100;
      return { r: Math.round(+m[1]), g: Math.round(+m[2]), b: Math.round(+m[3]), a: Math.min(1, Math.max(0, a)) };
    }
    return null;
  }
  const fmtRgba = (c) => `rgba(${c.r}, ${c.g}, ${c.b}, ${+c.a.toFixed(2)})`;
  const toHex = (c) => '#' + [c.r, c.g, c.b].map((x) => Math.max(0, Math.min(255, x)).toString(16).padStart(2, '0')).join('');
  function splitTop(s) {
    const out = []; let d = 0, cur = '';
    for (const ch of s) {
      if (ch === '(') d++; if (ch === ')') d--;
      if (ch === ',' && d === 0) { out.push(cur.trim()); cur = ''; } else cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  /* SVG paint from a color or a CSS gradient (linear / radial / conic) – shared by the slider arc and the graph */
  function svgPaint(val, id, W, H, defs) {
      val = String(val || '').trim(); if (!/gradient\(/i.test(val)) return val;
      const g = parseGradient(val);
      if (!g || g.custom || !g.stops) { const m = /(rgba?\([^)]*\)|hsla?\([^)]*\)|#[0-9a-f]{3,8})/i.exec(val); return m ? m[1] : 'none'; }
      const n = g.stops.length, st = g.stops.map((q, i) => `<stop offset="${q.p === '' ? (n > 1 ? i / (n - 1) : 0) : parseFloat(q.p) / 100}" stop-color="${attrEsc(q.c)}"/>`).join('');
      if (g.type === 'conic') {
        /* SVG has no conic gradient – it is rendered into an image (canvas) and used as a pattern */
        try {
          const KWc = { center: 50, left: 0, right: 100, top: 0, bottom: 100 }, tc = String(g.at || 'center').trim().toLowerCase().split(/\s+/);
          const pcc = (w) => (/^-?[\d.]+%$/.test(w) ? parseFloat(w) : (w in KWc ? KWc[w] : 50));
          let a = tc[0] || 'center', b2 = tc[1] || 'center'; if (a === 'top' || a === 'bottom') { const x = a; a = b2; b2 = x; }
          const w = Math.max(1, Math.round(W)), h2 = Math.max(1, Math.round(H)), cv = document.createElement('canvas'); cv.width = w; cv.height = h2;
          const cx = cv.getContext('2d'), cg = cx.createConicGradient((((g.angle || 0) - 90) * Math.PI) / 180, w * pcc(a) / 100, h2 * pcc(b2) / 100);
          g.stops.forEach((q, i) => { const o = q.p === '' ? (n > 1 ? i / (n - 1) : 0) : parseFloat(q.p) / 100; cg.addColorStop(Math.max(0, Math.min(1, o)), q.c); });
          cx.fillStyle = cg; cx.fillRect(0, 0, w, h2);
          defs.push(`<pattern id="${id}" patternUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><image href="${cv.toDataURL()}" x="0" y="0" width="${W}" height="${H}"/></pattern>`);
        } catch (e) { const m = /(rgba?\([^)]*\)|hsla?\([^)]*\)|#[0-9a-f]{3,8})/i.exec(val); return m ? m[1] : 'none'; }
      } else if (g.type === 'radial') {
        const KW = { center: 50, left: 0, right: 100, top: 0, bottom: 100 }, t = String(g.at || 'center').trim().toLowerCase().split(/\s+/);
        const pc = (w) => (/^-?[\d.]+%$/.test(w) ? parseFloat(w) : (w in KW ? KW[w] : 50));
        let a = t[0] || 'center', b2 = t[1] || (t[0] === 'top' || t[0] === 'bottom' ? 'center' : 'center'); if (a === 'top' || a === 'bottom') { const x = a; a = b2; b2 = x; }
        defs.push(`<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${W * pc(a) / 100}" cy="${H * pc(b2) / 100}" r="${Math.hypot(W, H) / 2}">${st}</radialGradient>`);
      } else {
        const th = (g.angle || 0) * Math.PI / 180, dx = Math.sin(th), dy = -Math.cos(th), L = Math.abs(W * dx) + Math.abs(H * dy);
        defs.push(`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${W / 2 - dx * L / 2}" y1="${H / 2 - dy * L / 2}" x2="${W / 2 + dx * L / 2}" y2="${H / 2 + dy * L / 2}">${st}</linearGradient>`);
      }
      return `url(#${id})`;
    }
  function parseGradient(v) {
    const m = /^\s*(linear|radial|conic)-gradient\(([\s\S]*)\)\s*$/i.exec(v || '');
    if (!m) return null;
    const type = m[1].toLowerCase();
    const parts = splitTop(m[2]);
    const g = { type, angle: type === 'conic' ? 0 : 180, shape: 'ellipse', at: 'center' };
    const first = parts[0] || '';
    if (type === 'conic') {
      /* conic-gradient([from <angle>deg] [at <position>], colors…) */
      const cm = /^(?:from\s+(-?[\d.]+)deg)?\s*(?:at\s+(.+))?$/i.exec(first);
      if (cm && (cm[1] !== undefined || cm[2] !== undefined)) { if (cm[1] !== undefined) g.angle = parseFloat(cm[1]); if (cm[2] !== undefined) g.at = cm[2].trim(); parts.shift(); }
      else if (!parseColor(first) && /\s(from|at)\s|^(from|at)\s|^in\s/i.test(first)) return { custom: true };
    } else if (type === 'linear') {
      if (/^-?[\d.]+deg$/i.test(first)) { g.angle = parseFloat(first); parts.shift(); }
      else if (!/^to\s/i.test(first) && /^-?[\d.]+(turn|rad|grad)$/i.test(first)) return { custom: true };
      else if (/^to\s/i.test(first)) return { custom: true };
    } else {
      const r = /^(?:(circle|ellipse)(?:\s+at\s+(.+))?|at\s+(.+))$/i.exec(first);
      if (r) { g.shape = (r[1] || 'ellipse').toLowerCase(); g.at = (r[2] || r[3] || 'center').trim(); parts.shift(); }
      else if (!parseColor(first) && /\s(closest|farthest)-|^(closest|farthest)-/i.test(first)) return { custom: true };
    }
    const okTok = (c) => !!parseColor(c) || /^[a-z]+$/i.test(c) || /^var\(.*\)$/i.test(c) || /^(hsla?|rgba?)\(.*\)$/i.test(c);
    const stops = [];
    for (const p of parts) {
      const sm = /^(.*?)(?:\s+(-?[\d.]+)%)?$/.exec(p.trim());
      if (!sm || !sm[1] || !okTok(sm[1].trim())) return { custom: true };
      stops.push({ c: sm[1].trim(), p: sm[2] === undefined ? '' : sm[2] });
    }
    if (stops.length < 2) return { custom: true };
    g.stops = stops; g.colors = stops.map((s) => s.c);
    return g;
  }
  const fmtGradient = (g) => {
    const stops = g.stops.map((s) => s.c + (s.p === '' || s.p == null ? '' : ' ' + s.p + '%')).join(', ');
    if (g.type === 'conic') return `conic-gradient(from ${g.angle || 0}deg at ${g.at || 'center'}, ${stops})`;
    return g.type === 'radial' ? `radial-gradient(${g.shape || 'ellipse'} at ${g.at || 'center'}, ${stops})` : `linear-gradient(${g.angle}deg, ${stops})`;
  };

  /* ═════════════ model ═════════════ */
  /* default icon animations (keyframes are inserted directly into the field content) */
  const ANIMS = {
    spin: { label: 'Rotation', dur: 2, ease: 'linear', kf: '0%{transform:rotate(0)}100%{transform:rotate(360deg)}' },
    'spin-rev': { label: 'Rotation (reverse)', dur: 2, ease: 'linear', kf: '0%{transform:rotate(360deg)}100%{transform:rotate(0)}' },
    bounce: { label: 'Bounce', dur: 1, ease: 'ease-in-out', kf: '0%,100%{transform:translateY(0)}50%{transform:translateY(-35%)}' },
    breathe: { label: 'Breathing', dur: 3, ease: 'ease-in-out', kf: '0%,100%{transform:scale(1);opacity:.75}50%{transform:scale(1.18);opacity:1}' },
    heartbeat: { label: 'Heartbeat', dur: 1.3, ease: 'ease-in-out', kf: '0%,40%,100%{transform:scale(1)}15%{transform:scale(1.25)}30%{transform:scale(1.05)}' },
    shake: { label: 'Shake', dur: 0.6, ease: 'ease-in-out', kf: '0%,100%{transform:translateX(0)}20%{transform:translateX(-8%)}40%{transform:translateX(8%)}60%{transform:translateX(-6%)}80%{transform:translateX(6%)}' },
    swing: { label: 'Swing', dur: 1.8, ease: 'ease-in-out', origin: '50% 0', kf: '0%,100%{transform:rotate(0)}20%{transform:rotate(15deg)}40%{transform:rotate(-10deg)}60%{transform:rotate(6deg)}80%{transform:rotate(-4deg)}' },
    blink: { label: 'Blink', dur: 1.2, ease: 'ease-in-out', kf: '0%,100%{opacity:1}50%{opacity:.15}' },
    float: { label: 'Float', dur: 3.5, ease: 'ease-in-out', kf: '0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-14%) rotate(3deg)}' },
  };
  /* background animation of a state (solid colors only): the color of the state ↔ the second color; the keyframes are put into the extra_styles of the card that contains the object */
  const BGA = {
    breathe: { label: 'Breathing', dur: 3, ease: 'ease-in-out', kf: '0%,100%{background-color:var(--mcd-bg1)}50%{background-color:var(--mcd-bg2)}' },
    pulse: { label: 'Pulse (heartbeat)', dur: 1.3, ease: 'ease-in-out', kf: '0%,50%,100%{background-color:var(--mcd-bg1)}12%{background-color:var(--mcd-bg2)}25%{background-color:var(--mcd-bg1)}37%{background-color:var(--mcd-bg2)}' },
    blink: { label: 'Blink', dur: 1.2, ease: 'linear', kf: '0%,49%{background-color:var(--mcd-bg1)}50%,100%{background-color:var(--mcd-bg2)}' },
  };
  const bgaSolid = (v) => !!String(v || '').trim() && !/gradient\(|url\(/i.test(String(v));
  const bgaKf = (list) => ((list || []).some((c) => c && Array.isArray(c.ostates) && c.ostates.some((x) => x && x.bga && BGA[x.bga.type])) ? Object.keys(BGA).map((k) => `@keyframes mcdbga-${k}{${BGA[k].kf}}`).join('') : '');
  const bgaCss = (o, x) => {
    const b = x && x.bga, A = b && BGA[b.type]; if (!A || !bgaSolid(b.c2)) return null;
    const oc = o.css || {}, sc = x.css || {}, c1 = sc.background || sc['background-color'] || oc.background || oc['background-color'] || '';
    if (!bgaSolid(c1)) return null;
    const d = +b.dur > 0 ? +b.dur : A.dur;
    return { '--mcd-bg1': c1, '--mcd-bg2': String(b.c2), animation: `mcdbga-${b.type} ${d}s ${A.ease} infinite` };
  };
  const ANIM_OFF = ['off', 'unavailable', 'unknown', 'closed', 'idle', 'paused', 'standby', 'locked', 'not_home', 'away', 'disarmed'];
  const KIND_LABEL = { box: 'Rectangle', circle: 'Circle', text: 'Text', icon: 'Icon', image: 'Image', card: 'Card', slider: 'Slider', buttons: 'Buttons', group: 'Group', select: 'Select', lyrics: 'Lyrics', media: 'Media browser', graph: 'Graph', gauge: 'Gauge', camera: 'Camera', vacuum: 'Vacuum map', ticker: 'Ticker', pager: 'View switcher', switch: 'Switch', keypad: 'Keypad', resolution: 'Check resolution', shape: 'SVG' };
  const KIND_ICON = { resolution: 'mdi:monitor-screenshot', switch: 'mdi:toggle-switch-outline', pager: 'mdi:dots-horizontal-circle-outline', gauge: 'mdi:gauge', camera: 'mdi:cctv', vacuum: 'mdi:robot-vacuum', ticker: 'mdi:text-long', graph: 'mdi:chart-areaspline', lyrics: 'mdi:text-box-music-outline', media: 'mdi:folder-music', box: 'mdi:rectangle-outline', circle: 'mdi:circle-outline', text: 'mdi:format-text', icon: 'mdi:star-outline', image: 'mdi:image-outline', card: 'mdi:card-text-outline', slider: 'mdi:tune-variant', buttons: 'mdi:gesture-tap-button', group: 'mdi:group', select: 'mdi:form-dropdown', keypad: 'mdi:dialpad', shape: 'mdi:vector-curve' };
  /* setting groups of the Keypad object (one group = one block in the editor) */
  const KPG = {
    kpact: ['action', 'alarmAct', 'armAct', 'service', 'data', 'target', 'length', 'maxLen', 'clearAfter', 'vibrate', 'shuffle'],
    kplay: ['gap', 'padding', 'leftKey', 'rightKey', 'labels'],
    kpdisp: ['disp', 'dispH', 'dispBg', 'dispColor', 'dispSize', 'dispRadius', 'dispGap', 'dot', 'dispSpacing', 'placeholder', 'showState', 'dispWeight', 'dispFont', 'dispShadow', 'dcss'],
    kpkeys: ['keyBg', 'keyColor', 'keyRadius', 'keyFontSize', 'keyWeight', 'keyFont', 'keyShadow', 'kcss', 'pressBg', 'pressColor', 'pressScale', 'dur'],
    kpfn: ['fnBg', 'fnColor', 'enterBg', 'enterColor', 'clearIcon', 'backIcon', 'enterIcon', 'clearText', 'backText', 'enterText', 'fnSize'],
    kpfb: ['okColor', 'badColor', 'flash', 'noShake']
  };
  /* ═════════════ keypad and card lock – shared helper functions ═════════════ */
  /* unknown slider ids resolve to an empty object, so slider.<id>.value is undefined (not a TypeError) before the slider has been touched */
  const SL_NONE = { value: undefined, num: undefined, min: undefined, max: undefined, dragging: false, id: '' };
  const SE_NONE = { value: undefined, label: undefined, id: '' }, SE_EMPTY = { value: undefined, label: undefined, id: '' };
  const seSafe = (S) => new Proxy(S, { get: (t, k) => (k in t || typeof k === 'symbol' ? t[k] : SE_NONE) });
  const slSafe = (S) => new Proxy(S, { get: (t, k) => (k in t || typeof k === 'symbol' ? t[k] : SL_NONE) });
  const SL_EMPTY = { value: undefined, num: undefined, min: undefined, max: undefined, dragging: false, id: '' };
  const KP_EMPTY = { value: '', length: 0, dots: '', fb: '', locked: false, state: '' };
  /* the topmost magic-cards card that contains the element (through shadow roots) */
  function kpRoot(el) {
    let n = el, r = null;
    for (let i = 0; n && i < 40; i++) { if (n._mcRoot && n._mcRoot !== n) { r = n._mcRoot; n = r; continue; } const rt = n.getRootNode && n.getRootNode(), hst = rt && rt.host; if (!hst) break; if (hst.localName === 'magic-cards') r = hst; n = hst; } /* _mcRoot: a freshly built card that is not yet in the page already knows its magic-cards (otherwise templates read empty values for a moment) */
    return r;
  }
  /* PIN entered in a popup (lock.popup): the keypad in the popup finds the locked card by the popup name and verifies the code */
  function kpPopupLock(el, code) {
    const rt = kpRoot(el) || (el && el.localName === 'magic-cards' ? el : null), nm = rt && rt._cfg && !(rt._cfg.lock && rt._cfg.lock.on && rt._cfg.lock.hash) && rt._cfg.popup_name, W = window.__mcLockWait, lc = nm && W && W[nm];
    if (!lc || !lc.isConnected || !lc._lk || !lc._lk.locked || !lc._lkCfg()) return undefined;
    const ok = lc._lkVerify(code);
    if (ok) setTimeout(() => { lc._lkUnlock(); try { window.MagicCardsPopup && window.MagicCardsPopup.close(); } catch (e) { /* */ } }, 350);
    return ok;
  }
  /* SHA-256 in plain JS (crypto.subtle is not available over http) */
  function sha256(str) {
    const K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
    const b = unescape(encodeURIComponent(str)), l = b.length, w = [];
    for (let i = 0; i < l; i++) w[i >> 2] |= b.charCodeAt(i) << (24 - (i % 4) * 8);
    w[l >> 2] |= 0x80 << (24 - (l % 4) * 8); w[(((l + 8) >> 6) + 1) * 16 - 1] = l * 8;
    const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19], R = (x, n) => (x >>> n) | (x << (32 - n));
    for (let j = 0; j < w.length; j += 16) {
      const a = H.slice(), x = new Array(64);
      for (let i = 0; i < 64; i++) {
        if (i < 16) x[i] = w[j + i] | 0;
        else { const s0 = R(x[i - 15], 7) ^ R(x[i - 15], 18) ^ (x[i - 15] >>> 3), s1 = R(x[i - 2], 17) ^ R(x[i - 2], 19) ^ (x[i - 2] >>> 10); x[i] = (x[i - 16] + s0 + x[i - 7] + s1) | 0; }
        const S1 = R(a[4], 6) ^ R(a[4], 11) ^ R(a[4], 25), ch = (a[4] & a[5]) ^ (~a[4] & a[6]), t1 = (a[7] + S1 + ch + K[i] + x[i]) | 0;
        const S0 = R(a[0], 2) ^ R(a[0], 13) ^ R(a[0], 22), mj = (a[0] & a[1]) ^ (a[0] & a[2]) ^ (a[1] & a[2]), t2 = (S0 + mj) | 0;
        a.pop(); a.unshift((t1 + t2) | 0); a[4] = (a[4] + t1) | 0;
      }
      for (let i = 0; i < 8; i++) H[i] = (H[i] + a[i]) | 0;
    }
    return H.map((v) => ('00000000' + (v >>> 0).toString(16)).slice(-8)).join('');
  }
  const kpHasAny = (v) => (v && typeof v === 'object' ? Object.keys(v).some((k) => kpHasAny(v[k])) : v !== undefined && v !== null && v !== '');
  const kpPinHash = (salt, pin) => { let x = salt + ':' + pin; for (let i = 0; i < 300; i++) x = sha256(x + salt); return x; };
  /* what happens after the code is confirmed: calls a service / writes to an entity; returns { bad, p } (p = Promise from hass.callService, or null) */
  function kpRun(h, c, code, ent) {
    const act = c.action || 'event', st = ent && h && h.states ? h.states[ent] : null; let p = null, bad = false;
    try {
      if (act === 'alarm') {
        let a = c.alarmAct || 'auto';
        if (a === 'auto') a = st && String(st.state) === 'disarmed' ? (c.armAct || 'arm_away') : 'disarm';
        if (!h || !ent) bad = true; else p = h.callService('alarm_control_panel', 'alarm_' + a, { entity_id: ent, code });
      } else if (act === 'service') {
        const sv = String(c.service || '').split('.');
        if (!h || sv.length !== 2 || !sv[0] || !sv[1]) bad = true;
        else { const data = JSON.parse(String(c.data || '{}').split('{{code}}').join(code)); p = h.callService(sv[0], sv[1], data); }
      } else if (act === 'entity') {
        const e = c.target || '', d = e.split('.')[0];
        if (!h || !e) bad = true; else p = h.callService(d, 'set_value', { entity_id: e, value: d === 'input_number' || d === 'number' ? Number(code) : code });
      }
    } catch (err) { bad = true; console.warn('[magic-cards] keypad:', err); }
    return { bad, p };
  }

  /* "Entity by selection" points at a Select object by its ID. When that ID no longer exists (the Select was renamed before IDs were carried over) and the card has exactly one
     Select without an entity, the reference is moved to it – otherwise the choice in the Select would never change the entity */
  function healDynSel(cfg) {
    try {
      if (!JSON.stringify(cfg.objects || []).includes('/*dyn:')) return;
      const ids = []; const collect = (l) => (l || []).forEach((o) => { if (!o) return; if (o.kind === 'select' && !o.entity) ids.push(o.id); collect(o.children); });
      collect(cfg.objects); (cfg.views || []).forEach((v) => collect(v && v.objects));
      if (ids.length !== 1) return;
      const nid = ids[0];
      const fix = (v) => {
        if (typeof v === 'string') {
          if (v.indexOf('/*dyn:') < 0) return v;
          const m = /"kind":"sel","src":"[^"]*","oid":"([^"]*)"/.exec(v); if (!m || m[1] === nid || ids.includes(m[1])) return v;
          return v.split('"oid":' + JSON.stringify(m[1])).join('"oid":' + JSON.stringify(nid)).split('{})[' + JSON.stringify(m[1]) + ']').join('{})[' + JSON.stringify(nid) + ']');
        }
        if (Array.isArray(v)) { for (let i = 0; i < v.length; i++) v[i] = fix(v[i]); return v; }
        if (v && typeof v === 'object') { Object.keys(v).forEach((k) => { v[k] = fix(v[k]); }); return v; }
        return v;
      };
      fix(cfg.objects); (cfg.views || []).forEach((vw) => { if (vw && vw.objects) fix(vw.objects); });
    } catch (e) { /* best effort */ }
  }
  function normalize(c) {
    const cfg = Object.assign({ type: 'custom:magic-cards' }, c || {});
    cfg.css = isObj(cfg.css) ? cfg.css : {};
    cfg.objects = Array.isArray(cfg.objects) ? cfg.objects : [];
    if (cfg.layouts !== undefined) {
      if (!Array.isArray(cfg.layouts)) delete cfg.layouts;
      else {
        const ls = new Set();
        cfg.layouts = cfg.layouts.filter((l) => isObj(l) && l.id && !ls.has(l.id) && ls.add(l.id));
        if (!cfg.layouts.length) delete cfg.layouts;
      }
    }
    if (cfg.state_defs !== undefined && !Array.isArray(cfg.state_defs)) delete cfg.state_defs;
    if (cfg.states !== undefined && !isObj(cfg.states)) delete cfg.states;
    const sseen = new Set();
    (cfg.state_defs || []).forEach((d) => {
      if (!isObj(d)) return;
      if (!d.id || sseen.has(d.id)) { let n = 1; while (sseen.has('st_' + n)) n++; d.id = 'st_' + n; }
      sseen.add(d.id);
      if (!d.name) d.name = d.id;
      if (!isObj(d.cond)) d.cond = { kind: 'state', op: '==', value: '' };
    });
    if (cfg.grid !== undefined) {
      if (!isObj(cfg.grid)) delete cfg.grid;
      else {
        const g = cfg.grid;
        if (typeof g.areas === 'string') g.areas = g.areas.split('\n');
        g.areas = Array.isArray(g.areas) ? g.areas.map(String) : [];
      }
    }
    const seen = new Set();
    const fix = (list) => list.forEach((o) => {
      if (!KIND_LABEL[o.kind]) o.kind = 'box';
      if (!isObj(o.css)) o.css = {};
      if (o.states !== undefined && !isObj(o.states)) delete o.states;
      if (!o.id || seen.has(o.id)) { let n = 1; while (seen.has(o.kind + '_' + n)) n++; o.id = o.kind + '_' + n; }
      seen.add(o.id);
      if (!o.name) o.name = KIND_LABEL[o.kind];
      if (o.children !== undefined && !Array.isArray(o.children)) delete o.children;
      if (Array.isArray(o.children)) fix(o.children);
    });
    fix(cfg.objects);
    /* views: the first one is always "main" (the main card) */
    if (cfg.views !== undefined) {
      if (!Array.isArray(cfg.views)) delete cfg.views;
      else {
        const vs = new Set();
        cfg.views = cfg.views.filter((v) => isObj(v) && v.id && !vs.has(v.id) && vs.add(v.id));
        if (!cfg.views.some((v) => v.id === 'main')) cfg.views.unshift({ id: 'main', name: 'Main' });
        else { const m = cfg.views.find((v) => v.id === 'main'); cfg.views = [m, ...cfg.views.filter((v) => v !== m)]; }
        cfg.views.forEach((v) => { if (!v.name) v.name = v.id; });
        if (cfg.views.length < 2) delete cfg.views;
      }
    }
    healDynSel(cfg);
    return cfg;
  }

  /* ═════════════ views (multiple screens in one card) ═════════════
   * cfg.views = [{ id: 'main', name }, { id, name, size?, width?, height?, grid?, css?, bg_image? }]
   * an object belongs to the view o.view (missing = main), o.view = '*' = on all views.
   * A view has the size of the main card by default; size: true = its own width/height. Each view has its own grid and background. */
  /* preview on devices: approximate column width (space for the card) on the dashboard */
  const DEVICES = [['', 'Custom width', 0], ['phone-s', 'Phone small (~ 360 px)', 344], ['phone', 'Phone (~ 412 px)', 396], ['tab-col', 'Tablet – column', 370], ['tab', 'Tablet – full width', 740], ['desk', 'Desktop – column', 480], ['desk-w', 'Desktop – wide column', 600]];
  const VIEW_BG = ['background', 'background-color', 'background-image', 'background-size', 'background-position', 'background-repeat'];
  const hasViews = (cfg) => !!(cfg && Array.isArray(cfg.views) && cfg.views.length > 1);
  const viewOf = (o) => (o && o.view) || 'main';
  const inView = (o, vid) => !!o && (o.view === '*' || viewOf(o) === vid);
  function projectView(full, vid) {
    const c = clone(full);
    if (!hasViews(full)) { c.__view = 'main'; return c; }
    const V = full.views.find((v) => v.id === vid) || full.views[0];
    vid = V.id;
    c.objects = (c.objects || []).filter((o) => inView(o, vid));
    if (vid !== 'main') {
      if (V.size) { ['width', 'height'].forEach((k) => { if (V[k] !== undefined && V[k] !== '') c[k] = V[k]; else delete c[k]; }); }
      if (isObj(V.grid)) c.grid = clone(V.grid); else delete c.grid;
      c.css = Object.assign({}, c.css || {}, isObj(V.css) ? V.css : {});
      VIEW_BG.forEach((k) => { if (c.css[k] === '') delete c.css[k]; });
      if ('bg_image' in V) { if (V.bg_image) c.bg_image = clone(V.bg_image); else delete c.bg_image; }
    }
    c.__view = vid;
    return c;
  }
  /* lock layer: only objects with the given role (screen / pin), a transparent card of the same size */
  function projectLock(full, role) {
    const c = clone(full); delete c.views; delete c.__view;
    c.objects = (c.objects || []).filter((o) => o && o.lockrole === role);
    c.css = Object.assign({}, c.css || {}, { background: 'transparent', 'background-color': 'transparent', 'background-image': 'none', border: 'none', 'border-width': '0', 'box-shadow': 'none', 'backdrop-filter': 'none' });
    delete c.bg_image; ACTION_KEYS.forEach((k) => { delete c[k]; });
    c.__lockLayer = true; return c;
  }
  /* ═════════════ themes (light / dark) ═════════════
   * cfg.theme_base = 'light' | 'dark' – the theme that is complete in the configuration; cfg.themes = { <other theme>: difference from the base }.
   * Difference: { $set: value } replaces the value, { $del: 1 } deletes the key, { $arr: { m, n, d, o } } is the difference of an array of objects with id
   * (m = modified by id, n = new, d = deleted ids, o = id order); otherwise it is a key → difference map. */
  const TH_KEYS = ['theme_base', 'themes'];
  const thStrip = (c) => { const o = Object.assign({}, c); TH_KEYS.forEach((k) => { delete o[k]; }); return o; };
  /* deep equality without building strings (JSON.stringify of both sides at every level of thDiff cost ~45 ms per edit on a 100 kB card with three extra themes); undefined values count as missing keys, like in JSON */
  const thSame = (a, b) => {
    if (a === b) return true;
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
    const aa = Array.isArray(a); if (aa !== Array.isArray(b)) return false;
    if (aa) { if (a.length !== b.length) return false; for (let i = 0; i < a.length; i++) if (!thSame(a[i], b[i])) return false; return true; }
    let n = 0; for (const k in a) { if (a[k] === undefined) continue; n++; if (!thSame(a[k], b[k])) return false; }
    for (const k in b) if (b[k] !== undefined) n--;
    return n === 0;
  };
  const thIdKeyed = (a) => Array.isArray(a) && a.length > 0 && a.every((x) => isObj(x) && typeof x.id === 'string' && x.id !== '') && new Set(a.map((x) => x.id)).size === a.length;
  function thDiff(a, b) {
    if (isObj(a) && isObj(b)) { /* no whole-tree comparison first: every child decides for itself (equal children give undefined) */
      const d = {};
      Object.keys(a).forEach((k) => { if (!(k in b)) d[k] = { $del: 1 }; });
      Object.keys(b).forEach((k) => { if (!(k in a)) d[k] = { $set: clone(b[k]) }; else { const x = thDiff(a[k], b[k]); if (x !== undefined) d[k] = x; } });
      return Object.keys(d).length ? d : undefined;
    }
    if (thSame(a, b)) return undefined;
    if (thIdKeyed(a) && (thIdKeyed(b) || (Array.isArray(b) && !b.length))) {
      const ma = new Map(a.map((x) => [x.id, x])), mb = new Map(b.map((x) => [x.id, x]));
      const A = { m: {}, n: [], d: [] };
      mb.forEach((v, id) => { if (!ma.has(id)) A.n.push(clone(v)); else { const x = thDiff(ma.get(id), v); if (x !== undefined) A.m[id] = x; } });
      ma.forEach((v, id) => { if (!mb.has(id)) A.d.push(id); });
      const nat = a.filter((x) => mb.has(x.id)).map((x) => x.id).concat(A.n.map((x) => x.id)), fin = b.map((x) => x.id);
      if (!thSame(nat, fin)) A.o = fin;
      return { $arr: A };
    }
    return { $set: clone(b) };
  }
  function thApply(a, d) {
    if (d === undefined || d === null || !isObj(d)) return a;
    if ('$set' in d) return clone(d.$set);
    if (d.$arr) {
      const A = d.$arr;
      let list = (Array.isArray(a) ? a : []).filter((x) => !(A.d || []).includes(x.id)).map((x) => (A.m && A.m[x.id] ? thApply(x, A.m[x.id]) : clone(x)));
      list = list.concat((A.n || []).map((x) => clone(x)));
      if (Array.isArray(A.o)) { const pos = new Map(A.o.map((id, i) => [id, i])); list = list.map((x, i) => [x, i]).sort((p, q) => (pos.has(p[0].id) ? pos.get(p[0].id) : 1e6 + p[1]) - (pos.has(q[0].id) ? pos.get(q[0].id) : 1e6 + q[1])).map((p) => p[0]); }
      return list;
    }
    const o = isObj(a) ? clone(a) : {};
    Object.keys(d).forEach((k) => { if (badKey(k)) return; if (d[k] && d[k].$del) delete o[k]; else o[k] = thApply(o[k], d[k]); });
    return o;
  }
  /* the complete configuration for the given theme ('light' | 'dark'); without themes the configuration is returned as it is */
  function thEff(full, t) {
    const m = thStrip(full), b = full && full.theme_base, d = full && full.themes && full.themes[t];
    return !b || t === b || !isObj(d) ? m : thApply(m, d);
  }
  /* the theme chosen on THIS device by the "Switch theme" action ('' = automatic: light / dark by Home Assistant) */
  const devTheme = () => { try { return localStorage.getItem('mcd-theme') || ''; } catch (e) { return ''; } };
  const setDevTheme = (n) => { try { if (!n || n === 'auto') localStorage.removeItem('mcd-theme'); else localStorage.setItem('mcd-theme', n); } catch (e) { /* */ } window.dispatchEvent(new CustomEvent('mc-theme-set')); };

  /* ───── responsive layouts ─────
   * cfg.layouts = [{ id, max_width, height?, grid?, objects?: { <object id>: { <geometry css keys>, abs? } } }]
   * The card uses the layout with the smallest max_width that is >= the card width (no layout = the base). A layout changes only the geometry:
   * the whole grid (columns / rows / areas / gap / grid mode) and per object the position / size keys (left, top, right, bottom, width, height…) and abs. */
  const laySet = (o, p, val) => {
    const a = p.split('.'); if (a.some(badKey)) return;
    const last = a.pop(); let v = o;
    for (const k of a) { if (!isObj(v[k])) { if (val === '' || val === undefined || val === null) return; v[k] = {}; } v = v[k]; }
    if (val === '' || val === undefined || val === null) delete v[last]; else v[last] = val;
  };
  const hasLay = (c) => !!(c && Array.isArray(c.layouts) && c.layouts.length);
  const layMax = (l) => { const n = parseFloat(l && l.max_width); return n > 0 ? n : 0; };
  /* index (in c.layouts) of the layout for the card width w, or -1 */
  function layPick(c, w) {
    const L = c && Array.isArray(c.layouts) ? c.layouts : []; let best = -1, bm = Infinity;
    if (!(w > 0)) return -1;
    L.forEach((l, i) => { const m = layMax(l); if (m && w <= m + 0.5 && m < bm) { bm = m; best = i; } });
    return best;
  }
  /* the configuration with the layout applied (a copy; c itself stays untouched) */
  const LAY_SHARED = ['id', 'kind', 'name', 'tab', 'entity', 'tap_action', 'hold_action', 'double_tap_action', 'lockrole', 'view', 'locked', 'hidden', 'popup', 'children'];
  const layStrip = (o) => { const r = {}; Object.keys(o).forEach((k) => { if (!LAY_SHARED.includes(k)) r[k] = o[k]; }); return r; };
  function layApply(c, L) {
    if (!c || !isObj(L)) return c;
    const o = Object.assign({}, c);
    if (isObj(L.grid)) o.grid = clone(L.grid);
    if (L.height !== undefined) { if (L.height === '' || L.height === null) delete o.height; else o.height = L.height; }
    if (isObj(L.css)) o.css = thApply(c.css || {}, L.css);
    const D = isObj(L.o) ? L.o : {}, G = isObj(L.objects) ? L.objects : {};
    if (Object.keys(D).length || Object.keys(G).length) {
      o.objects = clone(c.objects || []);
      walk(o.objects, (ob) => {
        const d = D[ob.id];
        if (isObj(d)) {
          const ch = ob.children, r = thApply(layStrip(ob), d);
          Object.keys(ob).forEach((k) => { if (!LAY_SHARED.includes(k)) delete ob[k]; });
          Object.keys(r).forEach((k) => { if (!LAY_SHARED.includes(k)) ob[k] = r[k]; });
          if (ch) ob.children = ch;
        }
        const g = G[ob.id]; if (!isObj(g)) return; /* the older format: only the position / size keys (flat) */
        ob.css = Object.assign({}, ob.css);
        Object.keys(g).forEach((k) => {
          if (k === 'abs') { if (g.abs) ob.abs = true; else delete ob.abs; }
          else if (k.indexOf('.') > 0 || k === 'icon_size') { const top = k.split('.')[0]; if (isObj(ob[top])) ob[top] = Object.assign({}, ob[top]); laySet(ob, k, g[k]); }
          else if (g[k] === '' || g[k] === null || g[k] === undefined) delete ob.css[k];
          else ob.css[k] = g[k];
        });
      });
    }
    return o;
  }
  /* the editor works on the configuration with the layout applied; this splits what it edited: everything that differs from the base (except the shared
   * entities, actions, names and the structure) goes back into the layout as a difference, the base stays as it was. eff = the base the layout is applied to,
   * m = the edited result; returns { base, layout } */
  function laySplit(eff, m, L, withGrid) {
    const base = clone(m), layout = Object.assign({}, L), same = (a, b) => JSON.stringify(a === undefined ? null : a) === JSON.stringify(b === undefined ? null : b);
    delete layout.objects;
    if (!same(m.height, eff.height)) layout.height = m.height === undefined || m.height === null ? '' : m.height; else delete layout.height;
    if (eff.height === undefined) delete base.height; else base.height = eff.height;
    if (withGrid) {
      if (!same(m.grid, eff.grid)) { if (isObj(m.grid)) layout.grid = clone(m.grid); else layout.grid = { off: true, areas: ['.'] }; } else delete layout.grid;
      if (isObj(eff.grid)) base.grid = clone(eff.grid); else delete base.grid;
    }
    if (!hasViews(eff)) {
      const dc = thDiff(eff.css || {}, m.css || {});
      if (dc !== undefined) layout.css = dc; else delete layout.css;
      base.css = clone(eff.css || {});
    }
    const em = new Map(); walk(eff.objects || [], (o) => { em.set(o.id, o); });
    const lo = {};
    walk(base.objects || [], (o) => {
      const b = em.get(o.id); if (!b) return;
      const sb = layStrip(b), d = thDiff(sb, layStrip(o));
      if (d !== undefined) lo[o.id] = d;
      Object.keys(o).forEach((k) => { if (!LAY_SHARED.includes(k)) delete o[k]; });
      Object.keys(sb).forEach((k) => { o[k] = clone(sb[k]); });
    });
    if (Object.keys(lo).length) layout.o = lo; else delete layout.o;
    return { base, layout };
  }

  /* "freezing" the other theme when the base is edited: the look of existing objects and of the card in the other theme stays, the structure is shared
   * (new / deleted / reordered objects and views) and the content keys (entity, actions, name…) */
  const TH_SHARED_OBJ = ['id', 'kind', 'name', 'tab', 'entity', 'tap_action', 'hold_action', 'double_tap_action', 'lockrole', 'view', 'locked', 'hidden', 'abs', 'popup'];
  const TH_KEEP_CARD = ['css', 'objects', 'views', 'theme_base', 'themes', 'bg_image', 'states'];
  function thFreeze(oldM, newM, oldO) {
    const syncList = (nl, ol, oldl) => {
      nl = Array.isArray(nl) ? nl : []; ol = Array.isArray(ol) ? ol : []; oldl = Array.isArray(oldl) ? oldl : [];
      const nm = new Map(nl.map((x) => [x.id, x])), oldIds = new Set(oldl.map((x) => x.id)), oi = new Map(ol.map((x) => [x.id, x]));
      const res = [], key = []; let last = -1;
      ol.forEach((x) => {
        const n = nm.get(x.id);
        if (!n) {
          /* an object that exists only in this theme (it was added there, it was never in the base) stays – before 2026.12.379 every edit of the base theme deleted it; an object that WAS in the base and is gone now (deleted there) is removed as before */
          if (!oldIds.has(x.id)) { res.push(clone(x)); key.push(last + 0.5); }
          return;
        }
        const c = clone(x); TH_SHARED_OBJ.forEach((k) => { if (k in n) c[k] = clone(n[k]); else delete c[k]; });
        const oo = oldl.find((y) => y.id === x.id);
        if (n.children || c.children) { const ch = syncList(n.children, c.children, oo && oo.children); if (ch.length) c.children = ch; else delete c.children; }
        res.push(c); last = nl.indexOf(n); key.push(last);
      });
      const pos = new Map(nl.map((x, i) => [x.id, i]));
      nl.forEach((n) => { if (!oi.has(n.id) && !oldIds.has(n.id)) { res.push(clone(n)); key.push(pos.get(n.id)); } });
      return res.map((x, i) => [x, i]).sort((p, q) => (key[p[1]] - key[q[1]]) || (p[1] - q[1])).map((p) => p[0]);
    };
    const out = clone(oldO);
    Object.keys(newM).forEach((k) => { if (!TH_KEEP_CARD.includes(k)) out[k] = clone(newM[k]); });
    Object.keys(out).forEach((k) => { if (!TH_KEEP_CARD.includes(k) && !(k in newM)) delete out[k]; });
    out.objects = syncList(newM.objects, out.objects, oldM.objects);
    /* the card background image and the looks of the card states belong to the theme (not shared): the other theme keeps its own, a new state comes from the edited one */
    if (isObj(newM.states)) { const os = isObj(oldO.states) ? oldO.states : {}, ns = {}; Object.keys(newM.states).forEach((id) => { ns[id] = clone(id in os ? os[id] : newM.states[id]); }); out.states = ns; } else delete out.states;
    if (newM.views) out.views = syncList(newM.views, out.views, oldM.views); else delete out.views;
    return out;
  }
  /* changes of a single view (proj) are written back to the whole configuration (full) */
  function mergeView(full, proj, vid) {
    const out = clone(proj); delete out.__view;
    if (!hasViews(out)) { if (out.views) delete out.views; out.objects.forEach((o) => { delete o.view; }); return out; }
    vid = out.views.some((v) => v.id === vid) ? vid : 'main';
    const V = out.views.find((v) => v.id === vid);
    const fobj = (full && full.objects) || [];
    const others = fobj.filter((o) => !inView(o, vid)).map(clone);
    out.objects = [...others, ...out.objects.map((o) => { if (vid !== 'main' && !o.view) o.view = vid; return o; })];
    if (vid !== 'main') {
      const fc = (full && full.css) || {};
      if (V.size) {
        ['width', 'height'].forEach((k) => { if (proj[k] !== undefined && proj[k] !== '') V[k] = proj[k]; else delete V[k]; if (full && full[k] !== undefined) out[k] = full[k]; else delete out[k]; });
      }
      if (isObj(proj.grid)) V.grid = clone(proj.grid); else delete V.grid;
      if (full && isObj(full.grid)) out.grid = clone(full.grid); else delete out.grid;
      const vc = {}, pc = proj.css || {};
      VIEW_BG.forEach((k) => {
        const pv = pc[k], fv = fc[k];
        if (pv !== undefined && pv !== fv) vc[k] = pv;
        else if (pv === undefined && fv !== undefined && /^background(-color|-image)?$/.test(k)) vc[k] = '';
        if (fv === undefined) delete out.css[k]; else out.css[k] = fv;
      });
      if (Object.keys(vc).length) V.css = vc; else delete V.css;
      const pj = JSON.stringify(proj.bg_image || null), fj = JSON.stringify((full && full.bg_image) || null);
      if (pj !== fj) V.bg_image = proj.bg_image ? clone(proj.bg_image) : null; else delete V.bg_image;
      if (full && full.bg_image) out.bg_image = clone(full.bg_image); else delete out.bg_image;
    }
    return out;
  }

  function newBtn(n, icon, text) {
    return { id: 'b' + n, icon: icon || 'mdi:lightbulb', text: text || 'Button ' + n, icon_color: 'rgba(255, 255, 255, 0.9)',
      css: { background: 'rgba(120, 120, 120, 0.5)', color: 'rgba(255, 255, 255, 0.9)', 'border-radius': '12px' } };
  }
  function newObj(cfg, kind, preset) {
    const ids = new Set(cfg.__xids || []); let count = 0;
    walk(cfg.objects, (o) => { ids.add(o.id); count++; });
    let n = 1; while (ids.has(kind + '_' + n)) n++;
    const off = 16 + (count % 6) * 14;
    const o = { id: kind + '_' + n, name: KIND_LABEL[kind] + ' ' + n, kind,
      css: { left: off + 'px', top: off + 'px', width: '100px', height: '60px' } };
    if (kind === 'box') Object.assign(o.css, { background: 'rgba(255, 255, 255, 1)' });
    if (kind === 'circle') Object.assign(o.css, { width: '70px', height: '70px', background: 'rgba(66, 165, 245, 1)', 'border-radius': '50%' });
    if (kind === 'text') {
      o.text = 'Text';
      Object.assign(o.css, { width: '120px', height: '30px', color: 'rgba(255, 255, 255, 1)', 'font-size': '18px', 'font-weight': '600',
        display: 'flex', 'align-items': 'center', 'justify-content': 'flex-start' });
    }
    if (kind === 'icon') {
      o.icon = 'mdi:lightbulb';
      Object.assign(o.css, { width: '40px', height: '40px', color: 'rgba(255, 193, 7, 1)', display: 'flex', 'align-items': 'center', 'justify-content': 'center' });
    }
    if (kind === 'card') { o.card = { type: 'markdown', content: 'Embedded card' }; Object.assign(o.css, { width: '160px', height: '80px', overflow: 'hidden' }); }
    if (kind === 'buttons') {
      o.buttons = { vertical: false, gap: '6px', fill: true, items: [newBtn(1, 'mdi:lightbulb', 'Light'), newBtn(2, 'mdi:fan', 'Fan')] };
      Object.assign(o.css, { width: '260px', height: '48px' });
    }
    if (kind === 'slider') {
      o.slider = { track: 'rgba(255, 255, 255, 0.25)', progress: 'rgba(255, 255, 255, 0.8)', radius: '20px' };
      Object.assign(o.css, { width: '260px', height: '40px' });
      if (preset === 'countdown') { o.name = 'Countdown ' + n; o.slider.cd = {}; o.slider.thumbW = '0px'; o.slider.texts = [{ text: '{time}', size: '16px', weight: '600', color: '#ffffff' }]; }
    }
    if (kind === 'select') { /* on the face a plain white rectangle; clicking it expands the list of options */
      o.select = {};
      Object.assign(o.css, { width: '220px', height: '40px', background: 'rgba(255, 255, 255, 1)', 'border-radius': '8px', color: 'rgba(28, 28, 28, 1)', 'font-size': '16px' });
    }
    if (kind === 'gauge') { /* indicator with colored bands and a needle – display only */
      o.gauge = { bands: [{ to: '20', color: 'rgba(33, 150, 243, 1)' }, { from: '20', to: '24', color: 'rgba(76, 175, 80, 1)' }, { from: '24', color: 'rgba(244, 67, 54, 1)' }], min: '10', max: '30' };
      Object.assign(o.css, { width: '220px', height: '160px', color: 'rgba(255, 255, 255, 1)' });
    }
    if (kind === 'pager') { /* dots / tabs for switching the card views – on all views by default */
      o.pager = { style: 'dots' }; o.view = '*';
      Object.assign(o.css, { width: '120px', height: '24px' });
    }
    if (kind === 'switch') { /* sliding on / off switch – controls the entity, without an entity it only toggles the look */
      o.switch = { thumbShadow: '0px 1px 4px 0px rgba(0, 0, 0, 0.4)' };
      Object.assign(o.css, { width: '64px', height: '34px' });
    }
    if (kind === 'resolution') Object.assign(o.css, { width: '280px', height: '135px' }); /* a framed readout of the screen resolution – nothing to edit */
    if (kind === 'keypad') { /* numeric keypad with a display – passes the code to a service (e.g. Alarmo), an entity or an event */
      o.keypad = { placeholder: 'Enter PIN' };
      Object.assign(o.css, { width: '240px', height: '340px' });
    }
    if (kind === 'ticker') { /* a line of texts with icons: Crawl (endless loop), Roll (one by one) or Activity (log of changes) */
      o.ticker = { mode: 'crawl', items: [newTick(1, 'mdi:information-outline', 'First message'), newTick(2, 'mdi:weather-partly-cloudy', 'Second message')] };
      Object.assign(o.css, { width: '360px', height: '36px', background: 'rgba(0, 0, 0, 0.55)', 'border-radius': '18px' });
    }
    if (kind === 'camera') { /* camera image (camera.*), image.* or a URL with refresh */
      o.camera = {};
      Object.assign(o.css, { width: '320px', height: '180px', background: 'rgba(0, 0, 0, 1)', 'border-radius': '12px' });
    }
    if (kind === 'vacuum') { /* the robot, its path and the walls from the map data of a robot vacuum, over any picture – display only */
      o.vac = {};
      Object.assign(o.css, { width: '360px', height: '300px', background: 'rgba(30, 30, 46, 1)', 'border-radius': '12px' });
    }
    if (kind === 'graph') { /* history graph of a numeric entity – display only, cannot be clicked */
      o.graph = {};
      Object.assign(o.css, { width: '300px', height: '150px', background: 'rgba(0, 0, 0, 1)', 'border-radius': '12px' });
    }
    if (kind === 'lyrics') { /* song lyrics from LRCLIB based on a media_player entity */
      o.lyrics = {};
      Object.assign(o.css, { width: '280px', height: '160px', background: 'rgba(0, 0, 0, 0.35)', 'border-radius': '12px', color: 'rgba(255, 255, 255, 1)', 'font-size': '16px', 'font-weight': '600', 'text-align': 'center' });
    }
    if (kind === 'media') { /* list of playlists / albums / tracks from Music Assistant and browse_media of a media_player; play / add to queue */
      o.media = {};
      Object.assign(o.css, { width: '320px', height: '300px', background: 'rgba(0, 0, 0, 0.35)', 'border-radius': '12px', color: 'rgba(255, 255, 255, 1)', 'font-size': '14px' });
    }
    if (kind === 'group') { o.group = { dir: 'free', gap: '8px', align: 'center' }; delete o.css.width; delete o.css.height; /* without dimensions = adapts to the content */
      if (preset === 'tabs') { o.name = 'Tabs ' + n; o.group = { dir: 'tabs', gap: '8px' }; Object.assign(o.css, { width: '320px', height: '200px' }); } }
    if (kind === 'image') { o.src = ''; o.fit = 'cover'; Object.assign(o.css, { width: '100px', height: '100px' }); }
    if (kind === 'shape') Object.assign(o.css, { width: '120px', height: '120px', color: 'rgba(66, 165, 245, 1)' }); /* a free shape drawn in the SVG editor (o.shp = { d, vw, vh }); the look is the color, gradient, stroke and shadow */
    return o;
  }

  function stubConfig(hass) {
    const cfg = {
      type: 'custom:magic-cards', width: '100%', height: '100%',
      css: { background: 'rgba(30, 30, 46, 1)', 'border-radius': '20px' },
      objects: [
        { id: 'box_1', name: 'Panel', kind: 'box', css: { left: '10px', top: '10px', right: '10px', bottom: '10px',
          background: 'linear-gradient(135deg, rgba(255, 193, 7, 1), rgba(255, 152, 0, 1), rgba(255, 112, 67, 1))', 'border-radius': '16px', 'box-shadow': '0px 6px 16px 0px rgba(0,0,0,0.35)' } },
        { id: 'icon_2', name: 'Icon', kind: 'icon', icon: 'mdi:lightbulb', css: { left: '28px', top: '30px', width: '56px', height: '56px',
          color: 'rgba(30, 30, 46, 1)', display: 'flex', 'align-items': 'center', 'justify-content': 'center' } },
        { id: 'text_3', name: 'Name', kind: 'text', text: 'Living room', css: { left: '100px', top: '34px', width: '170px', height: '30px',
          color: 'rgba(30, 30, 46, 1)', 'font-size': '22px', 'font-weight': '700', display: 'flex', 'align-items': 'center', 'justify-content': 'flex-start' } },
      ],
    };
    return cfg;
  }

  /* ═════════════ button-card configuration generator ═════════════ */
  /* bare numbers in dimension properties are taken as px (40 → 40px, 40% stays) */
  const LEN_PROP = /^(left|right|top|bottom|inset|width|height|min-width|min-height|max-width|max-height|margin|margin-(top|right|bottom|left)|padding|padding-(top|right|bottom|left)|border-width|border-(top|right|bottom|left)-width|border-radius|border-(top|bottom)-(left|right)-radius|outline-width|font-size|letter-spacing|word-spacing|text-indent|gap|row-gap|column-gap|grid-gap)$/;
  /* Values from the configuration that are written into HTML. A configuration may come from somebody else (an imported template), so they must never be able to leave the attribute / style they are written into. */
  const attrEsc = (v) => String(v == null ? '' : v).replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const cssVal = (v) => { const s = String(v == null ? '' : v), r = s.replace(/["'<>;{}\\]/g, '').trim(); return /^\[\[\[/.test(r) && !/^\s*\[\[\[/.test(s) ? '' : r; }; /* removing characters must never turn a text into a template */
  const urlEsc = (v) => String(v == null ? '' : v).replace(/["'<>]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase());
  /* own SVG markup of an SVG object: parsed in an inert <template> (nothing runs or loads there), only SVG elements are kept and everything that can run code is removed */
  const cleanSvg = (mk, edit) => {
    const t = document.createElement('template'); t.innerHTML = String(mk == null ? '' : mk);
    const svg = t.content.querySelector('svg'); if (!svg) return '';
    [svg, ...svg.querySelectorAll('*')].forEach((el) => {
      if (el !== svg && (el.namespaceURI !== 'http://www.w3.org/2000/svg' || /^(script|foreignobject|handler|listener)$/i.test(el.localName)
        || (/^(set|animate)/i.test(el.localName) && /href|^\s*on/i.test(el.getAttribute('attributeName') || '')))) { el.remove(); return; }
      [...el.attributes].forEach((a) => { if (/^on/i.test(a.name) || /^(javascript|vbscript|data:text)/i.test(a.value.replace(/[\u0000-\u0020]/g, ''))) el.removeAttribute(a.name); });
    });
    if (edit) edit(svg); /* further changes are made on the elements: the finished text is never edited again */
    return svg.outerHTML;
  };
  const bareLen = (v) => String(v).trim().split(/\s+/).map((t) => (/^-?(\d+\.?\d*|\.\d+)$/.test(t) && parseFloat(t) !== 0 ? t + 'px' : t)).join(' ');
  const cssList = (css) => Object.keys(css || {}).filter((k) => css[k] !== '' && css[k] != null).map((k) => ({ [k]: LEN_PROP.test(k) ? bareLen(css[k]) : String(css[k]) }));
  const ACTION_KEYS = ['tap_action', 'hold_action', 'double_tap_action'];
  const hasAction = (o) => ACTION_KEYS.some((k) => o[k] && o[k].action && o[k].action !== 'none');
  const gridOn = (cfg) => !!(cfg && isObj(cfg.grid) && Array.isArray(cfg.grid.areas) && !cfg.grid.off && cfg.grid.areas.some((r) => String(r).trim()));
  /* an embedded display-only card (graphs) lets clicks through to the card below it by default */
  const cardPass = (o) => o.passClick !== undefined ? !!o.passClick : /^custom:(mini-graph-card|apexcharts-card|mini-graph|history-graph|statistics-graph|sparkline)/.test(String((o.card && o.card.type) || ''));
  /* actions set in an object state (Tap / Double-tap / Hold in the "States" section) */
  const stHasAct = (o) => Array.isArray(o.ostates) && o.ostates.some((x) => x && String(x.state || '').trim() !== '' && ACTION_KEYS.some((k) => x[k] && x[k].action));
  const inheritsAct = (o) => !ACTION_KEYS.some((k) => o[k] && o[k].action) && o.ripple !== 'on' && !stHasAct(o);
  const needsCard = (o) => o.kind === 'group' || o.kind !== 'card' && o.kind !== 'slider' && o.kind !== 'buttons' && o.kind !== 'select' && o.kind !== 'lyrics' && o.kind !== 'media' && o.kind !== 'graph' && o.kind !== 'gauge' && o.kind !== 'camera' && o.kind !== 'vacuum' && o.kind !== 'ticker' && o.kind !== 'pager' && o.kind !== 'switch' && o.kind !== 'keypad' && o.kind !== 'resolution' && !!((o.children && o.children.length) || o.entity || hasAction(o) || stHasAct(o) || o.ripple === 'on');

  /* ═════════════ select (custom:mcd2-select) ═════════════ */
  const SEL_LEN = ['size', 'radius', 'itemH', 'itemPad', 'maxH', 'width'], SEL_STR = ['bg', 'color', 'family', 'weight', 'border', 'shadow', 'hover', 'selBg', 'selColor', 'align'];
  /* values of Select objects without an entity ("Select on this card") – remembered in the browser and can determine the entity of other objects */
  const SEL_STORE = (() => {
    if (window.__mcdSel) return window.__mcdSel;
    const m = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('mcdsel:')) m[k.slice(7)] = localStorage.getItem(k); } } catch (e) { /* no storage */ }
    window.__mcdSel = m; return m;
  })();
  const selSet = (sid, v) => { SEL_STORE[sid] = v; try { localStorage.setItem('mcdsel:' + sid, v); } catch (e) { /* */ } window.dispatchEvent(new CustomEvent('mcd-sel-change', { detail: { sid, value: v } })); };

  /* ═════════════ tabs: a group with the layout "Tabs" – the objects inside are pages, one is visible at a time ═════════════ */
  const TAB_STORE = window.__mcdTab = window.__mcdTab || {}; /* group id → { id: page id, t: time of the last change } */
  const TAB_REG = window.__mcdTabs = window.__mcdTabs || new Set(); /* the connected cards that have tabs */
  const TAB_UNLOCK = window.__mcdTabUnlock = window.__mcdTabUnlock || {}; /* unlocked tab locks (until reload): 'group id/tab id' → { relock, secs, t } */
  const TAB_FAIL = window.__mcdTabFail = window.__mcdTabFail || {}; /* wrong PIN counters of the tab locks */
  const tabLoad = (oid) => { let v = TAB_STORE[oid]; if (!v) { let id = ''; try { id = localStorage.getItem('mcdtab:' + oid) || ''; } catch (e) { /* */ } v = TAB_STORE[oid] = { id, t: 0 }; } return v; };
  /* the visible page: the entity (when set and it matches a tab) → the last choice (remembered in this browser) → the default → the first */
  const tabCur = (T, hass) => {
    const ids = T.ids || []; if (!ids.length) return '';
    const st = tabLoad(T.oid);
    if (T.entity && hass && hass.states && hass.states[T.entity] && Date.now() - st.t > 2500) {
      const sv = String(hass.states[T.entity].state).toLowerCase();
      const i = ids.findIndex((x, k) => String((T.values || [])[k] || (T.names || [])[k] || '').toLowerCase() === sv);
      if (i >= 0) return ids[i];
    }
    return ids.includes(st.id) ? st.id : (T.def && ids.includes(T.def) ? T.def : ids[0]);
  };
  /* the active tab of every Tabs object for templates: window.__mcdTabCur[<group id>] = { id, name, value } (and ['__last'] = the one changed last) */
  const tabPub = (T, id) => {
    const k = (T.ids || []).indexOf(id); if (k < 0) return;
    const m = window.__mcdTabCur = window.__mcdTabCur || {}, v = { id, name: String((T.names || [])[k] || ''), value: String((T.values || [])[k] || '') }, o = m[T.oid];
    m[T.oid] = v; m.__last = v;
    if (!o || o.id !== id) window.dispatchEvent(new CustomEvent('mcd-tab-pub', { detail: { oid: T.oid } }));
  };
  const tabSet = (T, id, hass, persist) => {
    const st = tabLoad(T.oid); st.id = id; st.t = persist === false ? Date.now() + 36e5 : Date.now(); st.quiet = persist === false; /* the editor reveal switches without animation (frames are measured right away) */
    if (persist !== false && !T.entity) { try { localStorage.setItem('mcdtab:' + T.oid, id); } catch (e) { /* */ } }
    if (persist !== false && T.entity && hass) {
      const k = (T.ids || []).indexOf(id), opt = (T.values || [])[k] || (T.names || [])[k], dom = String(T.entity).split('.')[0];
      if (opt) { try { hass.callService(dom === 'select' ? 'select' : 'input_select', 'select_option', { option: opt }, { entity_id: T.entity }); } catch (e) { /* */ } }
    }
    tabPub(T, id);
    window.dispatchEvent(new CustomEvent('mcd-tab-change', { detail: { oid: T.oid, id } }));
  };
  /* the "Switch tab" action: the Tabs object from the target field, otherwise the nearest one above the element, otherwise the first on the card */
  const tabAct = (el, a) => {
    let host = null;
    if (a.target) { for (const c of TAB_REG) if (c.isConnected && c._c && c._c.mc_tabs && c._c.mc_tabs.oid === a.target) { host = c; break; } }
    else {
      let n = el, g = 0;
      while (n && !host && g++ < 40) { if (n._c && n._c.mc_tabs) host = n; else { const r = n.getRootNode && n.getRootNode(); n = r && r.host; } }
      if (!host) for (const c of TAB_REG) if (c.isConnected) { host = c; break; }
    }
    if (host) host._tabGo(a.tab || 'next', a.wrap !== false);
  };
  /* The "Show Camera live in…" action: the tapped camera is shown live in a Camera object marked as a live target (usually in a hidden tab).
     The tabs around the target are switched to show it; a click anywhere (or Escape) stops the live view and returns to the original tabs. */
  const LIVE = window.__mcdLive = window.__mcdLive || { cur: null };
  const deepFindEl = (root, pred) => {
    if (!root) return null;
    for (const n of root.querySelectorAll('*')) { if (pred(n)) return n; if (n.shadowRoot) { const r = deepFindEl(n.shadowRoot, pred); if (r) return r; } }
    return null;
  };
  /* the duration of the transition between two tabs (the same rules as in _tabAnim) */
  const tabMs = (T, from, to) => {
    const fi = T.ids.indexOf(from), ti0 = T.ids.indexOf(to), ti = T.leaves && T.leaves[fi] ? fi : ti0;
    const A = (T.anims && T.anims[ti]) || T.anim || 'slide'; if (A === 'none') return 0;
    const dm = A === 'flipy' || A === 'flipx' ? 500 : A === 'slidenf' || A === 'zoomnf' ? 400 : 300, mt = T.mss && T.mss[ti];
    return mt != null && mt !== '' ? Number(mt) : (T.ms !== undefined && !(T.anims && T.anims[ti]) ? Number(T.ms) : dm);
  };
  const liveStop = () => {
    const L = LIVE.cur; if (!L) return; LIVE.cur = null;
    try { document.removeEventListener('click', L.onClick, true); document.removeEventListener('keydown', L.onKey, true); ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'].forEach((t) => document.removeEventListener(t, L.onPtr, true)); } catch (e) { /* */ }
    clearTimeout(L.arm);
    /* the live picture keeps playing until the tab transition has finished (otherwise the target would go black at the start of the animation) */
    let wait = 0; L.tabs.forEach((t) => { if (t.id !== t.prev) wait = Math.max(wait, tabMs(t.T, t.id, t.prev)); });
    const tg = L.target; setTimeout(() => { try { if (!(LIVE.cur && LIVE.cur.target === tg)) tg._liveRestore(); } catch (e) { /* */ } }, wait > 0 ? wait + 200 : 0);
    L.tabs.slice().reverse().forEach((t) => { try { tabSet(t.T, t.prev, L.hass); if (!t.T.entity) localStorage.setItem('mcdtab:' + t.T.oid, t.prev); } catch (e) { /* */ } });
  };
  const liveAct = (el, a, hass) => {
    liveStop();
    const id = String(a && a.camera || ''); if (!id) return;
    const src = deepFindEl(el.shadowRoot, (n) => n.localName === 'mcd2-camera' && n._c);
    let top = el; { let g = 0; while (top && g++ < 40) { const r = top.getRootNode && top.getRootNode(); if (r && r.host) top = r.host; else break; } }
    /* the live target of the card the tapped camera belongs to first (a popup shows a card that also exists on the dashboard: the same object id must not pick the copy on the dashboard), otherwise anywhere in the page */
    const isTg = (n) => n.localName === 'mcd2-camera' && n._c && n._c.liveTarget && n._c.oid === id;
    let mine = el; { let g = 0; while (mine && mine.localName !== 'magic-cards' && g++ < 40) { const r = mine.getRootNode && mine.getRootNode(); mine = r && r.host; } }
    const target = (mine && mine.shadowRoot && deepFindEl(mine.shadowRoot, isTg)) || deepFindEl(top && top.shadowRoot, isTg);
    if (!src || !target || typeof target._liveShow !== 'function') return;
    /* the tabs around the target: each one shows the page that contains it (the previous page is remembered for the way back) */
    const tabs = []; { let node = target, g = 0; while (node && g++ < 40) { const r = node.getRootNode && node.getRootNode(), host = r && r.host; if (!host) break; if (host._c && host._c.mc_tabs && host._f) { const T = host._c.mc_tabs, pid = Object.keys(host._f).find((k) => host._f[k].d && host._f[k].d.contains(node)); if (pid && T.ids.includes(pid)) tabs.push({ T, id: pid, prev: tabCur(T, hass) }); } node = host; } }
    target._liveShow(src._c);
    tabs.forEach((t) => { if (t.id !== t.prev) { tabSet(t.T, t.id, hass); if (!t.T.entity) { try { localStorage.setItem('mcdtab:' + t.T.oid, t.prev); } catch (e) { /* */ } } } });
    const L = LIVE.cur = { target, tabs, hass };
    /* a click or tap anywhere ends it (the click is swallowed); armed a moment later so the tap that opened it does not close it.
       A drag (moving the zoomed picture, a pinch with two fingers) only swallows the click and keeps the live view. */
    L.pts = new Map(); L.moved = false;
    L.onPtr = (e) => {
      if (e.type === 'pointerdown') { if (!L.pts.size) L.moved = false; L.pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (L.pts.size > 1) L.moved = true; return; }
      const p = L.pts.get(e.pointerId); if (!p) return;
      if (Math.hypot(e.clientX - p.x, e.clientY - p.y) > 8) L.moved = true;
      if (e.type !== 'pointermove') L.pts.delete(e.pointerId);
    };
    const zoomMoved = (e) => (e.composedPath ? e.composedPath() : []).some((n) => n && n.localName === 'mcd2-camera' && n._zMoved);
    L.onClick = (e) => { e.stopPropagation(); e.preventDefault(); if (L.moved || zoomMoved(e)) { L.moved = false; return; } liveStop(); };
    L.onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); liveStop(); } };
    L.arm = setTimeout(() => { if (LIVE.cur !== L) return; document.addEventListener('click', L.onClick, true); document.addEventListener('keydown', L.onKey, true); ['pointerdown', 'pointermove', 'pointerup', 'pointercancel'].forEach((t) => document.addEventListener(t, L.onPtr, true)); }, 450);
  };
  /* Automatic options of a Select object ("Automatically from Home Assistant"): entities picked by domain / area / label / device class.
     A = { by: 'domain'|'area'|'label'|'class', value: 'a, b', hide: false = show unavailable, active: true = only on / playing…, sort: 'name'|'id'|'', label: 'name'|'id', def: 'first'|'none', empty: text, exclude: 'entity_id, name, domain.prefix_*, …' } */
  const SEL_AUTO_DEF = { by: 'domain', value: 'media_player', sort: 'name', label: 'name', def: 'first' };
  const SEL_ACTIVE = new Set(['on', 'playing', 'buffering', 'open', 'opening', 'home', 'heat', 'cool', 'heat_cool', 'auto', 'unlocked', 'active', 'detected', 'charging', 'running']);
  const selAutoList = (A, hs) => {
    const st = (hs && hs.states) || {}, vals = String((A && A.value) || '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean);
    if (!vals.length) return [];
    const by = A.by || 'domain', ents = (hs && hs.entities) || {}, devs = (hs && hs.devices) || {}, areas = (hs && hs.areas) || {}, labs = (hs && hs.labels) || {};
    const slug = (x) => String(x || '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
    const areaOf = (id) => { const e = ents[id]; if (!e) return ''; return e.area_id || (e.device_id && devs[e.device_id] ? devs[e.device_id].area_id : '') || ''; };
    const hit = (id) => {
      if (by === 'domain') return vals.includes(id.split('.')[0].toLowerCase());
      if (by === 'class') return vals.includes(String((st[id].attributes || {}).device_class || '').toLowerCase());
      if (by === 'area') { const a = areaOf(id); if (!a) return false; const an = areas[a] && areas[a].name ? areas[a].name : ''; return vals.includes(a.toLowerCase()) || (!!an && (vals.includes(an.toLowerCase()) || vals.includes(slug(an)))); }
      if (by === 'label') { const e = ents[id], l = (e && Array.isArray(e.labels)) ? e.labels : []; return l.some((x) => { const n = labs[x] && labs[x].name ? labs[x].name : ''; return vals.includes(String(x).toLowerCase()) || (!!n && (vals.includes(n.toLowerCase()) || vals.includes(slug(n)))); }); }
      return false;
    };
    let ids = Object.keys(st).filter((id) => hit(id));
    if (A.hide !== false) ids = ids.filter((id) => st[id].state !== 'unavailable');
    if (A.active) ids = ids.filter((id) => SEL_ACTIVE.has(String(st[id].state)));
    /* excluded entities: entity ID, entity name or a pattern with * (e.g. media_player.tv_*), comma separated */
    const ex = String(A.exclude || '').split(',').map((x) => x.trim().toLowerCase()).filter(Boolean).map((x) => (x.includes('*') ? new RegExp('^' + x.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*') + '$') : x));
    if (ex.length) ids = ids.filter((id) => { const n = String((st[id].attributes || {}).friendly_name || '').toLowerCase(); return !ex.some((x) => (typeof x === 'string' ? x === id || x === n : x.test(id) || (n && x.test(n)))); });
    const nm = (id) => (A.label === 'id' ? id : String((st[id].attributes || {}).friendly_name || id));
    if (A.sort === 'id') ids.sort(); else if (A.sort !== '') ids.sort((a, b) => nm(a).localeCompare(nm(b), undefined, { sensitivity: 'base' }) || (a < b ? -1 : 1));
    return ids.map((id) => [id, nm(id)]);
  };
  /* list of options of the Select object: [[value, name], …]; hs = hass (needed for the automatic list) */
  const selPairs = (o, hs) => {
    const S = (o && o.select) || {}; if (S.auto) return selAutoList(S.auto, hs);
    const lv = (ln) => { const m = /^([^=|]+?)\s*[=|]\s*(.+)$/.exec(ln); return m && !/:\/\//.test(m[1]) ? [m[1].trim(), m[2].trim()] : null; };
    return String(S.options || '').split('\n').map((x) => x.trim()).filter(Boolean).map((ln) => { const p = lv(ln); return p ? [p[1], p[0]] : [ln, ln]; });
  };
  function selectCard(o, ent, cfg) {
    const S = o.select || {}, c = { type: 'custom:mcd2-select' };
    /* the inherited card entity is used only if it is an input_select / select / climate (HVAC mode); the card may have e.g. a media_player */
    const e = S.auto ? '' : o.entity || (ent && /^(input_select|select|climate)\./.test(dynEval(ent)) ? ent : ''); if (e) c.entity = e; else c.sid = o.id; if (o.id) c.oid = o.id; /* the value is published to templates as select.<id>.value; without an entity: the selection is remembered in the browser */
    if (S.dir && S.dir !== 'down') c.dir = S.dir;
    ['gap', 'pad', 'arrowSize'].forEach((k) => { if (S[k] !== undefined && S[k] !== '') c[k] = bareLen(S[k]); });
    ['ph', 'align', 'icon', 'arrowColor'].forEach((k) => { if (S[k] !== undefined && String(S[k]).trim() !== '') c[k] = String(S[k]); });
    if (S.arrow === false) c.arrow = false;
    if (S.noRotate) c.noRotate = true;
    if (S.closeOnSelect === false) c.closeOnSelect = false;
    /* option row: "value" or "Name=value" (also "Name|value"); the name is shown, the value is sent to the service; the value may contain further "=" (URL) */
    const lv = (ln) => { const m = /^([^=|]+?)\s*[=|]\s*(.+)$/.exec(ln); return m && !/:\/\//.test(m[1]) ? [m[1].trim(), m[2].trim()] : null; };
    const opts = [], names = {};
    String(S.auto ? '' : (S.options || '')).split('\n').map((x) => x.trim()).filter(Boolean).forEach((ln) => { const p = lv(ln); if (p && p[0] && p[1]) { opts.push(p[1]); names[p[1]] = p[0]; } else opts.push(ln); });
    /* bare names only (no "Name=value"): values are taken from the entity by order, the entered rows are only display names; if the entity has no options, they are used as values */
    if (opts.length) { if (Object.keys(names).length) c.options = opts; else c.labels = opts; }
    String(S.auto ? '' : (S.names || '')).split('\n').forEach((ln) => { const i = ln.indexOf('='); if (i > 0 && ln.slice(i + 1).trim() !== '') names[ln.slice(0, i).trim()] = ln.slice(i + 1).trim(); });
    if (Object.keys(names).length) c.names = names;
    /* automatic options: the element builds the list from hass (the object then works as "Select on this card": c.sid, no entity) */
    if (!S.auto && S.def === 'first') c.def = 'first'; /* manual list without an entity: the first option is selected until the user picks another */
    if (S.auto) { const A = S.auto; c.auto = { by: A.by || 'domain', value: String(A.value || ''), hide: A.hide !== false, active: !!A.active, sort: A.sort === undefined ? 'name' : A.sort, label: A.label === 'id' ? 'id' : 'name', def: A.def === 'none' ? 'none' : 'first', empty: String(A.empty || ''), exclude: String(A.exclude || '') }; }
    const L = {}, SL = S.list || {};
    SEL_LEN.forEach((k) => { if (SL[k] !== undefined && SL[k] !== '') L[k] = bareLen(SL[k]); });
    SEL_STR.forEach((k) => { if (SL[k] !== undefined && String(SL[k]).trim() !== '') L[k] = String(SL[k]); });
    if (Object.keys(L).length) c.list = L;
    if (cfg && cfg.__selopen === o.id) c.open = true; /* editor preview only: the list stays expanded */
    /* object transition = animation of the list sliding out / in */
    if (o.css && o.css.transition && String(o.css.transition).trim()) c.anim = String(o.css.transition).trim();
    return c;
  }

  /* ═════════════ gauge (custom:mcd2-gauge) ═════════════ */
  /* animation easing – the same list as for the transition; used for needle animations */
  const NEEDLE_EASE = [['ease', 'ease (smooth)'], ['linear', 'linear (uniform)'], ['ease-in', 'ease-in (slow start)'], ['ease-out', 'ease-out (slow end)'], ['ease-in-out', 'ease-in-out (slow start and end)'], ['cubic-bezier(0.34,1.56,0.64,1)', 'bounce (slight overshoot)'], ['step-start', 'jump at the start'], ['step-end', 'jump at the end']];
  function gaugeCard(o, ent) {
    const G = o.gauge || {}, c = { type: 'custom:mcd2-gauge' };
    const e = o.entity || ent; if (e) c.entity = e;
    const num = (v) => { const x = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isNaN(x) ? undefined : x; };
    ['min', 'max', 'start', 'end', 'width', 'needleW', 'needleLen', 'hub', 'vSize', 'vDy', 'gap', 'dia', 'needleDur', 'needleAmp', 'needleRun', 'needleLoop', 'needleBack', 'needleEase', 'needleBackEase'].forEach((k) => { const x = num(G[k]); if (x !== undefined) c[k] = x; });
    if (G.needleAnim === 'shake' || G.needleAnim === 'sweep') { c.needleAnim = G.needleAnim; ['needleEase', 'needleBackEase'].forEach((k) => { if (NEEDLE_EASE.some((x) => x[0] === G[k])) c[k] = G[k]; }); }
    if (Array.isArray(G.texts)) {
      const L = G.texts.filter((it) => it && typeof it === 'object').map((it) => { const r = {}; TX_STR.forEach((k) => { if (it[k] !== undefined && it[k] !== null && it[k] !== '') r[k] = String(it[k]); }); TX_NUM.forEach((k) => { const x = parseFloat(it[k]); if (!isNaN(x) && x) r[k] = x; }); return r; }).filter((r) => Object.keys(r).length);
      if (L.length) c.texts = L;
    }
    ['attr', 'track', 'needleColor', 'hubColor', 'vColor', 'label', 'fill', 'shadow', 'needleShadow'].forEach((k) => { if (G[k] !== undefined && String(G[k]).trim() !== '') c[k] = String(G[k]); });
    ['upto', 'round', 'minmax', 'shadowUnder', 'needleShadowUnder'].forEach((k) => { if (G[k]) c[k] = true; });
    if (G.needle === false) c.needle = false;
    /* ticks (scale) – the same settings as for the slider */
    if (G.ticks) {
      c.ticks = true;
      TK_NUM.forEach((k) => { const x = parseFloat(G[k]); if (!isNaN(x)) c[k] = x; });
      if (G.tickColor) c.tickColor = String(G.tickColor);
      if (G.tickPos && G.tickPos !== 'out') c.tickPos = String(G.tickPos);
      if (G.tickNoMinor) c.tickMinor = false;
    }
    /* conic gradient of the arc base (base only; the color bands are drawn over it) */
    if (G.trackGrad && G.trackGrad.on && Array.isArray(G.trackGrad.stops)) {
      const st = G.trackGrad.stops.map((x) => ({ at: num(x && x.at), color: String((x && x.color) || '') })).filter((x) => x.at !== undefined && x.color);
      if (st.length >= 2) { c.trackGrad = { cx: 50, cy: 50, stops: st.sort((a, b) => a.at - b.at) }; }
    }
    if (G.bandMode === 'grad') c.bandGrad = { cx: 50, cy: 50 };
    c.value = false;
    c.bands = (G.bands || []).map((b) => ({ from: num(b.from), to: num(b.to), color: b.color || '' })).filter((b) => b.color);
    return c;
  }
  /* ═════════════ camera / image (custom:mcd2-camera) ═════════════ */
  /* ═════════════ view switcher (custom:mcd2-pager) ═════════════ */
  function pagerCard(o, cfg) {
    const P = o.pager || {}, c = { type: 'custom:mcd2-pager' };
    c.views = (hasViews(cfg) ? cfg.views : [{ id: 'main', name: 'Main' }]).map((v) => ({ id: v.id, name: v.name || v.id, icon: v.icon || '' }));
    c.active = cfg.__view || 'main';
    ['style', 'color', 'active_color', 'size', 'gap', 'bg', 'active_bg', 'font', 'radius'].forEach((k) => { if (P[k] !== undefined && String(P[k]).trim() !== '') c[k] = P[k]; });
    if (isObj(P.css)) { const t = {}; ['font-family', 'font-weight', 'font-style', 'text-transform', 'letter-spacing', 'padding'].forEach((k) => { if (P.css[k] !== undefined && String(P.css[k]).trim() !== '') t[k] = P.css[k]; }); if (Object.keys(t).length) c.text = t; }
    return c;
  }
  /* ═════════════ switch (custom:mcd2-switch) ═════════════ */
  const SW_STR = ['onColor', 'offColor', 'thumbColor', 'thumbOffColor', 'textShadow', 'onText', 'offText', 'textColor', 'textOffColor', 'font', 'weight', 'onIcon', 'offIcon', 'iconColor', 'thumbShadow', 'trackShadow', 'ease'];
  const SW_NUM = ['dur', 'thumbW', 'thumbH', 'radius', 'thumbRadius', 'textSize', 'iconSize', 'pad', 'textPad', 'iconPad'];
  /* switch states: each state carries only the changed settings; the active states are chosen by a template according to the entity state (same as for the slider) */
  function switchCard(o, ent) {
    const c = swCfg(o, ent, o.switch || {});
    const sts = objStates(o).filter((x) => x.switch && Object.keys(x.switch).length);
    if (sts.length) {
      c.states = sts.map((x) => slDiff(c, swCfg(o, ent, slMerge(o.switch || {}, x.switch))));
      /* the stActive template changes the configuration on every entity change and HA recreates the element because of it – the thumb would just jump. That is why it is not added for simple conditions (on, off…) and the state is determined directly in the switch. */
      const cx = (ostEid && ostEid !== c.entity) || sts.some((x) => { const t = String(x.state == null ? '' : x.state).trim(); return !t || /^@(hover|press|tap)/.test(t) || t.slice(0, 3) === '[[['; });
      if (cx) c.stActive = deepTpl(`[[[ ${ostHead(ostEid)}${stateJs(sts.map((x) => ({ state: x.state })))}const ix = []; S.forEach((x, i) => { if (m(x.state)) ix.push(i); }); return ix.join(','); ]]]`);
c.stWhen = sts.map((x) => String(x.state == null ? '' : x.state));
    }
    return c;
  }
  function swCfg(o, ent, S) {
    const c = { type: 'custom:mcd2-switch' };
    const e = o.entity || ent; if (e) c.entity = e;
    SW_STR.forEach((k) => { if (S[k] !== undefined && String(S[k]).trim() !== '') c[k] = String(S[k]); });
    SW_NUM.forEach((k) => { const x = parseFloat(String(S[k] == null ? '' : S[k]).replace(',', '.')); if (!isNaN(x)) c[k] = x; });
    const bd = (x) => { const w = x && x['border-width'], st = x && x['border-style'], cl = x && x['border-color']; return w && st ? `${w} ${st} ${cl || 'currentColor'}` : ''; };
    const tb = bd(S.tcss), hb = bd(S.thcss); if (tb) c.border = tb; if (hb) c.thumbBorder = hb;
    if (S.vertical) c.vertical = true;
    if (S.inverse) c.inverse = true;
    if (S.on) c.on = true;
    return c;
  }
  /* ═════════════ keypad (custom:mcd2-keypad) ═════════════ */
  const KP_NUM = ['gap', 'padding', 'keyRadius', 'keyFontSize', 'dispH', 'dispRadius', 'dispSize', 'dispGap', 'fnSize', 'pressScale', 'vibrate', 'length', 'maxLen', 'clearAfter', 'flash', 'dur'];
  function keypadCard(o, ent) {
    const c = kpCfg(o, ent, o.keypad || {});
    const sts = objStates(o).filter((x) => x.keypad && Object.keys(x.keypad).length);
    if (sts.length) {
      c.states = sts.map((x) => slDiff(c, kpCfg(o, ent, slMerge(o.keypad || {}, x.keypad))));
      const cx = (ostEid && ostEid !== c.entity) || sts.some((x) => { const t = String(x.state == null ? '' : x.state).trim(); return !t || /^@(hover|press|tap)/.test(t) || t.slice(0, 3) === '[[['; });
      if (cx) c.stActive = deepTpl(`[[[ ${ostHead(ostEid)}${stateJs(sts.map((x) => ({ state: x.state })))}const ix = []; S.forEach((x, i) => { if (m(x.state)) ix.push(i); }); return ix.join(','); ]]]`);
      c.stWhen = sts.map((x) => String(x.state == null ? '' : x.state));
    }
    return c;
  }
  function kpCfg(o, ent, S) {
    const c = { type: 'custom:mcd2-keypad' };
    const e = o.entity || ent; if (e) c.entity = e;
    Object.keys(S).forEach((k) => {
      const v = S[k];
      if (k === 'kcss' || k === 'dcss' || v === undefined || v === null || v === false) return;
      if (KP_NUM.indexOf(k) >= 0) { const x = parseFloat(String(v).replace(',', '.')); if (!isNaN(x)) c[k] = x; }
      else if (v === true) c[k] = true;
      else if (typeof v !== 'object' && String(v).trim() !== '') c[k] = String(v);
    });
    const bd = (x) => { const w = x && x['border-width'], st = x && x['border-style'], cl = x && x['border-color']; return w && st ? `${w} ${st} ${cl || 'currentColor'}` : ''; };
    const kb = bd(S.kcss), db = bd(S.dcss); if (kb) c.keyBorder = kb; if (db) c.dispBorder = db;
    return c;
  }
  function cameraCard(o, ent) {
    const C = o.camera || {}, c = { type: 'custom:mcd2-camera' };
    const e = o.entity || ent; if (e) c.entity = e;
    if (o.camBase || o.id) c.oid = o.camBase || o.id; /* object ID: the live target is found by it */
    if (C.liveTarget) c.liveTarget = true;
    ['url', 'fit', 'pos'].forEach((k) => { if (C[k] !== undefined && String(C[k]).trim() !== '') c[k] = String(C[k]); });
    /* snapshot from go2rtc: a frame of the main stream instead of the small snapshot of Home Assistant */
    if (C.source === 'go2rtc' && (!C.live || C.toggle) && String(C.go2rtc || '').trim() && String(C.stream || '').trim()) c.url = String(C.go2rtc).trim().replace(/\/+$/, '') + '/api/frame.jpeg?src=' + encodeURIComponent(String(C.stream).trim());
    const r = parseFloat(String(C.refresh == null ? '' : C.refresh).replace(',', '.')); if (!isNaN(r)) c.refresh = r;
    if (C.live) c.live = true;
    if (C.toggle) { c.toggle = true; if (C.togglePos) c.togglePos = String(C.togglePos); }
    if (C.noIdle) c.noIdle = true;
    if (C.zoom) { c.zoom = true; const zm = parseFloat(String(C.zoomMax == null ? '' : C.zoomMax).replace(',', '.')); if (zm > 1) c.zoomMax = zm; }
    if (C.noLoad) c.noLoad = true;
    if (String(C.loadText || '').trim()) c.loadText = String(C.loadText).trim();
    { const bl = parseFloat(String(C.blur == null ? '' : C.blur).replace(',', '.')); if (bl > 0) c.blur = bl; }
    return c;
  }

  /* ═════════════ graf (custom:mcd2-graph) ═════════════ */
  function graphCard(o, ent) {
    const G = o.graph || {}, c = { type: 'custom:mcd2-graph' };
    const e = o.entity || ent; if (e) c.entity = e;
    ['hours', 'points', 'lw', 'dotSize', 'min', 'max', 'dec', 'pad'].forEach((k) => { const x = parseFloat(String(G[k] == null ? '' : G[k]).replace(',', '.')); if (!isNaN(x)) c[k] = x; });
    ['fill', 'line', 'dotColor', 'unit', 'bubbleBg', 'bubbleColor', 'attr'].forEach((k) => { if (G[k] !== undefined && String(G[k]).trim() !== '') c[k] = String(G[k]); });
    if (G.smooth === false) c.smooth = false;
    if (G.anim) { c.anim = G.anim; const d = parseInt(G.animDur, 10); if (d > 0) c.animDur = d; const lp = parseFloat(G.animLoop); if (lp > 0) c.animLoop = lp; if (G.animNew) c.animNew = true; if (G.animTap) c.animTap = true; }
    if (G.dots) c.dots = true;
    if (G.hover) c.hover = true;
    return c;
  }

  /* ═════════════ vacuum map (custom:mcd2-vacuum) ═════════════ */
  function vacCard(o, ent) {
    const V = o.vac || {}, c = { type: 'custom:mcd2-vacuum' };
    const e = o.entity || ent; if (e) c.entity = e;
    ['image', 'fit', 'pos', 'imgFilter', 'imgBackdrop', 'wallColor', 'floorColor', 'roomColor', 'activeColor', 'pathColor', 'robotIcon', 'robotColor', 'chargerIcon', 'chargerColor'].forEach((k) => { if (V[k] !== undefined && String(V[k]).trim() !== '') c[k] = String(V[k]).trim(); });
    ['pathW', 'robotSize', 'chargerSize', 'robotRot', 'wallOp', 'imageOp', 'imgBackdropS'].forEach((k) => { const x = parseFloat(String(V[k] == null ? '' : V[k]).replace(',', '.')); if (!isNaN(x)) c[k] = x; });
    ['walls', 'floor', 'rooms', 'path', 'robot', 'charger'].forEach((k) => { if (V[k] !== undefined) c[k] = !!V[k]; });
    if (isObj(V.al) && (Array.isArray(V.al.m) || +V.al.s > 0)) c.al = clone(V.al);
    return c;
  }

  /* ═════════════ text piesne (custom:mcd2-lyrics) ═════════════ */
  function lyricsCard(o, ent) {
    const S = o.lyrics || {}, c = { type: 'custom:mcd2-lyrics' };
    const e = o.entity || ent; if (e) c.entity = e;
    if (S.mode && S.mode !== 'sync') c.mode = S.mode;
    ['fade', 'pad', 'gap'].forEach((k) => { if (S[k] !== undefined && S[k] !== '') c[k] = bareLen(S[k]); });
    ['lineH', 'offset', 'speed', 'dim', 'hold'].forEach((k) => { if (S[k] !== undefined && String(S[k]).trim() !== '' && !isNaN(parseFloat(S[k]))) c[k] = parseFloat(S[k]); });
    ['active', 'idle', 'ld', 'nf', 'instr', 'server'].forEach((k) => { if (S[k] !== undefined && String(S[k]).trim() !== '') c[k] = String(S[k]).trim(); });
    if (S.showTitle) c.showTitle = true;
    return c;
  }

  /* ═════════════ media browser (custom:mcd2-media) ═════════════ */
  function mediaCard(o, ent) {
    const S = o.media || {}, c = { type: 'custom:mcd2-media' };
    const e = o.entity || ent; if (e) c.entity = e;
    ['rowH', 'thumb', 'thumbR', 'gap', 'pad', 'tile', 'smallW', 'searchW'].forEach((k) => { if (S[k] !== undefined && S[k] !== '') c[k] = bareLen(S[k]); });
    if (o.id) c.oid = o.id; /* the view chosen with the view button is remembered per object */
    if (S.view === 'small' || S.view === 'large') c.view = S.view;
    if (S.viewBtn === false) c.viewBtn = false;
    ['tabs', 'start', 'entry', 'order', 'tap', 'btns', 'acc', 'rbg', 'hov', 'tbg', 'ph', 'ld', 'empty'].forEach((k) => { if (S[k] !== undefined && String(S[k]).trim() !== '') c[k] = String(S[k]).trim(); });
    if (S.limit !== undefined && parseInt(S.limit, 10) > 0) c.limit = parseInt(S.limit, 10);
    if (S.sub !== undefined && String(S.sub).trim() !== '' && !isNaN(parseFloat(S.sub))) c.sub = parseFloat(S.sub);
    if (S.search === false) c.search = false;
    if (S.tabsOff) c.tabsOff = true;
    if (S.noThumb) c.noThumb = true;
    return c;
  }

  /* ═════════════ ticker: Crawl / Roll / Activity (custom:mcd2-ticker) ═════════════ */
  const TK_CSS = ['color', 'font-size', 'font-family', 'font-weight', 'font-style', 'letter-spacing', 'text-transform', 'text-decoration'];
  function newTick(n, icon, text) {
    return { id: 'i' + n, icon: icon || 'mdi:information-outline', text: text || 'Text ' + n, icon_color: 'rgba(255, 255, 255, 0.9)', css: { color: 'rgba(255, 255, 255, 0.95)', 'font-size': '14px' } };
  }
  /* "show only when …": a condition of an item as a template (the result '1' = shown); without an entity the item is always shown */
  function tkCond(b, e) {
    const q = b.cond; if (!q || !q.op) return '';
    if (q.op === 'combo') { /* a combination of several entities: all / any of the conditions hold */
      const cs = (Array.isArray(q.conds) ? q.conds : []).filter((x) => x && String(x.e || '').trim()).map((x) => `c(states[${JSON.stringify(String(x.e).trim())}]?.state, ${JSON.stringify(x.op || 'eq')}, ${JSON.stringify(x.v == null ? '' : String(x.v))})`); if (!cs.length) return '';
      return deepTpl("[[[ const c = (v, op, a) => { v = String(v ?? '').trim().toLowerCase(); const L = String(a ?? '').split(',').map((x) => x.trim().toLowerCase()), n = parseFloat(v.replace(',', '.')), m = parseFloat(L[0].replace(',', '.')); if (op === 'ne') return !L.includes(v); if (op === 'gt') return n > m; if (op === 'lt') return n < m; return L.includes(v); }; return (" + cs.join(q.join === 'or' ? ' || ' : ' && ') + ") ? '1' : ''; ]]]");
    }
    const ent = String(q.entity || b.entity || e || '').trim(); if (!ent) return '';
    const js = `const s = states[${JSON.stringify(ent)}]; if (!s) return ''; let v = ${q.attr ? `s.attributes[${JSON.stringify(String(q.attr))}]` : 's.state'}; v = v == null ? '' : String(v); const t = ${JSON.stringify(String(q.val == null ? '' : q.val))}, a = parseFloat(v), b = parseFloat(t), l = v.toLowerCase(), u = t.toLowerCase(); let ok = false; switch (${JSON.stringify(q.op)}) { case 'eq': ok = l === u; break; case 'ne': ok = l !== u; break; case 'has': ok = l.indexOf(u) >= 0; break; case 'gt': ok = a > b; break; case 'lt': ok = a < b; break; case 'empty': ok = v === ''; break; case 'notempty': ok = v !== ''; break; case 'avail': ok = v !== '' && l !== 'unavailable' && l !== 'unknown'; break; case 'unavail': ok = l === 'unavailable' || l === 'unknown'; break; } return ok ? '1' : '';`;
    return deepTpl('[[[ ' + js + ' ]]]');
  }
  function tickerCard(o, ent) {
    const B = o.ticker || {}, e = o.entity || ent, c = { type: 'custom:mcd2-ticker' };
    if (e) c.entity = e;
    c.oid = o.id; /* the log / movement is kept per object (button-card creates the element again when a text changes) */
    c.mode = ['crawl', 'roll', 'activity'].includes(B.mode) ? B.mode : 'crawl';
    const num = (k, d) => { const x = parseFloat(String(B[k] == null ? '' : B[k]).replace(',', '.')); return isNaN(x) ? d : x; };
    c.speed = num('speed', 60); c.hold = num('hold', 3); c.trans = num('trans', 0.5); c.max = Math.max(1, Math.round(num('max', 10)));
    if (B.gap) c.gap = bareLen(B.gap);
    if (B.dir === 'rtl') c.dir = 'rtl';
    if (B.pause) c.pause = true;
    if (B.fade) c.fade = num('fade', 24);
    if (['roll', 'crawl', 'list'].includes(B.display)) c.display = B.display;
    if (B.time) {
      c.time = true;
      const T = B.tmSt || {}; if (['left', 'above', 'below'].includes(T.pos)) c.tmPos = T.pos; if (['start', 'end'].includes(T.align)) c.tmAl = T.align;
      const tcss = T.css || {}, tst = cssList(Object.assign({}, ...TK_CSS.map((k) => ({ [k]: tcss[k] })))); if (tst) c.tmStyle = tst; if (T.gap) c.tmGap = bareLen(T.gap);
    }
    if (B.seed === false) c.seed = false;
    if (B.newLast) c.newLast = true;
    if (B.justify) c.justify = B.justify;
    if (B.pad) c.pad = bareLen(B.pad);
    if (String(B.empty || '').trim()) c.empty = String(B.empty);
    c.items = (Array.isArray(B.items) ? B.items : []).map((b) => {
      const x = {}, css = b.css || {};
      if (b.icon) x.icon = b.icon;
      if (b.text) x.name = /^\s*\[\[\[/.test(String(b.text)) ? deepTpl(String(b.text)) : b.text;
      if (b.entity) x.entity = b.entity;
      const sh = tkCond(b, e); if (sh) x.show = sh;
      if (b.hideEmpty && b.text) x.he = true;
      { const mc = parseFloat(String(b.minChg == null ? '' : b.minChg).replace(',', '.')); if (mc > 0) x.minChg = mc; }
      if (b.trend) {
        const T = b.trendSt || {}, D = { up: ['mdi:arrow-up', '#4caf50'], down: ['mdi:arrow-down', '#f44336'], same: ['', ''] };
        x.tr = { sz: T.size || '' }; ['up', 'down', 'same'].forEach((d) => { const ic = T[d + 'Icon'] === undefined ? D[d][0] : T[d + 'Icon']; if (ic) x.tr[d] = { i: ic, c: T[d + 'Color'] || D[d][1] }; });
        const th = parseFloat(String(T.thr == null ? '' : T.thr).replace(',', '.')); x.tr.thr = th > 0 ? th : (x.minChg || 0);
      }
      if (b.icon_color) x.icon_color = b.icon_color;
      if (b.icon_size) x.icon_size = bareLen(b.icon_size);
      ACTION_KEYS.forEach((k) => { if (b[k] && b[k].action) x[k] = withTarget(b[k], b.entity || e); });
      const st = cssList(Object.assign({}, ...TK_CSS.map((k) => ({ [k]: css[k] })))); if (st) x.style = st;
      return x;
    });
    return c;
  }
  /* ═════════════ button row (custom:mcd2-buttons) ═════════════ */
  const BT_TXT = ['font-size', 'font-family', 'font-weight', 'font-style', 'letter-spacing', 'text-transform', 'text-decoration'];
  const BT_KEYS = ['margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'background', 'border', 'border-radius', 'border-width', 'border-style', 'border-color', 'box-shadow', 'width', 'height'];
  /* object state of a button row: B = the base settings with the changes of the state; the buttons are matched by id (a state stores only what it changes in a button, null = cancelled) */
  function btMerge(base, ov) {
    const r = Object.assign({}, base);
    Object.keys(ov || {}).forEach((k) => {
      if (k === 'items') return;
      if (ov[k] === null) delete r[k]; else r[k] = ov[k];
    });
    if (Array.isArray(ov && ov.items)) {
      r.items = (Array.isArray(base.items) ? base.items : []).map((b) => {
        const p = ov.items.find((x) => x && x.id === b.id); if (!p) return b;
        const n = Object.assign({}, b);
        Object.keys(p).forEach((k) => {
          if (k === 'id') return;
          if (k === 'css' && isObj(p.css)) { n.css = Object.assign({}, b.css); Object.keys(p.css).forEach((q) => { if (p.css[q] === null) delete n.css[q]; else n.css[q] = p.css[q]; }); } else if (p[k] === null) delete n[k]; else n[k] = p[k];
        });
        return n;
      });
    }
    return r;
  }
  /* the full list of buttons (as edited in a state) → only the changes against the base buttons, matched by id */
  function btPartial(baseItems, items) {
    const out = [];
    (items || []).forEach((it) => {
      const bi = (baseItems || []).find((x) => x.id === it.id) || {}, p = {};
      new Set([...Object.keys(bi), ...Object.keys(it)]).forEach((k) => {
        if (k === 'id') return;
        if (k === 'css') {
          const cp = {}; new Set([...Object.keys(bi.css || {}), ...Object.keys(it.css || {})]).forEach((q) => { const a = (it.css || {})[q], b = (bi.css || {})[q]; if (JSON.stringify(a) !== JSON.stringify(b)) cp[q] = a === undefined ? null : a; });
          if (Object.keys(cp).length) p.css = cp; return;
        }
        if (JSON.stringify(it[k]) !== JSON.stringify(bi[k])) p[k] = it[k] === undefined ? null : it[k];
      });
      if (Object.keys(p).length) out.push(Object.assign({ id: it.id }, p));
    });
    return out;
  }
  function buttonsCard(o, ent) {
    const c = buttonsCfg(o, ent, o.buttons || {});
    const sts = objStates(o).filter((x) => x.buttons && Object.keys(x.buttons).length);
    if (sts.length) {
      c.states = sts.map((x) => slDiff(c, buttonsCfg(o, ent, btMerge(o.buttons || {}, x.buttons))));
      /* like the switch: simple conditions (on, off…) are decided directly in the element, the template is only for @hover / templates */
      const cx = (ostEid && ostEid !== c.entity) || sts.some((x) => { const t = String(x.state == null ? '' : x.state).trim(); return !t || /^@(hover|press|tap)/.test(t) || t.slice(0, 3) === '[[['; });
      if (cx) c.stActive = deepTpl(`[[[ ${ostHead(ostEid)}${stateJs(sts.map((x) => ({ state: x.state })))}const ix = []; S.forEach((x, i) => { if (m(x.state)) ix.push(i); }); return ix.join(','); ]]]`);
      c.stWhen = sts.map((x) => String(x.state == null ? '' : x.state));
    }
    return c;
  }
  function buttonsCfg(o, ent, B) {
    const items = Array.isArray(B.items) ? B.items : [];
    const c = { type: 'custom:mcd2-buttons' };
    const e = o.entity || ent; if (e) c.entity = e;
    if (B.vertical) c.vertical = true;
    if (B.gap) c.gap = bareLen(B.gap);
    if (B.wrap) c.wrap = true;
    if (B.justify) c.justify = B.justify;
    if (B.fill === false) c.fill = false;
    if (B.content === 'column') c.content = 'column';
    if (o.passClick) c.pass = true;
    c.buttons = items.map((b) => {
      const x = {}, css = b.css || {};
      if (b.icon) x.icon = b.icon;
      if (b.text) x.name = /^\s*\[\[\[/.test(String(b.text)) ? deepTpl(String(b.text)) : b.text; /* a template [[[ … ]]] is evaluated by the parent card (the button shows its result) */
      if (b.entity) x.entity = b.entity;
      if (b.pass) x.pass = true;
      ACTION_KEYS.forEach((k) => { if (b[k] && b[k].action) x[k] = withTarget(b[k], b.entity || e); });
      const bc = {}; BT_KEYS.forEach((k) => { if (css[k] !== undefined && css[k] !== '') bc[k] = css[k]; });
      const sty = { button: cssList(bc), icon: cssList({ color: b.icon_color, '--mdc-icon-size': b.icon_size ? bareLen(b.icon_size) : '' }), name: cssList(Object.assign({ color: css.color }, ...BT_TXT.map((k) => ({ [k]: css[k] })))) };
      const pack = (m) => { const r = {}; Object.keys(m).forEach((k) => { if (m[k].length) r[k] = m[k]; }); return r; };
      const ps = pack(sty);
      if (Object.keys(ps).length) x.styles = ps;
      /* colors by entity state (the old on_bg / on_icon / on_color are taken as the "on" state) */
      const sts = Array.isArray(b.states) ? b.states : ((b.on_bg || b.on_icon || b.on_color) ? [{ state: 'on', bg: b.on_bg, icon: b.on_icon, color: b.on_color }] : []);
      const ss = [];
      sts.forEach((sd) => {
        if (!sd || !String(sd.state || '').trim()) return;
        const p = pack({ button: cssList({ background: sd.bg }), icon: cssList({ color: sd.icon }), name: cssList({ color: sd.color }) });
        if (Object.keys(p).length) ss.push({ state: /^\[\[\[[\s\S]*\]\]\]$/.test(String(sd.state).trim()) ? wrapTpl(String(sd.state).trim()) : String(sd.state).trim(), styles: p });
      });
      if (ss.length) x.state_styles = ss;
      return x;
    });
    return c;
  }
  const BT_KNOWN = ['type', 'entity', 'vertical', 'gap', 'wrap', 'justify', 'fill', 'content', 'pass', 'buttons'];
  const BT_ITEM = ['icon', 'name', 'entity', 'pass', 'tap_action', 'hold_action', 'double_tap_action', 'styles', 'on_styles', 'state_styles'];
  function buttonsFromCard(card) {
    if (Object.keys(card).some((k) => !BT_KNOWN.includes(k)) || !Array.isArray(card.buttons)) return null;
    const B = { vertical: card.vertical === true, gap: card.gap ? String(card.gap) : '', wrap: card.wrap === true, justify: card.justify ? String(card.justify) : '', fill: card.fill !== false, content: card.content === 'column' ? 'column' : '', items: [] };
    const flat = (l, allowed) => {
      if (l === undefined || l === null) return {};
      const r = {};
      const arr = Array.isArray(l) ? l : [l];
      for (const it of arr) { if (!isObj(it)) return null; for (const k of Object.keys(it)) { if (!allowed.includes(k)) return null; r[k] = String(it[k]); } }
      return r;
    };
    for (let i = 0; i < card.buttons.length; i++) {
      const x = card.buttons[i];
      if (!isObj(x) || Object.keys(x).some((k) => !BT_ITEM.includes(k))) return null;
      const b = { id: 'b' + (i + 1), css: {} };
      if (x.icon) b.icon = String(x.icon);
      if (x.name !== undefined && x.name !== null) { if (typeof x.name !== 'string') return null; b.text = x.name; }
      if (x.entity) b.entity = String(x.entity);
      if (x.pass === true) b.pass = true;
      const ee = b.entity || card.entity;
      for (const k of ACTION_KEYS) {
        if (isObj(x[k]) && x[k].action) {
          const a = clone(x[k]);
          if (a.action === 'perform-action' && isObj(a.target) && Object.keys(a.target).length === 1 && a.target.entity_id === ee) delete a.target;
          b[k] = a;
        }
      }
      const sy = isObj(x.styles) ? x.styles : {}, on = isObj(x.on_styles) ? x.on_styles : {};
      if (Object.keys(sy).some((k) => !['button', 'icon', 'name'].includes(k)) || Object.keys(on).some((k) => !['button', 'icon', 'name'].includes(k))) return null;
      const sb = flat(sy.button, BT_KEYS), si = flat(sy.icon, ['color', '--mdc-icon-size']), sn = flat(sy.name, ['color'].concat(BT_TXT));
      const ob = flat(on.button, ['background']), oi = flat(on.icon, ['color']), onn = flat(on.name, ['color']);
      if ([sb, si, sn, ob, oi, onn].some((m) => m === null)) return null;
      Object.assign(b.css, sb);
      if (si.color) b.icon_color = si.color;
      if (si['--mdc-icon-size']) b.icon_size = si['--mdc-icon-size'];
      if (sn.color) b.css.color = sn.color;
      BT_TXT.forEach((k) => { if (sn[k]) b.css[k] = sn[k]; });
      const sts = [];
      if (ob.background || oi.color || onn.color) sts.push({ state: 'on', bg: ob.background, icon: oi.color, color: onn.color });
      if (x.state_styles !== undefined) {
        if (!Array.isArray(x.state_styles)) return null;
        for (const ss of x.state_styles) {
          if (!isObj(ss) || typeof ss.state !== 'string' || Object.keys(ss).some((k) => !['state', 'styles'].includes(k))) return null;
          const q = isObj(ss.styles) ? ss.styles : {};
          if (Object.keys(q).some((k) => !['button', 'icon', 'name'].includes(k))) return null;
          const qa = flat(q.button, ['background']), qb = flat(q.icon, ['color']), qc = flat(q.name, ['color']);
          if ([qa, qb, qc].some((m) => m === null)) return null;
          sts.push({ state: unwrapTpl(ss.state), bg: qa.background, icon: qb.color, color: qc.color });
        }
      }
      sts.forEach((e) => { Object.keys(e).forEach((k) => { if (e[k] === undefined) delete e[k]; }); });
      if (sts.length) b.states = sts;
      B.items.push(b);
    }
    return B;
  }

  /* ═════════════ slider (custom:my-slider-v2) ═════════════ */
  const SL_COLOR_MODES = ['temperature', 'hue', 'saturation'];
  /* new slider properties → [part, CSS property, length?] */
  const SL_X = {
    thumbW: ['thumb', 'width', 1], thumbH: ['thumb', 'height', 1], thumbRadius: ['thumb', 'border-radius', 1], thumbBorder: ['thumb', 'border', 0], thumbShadow: ['thumb', 'box-shadow', 0], shadow: ['container', 'box-shadow', 0],
    iconColor: ['icon', 'color', 0], iconSize: ['icon', '--mdc-icon-size', 1],
    labelFont: ['label', 'font-family', 0], labelSize: ['label', 'font-size', 1], labelColor: ['label', 'color', 0], labelWeight: ['label', 'font-weight', 0], labelShadow: ['label', 'text-shadow', 0],
    valFont: ['bubble', 'font-family', 0], valSize: ['bubble', 'font-size', 1], valColor: ['bubble', 'color', 0], valWeight: ['bubble', 'font-weight', 0], valBg: ['bubble', 'background', 0],
    valRadius: ['bubble', 'border-radius', 1], valPad: ['bubble', 'padding', 1], valW: ['bubble', 'width', 1], valH: ['bubble', 'height', 1],
  };
  const SL_MODES = {
    light: [['brightness', 'Brightness'], ['temperature', 'White temperature'], ['hue', 'Hue'], ['saturation', 'Saturation'], ['rgb', 'Color (rainbow strip)']],
    cover: [['position', 'Position'], ['tilt', 'Tilt']],
    media_player: [['volume', 'Volume'], ['seekbar', 'Track position']],
  };
  const ARC_NUM = ['arcStart', 'arcEnd', 'arcWidth', 'arcRadius', 'arcDx', 'arcDy'];
  /* text padding: every bare number gets px ("5 10" → "5px 10px") */
  const padCss = (v) => String(v == null ? '' : v).trim().split(/\s+/).filter(Boolean).map((t) => (/^-?[\d.]+$/.test(t) ? t + 'px' : t)).join(' ');
  const TX_STR = ['text', 'x', 'y', 'font', 'size', 'weight', 'color', 'shadow', 'boxShadow', 'bg', 'radius', 'pad', 'align'], TX_NUM = ['dx', 'dy', 'rotate'];
  const TK_NUM = ['tickStep', 'tickLen', 'tickMinorLen', 'tickWidth', 'tickMinorWidth', 'tickGap', 'tickHideStart', 'tickHideEnd'];
  const tkNum = (v, d) => { const x = parseFloat(v); return isNaN(x) ? d : x; };
  /* how far from the arc (outwards / inwards) the ticks reach */
  function tickExt(c) {
    /* ticks are decoration only: their size, gap and position no longer change the size or the fit of the arc (or of the object box) */
    return { out: 0, in: 0 };
  }
  /* arc bounds (circle center = [0,0]): angles from a0 by S degrees, radius r, ext = half of the thumb / thickness */
  function arcBounds(a0, S, r, ext, tk) {
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    const add = (x, y) => { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; };
    const R2 = Math.PI / 180, rr = [r + Math.max(ext, tk.out), Math.max(0, r - Math.max(ext, tk.in))];
    for (let a = 0; a <= S + 0.001; a += 2) { const A = (a0 + Math.min(a, S)) * R2; rr.forEach((q) => add(q * Math.sin(A), -q * Math.cos(A))); }
    [0, S].forEach((a) => { const A = (a0 + a) * R2, x = r * Math.sin(A), y = -r * Math.cos(A); add(x - ext, y - ext); add(x + ext, y + ext); });
    return { x0, x1, y0, y1 };
  }
  const SL_ST = ['track', 'progress', 'thumb', 'icon', 'iconColor'];
  let IN_EDITOR = false; /* buildConfig is currently building the preview in the editor (countdown actions are not executed there) */
  /* countdown: only the timer (timer.*) and the fill direction */
  function cdCfg(d, e) {
    const r = {}, en = d.entity || (/^timer\./.test(e || '') ? e : ''); if (en) r.entity = en;
    if (d.up) r.up = true;
    return r;
  }
  /* entity used to evaluate the object states; the countdown is driven by its own timer, not by the card entity */
  function ostEntity(o, ent) {
    const d = o && o.kind === 'slider' && o.slider && o.slider.cd;
    if (d) { const e = d.entity || (/^timer\./.test(o.entity || ent || '') ? (o.entity || ent) : ''); if (e) return e; }
    return o.entity || ent || '';
  }
  /* slider state = only the difference from the base (null = the value is cancelled in the state) */
  const slMerge = (base, ov) => { const r = Object.assign({}, base); Object.keys(ov || {}).forEach((k) => { if (ov[k] === null) delete r[k]; else r[k] = ov[k]; }); return r; };
  /* element configuration + changes from the active states (the first state in the list has priority); stActive = list of indexes of the active states from the template */
  const stEff = (c) => {
    if (!c || !Array.isArray(c.states) || !c.states.length) return c || {};
    const ix = String(c.stActive == null ? '' : c.stActive).split(',').filter((x) => x !== '').map(Number);
    const o = Object.assign({}, c); delete o.states; delete o.stActive;
    ix.slice().reverse().forEach((i) => { const d = c.states[i]; if (!d || typeof d !== 'object') return; Object.keys(d).forEach((k) => { if (d[k] === null) delete o[k]; else o[k] = d[k]; }); });
    return o;
  };
  /* difference of two slider configurations by keys (styles by parts); null = the key is cancelled */
  function slDiff(a, b) {
    const out = {};
    new Set([...Object.keys(a), ...Object.keys(b)]).forEach((k) => {
      if (k === 'type' || k === 'states' || k === 'stActive') return;
      if (k === 'styles') {
        const sa = a.styles || {}, sb = b.styles || {}, d = {};
        new Set([...Object.keys(sa), ...Object.keys(sb)]).forEach((p) => { if (JSON.stringify(sa[p]) !== JSON.stringify(sb[p])) d[p] = sb[p] === undefined ? [] : sb[p]; });
        if (Object.keys(d).length) out.styles = d;
      } else if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) out[k] = b[k] === undefined ? null : b[k];
    });
    return out;
  }
  /* slider configuration + its states: each state carries only the changed parts, the active states are chosen by a template according to the entity state */
  function sliderCard(o, ent) {
    const c = sliderCfg(o, ent, o.slider || {});
    const sts = objStates(o).filter((x) => x.slider && Object.keys(x.slider).length);
    if (sts.length) {
      c.states = sts.map((x) => slDiff(c, sliderCfg(o, ent, slMerge(o.slider || {}, x.slider))));
      c.stActive = deepTpl(`[[[ ${ostHead(ostEid)}${stateJs(sts.map((x) => ({ state: x.state })))}const ix = []; S.forEach((x, i) => { if (m(x.state)) ix.push(i); }); return ix.join(','); ]]]`);
    }
    return c;
  }
  function sliderCfg(o, ent, s) {
    const e = o.entity || ent;
    const c = { type: 'custom:mcd2-slider' };
    if (o.id) c.oid = o.id; /* object ID: the live value is published to templates as slider.<id> */
    if (e) c.entity = e;
    if (s.attribute) c.attribute = s.attribute; else if (s.mode) c.mode = s.mode;
    ['zeroOp', 'opFrom', 'opTo', 'opVFrom', 'opVTo'].forEach((k) => { const x = parseFloat(String(s[k] == null ? '' : s[k]).replace(',', '.')); if (!isNaN(x)) c[k] = x; });
    if (s.shape === 'arc') {
      c.shape = 'arc';
      ARC_NUM.forEach((k) => { const x = parseFloat(s[k]); if (!isNaN(x)) c[k] = x; });
      if (s.arcCap === 'butt') c.arcCap = 'butt';
      if (s.progCap === 'butt' || s.progCap === 'round') c.progCap = s.progCap;
      if (s.cd) c.thumbPos = 'start'; /* countdown: the thumb is always at the start of the rounding */
      else if (s.thumbPos === 'center' || s.thumbPos === 'start') c.thumbPos = s.thumbPos;
      if (s.centerValue) c.centerValue = true;
    } else if (s.vertical) c.vertical = true;
    if (s.unit !== undefined && s.unit !== null) c.unit = String(s.unit);
    if (Array.isArray(s.texts)) {
      /* a template in the text is evaluated by the parent card (with ITS entity) – it is bound to the entity of the slider (own or inherited from the group), so "entity" means the slider's entity */
      const se = ostEntity(o, ent), bindEnt = (t) => { const m = /^\s*\[\[\[([\s\S]*)\]\]\]\s*$/.exec(t); if (!m || !se) return t; let b = m[1].trim(); if (!/\breturn\b/.test(b)) b = 'return (' + b + ');'; return '[[[ var entity = states[' + JSON.stringify(se) + ']; ' + b + ' ]]]'; };
      const L = s.texts.filter((it) => it && typeof it === 'object').map((it) => {
        const r = {};
        TX_STR.forEach((k) => { if (it[k] !== undefined && it[k] !== null && it[k] !== '') r[k] = k === 'text' ? bindEnt(String(it[k])) : String(it[k]); });
        TX_NUM.forEach((k) => { const x = parseFloat(it[k]); if (!isNaN(x) && x) r[k] = x; });
        return r;
      }).filter((r) => Object.keys(r).length);
      if (L.length) c.texts = L;
    }
    if (s.ticks) {
      c.ticks = true;
      TK_NUM.forEach((k) => { const x = parseFloat(s[k]); if (!isNaN(x)) c[k] = x; });
      if (s.tickColor) c.tickColor = String(s.tickColor);
      if (s.tickPos && s.tickPos !== 'out') c.tickPos = String(s.tickPos);
      if (s.tickNoMinor) c.tickMinor = false;
    }
    if (s.flipped) c.flipped = true;
    if (s.inverse) c.inverse = true;
    ['min', 'max'].forEach((k) => { if (s[k] !== undefined && s[k] !== '' && !isNaN(+s[k])) c[k] = +s[k]; });
    if (s.step !== undefined && s.step !== '' && !isNaN(+s.step)) c.step = String(s.step);
    if (s.showValue) c.showValue = true;
    if (s.bubble) c.bubble = true;
    if (s.swipe) c.swipe = true;
    if (s.label) c.label = s.label;
    if (s.allowTapping === false) c.allowTapping = false;
    if (s.intermediate) c.intermediate = true;
    if (s.colorFromEntity) c.colorFromEntity = true;
    const auto = !s.colorTrack || s.colorTrack === 'auto';
    const ct = s.colorTrack === 'on' || s.colorTrack === 'off' ? s.colorTrack === 'on' : (!s.attribute && (s.mode === 'rgb' || SL_COLOR_MODES.includes(s.mode)));
    if (s.colorTrack === 'on' || (auto && ct && s.mode !== 'rgb')) c.colorTrack = true; else if (s.colorTrack === 'off') c.colorTrack = false;
    const R = s.radius !== undefined && s.radius !== '' ? bareLen(s.radius) : '';
    /* slider states: track color, fill, thumb, icon and its color (templates are evaluated by the entity state) */
    const stl = objStates(o).filter((x) => SL_ST.some((k) => ostSet(x, k)));
    const tpl = (k, base) => {
      const list = stl.filter((x) => ostSet(x, k));
      if (!list.length) return base;
      return deepTpl(`[[[ ${ostHead(ostEid)}${stateJs(list)}return c.${k} || ${jsLit(base || '')}; ]]]`);
    };
    /* ends of a straight slider: rounded (pill) / square, independently for the track and the fill; empty = by "Rounding" */
    const CAPR = { round: '999px', butt: '0px' }, RT = !c.shape || c.shape !== 'arc' ? (CAPR[s.capTrack] !== undefined ? CAPR[s.capTrack] : R) : R, RP = !c.shape || c.shape !== 'arc' ? CAPR[s.capProg] : undefined;
    const sty = {
      card: cssList({ width: '100%', height: '100%', background: 'none', 'box-shadow': 'none', border: 'none', 'border-radius': RT }),
      container: cssList({ 'border-radius': RT }),
      track: cssList({ background: ct ? '' : tpl('track', s.track), 'border-radius': RT }),
      progress: cssList({ background: ct ? '' : tpl('progress', s.progress), 'border-radius': RP }),
      thumb: cssList({ background: tpl('thumb', s.thumb) }),
    };
    if (s.shadow !== undefined && String(s.shadow).trim() !== '') c.shadow = String(s.shadow).trim(); /* shadow following the actual slider shape (drop-shadow), not the object rectangle */
    const tic = tpl('icon', s.thumbIcon ? String(s.thumbIcon) : '');
    if (tic) c.thumb_icon = tic;
    const icol = tpl('iconColor', s.iconColor);
    if (icol) (sty.icon = sty.icon || []).push({ color: String(icol) });
    Object.keys(SL_X).forEach((k) => {
      if (k === 'iconColor' || k === 'shadow' || s[k] === undefined || s[k] === '' || s[k] === null) return;
      const [part, prop, len] = SL_X[k];
      (sty[part] = sty[part] || []).push({ [prop]: len ? bareLen(s[k]) : String(s[k]) });
    });
    /* thumb border (width, style, color; the color may be a gradient) and the strip border */
    { const W = s.thumbBorderW !== undefined && s.thumbBorderW !== '' ? bareLen(s.thumbBorderW) : '', S = s.thumbBorderS || '', C = s.thumbBorderC ? String(s.thumbBorderC) : '';
      if (W || S || C) {
        const th = (sty.thumb = (sty.thumb || []).filter((x) => !('border' in x)));
        if (/gradient\(/i.test(C) && W) {
          const g0 = typeof s.thumb === 'string' && s.thumb.trim() && !/\[\[\[/.test(s.thumb) ? s.thumb.trim() : '#fff';
          const layer = /gradient\(/i.test(g0) ? g0 : `linear-gradient(${g0}, ${g0})`;
          sty.thumb = th.filter((x) => !('background' in x)); sty.thumb.push({ 'border-width': W }, { 'border-style': 'solid' }, { 'border-color': 'transparent' }, { background: `${layer} padding-box, ${C} border-box` });
        } else { if (W) th.push({ 'border-width': W }); if (W || S) th.push({ 'border-style': S || 'solid' }); if (C) th.push({ 'border-color': C }); }
      } }
    { const W = parseFloat(s.trackBorderW); if (W > 0) c.trackBorder = { w: String(W), s: s.trackBorderS || '', c: s.trackBorderC ? String(s.trackBorderC) : '' }; }
    c.styles = {};
    Object.keys(sty).forEach((k) => { if (sty[k].length) c.styles[k] = sty[k]; });
    if (s.cd) {
      c.countdown = cdCfg(s.cd, e);
      ['entity', 'attribute', 'mode', 'min', 'max', 'step', 'swipe', 'intermediate', 'showValue', 'bubble', 'allowTapping', 'colorFromEntity'].forEach((k) => { delete c[k]; });
    }
    return c;
  }
  const SL_KNOWN = ['type', 'oid', 'shadow', 'entity', 'attribute', 'mode', 'vertical', 'flipped', 'inverse', 'min', 'max', 'step', 'showValue', 'bubble', 'swipe', 'label', 'allowTapping', 'intermediate', 'colorTrack', 'colorFromEntity', 'thumb_icon', 'styles', 'shape', 'arcStart', 'arcEnd', 'arcWidth', 'arcRadius', 'arcDx', 'arcDy', 'arcCap', 'centerValue', 'unit', 'ticks', 'tickStep', 'tickLen', 'tickMinorLen', 'tickWidth', 'tickMinorWidth', 'tickGap', 'tickHideStart', 'tickHideEnd', 'tickColor', 'tickPos', 'tickMinor', 'texts', 'trackBorder'];
  const SL_STY = { card: ['width', 'height', 'background', 'box-shadow', 'border', 'border-radius'], container: ['border-radius', 'overflow', 'box-shadow'], track: ['background', 'border-radius'], progress: ['background'], thumb: ['background', 'width', 'height', 'border-radius', 'border', 'box-shadow'], icon: ['color', '--mdc-icon-size'], label: ['font-family', 'font-size', 'color', 'font-weight', 'text-shadow'], bubble: ['font-family', 'font-size', 'color', 'font-weight', 'background'] };
  /* back from my-slider-v2 to the Slider object; if the card contains something the editor does not know, it returns null (the embedded card stays) */
  function sliderFromCard(card) {
    if (Object.keys(card).some((k) => !SL_KNOWN.includes(k))) return null;
    const st = {};
    const sy = isObj(card.styles) ? card.styles : {};
    for (const k of Object.keys(sy)) {
      if (!SL_STY[k]) return null;
      st[k] = {};
      const l = sy[k];
      if (Array.isArray(l)) l.forEach((it) => { if (isObj(it)) Object.keys(it).forEach((p) => { st[k][p] = String(it[p]); }); });
      else if (isObj(l)) Object.keys(l).forEach((p) => { st[k][p] = String(l[p]); });
      else return null;
      if (Object.keys(st[k]).some((p) => !SL_STY[k].includes(p))) return null;
    }
    const cd = st.card || {};
    if ((cd.width && cd.width !== '100%') || (cd.height && cd.height !== '100%')) return null;
    if (['background', 'box-shadow', 'border'].some((p) => cd[p] && cd[p] !== 'none')) return null;
    const s = {};
    if (card.attribute) s.attribute = String(card.attribute); else if (card.mode) s.mode = String(card.mode);
    ['vertical', 'flipped', 'inverse', 'showValue', 'bubble', 'swipe', 'intermediate', 'colorFromEntity'].forEach((k) => { if (card[k] === true) s[k] = true; });
    if (card.shape === 'arc') {
      s.shape = 'arc'; delete s.vertical;
      ARC_NUM.forEach((k) => { if (card[k] !== undefined && card[k] !== null && card[k] !== '') s[k] = String(card[k]); });
      if (card.arcCap === 'butt') s.arcCap = 'butt';
      if (card.centerValue === true) s.centerValue = true;
    }
    if (typeof card.unit === 'string') s.unit = card.unit;
    if (card.texts !== undefined) {
      if (!Array.isArray(card.texts) || card.texts.some((it) => !isObj(it) || Object.keys(it).some((k) => !TX_STR.includes(k) && !TX_NUM.includes(k)))) return null;
      s.texts = card.texts.map((it) => { const r = {}; Object.keys(it).forEach((k) => { r[k] = String(it[k]); }); return r; });
    }
    if (card.ticks === true) {
      s.ticks = true;
      TK_NUM.forEach((k) => { if (card[k] !== undefined && card[k] !== null && card[k] !== '') s[k] = String(card[k]); });
      if (typeof card.tickColor === 'string') s.tickColor = card.tickColor;
      if (typeof card.tickPos === 'string') s.tickPos = card.tickPos;
      if (card.tickMinor === false) s.tickNoMinor = true;
    }
    if (card.allowTapping === false) s.allowTapping = false;
    ['min', 'max', 'step'].forEach((k) => { if (card[k] !== undefined && card[k] !== null && card[k] !== '') s[k] = String(card[k]); });
    if (card.label && typeof card.label === 'string') s.label = card.label; else if (card.label) return null;
    if (card.colorTrack === true) s.colorTrack = (!card.attribute && SL_COLOR_MODES.includes(card.mode)) ? '' : 'on';
    else if (card.colorTrack === false) s.colorTrack = 'off';
    if (!s.colorTrack) delete s.colorTrack;
    const rad = cd['border-radius'] || (st.container || {})['border-radius'] || (st.track || {})['border-radius'];
    if (rad) s.radius = rad;
    if ((st.track || {}).background) s.track = st.track.background;
    if ((st.progress || {}).background) s.progress = st.progress.background;
    if ((st.thumb || {}).background) s.thumb = st.thumb.background;
    if (card.thumb_icon) s.thumbIcon = String(card.thumb_icon);
    if (card.shadow) s.shadow = String(card.shadow);
    Object.keys(SL_X).forEach((k) => { const v = (st[SL_X[k][0]] || {})[SL_X[k][1]]; if (v !== undefined && v !== '') s[k] = v; });
    return s;
  }

  /* icon states → JS template (button-card evaluates it on every entity change) */
  const encTpl = (str) => str.replace(/\[\[\[/g, '\\u005b\\u005b\\u005b').replace(/\]\]\]/g, '\\u005d\\u005d\\u005d');
  const iconStates = (o) => (Array.isArray(o.istates) ? o.istates.filter((x) => x && String(x.state || '').trim() !== '') : []);
  const stateJs = (list) => `const S = ${encTpl(JSON.stringify(list, (k, v) => (k === 'thSpec' || k === '__pk' ? undefined : v)))}; const st = entity ? String(entity.state) : ''; `
    + `const m = (x) => { x = String(x == null ? '' : x).trim(); if (!x) return false; if (x === '@hover') return !!(this && this._hovHas && this._hovHas(${JSON.stringify(ostOid)})); if (x === '@press') return !!(this && this._prHas && this._prHas(${JSON.stringify(ostOid)})); if (x.slice(0, 4) === '@tap') return !!(this && this._tpHas && this._tpHas(${JSON.stringify(ostOid)}, +x.slice(5) || 400)); if (x.slice(0, 3) === '\\u005b\\u005b\\u005b' && x.slice(-3) === '\\u005d\\u005d\\u005d') { try { let b = x.slice(3, -3).trim(); if (!/\\breturn\\b/.test(b)) b = 'return (' + b + ');'; return !!(new Function('entity', 'states', 'hass', 'state', b))(entity, states, hass, entity ? entity.state : undefined); } catch (e) { return false; } } return !!entity && String(entity.state).toLowerCase() === x.toLowerCase(); }; `
    + `let c = {}; S.slice().reverse().forEach((x) => { if (m(x.state)) c = Object.assign(c, x, x.css ? { css: Object.assign({}, c.css, x.css) } : {}); }); `;
  /* templates in the configuration of a nested card are evaluated by button-card already at the parent (with its entity) – so we wrap them so that the nested card evaluates them */
  let nestDepth = 0;
  const wrapTpl = (t) => `[[[ return ${encTpl(JSON.stringify(t))}; ]]]`;
  const unwrapTpl1 = (t) => { const m = /^\s*\[\[\[ return ("(?:[^"\\]|\\.)*"); \]\]\]\s*$/.exec(String(t || '')); if (!m) return t; try { return JSON.parse(m[1]); } catch (e) { return t; } };
  const unwrapTpl = (t) => { for (let i = 0; i < 8; i++) { const u = unwrapTpl1(t); if (u === t) break; t = u; } return t; };
  /* PFX: the glass / edge light layers of the object being built; the first template that deepTpl gets while PFX is set is wrapped so that it returns the layers + its own result (PFXU = it happened) */
  let PFX = null, PFXU = false;
  const deepTpl = (t) => { if (PFX && !PFXU && /^\s*\[\[\[/.test(t)) { const P = PFX(); if (P) { PFXU = true; const inner = t.replace(/^\s*\[\[\[/, '').replace(/\]\]\]\s*$/, ''), body = /\breturn\b/.test(inner) ? inner : 'return (' + inner + ');'; t = '[[[ const __c = (() => { ' + body + ' })(); return ' + JSON.stringify(P) + ' + (__c == null ? \'\' : __c); ]]]'; } } for (let i = 0; i < nestDepth; i++) t = wrapTpl(t); return t; }; /* one layer per nesting level: every parent card evaluates the nested configuration once (a group in a group / a page of Tabs needs two or more) */
  function iconStatesContent(o, size) {
    const list = iconStates(o);
    const used = {}; [o.anim, ...list.map((x) => x.anim)].forEach((k) => { if (ANIMS[k]) used[k] = ANIMS[k]; });
    const baseA = ANIMS[o.anim];
    const baseDur = baseA && o.anim_dur !== undefined && o.anim_dur !== '' && +o.anim_dur > 0 ? +o.anim_dur : null;
    return deepTpl(`[[[ ${stateJs(list)}const AN = ${JSON.stringify(used)}; const base = ${JSON.stringify(baseA ? o.anim : '')}; const act = ${JSON.stringify(o.anim_when === 'active')}; const off = ${JSON.stringify(ANIM_OFF)}; `
      + `let an = c.anim !== undefined && c.anim !== '' ? c.anim : ((base && (!act || (entity && !off.includes(String(entity.state))))) ? base : ''); if (an === 'none') an = ''; `
      + `let sty = ${JSON.stringify('--mdc-icon-size:' + size + ';display:flex')}; if (c.icon) sty += ';color:' + String(c.icon).replace(/["<>;{}]/g, ''); let pre = ''; `
      + `if (an && AN[an]) { const A = AN[an]; const d = (an === base && ${JSON.stringify(baseDur)}) ? ${JSON.stringify(baseDur)} : A.dur; pre = '<style>@keyframes bcd-' + an + '{' + A.kf + '}</style>'; sty += ';animation:bcd-' + an + ' ' + d + 's ' + A.ease + ' infinite;transform-origin:' + (A.origin || 'center'); } `
      + `return pre + '<ha-icon icon="' + String(c.mdi || ${JSON.stringify(o.icon || 'mdi:help')}).replace(/["<>]/g, '') + '" style="' + sty + '"></ha-icon>'; ]]]`);
  }
  function iconBgTemplate(o) {
    const list = iconStates(o).filter((x) => x.bg);
    if (!list.length) return null;
    const fb = (o.css && (o.css.background || o.css['background-color'])) || 'transparent';
    return deepTpl(`[[[ ${stateJs(iconStates(o))}return c.bg || ${JSON.stringify(fb)}; ]]]`);
  }

  /* ───── custom states of the other objects (rectangle, text, image, embedded card) ─────
     state = { state, css:{…changed properties…}, text, src, fit, textRot } – only the difference from the base is stored */
  const OST_KINDS = ['box', 'circle', 'text', 'image', 'card', 'icon', 'buttons', 'slider', 'group', 'select', 'lyrics', 'graph', 'gauge', 'camera', 'ticker', 'switch', 'keypad', 'shape'];
  const OST_LEG = { bg: 'background', color: 'color', opacity: 'opacity', shadow: 'box-shadow', tshadow: 'text-shadow' };
  const OST_CONTENT = ['text', 'src', 'fit', 'textRot', 'icon', 'icon_size', 'icon_shadow', 'icon_stroke', 'anim', 'anim_dur', 'anim_when'];
  const ostSet = (x, k) => x[k] !== undefined && String(x[k]).trim() !== '';
  function objStates(o) {
    if (!OST_KINDS.includes(o.kind)) return [];
    /* old icon states (istates: bg / icon color / other icon / animation) are converted to the new shape */
    if (Array.isArray(o.istates)) {
      const mig = o.istates.filter(Boolean).map((x) => { const n = { state: x.state }; const css = {}; if (x.bg) css.background = x.bg; if (x.icon) css.color = x.icon; if (Object.keys(css).length) n.css = css; if (x.mdi) n.icon = x.mdi; if (x.anim) n.anim = x.anim; return n; });
      o.ostates = (Array.isArray(o.ostates) ? o.ostates : []).concat(mig); delete o.istates;
    }
    if (!Array.isArray(o.ostates)) return [];
    /* old slider states (track / progress / thumb / icon / iconColor directly in the state) → the same shape as the slider settings: x.slider = { … } */
    if (o.kind === 'slider') o.ostates.forEach((x) => { if (!x) return; const LG = { track: 'track', progress: 'progress', thumb: 'thumb', icon: 'thumbIcon', iconColor: 'iconColor' }; Object.keys(LG).forEach((k) => { if (x[k] !== undefined) { if (String(x[k]).trim() !== '') (x.slider = x.slider || {})[LG[k]] = x[k]; delete x[k]; } }); });
    o.ostates.forEach((x) => { if (!x) return; Object.keys(OST_LEG).forEach((k) => { if (x[k] !== undefined) { if (String(x[k]).trim() !== '') (x.css = x.css || {})[OST_LEG[k]] = x[k]; delete x[k]; } }); });
    return o.ostates.filter((x) => x && String(x.state || '').trim() !== '');
  }
  /* entity used to evaluate the object states (own or inherited) – looked up directly in hass.states, so it also works in nested cards */
  let ostEid = '', ostOid = ''; /* ostOid = ID of the object whose states are being assembled (for the "mouse over object" state) */
  const ostHead = (eid) => `var entity = ${eid ? `states[${JSON.stringify(eid)}]` : 'undefined'}; `;
  const jsLit = (v) => encTpl(JSON.stringify(String(v)));

  /* image: the height is derived from the width by the real aspect ratio (unless a manual height is on) */
  function imgAutoH(o) {
    if (o.kind !== 'image' || o.manualH || !(o.ratio > 0) || (o.css && o.css['aspect-ratio'])) return false;
    const w = parseFloat(o.css.width);
    if (!/^\s*[\d.]+(px)?\s*$/.test(String(o.css.width || '')) || !(w > 0)) return false;
    const nh = Math.max(1, Math.round(w * o.ratio)) + 'px';
    if (o.css.height === nh) return false;
    o.css.height = nh; return true;
  }

  /* the main card ripple is always below all objects (also below an object with z-index 0): the card forms its own stacking context and the ripple gets a negative z-index */
  const RIP_RULE = 'ha-card{isolation:isolate}ha-ripple{z-index:-1 !important}';
  const RIP_OLD = 'ha-ripple{z-index:0 !important}';

  /* Glass lens (Rectangle, Image): the element mcd2-lens is put into the object (it is absolutely positioned with z-index -1: above the background of the object, below its text / picture) */
  let LM = null; /* fit / position of the picture of the Image object being built (set by the Image builder, read by lensTag right after) */
  function lensTag(o) {
    if ((o.kind !== 'box' && o.kind !== 'circle' && o.kind !== 'image' && o.kind !== 'icon' && o.kind !== 'shape') || !isObj(o.lens)) return '';
    { const L0 = o.lens; if (L0.v === 2 ? !Object.keys(L0).some((k) => k !== 'v' && L0[k] !== '' && L0[k] !== undefined && L0[k] !== false) : !L0.on) return ''; } /* Glass v2 works without 'on' (blur / colors); 'on' = the magnification */
    /* Glass (v = 2): one block = blur / colors of everything under the object + optional magnification of the pictures under it + highlights. A lens saved before (no v) keeps its old defaults (150 % / 60 %) and its blur only blurs the magnified copy. */
    const L = o.lens, c = { v: L.v, on: L.on, all: L.all, fl: L.flare ? 1 : undefined, fa: L.flareAmt, fz: L.flareSize, z: L.zoom, b: L.bulge, es: L.edge, ed: L.edgeDist, bl: L.blur, br: L.bri, ct: L.con, sa: L.sat, hu: L.hue, tc: L.tint, ta: L.tintAmt, la: L.light, ls: L.shine, r: o.css && o.css['border-radius'] };
    if (L.v !== 2) { if (c.z === undefined || c.z === '') c.z = 150; if (c.b === undefined || c.b === '') c.b = 60; }
    if (o.kind === 'image' && L.v === 2 && LM && o.src && !/\[\[\[/.test(o.src)) { c.mu = o.src; c.ms = LM.sz; c.mp = LM.pos; }
    /* Icon: when the background of the object is completely transparent the glass has the shape of the glyph (mcd2-lens reads its path from the ha-icon next to it), otherwise the shape of the whole object */
    if (o.kind === 'icon') { const cs0 = o.css || {}, bgv = String(cs0.background !== undefined && cs0.background !== '' ? cs0.background : (cs0['background-color'] || '')).trim().toLowerCase(), bgi = String(cs0['background-image'] || '').trim().toLowerCase(); if ((bgv === '' || bgv === 'transparent' || bgv === 'none' || /^rgba?\([^)]*[,\/]\s*0*(\.0*)?\s*\)$/.test(bgv)) && (bgi === '' || bgi === 'none')) c.gi = 1; }
    /* an SVG object: the glass has the shape of the drawn outline (the same mask as the Background filter of an SVG had) */
    if (o.kind === 'shape' && isObj(o.shp) && o.shp.d) { const S = o.shp, vw = +S.vw > 0 ? +S.vw : 100, vh = +S.vh > 0 ? +S.vh : 100; const svgm = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" preserveAspectRatio="${S.keep ? 'xMidYMid meet' : 'none'}"><path d="${String(S.d).replace(/["<>]/g, '')}" fill="#000" fill-rule="${S.eo === false ? 'nonzero' : 'evenodd'}"/></svg>`; c.mm = `url("data:image/svg+xml,${encodeURIComponent(svgm).replace(/'/g, '%27')}") center / ${S.keep ? 'contain' : '100% 100%'} no-repeat`; }
    /* the INSET shadows of the object (box-shadow) are repeated on top of the glass: the glass lies over the background of the object (where an inset shadow is drawn) and would hide it */
    { const bs = String((o.css && o.css['box-shadow']) || ''), ps = []; let dp = 0, cur = ''; for (const ch of bs) { if (ch === '(') dp++; else if (ch === ')') dp--; if (ch === ',' && dp === 0) { ps.push(cur); cur = ''; } else cur += ch; } ps.push(cur);
      const ins = ps.map((s) => s.trim()).filter((s) => /^inset\b|\binset\s*$|\binset\b/.test(s)).join(', ').replace(/["';<>{}\\]/g, ''); if (ins) c.is = ins; }
    Object.keys(c).forEach((k) => { if (c[k] === undefined || c[k] === '') delete c[k]; });
    return `<mcd2-lens data-c="${JSON.stringify(c).replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" style="position:absolute;left:0;top:0;width:100%;height:100%;z-index:-1;pointer-events:none"></mcd2-lens>`;
  }
  /* Edge light (o.rims = [{ off, w, color, op, blur, from, to, fade }]): rings lying INSIDE the object, like shadows several of them can be added. off = the distance from the edge, w = the thickness, op = opacity %, blur px,
     from / to = the arc in degrees (clockwise, 0 = top; 0 - 360 = the whole ring), fade = the soft ends of the arc in degrees. Each ring = an outer layer (the arc mask, the whole box so that a blur is not cut) + an inner ring (a border). */
  function rimTag(o) {
    if ((o.kind !== 'box' && o.kind !== 'circle' && o.kind !== 'image' && o.kind !== 'icon' && o.kind !== 'shape') || !Array.isArray(o.rims) || !o.rims.length) return '';
    const num = (v, d) => (v === undefined || v === null || v === '' || isNaN(+v) ? d : +v), cl = (s) => String(s == null ? '' : s).replace(/["';<>{}\\]/g, '').trim();
    if (o.kind === 'shape') { /* SVG: the ring follows the outline, inside it. SVG filter in px: the ring = the outline eroded by off, minus the outline eroded by off + w (feMorphology: the distance is measured by a square, so a diagonal edge gets a little thicker), coloured, blurred; the arc = the same conic mask as for a box */
      if (!isObj(o.shp) || !o.shp.d) return '';
      const S = o.shp, vw = +S.vw > 0 ? +S.vw : 100, vh = +S.vh > 0 ? +S.vh : 100, d = String(S.d).replace(/["<>]/g, '');
      return o.rims.map((r, i) => {
        if (!isObj(r)) return '';
        const off = Math.max(0, num(r.off, 0)), w = Math.max(0.5, num(r.w, 2)), op = Math.max(0, Math.min(100, num(r.op, 80))) / 100, bl = Math.max(0, num(r.blur, 0));
        const f = ((num(r.from, 0) % 360) + 360) % 360, to = ((num(r.to, 360) % 360) + 360) % 360; let span = ((to - f) + 360) % 360; if (span === 0) span = 360;
        const fd = Math.max(0, Math.min(span / 2, num(r.fade, 0))), col = cl(r.color) || 'rgba(255,255,255,1)', id = 'mcrim' + String(o.id || 'o').replace(/[^\w-]/g, '') + '_' + i;
        const mk = span < 360 ? `conic-gradient(from ${f}deg at 50% 50%,transparent 0deg,#000 ${fd}deg,#000 ${span - fd}deg,transparent ${span}deg,transparent 360deg)` : '';
        const e1 = off > 0 ? `<feMorphology in="SourceAlpha" operator="erode" radius="${off}" result="e1"/>` : '<feOffset in="SourceAlpha" result="e1"/>';
        const flt = `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">${e1}<feMorphology in="SourceAlpha" operator="erode" radius="${off + w}" result="e2"/><feComposite in="e1" in2="e2" operator="out" result="rg"/><feFlood style="flood-color:${col}" result="fc"/><feComposite in="fc" in2="rg" operator="in" result="rc"/>${bl ? `<feGaussianBlur in="rc" stdDeviation="${bl}"/>` : ''}</filter>`;
        return `<div style="position:absolute;left:0;top:0;width:100%;height:100%;z-index:1;pointer-events:none;opacity:${op}${mk ? ';-webkit-mask:' + mk + ';mask:' + mk : ''}"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" style="position:absolute;left:0;top:0;overflow:visible"><defs>${flt}</defs><g filter="url(#${id})"><svg width="100%" height="100%" viewBox="0 0 ${vw} ${vh}" preserveAspectRatio="${S.keep ? 'xMidYMid meet' : 'none'}"><path d="${d}" fill="#000" fill-rule="${S.eo === false ? 'nonzero' : 'evenodd'}"/></svg></g></svg></div>`;
      }).join('');
    }
    const rr = cl(o.css && o.css['border-radius']) || '0', rpx = /^([\d.]+)px$/.exec(rr);
    return o.rims.map((r) => {
      if (!isObj(r)) return '';
      const off = Math.max(0, num(r.off, 0)), w = Math.max(0.5, num(r.w, 2)), op = Math.max(0, Math.min(100, num(r.op, 80))) / 100, bl = Math.max(0, num(r.blur, 0));
      const f = ((num(r.from, 0) % 360) + 360) % 360, to = ((num(r.to, 360) % 360) + 360) % 360; let span = ((to - f) + 360) % 360; if (span === 0) span = 360;
      const fd = Math.max(0, Math.min(span / 2, num(r.fade, 0))), col = cl(r.color) || 'rgba(255,255,255,1)', rad = rpx ? Math.max(0, +rpx[1] - off) + 'px' : rr;
      const mk = span < 360 ? `conic-gradient(from ${f}deg at 50% 50%,transparent 0deg,#000 ${fd}deg,#000 ${span - fd}deg,transparent ${span}deg,transparent 360deg)` : '';
      return `<div style="position:absolute;left:0;top:0;width:100%;height:100%;z-index:-1;pointer-events:none${mk ? ';-webkit-mask:' + mk + ';mask:' + mk : ''}"><div style="position:absolute;left:${off}px;top:${off}px;right:${off}px;bottom:${off}px;box-sizing:border-box;border:${w}px solid ${col};border-radius:${rad};opacity:${op}${bl ? ';filter:blur(' + bl + 'px)' : ''}"></div></div>`;
    }).join('');
  }
  /* Liquid (Image object, the block *Liquid*): o.liq = { entity, attr, min, max, color, opacity, shade, fill, waveAmp, waveLen, waveSpeed, shp: { d, vw, vh, keep, eo }, soft }. The element mcd2-liquid lies under the glass (z-index -2: lens and edge light are -1, the picture is above all of them),
     takes the level from the entity itself (it finds the hass of its magic-cards) and is cut to the drawn shape (an SVG mask, its edge blurred by soft px). */
  function liqTag(o) {
    if (o.kind !== 'image' || !isObj(o.liq) || !Object.keys(o.liq).length) return '';
    const L = o.liq, c = { o: o.id }, e = L.entity || o.entity, num = (v) => { const x = parseFloat(String(v == null ? '' : v).replace(',', '.')); return isNaN(x) ? undefined : x; };
    if (e) c.e = String(e); if (L.attr) c.at = String(L.attr);
    [['min', 'mn'], ['max', 'mx'], ['opacity', 'op'], ['shade', 'sh'], ['fill', 'fs'], ['waveAmp', 'wa'], ['waveLen', 'wl'], ['waveSpeed', 'ws'], ['soft', 'es'], ['surfLight', 'sl'], ['surfD0', 'd0'], ['surfD1', 'd1']].forEach(([k, kk]) => { const x = num(L[k]); if (x !== undefined) c[kk] = x; });
    if (L.color) c.col = String(L.color).replace(/["<>]/g, '');
    if (L.animEd) c.ae = 1; /* animate also in the editor (otherwise the editor shows a still picture) */
    /* more colors = a gradient from the surface down (cols); older saved configs have color3 (middle) and color2 (bottom) */
    { const ex = (Array.isArray(L.cols) ? L.cols : [L.color3, L.color2]).filter((x) => x && String(x).trim()).map((x) => String(x).replace(/["<>]/g, '')); if (ex.length) { c.cs = ex; if (L.gradFixed) c.gf = 1; } }
    if (isObj(L.shp) && L.shp.d) c.sp = { d: String(L.shp.d).replace(/["<>]/g, ''), vw: +L.shp.vw > 0 ? +L.shp.vw : 100, vh: +L.shp.vh > 0 ? +L.shp.vh : 100, keep: L.shp.keep ? 1 : 0, eo: L.shp.eo === false ? 0 : 1 };
    return `<mcd2-liquid data-c="${JSON.stringify(c).replace(/&/g, '&amp;').replace(/"/g, '&quot;')}" style="position:absolute;left:0;top:0;width:100%;height:100%;z-index:-2;pointer-events:none;display:block"></mcd2-liquid>`;
  }
  function contentHtml(o) { return contentHtml0(o); }
  /* the content of one version of the object (the base or one object state): the glass / edge-light layers + the content; with a template content the layers are put in front of its result (PFX, see deepTpl) */
  function contentHtmlBase(o) {
    if (!['box', 'circle', 'icon', 'image', 'shape'].includes(o.kind) || !((isObj(o.lens) && Object.keys(o.lens).length) || (Array.isArray(o.rims) && o.rims.length) || (o.kind === 'image' && isObj(o.liq) && Object.keys(o.liq).length))) return contentHtmlBase0(o);
    const prev = PFX, prevU = PFXU; PFX = () => liqTag(o) + lensTag(o) + rimTag(o); PFXU = false; let h0, used; try { h0 = contentHtmlBase0(o); used = PFXU; } finally { PFX = prev; PFXU = prevU; }
    const lt = used ? '' : liqTag(o) + lensTag(o) + rimTag(o);
    if (!lt || /^\s*\[\[\[/.test(h0)) return h0; /* a template that did not go through deepTpl: no layers */
    if (o.kind === 'shape' && isObj(o.lens) && o.lens.ho) { /* SVG: only the glass in its shape; the drawn SVG itself is hidden by a mask (the inside of the outline is cut out) so that its shadow, which lies outside the shape, still shows */
      const S = isObj(o.shp) ? o.shp : {}; let msk = 'opacity:0';
      if (S.d) { const vw = +S.vw > 0 ? +S.vw : 100, vh = +S.vh > 0 ? +S.vh : 100, sv = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" preserveAspectRatio="${S.keep ? 'xMidYMid meet' : 'none'}"><path d="${String(S.d).replace(/["<>]/g, '')}" fill="#000" fill-rule="${S.eo === false ? 'nonzero' : 'evenodd'}"/></svg>`, u = `url('data:image/svg+xml,${encodeURIComponent(sv).replace(/'/g, '%27')}')`, sz = S.keep ? 'contain' : '100% 100%';
        msk = ['mask-image', '-webkit-mask-image'].map((k) => `${k}:${u},linear-gradient(#000,#000)`).join(';') + `;mask-size:${sz},300% 300%;-webkit-mask-size:${sz},300% 300%;mask-position:center,center;-webkit-mask-position:center,center;mask-repeat:no-repeat;-webkit-mask-repeat:no-repeat;mask-clip:no-clip;mask-composite:exclude;-webkit-mask-composite:xor`; }
      return lt + '<div style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;' + msk + '">' + h0 + '</div>'; }
    return lt + h0;
  }
  function contentHtml0(o) {
    const base = contentHtmlBase(o);
    const stGlass = (x) => (isObj(x.lens) && Object.keys(x.lens).length > 0) || Array.isArray(x.rims); /* the Glass / Edge light of a state */
    const list = objStates(o).filter((x) => OST_CONTENT.some((k) => ostSet(x, k)) || stGlass(x));
    if (!list.length || o.kind === 'card' || o.kind === 'buttons' || o.kind === 'slider') return base;
    /* content states: the content is generated in advance for every state, the template picks the last matching one (without wrapping – the entity is looked up directly) */
    const sv = nestDepth; nestDepth = 0;
    const b0 = contentHtmlBase(o);
    const vs = list.map((x) => { const v = Object.assign({}, o, { ostates: undefined }); OST_CONTENT.forEach((k) => { if (ostSet(x, k)) v[k] = x[k]; }); if (isObj(x.lens) && Object.keys(x.lens).length) v.lens = Object.assign({}, isObj(o.lens) ? o.lens : {}, x.lens); if (Array.isArray(x.rims)) v.rims = x.rims; return contentHtmlBase(v); });
    nestDepth = sv;
    const code = (html) => { const m = /^\s*\[\[\[([\s\S]*)\]\]\]\s*$/.exec(html); return m ? `(() => { ${/\breturn\b/.test(m[1]) ? m[1] : 'return (' + m[1] + ');'} })()` : jsLit(html); };
    return `[[[ ${ostHead(ostEid)}${stateJs(list)}let ix = -1; S.forEach((x, i) => { if (m(x.state)) ix = i; }); const V = [${vs.map(code).join(', ')}]; return ix >= 0 ? V[ix] : ${code(b0)}; ]]]`;
  }

  /* drop-shadow / inner shadow (SVG filter) and the outer border of the content of an icon or a shape: returns the filter CSS and the SVG definitions */
  function fxCss(o) {
      /* shadow: list "[inset] x y blur color"; the outer one is drawn with the drop-shadow filter (follows the icon shape, not the box), the inner (inset) with an SVG filter */
      const shl = splitTop(String(o.icon_shadow || '').replace(/["<>;{}]/g, '').trim()).map((x) => x.trim()).filter(Boolean);
      const ISH = /^(inset\s+)?(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?\s+([\d.]+)(?:px)?\s+(?:(-?[\d.]+)(?:px)?\s+)?(.+)$/i;
      const fl = [], defs = [];
      const hsh = (key) => { let hs = 0; for (let k = 0; k < key.length; k++) hs = (hs * 31 + key.charCodeAt(k)) | 0; return (hs >>> 0).toString(36); };
      shl.forEach((x, i) => {
        const m = ISH.exec(x); if (!m) return;
        const bl = (parseFloat(m[4]) || 0) / 2, sp = parseFloat(m[5]) || 0, col = m[6].trim();
        if (!m[1] && !sp) { fl.push(`drop-shadow(${m[2]}px ${m[3]}px ${m[4]}px ${col})`); return; }
        const id = 'mcdsh' + hsh((o.id || '') + '|' + x) + i;
        /* spread: the opaque part of the icon is enlarged (positive) or reduced (negative) before blurring; for an inner shadow it is the other way around relative to the icon */
        const mor = (op, r, inn, out) => (r ? `<feMorphology in="${inn}" operator="${op}" radius="${r}" result="${out}"/>` : `<feOffset in="${inn}" result="${out}"/>`);
        const hd = `<filter id="${id}" x="-100%" y="-100%" width="300%" height="300%" color-interpolation-filters="sRGB">`;
        if (m[1]) {
          defs.push(`${hd}<feComponentTransfer in="SourceAlpha" result="n"><feFuncA type="table" tableValues="1 0"/></feComponentTransfer>${mor(sp >= 0 ? 'dilate' : 'erode', Math.abs(sp), 'n', 'g')}<feGaussianBlur in="g" stdDeviation="${bl}"/><feOffset dx="${m[2]}" dy="${m[3]}" result="o"/><feFlood flood-color="${col}" result="c"/><feComposite in="c" in2="o" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="i"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="i"/></feMerge></filter>`);
          fl.unshift(`url(#${id})`);
        } else {
          defs.push(`${hd}${mor(sp > 0 ? 'dilate' : 'erode', Math.abs(sp), 'SourceAlpha', 'g')}<feGaussianBlur in="g" stdDeviation="${bl}"/><feOffset dx="${m[2]}" dy="${m[3]}" result="o"/><feFlood flood-color="${col}" result="c"/><feComposite in="c" in2="o" operator="in" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`);
          fl.push(`url(#${id})`);
        }
      });
      /* icon border: an enlarged silhouette of the icon filled with the border color is drawn below the icon (outer border, follows the icon shape) */
      { const mk = /^(-?[\d.]+)(?:px)?\s+(.+)$/.exec(String(o.icon_stroke || '').replace(/["<>;{}]/g, '').trim());
        if (mk && parseFloat(mk[1]) > 0) {
          const id = 'mcdstr' + hsh((o.id || '') + '|' + o.icon_stroke);
          defs.push(`<filter id="${id}" x="-100%" y="-100%" width="300%" height="300%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="${parseFloat(mk[1])}" result="d"/><feFlood flood-color="${mk[2].trim()}" result="c"/><feComposite in="c" in2="d" operator="in" result="s"/><feMerge><feMergeNode in="s"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`);
          fl.unshift(`url(#${id})`);
        } }
      const shd = fl.length ? ';filter:' + fl.join(' ') : '';
      const sdefs = defs.length ? `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${defs.join('')}</defs></svg>` : '';
    return { shd, sdefs };
  }

  function contentHtmlBase0(o) {
    if (o.kind === 'icon') {
      const size = cssVal((o.icon_size && bareLen(o.icon_size)) || Math.min(num(o.css.width, 24), num(o.css.height, 24)) + 'px');
      const { shd, sdefs } = fxCss(o);
      const base = (extra) => `${sdefs}<ha-icon icon="${attrEsc(o.icon || 'mdi:help')}" style="--mdc-icon-size:${size};display:flex${shd}${extra || ''}"></ha-icon>`;
      const A = ANIMS[o.anim];
      if (!A) return base('');
      const dur = o.anim_dur !== undefined && o.anim_dur !== '' && +o.anim_dur > 0 ? +o.anim_dur : A.dur;
      const withAnim = `<style>@keyframes bcd-${o.anim}{${A.kf}}</style>` + base(`;animation:bcd-${o.anim} ${dur}s ${A.ease} infinite;transform-origin:${A.origin || 'center'}`);
      /* animate only when the entity is active (not off / unavailable…) */
      if (o.anim_when === 'active') return deepTpl(`[[[ const off = ${JSON.stringify(ANIM_OFF)}; return (entity && !off.includes(String(entity.state))) ? ${JSON.stringify(withAnim)} : ${JSON.stringify(base(''))}; ]]]`);
      return withAnim;
    }
    if (o.kind === 'shape') {
      const S = isObj(o.shp) ? o.shp : {};
      if (!S.d) return IN_EDITOR ? '<div style="width:100%;height:100%;box-sizing:border-box;border:1px dashed rgba(255,255,255,.6);display:flex;align-items:center;justify-content:center;font:11px sans-serif;color:rgba(255,255,255,.75);text-shadow:0 0 3px rgba(0,0,0,.6)">Shape</div>' : '';
      const { shd, sdefs } = fxCss(o), vw = +S.vw > 0 ? +S.vw : 100, vh = +S.vh > 0 ? +S.vh : 100, cl = (v) => String(v == null ? '' : v).replace(/["'<>;{}\\]/g, '').trim();
      let fill = 'currentColor', defs = '';
      const g = isObj(S.grad) ? S.grad : null;
      if (g && cl(g.c1) && cl(g.c2)) {
        let hs = 0; const key = (o.id || '') + '|' + cl(g.c1) + cl(g.c2) + cl(g.c3) + cl(g.a); for (let k = 0; k < key.length; k++) hs = (hs * 31 + key.charCodeAt(k)) | 0;
        const gid = 'mcdg' + (hs >>> 0).toString(36), cs = [cl(g.c1), cl(g.c3), cl(g.c2)].filter(Boolean), ang = isNaN(parseFloat(g.a)) ? 90 : parseFloat(g.a);
        defs = `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="0" gradientTransform="rotate(${ang} .5 .5)">${cs.map((c, i) => `<stop offset="${cs.length > 1 ? Math.round(i / (cs.length - 1) * 100) : 0}%" stop-color="${c}"/>`).join('')}</linearGradient></defs>`;
        fill = `url(#${gid})`;
      }
      const sk = cl(S.sc), sw = parseFloat(S.sw) > 0 ? parseFloat(S.sw) : 0;
      const stroke = sk && sw ? ` stroke="${sk}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"` : '';
      /* own colors: the SVG as it is (colors, gradients, groups … of the file); its ids and classes get a prefix of this object so that two SVG objects on one card cannot clash */
      const own = S.mode === 'own' && typeof S.mk === 'string' && S.mk.indexOf('<svg') >= 0;
      const ownHtml = () => {
        let hs = 0; const kk = String(o.id || ''); for (let q = 0; q < kk.length; q++) hs = (hs * 31 + kk.charCodeAt(q)) | 0; const pre = 'm' + (hs >>> 0).toString(36) + '-';
        return cleanSvg(S.mk, (svg) => {
          const all = [svg, ...svg.querySelectorAll('*')];
          const ids = new Set(); all.forEach((el) => { const i = el.getAttribute('id'); if (i) ids.add(i); });
          const refs = (s) => s.replace(/url\(\s*(["']?)#([^)"'\s]+)\1\s*\)/g, (m, q, i) => (ids.has(i) ? 'url(#' + pre + i + ')' : m));
          all.forEach((el) => {
            [...el.attributes].forEach((a) => {
              let v = a.value;
              if (a.localName === 'id') { if (v) v = pre + v; } else if (a.localName === 'class') v = v.split(/\s+/).filter(Boolean).map((x) => pre + x).join(' ');
              else if (a.localName === 'href' && v.charAt(0) === '#' && ids.has(v.slice(1))) v = '#' + pre + v.slice(1);
              else v = refs(v);
              if (v !== a.value) a.value = v;
            });
            if (el.localName === 'style') el.textContent = refs(el.textContent).replace(/\.([A-Za-z_][\w-]*)/g, (mm, n) => '.' + pre + n);
          });
          ['width', 'height'].forEach((n) => svg.removeAttribute(n));
          svg.setAttribute('preserveAspectRatio', S.keep ? 'xMidYMid meet' : 'none');
          svg.setAttribute('style', 'display:block;width:100%;height:100%;overflow:visible');
        });
      };
      const base0 = (extra) => own ? `${sdefs}<div style="display:block;width:100%;height:100%;overflow:visible${shd}${extra || ''}">${ownHtml()}</div>` : `${sdefs}<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" preserveAspectRatio="${S.keep ? 'xMidYMid meet' : 'none'}" style="display:block;width:100%;height:100%;overflow:visible${shd}${extra || ''}">${defs}<path d="${String(S.d).replace(/["<>]/g, '')}" fill="${fill}" fill-rule="${S.eo === false ? 'nonzero' : 'evenodd'}"${stroke}/></svg>`;
      /* background filter (glass): blurs what is behind the DRAWN shape only – a layer under the shape, masked by the outline (the filter of the object is not put on the whole box) */
      const bd = String((o.css && (o.css['backdrop-filter'] || o.css['-webkit-backdrop-filter'])) || '').replace(/["'<>;{}\\]/g, '').trim();
      const base = (extra) => {
        if (!bd) return base0(extra);
        const svgm = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${vw} ${vh}" preserveAspectRatio="${S.keep ? 'xMidYMid meet' : 'none'}"><path d="${String(S.d).replace(/["<>]/g, '')}" fill="#000" fill-rule="${S.eo === false ? 'nonzero' : 'evenodd'}"/></svg>`;
        const m = `url(&quot;data:image/svg+xml,${encodeURIComponent(svgm).replace(/'/g, '%27')}&quot;) center / ${S.keep ? 'contain' : '100% 100%'} no-repeat`;
        return `<div style="position:relative;display:block;width:100%;height:100%"><div style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;backdrop-filter:${bd};-webkit-backdrop-filter:${bd};-webkit-mask:${m};mask:${m}"></div>${base0(extra)}</div>`;
      };
      const A = ANIMS[o.anim];
      if (!A) return base('');
      const dur = o.anim_dur !== undefined && o.anim_dur !== '' && +o.anim_dur > 0 ? +o.anim_dur : A.dur;
      const withAnim = `<style>@keyframes bcd-${o.anim}{${A.kf}}</style>` + base(`;animation:bcd-${o.anim} ${dur}s ${A.ease} infinite;transform-origin:${A.origin || 'center'}`);
      if (o.anim_when === 'active') return deepTpl(`[[[ const off = ${JSON.stringify(ANIM_OFF)}; return (entity && !off.includes(String(entity.state))) ? ${JSON.stringify(withAnim)} : ${JSON.stringify(base(''))}; ]]]`);
      return withAnim;
    }
    if (o.kind === 'image') {
      o = Object.assign({}, o, { fit: cssVal(o.fit), pos: cssVal(o.pos) });
      const zm = parseFloat(o.zoom), bx = parseFloat(o.ix), by = parseFloat(o.iy), hasXY = !isNaN(bx) || !isNaN(by);
      const px_ = isNaN(bx) ? 50 : bx, py_ = isNaN(by) ? 50 : by, iop = o.iopacity != null && o.iopacity !== '' ? Math.min(100, Math.max(0, parseFloat(o.iopacity))) : 100;
      /* size / offset like the card background image: the image is placed by its own point (x %, y %) onto the same point of the object */
      const geo = zm > 0 ? `position:absolute;width:${zm}%;height:auto;left:${px_}%;top:${py_}%;transform:translate(-${px_}%,-${py_}%)` : `width:100%;height:100%;object-fit:${o.fit || 'cover'};object-position:${hasXY ? px_ + '% ' + py_ + '%' : (o.pos || 'center')}`;
      /* Filters section: color filters (hue, saturation, brightness, contrast, invert, sepia) and recoloring (mask = a shape filled with one color; shadow = a silhouette made by drop-shadow, keeps SVG animations) */
      const fnum = (k) => (o[k] != null && o[k] !== '' && !isNaN(+o[k]) ? +o[k] : null);
      const fl = []; if (+o.blur > 0) fl.push(`blur(${+o.blur}px)`);
      const fh = fnum('fhue'), fs = fnum('fsat'), fb = fnum('fbri'), fc = fnum('fcon'), fi = fnum('finv'), fz = fnum('fsep');
      if (fh) fl.push(`hue-rotate(${fh}deg)`); if (fs != null && fs !== 100) fl.push(`saturate(${fs}%)`); if (fb != null && fb !== 100) fl.push(`brightness(${fb}%)`);
      if (fc != null && fc !== 100) fl.push(`contrast(${fc}%)`); if (fi) fl.push(`invert(${fi}%)`); if (fz) fl.push(`sepia(${fz}%)`);
      const rc = o.frc === 'mask' || o.frc === 'shadow' ? o.frc : '', col = String(o.frcc || '').replace(/["';<>{}\\]/g, '').trim() || 'currentColor';
      const opS = iop < 100 ? ';opacity:' + iop / 100 : '';
      let html;
      if (rc === 'mask') {
        const msz = zm > 0 ? `${zm}% auto` : ({ cover: 'cover', contain: 'contain', fill: '100% 100%', none: 'auto' }[o.fit || 'cover'] || 'cover'), mpos = (zm > 0 || hasXY) ? `${px_}% ${py_}%` : String(o.pos || 'center').replace(/[^a-z0-9% .-]/gi, '');
        html = (U) => `<div style="width:100%;height:100%;background:${col};-webkit-mask:url(&quot;${U}&quot;) ${mpos}/${msz} no-repeat;mask:url(&quot;${U}&quot;) ${mpos}/${msz} no-repeat${opS}${fl.length ? ';filter:' + fl.join(' ') : ''}"></div>`;
      } else {
        const g2 = rc === 'shadow' ? (zm > 0 ? geo.replace(`left:${px_}%`, `left:calc(${px_}% - 1000px)`) : `position:relative;left:-1000px;${geo}`) : geo;
        const f2 = rc === 'shadow' ? fl.concat([`drop-shadow(1000px 0 0 ${col})`]) : fl;
        const im = `${g2};display:block${opS}${f2.length ? ';filter:' + f2.join(' ') : ''}`;
        html = (U) => `<img src="${U}" style="${im}">`;
      }
      /* Blur behind the picture (glass): a layer under the picture with backdrop-filter, masked by the picture itself (its alpha channel) – it works only where the picture is */
      const bdf = String(o.ibd || '').replace(/["'<>;{}\\]/g, '').trim();
      if (bdf) {
        const msz2 = zm > 0 ? `${zm}% auto` : ({ cover: 'cover', contain: 'contain', fill: '100% 100%', none: 'auto' }[o.fit || 'cover'] || 'cover'), mpos2 = (zm > 0 || hasXY) ? `${px_}% ${py_}%` : String(o.pos || 'center').replace(/[^a-z0-9% .-]/gi, '');
        const html1 = html;
        /* Strength (ibds, % - default 100): how strongly the alpha of the picture drives the effect; below 100 the layer is fainter, above 100 it is repeated (the last one partly) */
        const sv = parseFloat(o.ibds), str = isNaN(sv) ? 100 : Math.max(0, Math.min(1000, sv)), nn = str <= 100 ? 1 : Math.min(24, Math.ceil(Math.pow(str / 100, 1.5)));
        /* Whole shape (ibda = 'shape'): the mask is made from the picture with every not fully transparent pixel opaque (element mcd2-bdm), so the blur is the same everywhere inside the picture */
        const layers = (U) => (str <= 0 ? '' : o.ibda === 'shape' ? `<mcd2-bdm data-u="${String(U).replace(/"/g, '&quot;')}" data-f="${bdf}" data-sz="${msz2}" data-pos="${mpos2}" style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;display:block"></mcd2-bdm>` : `<div style="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;backdrop-filter:${bdf};-webkit-backdrop-filter:${bdf};-webkit-mask:${Array(nn).fill(`url(&quot;${U}&quot;) ${mpos2}/${msz2} no-repeat`).join(',')};mask:${Array(nn).fill(`url(&quot;${U}&quot;) ${mpos2}/${msz2} no-repeat`).join(',')};opacity:${str < 100 ? Math.round(str) / 100 : 1}"></div>`);
        html = (U) => `<div style="position:relative;width:100%;height:100%">${layers(U)}<div style="position:relative;width:100%;height:100%">${html1(U)}</div></div>`; /* the picture sits in a positioned div after the layer, otherwise the (positioned) layer would paint ABOVE a static picture and blur the picture itself */
      }
      LM = { sz: zm > 0 ? `${zm}% auto` : ({ cover: 'cover', contain: 'contain', fill: '100% 100%', none: 'auto' }[o.fit || 'cover'] || 'cover'), pos: (zm > 0 || hasXY) ? `${px_}% ${py_}%` : String(o.pos || 'center').replace(/[^a-z0-9% .-]/gi, '') };
      /* the URL may also be a template [[[ … ]]] (e.g. the entity_picture attribute of a player): the address is returned and the element is built from it */
      if (/^\s*\[\[\[/.test(o.src || '')) {
        const inner = String(o.src).replace(/^\s*\[\[\[/, '').replace(/\]\]\]\s*$/, '');
        /* the address is a value of an entity: quotes and < > are percent-encoded before it goes into the HTML */
        return deepTpl(`[[[ const __u = String((() => { ${inner} })() || '').replace(/["'<>]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase()); return __u ? '${html("' + __u + '")}' : ''; ]]]`);
      }
      return o.src ? html(urlEsc(o.src)) : '';
    }
    const t = o.text == null ? '' : String(o.text);
    /* template in the text of a nested object: the parent card would evaluate it with its own entity – it is passed on unevaluated (deepTpl) */
    const tr = o.textRot !== undefined && o.textRot !== '' && !isNaN(+o.textRot) && +o.textRot !== 0 ? `;display:inline-block;transform:rotate(${+o.textRot}deg)` : '';
    if (t === '') return t;
    if (/^\s*\[\[\[/.test(t)) {
      if (!tr) return deepTpl(t);
      /* the text is a template result: wrap it in the same rotated span as plain text (otherwise Text rotation would be ignored) */
      const inner = t.replace(/^\s*\[\[\[/, '').replace(/\]\]\]\s*$/, '');
      const body = /\breturn\b/.test(inner) ? inner : 'return (' + inner + ');';
      return deepTpl(`[[[ const __t = (() => { ${body} })(); return '<span style="text-align:inherit;max-width:100%${tr}">' + (__t == null ? '' : __t) + '</span>'; ]]]`);
    }
    const sp = `<span style="text-align:inherit;max-width:100%${tr}">${t}</span>`;
    return /\[\[\[/.test(t) ? deepTpl(sp) : sp;
  }

  /* perform-action without a target → the service runs on the entity of the object / card */
  const withTarget = (act, e) => {
    const a = clone(act);
    if (a.action === 'perform-action' && e && (!isObj(a.target) || !Object.keys(a.target).length)) a.target = { entity_id: e };
    return a;
  };

  /* ripple effect: show / do not show + color (rgba) */
  const applyRipple = (card, o) => {
    if (o.ripple === 'on') card.show_ripple = true;
    else if (o.ripple === 'off') card.show_ripple = false;
  };
  const rippleVars = (o) => (o.ripple !== 'off' && o.ripple_color
    ? { '--ha-ripple-color': o.ripple_color, '--ha-ripple-hover-color': o.ripple_color, '--ha-ripple-pressed-color': o.ripple_color, '--ha-ripple-hover-opacity': '1', '--ha-ripple-pressed-opacity': '1' } : {});

  /* ───── states: change of look by entity state ───── */
  const stDefs = (cfg) => (Array.isArray(cfg.state_defs) ? cfg.state_defs : []);
  const qs = (v) => JSON.stringify(String(v));
  const CONTENT_KEYS = ['text', 'icon', 'icon_size', 'icon_shadow', 'icon_stroke', 'src', 'lens', 'rims']; /* lens (Glass) and rims (Edge light) are part of the content: a state can change them */

  /* state condition → entry in the "state" array for button-card */
  function condEntry(s, cfg, simple) {
    const c = s.cond || {};
    if (c.kind === 'default') return { operator: 'default' };
    if (c.kind === 'hover') return { operator: 'hover' };
    if (c.kind === 'template') return { operator: 'template', value: '[[[ ' + (c.value || 'return false;') + ' ]]]' };
    const v = c.value == null ? '' : String(c.value);
    const op = c.op || '==';
    if (simple && c.kind !== 'attribute' && !c.entity && cfg.entity && ['==', '!=', 'regex', 'in'].includes(op)) {
      if (op === 'in') {
        const list = v.split(',').map((x) => x.trim()).filter(Boolean).map((x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
        return { operator: 'regex', value: '^(' + list.join('|') + ')$' };
      }
      return { operator: op, value: v };
    }
    const ent = c.entity || cfg.entity;
    const S = ent ? `(states[${qs(ent)}] || {})` : '(entity || {})';
    const src = c.kind === 'attribute' ? `(${S}.attributes || {})[${qs(c.attribute || '')}]` : `${S}.state`;
    let expr;
    if (op === '!=') expr = `String(${src}) != ${qs(v)}`;
    else if (op === 'in') expr = `${JSON.stringify(v.split(',').map((x) => x.trim()).filter(Boolean))}.includes(String(${src}))`;
    else if (op === 'regex') expr = `new RegExp(${qs(v)}).test(String(${src}))`;
    else if (op === 'between') expr = `(() => { const n = parseFloat(String(${src}).replace(',', '.')); return !isNaN(n) && n >= ${parseFloat(v) || 0} && n <= ${parseFloat(c.value2) || 0}; })()`;
    else if (['<', '<=', '>', '>='].includes(op)) expr = `parseFloat(${src}) ${op} ${parseFloat(v) || 0}`;
    else expr = `String(${src}) == ${qs(v)}`;
    return { operator: 'template', value: `[[[ return ${expr}; ]]]` };
  }

  /* short state description for the header: the value; for a template from the helper only the condition (e.g. "> 50"), otherwise the last return */
  /* short template description for the header: the result (if the template comes from the helper), otherwise "template" */
  const tplResult = (text, spec, hass, ent) => {
    const raw = String(text == null ? '' : text).replace(/\s+/g, ' ').trim();
    if (!/^\[\[\[/.test(raw)) return raw;
    const TH = window.McdTemplateHelper;
    const nz = (t) => String(t).replace(/let v = (?:st;|s\.state;(?: \/\* [^*]*\*\/)?)/, 'let v = V;');
    try {
      if (TH && spec && nz(TH.generate(spec)).replace(/\s+/g, ' ').trim() === nz(raw).replace(/\s+/g, ' ').trim()) {
        const v = TH.evaluate(spec, hass, ent || '');
        if (v !== undefined && v !== null && String(v) !== '') return String(v);
      }
    } catch (e) { /* no preview */ }
    return 'template';
  };
  const stateLabel = (sd) => {
    const raw = String(sd.state || '').replace(/\s+/g, ' ').trim();
    if (!raw) return '(not set)';
    if (raw === '@hover') return 'Mouse over object / button (hover)';
    if (raw === '@press') return 'While pressed (click / tap held)';
    if (/^@tap(:\d+)?$/.test(raw)) return 'After a click / tap (flash' + (raw.length > 4 ? ', ' + raw.slice(5) + ' ms' : '') + ')';
    const cut = (t) => (t.length > 40 ? t.slice(0, 40) + '…' : t);
    if (!/^\[\[\[/.test(raw)) return cut(raw);
    const TH = window.McdTemplateHelper, t = sd.thSpec && sd.thSpec.test;
    let ok = false; try { ok = !!(TH && t && TH.generate(sd.thSpec, 'bool') === sd.state); } catch (e) { ok = false; }
    const ls = ok && Array.isArray(sd.thSpec.steps) ? sd.thSpec.steps[sd.thSpec.steps.length - 1] : null;
    if (ls && ls.type === 'time') { const P = [['d', 'd'], ['h', 'h'], ['m', 'min'], ['s', 's']].filter(([k]) => parseFloat(ls[k]) > 0).map(([k, u]) => parseFloat(ls[k]) + ' ' + u).join(' '); return cut('remaining ' + ({ '<': '< ', '>': '> ', '<=': '≤ ', '>=': '≥ ' }[ls.op] || '< ') + (P || '0 s')); }
    if (ok && t.op) {
      const v = t.val == null ? '' : String(t.val), v2 = t.val2 == null ? '' : String(t.val2), sym = { '>': '>', '<': '<', '>=': '≥', '<=': '≤', '==': '=', '!=': '≠' };
      const r = sym[t.op] ? sym[t.op] + ' ' + v : t.op === 'between' ? v + ' – ' + v2 : t.op === 'has' ? 'contains ' + v : t.op === 'in' ? 'one of: ' + v : '';
      if (r) return cut(r);
      if (t.op === 'tlt' || t.op === 'tgt') { const P = [['d', 'd'], ['h', 'h'], ['m', 'min'], ['s', 's']].filter(([k]) => parseFloat(t[k]) > 0).map(([k, u]) => parseFloat(t[k]) + ' ' + u).join(' '); return cut('remaining ' + (t.op === 'tlt' ? '< ' : '> ') + (P || '0 s')); }
    }
    const m = raw.match(/return\s+[^;]+;/g);
    return m ? cut(m[m.length - 1].replace(/^return\s+/, '').replace(/;$/, '').trim()) : 'template';
  };

  const variant = (o, ov) => {
    const v = Object.assign({}, o, { css: Object.assign({}, o.css, (ov && ov.css) || {}) });
    CONTENT_KEYS.forEach((k) => { if (ov && ov[k] !== undefined) v[k] = ov[k]; });
    if (ov && isObj(ov.lens)) v.lens = Object.assign({}, isObj(o.lens) ? o.lens : {}, ov.lens); /* the Glass of a state overrides the base key by key */
    return v;
  };
  const contentChanged = (o, ov) => !!ov && (CONTENT_KEYS.some((k) => ov[k] !== undefined)
    || (o.kind === 'icon' && !!ov.css && !!(ov.css.width || ov.css.height)));

  /* splits state changes into the wrapper CSS and the inner content CSS (for a nested card) */
  function splitOv(o, ovCss, nested) {
    const wrap = {}, content = {};
    Object.keys(ovCss || {}).forEach((k) => {
      const v = ovCss[k]; if (v === '' || v == null) return;
      if (nested && ['display', 'align-items', 'justify-content', 'padding'].includes(k)) { if (k !== 'display') content[k] = v; } else wrap[k] = v;
    });
    if (!nested && (wrap['align-items'] || wrap['justify-content']) && !wrap.display && !(o.css && o.css.display)) wrap.display = 'flex';
    return { wrap, content };
  }

  /* preview: the changes of the chosen state are merged into the base and the states are dropped */
  function flattenState(cfg, sid) {
    const c = clone(cfg);
    const apply = (o, ov) => {
      if (!ov) return;
      if (ov.css && 'border' in ov.css && o.css) ['border-width', 'border-style', 'border-color'].forEach((k) => { if (!(k in ov.css)) delete o.css[k]; });
      o.css = Object.assign(o.css || {}, ov.css || {});
      const pl = o.lens; CONTENT_KEYS.forEach((k) => { if (ov[k] !== undefined) o[k] = ov[k]; });
      if (isObj(ov.lens) && isObj(pl)) o.lens = Object.assign({}, pl, ov.lens);
    };
    if (sid) apply(c, c.states && c.states[sid]);
    { const rc = sid && c.states && c.states[sid] && c.states[sid].css; if (rc) { if (rc.height !== undefined && String(rc.height).trim() !== '') c.height = rc.height; if (rc.width !== undefined && String(rc.width).trim() !== '') c.width = rc.width; } }
    { const sg = sid && c.states && c.states[sid] && c.states[sid].grid;
      if (isObj(sg)) { if (sg.off) c.grid = Object.assign({}, c.grid || {}, { off: true }); else if (Array.isArray(sg.areas)) { const ng = Object.assign({}, c.grid || {}, clone(sg)); delete ng.off; c.grid = ng; } } }
    { const so = sid && c.states && c.states[sid]; if (so) ['ripple', 'ripple_color', 'bg_image'].forEach((k) => { if (so[k] !== undefined) c[k] = clone(so[k]); }); }
    /* an object in a card state can override any of its settings (the same shape as an entity state of the object): the sections of the kind are merged key by key, null removes a key, the embedded card / mask are replaced */
    const REPL = ['card', 'mask', 'thSpec', 'anim'];
    const applyAll = (o, ov) => {
      apply(o, ov); if (!ov) return;
      Object.keys(ov).forEach((k) => {
        if (k === 'css' || k === 'id' || k === 'kind' || k === 'children' || k === 'states' || k === 'state' || CONTENT_KEYS.includes(k)) return;
        const v = ov[k]; if (v === undefined || (isObj(v) && !Object.keys(v).length)) return;
        if (v === null) { delete o[k]; return; }
        if (isObj(v) && !REPL.includes(k) && isObj(o[k])) { const m = Object.assign({}, o[k]); Object.keys(v).forEach((kk) => { if (v[kk] === null) delete m[kk]; else m[kk] = clone(v[kk]); }); o[k] = m; } else o[k] = clone(v);
      });
    };
    walk(c.objects, (o) => { if (sid) applyAll(o, o.states && o.states[sid]); delete o.states; });
    delete c.states; delete c.state_defs; delete c.__preview;
    return c;
  }

  /* ═════════════ mask (cutting out / clipping by the shape of another object) ═════════════ */
  const pxv = (v) => { const m = /^\s*(-?\d+(?:\.\d+)?)(?:px)?\s*$/.exec(String(v == null ? '' : v)); return m ? parseFloat(m[1]) : null; };
  /* position and size of the object in px relative to the common parent (or to the card); null if they cannot be determined (sizes in %, grid, group with layout) */
  function maskPos(cfg, id, par, by, stop) {
    const o = by[id]; if (!o) return null;
    const w = pxv((o.css || {}).width), h = pxv((o.css || {}).height); if (w == null || h == null) return null;
    let x = 0, y = 0;
    for (let cur = o, n = 0; cur && cur !== stop && n < 30; n++) {
      const p = par[cur.id], cs = cur.css || {};
      if (p === undefined) return null;
      if (!p && gridOn(cfg) && !cur.abs) return null;
      if (p && !(p.kind === 'group' && (p.group || {}).dir === 'free')) return null;
      const l = cs.left === undefined || cs.left === '' ? 0 : pxv(cs.left), t = cs.top === undefined || cs.top === '' ? 0 : pxv(cs.top);
      if (l == null || t == null) return null;
      x += l; y += t; cur = p;
    }
    return { x, y, w, h };
  }
  /* icon shape for the mask: the SVG path of the icon is read from the rendered ha-icon (once, then from cache); until it is loaded the mask is not used and the card is redrawn after loading */
  const ICON_PATHS = (window.__mcIconPaths = window.__mcIconPaths || {}), ICON_PEND = (window.__mcIconPend = window.__mcIconPend || new Map());
  function iconPath(name) {
    if (name in ICON_PATHS) return ICON_PATHS[name];
    if (!ICON_PEND.has(name) && typeof document !== 'undefined' && document.body) {
      ICON_PEND.set(name, new Promise((res) => {
        const el = document.createElement('ha-icon'); el.style.cssText = 'position:fixed;left:-9999px;top:0;width:24px;height:24px;visibility:hidden'; el.setAttribute('icon', name); document.body.append(el);
        let n = 0; const t = setInterval(() => {
          n++; let d = '';
          try { const si = el.shadowRoot && el.shadowRoot.querySelector('ha-svg-icon'), pa = si && si.shadowRoot && si.shadowRoot.querySelector('path'); d = (pa && pa.getAttribute('d')) || (si && si.path) || ''; } catch (e) { /* */ }
          if (d || n > 40) { clearInterval(t); el.remove(); ICON_PATHS[name] = d || ''; ICON_PEND.delete(name); res(); }
        }, 100);
      }));
    }
    return undefined;
  }
  /* the mask has the shape of the content itself: letters for text, the icon itself for an icon (not the whole object box) */
  function maskContent(q, P, T, f) {
    const cs = q.css || {}, sz = (v, d) => { const n = parseFloat(v); return isNaN(n) ? d : n; };
    const ox = P.x - T.x, oy = P.y - T.y;
    if (q.kind === 'icon' && typeof q.icon === 'string' && q.icon && !/\[\[\[/.test(q.icon)) {
      const d = iconPath(q.icon);
      if (d === undefined) return { pending: true };
      if (d) { const S = sz(q.icon_size, Math.min(P.w, P.h)); return { svg: `<path transform="translate(${f(ox + (P.w - S) / 2)} ${f(oy + (P.h - S) / 2)}) scale(${f(S / 24)})" d="${d}"/>` }; }
    }
    if (q.kind === 'shape' && isObj(q.shp) && q.shp.d) { /* the shape itself (stretched into the box of the object) */
      const vw = +q.shp.vw > 0 ? +q.shp.vw : 100, vh = +q.shp.vh > 0 ? +q.shp.vh : 100;
      return { svg: `<path fill-rule="${q.shp.eo === false ? 'nonzero' : 'evenodd'}" transform="translate(${f(ox)} ${f(oy)}) scale(${f(P.w / vw)} ${f(P.h / vh)})" d="${String(q.shp.d).replace(/["<>]/g, '')}"/>` };
    }
    if (q.kind === 'text' && q.text != null && String(q.text).trim() !== '' && !/\[\[\[/.test(String(q.text))) {
      let t = String(q.text).replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]*>/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;');
      if (/uppercase/i.test(cs['text-transform'] || '')) t = t.toUpperCase();
      const fs = sz(cs['font-size'], 16), lh = sz(cs['line-height'], 0) > 0 && !/%|em/.test(String(cs['line-height'])) ? sz(cs['line-height'], fs * 1.2) : fs * 1.2;
      const jc = String(cs['justify-content'] || '').trim(), ta = String(cs['text-align'] || '').trim();
      const al = /end|right/.test(jc || ta) ? 'end' : /center/.test(jc || ta) ? 'middle' : 'start';
      const pad = sz(cs.padding, 0), x = al === 'end' ? ox + P.w - pad : al === 'middle' ? ox + P.w / 2 : ox + pad;
      const lines = t.split('\n'), y0 = oy + P.h / 2 - (lines.length - 1) * lh / 2;
      const ff = String(cs['font-family'] || '').replace(/["<>&]/g, '') || 'Roboto, Arial, sans-serif', ls = sz(cs['letter-spacing'], 0);
      return { svg: lines.map((ln, i) => `<text x="${f(x)}" y="${f(y0 + i * lh)}" text-anchor="${al}" dominant-baseline="central" font-size="${fs}" font-weight="${String(cs['font-weight'] || 400).replace(/[^\w]/g, '')}" font-family="${ff}"${ls ? ` letter-spacing="${ls}"` : ''}>${ln}</text>`).join('') };
    }
    return null;
  }
  function maskPair(cfg, tid, mid) {
    const par = {}, by = {}; walk(cfg.objects, (o, l, i, p) => { by[o.id] = o; par[o.id] = p; });
    const chain = (id) => { const c = []; for (let o = by[id]; o && c.length < 30; o = par[o.id]) c.push(o); return c; };
    const ct = chain(tid), cm = chain(mid);
    /* nearest common ancestor (group object) – if there is none, both layers are directly on the card */
    let lca = null; for (const q of ct.slice(1)) if (cm.slice(1).includes(q)) { lca = q; break; }
    const stop = lca; const T = maskPos(cfg, tid, par, by, stop); let M = maskPos(cfg, mid, par, by, stop);
    if (!M && by[mid] && by[mid].kind === 'group') M = { x: 0, y: 0, w: 0, h: 0 }; /* the shape of a group is made of the objects in it, its own box is not used */
    return T && M ? { T, M, par, by, stop } : null;
  }
  /* why a mask is not applied – a specific hint for the editor */
  function maskWhy(o, cfg) {
    const by = {}, par = {}; walk(cfg.objects, (q, l, i, p) => { by[q.id] = q; par[q.id] = p; });
    const m = by[o.mask && o.mask.use]; if (!m) return 'the mask object was not found';
    if (m === o) return 'an object cannot be its own mask';
    if (!(m.mask && m.mask.is)) return `“${m.name || m.id}” is not marked as a mask (open it and turn on “Use this object as a mask”)`;
    const sz = (q) => pxv((q.css || {}).width) != null && pxv((q.css || {}).height) != null;
    if (!sz(o)) return `this object has no width and height in px (now width: ${(o.css || {}).width || 'auto'}, height: ${(o.css || {}).height || 'auto'})`;
    if (m.kind !== 'group' && !sz(m)) return `the mask “${m.name || m.id}” has no width and height in px`;
    const lay = (q) => { for (let c = q, n = 0; c && n < 30; n++) { const p = par[c.id]; if (p === undefined) return false; if (!p && gridOn(cfg) && !c.abs) return `“${c.name || c.id}” is placed by the card grid (set its layout to “Absolute position”)`; if (p && !(p.kind === 'group' && (p.group || {}).dir === 'free')) return `“${c.name || c.id}” is inside the group “${p.name || p.id}” which is not in the “Absolute position” layout`; const cs = c.css || {}; if ((cs.left !== undefined && cs.left !== '' && pxv(cs.left) == null) || (cs.top !== undefined && cs.top !== '' && pxv(cs.top) == null)) return `“${c.name || c.id}” has a left/top position that is not in px`; c = p; } return false; };
    return lay(o) || lay(m) || 'the object and the mask do not share a common layout';
  }
  function maskCss(o, cfg) {
    if (!o.mask || !o.mask.use || !cfg) return null;
    let m = null; walk(cfg.objects, (q) => { if (q.id === o.mask.use) m = q; });
    if (!m || m === o || !(m.mask && m.mask.is)) return null;
    const pr = maskPair(cfg, o.id, m.id); if (!pr) return null;
    const T = pr.T, f = (n) => Math.round(n * 100) / 100;
    let pend = false, glyph = '';
    /* shape of a single object: a rounded rectangle */
    const rectPath = (q, M) => {
      const r0 = String((q.css || {})['border-radius'] || '0').trim().split(/\s+/)[0], rm = /^(-?[\d.]+)(%|px)?$/.exec(r0) || [0, '0', 'px'];
      let rx = rm[2] === '%' ? M.w * parseFloat(rm[1]) / 100 : parseFloat(rm[1]) || 0, ry = rm[2] === '%' ? M.h * parseFloat(rm[1]) / 100 : parseFloat(rm[1]) || 0;
      rx = Math.max(0, Math.min(rx, M.w / 2)); ry = Math.max(0, Math.min(ry, M.h / 2));
      const x = M.x - T.x, y = M.y - T.y, w = M.w, h = M.h;
      return `M${f(x + rx)} ${f(y)}H${f(x + w - rx)}A${f(rx)} ${f(ry)} 0 0 1 ${f(x + w)} ${f(y + ry)}V${f(y + h - ry)}A${f(rx)} ${f(ry)} 0 0 1 ${f(x + w - rx)} ${f(y + h)}H${f(x + rx)}A${f(rx)} ${f(ry)} 0 0 1 ${f(x)} ${f(y + h - ry)}V${f(y + ry)}A${f(rx)} ${f(ry)} 0 0 1 ${f(x + rx)} ${f(y)}Z`;
    };
    /* the mask is a group: the shape is made by the objects in it (not its box) – they are merged into one shape */
    const isGrp = m.kind === 'group';
    let shape = '';
    if (isGrp) {
      const leaves = []; const lv = (g) => (g.children || []).forEach((c) => { if (!c || c.hidden) return; if (c.kind === 'group') lv(c); else leaves.push(c); });
      lv(m);
      leaves.forEach((c) => {
        const P = maskPos(cfg, c.id, pr.par, pr.by, pr.stop); if (!P || !(P.w > 0 && P.h > 0)) return;
        const ct = maskContent(c, P, T, f);
        if (ct && ct.pending) pend = true; else if (ct) glyph += ct.svg; else shape += rectPath(c, P);
      });
      if (!shape && !glyph && !pend) return null;
    } else {
      const ct = maskContent(m, pr.M, T, f);
      if (ct && ct.pending) pend = true; else if (ct) glyph = ct.svg; else shape = rectPath(m, pr.M);
    }
    if (pend) return null;
    /* the opacity of the mask object sets the strength of the masking: "clip" = the target stays visible inside the mask shape with this visibility, "cut out" = in the hole it is reduced by that much */
    let al = 1; { const ov = String((m.css || {}).opacity == null ? '' : m.css.opacity).trim(), q = parseFloat(ov); if (ov !== '' && !isNaN(q)) al = Math.max(0, Math.min(1, /%$/.test(ov) ? q / 100 : q)); }
    /* "cut out" with opacity < 1: the hole is drawn with a luminance mask (smooth edge without a seam – two adjacent paths would leave a thin outline on the edge); a fully transparent mask cuts out nothing */
    if (o.mask.mode !== 'in' && al <= 0) return null;
    const gv = Math.round((1 - al) * 255);
    const sh = (fill, op) => `<g fill='${fill}'${op !== undefined ? ` fill-opacity='${op}'` : ''}>${shape ? `<path d='${shape}'/>` : ''}${glyph.replace(/"/g, "'")}</g>`;
    const body = o.mask.mode === 'in' ? sh('#000', f(al))
      : al < 1 || isGrp || glyph ? `<defs><mask id='k' maskUnits='userSpaceOnUse' x='0' y='0' width='${T.w}' height='${T.h}'><rect width='${T.w}' height='${T.h}' fill='#fff'/>${sh(`rgb(${gv},${gv},${gv})`)}</mask></defs><rect width='${T.w}' height='${T.h}' mask='url(#k)'/>`
      : `<path fill-rule='evenodd' d='M0 0H${T.w}V${T.h}H0Z${shape}'/>`;
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${T.w}' height='${T.h}' viewBox='0 0 ${T.w} ${T.h}'>${body}</svg>`;
    const url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`, sz = `${T.w}px ${T.h}px`;
    /* "cut out" of a single shape with the full strength: a mask image covers only the box of the object, so everything of the object outside its box (the soft edge of a blur / drop-shadow filter, a glow) was cut off and a blurred object looked as if its filter was ignored (mask-clip: no-clip does not help in Chromium, tested). A clip-path (a huge rectangle with the shape cut out, evenodd) is applied AFTER the filter and is not limited to the box. A group mask, an icon / text mask and a mask object with opacity < 1 (partial cut) still use the mask image. */
    if (o.mask.mode !== 'in' && !isGrp && !glyph && shape && al >= 1) return { 'clip-path': `path(evenodd, "M-100000 -100000H100000V100000H-100000Z${shape}")` };
    return { '-webkit-mask-image': url, 'mask-image': url, '-webkit-mask-size': sz, 'mask-size': sz, '-webkit-mask-repeat': 'no-repeat', 'mask-repeat': 'no-repeat', '-webkit-mask-position': '0 0', 'mask-position': '0 0' };
  }
  /* Card object: a state can have its own embedded card. An embedded card cannot be switched by a template, so every such card is drawn as a separate layer
     (same size, hidden) and shown only when the state is met; the base card is hidden at that time */
  function expandCardStates(objs) {
    const KEY = { card: 'card', gauge: 'gauge', camera: 'camera' }; /* content that a state can override: the embedded card, or the gauge settings */
    const has = (o) => !!(o && KEY[o.kind] && Array.isArray(o.ostates) && o.ostates.some((x) => x && x[KEY[o.kind]]));
    if (!objs || !objs.some(has)) return objs;
    const out = [];
    objs.forEach((o) => {
      if (!has(o)) { out.push(o); return; }
      const K = KEY[o.kind], cs = objStates(o).filter((x) => x[K]);
      const strip = (x, css) => { const y = Object.assign({}, x, { css }); delete y[K]; return y; };
      const val = (x) => { if (K === 'card') return x.card; const g = Object.assign({}, o[K] || {}); Object.keys(x[K]).forEach((k) => { if (x[K][k] === null) delete g[k]; else g[k] = x[K][k]; }); return g; };
      out.push(Object.assign({}, o, { ostates: (o.ostates || []).map((x) => (x && x[K] ? strip(x, Object.assign({}, x.css || {}, { visibility: 'hidden', opacity: '0' })) : x)) })); /* in a state with its own content the base is hidden in that same state (the state's own css would otherwise be overridden by the duplicate state and the base would stay visible) */
      cs.forEach((x, i) => out.push(Object.assign({}, o, { id: o.id + '__c' + (i + 1), hovId: o.id, css: Object.assign({}, o.css || {}, K !== 'card' ? { display: 'none' } : { visibility: 'hidden' }), ostates: [strip(x, Object.assign({}, x.css || {}, K !== 'card' ? { display: 'block' } : { visibility: 'visible' }))] }, { [K]: val(x) })));
    });
    return out;
  }
  /* Blending with the backdrop (mix-blend-mode) inside a Group: the field of a group has its own z-index = its own stacking context, so a blended child blends only with the content of the group (transparent = no effect), not with what lies under the group.
     A group that has a blended object inside (and nothing that needs a stacking context of its own) is "flattened": its field gets z-index:auto and the objects in it get z-indices in the layer range of the group (base + z * multiplier), so they all take part in the stacking context of the card
     and keep the right order. The multiplier is 1000 ^ (the depth of the flattened groups below). */
  const BLEND_RX = /"mix-blend-mode":"(?!normal")[^"]+"/;
  const CTX_RX = /^(opacity|transform|filter|backdrop-filter|-webkit-backdrop-filter|mask|-webkit-mask|clip-path|isolation|will-change|contain|perspective|mix-blend-mode|background|border(?!-radius)|box-shadow|outline)/;
  const CTX_ST = /"(opacity|transform|filter|backdrop-filter|-webkit-backdrop-filter|mask|-webkit-mask|clip-path|isolation|will-change|contain|perspective|mix-blend-mode|background|background-color|background-image|border|border-[a-z-]+|box-shadow|outline)"/;
  function blendIn(o) { return (o.children || []).some((c) => c && !c.hidden && (BLEND_RX.test(JSON.stringify([c.css || {}, c.ostates || []])) || blendIn(c))); }
  function flatGroup(o) {
    if (!o || (o.kind !== 'group' && o.kind !== 'box' && o.kind !== 'circle') || o.hidden || (o.mask && (o.mask.use || o.mask.is)) || (o.tab && o.tab.lock) || !blendIn(o)) return false; /* a Group / Tabs (with its pages), or a transparent Rectangle / Circle that holds objects; a locked tab keeps its own layer (blur / dim filter), the other tabs of the same Tabs are flattened */
    const blk = (css) => Object.keys(css || {}).some((k) => { if (!CTX_RX.test(k) || k === 'border-radius') return false; const v = String(css[k] == null ? '' : css[k]).trim().toLowerCase(); return !(v === '' || v === 'none' || v === 'normal' || v === 'auto' || v === 'transparent' || v === '0' || v === '0px' || v === 'rgba(0, 0, 0, 0)' || /^(0|0px|none|medium)( (none|solid|medium))*( (rgba?\(0, ?0, ?0, ?0\)|transparent))?$/.test(v) || (k === 'opacity' && +v === 1)); });
    if (blk(o.css)) return false;
    return !(o.ostates || []).some((x) => x && (blk(x.css) || (x.mask && (x.mask.use || x.mask.is)) || x.lens || x.rims)); /* the states of the group: only real stacking-context properties count (an empty mask {} does not) */
  }
  const flatDepth = (o) => (flatGroup(o) ? 1 + Math.max(0, ...(o.children || []).map(flatDepth)) : 0);
  function buildFields(objs, ent, cfg, grid, inh, flow, zc) {
    const cf = {}, st = {}, sst = {}, scf = {}, taps = {}; /* taps: objects that play an animation after a tap (the state After a click / tap with a Tap animation) */
    objs = expandCardStates(objs);
    zc = zc || 0; let FM = 1; (objs || []).forEach((q) => { const d = q ? flatDepth(q) : 0; if (d) FM = Math.max(FM, Math.pow(1000, d)); });
    /* an object whose ID is not an area of the grid does not take part in the grid (otherwise the browser adds an extra row / column for it) – it is placed by X / Y */
    const gNames = grid && cfg && isObj(cfg.grid) && Array.isArray(cfg.grid.areas) ? new Set(cfg.grid.areas.join(' ').split(/\s+/)) : null;
    (objs || []).forEach((o, i) => {
      if (o.hidden) return;
      { const ta = objStates(o).find((x) => /^@tap(:\d+)?$/.test(String(x.state || '').trim()) && x.tapAnim && x.tapAnim !== 'none'); if (ta) taps[o.id] = { a: ta.tapAnim, g: ta.tapAmt, ms: ta.tapDur }; }
      const inGrid = grid && !o.abs && !(gNames && !gNames.has(o.id) && !gNames.has(o.hovId));
      const css = Object.assign(inGrid || flow ? {} : { position: 'absolute' }, o.css || {});
      let pePend = null;
      if (inGrid) { delete css.left; delete css.top; if (!css['align-self'] && !(cfg && cfg.grid && cfg.grid.alignItems)) css['align-self'] = 'stretch'; }
      else if (grid) { delete css['align-self']; delete css['justify-self']; }
      else if (flow) { ['left', 'top', 'right', 'bottom'].forEach((k) => delete css[k]); } /* object in a group: the order and position are determined by the group layout */
      /* button-card always draws fields with a nested card after the ordinary fields – the layer order is therefore determined by z-index */
      if (css['z-index'] === undefined || css['z-index'] === '') css['z-index'] = String(i + 2); /* +2: the main card ripple behaves as layer 1, objects must be above it */
      let zFlat = -1;
      if (FM > 1 || zc) { const zv = parseInt(css['z-index'], 10); if (!isNaN(zv)) { css['z-index'] = String(zc + zv * FM); if (flatGroup(o)) { zFlat = zc + zv * FM; css['z-index'] = 'auto'; } } }
      else if (flatGroup(o)) { zFlat = parseInt(css['z-index'], 10) || 0; css['z-index'] = 'auto'; }
      if (!css['box-sizing']) css['box-sizing'] = 'border-box';
      /* the background gradient is by default sized only to the inside of the border and repeats under a transparent border (a seam) – so the size is taken from the outer edge */
      if (/gradient\(/i.test(String(css.background || css['background-image'] || '')) && !css['background-origin']) css['background-origin'] = 'border-box';
      /* image: radius and border – the content is clipped by the inner radius of the border (otherwise a gap appears between the border and the image) */
      if (o.kind === 'image') css.overflow = 'hidden';
      if (o.kind === 'shape' && css.overflow === undefined) css.overflow = 'visible'; /* shadows and the stroke may reach outside the box */
      if (o.kind === 'shape') { delete css['backdrop-filter']; delete css['-webkit-backdrop-filter']; } /* the filter is applied inside, only under the drawn shape (contentHtml) */
      /* the Text object is plain text – without the object's background, border and shadow (even if an old configuration had them) */
      if (o.kind === 'text') Object.keys(css).forEach((k) => { if (/^(background|border|box-shadow)/.test(k)) delete css[k]; }); /* (mix-blend-mode stays: Blending with the backdrop works for text too) */
      /* long text wraps onto the next line by default (set “wrapping” to nowrap for a single line) */
      if (o.kind === 'text' && (css['white-space'] == null || css['white-space'] === '')) { css['white-space'] = 'normal'; if (css['overflow-wrap'] == null && css['word-break'] == null) css['overflow-wrap'] = 'anywhere'; }
      /* mask: an object marked as a mask is not displayed (only faintly in the editor), another object can use it for cutting out / clipping */
      if (o.mask && o.mask.is) { if (IN_EDITOR) { css.opacity = '0.3'; css.outline = '1px dashed #42a5f5'; } else css.visibility = 'hidden'; css['pointer-events'] = 'none'; }
      { const mk = maskCss(o, cfg); if (mk) Object.assign(css, mk); }
      const nested = needsCard(o);
      /* object states: every changed property becomes a template (the value from the matching state, otherwise the base); the entity is looked up directly in hass.states */
      ostEid = ostEntity(o, ent); ostOid = o.hovId || o.id; /* the state layer (a copy of the object) evaluates "mouse over object" by the original object – its own box is hidden */
      /* "Hide the object in this state" (visibility: hidden) is drawn as opacity 0 + no clicking – so the transition also works:
         the object fades out / in smoothly; visibility would switch at once only at the end of the transition */
      const ostL = objStates(o).map((x0) => {
        /* mask in a state: a state can use a different mask (or none) – its properties are added among the state properties */
        let x = x0;
        if (x0 && x0.mask && x0.mask.use) {
          const mk = x0.mask.use === '-' ? { '-webkit-mask-image': 'none', 'mask-image': 'none' } : maskCss({ id: o.id, mask: x0.mask }, cfg);
          if (mk) x = Object.assign({}, x0, { css: Object.assign({}, x0.css || {}, mk) });
        }
        if (x && x.bga) { const bc = bgaCss(o, x); if (bc) x = Object.assign({}, x, { css: Object.assign({}, x.css || {}, bc) }); }
        if (x && x.showOnly && String(x.state || '').trim() !== '') { /* "Show the object only in this state": the base is invisible, this state restores the normal opacity */
          const op = (o.css || {}).opacity; const y0 = Object.assign({}, x, { css: Object.assign({}, x.css || {}) });
          if (y0.css.opacity === undefined || y0.css.opacity === '') y0.css.opacity = op === undefined || op === '' ? '1' : String(op);
          delete y0.css.visibility; return y0;
        }
        if (!x || !x.css || x.css.visibility !== 'hidden') return x;
        const y = Object.assign({}, x, { css: Object.assign({}, x.css) });
        delete y.css.visibility; if (y.css.opacity === undefined || y.css.opacity === '') y.css.opacity = '0'; y.css['pointer-events'] = 'none';
        return y;
      });
      const soMode = objStates(o).some((x) => x && x.showOnly);
      if (soMode) css.opacity = '0'; /* hidden unless a "show only in this state" state matches */
      if (ostL.length) {
        const props = new Set(); ostL.forEach((x) => Object.keys(x.css || {}).forEach((k) => props.add(k)));
        const only = ostL.filter((x) => x.css && Object.keys(x.css).length);
        props.forEach((pr) => {
          if (nested && /^(padding|align-items|justify-content|display)$/.test(pr)) return;
          const bv = css[pr] !== undefined ? css[pr] : (o.css || {})[pr];
          const mkT = (bv2) => `[[[ ${ostHead(ostEid)}${stateJs(only)}return (c.css && c.css[${JSON.stringify(pr)}] !== undefined) ? c.css[${JSON.stringify(pr)}] : ${jsLit(bv2 === undefined ? '' : bv2)}; ]]]`;
          /* pointer-events without an own value: its default (auto / none by the kind of the object) is chosen below – an empty base would inherit "none" from the transparent parent group and the object (a button with an action) would stop reacting to clicks */
          if (pr === 'pointer-events' && bv === undefined) { pePend = mkT; return; }
          css[pr] = mkT(bv);
        });
      }
      if (o.kind === 'card') {
        cf[o.id] = { card: clone(isObj(o.card) ? o.card : { type: 'markdown', content: '' }) };
        /* the Card object is a holder for a foreign card; since 2026.12.379 the holder may have a background, border, shadow, rounding and a backdrop filter (glass) */
        Object.keys(css).forEach((k) => { if (/^(padding|overflow|color|font|text|letter|line-height)/.test(k)) delete css[k]; });
        if (css['border-radius']) css.overflow = 'hidden'; /* the rounding clips the embedded card */
        /* 'auto' explicitly: inside a Group / Tabs the parent is transparent to the mouse (none) and the embedded card would inherit it (no clicks) */
        if (css['pointer-events'] === undefined) css['pointer-events'] = cardPass(o) ? 'none' : 'auto';
      } else if (o.kind === 'slider') {
        Object.keys(css).forEach((k) => { if (/^(background|border|box-shadow)/.test(k)) delete css[k]; });
        const cdAct = !!(o.slider && o.slider.cd && hasAction(o));
        if (cdAct || (o.children || []).some((k) => k && !k.hidden)) {
          /* slider with nested objects: a wrapper with a card in which the slider is on the bottom layer and the nested objects above it */
          const sl = { id: o.id + '_slider', name: o.name, kind: 'slider', entity: o.entity, slider: o.slider, passClick: o.passClick, ostates: o.ostates, children: [], css: { left: '0px', top: '0px', width: '100%', height: '100%', 'pointer-events': (o.passClick || (o.slider && o.slider.cd)) ? 'none' : 'auto' } };
          const inner = Object.assign({}, o, cdAct && !o.entity && o.slider.cd.entity ? { entity: o.slider.cd.entity } : {}, { kind: 'box', slider: undefined, states: undefined, istates: undefined, ostates: undefined, passClick: undefined, children: [sl].concat(o.children || []) });
          if (css['pointer-events'] === undefined) css['pointer-events'] = cdAct ? 'auto' : 'none';
          cf[o.id] = { card: buildInner(inner, ent, undefined, cfg, inh) };
        } else {
          cf[o.id] = { card: sliderCard(o, ent) };
          if (css['pointer-events'] === undefined) css['pointer-events'] = (o.passClick || (o.slider && o.slider.cd)) ? 'none' : 'auto'; /* 'auto' explicitly: inside a Group / Tabs the parent is transparent to the mouse (none) and the slider would inherit it */
        }
      } else if (o.kind === 'camera' && hasAction(o)) {
        /* camera with an action: a wrapper with a card (carries the action) in which the camera is on the bottom layer without mouse events */
        const cam = { id: o.id + '_cam', camBase: o.id, name: o.name, kind: 'camera', entity: o.entity, camera: o.camera, ostates: o.ostates, children: [], css: { left: '0px', top: '0px', width: '100%', height: '100%', 'pointer-events': 'none' } };
        const inner = Object.assign({}, o, { kind: 'box', camera: undefined, states: undefined, istates: undefined, ostates: undefined, passClick: undefined, children: [cam] });
        if (css['pointer-events'] === undefined) css['pointer-events'] = 'auto';
        if (css.overflow === undefined) css.overflow = 'hidden';
        cf[o.id] = { card: buildInner(inner, ent, undefined, cfg, inh) };
      } else if (o.kind === 'ticker') {
        cf[o.id] = { card: tickerCard(o, ent) };
        if (css['pointer-events'] === undefined) css['pointer-events'] = ((o.ticker || {}).items || []).some((b) => ACTION_KEYS.some((k) => b[k] && b[k].action && b[k].action !== 'none')) || (o.ticker || {}).pause ? 'auto' : 'none';
        if (css.overflow === undefined) css.overflow = 'hidden';
        ['padding'].forEach((k) => { delete css[k]; });
      } else if (o.kind === 'vacuum') {
        cf[o.id] = { card: vacCard(o, ent) };
        if (css['pointer-events'] === undefined) css['pointer-events'] = 'none'; /* display only */
        if (css.overflow === undefined) css.overflow = 'hidden';
        ['padding'].forEach((k) => { delete css[k]; });
      } else if (o.kind === 'gauge' || o.kind === 'camera') {
        cf[o.id] = { card: o.kind === 'gauge' ? gaugeCard(o, ent) : cameraCard(o, ent) };
        if (css['pointer-events'] === undefined) css['pointer-events'] = 'none'; /* display only */
        if (o.kind === 'camera' && css.overflow === undefined) css.overflow = 'hidden';
        ['padding'].forEach((k) => { delete css[k]; });
      } else if (o.kind === 'graph') {
        cf[o.id] = { card: graphCard(o, ent) };
        /* the graph is not clicked; the mouse "sees" it only with the bubble turned on */
        if (css['pointer-events'] === undefined && !(o.graph && (o.graph.hover || (o.graph.anim && o.graph.animTap)))) css['pointer-events'] = 'none';
        if (css.overflow === undefined) css.overflow = 'hidden';
        ['padding'].forEach((k) => { delete css[k]; });
      } else if (o.kind === 'media') {
        cf[o.id] = { card: mediaCard(o, ent) };
        if (css['pointer-events'] === undefined) css['pointer-events'] = 'none'; /* the list itself takes the clicks (.box { pointer-events:auto }) */
        ['padding'].forEach((k) => { delete css[k]; });
      } else if (o.kind === 'lyrics') {
        cf[o.id] = { card: lyricsCard(o, ent) };
        if (css['pointer-events'] === undefined) css['pointer-events'] = 'none'; /* scrolling is taken only by the text itself in "Manual scroll" mode */
        ['padding'].forEach((k) => { delete css[k]; });
      } else if (o.kind === 'switch') {
        cf[o.id] = { card: switchCard(o, ent) };
        ['padding'].forEach((k) => { delete css[k]; });
      } else if (o.kind === 'resolution') {
        cf[o.id] = { card: { type: 'custom:mcd2-resolution' } };
        css['pointer-events'] = 'none'; delete css.padding;
      } else if (o.kind === 'keypad') {
        cf[o.id] = { card: keypadCard(o, ent) };
        ['padding'].forEach((k) => { delete css[k]; });
      } else if (o.kind === 'pager') {
        cf[o.id] = { card: pagerCard(o, cfg) };
        if (css['pointer-events'] === undefined) css['pointer-events'] = 'none'; /* only the dots / tabs take clicks */
        ['padding'].forEach((k) => { delete css[k]; });
      } else if (o.kind === 'select') {
        cf[o.id] = { card: selectCard(o, ent, cfg) };
        if (css['pointer-events'] === undefined) css['pointer-events'] = 'none'; /* the select field itself takes the click (.fld { pointer-events:auto }) */
      } else if (o.kind === 'buttons') {
        cf[o.id] = { card: buttonsCard(o, ent) };
        /* gaps between buttons do not swallow the click; the buttons take it themselves (.btn { pointer-events:auto }) */
        if (css['pointer-events'] === undefined) css['pointer-events'] = 'none';
      } else if (nested) {
        /* an object without its own action and entity is "transparent" to the mouse – the click lands on the parent that runs the action (nothing runs twice) */
        if (css['pointer-events'] === undefined) css['pointer-events'] = (o.passClick || inheritsAct(o)) ? 'none' : 'auto';
        if (css.display === 'flex') delete css.display;
        delete css['align-items']; delete css['justify-content'];
        const pad = css.padding; delete css.padding;
        if (o.kind === 'group') {
          let gp = o.group || {}; const oc = o.css || {};
          /* Scale / rotation of a Free group pivots around the middle of its content: the objects of a group can lie far from the box of the group itself (their X / Y are counted from the corner of the group), and the default pivot (the middle of the group box) would then fling them away when the scale changes. Only when the middle of the content is outside the group box and no own center (transform-origin) is set. */
          if (gp.dir === 'free' && /(scale|rotate)\(/.test(String(css.transform || '')) && !css['transform-origin']) {
            const pxn = (v) => (v != null && /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim()) ? parseFloat(v) : NaN), K = (o.children || []).filter((c) => c && !c.hidden);
            if (K.length && K.every((c) => ['left', 'top', 'width', 'height'].every((k) => !isNaN(pxn((c.css || {})[k]))))) {
              const x0 = Math.min(...K.map((c) => pxn(c.css.left))), y0 = Math.min(...K.map((c) => pxn(c.css.top))), x1 = Math.max(...K.map((c) => pxn(c.css.left) + pxn(c.css.width))), y1 = Math.max(...K.map((c) => pxn(c.css.top) + pxn(c.css.height)));
              const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, gw = pxn(oc.width), gh = pxn(oc.height);
              if (!(cx >= 0 && cx <= gw && cy >= 0 && cy <= gh)) css['transform-origin'] = Math.round(cx * 10) / 10 + 'px ' + Math.round(cy * 10) / 10 + 'px';
            }
          }
          /* an empty group without dimensions is 100 × 100 px (so it can be grabbed and something inserted); with content it adapts to the content */
          if (!(o.children && o.children.length)) { if (oc.width == null || oc.width === '') css['min-width'] = '100px'; if (oc.height == null || oc.height === '') css['min-height'] = '100px'; }
          if ((gp.fill === undefined || gp.dir === 'free') && inGrid) { gp = Object.assign({}, gp, { fill: true }); o = Object.assign({}, o, { group: gp }); } /* in a grid it fills the cell like other objects until "Fill" is turned off */
          if (gp.fill) { if (inGrid) { css['align-self'] = 'stretch'; css['justify-self'] = 'stretch'; } else if (flow) css['flex-grow'] = '1'; } /* "Fill" takes precedence over the area alignment (center / start…) */ /* "Fill" applies even when the grid has its own item alignment */
          else if (inGrid) { if (!oc['align-self'] && !(cfg.grid && cfg.grid.alignItems)) css['align-self'] = 'start'; if (!oc['justify-self'] && !(cfg.grid && cfg.grid.justifyItems)) css['justify-self'] = 'start'; }
        }
        cf[o.id] = { card: buildInner(o, ent, pad, cfg, inh, zFlat) };
      } else {
        /* an ordinary object (text, icon, image, shape) never swallows a click – it passes to the card below it */
        if (css['pointer-events'] === undefined) css['pointer-events'] = 'none';
        if ((css['align-items'] || css['justify-content']) && !css.display) css.display = 'flex';
        ostEid = ostEntity(o, ent); ostOid = o.hovId || o.id; /* the state layer (a copy of the object) evaluates "mouse over object" by the original object – its own box is hidden */
        const c = contentHtml(o);
        cf[o.id] = c === '' ? '<span></span>' : c;
      }
      if (pePend) { css['pointer-events'] = pePend(css['pointer-events']); pePend = null; }
      if (soMode) { ostEid = ostEntity(o, ent); ostOid = o.hovId || o.id; css['pointer-events'] = `[[[ ${ostHead(ostEid)}${stateJs(objStates(o).filter((x) => x.showOnly).map((x) => ({ state: x.state, showOnly: true })))}return c.showOnly ? ${jsLit(css['pointer-events'] === undefined || String(css['pointer-events']).startsWith('[[[') ? 'auto' : css['pointer-events'])} : 'none'; ]]]`; } /* the object is not clickable while it is hidden */
      st[o.id] = cssList(css);
      stDefs(cfg).forEach((s) => {
        const ov = o.states && o.states[s.id]; if (!ov) return;
        const parts = splitOv(o, ov.css, nested);
        if (Object.keys(parts.wrap).length) (sst[s.id] = sst[s.id] || {})[o.id] = cssList(parts.wrap);
        if (!nested && contentChanged(o, ov)) {
          const c = contentHtml(variant(o, ov));
          (scf[s.id] = scf[s.id] || {})[o.id] = c === '' ? '<span></span>' : c;
        }
      });
    });
    return { cf, st, sst, scf, taps };
  }

  /* a nested card fills the parent's border box (children are positioned from the outer edge, as on the canvas) */
  function borderW(o) {
    const c = (o && o.css) || {};
    if (c['border-style'] === 'none') return 0;
    if (c['border-width']) return Math.max(0, num(c['border-width'], 0));
    const m = /(\d+(?:\.\d+)?)px/.exec(c.border || '');
    return m ? parseFloat(m[1]) : 0;
  }
  const hostCss = (o) => {
    const b = borderW(o);
    return ':host{display:block !important;max-width:none !important;flex:none !important;' + (b
      ? `margin:-${b}px !important;width:calc(100% + ${2 * b}px) !important;height:calc(100% + ${2 * b}px) !important}`
      : 'width:100% !important;height:100% !important}');
  };

  /* group: children are arranged side by side / one below another (flex), the group size adapts to the content unless it has a width / height or "Fill" */
  const groupFlex = (o, pad) => { const g = o.group || {}; if (g.dir === 'tabs') return { display: 'grid', 'align-items': 'stretch', 'justify-items': 'stretch', gap: '0', padding: pad || '0', 'box-sizing': 'border-box' }; if (g.dir === 'free' || (g.dir === 'grid' && !gridOn({ grid: g.grid }))) return { display: 'block', padding: pad || '0', 'box-sizing': 'border-box' }; if (g.dir === 'grid') return Object.assign(gridCss(g.grid), { padding: pad || '0', 'box-sizing': 'border-box' }); return { display: 'flex', 'flex-direction': g.dir === 'column' ? 'column' : 'row', 'flex-wrap': g.wrap ? 'wrap' : 'nowrap',
    gap: g.gap != null && g.gap !== '' ? bareLen(g.gap) : '8px', 'align-items': g.align || 'center', 'justify-content': g.justify || 'flex-start', padding: pad || '0', 'box-sizing': 'border-box' }; };
  const hostCssGroup = (o) => {
    const c = o.css || {}, g = o.group || {}, fx = !g.fill && !!c.width, fy = !g.fill && !!c.height, b = borderW(o);
    if (g.fill || (fx && fy)) return hostCss(o);
    return ':host{display:block !important;max-width:none !important;flex:none !important;width:' + (fx ? '100%' : 'max-content') + ' !important;height:' + (fy ? '100%' : 'auto') + ' !important' + (b ? `;margin:-${b}px !important` : '') + '}';
  };
  /* tabs: the pages are the objects inside the group (their tab name / icon / value are in o.tab) */
  function tabsCfg(o, cfg) {
    const g = o.group || {}, K = (o.children || []).filter((c) => c && !c.hidden).reverse(); /* the order of the tabs = the order in the layers list (the top one first) */
    const T = { oid: o.id, ids: K.map((c) => c.id), names: K.map((c) => String((c.tab && c.tab.name) || c.name || c.id)), icons: K.map((c) => String((c.tab && c.tab.icon) || '')), values: K.map((c) => String((c.tab && c.tab.value) || '')), hides: K.map((c) => !!(c.tab && c.tab.hide)), anims: K.map((c) => String((c.tab && c.tab.anim) || '')), invs: K.map((c) => !!(c.tab && c.tab.inv)), leaves: K.map((c) => !!(c.tab && c.tab.leave)), mss: K.map((c) => (c.tab && c.tab.ms !== undefined && c.tab.ms !== '' ? c.tab.ms : undefined)) };
    if (g.entity) T.entity = String(g.entity);
    if (g.def && T.ids.includes(g.def)) T.def = g.def;
    if (!IN_EDITOR && g.retTab && T.ids.includes(g.retTab) && +g.retSec > 0) { T.retTab = g.retTab; T.retSec = +g.retSec; } /* after the last click the strip returns to this tab */
    if (g.anim) T.anim = g.anim;
    if (g.ms !== undefined && g.ms !== '' && !isNaN(+g.ms)) T.ms = +g.ms;
    const B = {}; Object.keys(g.bar || {}).forEach((k) => { const v = g.bar[k]; if (v !== undefined && v !== '' && v !== null) B[k] = v; });
    if (Object.keys(B).length) T.bar = B;
    /* “Lock this tab”: a tab with a PIN – shown blurred / dark (or normal) with a keypad on top until the PIN is entered (not in the designer) */
    if (!IN_EDITOR) {
      const cl = cfg && cfg.lock && cfg.lock.on && cfg.lock.hash ? cfg.lock : null;
      const locks = K.map((c) => {
        const L = c.tab && c.tab.lock; if (!L || !L.on) return null;
        const own = L.pin !== 'card', hash = own ? L.hash : (cl && cl.hash), salt = own ? L.salt : (cl && cl.salt);
        if (!hash) return null;
        const r = { hash: String(hash), salt: String(salt || ''), kb: L.kb === 'pin' ? 'pin' : 'builtin', view: ['none', 'blur', 'dim', 'blurdim'].includes(L.view) ? L.view : 'blur', relock: ['leave', 'time', 'never'].includes(L.relock) ? L.relock : 'leave' };
        r.apply = L.apply === 'all' ? 'all' : 'content'; r.vpos = ['top', 'middle', 'bottom'].includes(L.vpos) ? L.vpos : 'top'; r.hpos = ['left', 'center', 'right'].includes(L.hpos) ? L.hpos : 'center';
        ['blur', 'bright', 'tint', 'length', 'tries', 'pause', 'secs', 'ox', 'oy'].forEach((k) => { if (L[k] !== undefined && L[k] !== '') r[k] = L[k]; });
        if (cfg && cfg.lock && isObj(cfg.lock.kp)) r.kp = cfg.lock.kp; /* the design of the built-in keypad is set once, in the Card lock section */
        return r;
      });
      if (locks.some(Boolean)) T.locks = locks;
    }
    return T;
  }
  function buildInner(o, ent, pad, cfg, inh, zcc) {
    const e = o.entity || ent;
    /* actions: own, otherwise inherited from the parent object / card (while the object has no entity of its own) */
    const act = {};
    ACTION_KEYS.forEach((k) => {
      if (o[k] && o[k].action) act[k] = withTarget(o[k], e);
      else if (!o.entity && inh && inh[k]) act[k] = clone(inh[k]);
    });
    const eff = {};
    ACTION_KEYS.forEach((k) => { if (act[k] && act[k].action !== 'none') eff[k] = act[k]; });
    /* a page of Tabs always fills the whole page area (its width / height are ignored, otherwise a page would collapse or float in the area) */
    const pages = o.kind === 'group' && (o.group || {}).dir === 'tabs' ? (o.children || []).map((c) => (c && c.css ? Object.assign({}, c, { css: Object.assign({}, c.css, { width: '100%', height: '100%' }) }) : c)) : o.children;
    const GG = o.kind === 'group' && (o.group || {}).dir === 'grid' && gridOn({ grid: o.group.grid }); /* a Grid group: its objects sit in the areas of the group grid */
    const gfree = o.kind === 'group' && ((o.group || {}).dir === 'free' || (o.group || {}).dir === 'grid' && !GG);
    nestDepth++; const kids = buildFields(pages, e, GG ? Object.assign({}, cfg, { grid: o.group.grid }) : cfg, GG ? true : undefined, eff, o.kind === 'group' && !gfree && !GG, zcc >= 0 ? zcc : 0); nestDepth--;
    const defs = stDefs(cfg);
    const cf = {}, st = {};
    ostEid = e || ''; nestDepth++; const c = contentHtml(o); nestDepth--;
    const anyContentOv = defs.some((s) => contentChanged(o, o.states && o.states[s.id]));
    if (c !== '' || anyContentOv) {
      cf._content = c;
      st._content = cssList({ position: 'absolute', top: '0', left: '0', width: '100%', height: '100%', display: 'flex',
        'align-items': (o.css && o.css['align-items']) || 'center', 'justify-content': (o.css && o.css['justify-content']) || 'center', 'pointer-events': 'none',
        padding: pad, 'box-sizing': 'border-box' });
    }
    Object.assign(cf, kids.cf); Object.assign(st, kids.st);
    const isGrp = o.kind === 'group';
    const card = { type: 'custom:button-card', extra_styles: (isGrp ? hostCssGroup(o) : hostCss(o)) + (bgaKf(pages) ? '\n' + bgaKf(pages) : '') };
    if (e) card.entity = e;
    if (isGrp && (o.group || {}).dir === 'tabs') { card.mc_tabs = tabsCfg(o, cfg); if (zcc >= 0) { let zm = 1; (pages || []).forEach((q) => { const d = q ? flatDepth(q) : 0; if (d) zm = Math.max(zm, Math.pow(1000, d)); }); Object.assign(card.mc_tabs, { flat: 1, zb: zcc, zm }); } } /* a flattened Tabs: the tab bar, the arrows and the lock overlay get z-indices in the layer range of the tabs (see flatGroup) */
    if (kids.taps && Object.keys(kids.taps).length) card.mc_taps = kids.taps;
    Object.assign(card, { show_name: false, show_icon: false, show_state: false, show_label: false });
    ACTION_KEYS.forEach((k) => {
      if (act[k] && !(inheritsAct(o) && inh && inh[k])) card[k] = act[k];
      else if (k === 'tap_action') card[k] = { action: 'none' };
    });
    /* actions of the object states: the active state's actions (the first state from the top that sets the action wins) replace the base ones – evaluated by the parent, applied in setConfig */
    const actSt = objStates(o).filter((x) => ACTION_KEYS.some((k) => x[k] && x[k].action)).map((x) => { const y = { state: x.state }; ACTION_KEYS.forEach((k) => { if (x[k] && x[k].action) y[k] = withTarget(x[k], e); }); return y; });
    if (actSt.length) { ostEid = ostEntity(o, ent); ostOid = o.hovId || o.id; card.mc_oact = `[[[ ${ostHead(ostEid)}${stateJs(actSt)}const r = {}; ['tap_action', 'hold_action', 'double_tap_action'].forEach((k) => { if (c[k] && c[k].action) r[k] = c[k]; }); return Object.keys(r).length ? r : null; ]]]`; }
    applyRipple(card, o);
    card.styles = {
      card: cssList(Object.assign({ width: '100%', height: '100%', padding: '0', margin: '0', border: 'none', 'border-radius': 'inherit', background: 'none',
        'box-shadow': 'none', position: 'relative', overflow: 'visible', color: 'inherit', font: 'inherit', 'text-align': 'inherit',
        cursor: (Object.keys(eff).length || actSt.length) ? 'pointer' : 'default' }, rippleVars(o))),
      grid: cssList(isGrp ? groupFlex(o, pad) : { display: 'block' }),
      custom_fields: st,
    };
    if (Object.keys(cf).length) card.custom_fields = cf;
    /* nested card states: content (text / icon), padding and changes of the children */
    if (defs.length) {
      const entries = defs.map((s) => {
        const ov = o.states && o.states[s.id];
        const sCss = {}, sCf = {};
        if (ov) {
          const parts = splitOv(o, ov.css, true);
          if (Object.keys(parts.content).length) sCss._content = cssList(parts.content);
          if (contentChanged(o, ov)) sCf._content = contentHtml(variant(o, ov));
        }
        Object.assign(sCss, kids.sst[s.id] || {}); Object.assign(sCf, kids.scf[s.id] || {});
        const en = condEntry(s, cfg, false);
        if (Object.keys(sCss).length) en.styles = { custom_fields: sCss };
        if (Object.keys(sCf).length) en.custom_fields = sCf;
        return en;
      });
      if (entries.some((x) => x.styles || x.custom_fields)) card.state = entries;
    }
    return card;
  }

  function gridCss(g) {
    const c = { display: 'grid' };
    if (g.columns) c['grid-template-columns'] = bareLen(g.columns);
    if (g.rows) c['grid-template-rows'] = bareLen(g.rows);
    c['grid-template-areas'] = g.areas.map((r) => String(r).trim()).filter(Boolean).map((r) => '"' + r.replace(/["']/g, '') + '"').join('\n');
    if (g.gap) c.gap = bareLen(g.gap);
    if (/^(start|center|end|stretch)$/.test(g.justifyItems || '')) c['justify-items'] = g.justifyItems;
    if (/^(start|center|end|stretch)$/.test(g.alignItems || '')) c['align-items'] = g.alignItems;
    return c;
  }
  /* The border of the main card is drawn as an "outline" inside the card. A real border would shift the origin of object coordinates
   * (absolute positions are measured from the inner edge of the border), so changing the border in a state would make the content jump by its width. */
  const BORDER_KEYS = ['border', 'border-width', 'border-style', 'border-color'];
  const BSTYLE = /(^|\s)(none|hidden|solid|dashed|dotted|double|groove|ridge|inset|outset)(?=\s|$)/;
  const BWIDTH = /(^|\s)(-?\d*\.?\d+(?:px|em|rem)?|thin|medium|thick)(?=\s|$)/;
  function effBorder(c) {
    let w = '', st = '', col = '';
    if (c.border) {
      let t = ' ' + String(c.border).trim() + ' ';
      const ms = BSTYLE.exec(t); if (ms) { st = ms[2]; t = t.replace(ms[0], ' '); }
      const mw = BWIDTH.exec(t); if (mw) { w = mw[2]; t = t.replace(mw[0], ' '); }
      col = t.trim();
    }
    if (c['border-width']) w = String(c['border-width']).trim();
    if (c['border-style']) st = String(c['border-style']).trim();
    if (c['border-color']) col = String(c['border-color']).trim();
    return { w, st, col };
  }
  /* card css (base or a state change) → border is replaced by outline; baseCss = the base the state change is merged with */
  function borderToOutline(css, baseCss) {
    if (!css || !BORDER_KEYS.some((k) => k in css)) return css;
    const base = Object.assign({}, baseCss || {});
    if ('border' in css) ['border-width', 'border-style', 'border-color'].forEach((k) => delete base[k]);
    const m = Object.assign(base, css);
    const e = effBorder(m);
    const out = {}; Object.keys(css).forEach((k) => { if (!BORDER_KEYS.includes(k)) out[k] = css[k]; });
    let w = e.w === 'thin' ? '1px' : e.w === 'thick' ? '5px' : (e.w === 'medium' || (!e.w && e.st && e.st !== 'none')) ? '3px' : e.w;
    if (/^-?\d*\.?\d+$/.test(w)) w = w + 'px';
    const off = !w ? '' : (/^\d*\.?\d+px$/.test(w) ? '-' + w : 'calc(-1 * ' + w + ')');
    if (!e.st || e.st === 'none' || e.st === 'hidden' || !w || parseFloat(w) === 0) { if (baseCss !== undefined) { out.outline = 'none'; out['outline-offset'] = '0'; } }
    else { out.outline = w + ' ' + e.st + (e.col ? ' ' + e.col : ''); out['outline-offset'] = off; }
    out.border = 'none'; /* own border replaces the border that ha-card gets from the HA theme (otherwise it would stay on top, even at 0px) */
    return out;
  }
  /* the other way round on import: outline with a negative offset = card border */
  function outlineToBorder(css) {
    if (!css || !css.outline) return css;
    if (css.outline === 'none') { delete css.outline; delete css['outline-offset']; css.border = 'none'; return css; }
    if (/^-|^calc\(-1/.test(String(css['outline-offset'] || ''))) { css.border = css.outline; delete css.outline; delete css['outline-offset']; }
    return css;
  }

  /* ═════════════ dynamic entity: the entity field can be a template [[[ … ]]] returning an entity ID (e.g. from an input_select) ═════════════ */
  const SEEK_ANCHOR = new Map(); /* seek bar of a media player: the position anchor survives rebuilding of the card */
  const DYN_RE = /^\s*\[\[\[([\s\S]*)\]\]\]\s*$/;
  const isDynKey = (k) => k === 'entity' || k === 'entity_id';
  function dynEval(str, hass) {
    const m = DYN_RE.exec(String(str || '')); if (!m) return str;
    let b = m[1]; if (!/\breturn\b/.test(b)) b = 'return (' + b + ');';
    try { const r = new Function('states', 'hass', 'user', b)((hass && hass.states) || {}, hass || { states: {} }, hass && hass.user); return r == null ? '' : String(r).trim(); } catch (e) { return ''; }
  }
  function dynList(cfg) {
    const out = [];
    const rec = (x, pk) => { if (Array.isArray(x)) x.forEach((y) => rec(y)); else if (x && typeof x === 'object') Object.keys(x).forEach((k) => { if (k === 'thSpec' || k === '__dyn') return; const v = x[k]; if (isDynKey(k) && typeof v === 'string' && DYN_RE.test(v)) out.push(v); else rec(v, k); }); };
    rec(cfg); return out;
  }
  function resolveDyn(cfg, hass) {
    if (!dynList(cfg).length) return cfg;
    const c = clone(cfg);
    const rec = (x) => { if (Array.isArray(x)) x.forEach(rec); else if (x && typeof x === 'object') Object.keys(x).forEach((k) => { if (k === 'thSpec') return; const v = x[k]; if (isDynKey(k) && typeof v === 'string' && DYN_RE.test(v)) x[k] = dynEval(v, hass); else rec(v); }); };
    rec(c); return c;
  }
  /* action data: [[[ … ]]] values are evaluated at the moment of the click (e.g. a URL from a Select object, entity state / attribute) */
  function actData(d, hass, eid) {
    const st = (hass && hass.states) || {}, ent = eid ? st[eid] : undefined;
    const ev = (v) => {
      if (typeof v === 'string') { const m = DYN_RE.exec(v); if (!m) return v; let b = m[1]; if (!/\breturn\b/.test(b)) b = 'return (' + b + ');'; try { return new Function('states', 'entity', 'hass', 'user', b)(st, ent, hass || { states: {} }, hass && hass.user); } catch (e) { console.warn('[magic-cards] error in action data:', e); return ''; } }
      if (Array.isArray(v)) return v.map(ev);
      if (v && typeof v === 'object') { const r = {}; Object.keys(v).forEach((k) => { r[k] = ev(v[k]); }); return r; }
      return v;
    };
    return ev(d);
  }
  const dynSig = (cfg, hass) => dynList(cfg).map((t) => dynEval(t, hass)).join('|');
  /* box-shadow split into the inset part and the rest (the commas inside rgba() do not split) */
  const shadowSplit = (v) => {
    const parts = []; let d = 0, cur = '';
    String(v || '').split('').forEach((ch) => { if (ch === '(') d++; else if (ch === ')') d--; if (ch === ',' && d === 0) { parts.push(cur.trim()); cur = ''; } else cur += ch; });
    if (cur.trim()) parts.push(cur.trim());
    const isIn = (x) => /(^|\s)inset(\s|$)/i.test(x);
    return { inset: parts.filter(isIn), rest: parts.filter((x) => !isIn(x)) };
  };
  /* card background image: adjusts rootCss (background-*) and returns a separate layer if needed (transparency / blur) */
  function bgBuild(cfg, rootCss) {
    let bgLayer = null;
    if (cfg.bg_image && cfg.bg_image.src) {
      const bi = cfg.bg_image, src = String(bi.src), grad = /gradient\(/i.test(String(rootCss.background || '')) ? String(rootCss.background) : '';
      const FIT = { cover: ['cover', 'no-repeat'], contain: ['contain', 'no-repeat'], stretch: ['100% 100%', 'no-repeat'], auto: ['auto', 'no-repeat'], repeat: ['auto', 'repeat'] };
      let [sz, rp] = FIT[bi.fit] || FIT.cover, pos = /^[a-z0-9% .-]+$/i.test(String(bi.pos || '')) ? String(bi.pos) : 'center';
      const zm = parseFloat(bi.zoom), bx = parseFloat(bi.x), by = parseFloat(bi.y);
      if (zm > 0) sz = zm + '% auto'; /* custom size: % of the card width, height from the aspect ratio */
      if (!isNaN(bx) || !isNaN(by)) pos = (isNaN(bx) ? 50 : bx) + '% ' + (isNaN(by) ? 50 : by) + '%'; /* 50 % = stred, posun v osiach X a Y */
      const op = bi.opacity != null && bi.opacity !== '' ? Math.min(100, Math.max(0, parseFloat(bi.opacity))) : 100, bl = Math.max(0, parseFloat(bi.blur) || 0);
      const isT = /^\s*\[\[\[/.test(src), inner = isT ? src.replace(/^\s*\[\[\[/, '').replace(/\]\]\]\s*$/, '') : '';
      /* from a template the address is a value of an entity: quotes and < > are percent-encoded before it goes into the HTML / CSS */
      const enc = `String((() => { ${inner} })() || '').replace(/["'<>]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase())`;
      if (op < 100 || bl > 0) {
        /* transparency and blur are possible only on a separate layer below the objects (the gradient stays on the card background) */
        const e = Math.ceil(bl * 2), css = `position:absolute;inset:${e ? '-' + e + 'px' : '0'};background-repeat:${rp};background-size:${sz};background-position:${pos};` + (op < 100 ? `opacity:${op / 100};` : '') + (bl > 0 ? `filter:blur(${bl}px);` : '');
        /* an inset shadow of the card would be hidden below this layer, so it is drawn on top of the image (variable --mcd-inset is set on the card) */
        const ovl = '<div style="position:absolute;inset:0;border-radius:inherit;box-shadow:var(--mcd-inset,none);pointer-events:none"></div>';
        const html = isT ? `[[[ const __u = ${enc}; return __u ? '<div style="${css}background-image:url(\\'' + __u + '\\')"></div>${ovl}' : ''; ]]]`
          : `<div style="${css}background-image:url('${src.replace(/'/g, '%27').replace(/"/g, '%22')}')"></div>${ovl}`;
        bgLayer = { html, css: [{ position: 'absolute' }, { inset: '0' }, { 'z-index': '0' }, { overflow: 'hidden' }, { 'border-radius': rootCss['border-radius'] || 'inherit' }, { 'pointer-events': 'none' }] };
      } else {
        if (isT) rootCss['background-image'] = `[[[ const __u = ${enc}; return __u ? 'url("' + __u + '")' + ${JSON.stringify(grad ? ', ' + grad : '')} : ${JSON.stringify(grad || 'none')}; ]]]`;
        else rootCss['background-image'] = `url("${src.replace(/"/g, '%22')}")` + (grad ? ', ' + grad : '');
        rootCss['background-size'] = grad ? sz + ', auto' : sz;
        rootCss['background-repeat'] = grad ? rp + ', no-repeat' : rp;
        rootCss['background-position'] = grad ? pos + ', center' : pos;
      }
    }
    return bgLayer;
  }
  /* an object that changes more than css / texts in a card state (kind sections, mask, animation…): the changes become entity-like object states whose condition is "this card state is the active one" – the object states are then drawn as everywhere else */
  function cardStatesToOst(cfg) {
    const defs = Array.isArray(cfg.state_defs) ? cfg.state_defs : [];
    if (!defs.length || !Array.isArray(cfg.objects)) return cfg;
    const LIGHT = new Set(['css'].concat(CONTENT_KEYS, ['thSpec']));
    const heavy = (o) => o.states && isObj(o.states) && OST_KINDS.includes(o.kind) && defs.some((d) => o.states[d.id] && Object.keys(o.states[d.id]).some((k) => !LIGHT.has(k) && !(isObj(o.states[d.id][k]) && !Object.keys(o.states[d.id][k]).length)));
    let any = false; walk(cfg.objects, (o) => { if (heavy(o)) any = true; });
    if (!any) return cfg;
    const P = defs.map((d) => {
      const e = condEntry(d, cfg, false);
      if (e.operator === 'default') return 'true';
      if (e.operator === 'hover') return 'false';
      let b = String(e.value || '').replace(/^\[\[\[\s*/, '').replace(/\s*\]\]\]$/, '').trim(); if (!/\breturn\b/.test(b)) b = 'return (' + b + ');';
      return '(function(){ ' + b + ' })()';
    });
    const nonDef = defs.map((d) => !(d.cond && d.cond.kind === 'default'));
    const act = defs.map((d, i) => {
      const prev = P.filter((_, j) => j < i && nonDef[j]).map((x) => '!(' + x + ')');
      return '[[[ return ' + prev.concat(nonDef[i] ? ['(' + P[i] + ')'] : []).concat(!nonDef[i] ? ['true'] : []).join(' && ') + '; ]]]';
    });
    const c = Object.assign({}, cfg, { objects: clone(cfg.objects) });
    walk(c.objects, (o) => {
      if (!heavy(o)) return;
      const add = [];
      defs.forEach((d, i) => { const sd = o.states[d.id]; if (sd && Object.keys(sd).length) add.push(Object.assign({}, sd, { state: act[i] })); });
      o.ostates = add.concat(Array.isArray(o.ostates) ? o.ostates : []); delete o.states;
    });
    return c;
  }
  function buildConfig(cfg) {
    IN_EDITOR = cfg.__preview !== undefined && cfg.__preview !== null;
    if (cfg.__preview !== undefined && cfg.__preview !== null) cfg = flattenState(cfg, cfg.__preview);
    else cfg = cardStatesToOst(cfg);
    /* objects marked for the card lock (lockrole) are not drawn in the normal card – only the lock shows them; in the designer they are always visible */
    if (!IN_EDITOR && !cfg.__lockLayer && Array.isArray(cfg.objects) && cfg.objects.some((o) => o && o.lockrole)) cfg = Object.assign({}, cfg, { objects: cfg.objects.filter((o) => !(o && o.lockrole)) });
    const defs = stDefs(cfg);
    const grid = gridOn(cfg);
    const rootAct = {};
    ACTION_KEYS.forEach((k) => { if (cfg[k] && cfg[k].action && cfg[k].action !== 'none') rootAct[k] = withTarget(cfg[k], cfg.entity); });
    const { cf, st, sst, scf, taps } = buildFields(cfg.objects, cfg.entity, cfg, grid, rootAct);
    const rootCss = Object.assign({ position: 'relative', overflow: 'hidden', padding: '0', 'box-sizing': 'border-box', height: dimCss(cfg.height, 200) },
      cfg.width ? { width: dimCss(cfg.width) } : {}, borderToOutline(cfg.css || {}));
    /* the card "Height" and "Width" fields apply in the base; css.height/css.width does not override them (a difference in a state goes through states) */
    if (cfg.height != null && String(cfg.height).trim() !== '' && rootCss.height !== undefined) rootCss.height = dimCss(cfg.height, 200);
    if (cfg.width) rootCss.width = dimCss(cfg.width);
    /* height in % (HA sections): the card must not shrink below the grid content – the section row grows rather than clip the content */
    const noHeight = grid && (cfg.height == null || String(cfg.height).trim() === '' || String(cfg.height).trim() === 'auto');
    if (noHeight) rootCss.height = IN_EDITOR ? 'auto' : '100%';
    if (noHeight && IN_EDITOR) rootCss['min-height'] = dimCss(cfg.preview_height, 200);
    if (!IN_EDITOR && (noHeight || isRelDim(cfg.height)) && !(cfg.css && cfg.css['min-height'])) rootCss['min-height'] = 'min-content';
    /* background image of the whole card: an address or a template [[[ … ]]] (e.g. the entity_picture attribute); the gradient from the background stays below it as another layer */
    const rootCss0 = Object.assign({}, rootCss);
    const bgLayer = bgBuild(cfg, rootCss);
    if (bgLayer && rootCss['box-shadow']) { const sp = shadowSplit(rootCss['box-shadow']); if (sp.inset.length) { rootCss['--mcd-inset'] = sp.inset.join(', '); rootCss['box-shadow'] = sp.rest.length ? sp.rest.join(', ') : 'none'; } }
    /* mix-blend-mode goes on the host (outer element) so that it blends with the dashboard background, not only with the ha-card content */
    if (rootCss['backdrop-filter']) rootCss['-webkit-backdrop-filter'] = rootCss['backdrop-filter']; /* Safari */
    const hostBlend = rootCss['mix-blend-mode']; delete rootCss['mix-blend-mode'];
    const root = { type: 'custom:button-card', show_name: false, show_icon: false, show_state: false, show_label: false };
    if (cfg.entity) root.entity = cfg.entity;
    ACTION_KEYS.forEach((k) => {
      if (cfg[k] && cfg[k].action) root[k] = withTarget(cfg[k], cfg.entity);
      else if (k === 'tap_action') root[k] = { action: 'none' };
    });
    applyRipple(root, cfg);
    if (Object.keys(taps).length) root.mc_taps = taps;
    root.styles = { card: cssList(Object.assign(rootCss, rippleVars(cfg))), grid: cssList(grid ? gridCss(cfg.grid) : { display: 'block' }), custom_fields: bgLayer ? Object.assign({ mcd_bg: bgLayer.css }, st) : st };
    if (bgLayer) root.custom_fields = Object.assign({ mcd_bg: bgLayer.html }, cf);
    else if (Object.keys(cf).length) root.custom_fields = cf;
    if (defs.length) {
      /* background image in a state: own background-* and possibly a layer below the objects */
      const stBg = {}; let anyLayer = !!bgLayer;
      defs.forEach((d) => {
        const ov = cfg.states && cfg.states[d.id]; if (!ov || ov.bg_image === undefined) return;
        const tmp = Object.assign({}, rootCss0, (ov.css || {})), L = bgBuild(Object.assign({}, cfg, { bg_image: ov.bg_image }), tmp), props = {};
        ['background-image', 'background-size', 'background-repeat', 'background-position'].forEach((k) => { if (tmp[k] !== undefined) props[k] = tmp[k]; });
        if (props['background-image'] === undefined && cfg.bg_image && cfg.bg_image.src && !bgLayer) props['background-image'] = /gradient\(/i.test(String(tmp.background || '')) ? String(tmp.background) : 'none';
        stBg[d.id] = { props, layer: L }; if (L) anyLayer = true;
      });
      if (anyLayer && !bgLayer) { root.custom_fields = Object.assign({ mcd_bg: '' }, root.custom_fields || {}); root.styles.custom_fields = Object.assign({ mcd_bg: [{ display: 'none' }] }, root.styles.custom_fields || {}); }
      const entries = defs.map((s) => {
        const ov = cfg.states && cfg.states[s.id];
        const en = condEntry(s, cfg, true), styles = {};
        /* layout in a state: a different grid, or switching between grid and absolute positioning */
        const sgo = ov && isObj(ov.grid) ? ov.grid : null;
        const sOn = sgo ? (!sgo.off && Array.isArray(sgo.areas) && sgo.areas.some((r) => String(r).trim())) : grid;
        if (sgo) { const mg = Object.assign({}, cfg.grid || {}, sgo); delete mg.off; styles.grid = cssList(sOn ? gridCss(mg) : { display: 'block' }); }
        let sc = {};
        if (ov && ov.css && Object.keys(ov.css).length) { sc = borderToOutline(ov.css, cfg.css || {}); if (sc['backdrop-filter']) sc['-webkit-backdrop-filter'] = sc['backdrop-filter']; }
        if (ov && (ov.ripple !== undefined || ov.ripple_color !== undefined)) {
          const m = Object.assign({}, cfg, { ripple: ov.ripple !== undefined ? ov.ripple : cfg.ripple, ripple_color: ov.ripple_color !== undefined ? ov.ripple_color : cfg.ripple_color });
          Object.assign(sc, m.ripple === 'off' ? { '--ha-ripple-hover-opacity': '0', '--ha-ripple-pressed-opacity': '0' } : rippleVars(m));
        }
        if (stBg[s.id]) Object.assign(sc, stBg[s.id].props);
        /* inset shadow of the card with a background layer: drawn on the layer (see bgBuild); a state without the layer gives it back to the card */
        { const hasL = stBg[s.id] ? !!stBg[s.id].layer : !!bgLayer;
          if (hasL) { const bsv = sc['box-shadow'] !== undefined ? sc['box-shadow'] : (bgLayer ? undefined : rootCss0['box-shadow']); if (bsv !== undefined) { const sp = shadowSplit(bsv); sc['--mcd-inset'] = sp.inset.length ? sp.inset.join(', ') : 'none'; sc['box-shadow'] = sp.rest.length ? sp.rest.join(', ') : 'none'; } }
          else if (bgLayer) { if (sc['box-shadow'] === undefined && rootCss0['box-shadow'] !== undefined) sc['box-shadow'] = rootCss0['box-shadow']; sc['--mcd-inset'] = 'none'; } }
        if (Object.keys(sc).length) styles.card = cssList(sc);
        const cfs = Object.assign({}, sst[s.id] || {});
        if (sOn !== grid) (cfg.objects || []).forEach((o) => {
          if (o.hidden || o.abs) return;
          const c0 = Object.assign({}, o.css || {}, (o.states && o.states[s.id] && o.states[s.id].css) || {});
          const lay = sOn ? { position: 'static', left: 'auto', top: 'auto', right: 'auto', bottom: 'auto', 'align-self': c0['align-self'] || 'stretch' }
            : { position: 'absolute', left: c0.left, top: c0.top, right: c0.right, bottom: c0.bottom, 'align-self': 'auto', 'justify-self': 'auto' };
          cfs[o.id] = (cfs[o.id] || []).concat(cssList(lay));
        });
        /* an object that is outside the grid in the base (its ID is not an area there) but is placed in an area of this state's grid: it joins the grid in this state */
        if (sgo && sOn && grid && isObj(cfg.grid) && Array.isArray(cfg.grid.areas)) {
          const bN = new Set(cfg.grid.areas.join(' ').split(/\s+/)), sN = new Set(sgo.areas.join(' ').split(/\s+/));
          (cfg.objects || []).forEach((o) => {
            if (o.hidden || o.abs || bN.has(o.id) || !sN.has(o.id)) return;
            const c0 = Object.assign({}, o.css || {}, (o.states && o.states[s.id] && o.states[s.id].css) || {});
            cfs[o.id] = (cfs[o.id] || []).concat(cssList({ position: 'static', left: 'auto', top: 'auto', right: 'auto', bottom: 'auto', 'align-self': c0['align-self'] || 'stretch' }));
          });
        }
        if (stBg[s.id] && anyLayer) cfs.mcd_bg = stBg[s.id].layer ? stBg[s.id].layer.css : (bgLayer ? [{ display: 'none' }] : [{ display: 'none' }]);
        if (Object.keys(cfs).length) styles.custom_fields = cfs;
        if (Object.keys(styles).length) en.styles = styles;
        const ecf = Object.assign({}, scf[s.id] || {});
        if (stBg[s.id] && anyLayer) ecf.mcd_bg = stBg[s.id].layer ? stBg[s.id].layer.html : '';
        if (Object.keys(ecf).length) en.custom_fields = ecf;
        return en;
      });
      if (entries.some((x) => x.styles || x.custom_fields)) root.state = entries;
    }
    const hb = hostBlend && hostBlend !== 'normal' ? ':host{mix-blend-mode:' + hostBlend + ' !important}' : '';
    /* the main card ripple must lie below all objects (also below the first one with z-index 1) */
    root.extra_styles = RIP_RULE + '\n' + (bgaKf(cfg.objects) ? bgaKf(cfg.objects) + '\n' : '') + (hb ? hb + (cfg.extra_styles ? '\n' : '') : '') + (cfg.extra_styles || '');
    if (isObj(cfg.extra)) deepMerge(root, cfg.extra);
    return root;
  }

  /* ═════════════ minimal YAML serializer ═════════════ */
  const RESERVED = /^(true|false|null|yes|no|on|off|y|n|~)$/i;
  const ystr = (s) => (/^[A-Za-z_][A-Za-z0-9_.\-\/ ]*$/.test(s) && !/\s$/.test(s) && !RESERVED.test(s) ? s : JSON.stringify(s));
  const ykey = (k) => (/^[A-Za-z_][A-Za-z0-9_\-]*$/.test(k) && !RESERVED.test(k) ? k : JSON.stringify(k));
  function yscalar(prefix, v, ind) {
    if (typeof v === 'string' && v.includes('\n') && !/^[ \t]/.test(v)) {
      const pad = ' '.repeat(ind);
      const lines = v.replace(/\n$/, '').split('\n');
      return [prefix + (v.endsWith('\n') ? '|' : '|-'), ...lines.map((l) => (l === '' ? '' : pad + l))];
    }
    if (typeof v === 'string') return [prefix + ystr(v)];
    return [prefix + String(v)];
  }
  function ydump(v, ind) {
    const pad = ' '.repeat(ind), out = [];
    if (Array.isArray(v)) {
      v.forEach((it) => {
        if (isObj(it) || Array.isArray(it)) {
          const sub = ydump(it, ind + 2);
          if (!sub.length) out.push(pad + '- ' + (Array.isArray(it) ? '[]' : '{}'));
          else { sub[0] = pad + '- ' + sub[0].slice(ind + 2); out.push(...sub); }
        } else out.push(...yscalar(pad + '- ', it, ind + 2));
      });
    } else {
      Object.keys(v).forEach((k) => {
        const val = v[k]; if (val === undefined) return;
        if (isObj(val)) {
          if (!Object.keys(val).length) out.push(pad + ykey(k) + ': {}');
          else { out.push(pad + ykey(k) + ':'); out.push(...ydump(val, ind + 2)); }
        } else if (Array.isArray(val)) {
          if (!val.length) out.push(pad + ykey(k) + ': []');
          else { out.push(pad + ykey(k) + ':'); out.push(...ydump(val, ind)); }
        } else out.push(...yscalar(pad + ykey(k) + ': ', val, ind + 2));
      });
    }
    return out;
  }
  const toYaml = (v) => ydump(v, 0).join('\n') + '\n';

  /* ═════════════ minimal YAML parser (import of a finished card) ═════════════ */
  function parseYaml(text) {
    const lines = String(text).replace(/\r\n?/g, '\n').replace(/\t/g, '  ').split('\n');
    let i = 0;
    const err = (m) => new Error(`YAML, line ${Math.min(i + 1, lines.length)}: ${m}`);
    const ind = (l) => l.match(/^ */)[0].length;
    const isSeq = (t) => t === '-' || t.startsWith('- ');
    const skip = () => { while (i < lines.length && (/^\s*(#.*)?$/.test(lines[i]) || /^(---|\.\.\.)\s*$/.test(lines[i]))) i++; };
    function stripComment(s) {
      let q = null;
      for (let k = 0; k < s.length; k++) {
        const ch = s[k];
        if (q) {
          if (q === '"' && ch === '\\') k++;
          else if (ch === q) { if (q === "'" && s[k + 1] === "'") k++; else q = null; }
        } else if (ch === '"' || ch === "'") { if (k === 0 || /[\s\[{,:]/.test(s[k - 1])) q = ch; }
        else if (ch === '#' && (k === 0 || /\s/.test(s[k - 1]))) return s.slice(0, k);
      }
      return s;
    }
    function plain(s) {
      s = s.trim();
      if (s === '' || s === '~' || /^null$/i.test(s)) return null;
      if (/^(true|false)$/i.test(s)) return s.toLowerCase() === 'true';
      if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
      return s;
    }
    function dq(tok) { try { return JSON.parse(tok); } catch (e) { return tok.slice(1, -1); } }
    function flow(s) {
      let p = 0;
      const ws = () => { while (p < s.length && /\s/.test(s[p])) p++; };
      const quoted = () => {
        const q = s[p]; let k = p + 1;
        while (k < s.length) {
          if (q === '"' && s[k] === '\\') { k += 2; continue; }
          if (s[k] === q) { if (q === "'" && s[k + 1] === "'") { k += 2; continue; } break; }
          k++;
        }
        const tok = s.slice(p, k + 1); p = k + 1;
        return q === '"' ? dq(tok) : tok.slice(1, -1).replace(/''/g, "'");
      };
      const bare = (colon) => {
        const st = p;
        while (p < s.length && !',]}'.includes(s[p]) && !(colon && s[p] === ':' && (p + 1 >= s.length || /[\s,\]}]/.test(s[p + 1])))) p++;
        return plain(s.slice(st, p));
      };
      const val = () => {
        ws(); const c = s[p];
        if (c === '[') {
          p++; const a = []; ws(); if (s[p] === ']') { p++; return a; }
          for (;;) { a.push(val()); ws(); if (s[p] === ',') { p++; ws(); if (s[p] === ']') { p++; return a; } continue; } if (s[p] === ']') { p++; return a; } throw new Error('flow'); }
        }
        if (c === '{') {
          p++; const o = {}; ws(); if (s[p] === '}') { p++; return o; }
          for (;;) {
            ws(); const k = (s[p] === '"' || s[p] === "'") ? quoted() : bare(true); ws();
            if (s[p] === ':') { p++; o[k] = val(); } else o[k] = null;
            ws();
            if (s[p] === ',') { p++; ws(); if (s[p] === '}') { p++; return o; } continue; }
            if (s[p] === '}') { p++; return o; }
            throw new Error('flow');
          }
        }
        if (c === '"' || c === "'") return quoted();
        return bare(false);
      };
      const r = val(); ws(); if (p < s.length) throw new Error('flow'); return r;
    }
    function inline(raw) {
      const s = stripComment(raw).trim();
      if (s === '') return null;
      if (s[0] === '"' || s[0] === "'") {
        try { return flow(s); } catch (e) { return s[0] === '"' ? dq(s) : s.slice(1, -1).replace(/''/g, "'"); }
      }
      if (s[0] === '[' || s[0] === '{') { try { return flow(s); } catch (e) { return s; } }
      return plain(s);
    }
    function matchKey(t) {
      if (t[0] === '"' || t[0] === "'") {
        const q = t[0]; let k = 1;
        while (k < t.length) {
          if (q === '"' && t[k] === '\\') { k += 2; continue; }
          if (t[k] === q) { if (q === "'" && t[k + 1] === "'") { k += 2; continue; } break; }
          k++;
        }
        const rest = t.slice(k + 1);
        const m = /^\s*:(\s|$)/.exec(rest);
        if (!m) return null;
        const tok = t.slice(0, k + 1);
        return { key: q === '"' ? dq(tok) : tok.slice(1, -1).replace(/''/g, "'"), rest: rest.slice(m[0].length) };
      }
      const idx = t.search(/:(\s|$)/);
      if (idx < 0) return null;
      return { key: t.slice(0, idx).trim(), rest: t.slice(idx + 1) };
    }
    function blockScalar(d, ind0) {
      const buf = []; let bi = null;
      while (i < lines.length) {
        const l = lines[i];
        if (l.trim() === '') { buf.push(''); i++; continue; }
        const li = ind(l);
        if (li <= d) break;
        if (bi === null) bi = li;
        if (li < bi) break;
        buf.push(l.slice(bi)); i++;
      }
      let trailing = 0; while (buf.length && buf[buf.length - 1] === '') { buf.pop(); trailing++; }
      let t;
      if (ind0[0] === '|') t = buf.join('\n');
      else { t = ''; buf.forEach((l, k) => { if (k === 0) t = l; else if (l === '') t += '\n'; else t += (buf[k - 1] === '' ? '' : ' ') + l; }); }
      if (ind0.includes('-')) return t;
      if (ind0.includes('+')) return t + '\n'.repeat(trailing + 1);
      return t === '' ? '' : t + '\n';
    }
    function node(minIndent) {
      skip(); if (i >= lines.length) return null;
      const l = lines[i], d = ind(l);
      if (d < minIndent) return null;
      return isSeq(l.trim()) ? seq(d) : map(d);
    }
    function seq(d) {
      const arr = [];
      for (;;) {
        skip(); if (i >= lines.length) break;
        const l = lines[i]; if (ind(l) !== d) break;
        const t = l.trim(); if (!isSeq(t)) break;
        const rest = t === '-' ? '' : t.slice(1).trimStart();
        if (rest === '' || /^#/.test(rest)) { i++; skip(); arr.push(i < lines.length && ind(lines[i]) > d ? node(d + 1) : null); continue; }
        const off = l.indexOf(rest, d + 1);
        if (isSeq(rest) || matchKey(stripComment(rest).trim())) { lines[i] = ' '.repeat(off) + rest; arr.push(node(d + 1)); continue; }
        if (/^[|>][+-]?\d*\s*(#.*)?$/.test(rest)) { i++; arr.push(blockScalar(d, rest.trim().split(/\s/)[0])); continue; }
        arr.push(inline(rest)); i++;
      }
      return arr;
    }
    function map(d) {
      const obj = {};
      for (;;) {
        skip(); if (i >= lines.length) break;
        const l = lines[i], li = ind(l);
        if (li !== d) { if (li > d) throw err('unexpected indentation'); break; }
        const t = l.trim(); if (isSeq(t)) break;
        const m = matchKey(t); if (!m) throw err('expected “key: value”');
        i++;
        const rest = stripComment(m.rest).trim();
        let v;
        if (rest === '') {
          skip();
          if (i < lines.length) {
            const nd = ind(lines[i]), nt = lines[i].trim();
            if (nd > d) v = node(d + 1); else if (nd === d && isSeq(nt)) v = seq(d); else v = null;
          } else v = null;
        } else if (/^[|>][+-]?\d*$/.test(rest)) v = blockScalar(d, rest);
        else v = inline(m.rest);
        obj[m.key] = v;
      }
      return obj;
    }
    skip();
    if (i >= lines.length) return null;
    const first = lines[i].trim();
    if (!isSeq(first) && !matchKey(first)) return inline(lines.slice(i).join('\n'));
    const r = node(0);
    skip();
    if (i < lines.length) throw err('unexpected content');
    return r;
  }

  /* fix of the indentation of pasted YAML (typically after copying from a dashboard where the first line loses its indentation) */
  function fixYamlIndent(text) {
    const lines = String(text).replace(/\r\n?/g, '\n').replace(/\t/g, '  ').split('\n');
    const sig = [];
    lines.forEach((l, i) => { if (!/^\s*(#.*)?$/.test(l) && !/^(---|\.\.\.)\s*$/.test(l)) sig.push(i); });
    if (sig.length < 2) return lines.join('\n');
    const ind = (l) => l.match(/^ */)[0].length;
    const a = lines[sig[0]], b = lines[sig[1]];
    /* "- type: …" on the first line → unwrap the list with one item */
    if (/^\s*-\s+\S/.test(a)) {
      const base = ind(a);
      const inner = a.indexOf(a.trim().slice(1).trimStart(), base + 1);
      if (sig.slice(1).every((i) => ind(lines[i]) >= inner || ind(lines[i]) > base)) {
        lines[sig[0]] = ' '.repeat(inner) + a.trim().slice(1).trimStart();
      }
    }
    const a2 = lines[sig[0]];
    const hasInline = /^\s*[^#\s][^:]*:\s+\S/.test(a2) && !/:\s*[|>][+-]?\s*$/.test(a2);
    if (hasInline && ind(b) > ind(a2) && !/^\s*-/.test(b)) lines[sig[0]] = ' '.repeat(ind(b)) + a2.trim();
    /* the whole block indented (all lines indented equally) → remove the indentation */
    const min = Math.min(...sig.map((i) => ind(lines[i])));
    if (min > 0) sig.forEach((i) => { lines[i] = lines[i].slice(min); });
    return lines.join('\n');
  }

  /* repeated indentation fix driven by parser errors: a line with an "unexpected indentation" is aligned with the previous line
   * and its whole block moves with it (following lines indented equally or more). Returns the fixed text or null. */
  function autoFixYaml(text) {
    let lines = String(text).replace(/\r\n?/g, '\n').replace(/\t/g, '  ').split('\n');
    const ind = (l) => l.match(/^ */)[0].length;
    const blank = (l) => /^\s*(#.*)?$/.test(l) || /^(---|\.\.\.)\s*$/.test(l);
    for (let n = 0; n < 300; n++) {
      const cur = lines.join('\n');
      try { parseYaml(cur); return n ? cur : null; } catch (e) {
        const m = /line (\d+): unexpected indentation/.exec(e && e.message || '');
        if (!m) return null;
        const k = Number(m[1]) - 1; if (k < 1 || k >= lines.length) return null;
        let pj = k - 1; while (pj >= 0 && blank(lines[pj])) pj--;
        if (pj < 0) return null;
        const old = ind(lines[k]), to = ind(lines[pj]); if (old <= to) return null;
        const d = old - to;
        for (let j = k; j < lines.length; j++) {
          if (!blank(lines[j]) && ind(lines[j]) < old) break;
          if (!blank(lines[j])) lines[j] = lines[j].slice(Math.min(d, ind(lines[j])));
        }
      }
    }
    return null;
  }

  /* ═════════════ import of a finished custom:button-card into the designer ═════════════ */
  /* custom:layout-card (grid-layout) with button-card cards: a grid with areas; each card becomes an embedded Magic Cards card.
   * The button-card template (template) is not part of the pasted YAML, so the icon, name, label and background are assembled from variables. */
  function importLayoutCard(y) {
    const notes = [], note = (m) => { if (!notes.includes(m)) notes.push(m); };
    const lay = isObj(y.layout) ? y.layout : {};
    const cards = (Array.isArray(y.cards) ? y.cards : []).filter(isObj);
    if (!cards.length) throw new Error('The layout-card has no cards.');
    const arrCss = (l) => { const o = {}; if (Array.isArray(l)) l.forEach((it) => { if (isObj(it)) Object.keys(it).forEach((k) => { o[k] = String(it[k]); }); }); else if (isObj(l)) Object.keys(l).forEach((k) => { o[k] = String(l[k]); }); return o; };
    const used = new Set();
    const ids = cards.map((c, i) => {
      let id = String((isObj(c.view_layout) && c.view_layout['grid-area']) || ('card' + (i + 1))).replace(/[^A-Za-z0-9_-]/g, '_') || 'card' + (i + 1);
      const base = id; let n = 2; while (used.has(id)) id = base + '_' + (n++);
      used.add(id); return id;
    });
    let areas = typeof lay['grid-template-areas'] === 'string' ? lay['grid-template-areas'].split('\n').map((r) => r.trim().replace(/["']/g, '')).filter(Boolean) : [];
    let cols = lay['grid-template-columns'], rows = lay['grid-template-rows'];
    if (!areas.length) { areas = ids.slice(); cols = '1fr'; rows = ''; note('Layout “' + (y.layout_type || 'layout-card') + '” is not a grid with areas; the cards are stacked in a single column.'); }
    const objs = [];
    cards.forEach((c, i) => {
      const id = ids[i], V = isObj(c.variables) ? c.variables : {}, S = isObj(c.styles) ? c.styles : {};
      const o = { id, name: String(V.name && !/\[\[\[/.test(String(V.name)) ? V.name : id), kind: 'card', css: {} };
      if (c.type !== 'custom:button-card') { const raw = clone(c); delete raw.view_layout; o.card = raw; note('Card “' + id + '“ (' + (c.type || '?') + ') is embedded as the original card.'); objs.push(o); return; }
      const c2 = clone(c); ['view_layout', 'template', 'variables', 'aspect_ratio', 'lock'].forEach((k) => { delete c2[k]; });
      const hasTpl = !!(c.template || Object.keys(V).length);
      const sv = []; /* icon / name / label styles from the original card and its states are applied to the assembled objects */
      if (hasTpl) {
        if (isObj(c2.styles)) ['icon', 'name', 'label'].forEach((k) => { delete c2.styles[k]; });
        if (Array.isArray(c2.state)) c2.state.forEach((e, idx) => { if (isObj(e) && isObj(e.styles)) { sv[idx] = { icon: arrCss(e.styles.icon), name: arrCss(e.styles.name), label: arrCss(e.styles.label) }; ['icon', 'name', 'label'].forEach((k) => { delete e.styles[k]; }); } });
      }
      let r;
      try { r = importConfig(c2); } catch (e) { note('Card “' + id + '” could not be loaded: ' + (e && e.message ? e.message : e)); return; }
      const nested = r.cfg; nested.type = 'custom:magic-cards'; delete nested.width; delete nested.height;
      nested.css = Object.assign({}, nested.css || {}); if (!nested.css.height) nested.css.height = '100%';
      const extra = [];
      if (hasTpl) {
        const fs = (css) => { const z = {}; ['color', 'font-family', 'font-weight', 'font-size', 'text-align', 'opacity'].forEach((k) => { if (css[k]) z[k] = css[k]; }); return z; };
        const ic = arrCss(S.icon), nm = arrCss(S.name), lb = arrCss(S.label);
        if (V.background && !nested.css.background) nested.css.background = String(V.background);
        const px = (v, d) => (/^\d+(\.\d+)?(px)?$/.test(String(v || '')) ? parseFloat(v) : d);
        const mk = (suffix, kind, label, css, extraProps) => ({ id: id + '_' + suffix, name: label, kind, css, ...extraProps });
        const isz = px(ic.width, 40);
        if (V.icon) extra.push(mk('icon', 'icon', 'Icon', Object.assign({ left: '12px', top: '12px', width: isz + 'px', height: isz + 'px', display: 'flex', 'align-items': 'center', 'justify-content': 'center' }, fs(ic)), { icon: String(V.icon) }));
        if (V.name) extra.push(mk('name', 'text', 'Name', Object.assign({ left: '12px', right: '12px', bottom: '34px', height: '22px', 'font-size': '15px', display: 'flex', 'align-items': 'center', 'justify-content': 'flex-start' }, fs(nm)), { text: String(V.name) }));
        if (V.label) extra.push(mk('label', 'text', 'Label', Object.assign({ left: '12px', right: '12px', bottom: '12px', height: '20px', 'font-size': '13px', display: 'flex', 'align-items': 'center', 'justify-content': 'flex-start' }, fs(lb)), { text: String(V.label) }));
        const part = { icon: 'icon', name: 'name', label: 'label' };
        extra.forEach((x) => {
          const key = part[x.id.slice(id.length + 1)];
          sv.forEach((st, idx) => { const css = st && fs(st[key]); if (css && Object.keys(css).length) { x.states = x.states || {}; x.states['st_' + (idx + 1)] = { css }; } });
        });
        note('Template “' + (c.template || 'button-card') + '” is not part of the pasted YAML; the look of the buttons (icon, name, label, background) was built from the variables. Check it and fine-tune it.');
      }
      /* layout on the canvas: the card becomes a wrapper box in a grid cell, its objects are its children */
      const kids = extra.concat(nested.objects || []);
      const defs = Array.isArray(nested.state_defs) ? nested.state_defs : [];
      const stVal = {}; defs.forEach((d) => { if (d && d.cond && d.cond.kind === 'state' && d.cond.op === '==') stVal[d.id] = d.cond.value; });
      const toOst = (st) => Object.keys(st || {}).filter((k) => stVal[k] !== undefined && st[k] && st[k].css).map((k) => ({ state: stVal[k], css: Object.assign({}, st[k].css) }));
      const wrapCss = Object.assign({}, nested.css || {}); delete wrapCss.width; delete wrapCss.height; delete wrapCss.overflow;
      const box = { id, name: o.name, kind: 'box', css: Object.assign({ overflow: 'hidden' }, wrapCss) };
      if (nested.entity) box.entity = nested.entity;
      ['tap_action', 'hold_action', 'double_tap_action'].forEach((k) => { if (nested[k]) box[k] = nested[k]; });
      if (nested.ripple) box.ripple = nested.ripple;
      const wo = toOst(nested.states); if (wo.length) box.ostates = wo;
      kids.forEach((k) => { const ko = toOst(k.states); if (ko.length) k.ostates = ko; delete k.states; });
      if (defs.length && defs.some((d) => !stVal[d.id] && stVal[d.id] !== '')) note('Card “' + id + '”: states with a condition other than “equals” (e.g. template, otherwise) are not carried over; add them in the object → States.');
      box.children = kids;
      if (box.entity) kids.forEach((k) => { if (!k.entity) k.entity = box.entity; });
      objs.push(box);
      if (c.aspect_ratio) note('The aspect ratio (aspect_ratio) is not carried over; the cards fill the grid area.');
    });
    /* grid cells → absolute positions on a 360×360 canvas */
    const W = 360, H = 360, gp = String(lay['grid-gap'] || lay.gap || '0').trim().split(/\s+/).map((x) => parseFloat(x) || 0);
    const rg = gp[0] || 0, cg = gp.length > 1 ? gp[1] : gp[0] || 0;
    const aRows = areas.map((r) => r.split(/\s+/).filter(Boolean)), nc = Math.max(1, ...aRows.map((r) => r.length)), nr = aRows.length;
    const tr = (str, n, total, gapv) => {
      let t = String(str || '').replace(/repeat\(\s*(\d+)\s*,\s*([^)]*)\)/g, (m0, k, v) => Array(+k).fill(v).join(' ')).split(/\s+/).filter(Boolean).map((x) => { let m; if ((m = /^([\d.]+)px$/.exec(x))) return { px: +m[1] }; if ((m = /^([\d.]+)fr$/.exec(x))) return { fr: +m[1] }; return { fr: 1 }; });
      while (t.length < n) t.push({ fr: 1 }); t = t.slice(0, n);
      const fixed = t.reduce((a, x) => a + (x.px || 0), 0), frs = t.reduce((a, x) => a + (x.fr || 0), 0), free = Math.max(0, total - fixed - gapv * (n - 1));
      return t.map((x) => (x.px != null ? x.px : (frs ? free * x.fr / frs : 0)));
    };
    const cw = tr(cols, nc, W, cg), rh = tr(rows, nr, H, rg);
    const cx = [], ry = []; let ax = 0, ay = 0; cw.forEach((w) => { cx.push(ax); ax += w + cg; }); rh.forEach((h) => { ry.push(ay); ay += h + rg; });
    const r2 = (x) => Math.round(x * 100) / 100;
    objs.forEach((ob) => {
      let r0 = -1, r1 = -1, c0 = 99, c1 = -1;
      aRows.forEach((row, ri) => row.forEach((nm, ci) => { if (nm === ob.id) { if (r0 < 0) r0 = ri; r1 = ri; c0 = Math.min(c0, ci); c1 = Math.max(c1, ci); } }));
      if (r0 < 0) { note('Card “' + ob.id + '” is not in areas; it got the whole area.'); r0 = 0; r1 = nr - 1; c0 = 0; c1 = nc - 1; }
      const w = cx[c1] + cw[c1] - cx[c0], h = ry[r1] + rh[r1] - ry[r0];
      ob.css = Object.assign({}, ob.css, { left: r2(cx[c0]) + 'px', top: r2(ry[r0]) + 'px', width: r2(w) + 'px', height: r2(h) + 'px' });
    });
    const cfg = { type: 'custom:magic-cards', width: W, height: H, css: {}, objects: objs };
    note('Loaded: ' + objs.length + ' cards laid out on a canvas of ' + W + '×' + H + ' according to the grid (' + nr + ' rows). They are ordinary objects you can keep editing; change the canvas size in Card → Width, height.');
    return { cfg: normalize(cfg), notes };
  }

  function importConfig(y) {
    if (Array.isArray(y) && y.length === 1) y = y[0];
    if (!isObj(y)) throw new Error('A card configuration is expected (an object with the keys type, styles, custom_fields …).');
    if (y.type === 'custom:magic-cards' || y.type === 'custom:multi-card-designer2' || y.type === 'custom:multi-card-designer' || y.type === 'custom:button-card-designer' || Array.isArray(y.objects)) return { cfg: normalize(clone(y)), notes: ['Designer configuration loaded.'] };
    if (y.type === 'custom:layout-card' || (Array.isArray(y.cards) && y.layout_type)) return importLayoutCard(y);
    const notes = [];
    const note = (m) => { if (!notes.includes(m)) notes.push(m); };
    const toCss = (l) => {
      const o = {};
      if (Array.isArray(l)) l.forEach((it) => { if (isObj(it)) Object.keys(it).forEach((k) => { o[k] = String(it[k]); }); });
      else if (isObj(l)) Object.keys(l).forEach((k) => { o[k] = String(l[k]); });
      if (o['background-color'] && !o.background) { o.background = o['background-color']; delete o['background-color']; }
      return o;
    };
    const tpl = (v) => { const m = /^\s*\[\[\[([\s\S]*)\]\]\]\s*$/.exec(String(v)); return m ? m[1].trim() : null; };
    const cfg = { type: 'custom:magic-cards', css: {}, objects: [] };
    const extra = {};
    const known = ['type', 'entity', 'styles', 'custom_fields', 'state', 'tap_action', 'hold_action', 'double_tap_action', 'show_ripple', 'extra_styles'];
    Object.keys(y).forEach((k) => {
      if (known.includes(k)) return;
      if (['show_name', 'show_icon', 'show_state', 'show_label'].includes(k) && y[k] === false) return;
      extra[k] = y[k];
    });
    if (y.entity) cfg.entity = y.entity;
    ACTION_KEYS.forEach((k) => { if (isObj(y[k]) && y[k].action && !(k === 'tap_action' && y[k].action === 'none')) cfg[k] = clone(y[k]); });
    if (y.show_ripple === true) cfg.ripple = 'on'; else if (y.show_ripple === false) cfg.ripple = 'off';
    if (typeof y.extra_styles === 'string') {
      let ex = y.extra_styles;
      [RIP_RULE, RIP_OLD].forEach((r) => { if (ex.startsWith(r)) ex = ex.slice(r.length).replace(/^\n/, ''); });
      const mb = /^\s*:host\{mix-blend-mode:\s*([a-z-]+)\s*(?:!important)?\}\s*\n?/.exec(ex);
      if (mb) { ex = ex.slice(mb[0].length); y.__hostBlend = mb[1]; }
      cfg.extra_styles = ex;
    }
    const ys = isObj(y.styles) ? y.styles : {};
    const rcss = toCss(ys.card);
    ['width', 'height'].forEach((k) => { if (/^\d+(\.\d+)?(px)?$/.test(rcss[k] || '')) { cfg[k] = parseFloat(rcss[k]); delete rcss[k]; } });
    if (rcss.position === 'relative') delete rcss.position;
    delete rcss['-webkit-backdrop-filter'];
    ['justify-self', 'align-self'].forEach((k) => { if (/^(stretch|normal)$/.test(rcss[k] || '')) delete rcss[k]; });
    if (rcss.overflow === 'hidden') delete rcss.overflow;
    if (/^0(px)?$/.test(rcss.padding || '')) delete rcss.padding;
    if (rcss['box-sizing'] === 'border-box') delete rcss['box-sizing'];
    ['--ha-ripple-color'].forEach((k) => { if (rcss[k]) { cfg.ripple_color = rcss[k]; delete rcss[k]; } });
    ['--ha-ripple-hover-color', '--ha-ripple-pressed-color', '--ha-ripple-hover-opacity', '--ha-ripple-pressed-opacity'].forEach((k) => delete rcss[k]);
    if (y.__hostBlend) rcss['mix-blend-mode'] = y.__hostBlend;
    cfg.css = outlineToBorder(rcss);

    /* stavy */
    const defs = [];
    const entries = Array.isArray(y.state) ? y.state : [];
    entries.forEach((e, idx) => {
      if (!isObj(e)) return;
      const id = 'st_' + (idx + 1), op = e.operator || '==';
      const d = { id, name: '', cond: {} };
      if (op === 'default') { d.cond = { kind: 'default' }; d.name = 'Otherwise'; }
      else if (op === 'template') { d.cond = { kind: 'template', value: tpl(e.value) != null ? tpl(e.value) : String(e.value) }; d.name = 'Template ' + (idx + 1); }
      else { d.cond = { kind: 'state', op, value: e.value == null ? '' : String(e.value) }; d.name = op === '==' ? String(e.value) : op + ' ' + e.value; }
      defs.push(d);
      ['color', 'icon', 'name', 'label', 'spin', 'entity_picture', 'state_display'].forEach((k) => { if (e[k] !== undefined && !(y.show_icon === false && (k === 'icon' || (k === 'color' && y.color_type !== 'card')))) note(`Property “${k}” in the state is not carried over.`); });
    });
    if (defs.length) cfg.state_defs = defs;
    entries.forEach((e, idx) => {
      if (!isObj(e) || !e.styles || !e.styles.card) return;
      const css = outlineToBorder(toCss(e.styles.card)); delete css['-webkit-backdrop-filter'];
      if (Object.keys(css).length) (cfg.states = cfg.states || {})['st_' + (idx + 1)] = { css };
    });

    /* field content → object properties */
    const applyContent = (o, html) => {
      html = html == null ? '' : unwrapTpl(String(html));
      let m;
      const am = /animation:\s*bcd-([a-z-]+)\s+([\d.]+)s/.exec(html);
      if (am && ANIMS[am[1]] && /<ha-icon/.test(html) && !/^\s*\[\[\[/.test(html)) { o.anim = am[1]; if (+am[2] !== ANIMS[am[1]].dur) o.anim_dur = am[2]; html = html.replace(/<style>[\s\S]*?<\/style>/, '').replace(/;animation:[^;"]*/, '').replace(/;transform-origin:[^;"]*/, ''); }
      if ((m = /^\s*<ha-icon[^>]*\sicon="([^"]*)"[^>]*style="([^"]*)"[^>]*>\s*<\/ha-icon>\s*$/.exec(html)) || (m = /^\s*<ha-icon[^>]*\sicon="([^"]*)"()[^>]*>\s*<\/ha-icon>\s*$/.exec(html))) {
        o.kind = 'icon'; o.icon = m[1];
        const sz = /--mdc-icon-size:\s*([^;]+)/.exec(m[2] || '');
        const auto = Math.min(num(o.css.width, 24), num(o.css.height, 24)) + 'px';
        if (sz && sz[1].trim() !== auto) o.icon_size = sz[1].trim();
        return;
      }
      if ((m = /^\s*<img[^>]*\ssrc="([^"]*)"[^>]*>\s*$/.exec(html))) {
        o.kind = 'image'; o.src = m[1]; o.manualH = true;
        const f = /object-fit:\s*([a-z-]+)/.exec(html); if (f) o.fit = f[1];
        return;
      }
      if ((m = /^\s*<span style="text-align:inherit;max-width:100%(?:;display:inline-block;transform:rotate\((-?[\d.]+)deg\))?">([\s\S]*)<\/span>\s*$/.exec(html))) { html = m[2]; if (m[1] !== undefined) o.textRot = m[1]; }
      else if (/^\s*<span><\/span>\s*$/.test(html)) html = '';
      if (html !== '') o.text = html;
      const bg = o.css.background || o.css['background-color'] || '';
      const round = /^50%$/.test(o.css['border-radius'] || '');
      o.kind = html !== '' && !bg ? 'text' : 'box';
    };

    const cleanCss = (css, idx) => {
      if (css.position === 'absolute') delete css.position;
      if (css['box-sizing'] === 'border-box') delete css['box-sizing'];
      if (css['z-index'] === String(idx + 2) || css['z-index'] === String(idx + 1)) delete css['z-index'];
      return css;
    };
    const stateMaps = (container) => (Array.isArray(container) ? container : []);

    /* ── grid → absolute positioning ── */
    const pxv = (v) => { const m = /^(-?\d+(?:\.\d+)?)(px)?$/.exec(String(v == null ? '' : v).trim()); return m ? parseFloat(m[1]) : null; };
    const r2 = (x) => Math.round(x * 100) / 100;
    const gTracks = (str, n) => {
      let s = String(str || '').replace(/repeat\(\s*(\d+)\s*,\s*([^)]*)\)/g, (m0, c, t) => Array(+c).fill(t).join(' '));
      s = s.replace(/minmax\([^)]*\)/g, '1fr');
      const t = s.split(/\s+/).filter(Boolean).map((x) => { let m;
        if ((m = /^(-?[\d.]+)px$/.exec(x))) return { px: +m[1] };
        if ((m = /^([\d.]+)fr$/.exec(x))) return { fr: +m[1] };
        if ((m = /^([\d.]+)%$/.exec(x))) return { pct: +m[1] };
        return { fr: 1 }; });
      while (t.length < n) t.push({ fr: 1 });
      return t.slice(0, Math.max(n, 1));
    };
    const gSizes = (tr, total, gap) => {
      let fixed = 0, frs = 0;
      tr.forEach((t) => { if (t.px != null) fixed += t.px; else if (t.pct != null) fixed += total * t.pct / 100; else frs += t.fr; });
      const free = Math.max(0, total - fixed - gap * (tr.length - 1));
      return tr.map((t) => (t.px != null ? t.px : t.pct != null ? total * t.pct / 100 : (frs ? free * t.fr / frs : 0)));
    };
    const areaRows = (A) => {
      if (!A) return [];
      const segs = []; const re = /["']([^"']*)["']/g; let m;
      while ((m = re.exec(A))) segs.push(m[1]);
      if (!segs.length) String(A).split('\n').forEach((l) => { l = l.trim(); if (l) segs.push(l); });
      return segs.map((x) => x.trim().replace(/\s+/g, ' ')).filter(Boolean);
    };
    const ALN_OK = /^(auto|normal|stretch|center|start|end|self-start|self-end|flex-start|flex-end|baseline)$/;
    const placeGrid = (val, fcss, fid, lay) => {
      if (lay && lay.names && !lay.names.has(fid)) return fcss;
      const out = Object.assign({}, fcss); delete out.position;
      ['align-self', 'justify-self'].forEach((k) => { if (out[k] && !ALN_OK.test(out[k])) delete out[k]; });
      if (!out['align-self'] || out['align-self'] === 'auto') out['align-self'] = 'center';
      if (isObj(val) && isObj(val.card) && val.card !== undefined) {
        Object.keys(out).forEach((k) => { if (/^padding/.test(k)) { out[k.replace('padding', 'margin')] = out[k]; delete out[k]; } });
        if (!val.card.type || val.card.type === 'custom:button-card') {
          const sz = cardSize(val.card);
          if (sz.w != null) out.width = sz.w + 'px';
          if (sz.h != null) out.height = sz.h + 'px';
        }
      }
      return out;
    };
    const makeLayout = (grid, W, H) => {
      const gc = toCss(grid); const A = gc['grid-template-areas'];
      if (!A) return null;
      const segs = []; const re = /["']([^"']*)["']/g; let m;
      while ((m = re.exec(A))) segs.push(m[1]);
      if (!segs.length) String(A).split('\n').forEach((l) => { l = l.trim(); if (l) segs.push(l); });
      const rows = segs.map((s) => s.trim().split(/\s+/).filter(Boolean)).filter((r) => r.length);
      if (!rows.length) return null;
      const nc = Math.max(...rows.map((r) => r.length)), nr = rows.length;
      const g2 = String(gc.gap || gc['grid-gap'] || '').trim().split(/\s+/).map(pxv);
      const rg = pxv(gc['row-gap'] || gc['grid-row-gap']) != null ? pxv(gc['row-gap'] || gc['grid-row-gap']) : (g2[0] || 0);
      const cg = pxv(gc['column-gap'] || gc['grid-column-gap']) != null ? pxv(gc['column-gap'] || gc['grid-column-gap']) : (g2.length > 1 ? g2[1] || 0 : (g2[0] || 0));
      const ct = gTracks(gc['grid-template-columns'], nc), rt = gTracks(gc['grid-template-rows'], nr);
      const needW = ct.some((t) => t.fr != null || t.pct != null), needH = rt.some((t) => t.fr != null || t.pct != null);
      if ((needW && W == null) || (needH && H == null)) return null;
      const cw = gSizes(ct, W == null ? 0 : W, cg), rh = gSizes(rt, H == null ? 0 : H, rg);
      const cx = [], ry = []; let a = 0;
      cw.forEach((w, i) => { cx[i] = a; a += w + cg; }); a = 0;
      rh.forEach((x, i) => { ry[i] = a; a += x + rg; });
      const box = {};
      rows.forEach((r, ri) => r.forEach((nm, ci) => { if (nm === '.') return; const b = box[nm] = box[nm] || { c0: ci, c1: ci, r0: ri, r1: ri }; b.c0 = Math.min(b.c0, ci); b.c1 = Math.max(b.c1, ci); b.r0 = Math.min(b.r0, ri); b.r1 = Math.max(b.r1, ri); }));
      const rect = {};
      Object.keys(box).forEach((nm) => { const b = box[nm];
        rect[nm] = { x: cx[b.c0], y: ry[b.r0], w: cx[b.c1] + cw[b.c1] - cx[b.c0], h: ry[b.r1] + rh[b.r1] - ry[b.r0] }; });
      return { W: W == null ? cx[nc - 1] + cw[nc - 1] : W, H: H == null ? ry[nr - 1] + rh[nr - 1] : H, rect };
    };
    const padOf = (c) => {
      const p = { t: 0, r: 0, b: 0, l: 0 };
      const sh = String(c.padding || '').trim().split(/\s+/).filter(Boolean).map((v) => pxv(v) || 0);
      if (sh.length === 1) p.t = p.r = p.b = p.l = sh[0];
      else if (sh.length === 2) { p.t = p.b = sh[0]; p.r = p.l = sh[1]; }
      else if (sh.length === 3) { p.t = sh[0]; p.r = p.l = sh[1]; p.b = sh[2]; }
      else if (sh.length >= 4) { p.t = sh[0]; p.r = sh[1]; p.b = sh[2]; p.l = sh[3]; }
      [['t', 'top'], ['r', 'right'], ['b', 'bottom'], ['l', 'left']].forEach(([k, n]) => { const v = pxv(c['padding-' + n]); if (v != null) p[k] = v; });
      return p;
    };
    const alignOf = (v) => (/^(start|self-start|flex-start|left|top)$/.test(v || '') ? 's' : /^(end|self-end|flex-end|right|bottom)$/.test(v || '') ? 'e' : v === 'center' ? 'c' : 'x');
    const FLEX = { s: 'flex-start', e: 'flex-end', c: 'center' };
    const cardSize = (card) => {
      let w = null, h = null;
      if (isObj(card.styles)) {
        const cc = toCss(card.styles.card); w = pxv(cc.width); h = pxv(cc.height);
      } else if (typeof card.styles === 'string') { const m = /max-height:\s*(\d+(?:\.\d+)?)px/.exec(card.styles); if (m) h = parseFloat(m[1]); }
      return { w, h };
    };
    const SKIPV = /^(none|inherit|0|0px|initial|unset)$/;
    const VISUAL_SKIP = /^(position|top|left|right|bottom|width|height|min-width|min-height|max-width|max-height|margin.*|padding.*|box-sizing|cursor|z-index|justify-self|align-self|overflow|display|--ha-ripple.*|grid.*)$/;
    const visualCss = (c) => { const o = {}; Object.keys(c || {}).forEach((k) => { if (!VISUAL_SKIP.test(k) && !SKIPV.test(String(c[k]).trim())) o[k] = c[k]; }); return o; };
    const place = (fid, val, fcss, lay) => {
      const rect = lay.rect[fid]; if (!rect) return fcss;
      const out = Object.assign({}, fcss);
      const al = alignOf(fcss['align-self']), jl = alignOf(fcss['justify-self']);
      delete out['align-self']; delete out['justify-self']; delete out.position;
      const isCard = isObj(val) && val.card !== undefined && isObj(val.card);
      if (isCard) {
        const pad = padOf(fcss);
        Object.keys(out).forEach((k) => { if (/^padding/.test(k)) delete out[k]; });
        const ic = isObj(val.card.styles) ? toCss(val.card.styles.card) : {};
        const sz = cardSize(val.card);
        const bx = rect.x + pad.l, by = rect.y + pad.t, bw = rect.w - pad.l - pad.r, bh = rect.h - pad.t - pad.b;
        const w = sz.w != null ? sz.w : bw, hh = sz.h != null ? sz.h : bh;
        let x = bx, y = by;
        if (sz.w != null || sz.h != null || bw < 0) {
          x = jl === 'e' ? bx + bw - w : jl === 'c' ? bx + (bw - w) / 2 : bx;
        }
        y = al === 'e' ? by + bh - hh : al === 'c' ? by + (bh - hh) / 2 : by;
        if (jl === 'e' && sz.w == null) x = bx; 
        if (ic.position === 'absolute') {
          const L = pxv(ic.left), R = pxv(ic.right), T = pxv(ic.top), B = pxv(ic.bottom);
          if (L != null) x = L; else if (R != null) x = lay.W - R - w;
          if (T != null) y = T; else if (B != null) y = lay.H - B - hh;
        } else if (ic.position === 'relative') {
          x += (pxv(ic.left) || 0) - (pxv(ic.right) || 0); y += (pxv(ic.top) || 0) - (pxv(ic.bottom) || 0);
        }
        Object.assign(out, { left: r2(x) + 'px', top: r2(y) + 'px', width: r2(w) + 'px', height: r2(hh) + 'px' });
      } else {
        if (al !== 'x') out['align-items'] = FLEX[al];
        if (jl !== 'x') out['justify-content'] = FLEX[jl];
        Object.assign(out, { left: r2(rect.x) + 'px', top: r2(rect.y) + 'px' });
        if (!out.width) out.width = r2(rect.w) + 'px';
        if (!out.height) out.height = r2(rect.h) + 'px';
      }
      return out;
    };

    function field(fid, val, css, idx, parentEntity, parentStates, parentSts, lay) {
      if (lay) css = lay.grid ? placeGrid(val, css, fid, lay) : place(fid, val, css, lay);
      const o = { id: fid, name: fid, kind: 'box', css: cleanCss(css, idx) };
      if (lay && lay.grid && lay.names && !lay.names.has(fid)) o.abs = true;
      const pe = parentEntity;
      if (isObj(val) && val.card !== undefined) {
        const card = val.card;
        if (!isObj(card)) { note(`Field “${fid}”: invalid nested card – skipped.`); return null; }
        if ((card.type === 'custom:mcd2-buttons' || card.type === 'custom:bcd-buttons')) {
          const bt = buttonsFromCard(card);
          if (bt) { o.kind = 'buttons'; o.buttons = bt; if (card.pass === true) o.passClick = true; if (card.entity && card.entity !== pe) o.entity = card.entity; return o; }
        }
        if (card.type === 'custom:my-slider-v2' || (card.type === 'custom:mcd2-slider' || card.type === 'custom:bcd-slider')) {
          const sl = sliderFromCard(card);
          if (sl) { if (card.type === 'custom:my-slider-v2') note('Slider “' + fid + '”: the my-slider-v2 card was replaced with the built-in slider (custom:mcd2-slider).'); o.kind = 'slider'; o.slider = sl; if (o.css && o.css['pointer-events'] === 'none') { o.passClick = true; delete o.css['pointer-events']; } if (card.entity && card.entity !== pe) o.entity = card.entity; return o; }
        }
        if (card.type && card.type !== 'custom:button-card') { o.kind = 'card'; o.card = clone(card); return o; }
        const e = card.entity || pe;
        if (card.entity && card.entity !== pe) o.entity = card.entity;
        ACTION_KEYS.forEach((k) => {
          if (isObj(card[k]) && card[k].action && !(k === 'tap_action' && card[k].action === 'none')) {
            const a = clone(card[k]);
            if (a.action === 'perform-action' && isObj(a.target) && Object.keys(a.target).length === 1 && a.target.entity_id === e) delete a.target;
            o[k] = a;
          }
        });
        if (card.show_ripple === true) o.ripple = 'on'; else if (card.show_ripple === false) o.ripple = 'off';
        if (o.css && o.css['pointer-events'] === 'none' && (o.entity || o.ripple === 'on' || ACTION_KEYS.some((k) => o[k]))) { o.passClick = true; delete o.css['pointer-events']; }
        const cstyles = isObj(card.styles) ? card.styles : {};
        const ccard = toCss(cstyles.card);
        const vis = visualCss(ccard); Object.keys(vis).forEach((k) => { if (o.css[k] === undefined) o.css[k] = vis[k]; });
        /* size of the nested card (width / height in px) when the field has none itself */
        ['width', 'height'].forEach((k) => { if (o.css[k] === undefined && pxv(ccard[k]) != null) o.css[k] = pxv(ccard[k]) + 'px'; });
        const cwid = pxv(o.css.width), chei = pxv(o.css.height);
        const childLay = cwid != null && chei != null ? makeLayout(cstyles.grid, cwid, chei) : null;
        if (ccard['--ha-ripple-color']) o.ripple_color = ccard['--ha-ripple-color'];
        const cf = isObj(card.custom_fields) ? card.custom_fields : {};
        const cfs = isObj(cstyles.custom_fields) ? cstyles.custom_fields : {};
        const cs = toCss(cfs._content);
        ['align-items', 'justify-content', 'padding'].forEach((k) => { if (cs[k]) o.css[k] = cs[k]; });
        if (cf._content !== undefined) applyContent(o, cf._content); else { const round = /^50%$/.test(o.css['border-radius'] || ''); o.kind = 'box'; }
        const kids = [];
        /* the icon of the nested card (icon + icon style) is inserted into the middle of the field as an Icon object */
        if (card.icon && card.show_icon !== false && cf._content === undefined && typeof card.icon === 'string') {
          const ics = toCss(cstyles.icon), iw = pxv(ics.width) != null ? pxv(ics.width) : 24, off = 'calc(50% - ' + r2(iw / 2) + 'px)';
          const icss = { left: off, top: off, width: iw + 'px', height: iw + 'px', display: 'flex', 'align-items': 'center', 'justify-content': 'center' };
          if (ics.color) icss.color = ics.color;
          kids.push({ id: fid + '_icon', name: 'Icon', kind: 'icon', icon: card.icon, css: icss });
        }
        Object.keys(cf).filter((k) => k !== '_content').forEach((k, n) => { const c = field(k, cf[k], toCss(cfs[k]), n, e, null, null, childLay); if (c) kids.push(c); });
        if (kids.length) o.children = kids;
        /* nested card states (matched by order with the root card) */
        const nst = stateMaps(card.state);
        if (nst.length && nst.length === entries.length) {
          nst.forEach((en, si) => {
            const sid = 'st_' + (si + 1); const ov = {};
            const cc = visualCss(toCss(isObj(en) && isObj(en.styles) ? en.styles.card : null)); if (Object.keys(cc).length) ov.css = Object.assign({}, cc);
            if (isObj(en) && isObj(en.styles) && isObj(en.styles.custom_fields)) {
              const c2 = toCss(en.styles.custom_fields._content);
              if (Object.keys(c2).length) ov.css = Object.assign(ov.css || {}, c2);
            }
            if (isObj(en) && isObj(en.custom_fields) && en.custom_fields._content !== undefined) {
              const tmp = { css: Object.assign({}, o.css, ov.css || {}), kind: o.kind };
              applyContent(tmp, en.custom_fields._content);
              ['text', 'icon', 'icon_size', 'src'].forEach((k) => { if (tmp[k] !== undefined && tmp[k] !== o[k]) ov[k] = tmp[k]; });
            }
            /* child states */
            if (isObj(en) && isObj(en.styles) && isObj(en.styles.custom_fields)) {
              Object.keys(en.styles.custom_fields).filter((k) => k !== '_content').forEach((k) => {
                const kid = kids.find((x) => x.id === k); if (!kid) return;
                kid.states = kid.states || {}; kid.states[sid] = Object.assign(kid.states[sid] || {}, { css: toCss(en.styles.custom_fields[k]) });
              });
            }
            if (isObj(en) && isObj(en.custom_fields)) {
              Object.keys(en.custom_fields).filter((k) => k !== '_content').forEach((k) => {
                const kid = kids.find((x) => x.id === k); if (!kid) return;
                const tmp = { css: Object.assign({}, kid.css, ((kid.states || {})[sid] || {}).css || {}), kind: kid.kind };
                applyContent(tmp, en.custom_fields[k]);
                kid.states = kid.states || {}; const o2 = (kid.states[sid] = kid.states[sid] || {});
                ['text', 'icon', 'icon_size', 'src'].forEach((kk) => { if (tmp[kk] !== undefined && tmp[kk] !== kid[kk]) o2[kk] = tmp[kk]; });
              });
            }
            if (Object.keys(ov).length) { o.states = o.states || {}; o.states[sid] = ov; }
          });
        } else if (nst.length) note(`Field “${fid}”: the states of the nested card are not carried over (they do not match the states of the main card).`);
      } else applyContent(o, val);
      return o;
    }

    const cfAll = isObj(y.custom_fields) ? y.custom_fields : {};
    const stAll = isObj(ys.custom_fields) ? ys.custom_fields : {};
    const objs = [];
    const gridCss = toCss(ys.grid);
    const arows = ys.grid ? areaRows(gridCss['grid-template-areas']) : [];
    const gridMode = arows.length > 0;
    const rootLay = gridMode ? { grid: true, names: new Set(arows.join(' ').split(' ').map((t) => (t === 'n' ? 'name' : t))) } : null;
    if (gridMode) note('The card grid was taken over (Grid layout). Objects are placed by area name = ID.');
    else if (ys.grid && (gridCss['grid-template-columns'] || gridCss['grid-template-rows'])) note('The “grid” style is not carried over (grid-template-areas is missing).');
    const nameTaken = y.show_name !== false && y.name != null && gridMode && arows.some((r) => r.split(' ').includes('n'));
    if (gridMode) {
      const g = { areas: arows.map((r) => (nameTaken ? r.split(' ').map((t) => (t === 'n' ? 'name' : t)).join(' ') : r)) };
      if (gridCss['grid-template-columns']) g.columns = gridCss['grid-template-columns'];
      if (gridCss['grid-template-rows']) g.rows = gridCss['grid-template-rows'];
      const gp = gridCss.gap || gridCss['grid-gap']; if (gp) g.gap = gp;
      cfg.grid = g;
    }
    if (nameTaken) { const o = field('name', String(y.name), toCss(ys.name), 0, y.entity, null, null, rootLay); if (o) objs.push(o); }
    Object.keys(cfAll).forEach((fid, idx) => { const o = field(fid, cfAll[fid], toCss(stAll[fid]), idx + (nameTaken ? 1 : 0), y.entity, null, null, rootLay); if (o) objs.push(o); });
    if (nameTaken) delete extra.name;
    if (y.show_icon === false) delete extra.icon;
    delete extra.section_mode;
    const restStyles = {};
    Object.keys(ys).forEach((k) => {
      if (['card', 'grid', 'custom_fields'].includes(k)) return;
      if (k === 'name' && nameTaken) return;
      if (k === 'icon' && y.show_icon === false) return;
      if (k === 'name' && y.show_name === false) return;
      restStyles[k] = ys[k];
    });
    if (Object.keys(restStyles).length) note('Discarded card styles: ' + Object.keys(restStyles).join(', ') + '.');
    /* main card state changes for ordinary fields and for the wrappers of nested cards */
    entries.forEach((e, si) => {
      if (!isObj(e)) return;
      const sid = 'st_' + (si + 1);
      const scs = isObj(e.styles) && isObj(e.styles.custom_fields) ? e.styles.custom_fields : {};
      const scf = isObj(e.custom_fields) ? e.custom_fields : {};
      objs.forEach((o) => {
        const ov = (o.states && o.states[sid]) || {};
        const css = toCss(scs[o.id]);
        if (Object.keys(css).length) ov.css = Object.assign(ov.css || {}, css);
        if (scf[o.id] !== undefined && !(isObj(scf[o.id]))) {
          const tmp = { css: Object.assign({}, o.css, ov.css || {}), kind: o.kind };
          applyContent(tmp, scf[o.id]);
          ['text', 'icon', 'icon_size', 'src'].forEach((k) => { if (tmp[k] !== undefined && tmp[k] !== o[k]) ov[k] = tmp[k]; });
        }
        if (Object.keys(ov).length) { o.states = o.states || {}; o.states[sid] = ov; }
      });
    });
    cfg.objects = objs;
    if (Object.keys(extra).length) note('Discarded card keys: ' + Object.keys(extra).join(', ') + '.');
    notes.unshift(`Objects loaded: ${objs.length}${defs.length ? ', states: ' + defs.length : ''}.`);
    return { cfg: normalize(cfg), notes };
  }

  /* ═════════════ built-in slider (custom:mcd2-slider) – no dependencies ═════════════ */
  if (!customElements.get('mcd2-slider')) {
    const CSS_ = `:host{display:block;width:100%;height:100%}.card{position:relative;box-sizing:border-box;width:100%;height:100%}
.container{position:relative;width:100%;height:100%;border-radius:inherit;user-select:none;-webkit-user-select:none;cursor:pointer;box-sizing:border-box}
.clip{position:absolute;left:0;top:0;right:0;bottom:0;border-radius:inherit;overflow:hidden}.ins{position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;border-radius:inherit}.brd{position:absolute;left:0;top:0;right:0;bottom:0;box-sizing:border-box;border-radius:inherit;pointer-events:none;z-index:1}.track,.progress{position:absolute;box-sizing:border-box}.track{left:0;top:0;right:0;bottom:0;background:rgba(255,255,255,.25)}.progress{background:rgba(255,255,255,.8)}
.thumb ha-icon{--mdc-icon-size:18px;color:#333;display:flex}.thumb{position:absolute;z-index:2;box-sizing:border-box;background:#fff;border-radius:4px;pointer-events:none;max-width:100%;max-height:100%}
.label{position:absolute;z-index:1;left:0;top:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center;pointer-events:none;font:500 14px/1 sans-serif;color:#fff}
.bubble.pop{padding:5px 10px;border-radius:10px;font-size:13px;box-shadow:0 3px 10px rgba(0,0,0,.35)}.bubble.pop::after{content:'';position:absolute;width:10px;height:5px;background:inherit;left:50%;margin-left:-5px;bottom:-5px;clip-path:polygon(0 0,100% 0,50% 100%)}.bubble.pop.side::after{width:5px;height:10px;left:-5px;bottom:auto;top:50%;margin:-5px 0 0 0;clip-path:polygon(100% 0,100% 100%,0 50%)}.bubble{position:absolute;z-index:3;pointer-events:none;font:600 12px/1 sans-serif;color:#fff;background:rgba(0,0,0,.65);padding:3px 6px;border-radius:6px;opacity:0;transition:opacity .15s;white-space:nowrap;display:flex;align-items:center;justify-content:center;box-sizing:border-box}
.off{opacity:.5;cursor:not-allowed}
.arc,.ticks{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;pointer-events:none}.ticks{z-index:1}.txts{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:1}.txts span{position:absolute;white-space:nowrap;text-align:center;font:500 16px/1.1 sans-serif;color:#fff;transform:translate(-50%,-50%)}.cg{position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%}
.label.alab{left:auto;top:auto;right:auto;bottom:auto;flex-direction:column;transform:translate(-50%,-50%);text-align:center;line-height:1.15}.alab .lv{font-size:1.9em;font-weight:600}`;
    /* box-shadow notation (x y blur [spread] color, also several shadows) → filter: drop-shadow(...), which follows the real shape (arc, thumb, rounded strip) */
    const toDrop = (v) => {
      v = String(v || '').trim(); if (!v || v === 'none') return '';
      const parts = []; let d = 0, cur = ''; for (const ch of v) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && d === 0) { parts.push(cur); cur = ''; } else cur += ch; } parts.push(cur);
      return parts.map((p) => {
        if (/\binset\b/i.test(p)) return ''; /* the inner shadow is drawn separately (_shadowShape) */
        const toks = p.replace(/\binset\b/g, ' ').trim().match(/(?:[^\s(]+\([^)]*\)|\S+)/g) || [], len = [], rest = [];
        toks.forEach((t) => { if (/^-?(\d+\.?\d*|\.\d+)(px|em|rem)?$/.test(t)) len.push(/^-?[\d.]+$/.test(t) && parseFloat(t) !== 0 ? t + 'px' : t); else rest.push(t); });
        return len.length >= 2 ? `drop-shadow(${len.slice(0, 3).join(' ')}${rest.length ? ' ' + rest.join(' ') : ''})` : '';
      }).filter(Boolean).join(' ');
    };
    const HUES = [0, 60, 120, 180, 240, 300, 360].map((x) => `hsl(${x},100%,50%)`).join(',');
    const DEF_MODE = { light: 'brightness', cover: 'position', media_player: 'volume', fan: 'percentage', input_number: 'value', number: 'value' };
    class BcdSlider extends HTMLElement {
      constructor() { super(); this.attachShadow({ mode: 'open' }); this._drag = false; this._hold = null; }
      /* slider states: configuration + changes from the active states (the first state in the list has priority) */
      _effCfg(c) {
        if (!c || !Array.isArray(c.states) || !c.states.length) return c || {};
        const ix = String(c.stActive == null ? '' : c.stActive).split(',').filter((x) => x !== '').map(Number);
        const o = Object.assign({}, c); delete o.states; delete o.stActive; o.styles = Object.assign({}, c.styles);
        ix.slice().reverse().forEach((i) => { const d = c.states[i]; if (!d || typeof d !== 'object') return; Object.keys(d).forEach((k) => { if (k === 'styles') Object.keys(d.styles || {}).forEach((q) => { o.styles[q] = d.styles[q]; }); else if (d[k] === null) delete o[k]; else o[k] = d[k]; }); });
        if (!Object.keys(o.styles).length) delete o.styles;
        return o;
      }
      setConfig(c) { c = this._effCfg(c); if (this._drag && this._el) { this._pend = c; this._liveTx(c); return; } this._c = c || {}; this._cdPrev = null; this._cdArm = false; this._cdMax = null; this._cdA = null; this._build(); this._update(); this._cdStart(); }
      /* while dragging: texts from templates (entity state) are rewritten live, the rest of the configuration waits until the drag ends */
      _liveTx(c) {
        const L = Array.isArray(c && c.texts) ? c.texts.filter((it) => it && typeof it === 'object') : [], tx = this._tx;
        if (!tx || !tx.length || L.length !== tx.length) return;
        tx.forEach((o, i) => { o.it = L[i]; });
        const sp = this._spec(); if (sp && this._dv != null) this._texts(sp, this._dv);
      }
      _applyPend() { if (!this._pend) return; const pc = this._pend; this._pend = null; setTimeout(() => { if (!this._drag) this.setConfig(pc); }, 0); }
      set hass(hs) { this._hass = hs; if (!this._drag) this._update(); }
      getCardSize() { return 1; }
      connectedCallback() { this._obs(); this._cdStart(); }
      disconnectedCallback() { this._cdStop(); if (this._ro) { this._ro.disconnect(); this._ro = null; } }
      _obs() {
        if (this._ro || !this._el || !this._c || typeof ResizeObserver === 'undefined') return;
        const lay = this._c.shape === 'arc' || !!this._c.ticks;
        /* a straight slider is also recalculated after a size change (e.g. after a hidden view is shown), otherwise the thumb stays in the wrong place */
        this._ro = new ResizeObserver(() => { if (this._drag) return; if (lay) this._layout(); this._update(); }); this._ro.observe(this._el.container);
      }
      _build() {
        const c = this._c, st = c.styles || {}, sr = this.shadowRoot;
        if (this._ro) { this._ro.disconnect(); this._ro = null; } this._g = null; this._bg = this._mk = null; this._tk = null;
        if (c.shape === 'arc') return this._buildArc();
        sr.innerHTML = `<style>${CSS_}</style><div class="card"><div class="container"><div class="clip"><div class="track"></div><div class="progress"></div><div class="ins"></div></div><div class="brd"></div><svg class="ticks" xmlns="http://www.w3.org/2000/svg"><path class="tmj" fill="none"/><path class="tmn" fill="none"/></svg><div class="txts"></div><div class="thumb">${c.thumb_icon ? '<ha-icon></ha-icon>' : ''}</div><div class="label"></div><div class="bubble"></div></div></div>`;
        const q = (s) => sr.querySelector(s);
        this._el = { card: q('.card'), container: q('.container'), track: q('.track'), progress: q('.progress'), ins: q('.ins'), brd: q('.brd'), thumb: q('.thumb'), label: q('.label'), bubble: q('.bubble'), ticks: q('.ticks'), tmj: q('.tmj'), tmn: q('.tmn'), txts: q('.txts') };
        this._buildTexts();
        const ico = q('.thumb ha-icon'); if (ico) { ico.setAttribute('icon', c.thumb_icon); this._el.icon = ico; }
        this._el.container.style.touchAction = c.vertical ? 'pan-x' : 'pan-y';
        const th = this._el.thumb.style;
        const hi = !!c.thumb_icon, sz = hi ? '28px' : '8px';
        if (c.vertical) { th.height = sz; th.width = hi ? '28px' : '70%'; th.left = '50%'; th.transform = 'translateX(-50%)'; } else { th.width = sz; th.height = hi ? '28px' : '70%'; th.top = '50%'; th.transform = 'translateY(-50%)'; }
        if (hi) { th.display = 'flex'; th.alignItems = 'center'; th.justifyContent = 'center'; th.borderRadius = '50%'; }
        Object.keys(this._el).forEach((k) => (Array.isArray(st[k]) ? st[k] : []).forEach((it) => Object.keys(it || {}).forEach((p) => this._el[k].style.setProperty(p, String(it[p])))));
        { const bs = this._el.bubble && this._el.bubble.style; if (bs && (bs.width || bs.height)) bs.padding = '0'; } /* bubble with a fixed size: padding would enlarge it, the text is centered anyway */
        this._shadowShape(q('.clip')); this._trackBorder();
        const ct = this._el.container;
        ct.addEventListener('pointerdown', (ev) => {
          if (this._off || c.countdown || this._isRO()) return;
          if (c.swipe) {
            /* relative scrolling: a touch anywhere on the slider, the value changes by the finger movement (even outside the slider) */
            if (!this._inStrip(ev)) return; /* only a touch inside the drawn slider starts scrolling, not the empty rest of the object frame */
            const sp0 = this._spec(); if (!sp0) return;
            const v0 = this._hold != null ? this._hold : sp0.value, f0 = this._frac(sp0, v0);
            let t0 = c.inverse ? 1 - f0 : f0; if (c.flipped) t0 = 1 - t0;
            this._sw = { x: ev.clientX, y: ev.clientY, t: t0, moved: false };
            this._drag = true; try { ct.setPointerCapture(ev.pointerId); } catch (e) { /* */ }
            return;
          }
          if (c.allowTapping === false && !this._near(ev)) return;
          this._sw = null;
          this._drag = true; try { ct.setPointerCapture(ev.pointerId); } catch (e) { /* */ }
          this._move(ev);
        });
        ct.addEventListener('pointermove', (ev) => {
          if (!this._drag) return;
          if (this._sw) { if (!this._sw.moved && Math.abs(ev.clientX - this._sw.x) + Math.abs(ev.clientY - this._sw.y) < 3) return; this._sw.moved = true; }
          this._move(ev);
        });
        const end = () => { if (!this._drag) return; this._drag = false; this._liveEnd(); this._applyPend(); if (this._sw && !this._sw.moved) { this._sw = null; return; } this._sw = null; this._commit(this._dv); setTimeout(() => { this._el.bubble.style.opacity = 0; }, 700); };
        ct.addEventListener('pointerup', end); ct.addEventListener('pointercancel', end);
        if (this.isConnected) this._obs();
      }
      /* slider shadow by shape: outer shadow = drop-shadow filter only on the strip (or arc), not on the thumb;
         the inner (inset) shadow is drawn inside: for a straight strip with the .ins layer, for an arc with an SVG filter */
      _shadowShape(tgt) {
        const parts = splitTop(String(this._c.shadow || '').trim()).map((x) => x.trim()).filter(Boolean);
        const inset = parts.filter((x) => /^inset\b/i.test(x)).join(', '), outer = parts.filter((x) => !/^inset\b/i.test(x)).join(', ');
        this._insSh = inset;
        if (inset && this._el.ins) this._el.ins.style.boxShadow = inset;
        /* arc: the outer shadow is cast by an opaque copy of the track shape (like the inner one), otherwise a translucent track would cast a correspondingly faint shadow */
        if (this._el.aout !== undefined) { this._outSh = outer; return; }
        const dr = toDrop(outer); if (!dr || !tgt) return;
        tgt.style.filter = dr; /* the thumb has its own shadow (Thumb shadow) – the slider shadow is not applied to it */
      }
      /* slider border: straight strip = .brd layer (color or gradient), arc = a wider strip below the track (_paintArc) */
      _trackBorder() {
        const tb = this._c.trackBorder, b = this._el.brd; if (!b) return;
        const w = tb ? parseFloat(tb.w) : 0; b.style.cssText = '';
        if (!(w > 0)) return;
        const col = tb.c || 'rgba(255,255,255,.8)';
        if (/gradient\(/i.test(col)) {
          b.style.padding = w + 'px'; b.style.background = col;
          b.style.webkitMask = 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)'; b.style.webkitMaskComposite = 'xor';
          b.style.mask = 'linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0)';
        } else b.style.border = `${w}px ${tb.s || 'solid'} ${col}`;
      }
      /* SVG fill for the arc: a color stays, a CSS gradient (linear / radial) is converted to an SVG gradient; the id is added to defs */
      _svgPaint(val, id, W, H, defs) { return svgPaint(val, id, W, H, defs); }
      _arcDefs() {
        const el = this._el, c = this._c; if (!el.aid) return;
        const W = el.container.clientWidth || 1, H = el.container.clientHeight || 1, tb = c.trackBorder || {};
        const key = [W, H, this._insSh, this._outSh, this._pc.track, this._pc.progress, tb.c].join('|');
        if (this._dk === key) return; this._dk = key;
        const defs = [], u = ++gaSeq;
        this._ptk = this._svgPaint(this._pc.track, 'agt' + u, W, H, defs); this._pp = this._svgPaint(this._pc.progress, 'agp' + u, W, H, defs);
        this._pb = this._svgPaint(tb.c || 'rgba(255,255,255,.8)', 'agb' + u, W, H, defs);
        const f = this._insSh ? gaShadow(this._insSh, false, W, H, 'inner') : null;
        this._insId = f ? f.id : null; if (f) defs.push(f.xml);
        const fo = this._outSh ? gaShadow(this._outSh, true, W, H, 'outer') : null;
        this._outId = fo ? fo.id : null; if (fo) defs.push(fo.xml);
        el.aid.innerHTML = defs.join('');
      }
      /* ───── circular slider (shape: arc): an arc with angles, thickness and radius ───── */
      _buildArc() {
        const c = this._c, st = c.styles || {}, sr = this.shadowRoot, hi = !!c.thumb_icon;
        sr.innerHTML = `<style>${CSS_}</style><div class="card"><div class="container"><div class="cg"></div><svg class="arc" xmlns="http://www.w3.org/2000/svg"><defs><mask id="atm" maskUnits="userSpaceOnUse" x="-50%" y="-50%" width="200%" height="200%"><path class="atmask" fill="none" stroke="#fff"/></mask></defs><defs class="aid"></defs><path class="aout" fill="none" stroke="#000"/><path class="abrd" fill="none"/><path class="atrack" fill="none"/><path class="aprog" fill="none" mask="url(#atm)"/><path class="ains" fill="none" stroke="#000"/></svg><svg class="ticks" xmlns="http://www.w3.org/2000/svg"><path class="tmj" fill="none"/><path class="tmn" fill="none"/></svg><div class="txts"></div><div class="thumb">${hi ? '<ha-icon></ha-icon>' : ''}</div><div class="label alab"><span class="lv"></span><span class="lt"></span></div><div class="bubble"></div></div></div>`;
        const q = (x) => sr.querySelector(x);
        this._el = { card: q('.card'), container: q('.container'), track: q('.atrack'), progress: q('.aprog'), cg: q('.cg'), aid: q('.aid'), abrd: q('.abrd'), aout: q('.aout'), ains: q('.ains'), thumb: q('.thumb'), label: q('.label'), lv: q('.lv'), lt: q('.lt'), bubble: q('.bubble'), ticks: q('.ticks'), tmj: q('.tmj'), tmn: q('.tmn'), txts: q('.txts') };
        this._buildTexts();
        const ico = q('.thumb ha-icon'); if (ico) { ico.setAttribute('icon', c.thumb_icon); this._el.icon = ico; }
        const pick = (part, prop) => { let r = ''; (Array.isArray(st[part]) ? st[part] : []).forEach((it) => { if (it && it[prop] !== undefined) r = String(it[prop]); }); return r; };
        this._pc = { track: pick('track', 'background'), progress: pick('progress', 'background') }; this._dk = null; this._insId = null;
        this._el.container.style.touchAction = 'none';
        const th = this._el.thumb.style, sz = hi ? 28 : 22;
        th.width = sz + 'px'; th.height = sz + 'px'; th.borderRadius = '50%'; th.left = '0'; th.top = '0';
        if (hi) { th.display = 'flex'; th.alignItems = 'center'; th.justifyContent = 'center'; }
        ['card', 'container', 'thumb', 'icon', 'label', 'bubble'].forEach((k) => (Array.isArray(st[k]) ? st[k] : []).forEach((it) => Object.keys(it || {}).forEach((p) => { if (this._el[k]) this._el[k].style.setProperty(p, String(it[p])); })));
        { const bs = this._el.bubble && this._el.bubble.style; if (bs && (bs.width || bs.height)) bs.padding = '0'; } /* bubble with a fixed size: padding would enlarge it, the text is centered anyway */
        (Array.isArray(st.bubble) ? st.bubble : []).forEach((it) => Object.keys(it || {}).forEach((p) => { if (p !== 'width' && p !== 'height') this._el.lv.style.setProperty(p, String(it[p])); }));
        this._shadowShape(q('.arc'));
        const ct = this._el.container;
        ct.addEventListener('pointerdown', (ev) => {
          if (this._off || c.countdown || this._isRO()) return;
          this._lt = null;
          if (c.swipe) {
            if (!this._g) this._layout();
            if (!this._inDisc(ev)) return; /* only inside the drawn circle */
            const sp0 = this._spec(); if (!sp0) return;
            const v0 = this._hold != null ? this._hold : sp0.value, f0 = this._frac(sp0, v0);
            let t0 = c.inverse ? 1 - f0 : f0;
            if (this._g && this._g.sweep < 359.99) { const TG = this._thg(); t0 = (TG.uMin + t0 * (TG.uMax - TG.uMin)) / this._g.sweep; } /* thumb position on the arc */
            if (c.flipped) t0 = 1 - t0;
            this._sw = { x: ev.clientX, y: ev.clientY, t: t0, moved: false, last: this._ang(ev) };
            this._drag = true; try { ct.setPointerCapture(ev.pointerId); } catch (e) { /* */ }
            return;
          }
          if (!this._g) this._layout();
          if (!this._inBand(ev)) return;
          if (c.allowTapping === false && !this._near(ev)) return;
          this._sw = null;
          this._drag = true; try { ct.setPointerCapture(ev.pointerId); } catch (e) { /* */ }
          this._move(ev);
        });
        ct.addEventListener('pointermove', (ev) => {
          if (!this._drag) return;
          if (this._sw) { if (!this._sw.moved && Math.abs(ev.clientX - this._sw.x) + Math.abs(ev.clientY - this._sw.y) < 3) return; this._sw.moved = true; }
          this._move(ev);
        });
        const end = () => { if (!this._drag) return; this._drag = false; this._liveEnd(); this._applyPend(); if (this._sw && !this._sw.moved) { this._sw = null; return; } this._sw = null; this._commit(this._dv); setTimeout(() => { this._el.bubble.style.opacity = 0; }, 700); };
        ct.addEventListener('pointerup', end); ct.addEventListener('pointercancel', end);
        if (this.isConnected) this._obs();
        this._layout();
      }
      /* arc geometry: angles (0° = up, increasing clockwise), radius (empty = fits into the box) and center */
      _layout() {
        const c = this._c, el = this._el; if (!el || c.shape !== 'arc') return;
        const W = el.container.clientWidth, H = el.container.clientHeight;
        if (!W || !H) { this._g = null; return; }
        const num = (v, d) => (v === undefined || v === null || v === '' || isNaN(+v) ? d : +v);
        const a0 = num(c.arcStart, -135), a1 = num(c.arcEnd, 135);
        let S = (((a1 - a0) % 360) + 360) % 360; if (S < 0.5) S = 360;
        const sw = Math.max(1, num(c.arcWidth, 12));
        const ext = Math.min(Math.max(sw / 2, Math.max(el.thumb.offsetWidth, el.thumb.offsetHeight) / 2), Math.min(W, H) / 4);
        const R2 = Math.PI / 180;
        const tk = tickExt(c), bbox = (r) => arcBounds(a0, S, r, ext, tk);
        const dx = num(c.arcDx, 0), dy = num(c.arcDy, 0);
        let r, cx, cy;
        if (c.arcRadius !== undefined && c.arcRadius !== '' && !isNaN(+c.arcRadius) && +c.arcRadius > 0) { r = +c.arcRadius; cx = W / 2 + dx; cy = H / 2 + dy; }
        else {
          let lo = 1, hi = Math.max(W, H);
          for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2, b = bbox(m); if (b.x1 - b.x0 <= W && b.y1 - b.y0 <= H) lo = m; else hi = m; }
          r = lo; const b = bbox(r); cx = W / 2 - (b.x0 + b.x1) / 2 + dx; cy = H / 2 - (b.y0 + b.y1) / 2 + dy;
        }
        const cap = c.arcCap === 'butt' ? 'butt' : 'round', pcap = (c.progCap || c.arcCap) === 'butt' ? 'butt' : 'round';
        /* a rounded end protrudes by half of the thickness – the arc is shortened by it so that the end (with the rounding) sits exactly on the value */
        const ca = S >= 359.99 ? 0 : (sw / 2) / Math.max(1, r) * 180 / Math.PI;
        const g = { W, H, cx, cy, r, sw, ext, a0, sweep: S, cap, pcap, tIn: cap === 'round' ? ca : 0, pIn: pcap === 'round' ? ca : 0 };
        this._g = g;
        g.d = this._arcD(a0 + g.tIn, a0 + S - g.tIn);
        const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}'><path d='${g.d}' fill='none' stroke='#000' stroke-width='${sw}' stroke-linecap='${cap}'/></svg>`;
        g.mask = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
        this._bg = this._mk = null;
      }
      _arcD(A, B) {
        const g = this._g, f = (n) => Math.round(n * 100) / 100;
        const P = (a) => [f(g.cx + g.r * Math.sin(a * Math.PI / 180)), f(g.cy - g.r * Math.cos(a * Math.PI / 180))];
        if (B - A >= 359.99) { const p1 = P(A), p2 = P(A + 180); return `M${p1[0]} ${p1[1]}A${f(g.r)} ${f(g.r)} 0 1 1 ${p2[0]} ${p2[1]}A${f(g.r)} ${f(g.r)} 0 1 1 ${p1[0]} ${p1[1]}`; }
        const p1 = P(A), p2 = P(B);
        return `M${p1[0]} ${p1[1]}A${f(g.r)} ${f(g.r)} 0 ${B - A > 180 ? 1 : 0} 1 ${p2[0]} ${p2[1]}`;
      }
      _pt(ev) {
        const g = this._g, r = this._el.container.getBoundingClientRect();
        if (!g) return [0, 0];
        return [(ev.clientX - r.left) * (g.W / (r.width || 1)) - g.cx, (ev.clientY - r.top) * (g.H / (r.height || 1)) - g.cy];
      }
      _ang(ev) { const [x, y] = this._pt(ev); return Math.atan2(x, -y) * 180 / Math.PI; }
      /* a touch must be on the arc perimeter (not in the middle of the circle) */
      _inBand(ev) {
        const g = this._g; if (!g) return false;
        const [x, y] = this._pt(ev), d = Math.sqrt(x * x + y * y), m = Math.max(g.sw, g.ext * 2) / 2 + 8;
        return d >= g.r - m && d <= g.r + m;
      }
      /* position on the arc (0–1) from the pointer position; relative scrolling (swipe) adds up angle changes */
      _arcT(ev) {
        const g = this._g; if (!g) return null;
        const ang = this._ang(ev);
        if (this._sw) {
          let d = ang - this._sw.last; if (d > 180) d -= 360; if (d < -180) d += 360;
          this._sw.last = ang; this._sw.t = Math.max(0, Math.min(1, this._sw.t + d / g.sweep)); return this._sw.t;
        }
        const rel = (((ang - g.a0) % 360) + 360) % 360;
        let tt = rel / g.sweep;
        if (rel > g.sweep) tt = (rel - g.sweep) < (360 - g.sweep) / 2 ? 1 : 0;
        if (this._lt != null && Math.abs(tt - this._lt) > 0.5) tt = this._lt > 0.5 ? 1 : 0;
        this._lt = tt; return tt;
      }
      _unit(sp) {
        if (sp && sp.cd) return '';
        const c = this._c, M = { brightness: '%', saturation: '%', position: '%', tilt: '%', volume: '%', percentage: '%', temperature: ' K', hue: '°', rgb: '°' };
        if ((c.unit === undefined || c.unit === null) && this._isRO() && sp.A && sp.A.unit_of_measurement) return ' ' + sp.A.unit_of_measurement;
        return c.unit !== undefined && c.unit !== null ? String(c.unit) : (c.attribute ? '' : (M[sp.mode] || ''));
      }
      _fmt(sp, v) { if (sp.cd) return sp.cd.time; return String(Math.round(v * 10) / 10) + this._unit(sp); }
      /* custom slider texts: placeholders {value} {num} {unit} {name} {min} {max}, placement within the object */
      _buildTexts() {
        const c = this._c, box = this._el && this._el.txts; this._tx = []; this._hv = false; if (!box) return;
        box.textContent = '';
        const L = Array.isArray(c.texts) ? c.texts.filter((it) => it && typeof it === 'object') : [];
        if (this._el.label) this._el.label.style.display = L.length ? 'none' : '';
        L.forEach((it) => {
          const e = document.createElement('span'), st = e.style;
          /* default look of all texts = the "Value while dragging" setting (styles.bubble); a text can override it */
          (Array.isArray((c.styles || {}).bubble) ? c.styles.bubble : []).forEach((x) => Object.keys(x || {}).forEach((k) => { if (k !== 'box-shadow' && k !== 'width' && k !== 'height') st.setProperty(k, String(x[k])); }));
          if (!c.countdown) { if (it.bg) st.background = it.bg; if (it.radius) st.borderRadius = /^-?[\d.]+$/.test(String(it.radius)) ? it.radius + 'px' : it.radius; if (it.pad) st.padding = padCss(it.pad); }
          if (it.font) st.fontFamily = it.font; if (it.size) st.fontSize = /^-?[\d.]+$/.test(String(it.size)) ? it.size + 'px' : it.size;
          if (it.weight) st.fontWeight = it.weight; if (it.color) st.color = it.color; if (it.shadow) st.textShadow = it.shadow; if (it.boxShadow) st.boxShadow = it.boxShadow;
          box.appendChild(e); this._tx.push({ e, it });
          if (/\{(value|num)\}/.test(String(it.text || ''))) this._hv = true;
        });
      }
      _texts(sp, v) {
        const tx = this._tx; if (!tx || !tx.length) return;
        const c = this._c, g = this._g, arc = c.shape === 'arc';
        if (arc && !g) return;
        const name = (sp.A && sp.A.friendly_name) || c.entity || '';
        const px = (x) => (/^-?[\d.]+$/.test(String(x)) ? x + 'px' : String(x));
        const cdm = sp.cd; const sub = (t) => String(t == null ? '' : t).replace(cdm ? /\{(value|num|unit|name|min|max|time|hms|d|h|hh|m|s|mm|ss|secs|mins|days|pct|end)\}/g : /\{(value|num|unit|name|min|max)\}/g, (m, k) => (cdm && Object.prototype.hasOwnProperty.call(cdm, k) ? String(cdm[k]) : k === 'value' ? this._fmt(sp, v) : k === 'num' ? String(Math.round(v * 10) / 10) : k === 'unit' ? this._unit(sp) : k === 'name' ? name : k === 'min' ? String(sp.min) : String(sp.max)));
        tx.forEach(({ e, it }) => {
          e.textContent = sub(it.text);
          const dx = +it.dx || 0, dy = +it.dy || 0;
          /* countdown: position = offset dx/dy from the center (x/y are ignored) */
          const off = (q, c) => { const v = String(q == null ? '' : q).trim(); if (v === '') return c; if (cdm) return c; return px(q); };
          const al = cdm && (it.align === 'left' || it.align === 'right') ? it.align : '';
          const l = al ? (al === 'left' ? '0%' : '100%') : off(it.x, arc ? g.cx + 'px' : '50%'), t = off(it.y, arc ? g.cy + 'px' : '50%');
          e.style.left = dx ? `calc(${l} + ${dx}px)` : l; e.style.top = dy ? `calc(${t} + ${dy}px)` : t;
          e.style.transform = `translate(${al === 'left' ? '0%' : al === 'right' ? '-100%' : '-50%'},-50%)` + (+it.rotate ? ` rotate(${+it.rotate}deg)` : '');
        });
      }
      _paintArc(sp, v, show) {
        const c = this._c, el = this._el, g = this._g; if (!g) return;
        let L = this._frac(sp, v); if (c.inverse) L = 1 - L;
        const t = c.flipped ? 1 - L : L, S = g.sweep, a0 = g.a0, tm = el.thumb.style;
        const mode = c.attribute ? '' : sp.mode;
        const auto = ['hue', 'rgb', 'saturation', 'temperature'].includes(mode);
        const colored = auto && (c.colorTrack === true || c.colorTrack !== false);
        const trk = el.track, prg = el.progress;
        this._arcDefs();
        trk.setAttribute('d', g.d); trk.setAttribute('stroke-width', g.sw); trk.setAttribute('stroke-linecap', g.cap);
        if (el.ains) { if (this._insId) { el.ains.setAttribute('d', g.d); el.ains.setAttribute('stroke-width', g.sw); el.ains.setAttribute('stroke-linecap', g.cap); el.ains.setAttribute('filter', `url(#${this._insId})`); el.ains.style.display = ''; } else el.ains.style.display = 'none'; }
        if (el.aout) { const bw0 = c.trackBorder ? parseFloat(c.trackBorder.w) || 0 : 0; if (this._outId) { el.aout.setAttribute('d', g.d); el.aout.setAttribute('stroke-width', g.sw + 2 * Math.max(0, bw0)); el.aout.setAttribute('stroke-linecap', g.cap); el.aout.setAttribute('filter', `url(#${this._outId})`); el.aout.style.display = ''; } else el.aout.style.display = 'none'; }
        if (el.abrd) { const bw = c.trackBorder ? parseFloat(c.trackBorder.w) : 0; if (bw > 0) { el.abrd.setAttribute('d', g.d); el.abrd.setAttribute('stroke-width', g.sw + 2 * bw); el.abrd.setAttribute('stroke-linecap', g.cap); el.abrd.setAttribute('stroke', this._pb); el.abrd.style.display = ''; } else el.abrd.style.display = 'none'; }
        /* the fill is clipped by the track shape – the flat end of the fill does not stick out of the rounded track */
        if (!el.amask) el.amask = this.shadowRoot.querySelector('.atmask');
        if (el.amask) { el.amask.setAttribute('d', g.d); el.amask.setAttribute('stroke-width', g.sw + 0.5); el.amask.setAttribute('stroke-linecap', g.cap); }
        prg.setAttribute('stroke-width', g.sw); prg.setAttribute('stroke-linecap', g.pcap);
        /* progress from the start to the value; with rounded ends shortened by the rounding on both sides (too short = a dot in the middle of the section) */
        /* everything in the fill direction: u = 0 … S from the start of the fill; the thumb moves linearly in the range uMin – uMax, the fill ends at its leading edge */
        const TG = this._thg(), pi = g.pIn, uTh = TG.uMin + L * (TG.uMax - TG.uMin), uEnd = Math.min(S, TG.ro ? L * S : uTh + TG.back);
        const U = (u) => (c.flipped ? a0 + S - u : a0 + u);
        let uA = pi, uB = uEnd - pi;
        /* short progress (shorter than the rounding): a whole dot at the start of the arc around the thumb; at zero value by the opacity setting */
        if (uB < uA) uB = uA + 0.01;
        if ((TG.ro && L <= 0.0005) || (sp.none && (L <= 0.0005 || (this._hold == null && !this._drag)))) prg.setAttribute('d', ''); else prg.setAttribute('d', c.flipped ? this._arcD(U(uB), U(uA)) : this._arcD(U(uA), U(uB)));
        this._uTh = U(uTh);
        prg.style.opacity = String(this._pOp(sp, v, L));
        let pcol = this._pp || 'rgba(255,255,255,.8)';
        if (c.colorFromEntity && sp.on && sp.A && Array.isArray(sp.A.rgb_color) && !colored) pcol = `rgb(${sp.A.rgb_color.join(',')})`;
        trk.setAttribute('stroke', this._ptk || 'rgba(255,255,255,.25)'); prg.setAttribute('stroke', pcol);
        trk.style.display = colored ? 'none' : ''; prg.style.display = colored ? 'none' : ''; el.cg.style.display = colored ? '' : 'none';
        if (colored) {
          const hue = sp.hs ? sp.hs[0] : 0;
          let cols = mode === 'hue' || mode === 'rgb' ? [0, 60, 120, 180, 240, 300, 360].map((x) => `hsl(${x},100%,50%)`)
            : mode === 'saturation' ? ['#fff', `hsl(${hue},100%,50%)`] : ['#ff8a12', '#ffd9a8', '#fff', '#cfe0ff', '#8fb4ff'];
          if (c.flipped) cols = cols.slice().reverse();
          const bg = `conic-gradient(from ${a0}deg at ${g.cx}px ${g.cy}px,${cols.map((x, i) => `${x} ${(i / (cols.length - 1) * S).toFixed(2)}deg`).join(',')})`;
          if (this._bg !== bg) { this._bg = bg; el.cg.style.background = bg; }
          if (this._mk !== g.mask) { this._mk = g.mask; el.cg.style.webkitMaskImage = g.mask; el.cg.style.maskImage = g.mask; }
          const own = (Array.isArray((c.styles || {}).thumb) ? c.styles.thumb : []).some((it) => it && it.background);
          if (!own) {
            if (mode === 'hue' || mode === 'rgb') tm.background = `hsl(${v},100%,50%)`;
            else if (mode === 'saturation') tm.background = `hsl(${hue} ${v}% ${100 - v / 2}%)`;
            tm.boxShadow = tm.boxShadow || '0 0 0 2px #fff, 0 0 4px rgba(0,0,0,.5)';
          }
        }
        this._ticks(sp); this._texts(sp, v);
        /* thumb relative to the end of the fill (rounded end = a section of 2× rounding length before the value; at the minimum a dot at the start):
           end = leading edge of the thumb at the value, center = in the middle of the rounded end, start = trailing edge at the start of the rounding */
        const ath = S < 359.99 && this._uTh != null ? this._uTh : a0 + t * S;
        const tx = g.cx + g.r * Math.sin(ath * Math.PI / 180), ty = g.cy - g.r * Math.cos(ath * Math.PI / 180);
        tm.left = tx + 'px'; tm.top = ty + 'px'; tm.transform = `translate(-50%,-50%) rotate(${ath}deg)`;
        const lb = c.label, lt = lb === true ? ((sp.A && sp.A.friendly_name) || c.entity || '') : (typeof lb === 'string' ? lb : '');
        el.label.style.left = g.cx + 'px'; el.label.style.top = g.cy + 'px';
        el.lt.textContent = lt; el.lt.style.display = lt ? '' : 'none';
        el.lv.textContent = c.centerValue ? this._fmt(sp, v) : ''; el.lv.style.display = c.centerValue ? '' : 'none';
        if ((c.showValue || c.bubble) && show && (c.bubble || !(c.centerValue || this._hv))) {
          const b = el.bubble; b.textContent = this._fmt(sp, v); b.style.opacity = 1;
          b.classList.toggle('pop', !!c.bubble); b.classList.remove('side');
          b.style.right = 'auto'; b.style.bottom = 'auto';
          if (c.bubble) { b.style.left = tx + 'px'; b.style.top = (ty - g.ext - 12) + 'px'; b.style.transform = 'translate(-50%,-100%)'; }
          else { b.style.left = g.cx + 'px'; b.style.top = g.cy + 'px'; b.style.transform = 'translate(-50%,-50%)'; }
        }
      }
      /* ticks (scale) by Min and Max: large by step, small ones halfway between */
      _ticks(sp, tw) {
        const c = this._c, el = this._el, g = this._g; if (!el || !el.ticks) return;
        if (!c.ticks) { if (this._tk !== '') { this._tk = ''; el.tmj.setAttribute('d', ''); el.tmn.setAttribute('d', ''); } return; }
        const arc = c.shape === 'arc', W = el.container.clientWidth, H = el.container.clientHeight;
        if (!W || !H || (arc && !g)) return;
        const mn = +sp.min, mx = +sp.max, rg = mx - mn; if (!(rg > 0)) return;
        let step = tkNum(c.tickStep, 0);
        if (!(step > 0)) { const raw = rg / 10, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p; step = (f <= 1.5 ? 1 : f <= 3.5 ? 2 : f <= 7.5 ? 5 : 10) * p; }
        if (rg / step > 400) step = rg / 400;
        const len = tkNum(c.tickLen, 10), mlen = tkNum(c.tickMinorLen, len / 2), wd = tkNum(c.tickWidth, 1.5), mwd = tkNum(c.tickMinorWidth, wd * 0.7), gap = tkNum(c.tickGap, 3), pos = c.tickPos || 'out', col = c.tickColor || 'rgba(255,255,255,.55)', minor = c.tickMinor !== false, vert = !!c.vertical;
        const hideS = Math.max(0, Math.floor(tkNum(c.tickHideStart, 0))), hideE = Math.max(0, Math.floor(tkNum(c.tickHideEnd, 0)));
        const TGt = arc && g.sweep < 359.99 ? this._thg() : null; /* the thumb / fill moves between uMin and uMax (inset by the rounding and the thumb) – the scale follows the same mapping */
        const key = [arc ? 1 : 0, W, H, mn, mx, step, len, mlen, wd, mwd, gap, pos, col, minor, hideS, hideE, !!c.flipped, !!c.inverse, vert, tw, arc ? [g.cx, g.cy, g.r, g.sw, g.a0, g.sweep, TGt ? [TGt.uMin, TGt.uMax].map((x) => Math.round(x * 100)).join(':') : ''].join(',') : ''].join('|');
        if (key === this._tk) return; this._tk = key;
        const f = (n) => Math.round(n * 100) / 100;
        const tt = (v) => { const fr = (v - mn) / rg, L = c.inverse ? 1 - fr : fr; return c.flipped ? 1 - L : L; };
        const angOf = (v) => { if (!TGt) return g.a0 + tt(v) * g.sweep; const fr = (v - mn) / rg, L = c.inverse ? 1 - fr : fr, u = TGt.uMin + L * (TGt.uMax - TGt.uMin); return c.flipped ? g.a0 + g.sweep - u : g.a0 + u; };
        const seg = (t, ln, deg) => {
          if (arc) {
            const A = (deg !== undefined ? deg : g.a0 + t * g.sweep) * Math.PI / 180, s1 = Math.sin(A), c1 = Math.cos(A);
            const ra = pos === 'in' ? g.r - g.sw / 2 - gap : pos === 'mid' ? g.r - ln / 2 : g.r + g.sw / 2 + gap, rb = pos === 'in' ? ra - ln : pos === 'mid' ? g.r + ln / 2 : ra + ln;
            return `M${f(g.cx + ra * s1)} ${f(g.cy - ra * c1)}L${f(g.cx + rb * s1)} ${f(g.cy - rb * c1)}`;
          }
          const th = tw || 8;
          if (!vert) { const x = f(th / 2 + (W - th) * t), a = pos === 'in' ? H - gap : pos === 'mid' ? H / 2 - ln / 2 : gap, b = pos === 'in' ? a - ln : pos === 'mid' ? H / 2 + ln / 2 : a + ln; return `M${x} ${f(a)}L${x} ${f(b)}`; }
          const y = f(H - (th / 2 + (H - th) * t)), a = pos === 'in' ? W - gap : pos === 'mid' ? W / 2 - ln / 2 : gap, b = pos === 'in' ? a - ln : pos === 'mid' ? W / 2 + ln / 2 : a + ln;
          return `M${f(a)} ${y}L${f(b)} ${y}`;
        };
        let dj = '', dn = '';
        /* all marks in the order along the scale; the first "hideS" and the last "hideE" are left out (large and small count together) */
        const marks = [];
        for (let i = 0; i * step <= rg + step * 1e-6; i++) {
          const v = mn + i * step; marks.push({ v: Math.min(v, mx), ln: len, big: true });
          if (minor) { const m = v + step / 2; if (m <= mx + step * 1e-6) marks.push({ v: Math.min(m, mx), ln: mlen, big: false }); }
        }
        marks.slice(hideS, marks.length - hideE).forEach((m) => { const d = seg(tt(m.v), m.ln, arc ? angOf(m.v) : undefined); if (m.big) dj += d; else dn += d; });
        [['tmj', dj, wd], ['tmn', dn, mwd]].forEach(([k, d, w]) => { const e = el[k]; e.setAttribute('d', d); e.setAttribute('stroke', col); e.setAttribute('stroke-width', w); e.setAttribute('stroke-linecap', 'round'); });
      }
      /* touch inside the drawn straight slider (strip or thumb) */
      _inStrip(ev) {
        const E = this._el, hit = (n, m) => { if (!n) return false; const r = n.getBoundingClientRect(); return r.width > 0 && ev.clientX >= r.left - m && ev.clientX <= r.right + m && ev.clientY >= r.top - m && ev.clientY <= r.bottom + m; };
        return hit(E.track, 0) || hit(E.thumb, 6) || hit(E.progress, 0);
      }
      /* touch inside the drawn arc slider (the whole disc up to the outer edge of the arc) */
      _inDisc(ev) {
        const g = this._g; if (!g) return true;
        const [x, y] = this._pt(ev), m = Math.max(g.sw, g.ext * 2) / 2 + 8;
        return Math.sqrt(x * x + y * y) <= g.r + m;
      }
      _near(ev) {
        const r = this._el.thumb.getBoundingClientRect(), m = this._c.marginOfError != null ? +this._c.marginOfError : 10;
        return ev.clientX >= r.left - m && ev.clientX <= r.right + m && ev.clientY >= r.top - m && ev.clientY <= r.bottom + m;
      }
      _spec() {
        if (this._c && this._c.countdown) return this._cdSpec();
        const c = this._c, e = c.entity, hs = this._hass, st = hs && hs.states && e ? hs.states[e] : null;
        if (!st) return null;
        const dom = e.split('.')[0], A = st.attributes || {}, on = st.state === 'on';
        const call = (srv, data, d) => { if (hs.callService) hs.callService(d || dom, srv, Object.assign({ entity_id: e }, data)); };
        let sp;
        /* a climate / water heater / humidifier without a chosen property controls its target temperature / humidity (not the "value" of an input_number) */
        const att = c.attribute || (!c.mode ? ({ climate: 'temperature', water_heater: 'temperature', humidifier: 'humidity' })[dom] : '') || '';
        if (att) {
          const a = att, extra = dom === 'climate' && a === 'temperature' ? { min: A.min_temp, max: A.max_temp, step: A.target_temp_step } : {};
          sp = { min: A['min_' + a] != null ? A['min_' + a] : extra.min != null ? extra.min : 0, max: A['max_' + a] != null ? A['max_' + a] : extra.max != null ? extra.max : 100,
            step: extra.step || 1, value: +A[a] || 0, set: (v) => call('set_' + a, { [a]: v }) };
        } else {
          const m = c.mode || DEF_MODE[dom] || 'value', hsc = Array.isArray(A.hs_color) ? A.hs_color : [0, 100];
          const T = { brightness: () => ({ min: 0, max: 100, value: on && A.brightness != null ? A.brightness / 2.55 : 0, set: (v) => (v <= 0 ? call('turn_off', {}) : call('turn_on', { brightness_pct: Math.round(v) })) }),
            hue: () => ({ min: 0, max: 360, value: hsc[0], set: (v) => call('turn_on', { hs_color: [Math.round(v), hsc[1] < 10 ? 100 : hsc[1]] }) }),
            rgb: () => ({ min: 0, max: 360, value: hsc[0], set: (v) => call('turn_on', { hs_color: [Math.round(v), 100] }) }),
            saturation: () => ({ min: 0, max: 100, value: hsc[1], set: (v) => call('turn_on', { hs_color: [hsc[0], Math.round(v)] }) }),
            temperature: () => ({ min: A.min_color_temp_kelvin || 2000, max: A.max_color_temp_kelvin || 6500, step: 50, value: A.color_temp_kelvin || A.min_color_temp_kelvin || 2000, set: (v) => call('turn_on', { color_temp_kelvin: Math.round(v) }) }),
            position: () => ({ min: 0, max: 100, value: A.current_position || 0, set: (v) => call('set_cover_position', { position: Math.round(v) }) }),
            tilt: () => ({ min: 0, max: 100, value: A.current_tilt_position || 0, set: (v) => call('set_cover_tilt_position', { tilt_position: Math.round(v) }) }),
            volume: () => ({ min: 0, max: 100, value: (A.volume_level || 0) * 100, set: (v) => call('volume_set', { volume_level: Math.round(v) / 100 }) }),
            seekbar: () => { /* media_position is sent only on a state change – while the track plays the position is counted from the time it was last updated */
              const mx = A.media_duration || 100; const p0 = parseFloat(A.media_position) || 0; let v = p0;
              /* the clock of HA and of the browser differ, so the position is anchored on the local clock: each new report from HA is compared with what we expected – a small difference is only a drift (ignored, no jumping), a big one is a real seek / new track */
              const key = st.entity_id + '|' + p0 + '|' + A.media_position_updated_at + '|' + st.state, sk = (this._c.oid || '') + '|' + st.entity_id, k = SEEK_ANCHOR.get(sk), now = Date.now();
              if (!k || k.key !== key) {
                const exp = k && k.playing ? k.base + (now - k.t0) / 1000 : null;
                let base = p0;
                if (st.state === 'playing' && A.media_position_updated_at) { const t = Date.parse(A.media_position_updated_at); if (!isNaN(t)) { const age = Math.max(0, Math.min(5, (now - t) / 1000)); base = p0 + age; } }
                if (k && k.eid === st.entity_id && exp !== null && st.state === 'playing' && Math.abs(base - exp) < 3) base = exp;
                SEEK_ANCHOR.set(sk, { key, eid: st.entity_id, base, t0: now, playing: st.state === 'playing' });
              }
              const an = SEEK_ANCHOR.get(sk); v = an.playing ? an.base + (now - an.t0) / 1000 : an.base;
              return { min: 0, max: mx, value: Math.min(v, mx), set: (v2) => { SEEK_ANCHOR.delete((this._c.oid || '') + '|' + st.entity_id); call('media_seek', { seek_position: Math.round(v2) }); } };
            },
            percentage: () => ({ min: 0, max: 100, step: A.percentage_step || 1, value: A.percentage || 0, set: (v) => call('set_percentage', { percentage: Math.round(v) }) }),
            value: () => ({ min: A.min != null ? A.min : 0, max: A.max != null ? A.max : 100, step: A.step || 1, value: parseFloat(st.state) || 0, set: (v) => call('set_value', { value: v }) }) };
          sp = (T[m] || T.value)(); sp.mode = m;
        }
        if (c.min !== undefined && c.min !== '') sp.min = +c.min;
        if (c.max !== undefined && c.max !== '') sp.max = +c.max;
        if (c.step !== undefined && c.step !== '' && +c.step > 0) sp.step = +c.step;
        sp.step = sp.step || 1; sp.st = st; sp.A = A; sp.on = on; sp.hs = Array.isArray(A.hs_color) ? A.hs_color : [0, 100];
        /* the entity has no value (e.g. a switched-off light has no brightness, a player without volume, a non-numeric state) → the fill is not shown */
        const m0 = att ? '' : sp.mode;
        sp.none = att ? A[att] == null
          : m0 === 'brightness' ? !(on && A.brightness != null)
          : ['hue', 'rgb', 'saturation'].includes(m0) ? !(on && Array.isArray(A.hs_color))
          : m0 === 'temperature' ? !(on && A.color_temp_kelvin != null)
          : m0 === 'volume' ? A.volume_level == null
          : m0 === 'position' ? A.current_position == null
          : m0 === 'tilt' ? A.current_tilt_position == null
          : m0 === 'percentage' ? A.percentage == null
          : m0 === 'value' ? isNaN(parseFloat(st.state)) : false;
        return sp;
      }
      /* ───── countdown: a slider that controls nothing – driven by time or an entity with time ───── */
      _cdStart() {
        clearInterval(this._cdI); this._cdI = null;
        if (!this._c || !this.isConnected) return;
        if (!this._c.countdown) { /* the seek bar of a media player moves by itself while the track plays */
          const c = this._c; if (((c.mode || DEF_MODE[String(c.entity || '').split('.')[0]]) || '') !== 'seekbar') return;
          this._cdI = setInterval(() => { const st = this._hass && this._hass.states && c.entity ? this._hass.states[c.entity] : null; if (!this._drag && this._hold == null && st && st.state === 'playing') this._update(); }, 1000);
          return;
        }
        if (this._el && this._el.container) this._el.container.style.cursor = 'default';
        this._cdI = setInterval(() => { if (!this._drag) this._update(); }, 1000);
      }
      _cdStop() { clearInterval(this._cdI); this._cdI = null; }
      /* countdown = display of a timer (timer.*): the remaining time and the fill by its length; nothing is sent to the timer */
      _cdSpec() {
        const c = this._c, cd = c.countdown, hs = this._hass, now = Date.now();
        /* duration from timer attributes: "0:05:00", "1 day, 0:00:00", "2 days, 3:00:00" → seconds */
        const dur = (x) => {
          if (x === undefined || x === null || x === '') return null;
          const t = String(x).trim(); let m;
          if ((m = /^(?:(\d+)\s*days?,?\s*)?(\d+):(\d{1,2})(?::(\d{1,2}))?(?:\.\d+)?$/.exec(t))) return (+(m[1] || 0)) * 86400 + (+m[2]) * 3600 + (+m[3]) * 60 + (+(m[4] || 0));
          const n = parseFloat(t); return isFinite(n) && /^[-+\d.\s]+$/.test(t) ? n : null;
        };
        const e = cd.entity, st = hs && hs.states && e ? hs.states[e] : null;
        let rem = null, tot = null;
        if (st && /^timer\./.test(e)) {
          const A = st.attributes || {};
          if (st.state === 'active') { const f = Date.parse(A.finishes_at); if (!isNaN(f)) rem = (f - now) / 1000; }
          else if (st.state === 'paused') rem = dur(A.remaining);
          else if (st.state === 'idle') rem = 0;
          tot = dur(A.duration);
        }
        const bad = rem === null, r0 = Math.max(0, bad ? 0 : rem);
        if (!(tot > 0)) { if (this._cdMax == null || r0 > this._cdMax) this._cdMax = r0; tot = this._cdMax || 1; }
        if (r0 > tot) tot = r0;
        const R = Math.ceil(r0 - 1e-9), d = Math.floor(R / 86400), h = Math.floor((R % 86400) / 3600), m = Math.floor((R % 3600) / 60), s = R % 60;
        const p2 = (n) => String(n).padStart(2, '0'), at = new Date(now + r0 * 1000);
        const time = d > 0 ? `${d} d ${h} h` : h > 0 ? `${h}:${p2(m)}:${p2(s)}` : `${p2(m)}:${p2(s)}`;
        const cdv = { time, hms: `${p2(d * 24 + h)}:${p2(m)}:${p2(s)}`, d, h: p2(h), hh: p2(h), m: p2(m), s: p2(s), mm: p2(m), ss: p2(s), secs: R, num: R, mins: Math.ceil(R / 60), days: Math.ceil(r0 / 86400), pct: Math.round(r0 / tot * 100),
          end: bad || !r0 ? '' : (r0 > 72000 ? at.toLocaleString([], { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }) : at.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })) };
        return { min: 0, max: tot, step: 1, value: cd.up ? tot - r0 : r0, set() {}, mode: 'cd', st: { state: bad ? 'unavailable' : 'on' }, A: { friendly_name: (st && st.attributes && st.attributes.friendly_name) || '' }, on: true, hs: [0, 100], cd: cdv };
      }
      /* sensor (sensor.*): the slider only displays the value – no thumb, cannot be dragged */
      _isRO() { const c = this._c || {}; return !c.countdown && (c.readonly === true || (/^sensor\./.test(String(c.entity || '')) && c.readonly !== false)); }
      /* fill opacity: at zero zeroOp (50 % by default), otherwise smoothly opFrom → opTo between the values opVFrom – opVTo */
      /* range of thumb movement on the arc (in degrees from the start of the fill): at the minimum it sits on the rounded start, at the maximum the leading edge at the end;
         back = how far the end of the fill is before the thumb center (end / center / start of the rounding) */
      _thg() {
        const c = this._c, g = this._g, el = this._el, S = g.sweep;
        if (S >= 359.99 || this._isRO()) return { uMin: 0, uMax: S, back: 0, ro: this._isRO() };
        const pi = g.pIn || 0, th = Math.min(S / 2, (Math.max(el.thumb.offsetWidth, el.thumb.offsetHeight) / 2) / Math.max(1, g.r) * 180 / Math.PI);
        const pos = c.thumbPos === 'center' || c.thumbPos === 'start' ? c.thumbPos : 'end';
        const back = pos === 'center' ? pi : pos === 'start' ? 2 * pi - th : th;
        const uMin = Math.max(th, 2 * pi - back), uMax = Math.max(uMin + 0.01, Math.min(S - th, S - back));
        return { uMin, uMax, back };
      }
      _pOp(sp, v, L) {
        const c = this._c, n = (x) => (x === undefined || x === null || x === '' || isNaN(+x) ? null : +x), cl = (x) => Math.max(0, Math.min(100, x)) / 100;
        if (L <= 0.0005) { const z = n(c.zeroOp); return cl(z == null ? 50 : z); }
        const a = n(c.opFrom), b = n(c.opTo); if (a == null && b == null) return 1;
        const A = a == null ? 100 : a, B = b == null ? 100 : b, v0 = n(c.opVFrom) == null ? sp.min : n(c.opVFrom), v1 = n(c.opVTo) == null ? sp.max : n(c.opVTo);
        const k = v1 === v0 ? (v >= v1 ? 1 : 0) : Math.max(0, Math.min(1, (v - v0) / (v1 - v0)));
        return cl(A + (B - A) * k);
      }
      _frac(sp, v) { const d = sp.max - sp.min; const f = d ? (v - sp.min) / d : 0; return Math.max(0, Math.min(1, f)); }
      _move(ev) {
        const sp = this._spec(); if (!sp) return;
        const c = this._c, r = this._el.container.getBoundingClientRect();
        let t;
        if (c.shape === 'arc') {
          t = this._arcT(ev); if (t == null) return;
          /* pointer position = thumb center; conversion to a value by the thumb movement range (stop at the start = minimum) */
          const g = this._g; if (g && g.sweep < 359.99) { const TG = this._thg(), u = (c.flipped ? 1 - t : t) * g.sweep; t = Math.max(0, Math.min(1, (u - TG.uMin) / (TG.uMax - TG.uMin))); if (c.flipped) t = 1 - t; }
        } else {
          t = c.vertical ? 1 - (ev.clientY - r.top) / (r.height || 1) : (ev.clientX - r.left) / (r.width || 1);
          if (this._sw) t = this._sw.t + (c.vertical ? -(ev.clientY - this._sw.y) / (r.height || 1) : (ev.clientX - this._sw.x) / (r.width || 1));
        }
        t = Math.max(0, Math.min(1, t)); if (c.flipped) t = 1 - t;
        const f = c.inverse ? 1 - t : t;
        let v = sp.min + f * (sp.max - sp.min);
        v = Math.round((v - sp.min) / sp.step) * sp.step + sp.min; v = Math.max(sp.min, Math.min(sp.max, v));
        this._dv = v; this._paint(sp, v, true);
        if (c.intermediate) { const now = Date.now(); if (!this._last || now - this._last > (+c.intermediateInterval || 100)) { this._last = now; sp.set(v); } }
      }
      _commit(v) {
        const sp = this._spec(); if (!sp || v == null) return;
        sp.set(v); this._hold = v; clearTimeout(this._ht);
        this._ht = setTimeout(() => { this._hold = null; this._update(); }, 1500);
      }
      _update() {
        if (!this._el) return;
        const ro = this._isRO(); this._el.thumb.style.display = ro ? 'none' : (this._c.thumb_icon ? 'flex' : ''); if (ro) this._el.container.style.cursor = 'default';
        const sp = this._spec();
        this._off = !sp || sp.st.state === 'unavailable' || sp.st.state === 'unknown';
        this._el.container.classList.toggle('off', !!this._off);
        if (!sp) { this._paint({ min: 0, max: 100, step: 1, A: {}, hs: [0, 100] }, 0); return; }
        this._paint(sp, this._hold != null ? this._hold : sp.value);
      }
      /* live value for templates: slider.value / slider.<object id>.value, updated also while dragging; the card redraws the templates that use it */
      _live(sp, v, dragging) {
        if (!sp || v == null || isNaN(v)) return;
        const root = kpRoot(this); if (!root) return;
        const n = Math.round(v * 1e6) / 1e6, dr = dragging !== undefined ? dragging : !!this._drag;
        if (this._lv && this._lv.value === n && this._lv.dragging === dr) return;
        const id = this._c.oid || '', d = { value: n, num: n, min: sp.min, max: sp.max, dragging: dr, id };
        this._lv = d;
        const S = root._slv = root._slv || {};
        Object.assign(S, { value: n, num: n, min: sp.min, max: sp.max, dragging: dr, id }); if (id) S[id] = d;
        window.dispatchEvent(new CustomEvent('mc-slider-live', { detail: root }));
      }
      _liveEnd() { if (this._lv && this._lv.dragging) { const sp = this._spec(); if (sp) this._live(sp, this._lv.value, false); } }
      _paint(sp, v, show) {
        this._live(sp, v);
        if (this._c.shape === 'arc') return this._paintArc(sp, v, show);
        const c = this._c, el = this._el, vert = !!c.vertical;
        let L = this._frac(sp, v); if (c.inverse) L = 1 - L;
        const t = c.flipped ? 1 - L : L, pr = el.progress.style, tm = el.thumb.style;
        pr.opacity = String(this._pOp(sp, v, Math.max(L, 0.001)));
        /* thumb size in the direction of movement: the real size; when the slider is not rendered (hidden view / popup, size 0), the last valid value stays – percentages from computed style would give a nonsensical number */
        let tw = vert ? el.thumb.offsetHeight : el.thumb.offsetWidth;
        if (tw > 0) this._tw = tw; else tw = this._tw || 8;
        if (vert) {
          pr.left = '0'; pr.width = '100%'; pr.height = L * 100 + '%'; pr.top = c.flipped ? '0' : 'auto'; pr.bottom = c.flipped ? 'auto' : '0';
          tm.bottom = `calc((100% - ${tw}px) * ${t})`;
        } else {
          pr.top = '0'; pr.height = '100%'; pr.width = L * 100 + '%'; pr.left = c.flipped ? 'auto' : '0'; pr.right = c.flipped ? '0' : 'auto';
          tm.left = `calc((100% - ${tw}px) * ${t})`;
        }
        this._ticks(sp, tw); this._texts(sp, v);
        /* color strip by property */
        const mode = c.attribute ? '' : sp.mode, dir = vert ? (c.flipped ? 'to bottom' : 'to top') : (c.flipped ? 'to left' : 'to right');
        const auto = ['hue', 'rgb', 'saturation', 'temperature'].includes(mode);
        const ct = c.colorTrack === true || (c.colorTrack !== false && auto);
        if (ct && auto) {
          const hue = sp.hs ? sp.hs[0] : 0;
          el.track.style.background = mode === 'hue' || mode === 'rgb' ? `linear-gradient(${dir},${HUES})`
            : mode === 'saturation' ? `linear-gradient(${dir},#fff,hsl(${hue},100%,50%))` : `linear-gradient(${dir},#ff8a12,#ffd9a8,#fff,#cfe0ff,#8fb4ff)`;
          pr.background = 'transparent';
          const own = (Array.isArray((c.styles || {}).thumb) ? c.styles.thumb : []).some((it) => it && it.background);
          if (!own) {
            if (mode === 'hue' || mode === 'rgb') tm.background = `hsl(${v},100%,50%)`;
            else if (mode === 'saturation') tm.background = `hsl(${hue} ${v}% ${100 - v / 2}%)`;
            tm.boxShadow = tm.boxShadow || '0 0 0 2px #fff, 0 0 4px rgba(0,0,0,.5)';
          }
        }
        if (c.colorFromEntity && sp.on && sp.A && Array.isArray(sp.A.rgb_color) && !(ct && auto)) pr.background = `rgb(${sp.A.rgb_color.join(',')})`;
        const lb = c.label; el.label.textContent = sp.cd && lb === undefined ? sp.cd.time : lb === true ? ((sp.A && sp.A.friendly_name) || c.entity || '') : (typeof lb === 'string' ? lb : '');
        if ((c.showValue || c.bubble) && show) {
          const b = el.bubble; b.textContent = String(Math.round(v * 10) / 10); b.style.opacity = 1;
          b.classList.toggle('pop', !!c.bubble); b.classList.toggle('side', !!c.bubble && !!vert);
          if (c.bubble) {
            /* nice bubble outside the slider: above it (horizontal) or beside it (vertical), with an arrow to the thumb */
            if (vert) { b.style.left = 'calc(100% + 12px)'; b.style.right = 'auto'; b.style.top = 'auto'; b.style.bottom = `calc((100% - ${tw}px) * ${t} + ${tw / 2}px)`; b.style.transform = 'translateY(50%)'; }
            else { b.style.top = 'auto'; b.style.bottom = 'calc(100% + 12px)'; b.style.right = 'auto'; b.style.transform = 'translateX(-50%)'; b.style.left = `calc((100% - ${tw}px) * ${t} + ${tw / 2}px)`; }
          } else if (vert) { b.style.left = '50%'; b.style.transform = 'translateX(-50%)'; b.style.bottom = `calc((100% - ${tw}px) * ${t} + ${tw + 6}px)`; b.style.right = 'auto'; b.style.top = 'auto'; }
          else { b.style.top = '4px'; b.style.bottom = 'auto'; b.style.transform = 'translateX(-50%)'; b.style.left = `calc((100% - ${tw}px) * ${t} + ${tw / 2}px)`; }
        }
      }
    }
    customElements.define('mcd2-slider', BcdSlider);
    window.customCards = window.customCards || [];
  }

  /* ═════════════ built-in gauge (custom:mcd2-gauge) – an arc with color bands and a needle ═════════════ */
  /* gauge shadows: box-shadow notation (also several shadows, outer and inset) → SVG filter by the real shape (arc, needle).
     mask = the outer shadow is not drawn under the object (even when the object is transparent); the inset shadow is always only inside the object. */
  let gaSeq = 0;
  function gaShadow(str, mask, W, H, only, slope) {
    const list = splitTop(String(str || '').replace(/["<>;{}]/g, '').trim()).map((x) => x.trim()).filter(Boolean);
    const RE = /^(inset\s+)?(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?\s+([\d.]+)(?:px)?\s+(?:(-?[\d.]+)(?:px)?\s+)?(.+)$/i;
    const outer = [], inner = []; let k = 0;
    const mor = (op, r, inn, out) => (r ? `<feMorphology in="${inn}" operator="${op}" radius="${r}" result="${out}"/>` : `<feOffset in="${inn}" result="${out}"/>`);
    list.forEach((x) => {
      const m = RE.exec(x); if (!m) return;
      const bl = (parseFloat(m[4]) || 0) / 2, sp = parseFloat(m[5]) || 0, col = m[6].trim(), n = k++;
      if (m[1]) { /* inset: a shadow from the outer side of the shape, clipped to the shape */
        inner.push(`<feComponentTransfer in="SourceAlpha" result="in${n}"><feFuncA type="table" tableValues="1 0"/></feComponentTransfer>${mor(sp >= 0 ? 'dilate' : 'erode', Math.abs(sp), 'in' + n, 'ig' + n)}<feGaussianBlur in="ig${n}" stdDeviation="${bl}"/><feOffset dx="${m[2]}" dy="${m[3]}" result="io${n}"/><feFlood flood-color="${col}" result="ic${n}"/><feComposite in="ic${n}" in2="io${n}" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="is${n}"/>`);
      } else {
        outer.push(`${mor(sp > 0 ? 'dilate' : 'erode', Math.abs(sp), mask ? 'SolidAlpha' : 'SourceAlpha', 'og' + n)}<feGaussianBlur in="og${n}" stdDeviation="${bl}"/><feOffset dx="${m[2]}" dy="${m[3]}" result="oo${n}"/><feFlood flood-color="${col}" result="oc${n}"/><feComposite in="oc${n}" in2="oo${n}" operator="in" result="os${n}"/>${mask ? `<feComposite in="os${n}" in2="SolidAlpha" operator="out" result="os${n}m"/>` : ''}`);
      }
    });
    if (only === 'outer' ? !outer.length : only === 'inner' ? !inner.length : (!outer.length && !inner.length)) return null;
    const id = 'mcgs' + (++gaSeq);
    const nodes = [...outer.map((_, n) => `<feMergeNode in="os${n}${mask ? 'm' : ''}"/>`)];
    /* result indexes: outer and inner shadows share a counter – the list of names is composed from the strings themselves */
    const names = (arr, pre) => arr.map((q) => { const mm = new RegExp('result="' + pre + '(\\d+)"').exec(q); return mm ? mm[1] : null; });
    const on = names(outer, 'os'), inn = names(inner, 'is');
    /* only = 'outer' / 'inner': the filter returns the shadow alone (without the shape) – the shape is drawn by a separate layer */
    const merge = [...(only === 'inner' ? [] : on.map((n) => `<feMergeNode in="os${n}${mask ? 'm' : ''}"/>`)), ...(only ? [] : ['<feMergeNode in="SourceGraphic"/>']), ...(only === 'outer' ? [] : inn.map((n) => `<feMergeNode in="is${n}"/>`))].join('');
    const xml = `<filter id="${id}" filterUnits="userSpaceOnUse" x="${-W}" y="${-H}" width="${W * 3}" height="${H * 3}" color-interpolation-filters="sRGB">` +
      (mask ? `<feComponentTransfer in="SourceAlpha" result="SolidAlpha"><feFuncA type="linear" slope="${slope > 0 ? slope : 1}" intercept="0"/></feComponentTransfer>` : '') +
      outer.join('') + inner.join('') + `<feMerge>${merge}</feMerge></filter>`;
    void nodes;
    return { id, xml };
  }
  if (!customElements.get('mcd2-gauge')) {
    const GA_CSS = `:host{display:block;width:100%;height:100%;pointer-events:none;color:inherit}
svg{width:100%;height:100%;display:block;overflow:visible;position:relative;z-index:2}
.nd{transition:transform .8s cubic-bezier(.3,1.3,.5,1)}
text{font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
:host{position:relative}.txts{position:absolute;inset:0;z-index:1;pointer-events:none;font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif)}.txts span{position:absolute;white-space:nowrap;line-height:1.2}`;
    class BcdGauge extends HTMLElement {
      constructor() { super(); this.attachShadow({ mode: 'open' }); }
      setConfig(c) {
        this._c = c || {}; this.shadowRoot.innerHTML = `<style>${GA_CSS}</style><svg xmlns="http://www.w3.org/2000/svg"></svg>`; this._svg = this.shadowRoot.querySelector('svg');
        this._swDone = false; this._draw();
      }
      getCardSize() { return 3; }
      connectedCallback() { if (!this._ro2) { this._ro2 = new ResizeObserver(() => this._draw()); this._ro2.observe(this); } }
      disconnectedCallback() { clearTimeout(this._nlp); if (this._ro2) { this._ro2.disconnect(); this._ro2 = null; } }
      set hass(hs) { this._hass = hs; const c = this._c || {}, st = c.entity && hs && hs.states ? hs.states[c.entity] : null; const v = st ? parseFloat(c.attr ? (st.attributes || {})[c.attr] : st.state) : NaN; const key = String(v) + '|' + (st && st.attributes && st.attributes.unit_of_measurement); if (key !== this._vk) { this._vk = key; this._v = v; this._st = st; this._draw(); } }
      _draw() {
        const c = this._c || {}, svg = this._svg; if (!svg) return;
        const W = this.clientWidth, H = this.clientHeight; if (!W || !H) { this._swDone = false; return; } /* hidden (display:none) gauge: the needle sweep starts only when it is shown */
        const NS = 'http://www.w3.org/2000/svg', el = (t, a) => { const e = document.createElementNS(NS, t); Object.entries(a || {}).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
        const a0 = c.start !== undefined ? c.start : -120, a1 = c.end !== undefined ? c.end : 120, S = a1 > a0 ? a1 - a0 : a1 + 360 - a0;
        const sw = c.width !== undefined ? c.width : 14, mn = c.min !== undefined ? c.min : 0, mx = c.max !== undefined && c.max > mn ? c.max : mn + 100;
        /* the gauge center (needle rotation) is always exactly in the middle of the object, even when the arc is not a full circle;
           the radius is the largest at which the arc (from the center) still fits into the object box */
        let bx0 = 0, bx1 = 0, by0 = 0, by1 = 0;
        for (let i = 0; i <= 72; i++) { const a = (a0 + S * i / 72) * Math.PI / 180, x = Math.sin(a), y = -Math.cos(a); bx0 = Math.min(bx0, x); bx1 = Math.max(bx1, x); by0 = Math.min(by0, y); by1 = Math.max(by1, y); }
        /* ticks do not affect the arc size (they may extend beyond the object box) */
        const m = sw / 2 + 2, cx = W / 2, cy = H / 2;
        const rM = Math.max(5, Math.min((W / 2 - m) / (Math.max(-bx0, bx1) || 1), (H / 2 - m) / (Math.max(-by0, by1) || 1)));
                const r = c.dia > 0 ? Math.max(5, c.dia / 2 - sw / 2) : rM; /* dia = outer diameter of the arc in px; empty = the largest possible */
        const P = (a, rr) => [cx + rr * Math.sin(a * Math.PI / 180), cy - rr * Math.cos(a * Math.PI / 180)];
        const arc = (A, B, rr) => { if (B - A < 0.01) return ''; if (B - A >= 359.99) B = A + 359.99; const p = P(A, rr), q = P(B, rr); return `M${p[0].toFixed(2)} ${p[1].toFixed(2)}A${rr} ${rr} 0 ${B - A > 180 ? 1 : 0} 1 ${q[0].toFixed(2)} ${q[1].toFixed(2)}`; };
        const ang = (v) => a0 + Math.max(0, Math.min(1, (v - mn) / (mx - mn))) * S;
        const v = this._v, has = !isNaN(v), va = has ? ang(v) : a0;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.replaceChildren();
        const cap = c.round ? 'round' : 'butt';
        /* a rounded end protrudes by half of the thickness – the arc is shortened by it so that the tip of the rounding sits exactly on the start / end of the scale (where the ticks are) */
        const ca = c.round && S < 359.99 ? (sw / 2) / Math.max(1, r) * 180 / Math.PI : 0, a0e = a0 + ca, a1e = a0 + S - ca;
        /* the gauge shadow is cast from the whole arc (the whole range, regardless of the color bands): the outer one lies below the arc,
           the inner (inset) one above all bands; both layers draw their own opaque arc shape that is not visible */
        const sil = () => el('path', { d: arc(a0e, a1e, r), fill: 'none', stroke: '#000', 'stroke-width': sw, 'stroke-linecap': cap });
        /* color transparency (0–1): the cut-out of the shadow under the shape is strengthened by 1/alpha so that a full-color shape cuts it out entirely and the edges stay smooth */
        const alphaOf = (str) => { const pr = document.createElement('span'); this.shadowRoot.append(pr); pr.style.color = str; const mm = (getComputedStyle(pr).color || '').match(/[\d.]+/g); pr.remove(); return mm && mm[3] !== undefined ? +mm[3] : 1; };
        const arcA = Math.min(1, ...(c.bands && c.bands.length ? c.bands : [{ color: c.fill || '#000' }]).map((b) => alphaOf(b.color || '#000')));
        const shOut = gaShadow(c.shadow, !c.shadowUnder, W, H, 'outer', Math.min(20, 1 / Math.max(arcA, 0.05))), shIn = gaShadow(c.shadow, false, W, H, 'inner');
        const withDef = (sh, node) => { const df = el('defs', {}); df.innerHTML = sh.xml; svg.append(df); node.style.filter = `url(#${sh.id})`; return node; };
        if (shOut) svg.append(withDef(shOut, sil()));
        const arcG = el('g', {}); svg.append(arcG);
        /* conic gradient: SVG does not know it, the color is composed of short sections (1° each); the section color is sampled by the angle from the chosen center */
        const gProbe = document.createElement('span'); this.shadowRoot.append(gProbe);
        const gRgba = (str) => { gProbe.style.color = ''; gProbe.style.color = str; const mm = (getComputedStyle(gProbe).color || '').match(/[\d.]+/g) || [0, 0, 0]; return [+mm[0], +mm[1], +mm[2], mm[3] !== undefined ? +mm[3] : 1]; };
        const gradPainter = (stops, pcx, pcy) => {
          const stp = stops.map((x) => ({ at: x.at, c: gRgba(x.color) })).sort((a, b) => a.at - b.at);
          const gx = W * (pcx === undefined ? 50 : pcx) / 100, gy = H * (pcy === undefined ? 50 : pcy) / 100, lo = stp[0].at, hi = stp[stp.length - 1].at;
          const colAt = (t) => {
            if (t <= lo) return stp[0].c; if (t >= hi) return stp[stp.length - 1].c;
            let i = 1; while (i < stp.length - 1 && stp[i].at < t) i++;
            const A = stp[i - 1], B = stp[i], f = B.at > A.at ? (t - A.at) / (B.at - A.at) : 1;
            return A.c.map((v, k) => v + (B.c[k] - v) * f);
          };
          const css = (q) => `rgba(${Math.round(q[0])},${Math.round(q[1])},${Math.round(q[2])},${Math.round(q[3] * 1000) / 1000})`;
          const at = (ang) => { const pm = P(ang, r); const th = Math.atan2(pm[0] - gx, -(pm[1] - gy)) * 180 / Math.PI; let t = a0 + (((th - a0) % 360) + 360) % 360; if (t < lo || t > hi) { const alt = [t + 360, t - 360].find((z) => z >= lo && z <= hi); if (alt !== undefined) t = alt; } return css(colAt(t)); };
          return {
            paint: (A0, A1, rs, re) => {
              const n = Math.max(1, Math.ceil(A1 - A0));
              for (let i = 0; i < n; i++) { const A = A0 + (A1 - A0) * i / n, B = A0 + (A1 - A0) * (i + 1) / n; arcG.append(el('path', { d: arc(A, B + 1, r), fill: 'none', stroke: at((A + B) / 2), 'stroke-width': sw, 'stroke-linecap': 'butt' })); }
              [rs ? [A0, A0 + (A1 - A0) / n / 2] : null, re ? [A1, A1 - (A1 - A0) / n / 2] : null].forEach((q) => { if (!q) return; const ea = q[0], sa = q[1]; const pe = P(ea, r); arcG.append(el('circle', { cx: pe[0], cy: pe[1], r: sw / 2, fill: at(sa) })); });
            }
          };
        };
        const TGc = c.trackGrad && Array.isArray(c.trackGrad.stops) && c.trackGrad.stops.length >= 2 ? c.trackGrad : null;
        if (!TGc) arcG.append(el('path', { d: arc(a0e, a1e, r), fill: 'none', stroke: c.track || 'rgba(255, 255, 255, 0.12)', 'stroke-width': sw, 'stroke-linecap': cap }));
        else gradPainter(TGc.stops, TGc.cx, TGc.cy).paint(a0e, a1e, !!c.round, !!c.round);
        /* bands (from / to; empty = start / end of the range); with "only up to the value" they are drawn only up to the current value */
        const gap = c.gap || 0, bands = (c.bands || []).slice();
        if (!bands.length && c.fill) bands.push({ color: c.fill });
        const BG = c.bandGrad && bands.length ? gradPainter((() => {
          /* the band color applies across the whole band except the transitions at the boundaries; a transition is at most half as wide as the narrower of the neighboring bands, so the boundaries stay where they are */
          const rg = bands.map((b) => [ang(b.from !== undefined ? b.from : mn), ang(b.to !== undefined ? b.to : mx)]), st = [];
          rg.forEach((q, i) => {
            const ln = (k) => Math.max(0, rg[k][1] - rg[k][0]), hl = i > 0 ? Math.min(ln(i - 1), ln(i)) / 2 : 0, hr = i < rg.length - 1 ? Math.min(ln(i), ln(i + 1)) / 2 : 0;
            const L = q[0] + hl, R = q[1] - hr; st.push({ at: L, color: bands[i].color }); if (R > L) st.push({ at: R, color: bands[i].color });
          });
          return st;
        })(), c.bandGrad.cx, c.bandGrad.cy) : null;
        const bgSegs = [];
        bands.forEach((b) => {
          let A = ang(b.from !== undefined ? b.from : mn), B = ang(b.to !== undefined ? b.to : mx);
          if (c.upto) B = Math.min(B, has ? va : a0);
          const ga = gap / 2 / r * 180 / Math.PI; if (gap) { if (A > a0 + 0.01) A += ga; if (B < a0 + S - 0.01) B -= ga; }
          A = Math.max(A, a0e); B = Math.min(B, a1e);
          if (B - A > 0.01) { if (BG) bgSegs.push([A, B]); else arcG.append(el('path', { d: arc(A, B, r), fill: 'none', stroke: b.color, 'stroke-width': sw, 'stroke-linecap': cap })); }
        });
        if (BG) bgSegs.forEach((q, i) => BG.paint(q[0], q[1], !!c.round && i === 0, !!c.round && i === bgSegs.length - 1));
        gProbe.remove();
        if (shIn) arcG.append(withDef(shIn, sil()));
        const col = getComputedStyle(this).color || '#fff';
        /* ticks (scale): large by step, small ones halfway between; position outside / inside / on the band */
        if (c.ticks) {
          const rg = mx - mn;
          let step = tkNum(c.tickStep, 0);
          if (!(step > 0)) { const raw = rg / 10, pw = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / pw; step = (f <= 1.5 ? 1 : f <= 3.5 ? 2 : f <= 7.5 ? 5 : 10) * pw; }
          if (rg / step > 400) step = rg / 400;
          const len = tkNum(c.tickLen, 10), mlen = tkNum(c.tickMinorLen, len / 2), wd = tkNum(c.tickWidth, 1.5), mwd = tkNum(c.tickMinorWidth, wd * 0.7), tgap = tkNum(c.tickGap, 3), pos = c.tickPos || 'out', tcol = c.tickColor || 'rgba(255,255,255,.55)', minor = c.tickMinor !== false;
          const f2 = (n) => Math.round(n * 100) / 100;
          const seg = (a, ln) => {
            const ra = pos === 'in' ? r - sw / 2 - tgap : pos === 'mid' ? r - ln / 2 : r + sw / 2 + tgap, rb = pos === 'in' ? ra - ln : pos === 'mid' ? r + ln / 2 : ra + ln;
            const p1 = P(a, ra), p2 = P(a, rb);
            return `M${f2(p1[0])} ${f2(p1[1])}L${f2(p2[0])} ${f2(p2[1])}`;
          };
          let dj = '', dn = '';
          const hideS = Math.max(0, Math.floor(tkNum(c.tickHideStart, 0))), hideE = Math.max(0, Math.floor(tkNum(c.tickHideEnd, 0))), marks = [];
          for (let i = 0; i * step <= rg + step * 1e-6; i++) {
            const tv = mn + i * step; marks.push({ v: Math.min(tv, mx), ln: len, big: true });
            if (minor) { const mm = tv + step / 2; if (mm <= mx + step * 1e-6) marks.push({ v: Math.min(mm, mx), ln: mlen, big: false }); }
          }
          marks.slice(hideS, marks.length - hideE).forEach((m) => { const d = seg(ang(m.v), m.ln); if (m.big) dj += d; else dn += d; });
          [[dn, mwd], [dj, wd]].forEach(([d, w]) => { if (d) arcG.append(el('path', { d, fill: 'none', stroke: tcol, 'stroke-width': w, 'stroke-linecap': 'round' })); });
        }
        /* needle */
        if (c.needle !== false) {
          const L = r * (c.needleLen !== undefined ? c.needleLen / 100 : 0.92), nw = c.needleW !== undefined ? c.needleW : 4, nc = c.needleColor || col, hb = c.hub !== undefined ? c.hub : Math.max(nw * 2.4, 10);
          const g = el('g', { class: 'nd' });
          g.append(el('path', { d: `M${cx - nw / 2} ${cy}L${cx} ${cy - L}L${cx + nw / 2} ${cy}Z`, fill: nc, 'stroke-linejoin': 'round' }), el('line', { x1: cx, y1: cy + nw, x2: cx, y2: cy - L * 0.98, stroke: nc, 'stroke-width': Math.max(1, nw * 0.5), 'stroke-linecap': 'round' }));
          g.style.transformOrigin = `${cx}px ${cy}px`; g.style.transform = `rotate(${this._na !== undefined ? this._na : va}deg)`;
          /* the needle is masked out below the center – with a transparent center it does not show through */
          if (hb > 0) {
            const mid = 'mcgm' + Math.random().toString(36).slice(2, 8), mk = el('mask', { id: mid, maskUnits: 'userSpaceOnUse', x: -1e4, y: -1e4, width: 2e4, height: 2e4 });
            mk.append(el('rect', { x: -1e4, y: -1e4, width: 2e4, height: 2e4, fill: '#fff' }), el('circle', { cx, cy, r: hb / 2, fill: '#000' }));
            const df = el('defs', {}); df.append(mk); svg.append(df); g.setAttribute('mask', `url(#${mid})`);
          }
          /* the outer group carries the needle shadow (it does not rotate with it, so the shadow direction stays the same) */
          const ng = el('g', {}); { const sh = gaShadow(c.needleShadow, !c.needleShadowUnder, W, H, undefined, Math.min(20, 1 / Math.max(alphaOf(nc), 0.05))); if (sh) { const df = el('defs', {}); df.innerHTML = sh.xml; svg.append(df); ng.style.filter = `url(#${sh.id})`; } }
          ng.append(g); if (hb > 0) ng.append(el('circle', { cx, cy, r: hb / 2, fill: c.hubColor || nc })); svg.append(ng);
          requestAnimationFrame(() => { g.style.transform = `rotate(${va}deg)`; }); this._na = va;
          /* needle animations: "shake" = a gentle shaking ± amplitude around the value, "sweep" = the needle returns to zero (the start) and finds the right value */
          const na = c.needleAnim, nd = c.needleDur > 0 ? c.needleDur : (na === 'shake' ? 300 : 900), am = c.needleAmp > 0 ? c.needleAmp : 3;
          if (na === 'shake' || na === 'sweep') {
            const lp = c.needleLoop > 0 ? c.needleLoop * 1000 : 0, rn = c.needleRun > 0 ? c.needleRun * 1000 : 0;
            clearTimeout(this._nlp);
            /* a redraw during the sweep (size / value change) does not cancel the sweep – it continues from the same place */
            const prevT = this._nan && this._nanSw && this._nan.playState === 'running' ? this._nan.currentTime : null;
            if (this._nan) { try { this._nan.cancel(); } catch (e) { /* */ } this._nan = null; }
            const run = (t0) => {
              /* repeated sweep: the needle first smoothly returns to the start of the scale and then sweeps again (not by a jump) */
              if (na === 'sweep' && this._back) {
                const bk = g.animate([{ transform: `rotate(${va}deg)` }, { transform: `rotate(${a0}deg)` }], { duration: c.needleBack > 0 ? c.needleBack : Math.max(150, nd * 0.5), easing: c.needleBackEase || 'ease-in-out', fill: 'forwards' });
                this._nan = bk; this._nanSw = false;
                bk.finished.then(() => { if (this._nan === bk) { this._back = false; run(); bk.cancel(); } }).catch(() => {});
                return;
              }
              /* shake: swing around the value (period "Duration"), runs continuously or only for "Shake duration"; sweep: once from the start of the scale */
              const an = na === 'shake'
                ? g.animate([{ transform: `rotate(${va}deg)` }, { transform: `rotate(${va - am}deg)` }, { transform: `rotate(${va + am}deg)` }, { transform: `rotate(${va}deg)` }], { duration: nd, iterations: rn ? Math.max(1, Math.round(rn / nd)) : Infinity, easing: c.needleEase || 'ease-in-out' })
                : g.animate([{ transform: `rotate(${a0}deg)` }, { transform: `rotate(${va}deg)` }], { duration: nd, easing: c.needleEase || 'cubic-bezier(.2,.8,.25,1)' });
              this._nan = an; this._nanSw = na === 'sweep'; if (t0 > 0) an.currentTime = t0;
              /* pause: after the animation ends it starts again after the chosen time */
              if (lp) an.finished.then(() => { clearTimeout(this._nlp); this._nlp = setTimeout(() => { if (this.isConnected) { this._swDone = false; this._back = na === 'sweep'; this._draw(); } }, lp); }).catch(() => {});
            };
            if (na === 'shake') run();
            else if (prevT !== null) run(prevT);
            else if (!this._swDone && has) { this._swDone = true; run(); } /* sweep only when the value is known */
          }
        }
        /* value and labels */
        const tx = (t, x, y, sz, op, anc) => { const e = el('text', { x, y, 'text-anchor': anc || 'middle', 'dominant-baseline': 'middle', 'font-size': sz, fill: c.vColor || col, opacity: op || 1, 'font-weight': op ? 400 : 600 }); e.textContent = t; return e; };
        if (c.value !== false) {
          const dec = c.dec !== undefined ? c.dec : 1, st = this._st, unit = c.unit !== undefined ? c.unit : (st && st.attributes && st.attributes.unit_of_measurement) || '';
          const txt = has ? (Math.round(v * Math.pow(10, dec)) / Math.pow(10, dec)).toFixed(dec).replace('.', ',') + (unit ? ' ' + unit : '') : '–';
          const vs = c.vSize !== undefined ? c.vSize : Math.max(12, r * 0.28), dy = c.vDy !== undefined ? c.vDy : (S <= 200 ? r * 0.26 : r * 0.42);
          svg.append(tx(txt, cx, cy + dy, vs));
          if (c.label) svg.append(tx(c.label, cx, cy + dy + vs * 0.85, vs * 0.45, 0.7));
        }
        if (c.minmax) { const pa = P(a0, r + sw / 2 + 10), pb = P(a0 + S, r + sw / 2 + 10), fs = Math.max(9, r * 0.11); svg.append(tx(String(mn).replace('.', ','), pa[0], pa[1], fs, 0.6), tx(String(mx).replace('.', ','), pb[0], pb[1], fs, 0.6)); }
        this._texts(cx, cy, v, has, mn, mx);
      }
      /* custom texts (as for the slider): placeholders {value} {num} {unit} {name} {min} {max}; position from the top-left corner, empty = gauge center */
      _texts(cx, cy, v, has, mn, mx) {
        const c = this._c || {}, L = Array.isArray(c.texts) ? c.texts.filter((it) => it && typeof it === 'object') : [];
        let box = this.shadowRoot.querySelector('.txts');
        if (!L.length) { if (box) box.remove(); return; }
        if (!box) { box = document.createElement('div'); box.className = 'txts'; this.shadowRoot.append(box); }
        const st = this._st, A = (st && st.attributes) || {};
        const dec = c.dec !== undefined ? c.dec : 1, unit = c.unit !== undefined ? c.unit : A.unit_of_measurement || '';
        const num = has ? (Math.round(v * Math.pow(10, dec)) / Math.pow(10, dec)).toFixed(dec).replace('.', ',') : '–';
        const map = { value: num + (has && unit ? ' ' + unit : ''), num, unit, name: A.friendly_name || c.entity || '', min: String(mn).replace('.', ','), max: String(mx).replace('.', ',') };
        const sub = (t) => String(t == null ? '' : t).replace(/\{(value|num|unit|name|min|max)\}/g, (q, k) => map[k]);
        const px = (x) => (/^-?[\d.]+$/.test(String(x)) ? x + 'px' : String(x));
        box.replaceChildren(...L.map((it) => {
          const e = document.createElement('span'), s = e.style;
          e.textContent = sub(it.text);
          if (it.font) s.fontFamily = it.font; if (it.size) s.fontSize = px(it.size); if (it.weight) s.fontWeight = it.weight;
          if (it.color) s.color = it.color; if (it.shadow) s.textShadow = it.shadow; if (it.boxShadow) s.boxShadow = it.boxShadow; if (it.bg) s.background = it.bg;
          if (it.radius) s.borderRadius = px(it.radius); if (it.pad) s.padding = padCss(it.pad);
          const dx = +it.dx || 0, dy = +it.dy || 0, has = (q) => String(q == null ? '' : q).trim() !== '';
          /* x, y = offset from the gauge center (0 = center, negative and positive) */
          const ox = (parseFloat(it.x) || 0) + dx, oy = (parseFloat(it.y) || 0) + dy;
          s.left = (cx + ox) + 'px'; s.top = (cy + oy) + 'px';
          s.transform = 'translate(-50%,-50%)' + (+it.rotate ? ` rotate(${+it.rotate}deg)` : '');
          return e;
        }));
      }
    }
    customElements.define('mcd2-gauge', BcdGauge);
  }

  /* ═════════════ built-in resolution readout (custom:mcd2-resolution) – "Check resolution": screen, window and usable dashboard area ═════════════ */
  if (!customElements.get('mcd2-resolution')) {
    class McdResolution extends HTMLElement {
      constructor() { super(); this.attachShadow({ mode: 'open' }); }
      setConfig() {
        this.shadowRoot.innerHTML = '<style>:host{display:block;width:100%;height:100%;pointer-events:none}.f{box-sizing:border-box;width:100%;height:100%;border:2px dashed rgba(255,255,255,.75);border-radius:12px;background:rgba(0,0,0,.55);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding:4px;text-align:center;overflow:hidden;font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif)}.t{font-size:11px;opacity:.75;letter-spacing:.04em;text-transform:uppercase}.b{font-size:26px;font-weight:700;line-height:1.1;white-space:nowrap}.s{font-size:11px;opacity:.85;white-space:nowrap}.k{display:flex;gap:6px;margin-top:4px;pointer-events:auto}.k button{font:inherit;font-size:11px;color:#fff;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.5);border-radius:8px;padding:3px 10px;cursor:pointer}.k button.on{background:rgba(255,255,255,.45)}</style><div class="f"><div class="t">Check resolution</div><div class="b"></div><div class="s a"></div><div class="s r"></div><div class="k"><button class="sb">Hide sidebar</button><button class="hd">Hide header</button></div></div>';
        this.shadowRoot.querySelector('.sb').onclick = (e) => { e.stopPropagation(); this._sidebar(); };
        this.shadowRoot.querySelector('.hd').onclick = (e) => { e.stopPropagation(); this._header(); };
        this._draw();
      }
      set hass(h) { /* not needed */ }
      getCardSize() { return 2; }
      connectedCallback() {
        this._on = () => this._draw();
        window.addEventListener('resize', this._on);
        this._iv = setInterval(this._on, 1000); /* the usable area also changes without a window resize (sidebar / header toggled) */
        this._draw();
      }
      disconnectedCallback() { window.removeEventListener('resize', this._on); clearInterval(this._iv); }
      _view() { /* the view area of the dashboard (#view) = the usable area; searched upwards through shadow roots */
        let n = this;
        for (let i = 0; i < 60 && n; i++) {
          if (n.id === 'view') return n;
          const rn = n.getRootNode && n.getRootNode();
          n = n.parentElement || (rn && rn.host) || null;
        }
        return null;
      }
      _up(sel) { /* the nearest ancestor (through shadow roots) matching the tag name */
        let n = this;
        for (let i = 0; i < 80 && n; i++) {
          if (n.localName === sel) return n;
          const rn = n.getRootNode && n.getRootNode();
          n = n.parentElement || (rn && rn.host) || null;
        }
        return null;
      }
      _sidebar() { /* toggles the sidebar like the menu button (the change lasts until it is toggled back or the page is reloaded) */
        this._sbHidden = !this._sbHidden;
        const m = document.querySelector('home-assistant');
        const t = (m && m.shadowRoot && m.shadowRoot.querySelector('home-assistant-main')) || m;
        if (t) t.dispatchEvent(new CustomEvent('hass-dock-sidebar', { detail: { dock: this._sbHidden ? 'always_hidden' : 'docked' }, bubbles: true, composed: true }));
        this._draw();
      }
      _header() { /* hides the dashboard header (toolbar with tabs) by a temporary style in hui-root */
        const r = this._up('hui-root'); if (!r || !r.shadowRoot) return;
        this._hdHidden = !this._hdHidden;
        let st = r.shadowRoot.getElementById('mcd2-nohdr');
        if (this._hdHidden && !st) { st = document.createElement('style'); st.id = 'mcd2-nohdr'; st.textContent = '.header,app-header,.toolbar{display:none !important}#view{min-height:100vh !important;padding-top:0 !important;margin-top:0 !important}.view{padding-top:0 !important}'; r.shadowRoot.appendChild(st); }
        if (!this._hdHidden && st) st.remove();
        this._draw();
        setTimeout(() => this._draw(), 400);
      }
      _draw() {
        const sr = this.shadowRoot; if (!sr || !sr.querySelector('.b')) return;
        sr.querySelector('.sb').textContent = this._sbHidden ? 'Show sidebar' : 'Hide sidebar'; sr.querySelector('.hd').textContent = this._hdHidden ? 'Show header' : 'Hide header';
        sr.querySelector('.sb').classList.toggle('on', !!this._sbHidden); sr.querySelector('.hd').classList.toggle('on', !!this._hdHidden);
        const dpr = window.devicePixelRatio || 1, sw = window.screen.width, sh = window.screen.height, iw = window.innerWidth, ih = window.innerHeight;
        const v = this._view(), r = v ? v.getBoundingClientRect() : null, ua = r && r.width > 0 ? [Math.round(r.width), Math.round(r.height)] : [iw, ih];
        sr.querySelector('.b').textContent = ua[0] + ' × ' + ua[1];
        sr.querySelector('.a').textContent = 'screen ' + sw + ' × ' + sh + ' · window ' + iw + ' × ' + ih;
        sr.querySelector('.r').textContent = 'pixel ratio ' + (Math.round(dpr * 100) / 100) + ' (' + Math.round(sw * dpr) + ' × ' + Math.round(sh * dpr) + ' px)';
      }
    }
    customElements.define('mcd2-resolution', McdResolution);
  }

  /* ═════════════ built-in switch (custom:mcd2-switch) – sliding on/off switch ═════════════ */
  if (!customElements.get('mcd2-switch')) {
    const SWOFF = ['off', 'closed', 'unavailable', 'unknown', 'idle', 'standby', 'paused', 'locked', 'not_home', 'none', 'disarmed', 'inactive'];
    const LOCAL = {};
    const len = (v, d) => { const n = parseFloat(v); return isNaN(n) ? d : n; };
    class McdSwitch extends HTMLElement {
      constructor() { super(); this.attachShadow({ mode: 'open' }); }
      /* active states are evaluated here, at the same moment as the entity change (simple conditions "on", "off"… by entity state); the stActive template is only a fallback for complex conditions (@hover, [[[ ]]]).
         Otherwise the easing / duration would arrive a step later than the thumb moves, and the animation would follow the state before the change. */
      _eff() {
        const c = this._raw || {};
        if (!Array.isArray(c.states) || !c.states.length) return c;
        const W = Array.isArray(c.stWhen) ? c.stWhen : [], st = this._st(), sv = st ? String(st.state).toLowerCase() : '';
        const tpl = String(c.stActive == null ? '' : c.stActive).split(',').filter((x) => x !== '').map(Number);
        const ix = c.states.map((x, i) => i).filter((i) => { const w = W[i]; if (w === undefined) return tpl.indexOf(i) >= 0; const t = String(w == null ? '' : w).trim(); if (!t || /^@(hover|press|tap)/.test(t) || t.slice(0, 3) === '\u005b\u005b\u005b') return tpl.indexOf(i) >= 0; return !!st && sv === t.toLowerCase(); });
        return stEff(Object.assign({}, c, { stActive: ix.join(',') }));
      }
      setConfig(c) {
        this._raw = c; this._c = this._eff();
        if (this._sw) { this._draw(); return; } /* a change of states must not rebuild the DOM (it would cancel the thumb transition) */
        this.shadowRoot.innerHTML = `<style>:host{display:block;width:100%;height:100%;position:relative}
.sw{position:absolute;inset:0;box-sizing:border-box;cursor:pointer;pointer-events:auto;-webkit-tap-highlight-color:transparent;user-select:none}
.sw.dis{opacity:.45;cursor:not-allowed}
.tr{position:absolute;inset:0;transition-property:background,box-shadow;overflow:hidden}
.tl{position:absolute;inset:0;pointer-events:none}
.th{position:absolute;display:flex;align-items:center;justify-content:center;box-sizing:border-box;transition-property:left,top,background,transform}
.th ha-icon{display:flex}
.tx{position:absolute;display:flex;align-items:center;justify-content:center;white-space:nowrap;transition-property:opacity,color;pointer-events:none;font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
</style><div class="sw"><div class="tr"></div><div class="tl"></div><div class="th"></div></div>`;
        this._sw = this.shadowRoot.querySelector('.sw'); this._tr = this.shadowRoot.querySelector('.tr'); this._th = this.shadowRoot.querySelector('.th'); this._tl = this.shadowRoot.querySelector('.tl');
        this._sw.addEventListener('click', (e) => { e.stopPropagation(); this._toggle(); });
        this._sw.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); this._toggle(); } });
        this._sw.tabIndex = 0; this._sw.setAttribute('role', 'switch');
        this._ro = this._ro || new ResizeObserver(() => this._draw()); this._ro.observe(this);
        this._draw();
      }
      connectedCallback() { if (this._ro) this._ro.observe(this); }
      disconnectedCallback() { if (this._ro) this._ro.disconnect(); }
      getCardSize() { return 1; }
      set hass(h) { this._hass = h; this._draw(); }
      _st() { const c = this._raw || this._c || {}; return c.entity && this._hass && this._hass.states ? this._hass.states[c.entity] : null; }
      _on() {
        const c = this._c || {}, st = this._st(); let on;
        if (c.entity) on = st ? SWOFF.indexOf(String(st.state).toLowerCase()) < 0 : false;
        else { const k = JSON.stringify(c); on = LOCAL[k] !== undefined ? LOCAL[k] : !!c.on; }
        return c.inverse ? !on : on;
      }
      _toggle() {
        const c = this._c || {}, st = this._st(), h = this._hass;
        if (c.entity) {
          if (!h || !st || st.state === 'unavailable') return;
          const d = c.entity.split('.')[0], on = SWOFF.indexOf(String(st.state).toLowerCase()) < 0;
          if (d === 'lock') h.callService('lock', on ? 'lock' : 'unlock', { entity_id: c.entity });
          else if (d === 'cover') h.callService('cover', 'toggle', { entity_id: c.entity });
          else if (d === 'scene' || d === 'script' || d === 'button') h.callService(d, d === 'script' ? 'turn_on' : (d === 'button' ? 'press' : 'turn_on'), { entity_id: c.entity });
          else h.callService('homeassistant', 'toggle', { entity_id: c.entity });
        } else { const k = JSON.stringify(c), cur = LOCAL[k] !== undefined ? LOCAL[k] : !!c.on; LOCAL[k] = !cur; this._draw(); }
      }
      _draw() {
        this._c = this._eff();
        const c = this._c || {}, sw = this._sw; if (!sw) return;
        const W = this.clientWidth, H = this.clientHeight; if (!W || !H) return;
        const on = this._on(), st = this._st(), V = !!c.vertical, dur = len(c.dur, 250) + 'ms';
        sw.classList.toggle('dis', !!c.entity && (!st || st.state === 'unavailable'));
        sw.setAttribute('aria-checked', String(on));
        const pad = len(c.pad, 3), L = V ? H : W, T = V ? W : H;
        const tsz = Math.max(4, T - 2 * pad);
        const tw = Math.max(4, Math.min(W, c.thumbW > 0 ? c.thumbW : tsz)), tv = Math.max(4, Math.min(H, c.thumbH > 0 ? c.thumbH : tsz));
        const ta = V ? tv : tw, tc = V ? tw : tv; /* ta = size in the direction of movement, tc = across */
        const tr = this._tr.style, th = this._th.style;
        tr.transitionDuration = dur; th.transitionDuration = dur; if (c.ease) { tr.transitionTimingFunction = c.ease; th.transitionTimingFunction = c.ease; }
        tr.background = on ? (c.onColor || '#4caf50') : (c.offColor || 'rgba(120,120,128,.5)');
        tr.borderRadius = (c.radius !== undefined ? c.radius : 999) + 'px';
        tr.border = c.border || ''; tr.boxShadow = c.trackShadow || '';
        th.width = (V ? tc : ta) + 'px'; th.height = (V ? ta : tc) + 'px'; th.background = on ? (c.thumbColor || '#fff') : (c.thumbOffColor || c.thumbColor || '#fff');
        th.border = c.thumbBorder || ''; th.borderRadius = (c.thumbRadius !== undefined ? c.thumbRadius : 999) + 'px'; th.boxShadow = c.thumbShadow || '';
        const gapE = (T - tc) / 2, gapA = Math.min(pad, Math.max(0, (L - ta) / 2));
        const along = (on !== V) ? L - ta - gapA : gapA;
        th.left = (V ? gapE : along) + 'px'; th.top = (V ? along : gapE) + 'px';
        /* icon and text in the thumb – always on the side where the thumb is (the text of the current state) */
        const ic = on ? c.onIcon : c.offIcon, tx = on ? c.onText : c.offText;
        this._th.replaceChildren();
        const atEnd = on !== V; /* the thumb is at the end of the track (right / bottom) */
        const ipad = c.iconPad !== undefined ? c.iconPad : null;
        const col = on ? (c.onColor || '#4caf50') : (c.offColor || '#888');
        if (ic) { const i = document.createElement('ha-icon'); i.setAttribute('icon', ic); i.style.cssText = `--mdc-icon-size:${len(c.iconSize, Math.max(8, Math.min(ta, tc) * 0.6))}px;color:${c.iconColor || col}`; if (ipad !== null) { /* offset from the thumb edge on the side of the track end; negative = outside the thumb */ const is = i.style; is.position = 'absolute'; if (V) { is.left = '50%'; is.transform = 'translateX(-50%)'; is[atEnd ? 'bottom' : 'top'] = ipad + 'px'; } else { is.top = '50%'; is.transform = 'translateY(-50%)'; is[atEnd ? 'right' : 'left'] = ipad + 'px'; } } this._th.append(i); }
        /* text of the current state – on the side of the track opposite to the thumb (the free part of the track), it is not clipped */
        this._tl.replaceChildren();
        if (tx) {
          const e = document.createElement('div'); e.className = 'tx'; e.textContent = tx; const s = e.style;
          s.fontSize = len(c.textSize, Math.max(8, T * 0.38)) + 'px'; if (c.weight) s.fontWeight = c.weight; if (c.font) s.fontFamily = c.font; if (c.textShadow) s.textShadow = c.textShadow;
          s.color = on ? (c.textColor || '#fff') : (c.textOffColor || c.textColor || '#fff');
          const a0 = (on !== V) ? 0 : along + ta, a1 = (on !== V) ? along : L, ln = Math.max(0, a1 - a0);
          if (V) { s.left = '0'; s.width = '100%'; s.top = a0 + 'px'; s.height = ln + 'px'; } else { s.top = '0'; s.height = '100%'; s.left = a0 + 'px'; s.width = ln + 'px'; }
          /* offset from the track edge: positive = inwards, negative = out of the object; the left text goes left, the right one goes right (for vertical: top / bottom) */
          if (c.textPad !== undefined) {
            const atS = on !== V, side = V ? (atS ? 'top' : 'bottom') : (atS ? 'left' : 'right');
            s.left = s.top = s.right = s.bottom = 'auto'; s.width = s.height = 'auto';
            if (V) { s.left = '0'; s.width = '100%'; } else { s.top = '0'; s.height = '100%'; }
            s[side] = c.textPad + 'px';
          }
          this._tl.append(e);
        }
      }
    }
    customElements.define('mcd2-switch', McdSwitch);
  }

  /* ═════════════ built-in keypad (custom:mcd2-keypad) – numeric keypad with a display; passes the code to a service, entity or event ═════════════ */
  if (!customElements.get('mcd2-keypad')) {
    const len = (v, d) => { const n = parseFloat(v); return isNaN(n) ? d : n; };
    const FN_ICON = { clear: 'mdi:close-circle-outline', back: 'mdi:backspace-outline', enter: 'mdi:check' };
    class McdKeypad extends HTMLElement {
      constructor() { super(); this.attachShadow({ mode: 'open' }); this._code = ''; this._order = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']; }
      /* active states are evaluated here (same as for the switch): simple conditions by entity state, complex ones through stActive from a template */
      _eff() {
        const c = this._raw || {};
        if (!Array.isArray(c.states) || !c.states.length) return c;
        const W = Array.isArray(c.stWhen) ? c.stWhen : [], st = this._st(), sv = st ? String(st.state).toLowerCase() : '';
        const tpl = String(c.stActive == null ? '' : c.stActive).split(',').filter((x) => x !== '').map(Number);
        const ix = c.states.map((x, i) => i).filter((i) => { const w = W[i]; if (w === undefined) return tpl.indexOf(i) >= 0; const t = String(w == null ? '' : w).trim(); if (!t || /^@(hover|press|tap)/.test(t) || t.slice(0, 3) === '[[[') return tpl.indexOf(i) >= 0; return t.toLowerCase() === sv; });
        return stEff(Object.assign({}, c, { stActive: ix.join(',') }));
      }
      setConfig(c) {
        this._raw = c; this._c = this._eff();
        if (this._kp) { this._shuffle(true); this._draw(); return; }
        this.shadowRoot.innerHTML = `<style>:host{display:block;width:100%;height:100%;position:relative}
.kp{position:absolute;inset:0;display:flex;flex-direction:column;box-sizing:border-box;pointer-events:auto;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.ds{flex:none;display:flex;align-items:center;justify-content:center;overflow:hidden;box-sizing:border-box;transition-property:background,color,box-shadow}
.dt{white-space:nowrap;line-height:1;transition-property:color}
.gr{flex:1;min-height:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-template-rows:repeat(4,minmax(0,1fr))}
.k{display:flex;align-items:center;justify-content:center;cursor:pointer;border:0;padding:0;margin:0;font:inherit;box-sizing:border-box;min-width:0;min-height:0;touch-action:manipulation;background:var(--bg);color:var(--fg);transition-property:background,color,transform,box-shadow,filter}
.k.p{background:var(--pbg,var(--bg));color:var(--pfg,var(--fg));transform:scale(var(--ps,.95));filter:var(--pf,none)}
.k.hid{visibility:hidden;pointer-events:none}
.k ha-icon{display:flex}
@keyframes kpshake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}
.ds.sh{animation:kpshake .4s}
</style><div class="kp"><div class="ds"><div class="dt"></div></div><div class="gr"></div></div>`;
        this._kp = this.shadowRoot.querySelector('.kp'); this._ds = this.shadowRoot.querySelector('.ds'); this._dt = this.shadowRoot.querySelector('.dt'); this._gr = this.shadowRoot.querySelector('.gr');
        this._ro = this._ro || new ResizeObserver(() => this._draw()); this._ro.observe(this);
        this._shuffle(true); this._draw();
      }
      connectedCallback() { if (this._ro) this._ro.observe(this); }
      disconnectedCallback() { if (this._ro) this._ro.disconnect(); clearTimeout(this._tIdle); clearTimeout(this._tFb); }
      getCardSize() { return 4; }
      set hass(h) { this._hass = h; this._draw(); }
      _st() { const c = this._raw || this._c || {}; return c.entity && this._hass && this._hass.states ? this._hass.states[c.entity] : null; }
      _max() { const c = this._c || {}, L = len(c.length, 0); return L > 0 ? L : Math.max(1, len(c.maxLen, 8)); }
      _shuffle(force) {
        const c = this._c || {}, base = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
        if (!c.shuffle) { this._order = base; return; }
        if (!force && this._order.join('') !== base.join('') && this._code) return;
        const a = base.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
        this._order = a;
      }
      _stateText() {
        const st = this._st(); if (!st) return '';
        const h = this._hass;
        try { if (h && typeof h.formatEntityState === 'function') return h.formatEntityState(st); } catch (e) { /* */ }
        return String(st.state).replace(/_/g, ' ');
      }
      _text() {
        const c = this._c || {}, dm = c.disp || 'dots', n = this._code.length;
        const dt = this._dt; if (!dt) return;
        let t;
        if (n) t = dm === 'digits' ? this._code : (c.dot || '\u25CF').repeat(n);
        else if (this._fb) t = this._fb === 'ok' ? '\u2713' : '\u2715';
        else t = c.showState && c.entity ? this._stateText() : (c.placeholder || '');
        dt.textContent = t;
        dt.style.opacity = n ? '1' : (c.showState && c.entity ? '1' : '.5');
        dt.style.color = this._fb === 'ok' ? (c.okColor || '#4caf50') : this._fb === 'bad' ? (c.badColor || '#f44336') : '';
      }
      _draw() {
        this._c = this._eff();
        const c = this._c || {}, root = this._kp; if (!root) return;
        const W = this.clientWidth, H = this.clientHeight; if (!W || !H) return;
        const pad = len(c.padding, 0), gap = len(c.gap, 8), dm = c.disp || 'dots', dH = len(c.dispH, 56), dG = dm === 'none' ? 0 : len(c.dispGap, 10), dur = len(c.dur, 120) + 'ms';
        root.style.padding = pad + 'px';
        const ds = this._ds.style;
        ds.display = dm === 'none' ? 'none' : 'flex'; ds.height = dH + 'px'; ds.marginBottom = dG + 'px'; ds.transitionDuration = dur;
        ds.background = c.dispBg || 'rgba(127,127,127,.15)'; ds.color = c.dispColor || 'var(--primary-text-color,#fff)';
        ds.borderRadius = len(c.dispRadius, 12) + 'px'; ds.border = c.dispBorder || ''; ds.boxShadow = c.dispShadow || '';
        const dtS = this._dt.style; dtS.fontSize = len(c.dispSize, Math.max(10, dH * 0.42)) + 'px'; dtS.fontWeight = c.dispWeight || ''; dtS.fontFamily = c.dispFont || ''; dtS.letterSpacing = c.dispSpacing ? c.dispSpacing : '';
        this._gr.style.gap = gap + 'px';
        const sig = JSON.stringify([c, this._order, W, H]);
        if (sig !== this._sig) { this._sig = sig; this._keys(c, W - 2 * pad, H - 2 * pad - (dm === 'none' ? 0 : dH + dG), gap); }
        this._text();
      }
      _keys(c, gw, gh, gap) {
        const gr = this._gr; gr.replaceChildren();
        const cw = Math.max(10, (gw - 2 * gap) / 3), ch = Math.max(10, (gh - 3 * gap) / 4), mn = Math.min(cw, ch);
        const labels = String(c.labels || '').split(',').map((x) => x.trim());
        const ord = this._order, pos = [ord[0], ord[1], ord[2], ord[3], ord[4], ord[5], ord[6], ord[7], ord[8], c.leftKey || 'clear', ord[9], c.rightKey || 'enter'];
        const dur = len(c.dur, 120) + 'ms';
        pos.forEach((p) => {
          const b = document.createElement('button'); b.type = 'button'; b.className = 'k'; const s = b.style;
          const isD = /^\d$/.test(p), enter = p === 'enter', fn = !isD;
          if (p === 'none') { b.classList.add('hid'); gr.append(b); return; }
          let bg = c.keyBg || 'rgba(127,127,127,.22)', fg = c.keyColor || 'var(--primary-text-color,#fff)';
          if (fn) { bg = c.fnBg || bg; fg = c.fnColor || fg; }
          if (enter) { bg = c.enterBg || bg; fg = c.enterColor || fg; }
          s.setProperty('--bg', bg); s.setProperty('--fg', fg);
          if (c.pressBg) s.setProperty('--pbg', c.pressBg); else s.setProperty('--pf', 'brightness(1.3)');
          if (c.pressColor) s.setProperty('--pfg', c.pressColor);
          s.setProperty('--ps', String(c.pressScale !== undefined ? c.pressScale : 0.95));
          s.transitionDuration = dur; s.borderRadius = len(c.keyRadius, 12) + 'px'; s.border = c.keyBorder || ''; s.boxShadow = c.keyShadow || '';
          s.fontSize = (fn && c.fnSize > 0 ? c.fnSize : len(c.keyFontSize, Math.max(10, mn * 0.4))) + 'px';
          if (c.keyWeight) s.fontWeight = c.keyWeight; if (c.keyFont) s.fontFamily = c.keyFont;
          if (isD) b.textContent = labels[+p] || p;
          else {
            const tx = c[p + 'Text'], ic = c[p + 'Icon'] || FN_ICON[p];
            if (tx) b.textContent = tx; else if (ic) { const i = document.createElement('ha-icon'); i.setAttribute('icon', ic); i.style.cssText = `--mdc-icon-size:${(fn && c.fnSize > 0 ? c.fnSize : Math.max(12, mn * 0.4))}px`; b.append(i); }
            b.setAttribute('aria-label', p);
          }
          const off = () => b.classList.remove('p');
          b.addEventListener('pointerdown', () => b.classList.add('p'));
          ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => b.addEventListener(ev, off));
          b.addEventListener('click', (e) => { e.stopPropagation(); this._press(p); });
          gr.append(b);
        });
      }
      _idle() {
        const c = this._c || {}, t = len(c.clearAfter, 0);
        clearTimeout(this._tIdle);
        if (t > 0 && this._code) this._tIdle = setTimeout(() => { this._code = ''; this._shuffle(true); this._draw(); }, t * 1000);
      }
      _press(p) {
        const c = this._c || {}; if (this._busy) return;
        if (c.vibrate > 0 && navigator.vibrate) { try { navigator.vibrate(c.vibrate); } catch (e) { /* */ } }
        if (/^\d$/.test(p)) {
          if (this._code.length < this._max()) this._code += p;
          this._text(); this._idle();
          const L = len(c.length, 0); if (L > 0 && this._code.length >= L) this._submit();
          return;
        }
        if (p === 'back') this._code = this._code.slice(0, -1);
        else if (p === 'clear') { this._code = ''; this._shuffle(true); this._draw(); }
        else if (p === 'enter') { if (this._code) this._submit(); return; }
        this._text(); this._idle();
      }
      _submit() {
        const c = this._c || {}, h = this._hass, code = this._code;
        clearTimeout(this._tIdle);
        /* whoever listens to the event (e.g. the card lock) can set detail.result right away (true / false / Promise) – then the own action is not run */
        const d = { code, result: undefined };
        this.dispatchEvent(new CustomEvent('mcd2-keypad', { bubbles: true, composed: true, detail: d }));
        if (d.result === undefined) d.result = kpPopupLock(this, code);
        let p = null, bad = false;
        if (d.result !== undefined) p = Promise.resolve(d.result).then((v) => { if (!v) throw new Error('rejected'); });
        else if ((c.action || 'event') !== 'event') { const r = kpRun(h, c, code, c.entity); p = r.p; bad = r.bad; }
        if (bad) { this._fbShow('bad'); return; }
        if (p && typeof p.then === 'function') { this._busy = true; p.then(() => { this._busy = false; this._fbShow('ok'); }, () => { this._busy = false; this._fbShow('bad'); }); }
        else { this._code = ''; this._shuffle(true); this._draw(); }
      }
      _fbShow(kind) {
        const c = this._c || {};
        this._code = ''; this._shuffle(true); this._fb = kind; this._draw();
        if (kind === 'bad' && !c.noShake) { this._ds.classList.remove('sh'); void this._ds.offsetWidth; this._ds.classList.add('sh'); }
        clearTimeout(this._tFb);
        this._tFb = setTimeout(() => { this._fb = null; this._ds.classList.remove('sh'); this._text(); }, len(c.flash, 700));
      }
    }
    customElements.define('mcd2-keypad', McdKeypad);
  }

  /* ═════════════ built-in camera / image (custom:mcd2-camera) ═════════════ */
  if (!customElements.get('mcd2-camera')) {
    const CA_CSS = `:host{display:block;width:100%;height:100%;pointer-events:none;position:relative;overflow:hidden;border-radius:inherit}
img,.live{position:absolute;inset:0;width:100%;height:100%;display:block}
img{opacity:0}
.live{--video-max-height:100%}
.live.wt{opacity:0}.live{transition:opacity .3s}
.ld{position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(20,20,22,.92);color:rgba(255,255,255,.75);font:12px var(--paper-font-body1_-_font-family,Roboto,sans-serif);transition:opacity .3s;pointer-events:none}.ld.out{opacity:0}
.ld i{width:26px;height:26px;border-radius:50%;border:3px solid rgba(255,255,255,.25);border-top-color:rgba(255,255,255,.85);animation:ldsp .9s linear infinite}@keyframes ldsp{to{transform:rotate(360deg)}}
.msg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:12px var(--paper-font-body1_-_font-family,Roboto,sans-serif);color:rgba(255,255,255,.55);text-align:center;padding:8px}
.tg{position:absolute;z-index:5;pointer-events:auto;cursor:pointer;border:0;border-radius:14px;padding:4px 10px;margin:8px;font:600 12px var(--paper-font-body1_-_font-family,Roboto,sans-serif);color:#fff;background:rgba(0,0,0,.55);backdrop-filter:blur(4px);display:flex;align-items:center;gap:6px}
.tg:hover{background:rgba(0,0,0,.75)}.tg i{width:8px;height:8px;border-radius:50%;background:#e53935;display:inline-block}.tg.sn i{background:#9e9e9e;border-radius:2px}`;
    class BcdCamera extends HTMLElement {
      constructor() { super(); this.attachShadow({ mode: 'open' }); this._z = { s: 1, x: 0, y: 0 }; this._zWire(); }
      /* ───── digital zoom: mouse wheel / pinch zoom around the pointer, drag moves the picture, zooming out to 1× returns the normal view; only the picture and the live player are transformed ───── */
      _zEn() { return !!(this._c && this._c.zoom); }
      _zMax() { const m = parseFloat(this._c && this._c.zoomMax); return m > 1 ? Math.min(m, 30) : 6; }
      _zSc() { const r = this.getBoundingClientRect(), w = this.offsetWidth || r.width || 1; return (r.width / w) || 1; } /* scale of the ancestors (the zoom of the editor canvas) */
      _zApply() {
        const z = this._z, on = this._zEn(), els = (this._imgs || []).concat(this._live ? [this._live] : []);
        els.forEach((e) => { e.style.transformOrigin = '0 0'; e.style.transform = on && z.s > 1.001 ? 'translate(' + z.x + 'px,' + z.y + 'px) scale(' + z.s + ')' : ''; });
        this.style.pointerEvents = on ? 'auto' : ''; this.style.touchAction = on ? (z.s > 1.001 ? 'none' : 'pan-x pan-y') : ''; this.style.cursor = on && z.s > 1.001 ? 'grab' : '';
      }
      _zSet(s, x, y) {
        const z = this._z, sc = this._zSc(), r = this.getBoundingClientRect(), W = r.width / sc, H = r.height / sc;
        s = Math.max(1, Math.min(this._zMax(), s));
        if (s <= 1.001) { s = 1; x = 0; y = 0; } else { x = Math.min(0, Math.max(W * (1 - s), x)); y = Math.min(0, Math.max(H * (1 - s), y)); }
        z.s = s; z.x = x; z.y = y; this._zApply();
      }
      _zAt(f, cx, cy) {
        const z = this._z, sc = this._zSc(), r = this.getBoundingClientRect(), qx = (cx - r.left) / sc, qy = (cy - r.top) / sc, s2 = Math.max(1, Math.min(this._zMax(), z.s * f)), k = s2 / z.s;
        this._zSet(s2, qx - (qx - z.x) * k, qy - (qy - z.y) * k);
      }
      _zWire() {
        const z = this._z, flag = () => { this._zMoved = true; clearTimeout(this._zMt); this._zMt = setTimeout(() => { this._zMoved = false; }, 400); };
        this.addEventListener('wheel', (e) => { if (!this._zEn()) return; e.preventDefault(); e.stopPropagation(); this._zAt(Math.pow(1.0018, -e.deltaY * (e.deltaMode === 1 ? 16 : 1)), e.clientX, e.clientY); }, { passive: false });
        /* mouse / pen: drag the zoomed picture */
        this.addEventListener('pointerdown', (e) => {
          if (!this._zEn() || e.pointerType === 'touch' || e.button !== 0 || z.s <= 1.001) return;
          this._zD = { id: e.pointerId, x: e.clientX, y: e.clientY, ox: z.x, oy: z.y, m: false }; try { this.setPointerCapture(e.pointerId); } catch (er) { /* */ }
        });
        this.addEventListener('pointermove', (e) => {
          const d = this._zD; if (!d || e.pointerId !== d.id) return; const dx = e.clientX - d.x, dy = e.clientY - d.y;
          if (!d.m && Math.abs(dx) + Math.abs(dy) > 4) d.m = true;
          if (d.m) { const sc = this._zSc(); this._zSet(z.s, d.ox + dx / sc, d.oy + dy / sc); this.style.cursor = 'grabbing'; }
        });
        const pe = (e) => { const d = this._zD; if (!d || e.pointerId !== d.id) return; this._zD = null; if (d.m) flag(); this.style.cursor = z.s > 1.001 ? 'grab' : ''; };
        this.addEventListener('pointerup', pe); this.addEventListener('pointercancel', pe);
        this.addEventListener('click', (e) => { if (this._zMoved) { e.preventDefault(); e.stopPropagation(); this._zMoved = false; } }, true);
        /* touch: two fingers pinch (and move), one finger moves the zoomed picture; at the normal size one finger scrolls the page as usual */
        const mid = (t) => ({ d: Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY) || 1, cx: (t[0].clientX + t[1].clientX) / 2, cy: (t[0].clientY + t[1].clientY) / 2 });
        const pan1 = (t) => ({ m: 'pan', x: t.clientX, y: t.clientY, ox: z.x, oy: z.y });
        /* while the picture is moved / pinched, the whole page must not "pull to refresh" (dragging down at the top of the page) – overscroll is switched off on the page and restored after the touch */
        const ovLock = (on) => {
          const de = document.documentElement, bd = document.body; if (!de || !bd) return;
          if (on && !this._zOv) { this._zOv = [de.style.overscrollBehaviorY, bd.style.overscrollBehaviorY]; de.style.overscrollBehaviorY = 'none'; bd.style.overscrollBehaviorY = 'none'; }
          else if (!on && this._zOv) { de.style.overscrollBehaviorY = this._zOv[0]; bd.style.overscrollBehaviorY = this._zOv[1]; this._zOv = null; }
        };
        this._zOvOff = () => ovLock(false);
        this.addEventListener('touchstart', (e) => {
          if (!this._zEn()) return; const t = e.touches;
          if (t.length >= 2 || z.s > 1.001) ovLock(true);
          if (t.length >= 2) { this._zT = Object.assign({ m: 'pinch' }, mid(t)); return; }
          this._zT = pan1(t[0]);
        }, { passive: false });
        this.addEventListener('touchmove', (e) => {
          const T = this._zT; if (!this._zEn() || !T) return; const t = e.touches;
          if (t.length >= 2) {
            const p = mid(t); if (T.m !== 'pinch') { this._zT = Object.assign({ m: 'pinch' }, p); e.preventDefault(); return; }
            this._zAt(p.d / T.d, p.cx, p.cy); const sc = this._zSc(); this._zSet(z.s, z.x + (p.cx - T.cx) / sc, z.y + (p.cy - T.cy) / sc);
            T.d = p.d; T.cx = p.cx; T.cy = p.cy; e.preventDefault(); flag(); return;
          }
          if (T.m === 'pan' && z.s > 1.001) {
            const dx = t[0].clientX - T.x, dy = t[0].clientY - T.y, sc = this._zSc(); this._zSet(z.s, T.ox + dx / sc, T.oy + dy / sc);
            e.preventDefault(); if (Math.abs(dx) + Math.abs(dy) > 4) flag();
          }
        }, { passive: false });
        const te = (e) => { const t = e.touches; if (!t.length) { this._zT = null; ovLock(false); } else if (t.length === 1) this._zT = pan1(t[0]); };
        this.addEventListener('touchend', te); this.addEventListener('touchcancel', te);
      }
      /* live target: another camera is shown here (its entity / URL) in the live mode until it is restored */
      _liveShow(sc) { this._ovr = { entity: sc.entity, url: sc.url, live: true, toggle: false, refresh: undefined }; if (!sc.entity) delete this._ovr.entity; if (!sc.url) delete this._ovr.url; this._lvOn = true; this._lv = undefined; this.setConfig(this._cb || this._c); }
      _liveRestore() { if (!this._ovr) return; this._ovr = null; this._lvOn = false; this.setConfig(this._cb || this._c); }
      setConfig(c0) {
        this._cb = c0 || {}; let c = c0;
        if (this._ovr) { c = Object.assign({}, c0 || {}, this._ovr); if (this._ovr.entity === undefined) delete c.entity; delete c.refresh; delete c.noIdle; if (!this._ovr.url) delete c.url; }
        this._c = c || {}; this._src = null; this._live = null; this._on = null; this._next = null; this._fe = 0; this._fb = 0; /* the images are rebuilt below – drop the references to the old ones */
        if (!this._c.toggle) this._lv = undefined;
        this.shadowRoot.innerHTML = `<style>${CA_CSS}</style><img alt=""><img alt=""><div class="msg"></div>`;
        this._tgBtn();
        this._imgs = [...this.shadowRoot.querySelectorAll('img')]; this._cur = 0; this._msg = this.shadowRoot.querySelector('.msg');
        const fit = this._c.fit || 'cover'; this._imgs.forEach((i) => { this._bl(i); i.style.objectFit = fit; i.style.objectPosition = this._c.pos || 'center'; i.addEventListener('load', () => this._swap(i)); i.addEventListener('error', () => { if (i !== this._next) return; this._fe = (this._fe || 0) + 1; if (this._fallback()) return; this._note('The image could not be loaded'); }); });
        this._z.s = 1; this._z.x = 0; this._z.y = 0; this._zApply();
        this._timer(); if (this._hass) this.hass = this._hass;
      }
      /* blur: the picture is enlarged by a few blur radii so the faded edge of the blurred image stays outside the object */
      _bl(el) { const b = parseFloat(this._c && this._c.blur); if (!(b > 0)) return; el.style.inset = '-' + 2 * b + 'px'; el.style.width = 'calc(100% + ' + 4 * b + 'px)'; el.style.height = 'calc(100% + ' + 4 * b + 'px)'; el.style.filter = 'blur(' + b + 'px)'; }
      /* live stream: "Image fit" and "Crop position" are applied also to the video (or MJPEG image) inside the HA player; the player builds it later and may switch it (HLS ↔ WebRTC), so it is checked again for a while and on every update */
      /* the "Live / Snapshot" button: switches between the live stream and the refreshed snapshot (not stored – a reload returns to the configured mode) */
      _isLive() { const c = this._c || {}; return !!(this._lv !== undefined ? this._lv : c.live); }
      _tgBtn() {
        const c = this._c || {}; if (!c.toggle || !/^camera\./.test(c.entity || '')) return;
        const b = document.createElement('button'); b.className = 'tg'; b.type = 'button';
        const pos = c.togglePos || 'bottom-right'; b.style[pos.indexOf('top') === 0 ? 'top' : 'bottom'] = '0'; b.style[pos.indexOf('left') > 0 ? 'left' : 'right'] = '0';
        ['pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend'].forEach((ev) => b.addEventListener(ev, (e) => e.stopPropagation()));
        b.addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); this._lv = !this._isLive(); this._reLive(); });
        this.shadowRoot.append(b); this._tg = b; this._tgLabel();
      }
      _tgLabel() { const b = this._tg; if (!b) return; const lv = this._isLive(); b.className = 'tg' + (lv ? ' sn' : ''); b.textContent = lv ? '\u25A3 Switch to snapshot' : '\u25B6 Switch to Live'; b.title = lv ? 'Switch to the refreshed snapshot' : 'Switch to the live stream'; }
      _reLive() {
        if (!this._imgs) return;
        if (!this._isLive() && this._live) { clearInterval(this._lfI); try { this._live.remove(); } catch (e) { /* */ } this._live = null; clearInterval(this._ldI); { const l = this.shadowRoot.querySelector('.ld'); if (l) l.remove(); } this._imgs.forEach((i) => { i.style.display = ''; }); this._src = null; this._note(''); }
        this._tgLabel(); this._timer(); if (this._hass) this.hass = this._hass;
      }
      _liveFit() {
        const c = this._c || {}; if (!this._live || !(c.fit || c.pos)) return;
        const fit = c.fit || 'cover', pos = c.pos || 'center';
        const deep = (root, out) => { if (!root) return out; root.querySelectorAll('*').forEach((n) => { if (n.localName === 'video' || n.localName === 'img') out.push(n); else if (n.shadowRoot) { n.style.display = 'block'; n.style.width = '100%'; n.style.height = '100%'; deep(n.shadowRoot, out); } }); return out; };
        const apply = () => { const els = deep(this._live.shadowRoot, []); els.forEach((v) => { v.style.width = '100%'; v.style.height = '100%'; v.style.maxHeight = 'none'; v.style.objectFit = fit; v.style.objectPosition = pos; }); return els.length; };
        apply();
        clearInterval(this._lfI); let n = 0; this._lfI = setInterval(() => { apply(); if (++n >= 20) clearInterval(this._lfI); }, 500);
      }
      /* "Loading…" over the live stream until the picture is stable (the player needs a moment and shows a broken picture meanwhile); at the latest after 5 seconds it is removed */
      _ldEls() { const out = [], deep = (root) => { if (!root) return; root.querySelectorAll('*').forEach((n) => { if (n.localName === 'video' || n.localName === 'img') out.push(n); if (n.shadowRoot) deep(n.shadowRoot); }); }; deep(this._live && this._live.shadowRoot); return out; }
      _ldStop(show) {
        clearInterval(this._ldI); this._ldI = 0; if (!this._live) return;
        this._live.classList.remove('wt'); const l = this.shadowRoot.querySelector('.ld'); if (l) { l.classList.add('out'); setTimeout(() => { try { l.remove(); } catch (e) { /* */ } }, 350); }
      }
      _ldStart() {
        const c = this._c || {}; if (c.noLoad || !this._live) return;
        const old = this.shadowRoot.querySelector('.ld'); if (old) old.remove();
        const l = document.createElement('div'); l.className = 'ld'; const sp = document.createElement('i'), tx = document.createElement('span'); tx.textContent = String(c.loadText || '').trim() || 'Loading…'; l.append(sp, tx); this.shadowRoot.append(l);
        this._live.classList.add('wt');
        const t0 = Date.now(); let v0 = null, vt = 0, ok = 0;
        clearInterval(this._ldI);
        this._ldI = setInterval(() => {
          if (!this._live) return this._ldStop();
          if (Date.now() - t0 >= 5000) return this._ldStop();
          const els = this._ldEls(), vid = els.find((e) => e.localName === 'video'), im = els.find((e) => e.localName === 'img' && e.naturalWidth > 0 && e.complete);
          if (vid) { if (vid.readyState >= 3 && !vid.paused) { if (v0 === null) { v0 = vid.currentTime; vt = Date.now(); } else if (vid.currentTime - v0 >= 0.5 && Date.now() - vt >= 500) this._ldStop(); } }
          else if (im) { if (++ok >= 3) this._ldStop(); }
        }, 200);
      }
      getCardSize() { return 3; }
      connectedCallback() {
        this._timer(); this._vis();
        if (typeof ResizeObserver === 'function' && !this._zRo) this._zRo = new ResizeObserver(() => { if (this._z.s > 1 && !this.offsetWidth) this._zSet(1, 0, 0); }); /* a hidden tab / a closed window: back to the normal view */
        if (this._zRo) this._zRo.observe(this);
      }
      disconnectedCallback() { if (this._zOvOff) this._zOvOff(); this._zT = null; if (this._zRo) this._zRo.disconnect(); this._z.s = 1; this._z.x = 0; this._z.y = 0; clearInterval(this._iv); this._iv = 0; clearInterval(this._lfI); clearInterval(this._ldI); this._ldI = 0; if (this._io) { this._io.disconnect(); this._io = null; } }
      _vis() { if (this._io || !('IntersectionObserver' in window)) return; this._io = new IntersectionObserver((en) => { this._seen = en.some((x) => x.isIntersecting); if (this._seen) this._load(true); }); this._io.observe(this); }
      _timer() {
        clearInterval(this._iv); this._iv = 0; if (!this.isConnected || !this._c) return;
        const c = this._c, cam = /^camera\./.test(c.entity || ''), r = c.refresh !== undefined ? c.refresh : (cam ? 10 : (c.url ? 60 : 0));
        if (r > 0 && !(this._isLive() && cam)) this._iv = setInterval(() => { if (this._seen !== false && !document.hidden) this._load(true); }, Math.max(1, r) * 1000);
      }
      _note(t) { this._msg.textContent = t || ''; this._msg.style.display = t ? '' : 'none'; }
      /* the new image smoothly appears ABOVE the old one; the old one is hidden only afterwards – no flicker */
      _swap(img) {
        if (img !== this._next) return;
        const old = this._imgs.find((i) => i !== img);
        img.style.transition = 'none'; img.style.opacity = '0'; img.style.zIndex = '2'; old.style.zIndex = '1';
        void img.offsetWidth;
        img.style.transition = 'opacity .35s'; img.style.opacity = '1';
        clearTimeout(this._swt); this._swt = setTimeout(() => { if (this._on !== old) { old.style.transition = 'none'; old.style.opacity = '0'; } }, 400);
        this._on = img; this._fe = 0; this._note('');
      }
      set hass(hs) {
        this._hass = hs; const c = this._c || {}; if (!this._imgs) return;
        const st = c.entity && hs && hs.states ? hs.states[c.entity] : null;
        /* live camera stream through the HA element ha-camera-stream (only in Home Assistant) */
        if (this._isLive() && st && /^camera\./.test(c.entity) && customElements.get('ha-camera-stream')) {
          if (!this._live) { this._live = document.createElement('ha-camera-stream'); this._live.className = 'live'; this._live.muted = true; this._live.controls = false; this._live.allowExoPlayer = false; this._bl(this._live); this.shadowRoot.append(this._live); this._imgs.forEach((i) => { i.style.display = 'none'; }); this._ldStart(); }
          this._live.hass = hs; this._live.stateObj = st; this._liveFit(); if (this._zEn()) this._zApply(); this._note(st.state === 'unavailable' ? 'Camera is unavailable' : ''); return;
        }
        const key = this._url(st);
        if (key !== this._src) { this._src = key; this._load(false); }
      }
      /* the own image URL (e.g. go2rtc on the LAN) may be unreachable (from outside, over https, a stalled server): after repeated failures the picture of the camera entity in Home Assistant is used for a while, then the URL is tried again */
      _fbOn() { return !!this._fb && Date.now() - this._fb < 120000; }
      _fallback() {
        const c = this._c || {}, st = c.entity && this._hass && this._hass.states ? this._hass.states[c.entity] : null;
        if (!c.url || this._fbOn() || this._fe < 2 || !st || !st.attributes || !st.attributes.entity_picture) return false;
        this._fb = Date.now(); this._fe = 0; this._src = this._url(st); this._next = null; this._load(false); return true;
      }
      _url(st) {
        const c = this._c || {}, ep = !!(st && st.attributes && st.attributes.entity_picture);
        /* a dashboard opened over https cannot load an http:// address (e.g. go2rtc on the LAN) – the browser blocks it; the picture of the camera entity is used right away */
        const blocked = !!c.url && /^http:\/\//i.test(c.url) && typeof location !== 'undefined' && location.protocol === 'https:';
        if (c.url && !(ep && (blocked || this._fbOn()))) return c.url;
        if (!st) return c.entity ? '' : null;
        return (st.attributes && st.attributes.entity_picture) || '';
      }
      _load(bust) {
        const c = this._c || {}; let u = this._src;
        if (this._hass && u !== null) { const st = c.entity && this._hass.states ? this._hass.states[c.entity] : null, eu = this._url(st); if (eu !== u) { u = this._src = eu; } } /* the fallback expired / the token changed */
        if (u === null) return this._note('Pick an entity (camera.*, image.*) or enter a URL');
        if (!u) return this._note(c.entity ? 'The entity has no picture' : '');
        if (c.noIdle && this._hass && c.entity && /^camera\./.test(c.entity) && (this._hass.states[c.entity] || {}).state === 'idle') return;
        let url = u; if (url.startsWith('/') && this._hass && this._hass.hassUrl) url = this._hass.hassUrl(url);
        if (bust || /^camera\./.test(c.entity || '') || c.refresh) url += (url.includes('?') ? '&' : '?') + '_t=' + Date.now();
        /* the previous image is still loading – wait for it, but not forever: a stalled request (a sleeping stream, a lost connection) is abandoned after a while, otherwise the picture would never refresh again */
        if (this._next && this._next !== this._on && this._next.src && !this._next.complete) {
          if (Date.now() - (this._lt || 0) < Math.max(8000, (c.refresh || 0) * 3000)) return;
          this._fe = (this._fe || 0) + 2; if (this._fallback()) return; /* a stalled request counts as a failure */
        }
        const nx = this._imgs.find((i) => i !== this._on) || this._imgs[0];
        this._next = nx; this._lt = Date.now(); nx.src = url;
      }
    }
    customElements.define('mcd2-camera', BcdCamera);
  }

  /* ═════════════ built-in graph (custom:mcd2-graph) – entity history from Home Assistant, a plain area graph in SVG ═════════════ */
  if (!customElements.get('mcd2-graph')) {
    const GCSS = `:host{display:block;width:100%;height:100%;position:relative;pointer-events:none}
.w{position:absolute;inset:0;overflow:hidden;border-radius:inherit}
svg{position:absolute;inset:0;width:100%;height:100%;display:block;overflow:visible}
.hov{pointer-events:auto;cursor:crosshair}
.bub{position:absolute;transform:translate(-50%,calc(-100% - 10px));padding:4px 8px;border-radius:8px;font:600 12px/1.3 var(--paper-font-body1_-_font-family,Roboto,sans-serif);white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .15s;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.35);z-index:2}
.bub small{display:block;font-weight:400;opacity:.75;font-size:10px}
.bub.on{opacity:1}
.msg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:12px var(--paper-font-body1_-_font-family,Roboto,sans-serif);color:rgba(255,255,255,.5);text-align:center;padding:8px}`;
    const GH_CACHE = new Map(); /* entity|range → { t: load time, d: [[ms, value], …] } */
    /* monotone cubic curve (Fritsch–Carlson) – a smooth line without overshoots above / below the real values */
    const smoothPath = (P) => {
      const n = P.length; if (n < 3) return P.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join('');
      const dx = [], dy = [], m = [], t = [];
      for (let i = 0; i < n - 1; i++) { dx[i] = P[i + 1][0] - P[i][0]; dy[i] = P[i + 1][1] - P[i][1]; m[i] = dx[i] ? dy[i] / dx[i] : 0; }
      t[0] = m[0]; t[n - 1] = m[n - 2];
      for (let i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : (3 * (dx[i - 1] + dx[i])) / ((2 * dx[i] + dx[i - 1]) / m[i - 1] + (dx[i] + 2 * dx[i - 1]) / m[i]);
      let d = 'M' + P[0][0].toFixed(2) + ' ' + P[0][1].toFixed(2);
      for (let i = 0; i < n - 1; i++) {
        const h3 = dx[i] / 3;
        d += 'C' + (P[i][0] + h3).toFixed(2) + ' ' + (P[i][1] + t[i] * h3).toFixed(2) + ' ' + (P[i + 1][0] - h3).toFixed(2) + ' ' + (P[i + 1][1] - t[i + 1] * h3).toFixed(2) + ' ' + P[i + 1][0].toFixed(2) + ' ' + P[i + 1][1].toFixed(2);
      }
      return d;
    };
    class BcdGraph extends HTMLElement {
      constructor() { super(); this.attachShadow({ mode: 'open' }); this._d = null; this._tok = 0; }
      setConfig(c) { const AK = (x) => JSON.stringify([x.anim, x.animDur, x.animLoop, x.animNew, x.animTap]); const pa = this._c && AK(this._c); this._c = c || {}; if (pa !== AK(this._c)) { this._animDone = false; this._arun = false; cancelAnimationFrame(this._araf); clearTimeout(this._aloop); } this._key = null; this._build(); if (this._hass) this.hass = this._hass; }
      getCardSize() { return 3; }
      connectedCallback() { if (!this._ro2) { this._ro2 = new ResizeObserver(() => this._draw()); this._ro2.observe(this); } clearInterval(this._iv); this._iv = setInterval(() => this._load(true), 5 * 60 * 1000); }
      disconnectedCallback() { if (this._ro2) { this._ro2.disconnect(); this._ro2 = null; } clearInterval(this._iv); clearTimeout(this._aloop); cancelAnimationFrame(this._araf); this._arun = false; this._animDone = false; }
      _build() {
        const sr = this.shadowRoot;
        sr.innerHTML = `<style>${GCSS}</style><div class="w"><svg xmlns="http://www.w3.org/2000/svg"><path class="ar"/><path class="ln" fill="none"/><g class="dt"></g><circle class="hd" r="0"/></svg><div class="bub"></div><div class="msg"></div></div>`;
        this._svg = sr.querySelector('svg'); this._bub = sr.querySelector('.bub'); this._msg = sr.querySelector('.msg');
        const w = sr.querySelector('.w');
        w.classList.toggle('hov', !!this._c.hover);
        /* a click / tap on the graph starts the animation again */
        if (this._c.anim && this._c.animTap) {
          w.style.pointerEvents = 'auto'; w.style.cursor = 'pointer';
          w.addEventListener('click', (e) => { e.stopPropagation(); if (this._arun) return; this._animDone = false; clearTimeout(this._aloop); this._draw(); });
        }
        if (this._c.hover) {
          w.addEventListener('pointermove', (e) => this._hover(e));
          w.addEventListener('pointerdown', (e) => this._hover(e));
          w.addEventListener('pointerleave', () => { this._bub.classList.remove('on'); sr.querySelector('.hd').setAttribute('r', 0); });
        }
      }
      set hass(hs) {
        this._hass = hs; const c = this._c || {}; if (!this._svg) return;
        const key = [c.entity, c.hours || 24, c.attr || ''].join('|');
        if (key !== this._key) { this._key = key; this._d = null; this._load(false); }
        /* the current state adds the last point without reloading the history */
        const st = c.entity && hs && hs.states ? hs.states[c.entity] : null;
        if (st && this._d) {
          const v = parseFloat(c.attr ? (st.attributes || {})[c.attr] : st.state);
          const last = this._d[this._d.length - 1];
          if (!isNaN(v) && (!last || last[1] !== v)) { this._d.push([Date.now(), v]); if (c.anim && c.animNew && !this._arun) this._animDone = false; this._draw(); } /* new value: animation again, if enabled */
        }
      }
      async _load(force) {
        const c = this._c || {}, hs = this._hass; if (!hs || !c.entity) { this._note(c.entity ? '' : 'Pick an entity (e.g. sensor.temperature)'); return; }
        const hrs = c.hours > 0 ? c.hours : 24, key = c.entity + '|' + hrs + '|' + (c.attr || ''), now = Date.now(), ca = GH_CACHE.get(key);
        if (!force && ca && now - ca.t < 4 * 60 * 1000) { this._d = ca.d.slice(); this._draw(); return; }
        if (typeof hs.callWS !== 'function') { this._note('History is only available in Home Assistant'); return; }
        const tok = ++this._tok;
        try {
          const r = await hs.callWS({ type: 'history/history_during_period', start_time: new Date(now - hrs * 3600e3).toISOString(), end_time: new Date(now).toISOString(), entity_ids: [c.entity], minimal_response: !c.attr, no_attributes: !c.attr, significant_changes_only: false });
          if (tok !== this._tok) return;
          const arr = (r && r[c.entity]) || [];
          const d = [];
          arr.forEach((x) => {
            const v = parseFloat(c.attr ? ((x.a || x.attributes || {})[c.attr]) : (x.s !== undefined ? x.s : x.state));
            const t = x.lu !== undefined ? x.lu * 1000 : x.lc !== undefined ? x.lc * 1000 : Date.parse(x.last_updated || x.last_changed);
            if (!isNaN(v) && !isNaN(t)) d.push([t, v]);
          });
          GH_CACHE.set(key, { t: now, d }); this._d = d.slice(); this._draw();
        } catch (e) { if (tok === this._tok) this._note('History could not be loaded'); }
      }
      _note(t) { if (this._msg) { this._msg.textContent = t || ''; this._msg.style.display = t ? '' : 'none'; } }
      /* values split into the chosen number of range segments (average in a segment, an empty segment = the last known value) */
      _series() {
        const c = this._c || {}, d = this._d || []; if (!d.length) return [];
        const hrs = c.hours > 0 ? c.hours : 24, n = Math.max(2, Math.min(500, Math.round(c.points > 0 ? c.points : 48)));
        const t1 = Date.now(), t0 = t1 - hrs * 3600e3, step = (t1 - t0) / n, out = [];
        let i = 0, last = null;
        while (i < d.length && d[i][0] < t0) { last = d[i][1]; i++; }
        for (let b = 0; b < n; b++) {
          const be = t0 + (b + 1) * step; let sum = 0, cnt = 0;
          while (i < d.length && d[i][0] < be) { sum += d[i][1]; cnt++; last = d[i][1]; i++; }
          const v = cnt ? sum / cnt : last;
          if (v !== null && v !== undefined) out.push([t0 + (b + 0.5) * step, v]);
        }
        if (out.length === 1) out.unshift([t0, out[0][1]]);
        return out;
      }
      _draw() {
        const c = this._c || {}, svg = this._svg; if (!svg) return;
        const W = this.clientWidth, H = this.clientHeight; if (!W || !H) return;
        const S = this._series();
        const ar = svg.querySelector('.ar'), ln = svg.querySelector('.ln'), dt = svg.querySelector('.dt');
        if (S.length < 2) { ar.setAttribute('d', ''); ln.setAttribute('d', ''); dt.replaceChildren(); if (this._d) this._note(this._d.length ? '' : 'No data in the selected range'); this._pts = []; return; }
        this._note('');
        const vs = S.map((p) => p[1]); let lo = Math.min(...vs), hi = Math.max(...vs);
        if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
        const span = hi - lo; lo = c.min !== undefined ? c.min : lo - span * 0.15; hi = c.max !== undefined ? c.max : hi + span * 0.2;
        if (hi <= lo) hi = lo + 1;
        const lw = c.lw !== undefined ? Math.max(0, c.lw) : 2, ds = c.dots ? (c.dotSize > 0 ? c.dotSize : 6) : 0, pad = c.pad !== undefined ? c.pad : Math.max(lw, ds) / 2 + 1;
        const t0 = S[0][0], t1 = S[S.length - 1][0];
        const X = (t) => (t1 === t0 ? 0 : (t - t0) / (t1 - t0)) * W, Y = (v) => pad + (1 - (v - lo) / (hi - lo)) * (H - 2 * pad);
        const P = S.map((p) => [X(p[0]), Y(p[1])]);
        this._pts = S.map((p, i) => ({ x: P[i][0], y: P[i][1], v: p[1], t: p[0] }));
        { /* fill under the line: a color or a gradient (converted to an SVG gradient) */
          const defs = [], fv = svgPaint(c.fill || 'rgba(120, 120, 140, 0.6)', 'gf' + (this._uid || (this._uid = Math.random().toString(36).slice(2, 8))), W, H, defs);
          let dn = svg.querySelector('defs.gfd'); if (!dn) { dn = document.createElementNS('http://www.w3.org/2000/svg', 'defs'); dn.setAttribute('class', 'gfd'); svg.insertBefore(dn, svg.firstChild); }
          dn.innerHTML = defs.join(''); ar.setAttribute('fill', fv);
        }
        ln.setAttribute('stroke', c.line || 'rgba(255, 255, 255, 1)'); ln.setAttribute('stroke-width', lw);
        ln.setAttribute('stroke-linejoin', 'round'); ln.setAttribute('stroke-linecap', 'round'); ln.style.display = lw > 0 ? '' : 'none';
        const paint = (Q) => {
          const line = c.smooth === false ? Q.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(2) + ' ' + p[1].toFixed(2)).join('') : smoothPath(Q);
          ar.setAttribute('d', line + `L${W} ${H + 2}L0 ${H + 2}Z`);
          ln.setAttribute('d', line);
          dt.replaceChildren();
          if (ds) Q.forEach((p) => { const e = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); e.setAttribute('cx', p[0]); e.setAttribute('cy', p[1]); e.setAttribute('r', ds / 2); e.setAttribute('fill', c.dotColor || c.line || '#fff'); dt.append(e); });
        };
        /* drawing animation – only the first time after display (new values are then added without it) */
        const mode = c.anim, dur = Math.max(100, c.animDur || 1200);
        if (this._arun) { this._aP = P; this._aPaint = paint; return; } /* during the animation only the target is updated */
        if (mode && !this._animDone) {
          this._animDone = true;
          cancelAnimationFrame(this._araf);
          const t0a = performance.now(), ease = (k) => 1 - Math.pow(1 - k, 3);
          /* cyclic animation: after it ends, a pause (s) and again */
          const again = () => { clearTimeout(this._aloop); const lp = parseFloat(c.animLoop); if (lp > 0) this._aloop = setTimeout(() => { if (!this.isConnected) return; this._animDone = false; this._draw(); }, lp * 1000); };
          if (mode === 'draw') {
            paint(P);
            if (svg.animate) { const a = svg.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: dur, easing: 'ease-in-out' }); a.onfinish = again; } else again();
            return;
          }
          const amp = (H - 2 * pad) * 0.35, base = H + 2;
          this._aP = P; this._aPaint = paint; this._arun = true;
          const step = (now) => {
            const k = Math.min(1, (now - t0a) / dur), e = ease(k), T = this._aP, pt = this._aPaint;
            const Q = mode === 'rise'
              ? T.map((p) => [p[0], base + (p[1] - base) * e])
              : T.map((p) => [p[0], p[1] + amp * (1 - e) * Math.sin(k * Math.PI * 5 + (p[0] / Math.max(1, W)) * Math.PI * 4)]);
            pt(Q);
            if (k < 1) this._araf = requestAnimationFrame(step); else { this._arun = false; pt(T); again(); }
          };
          this._araf = requestAnimationFrame(step);
          paint(mode === 'rise' ? P.map((p) => [p[0], base]) : P);
          return;
        }
        paint(P);
        const hd = svg.querySelector('.hd'); hd.setAttribute('fill', c.dotColor || c.line || '#fff');
      }
      _hover(e) {
        const P = this._pts || []; if (!P.length) return;
        const r = this.getBoundingClientRect(), sx = this.clientWidth ? r.width / this.clientWidth : 1, x = (e.clientX - r.left) / (sx || 1);
        let best = P[0]; P.forEach((p) => { if (Math.abs(p.x - x) < Math.abs(best.x - x)) best = p; });
        const c = this._c || {}, st = this._hass && this._hass.states && this._hass.states[c.entity];
        const unit = c.unit !== undefined ? c.unit : (st && st.attributes && st.attributes.unit_of_measurement) || '';
        const dec = c.dec !== undefined ? c.dec : 1, val = (Math.round(best.v * Math.pow(10, dec)) / Math.pow(10, dec)).toFixed(dec).replace('.', ',');
        const tm = new Date(best.t), tt = tm.toLocaleString('sk-SK', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' });
        const b = this._bub; b.innerHTML = ''; b.append(val + (unit ? ' ' + unit : '')); const sm = document.createElement('small'); sm.textContent = tt; b.append(sm);
        b.style.background = c.bubbleBg || 'rgba(255, 255, 255, 0.95)'; b.style.color = c.bubbleColor || 'rgba(20, 20, 20, 1)';
        const bw = b.offsetWidth / 2, H = this.clientHeight; b.style.left = Math.max(bw, Math.min(this.clientWidth - bw, best.x)) + 'px'; b.style.top = Math.max(b.offsetHeight + 10, best.y) + 'px';
        b.classList.add('on');
        const hd = this.shadowRoot.querySelector('.hd'); hd.setAttribute('cx', best.x); hd.setAttribute('cy', best.y); hd.setAttribute('r', Math.max(4, ((c.dots ? c.dotSize || 6 : 6) / 2) + 1.5)); void H;
      }
    }
    customElements.define('mcd2-graph', BcdGraph);
  }

  /* ═════════════ built-in vacuum map (custom:mcd2-vacuum) – the robot, its path, walls, floor and rooms from the Valetudo map data
     embedded in a camera picture (e.g. camera.*_map_data of the Dreame / Xiaomi / Roborock integrations), drawn over any picture ═════════════
     Map units: layers are in grid pixels (× pixelSize = map units), the path, robot and charger are in map units.
     Alignment al = { wx, wy, ox, oy, s, r, f }: the map point (wx, wy) lies at (ox × width, oy × height) of the object,
     s = object widths per 1000 map units, r = rotation in degrees, f = mirrored horizontally. */
  const VAC = window.__mcdVac = window.__mcdVac || { cache: new Map() }; /* map entity → { d: prepared map, k: key of the loaded picture, err } */
  {
    const inflate = async (u8) => new Response(new Blob([u8]).stream().pipeThrough(new DecompressionStream('deflate'))).text();
    /* the map JSON from the text chunk of a PNG (zTXt / tEXt / iTXt with a key containing "valetudo"), or a plain JSON answer */
    VAC.parse = async (buf) => {
      const b = new Uint8Array(buf), dv = new DataView(b.buffer, b.byteOffset, b.byteLength), td = new TextDecoder();
      if (b[0] === 0x7b) return JSON.parse(td.decode(b));
      if (b.length < 8 || b[0] !== 0x89 || b[1] !== 0x50) throw new Error('The picture is not a PNG with map data');
      let p = 8;
      while (p + 8 <= b.length) {
        const n = dv.getUint32(p), t = String.fromCharCode(b[p + 4], b[p + 5], b[p + 6], b[p + 7]), d = b.subarray(p + 8, p + 8 + n);
        if (t === 'zTXt' || t === 'tEXt' || t === 'iTXt') {
          let i = 0; while (i < d.length && d[i]) i++;
          const key = String.fromCharCode(...d.subarray(0, Math.min(i, 79)));
          if (/valetudo/i.test(key)) {
            if (t === 'tEXt') return JSON.parse(td.decode(d.subarray(i + 1)));
            if (t === 'zTXt') return JSON.parse(await inflate(d.subarray(i + 2)));
            const cf = d[i + 1]; let k = i + 3; while (k < d.length && d[k]) k++; k++; while (k < d.length && d[k]) k++; k++;
            return JSON.parse(cf ? await inflate(d.subarray(k)) : td.decode(d.subarray(k)));
          }
        }
        if (t === 'IEND') break;
        p += 12 + n;
      }
      throw new Error('No map data in the picture (is it the "map data" camera?)');
    };
    /* the map JSON → runs of pixels per layer, paths, robot, charger, bounding box */
    VAC.prep = (j) => {
      const ps = +j.pixelSize || 5, bb = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
      const runs = (l) => {
        let r = [];
        if (Array.isArray(l.compressedPixels) && l.compressedPixels.length) r = l.compressedPixels;
        else if (Array.isArray(l.pixels)) for (let i = 0; i + 1 < l.pixels.length; i += 2) r.push(l.pixels[i], l.pixels[i + 1], 1);
        for (let i = 0; i + 2 < r.length; i += 3) { if (r[i] < bb.x0) bb.x0 = r[i]; if (r[i] + r[i + 2] > bb.x1) bb.x1 = r[i] + r[i + 2]; if (r[i + 1] < bb.y0) bb.y0 = r[i + 1]; if (r[i + 1] + 1 > bb.y1) bb.y1 = r[i + 1] + 1; }
        return r;
      };
      const out = { ps, floor: [], walls: [], rooms: [], paths: [], robot: null, charger: null, rot: +((j.metaData || {}).rotation) || 0 };
      (j.layers || []).forEach((l) => {
        const md = l.metaData || {};
        if (l.type === 'floor') out.floor.push(runs(l));
        else if (l.type === 'wall') out.walls.push(runs(l));
        else if (l.type === 'segment') out.rooms.push({ id: md.segmentId, name: md.name || '', active: !!md.active, r: runs(l) });
      });
      (j.entities || []).forEach((e) => {
        const p = e.points || [], md = e.metaData || {};
        if (e.type === 'path' && p.length >= 4) out.paths.push(p);
        else if (e.type === 'robot_position' && p.length >= 2) out.robot = { x: p[0], y: p[1], a: +md.angle || 0 };
        else if (e.type === 'charger_location' && p.length >= 2) out.charger = { x: p[0], y: p[1], a: +md.angle || 0 };
      });
      if (!isFinite(bb.x0)) { /* no layers: the box of the path / robot / charger */
        const pts = []; out.paths.forEach((p) => { for (let i = 0; i + 1 < p.length; i += 2) pts.push(p[i] / ps, p[i + 1] / ps); });
        [out.robot, out.charger].forEach((q) => { if (q) pts.push(q.x / ps, q.y / ps); });
        for (let i = 0; i + 1 < pts.length; i += 2) { bb.x0 = Math.min(bb.x0, pts[i]); bb.x1 = Math.max(bb.x1, pts[i] + 1); bb.y0 = Math.min(bb.y0, pts[i + 1]); bb.y1 = Math.max(bb.y1, pts[i + 1] + 1); }
      }
      out.bb = isFinite(bb.x0) ? bb : { x0: 0, y0: 0, x1: 100, y1: 100 };
      /* points to snap to (map units, pixel centers): wall corners (a wall pixel with a neighbor on one side horizontally and on one side vertically) and all wall pixels */
      const S = new Set(), K = (x, y) => x * 100000 + y; out.wc = []; out.wp = [];
      out.walls.forEach((r) => { for (let i = 0; i + 2 < r.length; i += 3) for (let k = 0; k < r[i + 2]; k++) S.add(K(r[i] + k, r[i + 1])); });
      S.forEach((v) => {
        const x = Math.floor(v / 100000), y = v - x * 100000, L = S.has(K(x - 1, y)), R = S.has(K(x + 1, y)), U = S.has(K(x, y - 1)), D = S.has(K(x, y + 1)), p = [(x + 0.5) * ps, (y + 0.5) * ps];
        out.wp.push(p); if ((L || R) && (U || D) && !(L && R) && !(U && D)) out.wc.push(p);
      });
      /* per room (alignment by rooms): its box, centre, outline pixels (drawn as its walls), outline corners (snap targets for the points) and a few sample pixels (clicking a room) */
      const finish = (rm, ps) => {
        const RS = new Set(), pxs = []; let rx0 = Infinity, ry0 = Infinity, rx1 = -Infinity, ry1 = -Infinity, sx = 0, sy = 0;
        for (let i = 0; i + 2 < rm.r.length; i += 3) for (let k = 0; k < rm.r[i + 2]; k++) {
          const x = rm.r[i] + k, y = rm.r[i + 1]; RS.add(K(x, y)); pxs.push(x, y); sx += x; sy += y;
          if (x < rx0) rx0 = x; if (x + 1 > rx1) rx1 = x + 1; if (y < ry0) ry0 = y; if (y + 1 > ry1) ry1 = y + 1;
        }
        const n = pxs.length / 2; rm.n = n;
        rm.bb = n ? { x0: rx0, y0: ry0, x1: rx1, y1: ry1 } : { x0: 0, y0: 0, x1: 1, y1: 1 };
        rm.cx = n ? (sx / n + 0.5) * ps : 0; rm.cy = n ? (sy / n + 0.5) * ps : 0;
        const OL = new Set(); rm.ol = []; rm.wc = []; rm.wp = [];
        for (let i = 0; i < pxs.length; i += 2) { const x = pxs[i], y = pxs[i + 1]; if (!(RS.has(K(x - 1, y)) && RS.has(K(x + 1, y)) && RS.has(K(x, y - 1)) && RS.has(K(x, y + 1)))) { OL.add(K(x, y)); rm.ol.push(x, y); } }
        OL.forEach((v) => {
          const x = Math.floor(v / 100000), y = v - x * 100000, L = OL.has(K(x - 1, y)), R = OL.has(K(x + 1, y)), U = OL.has(K(x, y - 1)), D = OL.has(K(x, y + 1)), p = [(x + 0.5) * ps, (y + 0.5) * ps];
          rm.wp.push(p); if ((L || R) && (U || D) && !(L && R) && !(U && D)) rm.wc.push(p);
        });
        const st = Math.max(1, Math.floor(n / 1500)); rm.sm = []; for (let i = 0; i < pxs.length; i += 2 * st) rm.sm.push((pxs[i] + 0.5) * ps, (pxs[i + 1] + 0.5) * ps);
      };
      VAC.finishRoom = finish; /* also used for rooms remembered from an earlier map (see _roomList) */
      out.rooms.forEach((rm) => finish(rm, ps));
      return out;
    };
    /* the mapping of one room in the "By rooms" alignment: the whole-map mapping gf, then the correction of the room al.rooms[id] = { m: [6] (an affine matrix in object fractions: X' / W = a·X / W + c·Y / H + e, Y' / H = b·X / W + d·Y / H + f), pts: control points } */
    VAC.rmap = (al, rm, gf, W, H) => {
      const rc = al && al.rooms && al.rooms[rm.id]; if (!rc) return gf;
      let A = null;
      if (Array.isArray(rc.m) && rc.m.length === 6 && rc.m.every((n) => isFinite(+n))) { const m = rc.m.map(Number); A = [m[0], m[1] * H / W, m[2] * W / H, m[3], m[4] * W, m[5] * H]; }
      const g1 = A ? (x, y) => { const p = gf(x, y); return VAC.ap(A, p[0], p[1]); } : gf;
      const pts = (Array.isArray(rc.pts) ? rc.pts : []).filter((p) => p && Array.isArray(p.s) && Array.isArray(p.d) && [p.s[0], p.s[1], p.d[0], p.d[1]].every((n) => isFinite(+n)));
      const wf = pts.length ? VAC.tps(pts.map((p) => g1(+p.s[0], +p.s[1])), pts.map((p) => [+p.d[0] * W, +p.d[1] * H])) : null;
      return wf ? (x, y) => { const b = g1(x, y); return wf(b[0], b[1]); } : g1;
    };
    /* thin-plate spline through control points: S (from, px) → D (to, px); 1 point = shift, 2 points = shift + turn + size, 3 and more = a smooth bend that hits every point exactly */
    VAC.tps = (S, D) => {
      const n = S.length; if (!n) return null;
      if (n === 1) { const dx = D[0][0] - S[0][0], dy = D[0][1] - S[0][1]; return (x, y) => [x + dx, y + dy]; }
      const sim2 = () => { /* a similarity by the first two points (complex numbers: z' = a·z + b) */
        const sx = S[1][0] - S[0][0], sy = S[1][1] - S[0][1], dx = D[1][0] - D[0][0], dy = D[1][1] - D[0][1], q = sx * sx + sy * sy || 1e-9;
        const ar = (dx * sx + dy * sy) / q, ai = (dy * sx - dx * sy) / q;
        return (x, y) => { const u = x - S[0][0], v = y - S[0][1]; return [D[0][0] + ar * u - ai * v, D[0][1] + ai * u + ar * v]; };
      };
      if (n === 2) return sim2();
      const sc = Math.max(...S.flat().map(Math.abs), 1), P = S.map((p) => [p[0] / sc, p[1] / sc]), Uf = (r2) => (r2 > 1e-12 ? r2 * Math.log(r2) : 0);
      const m = n + 3, A = [], bx = [], by = [];
      for (let i = 0; i < n; i++) { const row = []; for (let j = 0; j < n; j++) row.push(Uf((P[i][0] - P[j][0]) ** 2 + (P[i][1] - P[j][1]) ** 2)); row.push(1, P[i][0], P[i][1]); A.push(row); bx.push(D[i][0]); by.push(D[i][1]); }
      for (let k = 0; k < 3; k++) { const row = []; for (let j = 0; j < n; j++) row.push(k === 0 ? 1 : P[j][k - 1]); row.push(0, 0, 0); A.push(row); bx.push(0); by.push(0); }
      for (let c = 0; c < m; c++) { /* Gaussian elimination with pivoting, both right sides at once */
        let p = c; for (let r = c + 1; r < m; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
        if (Math.abs(A[p][c]) < 1e-10) return sim2(); /* points on one line – only shift, turn and size */
        [A[c], A[p]] = [A[p], A[c]]; [bx[c], bx[p]] = [bx[p], bx[c]]; [by[c], by[p]] = [by[p], by[c]];
        for (let r = 0; r < m; r++) { if (r === c) continue; const f = A[r][c] / A[c][c]; if (!f) continue; for (let k = c; k < m; k++) A[r][k] -= f * A[c][k]; bx[r] -= f * bx[c]; by[r] -= f * by[c]; }
      }
      const wx = bx.map((v, i) => v / A[i][i]), wy = by.map((v, i) => v / A[i][i]);
      return (x, y) => {
        const X = x / sc, Y = y / sc; let u = wx[n] + wx[n + 1] * X + wx[n + 2] * Y, v = wy[n] + wy[n + 1] * X + wy[n + 2] * Y;
        for (let i = 0; i < n; i++) { const k = Uf((X - P[i][0]) ** 2 + (Y - P[i][1]) ** 2); u += wx[i] * k; v += wy[i] * k; }
        return [u, v];
      };
    };
    /* The alignment is stored as al = { m: [a, b, c, d, e, f], q?: [[x, y] × 4] }:
       m = an affine matrix map units → object fractions (X / width = a·x + c·y + e, Y / height = b·x + d·y + f) – moving, size, width / height stretch, rotation, mirroring;
       q = the four corners of the map box (top left, top right, bottom right, bottom left after m) moved by hand, as object fractions – perspective.
       An older alignment { wx, wy, ox, oy, s, r, f } is still read. Without an alignment the whole map is fitted into the object. */
    const sim = (wx, wy, ox, oy, k, r, f) => { const ra = r * Math.PI / 180, cs = Math.cos(ra), sn = Math.sin(ra), fs = f ? -1 : 1, a = k * fs * cs, b = k * fs * sn, c = -k * sn, d = k * cs; return [a, b, c, d, ox - a * wx - c * wy, oy - b * wx - d * wy]; };
    /* the matrix in px for the size W × H (null without map data and without a stored alignment) */
    VAC.mat = (al, d, W, H) => {
      if (al && Array.isArray(al.m) && al.m.length === 6 && al.m.every((n) => isFinite(+n))) { const m = al.m.map(Number); return [m[0] * W, m[1] * H, m[2] * W, m[3] * H, m[4] * W, m[5] * H]; }
      if (al && +al.s > 0 && isFinite(+al.wx) && isFinite(+al.wy)) return sim(+al.wx, +al.wy, (isFinite(+al.ox) ? +al.ox : 0.5) * W, (isFinite(+al.oy) ? +al.oy : 0.5) * H, +al.s * W / 1000, +al.r || 0, !!al.f);
      if (!d || !W || !H) return null;
      const b = d.bb, ps = d.ps, bw = (b.x1 - b.x0) * ps, bh = (b.y1 - b.y0) * ps, r = d.rot || 0, ra = r * Math.PI / 180;
      const rw = Math.abs(bw * Math.cos(ra)) + Math.abs(bh * Math.sin(ra)), rh = Math.abs(bw * Math.sin(ra)) + Math.abs(bh * Math.cos(ra));
      return sim((b.x0 + b.x1) / 2 * ps, (b.y0 + b.y1) / 2 * ps, W / 2, H / 2, 0.94 * Math.min(W / (rw || 1), H / (rh || 1)), r, false);
    };
    VAC.ap = (M, x, y) => [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]];
    VAC.mul = (T, M) => [T[0] * M[0] + T[2] * M[1], T[1] * M[0] + T[3] * M[1], T[0] * M[2] + T[2] * M[3], T[1] * M[2] + T[3] * M[3], T[0] * M[4] + T[2] * M[5] + T[4], T[1] * M[4] + T[3] * M[5] + T[5]];
    VAC.invM = (M) => { const det = M[0] * M[3] - M[1] * M[2] || 1e-9; return [M[3] / det, -M[1] / det, -M[2] / det, M[0] / det, (M[2] * M[5] - M[3] * M[4]) / det, (M[1] * M[4] - M[0] * M[5]) / det]; };
    /* the corners of the map box after the matrix (px): top left, top right, bottom right, bottom left */
    VAC.quad = (M, d) => { const b = d.bb, ps = d.ps; return [[b.x0, b.y0], [b.x1, b.y0], [b.x1, b.y1], [b.x0, b.y1]].map((p) => VAC.ap(M, p[0] * ps, p[1] * ps)); };
    /* the perspective (homography) that moves the 4 points src to the 4 points dst: [h0 … h7] (h8 = 1) */
    VAC.hom = (src, dst) => {
      const A = [], B = [];
      for (let i = 0; i < 4; i++) { const [x, y] = src[i], [u, v] = dst[i]; A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); B.push(u); A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); B.push(v); }
      for (let c = 0; c < 8; c++) { /* Gaussian elimination with pivoting */
        let p = c; for (let r = c + 1; r < 8; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
        if (Math.abs(A[p][c]) < 1e-12) return null;
        [A[c], A[p]] = [A[p], A[c]]; [B[c], B[p]] = [B[p], B[c]];
        for (let r = 0; r < 8; r++) { if (r === c) continue; const f = A[r][c] / A[c][c]; if (!f) continue; for (let k = c; k < 8; k++) A[r][k] -= f * A[c][k]; B[r] -= f * B[c]; }
      }
      return B.map((v, i) => v / A[i][i]);
    };
    VAC.hp = (h, x, y) => { const w = h[6] * x + h[7] * y + 1; return [(h[0] * x + h[1] * y + h[2]) / w, (h[3] * x + h[4] * y + h[5]) / w]; };
    /* the perspective of an alignment for the size W × H (null = none) */
    VAC.persp = (al, M, d, W, H) => {
      const q = al && al.q; if (!Array.isArray(q) || q.length !== 4 || !M || !d) return null;
      const dst = q.map((p) => [+p[0] * W, +p[1] * H]); if (dst.some((p) => !isFinite(p[0]) || !isFinite(p[1]))) return null;
      return VAC.hom(VAC.quad(M, d), dst);
    };
    /* the whole mapping map units → px: the matrix, the perspective and the control points al.pts = [{ s: [x, y] map units, d: [x, y] object fractions }] */
    VAC.mapper = (al, d, W, H) => {
      const M = VAC.mat(al, d, W, H); if (!M) return null;
      const P3 = VAC.persp(al, M, d, W, H);
      const base = (x, y) => { const p = VAC.ap(M, x, y); return P3 ? VAC.hp(P3, p[0], p[1]) : p; };
      const pts = (al && Array.isArray(al.pts) ? al.pts : []).filter((p) => p && Array.isArray(p.s) && Array.isArray(p.d) && [p.s[0], p.s[1], p.d[0], p.d[1]].every((n) => isFinite(+n)));
      const wf = pts.length ? VAC.tps(pts.map((p) => base(+p.s[0], +p.s[1])), pts.map((p) => [+p.d[0] * W, +p.d[1] * H])) : null;
      return { M, P3, warp: !!wf, base, f: wf ? (x, y) => { const b = base(x, y); return wf(b[0], b[1]); } : base };
    };
  }
  if (!customElements.get('mcd2-vacuum')) {
    const VCSS = `:host{display:block;width:100%;height:100%;position:relative;pointer-events:none}
.w{position:absolute;inset:0;overflow:hidden;border-radius:inherit}
.bg{position:absolute;inset:0;width:100%;height:100%;display:block}
.bdp{position:absolute;inset:0;pointer-events:none;display:none}
.wc{position:absolute;left:0;top:0;width:100%;height:100%;display:none}
svg{position:absolute;inset:0;width:100%;height:100%;display:block;overflow:visible}
.mk{position:absolute;left:0;top:0;display:none;align-items:center;justify-content:center;transform-origin:50% 50%}
.mk ha-icon{--mdc-icon-size:100%;width:100%;height:100%;display:flex;align-items:center;justify-content:center}
.mk .dot{width:70%;height:70%;border-radius:50%;background:currentColor;box-shadow:0 0 0 2px rgba(0,0,0,.35)}
.msg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:12px var(--paper-font-body1_-_font-family,Roboto,sans-serif);color:rgba(255,255,255,.6);text-align:center;padding:8px}`;
    const DEF = { wallColor: 'rgba(255, 255, 255, 0.85)', floorColor: 'rgba(255, 255, 255, 0.10)', roomColor: 'rgba(66, 165, 245, 0.25)', activeColor: 'rgba(66, 165, 245, 0.45)', pathColor: 'rgba(255, 255, 255, 0.9)', robotColor: 'rgba(255, 255, 255, 1)', chargerColor: 'rgba(76, 175, 80, 1)' };
    class BcdVacuum extends HTMLElement {
      constructor() { super(); this.attachShadow({ mode: 'open' }); }
      setConfig(c) {
        this._c = c || {};
        /* the picture and the icons are rebuilt only when they changed - a color change (dragging in the color palette fires dozens of setConfig calls) only redraws */
        const bk = JSON.stringify([this._c.image, this._c.fit, this._c.pos, this._c.robotIcon, this._c.chargerIcon]), sr = this.shadowRoot;
        if (bk !== this._bk || !sr.querySelector('.w')) { this._bk = bk; this._lk = null; this._pk = null; this._build(); }
        else { this._applyImg(); const rb = sr.querySelector('.rb'), ch = sr.querySelector('.ch'); if (rb) rb.style.color = this._c.robotColor || DEF.robotColor; if (ch) ch.style.color = this._c.chargerColor || DEF.chargerColor; }
        if (this._hass) this.hass = this._hass; this._draw();
      }
      getCardSize() { return 4; }
      connectedCallback() { if (!this._ro) { this._ro = new ResizeObserver(() => this._draw()); this._ro.observe(this); } this._draw(); }
      disconnectedCallback() { if (this._ro) { this._ro.disconnect(); this._ro = null; } }
      _build() {
        const sr = this.shadowRoot, c = this._c;
        sr.innerHTML = `<style>${VCSS}</style><div class="w"><div class="bdp"></div><img class="bg" alt=""><canvas class="wc"></canvas><svg xmlns="http://www.w3.org/2000/svg"><g class="wd"><image class="lay" preserveAspectRatio="none"/><g class="pt" fill="none" stroke-linejoin="round" stroke-linecap="round"></g></g></svg><div class="mk ch"></div><div class="mk rb"></div><div class="msg"></div></div>`;
        const img = sr.querySelector('.bg');
        if (c.image) { img.src = c.image; img.style.objectFit = c.fit || 'contain'; img.style.objectPosition = c.pos || 'center'; } else img.style.display = 'none';
        this._applyImg();
        const ic = (cls, icon, color) => { const m = sr.querySelector(cls); m.style.color = color; m.append(icon === 'dot' ? Object.assign(document.createElement('div'), { className: 'dot' }) : Object.assign(document.createElement('ha-icon'), { icon })); };
        ic('.rb', c.robotIcon || 'mdi:robot-vacuum', c.robotColor || DEF.robotColor);
        ic('.ch', c.chargerIcon || 'mdi:lightning-bolt-circle', c.chargerColor || DEF.chargerColor);
      }
      /* opacity of the background picture: imageOp in % (100 = fully visible) */
      /* the background picture: opacity, its own filter (blur, brightness .) and a filter of what lies BEHIND it - a layer under the picture with backdrop-filter, masked by the picture (its alpha channel), so it works only where the picture is */
      _applyImg() {
        const sr = this.shadowRoot, c = this._c || {}, img = sr.querySelector('.bg'), bd = sr.querySelector('.bdp'); if (!img || !bd) return;
        const cl = (s) => String(s || '').replace(/["'<>;{}\\]/g, '').trim(), op = this._imgOp();
        img.style.opacity = op; img.style.filter = cl(c.imgFilter);
        const b = cl(c.imgBackdrop);
        if (c.image && b) {
          const u = 'url("' + String(c.image).replace(/"/g, '%22') + '")', m = u + ' ' + (c.pos || 'center') + ' / ' + (c.fit === 'cover' ? 'cover' : c.fit === 'fill' ? '100% 100%' : 'contain') + ' no-repeat';
          /* Strength (imgBackdropS, % – default 100): how strongly the alpha of the picture drives the effect. Below 100 the layer is made fainter; above 100 the layer is repeated (1 - (1 - a)^n), the last one partly – a glassy picture gets a stronger effect. The blur behind does not follow the opacity of the picture: with the picture at 0 % only the blur remains */
          const sv = parseFloat(c.imgBackdropS), str = isNaN(sv) ? 100 : Math.max(0, Math.min(1000, sv));
          if (str <= 0) { bd.style.display = 'none'; bd.replaceChildren(); return; }
          /* more than 100 %: the SAME picture is stacked n times in the mask of ONE layer (mask layers are added: alpha = 1 - (1 - a)^n), so a glassy picture drives the effect more strongly without blurring twice; below 100 % the layer is fainter */
          const nn = str <= 100 ? 1 : Math.min(24, Math.ceil(Math.pow(str / 100, 1.5))), mm = Array(nn).fill(m).join(',');
          bd.style.cssText = 'display:block'; const d = document.createElement('div');
          d.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;backdrop-filter:' + b + ';-webkit-backdrop-filter:' + b + ';-webkit-mask:' + mm + ';mask:' + mm + ';opacity:' + (str < 100 ? Math.round(str) / 100 : 1);
          bd.replaceChildren(d);
        } else { bd.style.display = 'none'; bd.replaceChildren(); }
      }
      _imgOp() { const v = parseFloat(this._c && this._c.imageOp); return isNaN(v) ? '' : String(Math.max(0, Math.min(100, v)) / 100); }
      /* the map entity: camera.*; a vacuum.* entity means its camera.<name>_map_data */
      _ent() { const e = String((this._c && this._c.entity) || '').trim(); return /^vacuum\./.test(e) ? 'camera.' + e.slice(7) + '_map_data' : e; }
      _note(t) { const m = this.shadowRoot.querySelector('.msg'); if (m && m.textContent !== t) m.textContent = t || ''; }
      set hass(hs) {
        this._hass = hs; const e = this._ent();
        if (this._de !== e) { this._de = e; this._dat = null; this._err = ''; } /* another entity: the old map is not shown */
        if (!e) { this._dat = null; this._note('Choose the map data entity (camera.*_map_data)'); this._draw(); return; }
        const st = hs && hs.states && hs.states[e];
        if (!st) { this._note('The entity ' + e + ' was not found (is it enabled?)'); return; }
        const C = VAC.cache.get(e);
        if (C && C.d && this._dat !== C.d) { this._dat = C.d; this._draw(); }
        else if (C && !C.d && C.err && this._err !== C.err) { this._err = C.err; this._draw(); }
        const pic = st.attributes && st.attributes.entity_picture; if (!pic) return;
        const k = st.state + '|' + pic; /* the state of the map camera is the time of the last change */
        if (!C || C.k !== k) this._load(e, pic, k);
      }
      async _load(e, pic, k) {
        let C = VAC.cache.get(e); if (!C) { C = { subs: new Set() }; VAC.cache.set(e, C); }
        C.subs.add(this); C.want = [pic, k];
        if (C.busy) return;
        const wait = 1500 - (Date.now() - (C.at || 0)); /* at most one download every 1.5 s, the newest picture wins */
        if (wait > 0) { clearTimeout(C.tm); C.tm = setTimeout(() => { const w = C.want; if (w && w[1] !== C.k) this._load(e, w[0], w[1]); }, wait); return; }
        C.busy = true; C.at = Date.now(); const [u, kk] = C.want;
        try {
          const r = await fetch(u, { cache: 'no-store', credentials: 'same-origin' }); if (!r.ok) throw new Error('HTTP ' + r.status);
          C.d = VAC.prep(await VAC.parse(await r.arrayBuffer())); C.err = '';
        } catch (er) { C.err = String((er && er.message) || er); }
        C.k = kk; C.busy = false;
        C.subs.forEach((el) => { if (!el.isConnected) { C.subs.delete(el); return; } if (el._ent() === e) { el._dat = C.d || el._dat; el._err = C.err; el._draw(); } });
        if (C.want && C.want[1] !== C.k) this._load(e, C.want[0], C.want[1]);
      }
      /* a new alignment without rebuilding the element (the Align dialog calls it on every mouse move) */
      /* the rooms for the alignment by rooms: the rooms of the current map data plus the rooms REMEMBERED from an earlier map (the map data of the Dreame contain only the rooms that are being cleaned,
         but the correction of every room must keep working – the charger and the robot near an absent room): al.rg (saved with the alignment) and the memory of this browser (localStorage) */
      _roomList(d) {
        const c = this._c, al = c.al, rg = al && al.rg, k = this._rlc;
        if (k && k.d === d && k.rg === rg) return k.list;
        const have = new Set(d.rooms.map((r) => String(r.id))), list = d.rooms.slice();
        let mem = null; try { const e = this._ent(); if (e) mem = JSON.parse(localStorage.getItem('mcd-vacrooms:' + e) || 'null'); } catch (er) { /* */ }
        [rg, mem && mem.rooms].forEach((src) => { if (!isObj(src)) return; Object.keys(src).forEach((id) => {
          if (have.has(id)) return; const g = src[id]; if (!g || !Array.isArray(g.r) || !g.r.length) return;
          have.add(id); const rm = { id: isNaN(+id) ? id : +id, name: g.nm || '', active: false, r: g.r, ghost: true }; VAC.finishRoom(rm, d.ps); list.push(rm);
        }); });
        this._rlc = { d, rg, list }; return list;
      }
      /* the rooms of the map are remembered in this browser (so a map that has only the rooms being cleaned does not lose the others) */
      _remember(d) {
        if (!d.rooms.length) return; const e = this._ent(); if (!e) return;
        const sig = d.rooms.map((r) => r.id + ':' + r.n).join(',');
        if (VAC.memSig && VAC.memSig[e] === sig) return; (VAC.memSig = VAC.memSig || {})[e] = sig;
        try { const key = 'mcd-vacrooms:' + e; const old = JSON.parse(localStorage.getItem(key) || 'null') || { rooms: {} }; d.rooms.forEach((r) => { old.rooms[r.id] = { r: r.r, nm: r.name }; }); localStorage.setItem(key, JSON.stringify(old)); } catch (er) { /* a full storage is not fatal */ }
      }
      /* the path of the cleaning: the map data of the Dreame sometimes come without it (it disappears for a moment) and after the cleaning it is gone - the last path is remembered (memory + this browser) and shown until a new one comes */
      _paths(d) {
        const e = this._ent(), m = VAC.pmem = VAC.pmem || {};
        if (d.paths.length) {
          const n = d.paths.reduce((s, q) => s + q.length, 0), o = m[e];
          if (!o || o.n !== n) { const w = !o || Math.abs(n - o.n) >= 20 || Date.now() - (o.t || 0) > 10000; m[e] = { p: d.paths, n, t: w ? Date.now() : o.t }; if (w) { try { localStorage.setItem('mcd-vacpath:' + e, JSON.stringify(d.paths)); } catch (er) { /* */ } } }
          return d.paths;
        }
        let o = m[e];
        if (!o) { try { const s = JSON.parse(localStorage.getItem('mcd-vacpath:' + e) || 'null'); if (Array.isArray(s) && s.length) o = m[e] = { p: s, n: 0, t: 0 }; } catch (er) { /* */ } }
        return o ? o.p : d.paths;
      }
      _setAl(al, hl) { this._c = Object.assign({}, this._c, { al: al || undefined }, hl === undefined ? {} : { _hl: hl }); this._draw(); }
      /* the mapping of every room (this._rf) and a point mapper: a point is mapped by the room it lies in (the nearest room within 8 px), otherwise by the whole-map mapping gf */
      _rooms(d, RL, gf, W, H) {
        const al = this._c.al; this._rf = RL.map((rm) => VAC.rmap(al, rm, gf, W, H));
        if (!RL._rg) {
          const b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }; RL.forEach((rm) => { if (rm.n) { b.x0 = Math.min(b.x0, rm.bb.x0); b.y0 = Math.min(b.y0, rm.bb.y0); b.x1 = Math.max(b.x1, rm.bb.x1); b.y1 = Math.max(b.y1, rm.bb.y1); } });
          if (!isFinite(b.x0)) { b.x0 = b.y0 = 0; b.x1 = b.y1 = 1; }
          const bw = b.x1 - b.x0, bh = b.y1 - b.y0, rg = new Int16Array(Math.max(1, bw * bh));
          RL.forEach((rm, i) => { for (let k = 0; k + 2 < rm.r.length; k += 3) for (let q = 0; q < rm.r[k + 2]; q++) { const X = rm.r[k] + q - b.x0, Y = rm.r[k + 1] - b.y0; if (X >= 0 && Y >= 0 && X < bw && Y < bh) rg[Y * bw + X] = i + 1; } });
          RL._rg = rg; RL._bb = b;
        }
        const b = RL._bb, rg = RL._rg, ps = d.ps, bw = b.x1 - b.x0, bh = b.y1 - b.y0;
        const pm = (x, y) => {
          const gx = Math.floor(x / ps) - b.x0, gy = Math.floor(y / ps) - b.y0; let id = 0;
          if (gx >= 0 && gy >= 0 && gx < bw && gy < bh) id = rg[gy * bw + gx];
          for (let r = 1; r <= 8 && !id; r++) for (let dy = -r; dy <= r && !id; dy++) for (let dx = -r; dx <= r; dx++) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
            const X = gx + dx, Y = gy + dy; if (X >= 0 && Y >= 0 && X < bw && Y < bh && rg[Y * bw + X]) { id = rg[Y * bw + X]; break; }
          }
          return (id ? this._rf[id - 1] : gf)(x, y);
        };
        return pm;
      }
      /* the picture of one room (its pixels and its outline) – cached */
      _rcv(rm, fill, line) {
        const k = fill + '|' + line; this._rc = this._rc || new Map();
        const e = this._rc.get(rm.id); if (e && e.k === k && e.rm === rm) return e.cv;
        const b = rm.bb, bw = b.x1 - b.x0, bh = b.y1 - b.y0, N = Math.max(1, Math.min(6, Math.floor(1600 / Math.max(bw, bh, 1))));
        const cv = document.createElement('canvas'); cv.width = bw * N; cv.height = bh * N; const g = cv.getContext('2d');
        if (fill) { g.fillStyle = fill; for (let i = 0; i + 2 < rm.r.length; i += 3) g.fillRect((rm.r[i] - b.x0) * N, (rm.r[i + 1] - b.y0) * N, rm.r[i + 2] * N, N); }
        if (line) { g.fillStyle = line; for (let i = 0; i + 1 < rm.ol.length; i += 2) g.fillRect((rm.ol[i] - b.x0) * N, (rm.ol[i + 1] - b.y0) * N, N, N); }
        this._rc.set(rm.id, { k, rm, cv }); return cv;
      }
      _roomsDraw(d, RL, W, H) {
        const c = this._c, on = (k, def) => (c[k] === undefined ? def : !!c[k]);
        const wc = this.shadowRoot.querySelector('.wc'), dpr = Math.min(Math.min(2, window.devicePixelRatio || 1) * (this._zq || 1), 4096 / Math.max(W, H, 1));
        wc.style.display = 'block'; if (wc.width !== Math.round(W * dpr)) wc.width = Math.round(W * dpr); if (wc.height !== Math.round(H * dpr)) wc.height = Math.round(H * dpr);
        const g = wc.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, wc.width, wc.height); g.imageSmoothingEnabled = true;
        const roomC = c.roomColor || DEF.roomColor, actC = c.activeColor || DEF.activeColor, floorC = c.floorColor || DEF.floorColor, line = on('walls', true) ? c.wallColor || DEF.wallColor : '';
        RL.forEach((rm, i) => {
          if (!rm.n) return;
          const hl = c._hl !== undefined && c._hl !== '' && String(c._hl) === String(rm.id);
          const fill = hl ? 'rgba(255, 235, 59, 0.45)' : on('rooms', false) ? (rm.active ? actC : roomC) : on('floor', false) ? floorC : '';
          const cv = this._rcv(rm, fill, line); if (cv) this._warpInto(g, cv, rm.bb, d.ps, this._rf[i], dpr, 16);
        });
      }
      /* for the Align window: the room under a screen point (px), the place of a room (px) and its mapping */
      _roomAt(px, py) {
        const d = this._dat, RL = this._rl; if (!d || !RL || !this._rf || !(this._c.al && this._c.al.by === 'rooms')) return null;
        let best = null, bd = 40;
        RL.forEach((rm, i) => { const f = this._rf[i]; if (!f) return; for (let k = 0; k + 1 < rm.sm.length; k += 2) { const q = f(rm.sm[k], rm.sm[k + 1]), dd = Math.hypot(q[0] - px, q[1] - py); if (dd < bd) { bd = dd; best = rm.id; } } });
        return best;
      }
      _roomIdx(id) { return this._rl ? this._rl.findIndex((rm) => String(rm.id) === String(id)) : -1; }
      _roomPos(id) { const i = this._roomIdx(id); return i < 0 || !this._rf || !this._rf[i] ? null : this._rf[i](this._rl[i].cx, this._rl[i].cy); }
      _rmap(id) { const i = this._roomIdx(id); return i < 0 || !this._rf || !this._rf[i] ? null : { f: this._rf[i], rm: this._rl[i] }; }
      /* the effective alignment for the current size (null without map data) */
      _effAl() { return VAC.mat(this._c && this._c.al, this._dat, this.clientWidth, this.clientHeight); } /* the matrix in px */
      /* floor, rooms and walls as one picture (crisp pixels, no seams between the rows) */
      /* mode: 0 = not needed (by rooms: every room has its own picture), 1 = only the canvas (control points: it is bent), 2 = the canvas and its data URL (the plain image) - toDataURL of a big canvas is slow */
      _layers(d, mode) {
        if (mode === 0) return null;
        const c = this._c, on = (k, def) => (c[k] === undefined ? def : !!c[k]);
        const want = { floor: on('floor', false) ? c.floorColor || DEF.floorColor : '', rooms: on('rooms', false) ? c.roomColor || DEF.roomColor : '', act: on('rooms', false) ? c.activeColor || DEF.activeColor : '', walls: on('walls', true) ? c.wallColor || DEF.wallColor : '' };
        const key = mode + '|' + JSON.stringify(want) + '|' + [d.floor, d.walls].map((L) => L.map((r) => r.length).join(',')).join('/') + '|' + d.rooms.map((r) => r.id + ':' + (r.active ? 1 : 0) + ':' + r.r.length).join(',');
        if (key === this._lk) return null;
        this._lk = key; this._lcv = null;
        if (!want.floor && !want.rooms && !want.walls) return '';
        const b = d.bb, bw = b.x1 - b.x0, bh = b.y1 - b.y0, N = Math.max(1, Math.min(6, Math.floor(2400 / Math.max(bw, bh, 1))));
        const cv = document.createElement('canvas'); cv.width = bw * N; cv.height = bh * N; const g = cv.getContext('2d');
        const fill = (r, col) => { g.fillStyle = col; for (let i = 0; i + 2 < r.length; i += 3) g.fillRect((r[i] - b.x0) * N, (r[i + 1] - b.y0) * N, r[i + 2] * N, N); };
        if (want.floor) d.floor.forEach((r) => fill(r, want.floor));
        if (want.rooms) d.rooms.forEach((rm) => fill(rm.r, rm.active ? want.act : want.rooms));
        if (want.walls) d.walls.forEach((r) => fill(r, want.walls));
        this._lcv = cv; /* kept for the bent drawing (control points) */
        return mode >= 2 ? cv.toDataURL() : null;
      }
      /* the whole mapping for the current size (null without map data) */
      _mapper() { return VAC.mapper(this._c && this._c.al, this._dat, this.clientWidth, this.clientHeight); }
      /* floor, rooms and walls bent by the control points: the map box is cut into a grid of triangles, each one is drawn with its own affine transform */
      _warpDraw(d, f, W, H) {
        const wc = this.shadowRoot.querySelector('.wc'), dpr = Math.min(Math.min(2, window.devicePixelRatio || 1) * (this._zq || 1), 4096 / Math.max(W, H, 1)), cv = this._lcv;
        wc.style.display = 'block'; if (wc.width !== Math.round(W * dpr)) wc.width = Math.round(W * dpr); if (wc.height !== Math.round(H * dpr)) wc.height = Math.round(H * dpr);
        const g = wc.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, wc.width, wc.height);
        if (!cv) return;
        this._warpInto(g, cv, d.bb, d.ps, f, dpr, 28);
      }
      /* a layer picture cv (the grid box b, ps map units per grid pixel) drawn through the mapping f (map units → px) into the 2d context g */
      _warpInto(g, cv, b, ps, f, dpr, G) {
        const bw = b.x1 - b.x0, bh = b.y1 - b.y0, N = cv.width / bw, cw = bw / G, chh = bh / G;
        const V = []; for (let j = 0; j <= G; j++) for (let i = 0; i <= G; i++) V.push(f((b.x0 + i * cw) * ps, (b.y0 + j * chh) * ps));
        g.imageSmoothingEnabled = true;
        const tri = (s, t) => { /* s = 3 points in the layer picture (px), t = 3 points on the screen (px) */
          const [x0, y0] = s[0], [x1, y1] = s[1], [x2, y2] = s[2], [u0, v0] = t[0], [u1, v1] = t[1], [u2, v2] = t[2];
          const det = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0); if (Math.abs(det) < 1e-9) return;
          const a = ((u1 - u0) * (y2 - y0) - (u2 - u0) * (y1 - y0)) / det, c = ((u2 - u0) * (x1 - x0) - (u1 - u0) * (x2 - x0)) / det;
          const bb2 = ((v1 - v0) * (y2 - y0) - (v2 - v0) * (y1 - y0)) / det, dd = ((v2 - v0) * (x1 - x0) - (v1 - v0) * (x2 - x0)) / det;
          const e = u0 - a * x0 - c * y0, ff = v0 - bb2 * x0 - dd * y0;
          const cx = (u0 + u1 + u2) / 3, cy = (v0 + v1 + v2) / 3, grow = (u, v) => { const dx = u - cx, dy = v - cy, l = Math.hypot(dx, dy) || 1; return [u + dx / l * 0.6, v + dy / l * 0.6]; }; /* a little bigger – no hairline seams */
          const q0 = grow(u0, v0), q1 = grow(u1, v1), q2 = grow(u2, v2);
          g.save(); g.setTransform(dpr, 0, 0, dpr, 0, 0);
          g.beginPath(); g.moveTo(q0[0], q0[1]); g.lineTo(q1[0], q1[1]); g.lineTo(q2[0], q2[1]); g.closePath(); g.clip();
          g.transform(a, bb2, c, dd, e, ff);
          const sx = Math.max(0, Math.floor(Math.min(x0, x1, x2)) - 1), sy = Math.max(0, Math.floor(Math.min(y0, y1, y2)) - 1), sw = Math.min(cv.width, Math.ceil(Math.max(x0, x1, x2)) + 1) - sx, sh = Math.min(cv.height, Math.ceil(Math.max(y0, y1, y2)) + 1) - sy;
          if (sw > 0 && sh > 0) g.drawImage(cv, sx, sy, sw, sh, sx, sy, sw, sh);
          g.restore();
        };
        for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
          const s00 = [i * cw * N, j * chh * N], s10 = [(i + 1) * cw * N, j * chh * N], s01 = [i * cw * N, (j + 1) * chh * N], s11 = [(i + 1) * cw * N, (j + 1) * chh * N];
          const t00 = V[j * (G + 1) + i], t10 = V[j * (G + 1) + i + 1], t01 = V[(j + 1) * (G + 1) + i], t11 = V[(j + 1) * (G + 1) + i + 1];
          tri([s00, s10, s11], [t00, t10, t11]); tri([s00, s11, s01], [t00, t11, t01]);
        }
      }
      _draw() {
        const sr = this.shadowRoot, svg = sr.querySelector('svg'); if (!svg) return;
        const W = this.clientWidth, H = this.clientHeight, c = this._c || {}, d = this._dat;
        const rb = sr.querySelector('.rb'), ch = sr.querySelector('.ch'), wd = sr.querySelector('.wd');
        if (!d) { rb.style.display = ch.style.display = 'none'; wd.style.display = 'none'; sr.querySelector('.wc').style.display = 'none'; if (this._err) this._note(this._err); else if (this._ent()) this._note('Loading the map…'); return; }
        this._note(''); wd.style.display = '';
        if (!W || !H) return;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        this._remember(d);
        const RL = c.al && c.al.by === 'rooms' ? this._roomList(d) : [], RM = RL.length > 0; /* alignment by rooms: every room has its own mapping (also the rooms that are not in the current map data) */
        this._rl = RL;
        const MP = this._mapper(), M = MP.M, ps = d.ps, P3 = RM ? null : MP.P3, WP = MP.warp || RM, toPx = RM ? this._rooms(d, RL, MP.f, W, H) : MP.f;
        const lay = sr.querySelector('.lay'), wc = sr.querySelector('.wc'), url = this._layers(d, RM ? 0 : WP ? 1 : 2), op = c.wallOp != null ? String(c.wallOp) : '';
        if (url !== null) {
          if (url) { lay.setAttribute('href', url); lay.setAttribute('x', d.bb.x0 * ps); lay.setAttribute('y', d.bb.y0 * ps); lay.setAttribute('width', (d.bb.x1 - d.bb.x0) * ps); lay.setAttribute('height', (d.bb.y1 - d.bb.y0) * ps); } else lay.removeAttribute('href');
        }
        svg.style.transformOrigin = '0 0';
        if (WP) {
          /* control points: everything is computed in screen px (the svg is not transformed) */
          wd.setAttribute('transform', ''); svg.style.transform = ''; lay.style.display = 'none';
          if (RM) this._roomsDraw(d, RL, W, H); else this._warpDraw(d, toPx, W, H);
          wc.style.opacity = op;
        } else {
          wc.style.display = 'none'; lay.style.display = lay.getAttribute('href') ? '' : 'none'; lay.style.opacity = op;
          wd.setAttribute('transform', `matrix(${M.join(' ')})`);
          /* the perspective: the whole drawing is bent by a CSS matrix3d (the markers are placed by the same mapping) */
          svg.style.transform = P3 ? `matrix3d(${P3[0]},${P3[3]},0,${P3[6]},${P3[1]},${P3[4]},0,${P3[7]},0,0,1,0,${P3[2]},${P3[5]},0,1)` : '';
        }
        const PTH = this._paths(d); /* the path of the cleaning - kept when the map data have no path for a moment or the cleaning is over */
        /* the key of the alignment (without the remembered rooms al.rg, which are big) is made once per alignment object */
        let alk = 'm'; if (WP) { if (this._alo !== c.al) { this._alo = c.al; this._alk = JSON.stringify(c.al, (k, v) => (k === 'rg' ? undefined : v)); } alk = this._alk; }
        const pk = PTH.length + ':' + PTH.map((p) => p.length).join(',') + '|' + (c.path === false) + '|' + (WP ? alk + W + 'x' + H : 'm');
        const pt0 = sr.querySelector('.pt'); pt0.setAttribute('stroke', c.pathColor || DEF.pathColor); pt0.setAttribute('stroke-width', c.pathW != null ? c.pathW : 2); /* the color and the width of the path do not rebuild its points */
        if (pk !== this._pk || this._pd !== d) {
          this._pk = pk; this._pd = d;
          const pt = pt0; pt.replaceChildren();
          if (c.path !== false) {
            PTH.forEach((p) => {
              let s = '';
              for (let i = 0; i + 1 < p.length; i += 2) { if (WP) { const q = toPx(p[i], p[i + 1]); s += q[0].toFixed(1) + ',' + q[1].toFixed(1) + ' '; } else s += p[i] + ',' + p[i + 1] + ' '; }
              const pl = document.createElementNS('http://www.w3.org/2000/svg', 'polyline'); pl.setAttribute('points', s); pl.setAttribute('vector-effect', 'non-scaling-stroke'); pt.append(pl);
            });
          }
        }
        const mark = (el, q, show, size, rot) => {
          if (!show || !q) { el.style.display = 'none'; return; }
          const P = toPx(q.x, q.y), z = size;
          el.style.display = 'flex'; el.style.width = el.style.height = z + 'px';
          el.style.transform = `translate(${P[0] - z / 2}px, ${P[1] - z / 2}px)` + (rot == null ? '' : ` rotate(${rot}deg)`);
        };
        mark(ch, d.charger, c.charger !== false, c.chargerSize || 18, null);
        /* the heading on the screen: the local turn of the map y axis (−90°) at the robot, the angle negated when the map is mirrored there */
        let rot = 0, mir = false;
        if (d.robot) { const e = 10, p0 = toPx(d.robot.x, d.robot.y), px = toPx(d.robot.x + e, d.robot.y), py = toPx(d.robot.x, d.robot.y + e), ex = [px[0] - p0[0], px[1] - p0[1]], ey = [py[0] - p0[0], py[1] - p0[1]]; rot = Math.atan2(ey[1], ey[0]) * 180 / Math.PI - 90; mir = ex[0] * ey[1] - ex[1] * ey[0] < 0; }
        mark(rb, d.robot, c.robot !== false, c.robotSize || 26, d.robot ? (mir ? -d.robot.a : d.robot.a) + rot + (+c.robotRot || 0) : null);
      }
    }
    customElements.define('mcd2-vacuum', BcdVacuum);
  }

  /* ═════════════ mcd2-bdm: "Blur behind the picture" with an EVEN effect over the whole shape of the picture (Image object, ibda = 'shape').
     The mask is made from the picture itself: every pixel that is not fully transparent becomes (nearly) opaque, so a glassy PNG with a weak / uneven alpha blurs equally everywhere inside its shape.
     Needs a same-origin picture (or CORS); otherwise the plain alpha of the picture is used as the mask. ═════════════ */
  if (!customElements.get('mcd2-bdm')) {
    const BM = new Map();
    const hardMask = (url) => {
      let p = BM.get(url); if (p) return p;
      p = new Promise((res) => {
        const im = new Image(); im.crossOrigin = 'anonymous';
        im.onload = () => {
          try {
            const k = Math.min(1, 800 / Math.max(im.naturalWidth, im.naturalHeight)), w = Math.max(1, Math.round(im.naturalWidth * k)), hh = Math.max(1, Math.round(im.naturalHeight * k)), c = document.createElement('canvas'); c.width = w; c.height = hh;
            const g = c.getContext('2d'); g.drawImage(im, 0, 0, w, hh);
            const id = g.getImageData(0, 0, w, hh), d = id.data;
            /* the silhouette: everything that cannot be reached from the border through (nearly) transparent pixels is INSIDE (fully opaque, however glassy the picture is there); the outside keeps a short ramp (alpha <= 6 = out, >= 19 = in) for a soft, anti-aliased edge and ignores the faint halo / shadow around a glass PNG */
            const np = w * hh, outs = new Uint8Array(np), stk = new Int32Array(np); let sp = 0;
            const empty = (i) => { const a = d[i * 4 + 3]; if (a <= 10) return true; return (d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2]) / 3 < 100 && a < 110; }; /* nearly transparent, or a dark faint pixel = the shadow of the glass (the glassy inside is light) */
            const push = (i) => { if (!outs[i] && empty(i)) { outs[i] = 1; stk[sp++] = i; } };
            for (let x = 0; x < w; x++) { push(x); push((hh - 1) * w + x); } for (let y = 0; y < hh; y++) { push(y * w); push(y * w + w - 1); }
            while (sp) { const i = stk[--sp], x = i % w, y = (i / w) | 0; if (x > 0) push(i - 1); if (x < w - 1) push(i + 1); if (y > 0) push(i - w); if (y < hh - 1) push(i + w); }
            for (let i = 0; i < np; i++) d[i * 4 + 3] = outs[i] ? 0 : 255;
            g.putImageData(id, 0, 0);
            const c2 = document.createElement('canvas'); c2.width = w; c2.height = hh; const g2 = c2.getContext('2d'); try { g2.filter = 'blur(0.8px)'; } catch (e) { /* no canvas filter: a hard edge */ } g2.drawImage(c, 0, 0); res(c2.toDataURL('image/png'));
          } catch (e) { res(null); }
        };
        im.onerror = () => res(null); im.src = url;
      });
      if (BM.size > 40) BM.clear(); BM.set(url, p); return p;
    };
    window.__mcdHardMask = hardMask; /* also used by mcd2-lens (Glass of an Image object) */
    class McdBdm extends HTMLElement {
      connectedCallback() {
        const u = this.dataset.u, f = this.dataset.f, sz = this.dataset.sz || 'cover', pos = this.dataset.pos || 'center', tk = (this._tk = {});
        if (!u || !f) return;
        const abs = new URL(u, location.href).href;
        hardMask(abs).then((m) => {
          if (this._tk !== tk || !this.isConnected) return;
          const mk = `url("${m || abs}") ${pos}/${sz} no-repeat`;
          this.style.webkitMask = mk; this.style.mask = mk; this.style.backdropFilter = f; this.style.webkitBackdropFilter = f;
        });
      }
      disconnectedCallback() { this._tk = null; }
    }
    customElements.define('mcd2-bdm', McdBdm);
  }

  /* ═════════════ glass lens (custom element mcd2-lens): inside a Rectangle / Image object it shows a magnified, bulged, blurred and colored COPY of the picture that lies under the object
     (found by itself: the topmost picture under the centre of the object, otherwise the background picture of the card) plus highlights by the direction of the light.
     Settings in data-c (JSON): z zoom %, b bulge %, bl blur px, br / ct / sa brightness / contrast / saturation %, hu hue deg, tc / ta tint colour + amount %, la light direction deg, ls shine %, r border radius. ═════════════ */
  if (!customElements.get('mcd2-lens')) {
    const LCSS = `:host{display:block;position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;overflow:hidden}
.cl{position:absolute;inset:0;overflow:hidden;border-radius:inherit;--lx:-1;--ly:-1;--ang:135deg;--gs:.8;--hx:30%;--hy:30%;--h2x:30%;--h2y:40%;--rot:-45deg;--fa:.8}
.cl.hs-band{box-shadow:inset calc(var(--lx)*-2px) calc(var(--ly)*-2px) 2px rgba(255,255,255,calc(var(--gs)*1.05)),inset calc(var(--lx)*3px) calc(var(--ly)*3px) 7px rgba(10,20,40,.30)}
.cl .s{position:absolute;display:block}
.is{position:absolute;inset:0;pointer-events:none}
.cl.hs-none{box-shadow:none}
.cl .t{position:absolute;inset:0;mix-blend-mode:color}
.cl.hs-band::before{content:"";position:absolute;left:7%;right:7%;top:6%;height:42%;border-radius:999px;background:linear-gradient(var(--ang),rgba(255,255,255,calc(var(--gs)*.95)),rgba(255,255,255,calc(var(--gs)*.08)) 90%);transform:translate(calc(var(--lx)*-4%),calc(var(--ly)*-6%));opacity:.95;box-shadow:calc(var(--lx)*3px) calc(var(--ly)*4px) 9px rgba(20,40,70,calc(var(--gs)*.22)),inset 0 0 0 1px rgba(255,255,255,calc(var(--gs)*.6))} /* the shadow under the gloss makes it visible also on a white picture */
.cl.hs-band::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(var(--ang),rgba(255,255,255,0) 45%,rgba(20,40,70,calc(var(--gs)*.14)) 100%),radial-gradient(ellipse at 50% 50%,rgba(255,255,255,0) 60%,rgba(10,20,40,.16) 100%),radial-gradient(circle at calc(50% + var(--lx)*-45%) calc(50% + var(--ly)*-45%),rgba(255,255,255,calc(var(--gs)*.95)) 0,rgba(255,255,255,0) 13%)}
.fl{position:absolute;pointer-events:none;border-radius:50%;opacity:var(--fa);background:radial-gradient(circle,rgba(255,255,255,1) 0,rgba(255,255,255,.55) 9%,rgba(255,255,255,0) 42%)}
.fl::before,.fl::after{content:"";position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,1) 50%,rgba(255,255,255,0))}
.fl::after{transform:rotate(90deg)}`;
    const MAPS = new Map();
    /* the displacement map of a lens w x h: magnification m(r) = zoom * (1 + bulge * (1 - r^2)), r = the normalised distance from the centre (ellipse); R / G channel = the shift of the sample point */
    /* es = edge refraction strength (px of shift at the edge, + = the picture is pulled from outside = compressed rim, - = from inside), ed = how far from the edge it reaches (px), R = corner radius (px). The size is rounded UP to 8 px steps, so dragging a resize handle reuses the cached maps (the feImage stretches the map to the real size). */
    const lensMap = (w0, h0, z, b, es, ed, R0) => {
      es = es || 0; ed = Math.max(1, ed || 12); const w = Math.max(8, Math.ceil(w0 / 8) * 8), h = Math.max(8, Math.ceil(h0 / 8) * 8), R = Math.max(0, Math.min(R0 || 0, Math.min(w, h) / 2));
      const key = [w, h, z, b, es, ed, Math.round(R)].join('|'); let r = MAPS.get(key); if (r) return r;
      const cw = Math.max(2, Math.min(512, w)), ch = Math.max(2, Math.min(512, h)), c = document.createElement('canvas'); c.width = cw; c.height = ch;
      const g = c.getContext('2d'), id = g.createImageData(cw, ch), d = id.data, kmax = Math.max(0.0001, Math.abs(1 - 1 / (z * (1 + b))), Math.abs(1 - 1 / z)), S = Math.max(2, kmax * Math.max(w, h) * 1.02, Math.abs(es) * 1.02);
      const hx = w / 2, hy = h / 2, ex = !!es;
      for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
        const u = (x + 0.5) / cw * 2 - 1, v = (y + 0.5) / ch * 2 - 1, r2 = Math.min(1, u * u + v * v), k = 1 - 1 / (z * (1 + b * (1 - r2))), p = (y * cw + x) * 4;
        let sx = -k * u * w / 2, sy = -k * v * h / 2;
        if (ex) { /* rounded-rectangle distance from the edge (px) and the outward normal */
          const px = u * hx, py = v * hy, qx = Math.abs(px) - (hx - R), qy = Math.abs(py) - (hy - R), ox = Math.max(qx, 0), oy = Math.max(qy, 0), ol = Math.hypot(ox, oy);
          const dist = R - (ol + Math.min(Math.max(qx, qy), 0)); /* > 0 inside */
          if (dist < ed * 5) {
            let nx, ny; if (ol > 0) { nx = ox / ol; ny = oy / ol; } else if (qx > qy) { nx = 1; ny = 0; } else { nx = 0; ny = 1; }
            const f = es * Math.exp(-Math.max(0, dist) / ed); sx += f * nx * (px < 0 ? -1 : 1); sy += f * ny * (py < 0 ? -1 : 1);
          }
        }
        d[p] = Math.max(0, Math.min(255, Math.round(128 + sx / S * 255))); d[p + 1] = Math.max(0, Math.min(255, Math.round(128 + sy / S * 255))); d[p + 2] = 128; d[p + 3] = 255;
      }
      g.putImageData(id, 0, 0); r = { url: c.toDataURL(), S }; if (MAPS.size > 40) MAPS.clear(); MAPS.set(key, r); return r;
    };
    const radOf = (el, w, h) => { const s = getComputedStyle(el).borderTopLeftRadius || '0'; let v = parseFloat(s) || 0; if (/%/.test(s)) v = v * Math.min(w, h) / 100; return Math.min(v, Math.min(w, h) / 2); };
    /* the outermost absolute z-index on the way up to the card (the stacking order of the top-level object that contains el) */
    const topZ = (el, host) => { let z = 0, n = el, g = 0; while (n && n !== host && g++ < 80) { if (n.nodeType === 1) { const cs = getComputedStyle(n); if (cs.position !== 'static' && cs.zIndex !== 'auto' && !isNaN(+cs.zIndex)) z = +cs.zIndex; } n = n.parentNode || n.host; } return z; };
    const par = (fit, pos) => { /* SVG preserveAspectRatio from a CSS fit and position */
      const t = String(pos || '50% 50%').replace(/,/g, ' ').trim().split(/\s+/), kw = { left: '0%', center: '50%', right: '100%', top: '0%', bottom: '100%' };
      let px = '50%', py = '50%'; if (t.length === 1) { if (/top|bottom/.test(t[0])) py = kw[t[0]]; else px = kw[t[0]] || t[0]; } else { let a = t[0], b = t[1]; if (/top|bottom/.test(a) || /left|right/.test(b)) [a, b] = [b, a]; px = kw[a] || a; py = kw[b] || b; }
      const ax = (v) => { const n = parseFloat(v); return isNaN(n) ? 'Mid' : n < 33 ? 'Min' : n > 66 ? 'Max' : 'Mid'; };
      const m = /contain|scale-down/.test(fit) ? 'meet' : /fill|100%|stretch/.test(fit) ? 'none' : 'slice';
      return m === 'none' ? 'none' : 'x' + ax(px) + 'Y' + ax(py) + ' ' + m;
    };
    class McdLens extends HTMLElement {
      static get observedAttributes() { return ['data-c']; }
      constructor() { super(); this.attachShadow({ mode: 'open' }); this._fk = Math.random().toString(36).slice(2, 8); }
      attributeChangedCallback() { if (this.isConnected) { this._build(); this._place(); } }
      connectedCallback() {
        this._build();
        if (!this._ro && window.ResizeObserver) { this._ro = new ResizeObserver(() => this._place()); this._ro.observe(this); }
        this._rz = () => this._place(); window.addEventListener('resize', this._rz);
        this._tc = () => { clearTimeout(this._tt); this._tt = setTimeout(() => this._place(), 700); }; window.addEventListener('mcd-tab-change', this._tc);
        [50, 350, 1200, 3000].forEach((t) => setTimeout(() => this.isConnected && this._place(), t)); /* pictures load late, tabs and animations settle */
        /* the object (or the picture under it) may be moved / resized without any event we get (dragging in the editor, a changed position): ~8x a second the positions are compared, the lens is placed again when they differ, and fully re-detected about once a second */
        this._tk = 0; clearInterval(this._iv); this._iv = setInterval(() => this._tick(), 120);
      }
      _tick() {
        if (document.hidden || !this.isConnected) return;
        const sg = (r) => [r.left, r.top, r.width, r.height].map((v) => Math.round(v * 2) / 2).join(','), a = this.getBoundingClientRect();
        const sig = [sg(a)].concat((this._srefs || []).map((e) => (e.isConnected ? sg(e.getBoundingClientRect()) : 'x'))).join('|');
        if (sig !== this._sig || ++this._tk >= 8) { this._tk = 0; this._place(); }
      }
      disconnectedCallback() { clearInterval(this._iv); if (this._ro) { this._ro.disconnect(); this._ro = null; } window.removeEventListener('resize', this._rz); window.removeEventListener('mcd-tab-change', this._tc); clearTimeout(this._tt); }
      /* lens flare: a 4-point sparkle on the rim on the side of the light and a small one opposite (sizes in px, so it is set when the size is known) */
      _flare(c, w, h) {
        const cl = this._cl; if (!cl) return; const fkey = [c.fl, c.fa, c.fz, c.la, Math.round(w), Math.round(h)].join('|'); if (this._flk === fkey && cl.isConnected) return; this._flk = fkey; cl.querySelectorAll('.fl').forEach((e) => e.remove());
        if (!c.fl || w < 4 || h < 4) return;
        const a = (c.la == null ? 135 : +c.la) * Math.PI / 180, lx = Math.cos(a), ly = -Math.sin(a), m = Math.min(w, h), k = (c.fz == null || c.fz === '' || isNaN(+c.fz) ? 100 : +c.fz) / 100;
        const mk = (x, y, s, o) => { const e = document.createElement('div'); e.className = 'fl'; e.style.cssText = 'left:' + (x - s / 2).toFixed(1) + 'px;top:' + (y - s / 2).toFixed(1) + 'px;width:' + s.toFixed(1) + 'px;height:' + s.toFixed(1) + 'px' + (o ? ';opacity:calc(var(--fa) * ' + o + ')' : ''); cl.append(e); };
        mk(w / 2 + lx * w * 0.40, h / 2 + ly * h * 0.40, m * 0.55 * k); mk(w / 2 - lx * w * 0.36, h / 2 - ly * h * 0.36, m * 0.2 * k, 0.7);
      }
      _applyBk(u) { const bk = this._bk; if (!bk) return; const v = [u, this._f].filter(Boolean).join(' '); bk.style.backdropFilter = v; bk.style.webkitBackdropFilter = v; }
      _c() { try { return JSON.parse(this.getAttribute('data-c') || '{}'); } catch (e) { return {}; } }
      _build() {
        const c = this._c(), a = (c.la == null ? 135 : +c.la) * Math.PI / 180, lx = Math.cos(a), ly = -Math.sin(a), n = (v, d) => (v === undefined || v === null || v === '' || isNaN(+v) ? d : +v);
        this.shadowRoot.innerHTML = `<style>${LCSS}</style><div class="cl"><div class="t"></div></div><div class="is"></div><slot></slot>`;
        const cl = this.shadowRoot.querySelector('.cl');
        cl.style.borderRadius = c.r || 'inherit';
        cl.style.setProperty('--lx', lx.toFixed(3)); cl.style.setProperty('--ly', ly.toFixed(3));
        cl.style.setProperty('--ang', Math.round((Math.atan2(-lx, ly) * 180 / Math.PI + 360) % 360) + 'deg'); cl.style.setProperty('--gs', (n(c.ls, 80) / 100).toFixed(2)); /* highlights: the gloss band (with Glass on or Shine set); none for a glyph / an SVG outline */
        cl.style.setProperty('--fa', (n(c.fa, 80) / 100).toFixed(2));
        const hsn = (c.gi || c.mm) ? 'none' : (c.v === 2 ? ((c.on || (c.ls !== undefined && +c.ls > 0)) ? 'band' : 'none') : 'band');
        cl.className = 'cl hs-' + hsn; /* highlights only with Shine set or Glass on */
        const t = cl.querySelector('.t'); t.style.background = String(c.tc || '').replace(/["';<>{}\\]/g, '') || 'transparent'; t.style.opacity = String(n(c.ta, 0) / 100);
        this._cl = cl; this._src = null; this._flk = ''; const isl = this.shadowRoot.querySelector('.is'); isl.style.borderRadius = c.r || 'inherit'; isl.style.boxShadow = c.is || 'none'; /* the inset shadows of the object, on top of the glass */
        /* Glass v2: blur / colors of EVERYTHING under the object (backdrop-filter on the element itself), in the shape of the object (rounded rectangle) or of the picture (Image: a mask made from it, so it is even over the whole picture) */
        const bk = this; this._bk = bk; bk.style.borderRadius = c.r || 'inherit'; /* the backdrop-filter and the mask sit on the host itself: on an inner element Chrome did not give it the backdrop of a Rectangle */
        const f = []; if (c.v === 2) {
          const bl = n(c.bl, 0); if (bl > 0) f.push(`blur(${bl}px)`);
          if (n(c.br, 100) !== 100) f.push(`brightness(${n(c.br, 100) / 100})`); if (n(c.ct, 100) !== 100) f.push(`contrast(${n(c.ct, 100) / 100})`); if (n(c.sa, 100) !== 100) f.push(`saturate(${n(c.sa, 100) / 100})`); if (n(c.hu, 0)) f.push(`hue-rotate(${n(c.hu, 0)}deg)`);
        }
        this._f = f.join(' '); this._applyBk(null); 
        const msk = [bk]; bk.style.webkitMask = ''; bk.style.mask = ''; if (c.mm) { bk.style.webkitMask = c.mm; bk.style.mask = c.mm; } /* SVG object: the mask is the drawn outline */
        if (c.mu && window.__mcdHardMask) {
          const tk = (this._mk = {}), abs = new URL(c.mu, location.href).href;
          window.__mcdHardMask(abs).then((m) => { if (this._mk !== tk || !this.isConnected) return; const mk = `url("${m || abs}") ${String(c.mp || 'center').replace(/[^a-z0-9% .-]/gi, '')}/${String(c.ms || 'cover').replace(/[^a-z0-9% .-]/gi, '')} no-repeat`; msk.forEach((e) => { e.style.webkitMask = mk; e.style.mask = mk; }); });
        }
      }
      /* what is under the lens: ALL pictures that lie under it, in the order they are stacked – the background picture of the card first, then every <img> of an object below this one that overlaps the lens (sorted by the stacking order of its top-level object).
         They are all drawn into the copy, so a transparent picture (a glass overlay PNG) shows the picture under it, exactly as it looks on the card. */
      _detect(me) {
        let host = null, n = this, g = 0; while (n && g++ < 60) { n = n.parentNode || n.host; if (n && n.localName === 'magic-cards') { host = n; break; } }
        if (!host || !host.shadowRoot) return [];
        const myZ = topZ(this, host), list = []; let ha = null, ord = 0;
        const walk = (root) => root.querySelectorAll('*').forEach((e) => {
          if (e.localName === 'ha-card' && !ha) ha = e;
          if (e.localName === 'img' && e.getRootNode() !== this.shadowRoot) {
            const r = e.getBoundingClientRect(); if (r.width < 8 || r.height < 8 || r.right <= me.left || r.left >= me.right || r.bottom <= me.top || r.top >= me.bottom || !(e.currentSrc || e.src)) return;
            const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return;
            const op = parseFloat(cs.opacity); if (op === 0) return;
            const z = topZ(e, host); if (z > myZ) return;
            list.push({ url: e.currentSrc || e.src, rect: r, fit: cs.objectFit || 'fill', pos: cs.objectPosition, el: e, z, ord: ord++, op: isNaN(op) ? 1 : op });
          }
          if (e.shadowRoot) walk(e.shadowRoot);
        });
        walk(host.shadowRoot);
        list.sort((a, b) => a.z - b.z || a.ord - b.ord);
        const out = [];
        if (ha) {
          const cs = getComputedStyle(ha), m = /url\(["']?([^"')]+)["']?\)/.exec(cs.backgroundImage || '');
          if (m) out.push({ url: m[1], rect: ha.getBoundingClientRect(), fit: cs.backgroundSize === 'auto' ? 'cover' : cs.backgroundSize, pos: cs.backgroundPosition, el: ha, op: 1 });
          else { const bg = host._cfg && host._cfg.bg_image; if (bg && bg.src && !/\[\[\[/.test(bg.src)) out.push({ url: bg.src, rect: ha.getBoundingClientRect(), fit: bg.fit === 'contain' ? 'contain' : bg.fit === 'stretch' ? '100% 100%' : 'cover', pos: bg.pos || 'center', el: ha, op: 1 }); }
        }
        return out.concat(list.slice(-6));
      }
      _place() {
        const cl = this._cl; if (!cl || !this.isConnected) return;
        const me = this.getBoundingClientRect(); if (me.width < 4 || me.height < 4) return;
        const c = this._c(), nn0 = (v, d) => (v === undefined || v === null || v === '' || isNaN(+v) ? d : +v);
        this._flare(c, this.offsetWidth || me.width, this.offsetHeight || me.height);
        this._gi = null;
        if (c.gi) { /* Icon: the mask is the drawn glyph of the ha-icon that sits next to this element (mdi path, 24 x 24), placed where the icon is */
          const pn = this.parentNode, ic = pn && pn.querySelector ? pn.querySelector('ha-icon') : null;
          if (ic) {
            this._gi = ic; let gd = ''; try { const sv = ic.shadowRoot && ic.shadowRoot.querySelector('ha-svg-icon'); gd = sv ? String(sv.path || (sv.shadowRoot && sv.shadowRoot.querySelector('path') ? sv.shadowRoot.querySelector('path').getAttribute('d') : '') || '') : ''; } catch (e) { gd = ''; }
            let sve = null; try { const sv0 = ic.shadowRoot && ic.shadowRoot.querySelector('ha-svg-icon'); sve = (sv0 && sv0.shadowRoot && sv0.shadowRoot.querySelector('svg')) || sv0; } catch (e) { sve = null; } /* the glyph is drawn by the svg inside (the ha-icon itself may be as wide as the object) */
            const ir = (sve || ic).getBoundingClientRect(), sc0 = me.width / (this.offsetWidth || me.width) || 1; let mk = 'linear-gradient(transparent,transparent)'; /* until the icon is loaded nothing is blurred */
            if (gd && ir.width > 0) { const W = me.width / sc0, H = me.height / sc0, s = ir.width / sc0 / 24, gx = (ir.left - me.left) / sc0, gy = (ir.top - me.top) / sc0; mk = 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '"><path transform="translate(' + gx + ' ' + gy + ') scale(' + s + ')" d="' + gd.replace(/["<>]/g, '') + '" fill="#000"/></svg>') + '") 0 0 / 100% 100% no-repeat'; }
            this._bk.style.webkitMask = mk; this._bk.style.mask = mk;
          }
        }
        const mag = c.v === 2 && c.on && (nn0(c.z, 100) > 100 || nn0(c.b, 0) !== 0 || nn0(c.es, 0) !== 0);
        if (c.v === 2 && (!mag || c.all)) {
          /* Glass without magnification: no copy of the pictures, only the blur / colors of what is under it. With "Magnify everything" (c.all) the magnification is part of the backdrop-filter itself (an SVG displacement filter, Chromium only), so objects and text under the glass are magnified too (and no copy is needed). */
          const o0 = cl.querySelector('.s'); if (o0) o0.remove(); const sgr = (r) => [r.left, r.top, r.width, r.height].map((v) => Math.round(v * 2) / 2).join(','); this._srefs = this._gi ? [this._gi] : []; this._sig = [sgr(me)].concat(this._srefs.map((e) => sgr(e.getBoundingClientRect()))).join('|');
          let fk = this.querySelector(':scope > .fk'); /* the SVG filter is a light child of the host (shown through the slot): url(#id) is looked up in the tree of the host */
          if (mag && c.all) {
            const sc2 = me.width / (this.offsetWidth || me.width) || 1, lw2 = me.width / sc2, lh2 = me.height / sc2, z2 = Math.max(1, nn0(c.z, 100) / 100), b2 = Math.max(-0.9, nn0(c.b, 0) / 100), es2 = nn0(c.es, 0), ed2 = nn0(c.ed, 12), mp2 = lensMap(lw2, lh2, z2, b2, es2, ed2, radOf(this, lw2, lh2)), id2 = 'k' + this._fk, k2 = [Math.round(lw2), Math.round(lh2), z2, b2, es2, ed2, Math.round(radOf(this, lw2, lh2))].join('|');
            if (!fk || fk.__k !== k2) {
              if (fk) fk.remove();
              fk = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); fk.setAttribute('class', 'fk'); fk.setAttribute('width', '0'); fk.setAttribute('height', '0'); fk.style.cssText = 'position:absolute;left:0;top:0'; fk.__k = k2;
              fk.innerHTML = `<defs><filter id="${id2}" color-interpolation-filters="sRGB"><feImage x="0" y="0" width="${lw2}" height="${lh2}" preserveAspectRatio="none" href="${mp2.url}" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="${mp2.S.toFixed(2)}" xChannelSelector="R" yChannelSelector="G"/></filter></defs>`;
              this.appendChild(fk);
            }
            this._applyBk(`url(#${id2})`);
          } else { if (fk) fk.remove(); this._applyBk(null); }
          return;
        }
        { const fk0 = this.querySelector(':scope > .fk'); if (fk0) fk0.remove(); this._applyBk(null); }
        const sc = me.width / (this.offsetWidth || me.width) || 1, srcs = this._detect(me);
        const sg = (r) => (r === undefined ? '' : [r.left, r.top, r.width, r.height].map((v) => Math.round(v * 2) / 2).join(','));
        this._srefs = srcs.map((s) => s.el); this._sig = [sg(me)].concat(srcs.map((s) => sg(s.rect))).join('|');
        const old = cl.querySelector('.s'); if (!srcs.length) { if (old) old.remove(); return; }
        const n = (v, d) => (v === undefined || v === null || v === '' || isNaN(+v) ? d : +v);
        const lw = me.width / sc, lh = me.height / sc, z = Math.max(1, n(c.z, c.v === 2 ? 100 : 150) / 100), b = Math.max(-0.9, n(c.b, c.v === 2 ? 0 : 60) / 100), es = n(c.es, 0), ed = n(c.ed, 12), rd = radOf(this, lw, lh), mp = lensMap(lw, lh, z, b, es, ed, rd), id = 'f' + this._fk;
        const key = [Math.round(lw), Math.round(lh), z, b, es, ed, Math.round(rd)].concat(srcs.map((s) => [s.url, Math.round((s.rect.left - me.left) / sc), Math.round((s.rect.top - me.top) / sc), Math.round(s.rect.width / sc), Math.round(s.rect.height / sc), s.fit, s.pos, s.op].join(','))).join('|');
        const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
        if (!old || old.__k !== key) {
          const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 's'); s.__k = key;
          s.setAttribute('viewBox', `0 0 ${lw} ${lh}`); s.setAttribute('width', lw); s.setAttribute('height', lh);
          const imgs = srcs.map((q) => `<image href="${esc(q.url)}" x="${(q.rect.left - me.left) / sc}" y="${(q.rect.top - me.top) / sc}" width="${q.rect.width / sc}" height="${q.rect.height / sc}" preserveAspectRatio="${par(String(q.fit), String(q.pos))}" opacity="${q.op}"/>`).join('');
          s.innerHTML = `<defs><filter id="${id}" filterUnits="userSpaceOnUse" x="0" y="0" width="${lw}" height="${lh}" color-interpolation-filters="sRGB"><feImage x="0" y="0" width="${lw}" height="${lh}" preserveAspectRatio="none" href="${esc(mp.url)}" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="${mp.S.toFixed(2)}" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#${id})">${imgs}</g>`;
          if (old) old.remove(); cl.insertBefore(s, cl.firstChild);
        }
        const s = cl.querySelector('.s'); s.style.left = '0px'; s.style.top = '0px';
        const f = []; const bl = n(c.bl, 0); if (bl > 0) f.push(`blur(${bl}px)`);
        f.push(`brightness(${n(c.br, 100) / 100})`, `contrast(${n(c.ct, 100) / 100})`, `saturate(${n(c.sa, 100) / 100})`); if (n(c.hu, 0)) f.push(`hue-rotate(${n(c.hu, 0)}deg)`);
        s.style.filter = f.join(' ');
      }
    }
    customElements.define('mcd2-lens', McdLens);
  }

  /* ═════════════ built-in song lyrics (custom:mcd2-lyrics) – lyrics from LRCLIB (lrclib.net), no dependencies ═════════════ */
  if (!customElements.get('mcd2-lyrics')) {
    const LCSS = `:host{display:block;width:100%;height:100%;pointer-events:none}
.box{position:relative;width:100%;height:100%;overflow:hidden;box-sizing:border-box;display:flex;flex-direction:column;color:inherit}
.hd{flex:none;opacity:.7;font-size:.8em;padding:0 var(--pad,0) 4px;text-align:inherit;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hd.mq{text-overflow:clip;text-align:left;-webkit-mask-image:linear-gradient(90deg,transparent 0,#000 12px,#000 calc(100% - 12px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 12px,#000 calc(100% - 12px),transparent 100%)}
.hd.mq .mqi{display:inline-block;animation:mcmq var(--mqd,10s) linear infinite;padding-left:12px}
.hd .mqi span{display:inline-block;padding-right:48px}
@keyframes mcmq{from{transform:translateX(0)}to{transform:translateX(calc(-1 * var(--mqw,0px)))}}
.vp{position:relative;flex:1 1 auto;min-height:0;overflow:hidden}
.vp.man{overflow-y:auto;overflow-x:hidden;pointer-events:auto;scrollbar-width:none;-ms-overflow-style:none}.vp.man::-webkit-scrollbar{display:none;width:0;height:0}
.vp.one{display:flex;align-items:center}
.in{position:absolute;left:0;right:0;top:0;padding:0 var(--pad,0);box-sizing:border-box;text-align:inherit;will-change:transform}
.vp.man .in,.vp.one .in{position:relative;width:100%}
.in.sm{transition:transform .5s cubic-bezier(.3,.7,.2,1)}.in.lin{transition:transform .3s linear}
.l{line-height:var(--lh,1.45);min-height:1.2em;padding:var(--gap,2px) 0;opacity:var(--dim,.45);transition:opacity .35s;overflow-wrap:anywhere}
.l.on{opacity:1;color:var(--act,inherit)}.l.pl{opacity:1}
.in.nt{transition:none}.in.ret{transition:transform .6s cubic-bezier(.3,.7,.2,1)}.vp.drag{pointer-events:auto;cursor:grab;overscroll-behavior:contain;-webkit-user-select:none;user-select:none}.vp.drag:active{cursor:grabbing}
.in.mq{white-space:nowrap;padding:0}.in.mq .l{display:inline-block;padding:var(--gap,2px) 0}.in.tk{display:flex;white-space:nowrap;width:max-content;max-width:none;padding:0;left:0;right:auto}.in.tk .l{flex:none;padding:var(--gap,2px) .6em}.in.nt{transition:none}
.msg{display:flex;align-items:center;justify-content:center;width:100%;height:100%;text-align:center;opacity:.65;padding:0 var(--pad,8px);box-sizing:border-box}`;
    const LRC_MEM = new Map(), LRC_BUSY = new Map();
    const parseLrc = (txt) => {
      const out = [];
      String(txt || '').split(/\r?\n/).forEach((ln) => {
        const re = /\[(\d+):(\d+(?:[.:]\d+)?)\]/g; let m, ts = [], last = 0;
        while ((m = re.exec(ln))) { ts.push(parseInt(m[1], 10) * 60 + parseFloat(String(m[2]).replace(':', '.'))); last = re.lastIndex; }
        if (ts.length) { const t = ln.slice(last).trim(); ts.forEach((x) => out.push({ t: x, s: t })); }
      });
      return out.sort((a, b) => a.t - b.t);
    };
    const qs = (o) => Object.keys(o).filter((k) => o[k] !== undefined && o[k] !== '' && o[k] !== null).map((k) => k + '=' + encodeURIComponent(o[k])).join('&');
    const clean = (t) => String(t || '').replace(/\s*[(\[][^)\]]*(feat|ft\.|remaster|remix|live|version|edit|radio)[^)\]]*[)\]]/gi, '').replace(/\s+-\s+(remaster|live|radio edit|single|mono|stereo).*$/i, '').trim();
    async function lrcFetch(server, artist, title, album, dur) {
      const key = [server, artist, title, album, Math.round(dur) || 0].join('|');
      if (LRC_MEM.has(key)) return LRC_MEM.get(key);
      try { const v = window.localStorage.getItem('mcd2lrc:' + key); if (v) { const d = JSON.parse(v); LRC_MEM.set(key, d); return d; } } catch (e) { /* no storage */ }
      if (LRC_BUSY.has(key)) return LRC_BUSY.get(key);
      const base = (server || 'https://lrclib.net').replace(/\/+$/, '') + '/api';
      const J = async (u) => { const r = await fetch(u); if (r.status === 404) return null; if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); };
      const pick = (arr) => {
        arr = (Array.isArray(arr) ? arr : []).filter((x) => x && (x.syncedLyrics || x.plainLyrics || x.instrumental)); if (!arr.length) return null;
        const sc = (x) => (x.syncedLyrics ? 0 : 1000) + (dur && x.duration ? Math.abs(x.duration - dur) : 0);
        return arr.sort((a, b) => sc(a) - sc(b))[0];
      };
      const p = (async () => {
        let d = null; const dd = dur ? Math.round(dur) : '';
        if (artist && title) d = await J(base + '/get?' + qs({ artist_name: artist, track_name: title, album_name: album, duration: dd }));
        if (!d && artist && title) d = await J(base + '/get?' + qs({ artist_name: artist, track_name: title }));
        if (!d) d = pick(await J(base + '/search?' + qs(artist ? { track_name: title, artist_name: artist } : { q: title })));
        const ct = clean(title);
        if (!d && ct && ct !== title) d = pick(await J(base + '/search?' + qs(artist ? { track_name: ct, artist_name: artist } : { q: ct })));
        if (!d && artist) d = pick(await J(base + '/search?' + qs({ q: artist + ' ' + ct })));
        const res = d ? { synced: d.syncedLyrics || '', plain: d.plainLyrics || '', instr: !!d.instrumental } : null;
        LRC_MEM.set(key, res);
        if (res) { try { window.localStorage.setItem('mcd2lrc:' + key, JSON.stringify(res)); } catch (e) { /* storage full */ } }
        return res;
      })();
      LRC_BUSY.set(key, p); p.then(() => LRC_BUSY.delete(key), () => LRC_BUSY.delete(key));
      return p;
    }
    class BcdLyrics extends HTMLElement {
      constructor() { super(); this.attachShadow({ mode: 'open' }); this._tok = 0; this._idx = -2; }
      setConfig(c) { this._c = c || {}; this._key = null; this._build(); if (this._hass) this.hass = this._hass; }
      getCardSize() { return 3; }
      connectedCallback() { this._run(); }
      disconnectedCallback() { clearInterval(this._iv); this._iv = 0; clearTimeout(this._dt); if (this._raf) { cancelAnimationFrame(this._raf); this._raf = 0; } }
      _build() {
        const c = this._c, sr = this.shadowRoot, V = [];
        const px = (v) => (/^-?(\d+\.?\d*|\.\d+)$/.test(String(v).trim()) ? v + 'px' : String(v));
        if (c.pad !== undefined) V.push('--pad:' + px(c.pad)); if (c.gap !== undefined) V.push('--gap:' + px(c.gap));
        if (c.lineH) V.push('--lh:' + c.lineH); if (c.dim !== undefined) V.push('--dim:' + (c.dim > 1 ? c.dim / 100 : c.dim)); if (c.active) V.push('--act:' + c.active);
        sr.innerHTML = `<style>${LCSS}</style><div class="box" style="${attrEsc(V.join(';'))}"><div class="hd"></div><div class="vp"><div class="in"></div></div></div>`;
        this._hd = sr.querySelector('.hd'); this._vp = sr.querySelector('.vp'); this._in = sr.querySelector('.in');
        this._hd.style.display = c.showTitle ? '' : 'none';
        /* manual scrolling in the automatic modes: mouse wheel or dragging with a finger / mouse; after a while the text returns to the automatic position */
        const vp = this._vp;
        vp.addEventListener('wheel', (e) => {
          if (!this._canDrag()) return; e.preventDefault();
          const ax = this._axis(); this._grab(); this._move(ax === 'x' ? -(e.deltaX || e.deltaY) : -e.deltaY); this._hu = Date.now() + this._holdMs();
        }, { passive: false });
        /* touch: own touch events with preventDefault – otherwise the browser / HA app takes the gesture (page scroll, pull to refresh) */
        let tl = null;
        vp.addEventListener('touchstart', (e) => {
          if (!this._canDrag() || e.touches.length !== 1) return;
          e.preventDefault(); e.stopPropagation();
          const t = e.touches[0]; tl = this._axis() === 'x' ? t.clientX : t.clientY; this._grab(); this._hu = Infinity;
        }, { passive: false });
        vp.addEventListener('touchmove', (e) => {
          if (tl == null) return; e.preventDefault(); e.stopPropagation();
          const t = e.touches[0], p = this._axis() === 'x' ? t.clientX : t.clientY; this._move(p - tl); tl = p;
        }, { passive: false });
        const tend = () => { if (tl == null) return; tl = null; this._hu = Date.now() + this._holdMs(); };
        vp.addEventListener('touchend', tend); vp.addEventListener('touchcancel', tend);
        vp.addEventListener('pointerdown', (e) => {
          if (!this._canDrag() || e.button || e.pointerType === 'touch') return;
          const ax = this._axis(); let last = ax === 'x' ? e.clientX : e.clientY; this._grab(); this._hu = Infinity;
          try { vp.setPointerCapture(e.pointerId); } catch (er) { /* */ }
          const mv = (ev) => { const p = ax === 'x' ? ev.clientX : ev.clientY; this._move(p - last); last = p; };
          const up = () => { vp.removeEventListener('pointermove', mv); vp.removeEventListener('pointerup', up); vp.removeEventListener('pointercancel', up); this._hu = Date.now() + this._holdMs(); };
          vp.addEventListener('pointermove', mv); vp.addEventListener('pointerup', up); vp.addEventListener('pointercancel', up);
        });
      }
      set hass(hs) {
        this._hass = hs; const c = this._c || {}; if (!c || !this._in) return;
        const e = c.entity && hs && hs.states ? hs.states[c.entity] : null, a = e ? e.attributes || {} : null;
        this._e = e; this._a = a;
        let artist = a && a.media_artist, title = a && a.media_title; const album = a && a.media_album_name, dur = a ? parseFloat(a.media_duration) || 0 : 0;
        if (!artist && title && / - /.test(title)) { const i = title.indexOf(' - '); artist = title.slice(0, i).trim(); title = title.slice(i + 3).trim(); } /* internet radio: "Artist - Title" */
        const on = !!(e && title && !['off', 'unavailable', 'unknown', 'idle', 'standby'].includes(e.state));
        const key = on ? [artist, title, album, Math.round(dur)].join('|') : '';
        this._dur = dur;
        if (key !== this._key) {
          this._key = key; this._data = null; this._t0 = Date.now(); this._pf = 0;
          if (!on) { this._msg(c.idle !== undefined ? c.idle : (e ? '' : 'Pick a media_player entity')); this._hdSet(''); return; }
          this._hdSet([artist, title].filter(Boolean).join(' – '));
          this._msg(c.ld || 'Loading lyrics…');
          const tok = ++this._tok; clearTimeout(this._dt);
          this._dt = setTimeout(() => {
            lrcFetch(c.server, artist, title, album, dur).then((d) => { if (tok === this._tok) this._got(d); }, () => { if (tok === this._tok) this._msg(c.nf || 'Lyrics not found'); this._err = 1; });
          }, 350);
        } else { this._tick(); this._run(); }
      }
      /* artist – track above the lyrics: when longer than the object, it runs continuously from right to left */
      _hdSet(t) {
        const hd = this._hd; if (!hd) return;
        t = String(t || '');
        if (t === this._hdT && hd.isConnected) { this._hdFit(); return; }
        this._hdT = t; hd.classList.remove('mq'); hd.textContent = t;
        if (!t) return;
        if (!this._hdRO && window.ResizeObserver) { this._hdRO = new ResizeObserver(() => this._hdFit(true)); this._hdRO.observe(hd); }
        requestAnimationFrame(() => this._hdFit(true));
      }
      _hdFit(force) {
        const hd = this._hd, t = this._hdT; if (!hd || !t || !hd.clientWidth) return;
        const on = hd.classList.contains('mq');
        if (on && !force) return;
        hd.classList.remove('mq'); hd.textContent = t;
        if (hd.scrollWidth <= hd.clientWidth + 1) return;
        const wrap = document.createElement('span'); wrap.className = 'mqi';
        const a = document.createElement('span'); a.textContent = t; const b = document.createElement('span'); b.textContent = t;
        wrap.append(a, b); hd.textContent = ''; hd.append(wrap); hd.classList.add('mq');
        const w = a.getBoundingClientRect().width; /* one text length including the gap after it – a shift by exactly this length continues without a jump */
        hd.style.setProperty('--mqw', w + 'px'); hd.style.setProperty('--mqd', Math.max(4, w / 40) + 's'); /* ~40 px za sekundu */
      }
      _msg(t) { this._data = null; this._idx = -2; this._vp.className = 'vp'; this._in.className = 'in'; this._in.style.transform = ''; this._in.replaceChildren(); this._in.style.cssText = ''; this._vp.style.webkitMaskImage = this._vp.style.maskImage = ''; this._vp.style.touchAction = ''; this._hu = 0; const d = document.createElement('div'); d.className = 'msg'; d.textContent = t || ''; this._vp.replaceChildren(d); this._vp.append(this._in); this._run(); }
      _got(d) {
        const c = this._c; const mode = c.mode || 'sync';
        if (!d) return this._msg(c.nf || 'Lyrics not found');
        if (d.instr && !d.plain && !d.synced) return this._msg(c.instr || '♪ Instrumental track');
        const lines = parseLrc(d.synced);
        const sync = lines.length >= 2 && mode !== 'auto' && mode !== 'manual';
        const hz = mode === 'marq' || mode === 'tick'; /* horizontal scrolling from right to left */
        const plain = d.plain || (lines.length ? lines.map((x) => x.s).join('\n') : '');
        if (!sync && !plain) return this._msg(c.nf || 'Lyrics not found');
        const vp = this._vp, inn = this._in; vp.replaceChildren(inn); inn.replaceChildren(); inn.style.transform = ''; this._idx = -2;
        const mk = (t, cls) => { const x = document.createElement('div'); x.className = 'l' + (cls ? ' ' + cls : ''); x.textContent = t || ' '; return x; };
        const F = c.fade !== undefined ? c.fade : (mode === 'line' ? 0 : 28), fp = /^-?[\d.]+$/.test(String(F)) ? F + 'px' : F;
        vp.style.webkitMaskImage = vp.style.maskImage = parseFloat(F) > 0 && mode !== 'manual' ? `linear-gradient(${hz ? 'to right' : 'to bottom'},transparent,#000 ${fp},#000 calc(100% - ${fp}),transparent)` : '';
        if (hz) {
          vp.className = 'vp one'; this._idx = -2;
          if (mode === 'marq' && sync) { this._data = { kind: 'marq', lines, el: mk('', 'on') }; inn.className = 'in mq'; inn.append(this._data.el); }
          else {
            inn.className = 'in tk'; const els = [];
            if (sync) lines.forEach((x) => { const el = mk(x.s); els.push(el); inn.append(el); }); else plain.split(/\r?\n/).filter((t) => t.trim()).forEach((t) => { const el = mk(t, 'pl'); els.push(el); inn.append(el); });
            this._data = { kind: 'tick', lines: sync ? lines : null, els };
          }
        } else if (sync) { this._data = { kind: mode === 'line' ? 'line' : 'sync', lines, els: [] }; if (mode === 'line') { vp.className = 'vp one'; inn.className = 'in'; this._data.el = mk('', 'on'); inn.append(this._data.el); } else { vp.className = 'vp'; inn.className = 'in sm'; lines.forEach((x) => { const el = mk(x.s); this._data.els.push(el); inn.append(el); }); } }
        else {
          const arr = plain.split(/\r?\n/); arr.forEach((t) => inn.append(mk(t, 'pl')));
          if (mode === 'manual') { this._data = { kind: 'manual' }; vp.className = 'vp man'; inn.className = 'in'; }
          else { this._data = { kind: 'auto' }; vp.className = 'vp'; inn.className = 'in'; }
        }
        this._hu = 0; vp.classList.toggle('drag', this._canDrag()); vp.style.touchAction = this._canDrag() ? (this._axis() === 'x' ? 'pan-y' : 'none') : '';
        this._tick(); this._run();
      }
      _holdMs() { const v = parseFloat((this._c || {}).hold); return isNaN(v) ? 5000 : Math.max(0, v) * 1000; }
      _axis() { const k = this._data && this._data.kind; return k === 'tick' || k === 'marq' ? 'x' : 'y'; }
      _canDrag() { const d = this._data; return !!(d && ['sync', 'auto', 'tick', 'marq'].includes(d.kind) && this._holdMs() > 0); }
      _grab() { if (!(this._hu > Date.now())) this._ap = this._cur || 0; this._in.classList.remove('ret'); this._in.classList.add('nt'); }
      _move(dl) {
        const vp = this._vp, inn = this._in, ax = this._axis(); let lo, hi;
        if (ax === 'x') { const W = vp.clientWidth, w = this._data.kind === 'marq' ? (this._data.w || inn.scrollWidth) : inn.scrollWidth; lo = -w; hi = W; }
        else { const H = vp.clientHeight; lo = Math.min(0, H - inn.offsetHeight) - H / 2; hi = H / 2; }
        this._ap = Math.max(lo, Math.min(hi, (this._ap || 0) + dl));
        this._cur = this._ap; inn.style.transform = `translate${ax === 'x' ? 'X' : 'Y'}(${this._ap.toFixed(1)}px)`;
      }
      /* sets the offset from the automatic mode; during manual scrolling it holds the position, after the time elapses it smoothly returns */
      _tr(ax, v) {
        const inn = this._in; let use = v;
        if (this._hu && Date.now() < this._hu) use = this._ap;
        else if (this._hu) { this._hu = 0; inn.classList.remove('nt'); inn.classList.add('ret'); clearTimeout(this._rt); this._rt = setTimeout(() => { if (this._in) this._in.classList.remove('ret'); }, 700); }
        this._cur = use; inn.style.transform = `translate${ax === 'x' ? 'X' : 'Y'}(${use.toFixed(1)}px)`;
      }
      _pos() {
        const a = this._a, e = this._e; if (!a) return 0; let p = parseFloat(a.media_position);
        if (isNaN(p)) { /* the player (e.g. internet radio) does not send the time: the time is counted from the track change */
          if (e && e.state === 'playing') { if (!this._t0) this._t0 = Date.now(); p = (Date.now() - this._t0) / 1000; this._pf = p; } else p = this._pf || 0;
        } else if (e && e.state === 'playing' && a.media_position_updated_at) { const t = Date.parse(a.media_position_updated_at); if (!isNaN(t)) p += Math.max(0, (Date.now() - t) / 1000); }
        return p + (parseFloat((this._c || {}).offset) || 0);
      }
      _run() {
        const d = this._data, need = !!(d && d.kind !== 'manual' && this.isConnected);
        const CONT = ['marq', 'tick', 'auto'], cont = need && CONT.includes(d.kind) && !!this._e && this._e.state === 'playing';
        /* smooth kinds (running text, scrolling) are redrawn on every frame, the others only 3× per second */
        if (need && !cont) { if (!this._iv) this._iv = setInterval(() => this._tick(), 300); } else if (this._iv) { clearInterval(this._iv); this._iv = 0; }
        if (cont && !this._raf) {
          const f = () => { this._raf = 0; if (!this.isConnected || !this._data) return; this._tick(); const dd = this._data; if (dd && CONT.includes(dd.kind) && this._e && this._e.state === 'playing') this._raf = requestAnimationFrame(f); else this._run(); };
          this._raf = requestAnimationFrame(f);
        } else if (!cont && this._raf) { cancelAnimationFrame(this._raf); this._raf = 0; }
      }
      _tick() {
        const d = this._data; if (!d || !this._in) return; const vp = this._vp, inn = this._in, p = this._pos();
        if (d.kind === 'sync' || d.kind === 'line') {
          let i = -1; for (let k = 0; k < d.lines.length; k++) { if (d.lines[k].t <= p) i = k; else break; }
          if (d.kind === 'line') { const t = i >= 0 ? d.lines[i].s : ''; if (i !== this._idx) { this._idx = i; d.el.textContent = t || ' '; } return; }
          if (i !== this._idx) { if (this._idx >= 0 && d.els[this._idx]) d.els[this._idx].classList.remove('on'); if (i >= 0) d.els[i].classList.add('on'); this._idx = i; this._last = 0; }
          const el = i >= 0 ? d.els[i] : d.els[0]; if (!el) return;
          const y = el.offsetTop + el.offsetHeight / 2, ty = Math.round(vp.clientHeight / 2 - y);
          this._tr('y', ty);
        } else if (d.kind === 'marq') {
          let i = -1; for (let k = 0; k < d.lines.length; k++) { if (d.lines[k].t <= p) i = k; else break; }
          const W = vp.clientWidth;
          if (i !== this._idx) { this._idx = i; inn.classList.add('nt'); d.el.textContent = i >= 0 ? d.lines[i].s : ''; d.w = d.el.offsetWidth; inn.style.transform = `translateX(${W}px)`; void inn.offsetWidth; inn.classList.remove('nt'); }
          if (i < 0) return;
          const t0 = d.lines[i].t, t1 = i + 1 < d.lines.length ? d.lines[i + 1].t : t0 + 6, fr = Math.max(0, Math.min(1, (p - t0) / Math.max(1, (t1 - t0) * 0.92)));
          this._tr('x', W - (W + d.w) * fr);
        } else if (d.kind === 'tick') {
          const W = vp.clientWidth, sp = parseFloat(this._c.speed); let x;
          if (d.lines && !(sp > 0)) {
            let i = -1; for (let k = 0; k < d.lines.length; k++) { if (d.lines[k].t <= p) i = k; else break; }
            if (i !== this._idx) { if (this._idx >= 0 && d.els[this._idx]) d.els[this._idx].classList.remove('on'); if (i >= 0) d.els[i].classList.add('on'); this._idx = i; }
            const j = Math.max(0, i), el = d.els[j]; if (!el) return;
            const t0 = d.lines[j].t, t1 = j + 1 < d.lines.length ? d.lines[j + 1].t : t0 + 6, fr = i < 0 ? 0 : Math.max(0, Math.min(1, (p - t0) / Math.max(1, t1 - t0)));
            x = W * 0.3 - (el.offsetLeft + fr * el.offsetWidth);
          } else {
            const tw = inn.scrollWidth, dur = this._dur; x = sp > 0 ? W - p * sp : (dur > 0 ? W - (p / dur) * (W + tw) : W - p * 40);
          }
          this._tr('x', x);
        } else if (d.kind === 'auto') {
          const range = Math.max(0, inn.offsetHeight - vp.clientHeight), c = this._c, sp = parseFloat(c.speed);
          const dur = this._dur; let y = sp > 0 ? p * sp : (dur > 0 ? (p / dur) * range : p * 20);
          y = Math.max(0, Math.min(range, y)); this._tr('y', -y);
        }
      }
    }
    customElements.define('mcd2-lyrics', BcdLyrics);
  }

  /* ═════════════ media browser (custom:mcd2-media) – Music Assistant library + media_player.browse_media; play / add to queue ═════════════ */
  if (!customElements.get('mcd2-media')) {
    const MCSS = `:host{display:block;width:100%;height:100%;pointer-events:none}
.box{position:relative;width:100%;height:100%;box-sizing:border-box;display:flex;flex-direction:column;overflow:hidden;color:inherit;font:inherit;pointer-events:auto;padding:var(--pad,8px);gap:var(--gap,6px)}
.tabs{flex:none;display:flex;gap:4px;overflow-x:auto;scrollbar-width:none;padding-bottom:2px}.tabs::-webkit-scrollbar{display:none}
.tab{flex:none;border:0;cursor:pointer;font:inherit;font-size:.9em;color:inherit;background:var(--tbg,rgba(128,128,128,.2));padding:5px 12px;border-radius:999px;opacity:.85;display:flex;align-items:center;gap:5px;white-space:nowrap}
.tab.on{background:var(--acc,var(--primary-color,#03a9f4));color:#fff;opacity:1}
.bar{flex:none;display:flex;align-items:center;gap:6px;min-height:30px}
.bar button{flex:none;border:0;cursor:pointer;background:transparent;color:inherit;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;padding:0}
.bar button:hover{background:var(--hov,rgba(128,128,128,.22))}
.ttl{flex:0 1 auto;max-width:40%;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600}
.vw{flex:none}
.srch{flex:1 1 auto;min-width:60px;max-width:var(--sw,none);margin-left:auto;font:inherit;font-size:.95em;color:inherit;background:rgba(128,128,128,.2);border:0;border-radius:999px;padding:6px 12px;outline:none}
.srch::placeholder{color:inherit;opacity:.55}
.list.g-small{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--smw,180px),1fr));gap:4px;align-content:start;grid-auto-rows:max-content}
.g-small .row{min-height:0}.g-small .im{width:var(--thumb,32px);height:var(--thumb,32px)}.g-small .ab{width:26px;height:26px}.g-small .chev{display:none}
.list.g-large{display:grid;grid-template-columns:repeat(auto-fill,var(--tile,110px));justify-content:space-evenly;gap:10px;align-content:start;grid-auto-rows:max-content}
.row.tile{flex-direction:column;align-items:stretch;gap:4px;padding:4px;position:relative;min-height:0}
.tile .im{width:var(--tile,110px);height:var(--tile,110px)}.tile .im ha-icon{--mdc-icon-size:36px}
.tile .tx{flex:none;width:100%;text-align:center}.tile .t1{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.tile .t2{white-space:nowrap}
.tile .acts{position:absolute;top:8px;right:8px;display:flex;gap:4px}.tile .ab{width:28px;height:28px;background:rgba(0,0,0,.55);color:#fff}
.list{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;touch-action:pan-y;overscroll-behavior:contain;scrollbar-width:thin}
.row{display:flex;align-items:center;gap:10px;min-height:var(--rowh,48px);box-sizing:border-box;padding:4px 6px;border-radius:8px;cursor:pointer;background:var(--rbg,transparent);transition:background .15s}
.row:hover{background:var(--hov,rgba(128,128,128,.22))}.row.ok{background:var(--acc,var(--primary-color,#03a9f4));color:#fff}
.im{flex:none;width:var(--thumb,40px);height:var(--thumb,40px);border-radius:var(--tr,6px);background:rgba(128,128,128,.25) center/cover no-repeat;display:flex;align-items:center;justify-content:center;overflow:hidden}
.tx{flex:1;min-width:0}.t1{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.t2{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:.8em;opacity:var(--sub,.65)}
.ab{flex:none;border:0;cursor:pointer;background:transparent;color:inherit;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;padding:0}
.ab:hover{background:rgba(128,128,128,.3);color:var(--acc,var(--primary-color,#03a9f4))}
.chev{flex:none;opacity:.6;display:flex}
.msg{display:flex;align-items:center;justify-content:center;text-align:center;opacity:.65;padding:16px 8px;box-sizing:border-box}.msg.err{color:var(--error-color,#f44);opacity:.9}
ha-icon{--mdc-icon-size:20px;display:flex}`;
    const MD_TABS = [['playlist', 'Playlists', 'playlists', 'mdi:playlist-music'], ['album', 'Albums', 'albums', 'mdi:album'], ['artist', 'Artists', 'artists', 'mdi:account-music'], ['track', 'Tracks', 'tracks', 'mdi:music-note'], ['radio', 'Radio', 'radio', 'mdi:radio'], ['browse', 'Browse', '', 'mdi:folder-music']];
    const mdPx = (v) => (/^-?(\d+\.?\d*|\.\d+)$/.test(String(v).trim()) ? v + 'px' : String(v));
    class McdMedia extends HTMLElement {
      constructor() { super(); this.attachShadow({ mode: 'open' }); this._tab = ''; this._stack = []; this._items = null; this._raw = null; this._q = ''; this._tok = 0; this._busy = false; this._err = ''; this._title = ''; }
      setConfig(c) {
        this._c = c || {};
        const k = JSON.stringify([c.entity, c.tabs, c.start, c.entry, c.order, c.limit]);
        if (k !== this._ck) { this._ck = k; this._started = false; this._stack = []; this._items = null; this._raw = null; this._q = ''; this._tab = ''; }
        this._build(); if (this._hass) this.hass = this._hass; else this._draw();
      }
      getCardSize() { return 4; }
      set hass(hs) { this._hass = hs; if (!this._started && this._el) this._start(); }
      get hass() { return this._hass; }
      _tabs() { const c = this._c || {}, want = String(c.tabs || '').split(',').map((x) => x.trim()).filter(Boolean); const l = MD_TABS.filter((t) => !want.length || want.includes(t[0])); return l.length ? l : MD_TABS; }
      _build() {
        const c = this._c, sr = this.shadowRoot, V = [];
        if (c.rowH !== undefined) V.push('--rowh:' + mdPx(c.rowH)); if (c.thumb !== undefined) V.push('--thumb:' + mdPx(c.thumb)); if (c.thumbR !== undefined) V.push('--tr:' + mdPx(c.thumbR));
        if (c.gap !== undefined) V.push('--gap:' + mdPx(c.gap)); if (c.pad !== undefined) V.push('--pad:' + mdPx(c.pad));
        if (c.acc) V.push('--acc:' + c.acc); if (c.rbg) V.push('--rbg:' + c.rbg); if (c.hov) V.push('--hov:' + c.hov); if (c.tbg) V.push('--tbg:' + c.tbg);
        if (c.sub !== undefined) V.push('--sub:' + (c.sub > 1 ? c.sub / 100 : c.sub));
        if (c.tile !== undefined) V.push('--tile:' + mdPx(c.tile)); if (c.smallW !== undefined) V.push('--smw:' + mdPx(c.smallW)); if (c.searchW !== undefined) V.push('--sw:' + mdPx(c.searchW));
        sr.innerHTML = `<style>${MCSS}</style><div class="box" style="${attrEsc(V.join(';'))}"><div class="tabs"></div><div class="bar"><button class="bk" title="Back"><ha-icon icon="mdi:arrow-left"></ha-icon></button><div class="ttl"></div><input class="srch" type="search" autocomplete="off" spellcheck="false"><button class="vw"><ha-icon></ha-icon></button><button class="rf" title="Reload"><ha-icon icon="mdi:refresh"></ha-icon></button></div><div class="list"></div></div>`;
        const q = (x) => sr.querySelector(x);
        this._el = { tabs: q('.tabs'), bar: q('.bar'), bk: q('.bk'), ttl: q('.ttl'), srch: q('.srch'), vw: q('.vw'), rf: q('.rf'), list: q('.list') };
        const E = this._el;
        E.srch.placeholder = c.ph || 'Search…';
        E.bk.addEventListener('click', () => this._back());
        E.rf.addEventListener('click', () => this._load());
        E.srch.addEventListener('input', () => { clearTimeout(this._qt); this._qt = setTimeout(() => { this._q = E.srch.value; if (this._remote()) this._load(); else this._draw(); }, 400); });
        E.srch.addEventListener('keydown', (e) => e.stopPropagation());
        E.tabs.style.display = c.tabsOff ? 'none' : '';
        E.srch.style.display = c.search === false ? 'none' : '';
        E.vw.style.display = c.viewBtn === false ? 'none' : '';
        /* view: rows / small icons / large icons; a choice made with the button is remembered in this browser (valid while the default view of the object stays the same) */
        const dv = c.view || 'rows', key = 'mcdmv:' + (c.oid || ''); let v = dv;
        try { const st = JSON.parse(localStorage.getItem(key) || 'null'); if (st && st.d === dv && ['rows', 'small', 'large'].includes(st.v)) v = st.v; } catch (e) { /* */ }
        this._view = v;
        E.vw.addEventListener('click', () => { const nx = { rows: 'small', small: 'large', large: 'rows' }[this._view] || 'rows'; this._view = nx; if (c.oid) { try { localStorage.setItem(key, JSON.stringify({ d: dv, v: nx })); } catch (e) { /* */ } } this._draw(); });
      }
      _remote() { return !this._stack.length && this._tab !== 'browse'; }
      _start() {
        if (!this._hass || !this._c) return;
        this._started = true;
        const tl = this._tabs(), st = String(this._c.start || '');
        this._tab = (tl.find((t) => t[0] === st) || tl[0])[0];
        this._load();
      }
      async _svc(domain, service, data) {
        const r = await this._hass.callWS({ type: 'call_service', domain, service, service_data: data, return_response: true });
        return (r && r.response) || {};
      }
      async _entry() {
        if (this._c.entry) return this._c.entry; if (this._entryId) return this._entryId;
        const r = await this._hass.callWS({ type: 'config_entries/get', domain: 'music_assistant' });
        const e = Array.isArray(r) && (r.find((x) => x.state === 'loaded') || r[0]);
        if (!e) throw new Error('Music Assistant is not set up (or set its config entry ID in the object).');
        return (this._entryId = e.entry_id);
      }
      _img(v) { let p = v && typeof v === 'object' ? (v.path || v.url || '') : v; if (!p || typeof p !== 'string') return ''; if (/^\//.test(p) && this._hass && typeof this._hass.hassUrl === 'function') p = this._hass.hassUrl(p); return p; }
      async _ma() {
        const c = this._c, eid = await this._entry(), t = MD_TABS.find((x) => x[0] === this._tab), lim = parseInt(c.limit, 10) || 100, q = this._q.trim();
        let list;
        if (q) { const r = await this._svc('music_assistant', 'search', { config_entry_id: eid, name: q, media_type: [t[0]], limit: lim }); list = r[t[2]] || []; }
        else { const r = await this._svc('music_assistant', 'get_library', { config_entry_id: eid, media_type: t[0], limit: lim, order_by: c.order || 'name' }); list = r.items || []; }
        const exp = ['playlist', 'album', 'artist'].includes(t[0]);
        return list.map((i) => {
          const ar = Array.isArray(i.artists) ? i.artists.map((a) => (a && a.name) || a).join(', ') : (i.artist || ''), al = i.album && (i.album.name || (typeof i.album === 'string' ? i.album : ''));
          return { title: i.name || i.title || '', sub: [ar, al, i.year].filter(Boolean).join(' • '), id: i.uri || i.media_id || '', type: i.media_type || t[0], play: !!(i.uri || i.media_id), open: exp, img: this._img(i.image), src: 'ma' };
        });
      }
      async _browse() {
        const c = this._c; if (!c.entity) throw new Error('Choose a media_player entity.');
        const top = this._stack[this._stack.length - 1], msg = { type: 'media_player/browse_media', entity_id: c.entity };
        if (top) { msg.media_content_id = top.id; if (top.type) msg.media_content_type = top.type; }
        const r = await this._hass.callWS(msg);
        this._title = top ? (r && r.title) || top.title : '';
        return ((r && r.children) || []).map((i) => ({ title: i.title || '', sub: String(i.media_class || '').replace(/_/g, ' '), id: i.media_content_id, type: i.media_content_type, play: !!i.can_play, open: !!i.can_expand, img: this._img(i.thumbnail), src: 'browse' }));
      }
      async _load() {
        const tok = ++this._tok; if (!this._hass || !this._c) return;
        this._busy = true; this._err = ''; this._draw();
        try {
          const items = this._remote() ? await this._ma() : await this._browse();
          if (tok !== this._tok) return;
          this._raw = items;
        } catch (e) { if (tok !== this._tok) return; this._raw = []; this._err = (e && (e.message || e.error || e.code)) || String(e) || 'Error'; }
        this._busy = false; this._draw();
      }
      _open(it) { this._stack.push({ id: it.id, type: it.type, title: it.title }); this._q = ''; this._el.srch.value = ''; this._title = it.title; this._load(); }
      _back() { if (!this._stack.length) return; this._stack.pop(); this._q = ''; this._el.srch.value = ''; this._load(); }
      _go(tab) { if (this._tab === tab && !this._stack.length) return; this._tab = tab; this._stack = []; this._q = ''; this._el.srch.value = ''; this._title = ''; this._load(); }
      _play(it, how) {
        const hs = this._hass, e = this._c.entity;
        if (!e) { this._err = 'Choose a media_player entity.'; this._draw(); return; }
        if (it.src === 'ma') hs.callService('music_assistant', 'play_media', { media_id: it.id, media_type: it.type, enqueue: how === 'add' ? 'add' : 'replace' }, { entity_id: e });
        else { const d = { media_content_id: it.id, media_content_type: it.type || 'music' }; if (how === 'add') d.enqueue = 'add'; hs.callService('media_player', 'play_media', d, { entity_id: e }); }
        this._fl = it.id; this._draw(); clearTimeout(this._flT); this._flT = setTimeout(() => { this._fl = null; this._draw(); }, 700);
      }
      _draw() {
        const E = this._el, c = this._c; if (!E) return;
        const tl = this._tabs(); E.tabs.replaceChildren(...tl.map((t) => { const b = document.createElement('button'); b.className = 'tab' + (t[0] === this._tab && !this._stack.length ? ' on' : (t[0] === this._tab ? ' on' : '')); b.innerHTML = '<ha-icon icon="' + t[3] + '"></ha-icon>'; b.append(t[1]); b.addEventListener('click', () => this._go(t[0])); return b; }));
        const deep = this._stack.length > 0; E.bk.style.display = deep ? '' : 'none'; E.ttl.style.display = deep ? '' : 'none'; E.ttl.textContent = this._title || '';
        const view = this._view || 'rows', big = view === 'large';
        { const NX = { rows: ['small', 'mdi:view-comfy', 'Switch to small icons'], small: ['large', 'mdi:view-grid', 'Switch to large icons'], large: ['rows', 'mdi:view-list', 'Switch to rows'] }[view]; E.vw.title = NX[2]; E.vw.querySelector('ha-icon').setAttribute('icon', NX[1]); }
        E.list.className = 'list' + (view === 'small' ? ' g-small' : big ? ' g-large' : '');
        let items = this._raw;
        if (items && !this._remote() && this._q.trim()) { const q = this._q.trim().toLowerCase(); items = items.filter((i) => (i.title + ' ' + i.sub).toLowerCase().includes(q)); }
        const L = E.list, rows = [];
        const msg = (t, cls) => { const d = document.createElement('div'); d.className = 'msg' + (cls ? ' ' + cls : ''); d.textContent = t; return d; };
        if (this._err) rows.push(msg(this._err, 'err'));
        else if (this._busy && !items) rows.push(msg(c.ld || 'Loading…'));
        else if (items && !items.length) rows.push(msg(this._busy ? (c.ld || 'Loading…') : (c.empty || 'Nothing found')));
        else if (items) items.forEach((it) => {
          const r = document.createElement('div'); r.className = 'row' + (big ? ' tile' : '') + (this._fl && this._fl === it.id ? ' ok' : '');
          if (!c.noThumb || big) { const im = document.createElement('div'); im.className = 'im'; if (it.img) im.style.backgroundImage = 'url("' + String(it.img).replace(/"/g, '%22') + '")'; else im.innerHTML = '<ha-icon icon="' + (it.open ? 'mdi:folder-music' : 'mdi:music-note') + '"></ha-icon>'; r.append(im); }
          const tx = document.createElement('div'); tx.className = 'tx'; const t1 = document.createElement('div'); t1.className = 't1'; t1.textContent = it.title; tx.append(t1);
          if (it.sub) { const t2 = document.createElement('div'); t2.className = 't2'; t2.textContent = it.sub; tx.append(t2); }
          r.append(tx);
          const acts = big ? document.createElement('div') : r; if (big) acts.className = 'acts';
          const bt = (icon, title, how) => { const b = document.createElement('button'); b.className = 'ab'; b.title = title; b.innerHTML = '<ha-icon icon="' + icon + '"></ha-icon>'; b.addEventListener('click', (e) => { e.stopPropagation(); this._play(it, how); }); acts.append(b); };
          if (it.play && c.btns !== 'none') { bt('mdi:play', 'Play', 'play'); if (c.btns !== 'play') bt('mdi:playlist-plus', 'Add to queue', 'add'); }
          if (big && acts.childNodes.length) r.append(acts);
          if (it.open && !big) { const ch = document.createElement('div'); ch.className = 'chev'; ch.innerHTML = '<ha-icon icon="mdi:chevron-right"></ha-icon>'; r.append(ch); }
          r.addEventListener('click', () => { if (it.open) this._open(it); else if (it.play) this._play(it, c.tap === 'add' ? 'add' : 'play'); });
          rows.push(r);
        });
        L.replaceChildren(...rows);
      }
    }
    customElements.define('mcd2-media', McdMedia);
  }

  /* ═════════════ view switcher (custom:mcd2-pager) – dots or tabs ═════════════ */
  if (!customElements.get('mcd2-pager')) {
    const pxv = (v, d) => { const s = String(v == null ? '' : v).trim(); if (!s) return d; return /^-?\d+(\.\d+)?$/.test(s) ? s + 'px' : s; };
    class McdPager extends HTMLElement {
      constructor() { super(); this.attachShadow({ mode: 'open' }); }
      setConfig(c) { this._c = c || {}; this._build(); }
      set hass(h) { this._hass = h; }
      getCardSize() { return 1; }
      _build() {
        const c = this._c, tabs = c.style === 'tabs' || c.style === 'icons' || c.style === 'both', col = c.color || 'rgba(255, 255, 255, 0.45)', act = c.active_color || 'rgba(255, 255, 255, 1)';
        const gap = pxv(c.gap, tabs ? '4px' : '8px'), size = pxv(c.size, tabs ? '13px' : '8px');
        const css = `:host{display:block;width:100%;height:100%}
.w{display:flex;align-items:center;justify-content:center;gap:${gap};width:100%;height:100%;box-sizing:border-box}
.d{flex:none;width:${size};height:${size};border-radius:50%;background:${col};cursor:pointer;pointer-events:auto;transition:background .2s,transform .2s}
.d.on{background:${act};transform:scale(1.25)}
.t{flex:0 1 auto;display:flex;align-items:center;justify-content:center;gap:4px;min-width:0;height:100%;padding:0 10px;box-sizing:border-box;cursor:pointer;pointer-events:auto;color:${col};font-size:${size};${c.font ? 'font-family:' + c.font + ';' : ''}font-weight:500;border-radius:${pxv(c.radius, '999px')};background:${c.bg || 'transparent'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:background .2s,color .2s;-webkit-tap-highlight-color:transparent;user-select:none}
.t.on{color:${act};background:${c.active_bg || 'rgba(255, 255, 255, 0.18)'}}
.t ha-icon{--mdc-icon-size:calc(${size} * 1.4);display:flex;flex:none}
.t{${Object.entries(c.text || {}).map(([k, v]) => k + ':' + v).join(';')}}`;
        const views = Array.isArray(c.views) ? c.views : [];
        this.shadowRoot.innerHTML = `<style>${css.replace(/</g, '')}</style><div class="w"></div>`;
        const w = this.shadowRoot.querySelector('.w');
        views.forEach((v) => {
          const on = v.id === (c.active || 'main');
          const el = document.createElement('div');
          if (tabs) {
            el.className = 't' + (on ? ' on' : '');
            if (c.style === 'icons' || c.style === 'both') {
              /* view icon (set in the views bar in the editor); without an icon the view number */
              const n = views.indexOf(v) + 1, i = document.createElement('ha-icon');
              i.setAttribute('icon', v.icon || (n <= 9 ? `mdi:numeric-${n}-circle-outline` : 'mdi:circle-outline'));
              el.append(i); el.title = v.name;
              if (c.style === 'both') { const sp = document.createElement('span'); sp.textContent = v.name; sp.style.cssText = 'overflow:hidden;text-overflow:ellipsis'; el.append(sp); }
            } else el.textContent = v.name;
          } else { el.className = 'd' + (on ? ' on' : ''); el.title = v.name; }
          el.addEventListener('click', (e) => { e.stopPropagation(); this.dispatchEvent(new CustomEvent('mc-view', { detail: { page: v.id }, bubbles: true, composed: true })); });
          w.append(el);
        });
      }
    }
    customElements.define('mcd2-pager', McdPager);
  }

  /* ═════════════ built-in select (custom:mcd2-select) – a dropdown list without dependencies ═════════════ */
  if (!customElements.get('mcd2-select')) {
    const SCSS = `:host{display:block;width:100%;height:100%}
.fld{display:flex;align-items:center;gap:8px;box-sizing:border-box;width:100%;height:100%;cursor:pointer;user-select:none;-webkit-user-select:none;pointer-events:auto;outline:none;overflow:hidden;-webkit-tap-highlight-color:transparent;padding:0 12px}
.fld:focus-visible{box-shadow:inset 0 0 0 2px rgba(3,169,244,.7)}
.val{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
ha-icon.arr{flex:none;display:flex;--mdc-icon-size:20px;opacity:.75;transition:transform .18s ease}
.fld.open ha-icon.arr{transform:rotate(180deg)}.fld.norot.open ha-icon.arr{transform:none}`;
    const PCSS = `.pop{box-sizing:border-box;display:flex;scrollbar-width:none;-ms-overflow-style:none}.pop::-webkit-scrollbar{display:none;width:0;height:0}
.it{display:flex;align-items:center;justify-content:var(--ijc,flex-start);box-sizing:border-box;flex:none;cursor:pointer;white-space:nowrap;padding:var(--ipad);min-height:var(--ih)}
.it:hover{background:var(--hov)}.it.sel{background:var(--selbg);color:var(--selcolor,inherit)}`;
    const ARROW = { down: 'mdi:chevron-down', up: 'mdi:chevron-up', right: 'mdi:chevron-right', left: 'mdi:chevron-left' };
    const px = (v) => (/^-?(\d+\.?\d*|\.\d+)$/.test(String(v).trim()) ? v + 'px' : String(v));
    class BcdSelect extends HTMLElement {
      constructor() { super(); this.attachShadow({ mode: 'open' }); this._open = false; this._pop = null; this._local = null; }
      setConfig(c) { this._c = c || {}; if (this._c.sid && !this._c.entity && this._local === null && SEL_STORE[this._c.sid] !== undefined) this._local = SEL_STORE[this._c.sid]; this._build(); this._update(); if (this._c.open) { this._hide(); this._show(true); } else if (this._pop) this._hide(); }
      set hass(hs) { this._hass = hs; this._update(); }
      getCardSize() { return 1; }
      connectedCallback() { if (this._c && this._c.open && !this._pop) this._show(true); }
      disconnectedCallback() { this._hide(); }
      _build() {
        const c = this._c, sr = this.shadowRoot;
        sr.innerHTML = `<style>${SCSS}</style><div class="fld" tabindex="0" role="combobox" aria-haspopup="listbox"><span class="val"></span><ha-icon class="arr"></ha-icon></div>`;
        const f = this._f = sr.querySelector('.fld'); this._v = sr.querySelector('.val'); this._a = sr.querySelector('.arr');
        const dir = c.dir || 'down';
        if (c.pad) f.style.padding = '0 ' + px(c.pad);
        this._v.style.textAlign = { 'flex-start': 'left', center: 'center', 'flex-end': 'right' }[c.align] || 'left';
        if (c.arrow === false) this._a.style.display = 'none';
        this._a.setAttribute('icon', c.icon || ARROW[dir] || ARROW.down);
        if (c.arrowSize) this._a.style.setProperty('--mdc-icon-size', px(c.arrowSize));
        if (c.arrowColor) { this._a.style.color = c.arrowColor; this._a.style.opacity = '1'; }
        if (c.noRotate) f.classList.add('norot');
        f.addEventListener('click', (e) => { e.stopPropagation(); if (this._c.open) return; if (this._pop) this._hide(); else this._show(false); });
        f.addEventListener('keydown', (e) => {
          const k = e.key;
          if (k === 'Enter' || k === ' ') { e.preventDefault(); if (this._pop) this._hide(); else this._show(false); }
          else if (k === 'Escape') this._hide();
          else if (k === 'ArrowDown' || k === 'ArrowUp') { e.preventDefault(); const l = this._opts(), i = l.indexOf(this._cur()); const n = l[Math.max(0, Math.min(l.length - 1, i < 0 ? 0 : i + (k === 'ArrowDown' ? 1 : -1)))]; if (n !== undefined) this._pick(n, true); }
        });
      }
      _st() { const c = this._c, hs = this._hass; return c.entity && hs && hs.states ? hs.states[c.entity] : null; }
      _pairs() { return (this._ap = selAutoList(this._c.auto, this._hass)); }
      _opts() {
        const c = this._c, st = this._st();
        if (c.auto) return this._pairs().map((p) => p[0]);
        if (Array.isArray(c.options) && c.options.length) return c.options.map(String);
        const eo = this._eo();
        if (eo.length) return eo;
        return Array.isArray(c.labels) ? c.labels.map(String) : [];
      }
      _eo() { const st = this._st(), a = st && st.attributes, cl = this._c.entity && /^climate\./.test(this._c.entity); return a && Array.isArray(cl ? a.hvac_modes : a.options) ? (cl ? a.hvac_modes : a.options).map(String) : []; }
      _cur() {
        const st = this._st(), c = this._c;
        if (c.auto) { /* automatic list: the stored choice if it is still in the list, else the first entity (or nothing) */
          const o = this._opts(); if (!o.length) return null;
          if (this._local !== null && o.includes(this._local)) return this._local;
          return c.auto.def === 'none' ? null : o[0];
        }
        if (c.def === 'first' && c.sid && !c.entity) { const o = this._opts(); if (!o.length) return null; return this._local !== null && o.includes(this._local) ? this._local : o[0]; }
        if (this._local !== null) return this._local;
        if (st && !['unknown', 'unavailable', ''].includes(String(st.state))) return String(st.state);
        return null;
      }
      _label(v) {
        if (this._c.auto) { const p = (this._ap || this._pairs()).find((x) => x[0] === v); return p ? String(p[1]) : String(v); }
        const n = this._c.names; if (n && n[v] !== undefined) return String(n[v]);
        const lb = this._c.labels; if (Array.isArray(lb) && !(Array.isArray(this._c.options) && this._c.options.length)) { const i = this._eo().indexOf(String(v)); if (i >= 0 && lb[i] !== undefined && String(lb[i]) !== '') return String(lb[i]); }
        return String(v);
      }
      _update() {
        if (!this._v) return;
        const st = this._st(); if (st && this._local !== null && String(st.state) === this._local) this._local = null;
        const cur = this._cur();
        const co = this._c.auto ? null : Array.isArray(this._c.options) && this._c.options.length ? this._c.options.map(String) : (Array.isArray(this._c.labels) && this._c.labels.length && !this._eo().length ? this._c.labels.map(String) : null);
        this._v.textContent = cur !== null && (!co || co.includes(cur)) ? this._label(cur) : (this._c.auto && this._c.auto.empty && !this._opts().length ? this._c.auto.empty : (this._c.ph !== undefined ? this._c.ph : 'Select…'));
        this._live(cur !== null && (!co || co.includes(cur)) ? cur : null);
        /* automatic list: the default (first entity) is published like a choice, so templates that read the Select have a value from the start */
        if ((this._c.auto || this._c.def === 'first') && this._c.sid && cur !== null && SEL_STORE[this._c.sid] !== cur) { this._local = cur; selSet(this._c.sid, cur); }
        if (this._pop) { const key = JSON.stringify([this._opts(), cur]); if (key !== this._pkey) this._renderList(); }
      }
      /* value for templates: select.value / select.<object id>.value (+ .label); the card redraws the templates that use it */
      _live(cur) {
        const root = kpRoot(this); if (!root) return;
        const lb = cur === null ? '' : this._label(cur), val = cur === null ? '' : cur;
        if (this._lv && this._lv.value === val && this._lv.label === lb) return;
        const id = this._c.oid || '', d = { value: val, label: lb, id };
        this._lv = d;
        const S = root._sev = root._sev || {};
        Object.assign(S, { value: val, label: lb, id }); if (id) S[id] = d;
        /* deferred: the first publication happens while the card is still being built, the templates are redrawn after it */
        clearTimeout(this._lvT); this._lvT = setTimeout(() => window.dispatchEvent(new CustomEvent('mc-select-live', { detail: root })), 30);
      }
      _pick(opt, keep) {
        const c = this._c, hs = this._hass;
        this._local = opt; clearTimeout(this._lt);
        const dm = c.entity ? c.entity.split('.')[0] : '';
        if (dm === 'input_select' || dm === 'select') this._lt = setTimeout(() => { this._local = null; this._update(); }, 4000);
        this._update();
        if (c.entity && hs) { const d = c.entity.split('.')[0]; if (d === 'input_select' || d === 'select') hs.callService(d, 'select_option', { option: opt }, { entity_id: c.entity }); else if (d === 'climate') hs.callService(d, 'set_hvac_mode', { hvac_mode: opt }, { entity_id: c.entity }); }
        if (!c.entity && c.sid) selSet(c.sid, opt);
        if (!keep && c.closeOnSelect !== false && !c.open) this._hide();
      }
      _show(force) {
        if (this._pop) { this._renderList(); return; }
        const host = document.createElement('div');
        host.style.cssText = 'position:fixed;left:0;top:0;z-index:2147483000;transform-origin:0 0' + (force ? ';pointer-events:none' : '');
        const sr = host.attachShadow({ mode: 'open' });
        sr.innerHTML = `<style>${PCSS}</style><div class="pop" role="listbox"></div>`;
        /* in a modal window (the HA card editor) a list in body would stay below the window and not clickable – so we insert it directly into the open dialog */
        let mnt = document.body;
        for (let n = this, i = 0; n && i < 80; i++) { if (n.localName === 'dialog' && n.open) { mnt = n; break; } n = n.assignedSlot || n.parentNode; if (n && n.nodeType === 11) n = n.host; }
        mnt.append(host);
        /* top layer (Popover API): the list is above everything – also above magic-cards-popup and HA dialogs, which are also in the top layer */
        if (typeof host.showPopover === 'function') {
          try { host.setAttribute('popover', 'manual'); host.style.cssText += ';inset:auto;margin:0;padding:0;border:0;background:transparent;overflow:visible;width:auto;height:auto;max-width:none;max-height:none;color:inherit'; host.showPopover(); } catch (e) { /* z-index stays */ }
        }
        this._pop = { host, sr, box: sr.querySelector('.pop') }; this._open = true; this._f.classList.add('open');
        this._renderList();
        if (!force) {
          this._onDoc = (e) => { const p = e.composedPath ? e.composedPath() : []; if (p.includes(host) || p.includes(this)) return; this._hide(); };
          this._onKey = (e) => { if (e.key === 'Escape') this._hide(); };
          document.addEventListener('pointerdown', this._onDoc, true); document.addEventListener('keydown', this._onKey, true);
        }
        const loop = () => { if (!this._pop) return; this._place(); this._raf = requestAnimationFrame(loop); };
        cancelAnimationFrame(this._raf); loop();
        if (!force) this._anim(true);
      }
      /* sliding the list out / in by the object transition: duration and easing from e.g. "all 300ms ease" */
      _animSpec() {
        const t = String((this._c && this._c.anim) || ''); if (!t) return null;
        const m = /(\d*\.?\d+)\s*(ms|s)\b/i.exec(t); if (!m) return null;
        const dur = parseFloat(m[1]) * (m[2].toLowerCase() === 's' ? 1000 : 1); if (!(dur > 0)) return null;
        const e = /(ease-in-out|ease-in|ease-out|ease|linear|cubic-bezier\([^)]*\)|steps\([^)]*\))/i.exec(t);
        return { dur: Math.min(dur, 10000), ease: e ? e[1] : 'ease' };
      }
      _anim(open, done) {
        const sp = this._animSpec(), p = this._pop || this._closing;
        if (!sp || !p || !p.box.animate || !this._f) { if (done) done(); return; }
        const b = p.box.getBoundingClientRect(), f = this._f.getBoundingClientRect();
        /* direction by the real position of the list relative to the field (it may flip when there is no room) */
        const side = b.top >= f.bottom - 2 ? 'down' : b.bottom <= f.top + 2 ? 'up' : b.left >= f.right - 2 ? 'right' : 'left';
        const hid = { down: 'inset(0 0 100% 0)', up: 'inset(100% 0 0 0)', right: 'inset(0 100% 0 0)', left: 'inset(0 0 0 100%)' }[side];
        const kf = [{ clipPath: hid, opacity: 0 }, { clipPath: 'inset(0 0 0 0)', opacity: 1 }];
        const a = p.box.animate(open ? kf : kf.slice().reverse(), { duration: sp.dur, easing: sp.ease, fill: 'forwards' });
        if (done) { a.onfinish = done; a.oncancel = done; }
      }
      _hide() {
        cancelAnimationFrame(this._raf);
        if (this._onDoc) { document.removeEventListener('pointerdown', this._onDoc, true); this._onDoc = null; }
        if (this._onKey) { document.removeEventListener('keydown', this._onKey, true); this._onKey = null; }
        if (this._pop) {
          const p = this._pop; this._pop = null;
          if (this._closing) { this._closing.host.remove(); }
          this._closing = p; p.host.style.pointerEvents = 'none';
          this._anim(false, () => { p.host.remove(); if (this._closing === p) this._closing = null; });
        }
        this._open = false; this._pkey = null; if (this._f) this._f.classList.remove('open');
      }
      _renderList() {
        const p = this._pop; if (!p || !this._f) return;
        const c = this._c, L = c.list || {}, vert = !(c.dir === 'right' || c.dir === 'left'), b = p.box, cs = getComputedStyle(this._f), cur = this._cur(), opts = this._opts();
        this._pkey = JSON.stringify([opts, cur]);
        const st = b.style; st.cssText = '';
        st.flexDirection = vert ? 'column' : 'row';
        st.overflow = 'auto';
        st.background = L.bg || '#ffffff'; st.color = L.color || '#1c1c1c';
        st.fontFamily = L.family || cs.fontFamily; st.fontSize = L.size ? px(L.size) : cs.fontSize; st.fontWeight = L.weight || cs.fontWeight;
        st.borderRadius = L.radius ? px(L.radius) : (cs.borderRadius && cs.borderRadius !== '0px' ? cs.borderRadius : '8px');
        if (L.border) st.border = L.border;
        st.boxShadow = L.shadow || '0 6px 18px rgba(0,0,0,.3)';
        st.setProperty('--ipad', L.itemPad ? px(L.itemPad) : '8px 14px'); st.setProperty('--ih', L.itemH ? px(L.itemH) : '36px');
        st.setProperty('--hov', L.hover || 'rgba(0,0,0,.08)'); st.setProperty('--selbg', L.selBg || 'rgba(3,169,244,.16)');
        if (L.selColor) st.setProperty('--selcolor', L.selColor);
        st.setProperty('--ijc', { center: 'center', right: 'flex-end' }[L.align] || 'flex-start');
        if (vert) { st.minWidth = (this._f.offsetWidth || 0) + 'px'; if (L.width) { st.width = px(L.width); st.minWidth = '0'; } }
        else { st.minHeight = (this._f.offsetHeight || 0) + 'px'; st.alignItems = 'stretch'; }
        b.replaceChildren();
        if (!opts.length) { const d = document.createElement('div'); d.className = 'it'; d.style.cursor = 'default'; d.style.opacity = '.6'; d.textContent = (c.auto && c.auto.empty) || 'No options'; b.append(d); }
        opts.forEach((o) => {
          const d = document.createElement('div'); d.className = 'it' + (o === cur ? ' sel' : ''); d.textContent = this._label(o); d.setAttribute('role', 'option');
          d.addEventListener('click', (e) => { e.stopPropagation(); this._pick(o); });
          b.append(d);
        });
        this._pl = null;
      }
      /* the list is outside the card (fixed) so the card edge does not clip it; the position follows the field also on scrolling and canvas zoom */
      _place() {
        const p = this._pop; if (!p || !this._f) return;
        if (!this._f.isConnected) { this._hide(); return; }
        const r = this._f.getBoundingClientRect(), ow = this._f.offsetWidth || r.width, sc = ow ? r.width / ow : 1, c = this._c, L = c.list || {};
        const g = (isNaN(parseFloat(c.gap)) ? 4 : parseFloat(c.gap)) * sc, b = p.box;
        const maxH = (parseFloat(L.maxH) > 0 ? parseFloat(L.maxH) : 260), vw = window.innerWidth, vh = window.innerHeight;
        /* if the list does not fit in the given direction (the field is at the screen edge), it flips to the opposite side */
        let dir = c.dir || 'down';
        const need = Math.min(maxH, (this._pn || 120)) * sc, needW = Math.min(240, (this._pw2 || 160)) * sc;
        const room = { up: r.top - g - 8, down: vh - r.bottom - g - 8, left: r.left - g - 8, right: vw - r.right - g - 8 };
        const opp = { up: 'down', down: 'up', left: 'right', right: 'left' }[dir];
        if (room[dir] < (dir === 'up' || dir === 'down' ? need : needW) && room[opp] > room[dir]) dir = opp;
        const key = [r.left, r.top, r.width, r.height, sc, dir, vw, vh, this._pkey].join('|');
        if (key === this._pl) return; this._pl = key;
        if (dir === 'down') b.style.maxHeight = Math.max(80, Math.min(maxH, room.down / sc)) + 'px';
        else if (dir === 'up') b.style.maxHeight = Math.max(80, Math.min(maxH, room.up / sc)) + 'px';
        else b.style.maxHeight = Math.max(80, Math.min(maxH, (vh - 16) / sc)) + 'px';
        if (dir === 'right') b.style.maxWidth = Math.max(80, room.right / sc) + 'px';
        else if (dir === 'left') b.style.maxWidth = Math.max(80, room.left / sc) + 'px';
        else b.style.maxWidth = Math.max(80, (vw - 16) / sc) + 'px';
        const w = b.offsetWidth * sc, hh = b.offsetHeight * sc;
        this._pn = b.offsetHeight; this._pw2 = b.offsetWidth;
        let x = r.left, y = r.bottom + g;
        if (dir === 'up') y = r.top - g - hh;
        else if (dir === 'right') { x = r.right + g; y = r.top; }
        else if (dir === 'left') { x = r.left - g - w; y = r.top; }
        x = Math.max(4, Math.min(x, vw - w - 4)); y = Math.max(4, Math.min(y, vh - hh - 4));
        p.host.style.left = Math.round(x) + 'px'; p.host.style.top = Math.round(y) + 'px';
        /* if an ancestor (dialog) has a transform, the fixed position shifts – we correct it by the real position */
        if (p.host.parentNode !== document.body) { const rr = p.host.getBoundingClientRect(); if (Math.abs(rr.left - x) > 1 || Math.abs(rr.top - y) > 1) { p.host.style.left = Math.round(x + (x - rr.left)) + 'px'; p.host.style.top = Math.round(y + (y - rr.top)) + 'px'; } }
        p.host.style.transform = sc !== 1 ? `scale(${sc})` : '';
      }
    }
    customElements.define('mcd2-select', BcdSelect);
  }

  /* ═════════════ built-in button row (custom:mcd2-buttons) – no dependencies ═════════════ */
  if (!customElements.get('mcd2-buttons')) {
    const ON_ST = new Set(['on', 'open', 'opening', 'playing', 'home', 'heat', 'cool', 'heat_cool', 'auto', 'unlocked', 'active', 'detected', 'true', 'charging']);
    const BCSS = `:host{display:block;width:100%;height:100%}.row{display:flex;box-sizing:border-box;width:100%;height:100%;align-items:stretch}
.btn{display:flex;align-items:center;justify-content:center;gap:6px;box-sizing:border-box;cursor:pointer;user-select:none;-webkit-user-select:none;min-width:0;overflow:hidden;background:rgba(120,120,120,.5);color:#fff;border-radius:12px;padding:4px 8px;-webkit-tap-highlight-color:transparent;transition:filter .1s}
.row{pointer-events:none}.btn{pointer-events:auto}.btn.pass{pointer-events:none}.btn:active{filter:brightness(1.25)}ha-icon{flex:none;--mdc-icon-size:22px;display:flex}.nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:inherit}`;
    class BcdButtons extends HTMLElement {
      constructor() { super(); this.attachShadow({ mode: 'open' }); }
      setConfig(c) { this._raw = c || {}; this._effSig = ''; this._refresh(); this._update(); }
      set hass(hs) { this._hass = hs; if (this._raw && Array.isArray(this._raw.states) && this._raw.states.length) this._refresh(); this._update(); }
      getCardSize() { return 1; }
      /* object states: the configuration with the changes of the active states; simple conditions (on, off…) are decided here, @hover and templates by the stActive template from the card */
      _eff() {
        const c = this._raw || {};
        if (!Array.isArray(c.states) || !c.states.length) return c;
        const W = Array.isArray(c.stWhen) ? c.stWhen : [], e = c.entity, st = e && this._hass && this._hass.states ? this._hass.states[e] : null, sv = st ? String(st.state).toLowerCase() : '';
        const tpl = String(c.stActive == null ? '' : c.stActive).split(',').filter((x) => x !== '').map(Number);
        const ix = c.states.map((x, i) => i).filter((i) => { const w = W[i]; if (w === undefined) return tpl.indexOf(i) >= 0; const t = String(w == null ? '' : w).trim(); if (!t || /^@(hover|press|tap)/.test(t) || t.slice(0, 3) === '\u005b\u005b\u005b') return tpl.indexOf(i) >= 0; return !!st && sv === t.toLowerCase(); });
        return stEff(Object.assign({}, c, { stActive: ix.join(',') }));
      }
      /* a changed state changes the buttons in place (the elements are kept, so the transitions run); a different number of buttons rebuilds the row */
      _refresh() {
        const eff = this._eff(), sig = JSON.stringify(eff);
        if (sig === this._effSig) return;
        this._effSig = sig; this._c = eff;
        if (!this._btns || (eff.buttons || []).length !== this._btns.length) this._build(); else this._apply();
      }
      _apply() {
        const c = this._c, row = this.shadowRoot.querySelector('.row');
        row.style.cssText = `flex-direction:${c.vertical ? 'column' : 'row'};gap:${c.gap || '6px'};flex-wrap:${c.wrap ? 'wrap' : 'nowrap'};justify-content:${c.justify || 'center'}`;
        (c.buttons || []).forEach((b, i) => {
          const bt = this._btns[i]; bt.b = b;
          bt.d.style.flexDirection = c.content === 'column' ? 'column' : 'row';
          bt.d.classList.toggle('pass', !!(c.pass || b.pass));
        });
      }
      _build() {
        const c = this._c, sr = this.shadowRoot;
        sr.innerHTML = `<style>${BCSS}</style><div class="row"></div>`;
        const row = sr.querySelector('.row');
        row.style.cssText = `flex-direction:${c.vertical ? 'column' : 'row'};gap:${c.gap || '6px'};flex-wrap:${c.wrap ? 'wrap' : 'nowrap'};justify-content:${c.justify || 'center'}`;
        this._btns = [];
        (c.buttons || []).forEach((b) => {
          const d = document.createElement('div'); d.className = 'btn';
          d.style.flexDirection = c.content === 'column' ? 'column' : 'row';
          if (c.fill !== false) d.style.flex = '1 1 0';
          const ic = document.createElement('ha-icon'), nm = document.createElement('span'); nm.className = 'nm';
          d.append(ic, nm); row.append(d); this._btns.push({ b, d, ic, nm, hov: false });
          if (c.pass || b.pass) d.classList.add('pass');
          this._bind(d, this._btns.length - 1);
        });
      }
      _bind(d, i) {
        let held = false, ht = null, dt = null;
        const bb = () => this._btns[i].b;
        const has = (k) => bb()[k] && bb()[k].action && bb()[k].action !== 'none';
        d.addEventListener('pointerdown', () => { held = false; clearTimeout(ht); if (has('hold_action')) ht = setTimeout(() => { held = true; this._act(bb(), 'hold'); }, 500); });
        ['pointerup', 'pointerleave', 'pointercancel'].forEach((t) => d.addEventListener(t, () => clearTimeout(ht)));
        d.addEventListener('click', (ev) => {
          ev.stopPropagation();
          if (held) { held = false; return; }
          if (!has('double_tap_action')) { this._act(bb(), 'tap'); return; }
          if (dt) { clearTimeout(dt); dt = null; this._act(bb(), 'double_tap'); } else dt = setTimeout(() => { dt = null; this._act(bb(), 'tap'); }, 250);
        });
      }
      /* button state "mouse over button": the card with the cursor is driven by the parent (cursor position relative to the button boxes) */
      _hovAt(px, py) {
        let key = '', ch = false;
        (this._btns || []).forEach((bt, i) => { const r = bt.d.getBoundingClientRect(), on = px >= r.left && px <= r.right && py >= r.top && py <= r.bottom; if (on !== bt.hov) { bt.hov = on; ch = true; } if (on) key += i + ','; });
        if (ch && JSON.stringify(this._c).includes('"@hover"')) this._update();
        return key;
      }
      _act(b, kind) {
        const hs = this._hass, e = b.entity || this._c.entity;
        let a = b[kind + '_action'];
        if (!a || !a.action || a.action === 'none' || !hs) return;
        const fire = (n, t, d) => n.dispatchEvent(new CustomEvent(t, { bubbles: true, composed: true, detail: d }));
        if (a.action === 'toggle' && e) hs.callService('homeassistant', 'toggle', { entity_id: e });
        else if (a.action === 'more-info' && e) fire(this, 'hass-more-info', { entityId: e });
        else if (a.action === 'navigate' && a.navigation_path) { history.pushState(null, '', a.navigation_path); fire(window, 'location-changed', { replace: false }); }
        else if (a.action === 'url' && a.url_path) window.open(a.url_path, '_blank');
        else if (a.action === 'magic-page') fire(this, 'mc-view', { page: a.page || 'next' });
        else if (a.action === 'magic-tab') tabAct(this, a);
        else if (a.action === 'magic-popup') { if (a.popup && window.MagicCardsPopup) window.MagicCardsPopup.open(popupReq(a)); }
        else if (a.action === 'magic-keypad') fire(this, 'mc-keypad', { key: a.key || '1' });
        else if (a.action === 'magic-lock') fire(this, 'mc-lock', {});
        else if (a.action === 'magic-theme') fire(this, 'mc-theme', { theme: a.theme });
        else if (a.action === 'magic-state') fire(this, 'mc-state', { state: a.state, mode: a.mode });
        else if (a.action === 'perform-action' || a.action === 'call-service') {
          const [d, s] = String(a.perform_action || a.service || '').split('.');
          if (!d || !s) return;
          const target = a.target || (e ? { entity_id: e } : undefined);
          hs.callService(d, s, actData(Object.assign({}, a.data || a.service_data || {}), hs, e), actData(target, hs, e));
        }
      }
      /* state = exact text (case-insensitive) or a template [[[ return … ]]]; the template gets entity, states, hass, state */
      _match(q, st, hs, hov) {
        const s = String(q.state == null ? '' : q.state).trim();
        if (!s) return false;
        if (s === '@hover') return !!hov; /* mouse over button */
        if (/^\[\[\[[\s\S]*\]\]\]$/.test(s)) {
          try {
            this._tpl = this._tpl || {};
            if (!this._tpl[s]) { let body = s.slice(3, -3).trim(); if (!/\breturn\b/.test(body)) body = 'return (' + body + ');'; this._tpl[s] = new Function('entity', 'states', 'hass', 'state', body); }
            return !!this._tpl[s](st || undefined, hs && hs.states, hs, st ? st.state : undefined);
          } catch (err) { return false; }
        }
        return !!st && String(st.state).toLowerCase() === s.toLowerCase();
      }
      _update() {
        if (!this._btns) return;
        const hs = this._hass;
        this._btns.forEach((bt) => {
          const { b, d, ic, nm } = bt;
          const e = b.entity || this._c.entity, st = hs && hs.states && e ? hs.states[e] : null;
          const on = !!st && ON_ST.has(String(st.state).toLowerCase());
          const fl = (l) => { const r = {}; (Array.isArray(l) ? l : []).forEach((it) => Object.keys(it || {}).forEach((k) => { r[k] = it[k]; })); return r; };
          const sty = b.styles || {}, ons = on ? (b.on_styles || {}) : {};
          const extra = (Array.isArray(b.state_styles) ? b.state_styles : []).filter((q) => this._match(q, st, hs, bt.hov)).map((q) => q.styles || {});
          /* nothing changed for this button since the last update: write nothing (the styles were cleared and rewritten on every state update of Home Assistant = hundreds of DOM mutations a second) */
          const sg = JSON.stringify([sty, ons, extra, this._c.vertical, this._c.fill, d.style.flexDirection, b.icon, b.name]); if (bt.sg === sg) return; bt.sg = sg;
          const part = { button: d, icon: ic, name: nm };
          Object.keys(part).forEach((k) => {
            const el = part[k], cs = el.style;
            const keep = k === 'button' ? { flexDirection: d.style.flexDirection } : {};
            cs.cssText = ''; Object.assign(cs, keep);
            const css = Object.assign(fl(sty[k]), fl(ons[k]), ...extra.map((q) => fl(q[k])));
            Object.keys(css).forEach((p) => cs.setProperty(p, String(css[p])));
            if (k === 'button') {
              /* own width / height: the main dimension must not be overwritten by stretching, the secondary one is centered */
              const vert = !!this._c.vertical, main = vert ? css.height : css.width, cross = vert ? css.width : css.height;
              if (main) cs.flex = '0 0 auto'; else if (this._c.fill !== false) cs.flex = '1 1 0';
              if (cross) cs.alignSelf = 'center';
            }
          });
          if (b.icon) { ic.setAttribute('icon', b.icon); ic.style.display = ic.style.display || 'flex'; } else ic.style.display = 'none';
          nm.textContent = b.name || ''; nm.style.display = b.name ? '' : 'none';
        });
      }
    }
    customElements.define('mcd2-buttons', BcdButtons);
  }

  /* ═════════════ built-in ticker (custom:mcd2-ticker): Crawl / Roll / Activity – no dependencies ═════════════ */
  if (!customElements.get('mcd2-ticker')) {
    const TCSS = `:host{display:block;width:100%;height:100%}.view{position:relative;box-sizing:border-box;width:100%;height:100%;overflow:hidden;pointer-events:none;display:flex;align-items:center}
.track{display:flex;flex:none;align-items:center;white-space:nowrap;will-change:transform;animation:tkc linear infinite}.seq{display:flex;flex:none;align-items:center}
@keyframes tkc{from{transform:translateX(0)}to{transform:translateX(calc(-1 * var(--tkw,0px)))}}
.rev{animation-direction:reverse}
.it{display:inline-flex;align-items:center;gap:6px;flex:none;white-space:nowrap;color:#fff;font-size:14px}.it.act{pointer-events:auto;cursor:pointer}
.it ha-icon{flex:none;--mdc-icon-size:18px;display:flex}.it img{flex:none;height:18px;width:auto;display:block}.it .tm{opacity:.6;font-size:12px}.it .tw{display:inline-flex;align-items:center;gap:2px}.it .tr{flex:none}.it .col{display:flex;flex-direction:column;min-width:0}
.sl{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;box-sizing:border-box;transition:transform var(--tt,.5s) ease}
.em{opacity:.6;font-size:13px;width:100%;text-align:center;color:#fff}
.view.ls{align-items:flex-start}.lst{display:flex;flex-direction:column;width:100%;box-sizing:border-box}.lst .it{transition:none}
@keyframes tkin{from{opacity:0}to{opacity:1}}.lst .it.nw{animation:tkin .5s ease both}
.view.pz{pointer-events:auto}.view.pz:hover .track{animation-play-state:paused}`;
    class BcdTicker extends HTMLElement {
      constructor() { super(); this.attachShadow({ mode: 'open' }); this._sig = ''; }
      setConfig(c) {
        this._c = c || {}; const M = (window.__mcdTk = window.__mcdTk || {}), k = this._c.oid || '_';
        this._S = M[k] = M[k] || { log: [], last: {}, seeded: false, t0: Date.now() }; this._log = this._S.log; this._last = this._S.last;
        this._upd();
      }
      set hass(h) { this._hass = h; }
      getCardSize() { return 1; }
      connectedCallback() { if (this._c) this._upd(true); }
      disconnectedCallback() { clearInterval(this._rt); this._rt = 0; if (this._ro) { this._ro.disconnect(); this._ro = null; } }
      /* the items that are shown now: a template result (the name, the condition) is evaluated by the parent card */
      _vis() { return (this._c.items || []).map((b, i) => ({ b, i, text: String(b.name == null ? '' : b.name) })).filter((x) => String(x.b.show === undefined ? '1' : x.b.show).trim() !== '' && String(x.b.show === undefined ? '1' : x.b.show).trim() !== 'false' && (x.text !== '' || x.b.icon) && !(x.b.he && x.text.trim() === '')); }
      _hm(t) { const d = new Date(t); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); }
      /* Activity: a changed text of an item adds a record (the first values are added at the start when “seed” is on) */
      _track() {
        const c = this._c, vis = this._vis(), now = Date.now(); let ch = false;
        const nm = (t) => { const m = /-?\d+(?:[.,]\d+)?/.exec(String(t)); return m ? { n: parseFloat(m[0].replace(',', '.')), rest: String(t).replace(m[0], '#') } : null; };
        const keys = new Set();
        vis.slice().reverse().forEach((x) => { /* the first item ends up the newest (on the top) */
          keys.add(x.i); const k = x.i;
          if (this._last[k] === undefined) { if (c.seed !== false || this._S.seeded) { this._log.push({ i: x.i, text: x.text, ts: now }); ch = true; if (this._S.seeded) this._jump = true; } }
          else if (this._last[k] !== x.text) {
            /* a small change of a number (less than "minChg") is not recorded; it is compared with the last RECORDED value, so a slow drift is recorded once it adds up */
            const mc = ((c.items || [])[x.i] || {}).minChg;
            const a = mc > 0 ? nm(this._last[k]) : null, z = a ? nm(x.text) : null;
            if (a && z && a.rest === z.rest && Math.abs(z.n - a.n) < mc - 1e-9) return;
            this._log.push({ i: x.i, text: x.text, ts: now, d: (() => { const q = ((c.items || [])[x.i] || {}).tr, p0 = nm(this._last[k]), p1 = nm(x.text); return q && p0 && p1 && p1.n !== p0.n ? (p1.n > p0.n ? 'up' : 'down') : q && p0 && p1 ? 'same' : ''; })() }); ch = true; this._jump = true;
          }
          this._last[k] = x.text;
        });
        Object.keys(this._last).forEach((k) => { if (!keys.has(+k)) delete this._last[k]; });
        this._S.seeded = true;
        const max = c.max || 10; if (this._log.length > max) this._log.splice(0, this._log.length - max);
        return ch;
      }
      _entries() {
        const c = this._c;
        if (c.mode !== 'activity') return this._vis().map((x) => ({ b: x.b, i: x.i, text: x.text, d: ((this._S.tr || {})[x.i] || {}).dir || '' }));
        const arr = this._log.map((r) => ({ b: (c.items || [])[r.i] || {}, i: r.i, text: r.text, ts: r.ts, d: r.d || '' }));
        return c.newLast && c.display !== undefined && c.display !== 'list' ? arr : arr.reverse();
      }
      _el(en) {
        const b = en.b, d = document.createElement('div'); d.className = 'it'; d.dataset.i = en.i;
        (Array.isArray(b.style) ? b.style : []).forEach((q) => Object.keys(q || {}).forEach((k) => { if (q[k] !== undefined && q[k] !== '') d.style.setProperty(k, String(q[k])); }));
        if (['tap_action', 'hold_action', 'double_tap_action'].some((k) => b[k] && b[k].action && b[k].action !== 'none')) { d.classList.add('act'); this._bind(d, en.i); }
        let icEl = null;
        if (b.icon) {
          const isImg = /^(\/|https?:|data:|\.\/)/.test(b.icon); const ic = document.createElement(isImg ? 'img' : 'ha-icon');
          if (isImg) { ic.src = b.icon; ic.alt = ''; if (b.icon_size) ic.style.height = b.icon_size; } else { ic.setAttribute('icon', b.icon); if (b.icon_color) ic.style.color = b.icon_color; if (b.icon_size) ic.style.setProperty('--mdc-icon-size', b.icon_size); }
          icEl = ic;
        }
        let s = en.text !== '' ? document.createElement('span') : null; if (s) s.textContent = en.text;
        const T = b.tr && en.d && b.tr[en.d];
        if (T) {
          const isI = /^(\/|https?:|data:|\.\/)/.test(T.i), ti = document.createElement(isI ? 'img' : 'ha-icon'); ti.className = 'tr';
          if (isI) { ti.src = T.i; ti.alt = ''; if (b.tr.sz) ti.style.height = b.tr.sz; } else { ti.setAttribute('icon', T.i); if (T.c) ti.style.color = T.c; if (b.tr.sz) ti.style.setProperty('--mdc-icon-size', b.tr.sz); }
          const w = document.createElement('span'); w.className = 'tw'; if (s) w.append(s); w.append(ti); s = w;
        }
        let t = null;
        if (en.ts && this._c.time) {
          const c = this._c; t = document.createElement('span'); t.className = 'tm'; t.textContent = this._hm(en.ts);
          (Array.isArray(c.tmStyle) ? c.tmStyle : []).forEach((q) => Object.keys(q || {}).forEach((k) => { if (q[k] !== undefined && q[k] !== '') t.style.setProperty(k, String(q[k])); }));
        }
        const pos = (t && this._c.tmPos) || 'right';
        const lft = t && pos === 'left' && (this._c.tmPos === 'left');
        if (lft) d.append(t); /* the time on the far left, before the icon */
        if (icEl) d.append(icEl);
        if (t && (pos === 'above' || pos === 'below') && s) {
          const col = document.createElement('div'); col.className = 'col'; col.style.alignItems = { start: 'flex-start', end: 'flex-end' }[this._c.tmAl] || 'center';
          if (this._c.tmGap) col.style.gap = this._c.tmGap;
          if (pos === 'above') col.append(t, s); else col.append(s, t); d.append(col);
        } else {
          if (s) d.append(s);
          if (t && pos !== 'left') d.append(t);
          if (t && this._c.tmGap) t.style[pos === 'left' ? 'marginRight' : 'marginLeft'] = this._c.tmGap;
        }
        return d;
      }
      /* trend of the numbers (Crawl / Roll): the direction of the last change of the first number in the text, kept per item */
      _trend() {
        const tr = this._S.tr = this._S.tr || {};
        this._vis().forEach((x) => {
          if (!x.b.tr) return; const m = /-?\d+(?:[.,]\d+)?/.exec(x.text); if (!m) return;
          const n = parseFloat(m[0].replace(',', '.')), t = tr[x.i];
          if (!t) { tr[x.i] = { ref: n, dir: '' }; return; }
          const df = n - t.ref, th = x.b.tr.thr || 0;
          if (th > 0 ? Math.abs(df) >= th - 1e-9 : df !== 0) { t.dir = df > 0 ? 'up' : 'down'; t.ref = n; }
        });
      }
      _upd(force) {
        if (!this._c || !this.isConnected && !force) return;
        const c = this._c; let ch = false;
        if (c.mode === 'activity') ch = this._track(); else this._trend();
        const ents = this._entries();
        const disp = c.mode === 'activity' ? (['roll', 'crawl'].includes(c.display) ? c.display : 'list') : c.mode;
        const sig = JSON.stringify([c, ents.map((x) => [x.i, x.text, x.ts, x.d]), disp]);
        if (sig === this._sig) return; this._sig = sig;
        const sr = this.shadowRoot; if (!this._built || this._disp !== disp) { this._disp = disp; this._built = true; sr.innerHTML = `<style>${TCSS}</style><div class="view"></div>`; this._view = sr.querySelector('.view'); this._tr = null; this._sl = null; this._lst = null; this._seenK = null; clearInterval(this._rt); this._rt = 0; this._S.t0 = this._S.t0 || Date.now(); }
        const v = this._view; v.classList.toggle('pz', !!c.pause && disp === 'crawl'); v.classList.toggle('ls', disp === 'list');
        const fd = disp === 'crawl' && c.fade > 0 ? `linear-gradient(90deg,transparent,#000 ${c.fade}px,#000 calc(100% - ${c.fade}px),transparent)` : '';
        v.style.webkitMaskImage = v.style.maskImage = fd;
        if (!ents.length) { v.innerHTML = ''; this._tr = null; this._sl = null; clearInterval(this._rt); this._rt = 0; if (c.empty) { const e = document.createElement('div'); e.className = 'em'; e.textContent = c.empty; v.append(e); } return; }
        if (disp === 'crawl') this._crawl(ents); else if (disp === 'list') this._list(ents); else this._roll(ents, ch && this._jump);
        this._jump = false;
      }
      /* Activity as a list: all records one under another, the newest on the top; a new record pushes the others down (the ones that do not fit are cut off) */
      _list(ents) {
        const c = this._c, v = this._view, old = this._lst, pos = {};
        if (old) [...old.children].forEach((e) => { pos[e.dataset.k] = e.getBoundingClientRect().top; });
        const J = { start: 'flex-start', end: 'flex-end' }[c.justify] || 'center';
        const l = document.createElement('div'); l.className = 'lst'; l.style.gap = c.gap || '4px'; l.style.alignItems = J; if (c.pad) l.style.padding = '4px ' + c.pad;
        const seen = this._seenK || (this._seenK = new Set());
        ents.forEach((en) => { const e = this._el(en); e.dataset.k = en.i + '_' + en.ts; if (old && !seen.has(e.dataset.k)) e.classList.add('nw'); seen.add(e.dataset.k); l.append(e); });
        v.innerHTML = ''; v.append(l); this._lst = l;
        if (old) [...l.children].forEach((e) => { const t0 = pos[e.dataset.k]; if (t0 === undefined) return; const dy = t0 - e.getBoundingClientRect().top; if (!dy) return; e.style.transition = 'none'; e.style.transform = 'translateY(' + dy + 'px)'; void e.offsetWidth; e.style.transition = 'transform .45s ease'; e.style.transform = ''; });
      }
      _crawl(ents) {
        const c = this._c, v = this._view, gap = c.gap || '40px';
        const build = (k) => { const tr = document.createElement('div'); tr.className = 'track' + (c.dir === 'rtl' ? '' : ' rev'); for (let n = 0; n < k; n++) { const s = document.createElement('div'); s.className = 'seq'; s.style.paddingRight = gap; ents.forEach((en, j) => { const e = this._el(en); if (j) e.style.marginLeft = gap; s.append(e); }); tr.append(s); } return tr; };
        /* the card is re-created on every config change (the editor preview): the measured width of this very content is remembered per object (window.__mcdTk), so the NEW ticker starts at once in the right phase and is not re-measured / replaced (before it showed one frame at the start position and then jumped) */
        const cw = this._S.cw && this._S.cw.key === this._sig ? this._S.cw : null;
        v.innerHTML = ''; v.style.padding = ''; const tr = build(cw ? cw.k : 1); if (cw) { tr.style.setProperty('--tkw', cw.W + 'px'); this._anim(tr, cw.W); } v.append(tr); this._tr = tr;
        const fit = () => {
          const sq = tr.querySelector('.seq'); const W = sq.offsetWidth, vw = v.clientWidth; if (!W || !vw) return;
          const k = Math.max(2, Math.ceil(vw / W) + 1);
          this._S.cw = { key: this._sig, W, k };
          if (cw && Math.abs(cw.W - W) < 0.5 && cw.k === k) return; /* the remembered numbers were right: nothing to replace */
          const t2 = build(k);
          tr.replaceWith(t2); this._tr = t2; t2.style.setProperty('--tkw', W + 'px'); this._anim(t2, W);
        };
        requestAnimationFrame(fit); if (!this._ro && window.ResizeObserver) { this._ro = new ResizeObserver(() => { if (this._disp === 'crawl') this._upd2(); }); this._ro.observe(this); }
      }
      _upd2() { this._sig = ''; this._upd(); }
      _anim(tr, W) {
        const sp = this._c.speed > 0 ? this._c.speed : 60, dur = Math.max(1, W / sp);
        tr.style.animationDuration = dur + 's';
        const el = ((Date.now() - (this._S.t0 || Date.now())) / 1000) % dur; tr.style.animationDelay = '-' + el.toFixed(2) + 's'; /* a changed text does not restart the movement */
      }
      _roll(ents, jump) {
        const c = this._c, v = this._view; v.style.padding = ''; v.style.setProperty('--tt', (c.trans > 0 ? c.trans : 0.5) + 's');
        const J = { start: 'flex-start', end: 'flex-end' }[c.justify] || 'center', T = (c.trans > 0 ? c.trans : 0.5) * 1000;
        const slide = (en) => { const s = document.createElement('div'); s.className = 'sl'; s.style.justifyContent = J; if (c.pad) s.style.padding = '0 ' + c.pad; s.append(this._el(en)); return s; };
        if (this._ci === undefined && this._S.ci !== undefined) { this._ci = this._S.ci; this._cts = this._S.cts; } /* a re-created ticker (editor preview) continues with the item it showed */
        let ix = ents.findIndex((x) => x.i === this._ci && x.ts === this._cts); if (ix < 0) ix = 0;
        if (jump) ix = c.newLast ? ents.length - 1 : 0;
        const en = ents[ix], old = this._sl;
        if (!old || !old.parentNode) { v.innerHTML = ''; const s = slide(en); v.append(s); this._sl = s; }
        else if (jump) { const s = slide(en); s.style.transform = 'translateY(100%)'; v.append(s); void s.offsetWidth; old.style.transform = 'translateY(-100%)'; s.style.transform = 'translateY(0)'; this._sl = s; setTimeout(() => { try { old.remove(); } catch (e) { /* */ } }, T + 60); }
        else { const s = slide(en); old.replaceWith(s); this._sl = s; }
        this._ci = en.i; this._cts = en.ts; this._S.ci = en.i; this._S.cts = en.ts;
        clearInterval(this._rt); this._rt = 0;
        if (ents.length > 1) this._rt = setInterval(() => this._next(), (c.hold > 0 ? c.hold * 1000 : 3000) + T);
      }
      _next() {
        const c = this._c, v = this._view, ents = this._entries(); if (ents.length < 2 || !v || !this._sl) return;
        let j = ents.findIndex((x) => x.i === this._ci && x.ts === this._cts); j = (j + 1) % ents.length;
        const en = ents[j], old = this._sl, J = { start: 'flex-start', end: 'flex-end' }[c.justify] || 'center';
        const s = document.createElement('div'); s.className = 'sl'; s.style.justifyContent = J; if (c.pad) s.style.padding = '0 ' + c.pad; s.append(this._el(en)); s.style.transform = 'translateY(100%)'; v.append(s); void s.offsetWidth;
        old.style.transform = 'translateY(-100%)'; s.style.transform = 'translateY(0)'; this._sl = s; this._ci = en.i; this._cts = en.ts; this._S.ci = en.i; this._S.cts = en.ts;
        setTimeout(() => { try { old.remove(); } catch (e) { /* */ } }, ((c.trans > 0 ? c.trans : 0.5) * 1000) + 60);
      }
      _bind(d, i) {
        let held = false, ht = null, dt = null;
        const bb = () => (this._c.items || [])[i] || {};
        const has = (k) => bb()[k] && bb()[k].action && bb()[k].action !== 'none';
        d.addEventListener('pointerdown', () => { held = false; clearTimeout(ht); if (has('hold_action')) ht = setTimeout(() => { held = true; this._act(bb(), 'hold'); }, 500); });
        ['pointerup', 'pointerleave', 'pointercancel'].forEach((t) => d.addEventListener(t, () => clearTimeout(ht)));
        d.addEventListener('click', (ev) => {
          ev.stopPropagation();
          if (held) { held = false; return; }
          if (!has('double_tap_action')) { this._act(bb(), 'tap'); return; }
          if (dt) { clearTimeout(dt); dt = null; this._act(bb(), 'double_tap'); } else dt = setTimeout(() => { dt = null; this._act(bb(), 'tap'); }, 250);
        });
      }
      _act(b, kind) {
        const hs = this._hass, e = b.entity || this._c.entity;
        const a = b[kind + '_action'];
        if (!a || !a.action || a.action === 'none' || !hs) return;
        const fire = (n, t, d) => n.dispatchEvent(new CustomEvent(t, { bubbles: true, composed: true, detail: d }));
        if (a.action === 'toggle' && e) hs.callService('homeassistant', 'toggle', { entity_id: e });
        else if (a.action === 'more-info' && e) fire(this, 'hass-more-info', { entityId: e });
        else if (a.action === 'navigate' && a.navigation_path) { history.pushState(null, '', a.navigation_path); fire(window, 'location-changed', { replace: false }); }
        else if (a.action === 'url' && a.url_path) window.open(a.url_path, '_blank');
        else if (a.action === 'magic-page') fire(this, 'mc-view', { page: a.page || 'next' });
        else if (a.action === 'magic-tab') tabAct(this, a);
        else if (a.action === 'magic-popup') { if (a.popup && window.MagicCardsPopup) window.MagicCardsPopup.open(popupReq(a)); }
        else if (a.action === 'magic-theme') fire(this, 'mc-theme', { theme: a.theme });
        else if (a.action === 'magic-state') fire(this, 'mc-state', { state: a.state, mode: a.mode });
        else if (a.action === 'perform-action' || a.action === 'call-service') {
          const [d, s] = String(a.perform_action || a.service || '').split('.');
          if (!d || !s) return;
          const target = a.target || (e ? { entity_id: e } : undefined);
          hs.callService(d, s, actData(Object.assign({}, a.data || a.service_data || {}), hs, e), actData(target, hs, e));
        }
      }
    }
    customElements.define('mcd2-ticker', BcdTicker);
  }

  /* ═════════════ Liquid (mcd2-liquid): the layer of the Image block *Liquid* – a level that follows a sensor, with a wavy surface, cut to a drawn shape ═════════════ */
  if (!customElements.get('mcd2-liquid')) {
    window.__mcdLq = window.__mcdLq || {}; /* per object: the level and the wave phase survive a rebuilt card (editor preview) */
    const LQCSS = ':host{display:block;overflow:hidden;border-radius:inherit}svg{position:absolute;left:0;top:0;width:100%;height:100%;display:block;overflow:visible}';
    class McdLiquid extends HTMLElement {
      static get observedAttributes() { return ['data-c']; }
      constructor() { super(); this.attachShadow({ mode: 'open' }); this._ph = 0; this._id = 'q' + Math.random().toString(36).slice(2, 8); }
      attributeChangedCallback() { if (this.isConnected) this._build(); }
      connectedCallback() {
        this._build();
        /* a hidden tab (display:none) has no size and the animation loop stops; when the size comes back the loop has to be started again (the size may be the same as before, so _build alone does nothing) */
        if (!this._ro && window.ResizeObserver) { this._ro = new ResizeObserver(() => { this._build(); this._run(); }); this._ro.observe(this); }
        this._tc = () => { clearTimeout(this._tt); this._tt = setTimeout(() => { if (this.isConnected) { this._build(); this._run(); } }, 150); }; window.addEventListener('mcd-tab-change', this._tc);
        clearInterval(this._iv); this._iv = setInterval(() => { const t = this._target(); if (t !== this._tg) { this._tg = t; this._run(); } else if (!this._raf && !this._st && this.clientWidth) { this._build(); this._run(); } }, 500); /* watchdog: shown but not running -> start again */
      }
      disconnectedCallback() { clearInterval(this._iv); window.removeEventListener('mcd-tab-change', this._tc); clearTimeout(this._tt); if (this._ro) { this._ro.disconnect(); this._ro = null; } if (this._raf) { cancelAnimationFrame(this._raf); this._raf = 0; } const m = window.__mcdLq[this._c0 && this._c0.o]; if (m) { m.lvl = this._lvl; m.ph = this._ph; } }
      _c() { try { return JSON.parse(this.getAttribute('data-c') || '{}'); } catch (e) { return {}; } }
      _n(k, d) { const v = this._c0 && this._c0[k]; return v === undefined || v === null || v === '' || isNaN(+v) ? d : +v; }
      _hs() { let n = this, g = 0; while (n && g++ < 80) { n = n.parentNode || n.host; if (n && n.localName === 'magic-cards') return n._hass || n.hass || null; } const m = document.querySelector('home-assistant'); return (m && m.hass) || window.__mcdHass || null; }
      /* the level 0..1 from the entity (state or attribute) between min and max; without an entity a demo level is shown */
      _target() {
        const c = this._c0 || {}; if (!c.e) return 0.6;
        const hs = this._hs(), st = hs && hs.states ? hs.states[c.e] : null; if (!st) return this._tg == null ? 0 : this._tg;
        const v = parseFloat(c.at ? (st.attributes || {})[c.at] : st.state); if (isNaN(v)) return this._tg == null ? 0 : this._tg;
        const mn = this._n('mn', 0), mx = this._n('mx', 100); return Math.max(0, Math.min(1, mx > mn ? (v - mn) / (mx - mn) : 0));
      }
      _build() {
        const c = this._c(), W = this.clientWidth, H = this.clientHeight; this._c0 = c; if (!W || !H) return;
        const key = [W, H, this.getAttribute('data-c')].join('|'); if (key === this._k && this.shadowRoot.firstChild) return; this._k = key;
        const id = this._id, sd = Math.max(0, Math.min(100, this._n('sh', 35))) / 100;
        this._W = W; this._H = H;
        this.shadowRoot.innerHTML = `<style>${LQCSS}</style><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${sd}"/></linearGradient>${(c.cs && c.cs.length) ? `<linearGradient id="${id}c" ${c.gf ? `gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${H}"` : 'x1="0" y1="0" x2="0" y2="1"'}>${[c.col || 'rgba(33, 150, 243, 1)'].concat(c.cs).map((s, i, a) => `<stop offset="${Math.round(i / (a.length - 1) * 1000) / 1000}" stop-color="${String(s)}"/>`).join('')}</linearGradient>` : ''}</defs><path class="w2"/><path class="tp"/><path class="lq"/><path class="to" fill="#fff"/><path class="gr" fill="url(#${id}g)"/><path class="ln" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.2"/></svg>`;
        /* the shape: an SVG mask with a blurred edge (soft px) */
        const sp = c.sp; let mk = '';
        if (sp && sp.d) { const sx = W / sp.vw, sy = H / sp.vh, k = sp.keep ? Math.min(sx, sy) : (sx + sy) / 2, bl = Math.max(0, this._n('es', 0)) / (k || 1);
          const sv = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${sp.vw} ${sp.vh}" preserveAspectRatio="${sp.keep ? 'xMidYMid meet' : 'none'}">${bl > 0 ? `<defs><filter id="b" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="${bl.toFixed(2)}"/></filter></defs>` : ''}<path d="${sp.d}" fill="#000" fill-rule="${sp.eo ? 'evenodd' : 'nonzero'}"${bl > 0 ? ' filter="url(#b)"' : ''}/></svg>`;
          mk = `url("data:image/svg+xml,${encodeURIComponent(sv).replace(/'/g, '%27')}") 0 0 / 100% 100% no-repeat`; }
        this.style.webkitMask = mk; this.style.mask = mk;
        const mem = window.__mcdLq[c.o]; if (mem && this._lvl == null) { this._lvl = mem.lvl; this._ph = mem.ph || 0; }
        this._tg = this._target(); this._run(); this._draw();
      }
      /* is this liquid shown inside the card editor (its stage)? */
      _ined() { let n = this, g = 0; while (n && g++ < 120) { n = n.parentNode || n.host; if (n && n.localName === 'magic-cards-editor') return true; } return false; }
      _run() {
        if (this._raf || !this.isConnected) return;
        /* in the editor the animation is off unless "Animate in the editor" is on: one still picture, nothing keeps repainting while the settings are edited */
        if (!(this._c0 && this._c0.ae) && this._ined()) { this._st = 1; this._lvl = this._tg == null ? 0 : this._tg; this._draw(); return; }
        this._st = 0;
        const step = (now) => {
          this._raf = 0; if (!this.isConnected || !this.clientWidth) { this._tl = 0; return; }
          if (this._tl && now - this._tl < 26) { this._raf = requestAnimationFrame(step); return; }
          const dt = this._tl ? Math.min(0.1, (now - this._tl) / 1000) : 0.016; this._tl = now;
          const tg = this._tg == null ? 0 : this._tg; if (this._lvl == null) this._lvl = tg;
          /* while the settings are being edited (the editor marks every key / input / click) the waves stand still, so typing is not slowed down by the animation */
          if (now - (window.__mcdEdT || -1e9) < 1500 && Math.abs(tg - this._lvl) <= 0.0004) { this._raf = requestAnimationFrame(step); return; }
          const tau = Math.max(0.03, this._n('fs', 0.8) / 3); this._lvl += (tg - this._lvl) * (1 - Math.exp(-dt / tau));
          const moving = Math.abs(tg - this._lvl) > 0.0004; if (!moving) this._lvl = tg;
          const amp = this._n('wa', 3), sp = this._n('ws', 0.35), wave = amp > 0 && sp > 0;
          if (wave) this._ph += dt * sp * 2 * Math.PI;
          this._draw();
          if (moving || wave) this._raf = requestAnimationFrame(step); else { this._tl = 0; const m = window.__mcdLq[this._c0.o] = window.__mcdLq[this._c0.o] || {}; m.lvl = this._lvl; m.ph = this._ph; }
        };
        this._raf = requestAnimationFrame(step);
      }
      _draw() {
        const svg = this.shadowRoot.querySelector('svg'), c = this._c0 || {}; if (!svg || !this._W) return;
        const W = this._W, H = this._H, q = (s) => svg.querySelector('.' + s), set = (s, d) => { const e = q(s); if (e) e.setAttribute('d', d || ''); };
        const f = Math.max(0, Math.min(1, this._lvl == null ? 0 : this._lvl)), col = String(c.col || 'rgba(33, 150, 243, 1)'), op = Math.max(0, Math.min(100, this._n('op', 70))) / 100;
        ['lq', 'w2', 'tp'].forEach((s) => { const e = q(s); if (e) { e.setAttribute('fill', c.cs && c.cs.length ? `url(#${this._id}c)` : col); e.setAttribute('fill-opacity', s === 'w2' ? op * 0.5 : op); } });
        ['lq', 'gr', 'ln', 'w2', 'tp', 'to'].forEach((s) => set(s, ''));
        if (f <= 0.002) return;
        const len = Math.max(10, this._n('wl', 80)), k = 2 * Math.PI / len, edge = Math.min(1, f / 0.04, (1 - f) / 0.04), amp = this._n('wa', 3) * Math.max(0, edge), ph = this._ph;
        const ly = H * (1 - f), n = Math.max(8, Math.ceil(W / 6)), f1 = (v) => Math.round(v * 10) / 10; let t1 = '', t2 = '';
        for (let i = 0; i <= n; i++) { const x = W * i / n; t1 += (i ? 'L' : 'M') + f1(x) + ' ' + f1(ly + amp * Math.sin(k * x + ph)); t2 += (i ? 'L' : 'M') + f1(x) + ' ' + f1(ly + amp * 0.8 * Math.sin(k * x + ph + 2.1) - 1.5); }
        const tail = `L${f1(W)} ${f1(H + 2)}L0 ${f1(H + 2)}Z`;
        set('w2', t2 + tail); set('lq', t1 + tail); set('gr', t1 + tail); set('ln', t1);
        /* the surface seen by a camera: its height d (px) goes from d0 at the empty level (looking from above: a wide surface) to d1 at the full level (below 0 = looking from below); the band between the back edge and the front edge is lighter */
        const d = this._n('d0', 12) + (this._n('d1', 0) - this._n('d0', 12)) * f;
        if (Math.abs(d) > 0.5) {
          let bk = ''; for (let i = n; i >= 0; i--) { const x = W * i / n; bk += 'L' + f1(x) + ' ' + f1(ly - d + amp * 0.8 * Math.sin(k * x + ph + 2.1)); }
          const band = t1 + bk + 'Z'; set('tp', band); set('to', band);
          const e = q('to'); if (e) e.setAttribute('fill-opacity', Math.max(0, Math.min(100, this._n('sl', 25))) / 100 * (d < 0 ? 0.6 : 1));
        }
      }
    }
    customElements.define('mcd2-liquid', McdLiquid);
  }

  window.__mcDesigner2 = { buildConfig, toYaml, normalize, stubConfig, newObj, parseColor, fmtRgba, parseGradient, fmtGradient, parseYaml, importConfig, fixYamlIndent, autoFixYaml };

  /* ═════════════ element definitions (only when button-card exists) ═════════════ */
  const define = () => {
    window.customCards = window.customCards || [];
    /* the card editor is a separate file (magic-cards-editor.js, about half of the code) loaded only when a card is edited – so a dashboard does not download and parse it.
       It is run by a DIRECT eval right here, so that it sees everything defined in this scope (h, walk, clone, McdCard …). The file is cached by its version (?v=). */
    const edBase = (() => {
      let b = '';
      try { const m = /([a-z][a-z0-9+.-]*:\/\/[^\s)'"]*magic-cards[^\s)'":]*\.js)/.exec(new Error().stack || ''); if (m) b = m[1]; } catch (e) { /* */ }
      if (!b) { try { const r = performance.getEntriesByType('resource').map((x) => x.name).find((n) => /magic-cards[^/]*\.js/.test(n) && !/magic-cards-(template|grid|action|popup|help|library|assets|svg|editor)/.test(n)); if (r) b = r; } catch (e) { /* */ } }
      return b ? b.replace(/[?#].*$/, '').replace(/[^/]*$/, '') : '/local/community/magic-cards/';
    })();
    let edP = null;
    const loadEditor = () => {
      if (customElements.get('magic-cards-editor')) return Promise.resolve(true);
      if (edP) return edP;
      edP = fetch(edBase + 'magic-cards-editor.js?v=2026.12.384').then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
        .then((src) => { eval(src + '\n//# sourceURL=magic-cards-editor.js'); return !!customElements.get('magic-cards-editor'); }) /* direct eval: the editor sees the whole scope of define() */
        .catch((e) => { edP = null; console.warn('[magic-cards] failed to load the editor (magic-cards-editor.js)', e); return false; });
      return edP;
    };
    window.__mcdEdLoad = loadEditor;
    /* ═════════════ own card renderer (replacement for custom:button-card) ═════════════
     * The <mcd2-card> element understands the configuration generated by the designer (the format is compatible with button-card):
     *   entity, tap_action / hold_action / double_tap_action, show_ripple, extra_styles,
     *   styles { card, grid, custom_fields{…} }, custom_fields { name: 'HTML' | '[[[ template ]]]' | { card: {…} } },
     *   state [ { operator, value, styles, custom_fields, extra_styles } ], variables.
     * Templates [[[ … ]]] receive: states, entity, user, hass, variables, config, html.
     * Nested cards: custom:button-card / custom:mcd2-card → mcd2-card, custom:xyz → <xyz>, others through Home Assistant helpers. */
    const MCD_TPL = /^\s*\[\[\[([\s\S]*)\]\]\]\s*$/;
    const MCD_FN = new Map();
    const mcdFn = (body) => {
      let f = MCD_FN.get(body);
      if (f === undefined) {
        let b = body;
        if (!/\breturn\b/.test(b)) b = 'return (' + b.trim().replace(/;\s*$/, '') + ');';
        try { f = new Function('states', 'entity', 'user', 'hass', 'variables', 'config', 'html', 'keypad', 'slider', 'select', b); } catch (e) { f = null; console.warn('[magic-cards] error in template:', e.message); }
        MCD_FN.set(body, f);
      }
      return f;
    };
    const mcdTpl = (v, x) => {
      if (typeof v !== 'string') return v;
      const m = MCD_TPL.exec(v); if (!m) return v;
      const f = mcdFn(m[1]); if (!f) return undefined;
      try { return f.call(x.self, x.hass.states, x.entity, x.hass.user, x.hass, x.vars, x.cfg, (s) => s, (() => { const r = kpRoot(x.self); return r && r._kpPub ? r._kpPub() : KP_EMPTY; })(), (() => { const r = kpRoot(x.self); return slSafe((r && r._slv) || SL_EMPTY); })(), (() => { const r = kpRoot(x.self); return seSafe((r && r._sev) || SE_EMPTY); })()); } catch (e) { if (!x.self._warned) { x.self._warned = true; console.warn('[magic-cards] template failed:', e.message); } return undefined; }
    };
    const mcdDeep = (o, x) => {
      if (typeof o === 'string') return mcdTpl(o, x);
      if (Array.isArray(o)) return o.map((i) => mcdDeep(i, x));
      /* actions are not evaluated in advance – templates in the action data are evaluated only at click time (actData) */
      if (o && typeof o === 'object') { const r = {}; Object.keys(o).forEach((k) => { r[k] = /^(tap|hold|double_tap)_action$/.test(k) ? o[k] : mcdDeep(o[k], x); }); return r; }
      return o;
    };
    const mcdCss = (list, x) => {
      let s = '';
      (Array.isArray(list) ? list : []).forEach((it) => {
        if (!it || typeof it !== 'object') return;
        Object.keys(it).forEach((k) => { const v = mcdTpl(it[k], x); if (v !== undefined && v !== null && v !== '') s += k + ':' + v + ';'; });
      });
      return s;
    };
    const MCD_BASE = ':host{display:block;position:relative;height:100%;border-radius:inherit}div>magic-cards{display:block;height:100%}'
      + 'ha-card{display:flex;justify-content:center;align-items:center;box-sizing:border-box;position:relative;overflow:hidden;cursor:pointer;line-height:normal;padding:4% 0;text-transform:none;font-weight:400;font-size:1.2rem;text-align:center;letter-spacing:normal;width:100%;'
      + '-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;'
      + 'background:var(--ha-card-background,var(--card-background-color,#fff));border-radius:var(--ha-card-border-radius,12px);box-shadow:var(--ha-card-box-shadow,none);color:var(--primary-text-color,inherit)}'
      + 'ha-card.disabled{pointer-events:none;cursor:default}'
      + '#container{display:grid;width:100%;height:100%;text-align:center;align-items:center}'
      + '.cf{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.err{color:var(--error-color,red);font-size:12px;padding:6px;white-space:normal}';
    const mcdOps = {
      '==': (a, b) => (isNaN(a) || isNaN(b) || a === '' || b === '' ? String(a) === String(b) : +a === +b),
      '!=': (a, b) => !mcdOps['=='](a, b),
      '<': (a, b) => +a < +b, '<=': (a, b) => +a <= +b, '>': (a, b) => +a > +b, '>=': (a, b) => +a >= +b,
      regex: (a, b) => { try { return new RegExp(b).test(String(a)); } catch (e) { return false; } },
    };
    let mcdHelpers = null;
    class McdCard extends HTMLElement {
      constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `<style>${MCD_BASE}</style><style id="x"></style><ha-card id="card"><div id="container"></div></ha-card>`;
        const q = (s) => this.shadowRoot.querySelector(s);
        this._card = q('#card'); this._box = q('#container'); this._xs = q('#x');
        this._f = {}; this._c = {}; this._sig = {};
        /* "mouse over card" state: only for mouse / pen, touch has no hover */
        this._hover = false;
        const hv = (on) => (e) => { if (e && e.pointerType === 'touch') return; if (this._hover === on) return; this._hover = on; this._hoverTick(); };
        this.addEventListener('pointerenter', hv(true));
        this.addEventListener('pointerleave', (e) => { hv(false)(e); if (e && e.pointerType === 'touch') return; this._hovAt(-1e9, -1e9); });
        /* "mouse over object" state: the cursor position is compared with the object box (also works for objects that do not take clicks) */
        this.addEventListener('pointermove', (e) => { if (!this._hvObj || e.pointerType === 'touch') return; this._hvXY = [e.clientX, e.clientY]; if (this._hvRaf) return; this._hvRaf = requestAnimationFrame(() => { this._hvRaf = 0; if (this._hvXY) this._hovAt(this._hvXY[0], this._hvXY[1]); }); });
        /* "pressed" (@press) and "after a tap" (@tap[:ms]) object states: like the hover, the pointer position is compared with the object boxes */
        this._prSet = null; this._tpT = {};
        this.addEventListener('pointerdown', (e) => {
          if ((!this._prObj && !this._tpObj) || e.button > 0) return;
          this._pd = [e.clientX, e.clientY, Date.now()];
          if (this._prObj) this._prAt(e.clientX, e.clientY);
          const done = (ev) => {
            window.removeEventListener('pointerup', done, true); window.removeEventListener('pointercancel', done, true);
            const pd = this._pd; this._pd = null; if (this._prObj) this._prAt(-1e9, -1e9);
            if (ev.type === 'pointerup' && pd && this._tpObj && Math.hypot(ev.clientX - pd[0], ev.clientY - pd[1]) < 12 && Date.now() - pd[2] < 900) this._tpFlash(pd[0], pd[1]);
          };
          window.addEventListener('pointerup', done, true); window.addEventListener('pointercancel', done, true);
        }, true); /* capture phase: an object inside a group / tab is a nested card that handles its own click and may stop the event before it bubbles up to this card */
        this._wire();
      }
      /* the animation after a tap (Jelly / Bounce / Pulse): it only scales / moves the object (transform, added to its own transform), so the glass and the edge light stay intact */
      _tapAnim(el, c) {
        if (!el || !el.animate) return; const now = Date.now(); if (el.__ta && now - el.__ta < 80) return; el.__ta = now;
        const g = (c.g === undefined || c.g === '' || isNaN(+c.g) ? 100 : +c.g) / 100, S = (k) => +(1 + (k - 1) * g).toFixed(4), ms = (c.ms !== undefined && c.ms !== '' && +c.ms > 0) ? +c.ms : null;
        const A = {
          jelly: { ms: 700, kf: [[1, 1], [1.1, 0.92], [0.95, 1.06], [1.03, 0.98], [0.99, 1.01], [1, 1]].map(([x, y]) => ({ transform: 'scale(' + S(x) + ',' + S(y) + ')' })) },
          bounce: { ms: 520, kf: [[0, 1, 1], [-10, 0.98, 1.04], [0, 1.05, 0.95], [-4, 0.99, 1.02], [0, 1, 1]].map(([y, x, z]) => ({ transform: 'translateY(' + (y * g).toFixed(2) + 'px) scale(' + S(x) + ',' + S(z) + ')' })) },
          pulse: { ms: 380, kf: [1, 1.08, 1].map((k) => ({ transform: 'scale(' + S(k) + ')' })) },
        }[c.a];
        if (!A) return;
        try { el.animate(A.kf, { duration: ms || A.ms, easing: 'ease-in-out', composite: 'add' }); } catch (e) { /* */ }
      }
      /* pressed / tapped object states (the same box test as _hovAt, nested cards included) */
      _prHas(n) {
        if (this._prSet && this._prSet.has(n)) return true;
        return Object.keys(this._f || {}).some((k) => { const e = this._f[k] && this._f[k].el; return !!(e && e._prHas && e._prHas(n)); });
      }
      _prAt(px, py) {
        const hit = new Set();
        Object.keys(this._f || {}).forEach((n) => { const f = this._f[n]; if (!f || !f.d) return; const r = f.d.getBoundingClientRect(); if (px >= r.left && px <= r.right && py >= r.top && py <= r.bottom) hit.add(n); });
        this._prSet = hit;
        let key = [...hit].sort().join('|');
        Object.keys(this._f || {}).forEach((n) => { const e = this._f[n] && this._f[n].el; if (e && e._prAt) key += '/' + e._prAt(px, py); });
        const ch = key !== (this._prKey || ''); this._prKey = key;
        if (ch && this._prObj && this._card && this._hass) this._update();
        return key;
      }
      _tpHas(n, ms) {
        const t = this._tpT && this._tpT[n]; if (t && Date.now() - t < ms) return true;
        return Object.keys(this._f || {}).some((k) => { const e = this._f[k] && this._f[k].el; return !!(e && e._tpHas && e._tpHas(n, ms)); });
      }
      _tpMark(px, py, now) {
        Object.keys(this._f || {}).forEach((n) => { const f = this._f[n]; if (!f || !f.d) return; const r = f.d.getBoundingClientRect(); if (px >= r.left && px <= r.right && py >= r.top && py <= r.bottom) { this._tpT[n] = now; const tc = this._c && this._c.mc_taps && this._c.mc_taps[n]; if (tc) this._tapAnim(f.d, tc); } });
        Object.keys(this._f || {}).forEach((n) => { const e = this._f[n] && this._f[n].el; if (e && e._tpMark) e._tpMark(px, py, now); });
      }
      _tpFlash(px, py) {
        this._tpMark(px, py, Date.now());
        if (this._card && this._hass) this._update();
        const ms = new Set(); const re = /@tap(?::(\d+))?/g; const js = JSON.stringify(this._c); let m; while ((m = re.exec(js))) ms.add(m[1] ? +m[1] : 400);
        ms.forEach((d) => setTimeout(() => { if (this.isConnected && this._card && this._hass) this._update(); }, d + 30));
      }
      /* templates of nested cards are evaluated by the parent, so hover is also looked up in the cards below it */
      _hovHas(n) {
        if (this._hovSet && this._hovSet.has(n)) return true;
        return Object.keys(this._f || {}).some((k) => { const e = this._f[k] && this._f[k].el; return !!(e && e._hovHas && e._hovHas(n)); });
      }
      _hovAt(px, py) {
        const hit = new Set();
        Object.keys(this._f || {}).forEach((n) => { const f = this._f[n]; if (!f || !f.d) return; const r = f.d.getBoundingClientRect(); if (px >= r.left && px <= r.right && py >= r.top && py <= r.bottom) hit.add(n); });
        this._hovSet = hit;
        let key = [...hit].sort().join('|');
        Object.keys(this._f || {}).forEach((n) => { const e = this._f[n] && this._f[n].el; if (e && e._hovAt) key += '/' + e._hovAt(px, py); });
        const ch = key !== (this._hovKey || '');
        this._hovKey = key;
        if (ch && this._hvObj && this._card && this._hass) this._update();
        return key;
      }
      /* card hover also applies to nested cards (objects with their own wrapper) – determined from the topmost parent */
      _isHover() { if (this._hover) return true; const r = this.getRootNode && this.getRootNode(), hst = r && r.host; return !!(hst && hst._isHover && hst._isHover()); }
      _hoverTick() {
        if (this._card && this._hass && this._c && Array.isArray(this._c.state) && this._c.state.some((x) => x && x.operator === 'hover')) this._update();
        Object.keys(this._f || {}).forEach((n) => { const e = this._f[n] && this._f[n].el; if (e && e._hoverTick) e._hoverTick(); });
      }
      setConfig(c, soft) {
        this._c = JSON.parse(JSON.stringify(c || {}));
        this._prObj = JSON.stringify(this._c).includes('@press'); this._tpObj = JSON.stringify(this._c).includes('@tap'); this._hvObj = JSON.stringify(this._c).includes('@hover'); if (!soft) { this._hovSet = null; this._hovKey = ''; }
        /* soft = the parent only re-evaluated its templates (e.g. a text that shows the playing time): the fields are kept and updated in place – rebuilding them would drop a slider that is being dragged */
        if (!soft || !this._f) { this._box.textContent = ''; this._f = {}; this._sig = {}; this._rip = null; this._tb = null; this._tbSig = ''; this._tcur = undefined; this._tph = null; this._tseq = (this._tseq || 0) + 1; }
        this._tm = JSON.stringify(this._c).includes('const tm = (x)'); this._tmStart();
        this._seu = /(^|[^\w."'-])select\s*[.\[]/.test(JSON.stringify(this._c).replace(/\\n/g, ' '));
        this._tpu = JSON.stringify(this._c).indexOf('__mcdTabCur') >= 0; /* the template reads the active tab of a Tabs object → redrawn on tab change */
        this._slu = /(^|[^\w."'-])slider\s*[.\[]/.test(JSON.stringify(this._c).replace(/\\n/g, ' ')); /* the template reads slider.value → it is redrawn while the slider is dragged */
        this._kpu = /(^|[^\w-])keypad(?![\w-])/.test(JSON.stringify(this._c)); /* the template uses the keypad variable → it is redrawn when the entered code changes */
        const old = this._card.querySelector('ha-ripple'); if (old) old.remove();
        const oa = this._c.mc_oact && typeof this._c.mc_oact === 'object' ? this._c.mc_oact : null; /* actions of the active object state (see buildInner) */
        const a = (k) => (oa && oa[k] && oa[k].action ? oa[k] : this._c[k] && this._c[k].action ? this._c[k] : null);
        this._tap = a('tap_action') || (this._c.entity ? { action: 'toggle' } : null); this._hold = a('hold_action'); this._dbl = a('double_tap_action');
        const on = (z) => !!z && z.action !== 'none';
        this._has = on(this._tap) || on(this._hold) || on(this._dbl);
        const hc = (m) => !!m && Object.keys(m).some((k) => m[k] && m[k].card);
        this._card.classList.toggle('disabled', !this._has && !hc(this._c.custom_fields) && !(Array.isArray(this._c.state) && this._c.state.some((z) => z && hc(z.custom_fields))));
        if (this._has && this._c.show_ripple !== false && customElements.get('ha-ripple')) this._card.prepend(document.createElement('ha-ripple'));
        this._update();
      }
      get hass() { return this._hass; }
      set hass(h) { this._hass = h; this._update(); }
      /* state conditions with time (the "Time" step from the helper) depend on the clock → the card is recalculated every second */
      connectedCallback() { this._tmStart(); if (this._c && this._c.mc_tabs) TAB_REG.add(this); if (!this._tbL) { this._tbL = (e) => { const T = this._c && this._c.mc_tabs; if (T && e.detail && e.detail.oid === T.oid && this._card && this._hass) this._update(); }; window.addEventListener('mcd-tab-change', this._tbL); } if (!this._slL) { this._slL = (e) => { if (this._slu && this._hass && this._card && kpRoot(this) === e.detail) this._update(); }; window.addEventListener('mc-slider-live', this._slL); } if (!this._seL) { this._seL = (e) => { if (this._seu && this._hass && this._card && kpRoot(this) === e.detail) this._update(); }; window.addEventListener('mc-select-live', this._seL); } if (!this._tpL) { this._tpL = () => { if (this._tpu && this._hass && this._card) this._update(); }; window.addEventListener('mcd-tab-pub', this._tpL); } if (!this._kpL) { this._kpL = (e) => { if (this._kpu && this._hass && this._card && kpRoot(this) === e.detail) this._update(); }; window.addEventListener('mc-keypad-change', this._kpL); } }
      disconnectedCallback() { TAB_REG.delete(this); if (this._tbL) { window.removeEventListener('mcd-tab-change', this._tbL); this._tbL = null; } if (this._tmI) { clearInterval(this._tmI); this._tmI = null; } if (this._tpL) { window.removeEventListener('mcd-tab-pub', this._tpL); this._tpL = null; } if (this._slL) { window.removeEventListener('mc-slider-live', this._slL); this._slL = null; } if (this._seL) { window.removeEventListener('mc-select-live', this._seL); this._seL = null; } if (this._kpL) { window.removeEventListener('mc-keypad-change', this._kpL); this._kpL = null; } }
      _tmStart() {
        if (this._tmI || !this.isConnected) return;
        this._tmI = setInterval(() => { if (this._tm && this._hass && this.isConnected) this._update(); }, 1000);
      }
      getCardSize() { return 1; }
      /* ───── akcie ───── */
      _wire() {
        const c = this._card;
        let st = null, lt = 0, dt = null;
        const on = (z) => !!z && z.action && z.action !== 'none';
        const inside = (ev) => ev.composedPath().some((n) => n && n.tagName && /^(MCD-SLIDER|MCD-BUTTONS)$/.test(n.tagName) || (n.classList && n.classList.contains('mc-tabbar')));
        c.addEventListener('pointerdown', (ev) => {
          if (!this._has || ev.button > 0 || inside(ev)) return;
          ev.stopPropagation();
          st = { x: ev.clientX, y: ev.clientY, held: false, t: on(this._hold) ? setTimeout(() => { if (st) { st.held = true; this._run(this._hold); } }, 500) : 0 };
        });
        c.addEventListener('pointermove', (ev) => { if (st && Math.abs(ev.clientX - st.x) + Math.abs(ev.clientY - st.y) > 14) { clearTimeout(st.t); st = null; } });
        const end = (ev) => {
          if (!st) return; const s = st; st = null; clearTimeout(s.t);
          if (ev.type === 'pointercancel' || s.held) return;
          ev.stopPropagation();
          if (on(this._dbl)) {
            const now = Date.now();
            if (lt && now - lt < 280) { clearTimeout(dt); lt = 0; this._run(this._dbl); } else { lt = now; dt = setTimeout(() => { lt = 0; this._run(this._tap); }, 280); }
          } else this._run(this._tap);
        };
        c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
        c.addEventListener('contextmenu', (ev) => { if (this._has && on(this._hold)) ev.preventDefault(); });
      }
      _fire(type, detail) { this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true })); }
      _run(a) {
        if (!a || !a.action || a.action === 'none') return;
        const hs = this._hass, e = a.entity || this._c.entity;
        switch (a.action) {
          case 'toggle': if (hs && e) hs.callService('homeassistant', 'toggle', { entity_id: e }); break;
          case 'more-info': if (e) this._fire('hass-more-info', { entityId: e }); break;
          case 'navigate': if (a.navigation_path) { history[a.navigation_replace ? 'replaceState' : 'pushState'](null, '', a.navigation_path); window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: !!a.navigation_replace } })); } break;
          case 'url': if (a.url_path) window.open(a.url_path, a.new_tab === false ? '_self' : '_blank'); break;
          case 'perform-action': case 'call-service': {
            const sv = String(a.perform_action || a.service || '').split('.'); if (!hs || sv.length < 2) break;
            hs.callService(sv[0], sv.slice(1).join('.'), actData(Object.assign({}, a.data || a.service_data || {}), hs, e), actData(a.target, hs, e));
            break;
          }
          case 'fire-dom-event': this._fire('ll-custom', a); break;
          case 'magic-page': this._fire('mc-view', { page: a.page || 'next' }); break;
          case 'magic-tab': tabAct(this, a); break;
          case 'magic-live': liveAct(this, a, hs); break;
          case 'magic-popup': if (a.popup && window.MagicCardsPopup) window.MagicCardsPopup.open(popupReq(a)); break;
          case 'magic-keypad': this._fire('mc-keypad', { key: a.key || '1' }); break;
          case 'magic-lock': this._fire('mc-lock', {}); break;
          case 'magic-theme': this._fire('mc-theme', { theme: a.theme }); break;
          case 'magic-state': this._fire('mc-state', { state: a.state, mode: a.mode }); break;
          default: break;
        }
      }
      /* ───── vyhodnotenie ───── */
      _x() {
        const hass = this._hass || { states: {}, user: {} };
        return { self: this, hass, entity: this._c.entity ? hass.states[this._c.entity] : undefined, vars: this._c.variables || {}, cfg: this._c };
      }
      _match(x) {
        const L = Array.isArray(this._c.state) ? this._c.state : []; let def = null;
        for (const s of L) {
          if (!s) continue;
          const op = s.operator || '==';
          if (op === 'default') { def = def || s; continue; }
          let ok = false;
          if (op === 'hover') ok = this._isHover();
          else if (op === 'template') ok = !!mcdTpl(s.value, x);
          else if (x.entity && mcdOps[op]) ok = mcdOps[op](x.entity.state, mcdTpl(s.value, x));
          if (ok) return s;
        }
        return def;
      }
      _sty(el, css) { if (el._cs !== css) { el._cs = css; el.style.cssText = css; } }
      _update() {
        const c = this._c; if (!c || !this._card || !this._hass) return;
        const x = this._x(), sm = this._match(x) || {}, cat = (k, n) => (((c.styles || {})[k]) ? ((n === undefined ? c.styles[k] : (c.styles[k] || {})[n]) || []) : []).concat(((sm.styles || {})[k] ? (n === undefined ? sm.styles[k] : (sm.styles[k] || {})[n]) || [] : []));
        let xs = String(mcdTpl(c.extra_styles, x) || '') + '\n' + String(mcdTpl(sm.extra_styles, x) || '');
        if (this._xt !== xs) { this._xt = xs; this._xs.textContent = xs; }
        this._sty(this._card, mcdCss(cat('card'), x));
        this._sty(this._box, mcdCss(cat('grid'), x));
        const names = Object.keys(c.custom_fields || {}); Object.keys(sm.custom_fields || {}).forEach((n) => { if (!names.includes(n)) names.push(n); });
        names.forEach((n) => {
          let f = this._f[n];
          const v = sm.custom_fields && sm.custom_fields[n] !== undefined ? sm.custom_fields[n] : c.custom_fields[n];
          if (!f) {
            /* as in button-card: ordinary fields go before fields with a nested card */
            const d = document.createElement('div'); d.id = n; const isCard = !!(v && typeof v === 'object' && v.card); d._card = isCard;
            if (isCard) this._box.append(d); else this._box.insertBefore(d, Array.prototype.find.call(this._box.children, (ch) => ch._card) || null);
            f = this._f[n] = { d, mode: '', html: null };
          }
          { const cn = v && typeof v === 'object' && v.card ? '' : 'cf'; if (f.d.className !== cn) f.d.className = cn; } /* write only a change (a repeated write is a DOM mutation on every state update) */
          this._sty(f.d, mcdCss(cat('custom_fields', n), x) + 'grid-area:' + n + ';');
          if (v && typeof v === 'object' && v.card) this._child(f, v.card, x, v.do_not_eval);
          else {
            if (f.mode !== 'html') { f.d.textContent = ''; f.mode = 'html'; f.html = null; f.el = null; f.sig = null; }
            let html = mcdTpl(typeof v === 'string' ? v : '', x); html = html == null ? '' : String(html);
            if (f.html !== html) { f.html = html; f.d.innerHTML = html; }
          }
        });
        Object.keys(this._f).forEach((n) => { if (!names.includes(n)) { this._f[n].d.remove(); delete this._f[n]; } });
        this._tabs();
        this._ripFix();
      }
      /* ───── tabs: a group with the layout "Tabs" – one page visible, the tab strip, the slide + fade transition ───── */
      _tabGo(spec, wrap) {
        const T = this._c && this._c.mc_tabs; if (!T || !T.ids.length) return;
        const n = T.ids.length, i = T.ids.indexOf(tabCur(T, this._hass)); let j = -1;
        if (spec === 'next' || spec === 'prev') { j = i + (spec === 'next' ? 1 : -1); if (j < 0 || j >= n) { if (wrap === false) return; j = (j + n) % n; } }
        else { const q = String(spec).toLowerCase(); j = T.ids.findIndex((id, k) => id === spec || String(T.names[k] || '').toLowerCase() === q || String(T.values[k] || '').toLowerCase() === q); }
        if (j < 0 || T.ids[j] === T.ids[i]) return;
        tabSet(T, T.ids[j], this._hass);
      }
      /* resets what a transition leaves on the pages (3D flip / cover) */
      _tabClean() { if (this._tpn) { this._tpn.style.overflow = this._tpn.__tov || ''; this._tpn = null; } Object.keys(this._f).forEach((n) => { const d = this._f[n].d, st = d.style; if (d.__tsv) { st.backfaceVisibility = d.__tsv[0]; st.zIndex = d.__tsv[1]; st.transformOrigin = d.__tsv[2]; d.__tsv = null; } }); }
      _tabSave(...els) { els.forEach((d) => { if (!d.__tsv) d.__tsv = [d.style.backfaceVisibility, d.style.zIndex, d.style.transformOrigin]; }); }
      /* the transition between two pages: "out then in" types (slide, fade, zoom, blur) and types where both pages move at once (flip Y / X) */
      _tabAnim(T, from, to) {
        const fd = this._f[from] && this._f[from].d, td = this._f[to] && this._f[to].d, ti0 = T.ids.indexOf(to), fi0 = T.ids.indexOf(from);
        const ti = T.leaves && T.leaves[fi0] ? fi0 : ti0; /* the tab that is being opened chooses the transition – unless the tab that is left asks to use its own one when leaving */
        const A = (T.anims && T.anims[ti]) || T.anim || 'slide'; /* the animation of that tab wins over the one of the group */
        /* 'slidenf' (Slide, no fade) moves both pages at once; 'zoomnf' (Zoom, no fade) shrinks the old page to a point and grows the new one from it - both use only transform, so no page gets an opacity < 1 (a page with opacity is a backdrop root: the glass / blur-behind effects inside it would not see the card background during the transition) */
        const SIM = ['flipy', 'flipx', 'slidenf'].includes(A);
        const mt = T.mss && T.mss[ti], ms = mt != null && mt !== '' ? Number(mt) : (T.ms !== undefined && !(T.anims && T.anims[ti]) ? T.ms : (A === 'flipy' || A === 'flipx' ? 500 : A === 'slidenf' || A === 'zoomnf' ? 400 : 300));
        if (!fd || !td || A === 'none' || !(ms > 0) || !fd.animate || tabLoad(T.oid).quiet) return;
        const inv = !!(T.invs && T.invs[T.ids.indexOf(from)]); /* “Invert when leaving this tab”: the direction of the movement is reversed (zoom in instead of out, slide / flip the other way) */
        const seq = this._tseq = (this._tseq || 0) + 1, dir = (T.ids.indexOf(to) > T.ids.indexOf(from) ? 1 : -1) * (inv ? -1 : 1);
        if (SIM) {
          this._tabSave(fd, td);
          const P = 'perspective(1400px) ', o = { duration: ms, easing: 'ease-in-out' };
          let kf1, kf2, org1 = '', org2 = '';
          if (A === 'flipy' || A === 'flipx') {
            const ax = A === 'flipy' ? 'rotateY' : 'rotateX';
            kf1 = [{ transform: P + ax + '(0deg)' }, { transform: P + ax + '(' + (-dir * 180) + 'deg)' }];
            kf2 = [{ transform: P + ax + '(' + (dir * 180) + 'deg)' }, { transform: P + ax + '(0deg)' }];
            fd.style.backfaceVisibility = td.style.backfaceVisibility = 'hidden';
          }
          if (A === 'slidenf') {
            kf1 = [{ transform: 'translateX(0)' }, { transform: 'translateX(' + (-dir * 100) + '%)' }];
            kf2 = [{ transform: 'translateX(' + (dir * 100) + '%)' }, { transform: 'translateX(0)' }];
            const pn = fd.parentNode; if (pn && pn.style && !this._tpn) { this._tpn = pn; pn.__tov = pn.style.overflow; pn.style.overflow = 'hidden'; } /* the pages slide out of / into the area of the Tabs object */
          }
          fd.style.transformOrigin = org1; td.style.transformOrigin = org2;
          this._tph = 'sim'; this._tfrom = from; td.style.display = '';
          const a1 = fd.animate(kf1, Object.assign({ fill: 'forwards' }, o)), a2 = td.animate(kf2, o);
          a1.onfinish = () => {
            if (this._tseq !== seq) return;
            this._tph = null; fd.style.display = 'none'; a1.cancel(); a2.cancel(); this._tabClean();
          };
          return ms;
        }
        const half = ms / 2, dist = A === 'slide' ? 28 : 0;
        /* the page keeps its own filter (blur / dark of a locked tab) during the whole transition – a keyframe filter would replace it until the end */
        const kf = (base, F) => {
          const bf = base || 'none', bl = bf === 'none' ? 'blur(10px)' : bf + ' blur(10px)';
          if (A === 'zoomnf') { const Z = { transform: 'scale(0)' }, R0 = bf === 'none' ? { transform: 'none' } : { transform: 'none', filter: bf }; /* no filter key unless the page has its own (a locked tab): even ilter: none in an animation makes the page a backdrop root while it runs */ return F ? [R0, Object.assign({}, R0, Z)] : [Object.assign({}, R0, Z), R0]; } /* no opacity at all */
          const OUT = { zoom: { transform: inv ? 'scale(1.12)' : 'scale(.88)', opacity: 0 }, blur: { filter: bl, opacity: 0 } }[A] || { transform: 'translateX(' + (-dir * dist) + 'px)', opacity: 0 };
          const INN = { zoom: { transform: inv ? 'scale(.88)' : 'scale(1.12)', opacity: 0 }, blur: { filter: bl, opacity: 0 } }[A] || { transform: 'translateX(' + (dir * dist) + 'px)', opacity: 0 };
          const REST = { transform: 'none', opacity: 1, filter: bf };
          return F ? [Object.assign({}, REST), Object.assign({}, REST, OUT)] : [Object.assign({}, REST, INN), Object.assign({}, REST)];
        };
        this._tph = 'out'; this._tfrom = from;
        const a1 = fd.animate(kf(fd.style.filter, true), { duration: half, easing: 'ease-in', fill: 'forwards' }); /* read before _tlSync clears the lock filter of the page that is left */
        a1.onfinish = () => {
          if (this._tseq !== seq) return;
          this._tph = null; fd.style.display = 'none'; a1.cancel();
          td.style.display = ''; td.animate(kf(td.style.filter, false), { duration: half, easing: 'ease-out' }); /* _tlSync has set the lock filter of the new page by now */
        };
        return ms; /* the whole length of the transition – the keypad of a locked tab waits for it */
      }
      /* return to the chosen tab N seconds after the last click into the Tabs object (the timer restarts with every click; the editor does not use it) */
      _tabRet(T, cur) {
        if (!T || !T.retTab || !(T.retSec > 0)) { clearTimeout(this._trT); this._trT = 0; if (this._trL) { this.removeEventListener('pointerdown', this._trL, true); this._trL = null; } return; }
        const arm = () => {
          clearTimeout(this._trT);
          this._trT = setTimeout(() => {
            const T2 = this._c && this._c.mc_tabs; if (!T2 || !T2.retTab || !this.isConnected) return;
            if (tabCur(T2, this._hass) !== T2.retTab) tabSet(T2, T2.retTab, this._hass);
          }, T.retSec * 1000);
        };
        if (!this._trL) { this._trL = () => { const T2 = this._c && this._c.mc_tabs; if (T2 && T2.retTab) { T.retSec = T2.retSec; T.retTab = T2.retTab; arm(); } }; this.addEventListener('pointerdown', this._trL, true); }
        if (this._trSeen !== cur) { this._trSeen = cur; if (cur !== T.retTab) arm(); else clearTimeout(this._trT); }
      }
      /* ───── tab lock: the page of a locked tab is covered by a layer (blur / dark / normal) with a keypad on top ───── */
      _tlClear(anim) { /* anim: true = fade out 220 ms, a number = fade out in that many ms (leaving the tab) */
        clearTimeout(this._tlT); this._tlT = 0;
        const ov = this._tlEl; this._tlEl = null; this._tlLayer = null;
        if (this._tlPage) { this._tlPage.style.filter = ''; this._tlPage.style.webkitFilter = ''; this._tlPage = null; }
        const root = kpRoot(this); if (root && root._tl && root._tl.host === this) { root._tl = null; root._kpChange && root._kpChange(); }
        if (ov && ov.isConnected) { if (anim && ov.animate) { ov.style.pointerEvents = 'none'; const a = ov.animate([{ opacity: 1 }, { opacity: 0 }], { duration: typeof anim === 'number' ? anim : 220, fill: 'forwards' }); a.onfinish = a.oncancel = () => ov.remove(); } else ov.remove(); }
      }
      _tlSync(T, cur, area, wait) { /* wait: ms of the tab transition that has just started – the keypad shows after it */
        const L = T && T.locks ? T.locks[T.ids.indexOf(cur)] : null, key = T.oid + '/' + cur, prev = this._tlKey, out = prev && prev !== key ? 120 : 0; /* leaving a locked tab: its keypad fades out quickly */
        if (prev && prev !== key) { const pu = TAB_UNLOCK[prev]; if (pu && pu.relock === 'leave') delete TAB_UNLOCK[prev]; } /* leaving the tab locks it again */
        this._tlKey = key;
        if (L && L.relock === 'time' && TAB_UNLOCK[key] && !this._tlPd) { this._tlPd = () => { const e = TAB_UNLOCK[this._tlKey]; if (e && e.arm) e.arm(); }; this.addEventListener('pointerdown', this._tlPd, true); }
        if (!L || TAB_UNLOCK[key]) { this._tlClear(out); return; }
        if (this._tlEl && this._tlEl.isConnected && this._tlEl.__key === key) { this._tlEl.style.gridArea = area; if (this._tlLayer && this._hass) this._tlLayer.hass = this._hass; return; }
        this._tlClear(out); this._tlBuild(T, L, key, area, wait);
      }
      _tlBuild(T, L, key, area, wait) {
        const root = kpRoot(this), st = TAB_FAIL[key] = TAB_FAIL[key] || { fails: 0, until: 0 };
        const verify = (code) => {
          if (st.until && Date.now() < st.until) return false;
          if (kpPinHash(L.salt || '', String(code)) === L.hash) { st.fails = 0; return true; }
          st.fails++; const mx = L.tries === undefined || L.tries === '' ? 5 : parseInt(L.tries, 10) || 0;
          if (mx > 0 && st.fails >= mx) { st.fails = 0; st.until = Date.now() + (parseFloat(L.pause) > 0 ? parseFloat(L.pause) : 30) * 1000; }
          return false;
        };
        const unlock = () => this._tlUnlock(T, L, key);
        const ov = document.createElement('div'); ov.className = 'mc-tl'; ov.__key = key; this._tlEl = ov;
        const JC = { left: 'flex-start', center: 'center', right: 'flex-end' }, AI = { top: 'flex-start', middle: 'center', bottom: 'flex-end' };
        ov.style.cssText = `grid-area:${area};position:relative;z-index:${T.flat ? T.zb + 500 * T.zm : 30};display:flex;justify-content:${JC[L.hpos] || 'center'};align-items:${AI[L.vpos] || 'flex-start'};box-sizing:border-box;overflow:hidden;min-width:0;min-height:0;pointer-events:auto;border-radius:inherit;touch-action:manipulation`;
        const bl = L.blur === undefined ? 8 : parseFloat(L.blur), br = L.bright === undefined ? 60 : parseFloat(L.bright), f = [];
        if ((L.view === 'blur' || L.view === 'blurdim') && bl > 0) f.push(`blur(${bl}px)`);
        if ((L.view === 'dim' || L.view === 'blurdim') && !isNaN(br) && br !== 100 && br >= 0) f.push(`brightness(${br}%)`);
        if (L.apply === 'all') { ov.style.backdropFilter = ov.style.webkitBackdropFilter = f.join(' ') || 'none'; if (L.tint && L.view !== 'none') ov.style.background = L.tint; }
        else { /* only the objects of the tab are blurred / darkened – the background of the card stays sharp */
          const pg = this._f[key.slice(String(T.oid).length + 1)]; const pd = pg && pg.d;
          if (pd && f.length) { pd.style.filter = pd.style.webkitFilter = f.join(' '); this._tlPage = pd; }
        }
        ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'wheel'].forEach((t) => ov.addEventListener(t, (e) => e.stopPropagation(), { passive: true }));
        const base = root && root._lkBase, pinObjs = base && Array.isArray(base.objects) && base.objects.some((o) => o && o.lockrole === 'pin');
        if (L.kb === 'pin' && pinObjs) {
          /* own keypad: the objects marked “PIN keypad” (the same ones as for the card lock); the keys report to the card, which asks this lock to check the code */
          try {
            const el = document.createElement(window.MCD_RENDERER === 'button-card' && customElements.get('button-card') ? 'button-card' : 'mcd2-card');
            el.setConfig(buildConfig(projectLock(base, 'pin'))); if (this._hass) el.hass = this._hass; this._tlLayer = el;
            const pw = parseFloat(base.width), ph = parseFloat(base.height);
            const ox = parseFloat(L.ox) || 0, oy = parseFloat(L.oy) || 0;
            el.style.cssText = `transform:translate(${ox}px,${oy}px);position:relative;flex:none;width:${pw > 0 && !isRelDim(base.width) ? pw + 'px' : '100%'};height:${ph > 0 && !isRelDim(base.height) ? ph + 'px' : '100%'};max-width:100%;max-height:100%`;
            ov.append(el);
            if (root) { root._tl = { host: this, key, length: L.length, verify, unlock }; if (root._kp) { root._kp.value = ''; root._kp.fb = ''; } root._kpChange(); }
          } catch (e) { /* the built-in keypad below */ }
        }
        if (!ov.firstChild) {
          const kp = document.createElement('mcd2-keypad');
          const ox = parseFloat(L.ox) || 0, oy = parseFloat(L.oy) || 0;
          kp.style.cssText = `position:relative;flex:none;margin:8px;transform:translate(${ox}px,${oy}px);width:min(280px,calc(100% - 16px));height:min(400px,calc(100% - 16px))`;
          const cfg = Object.assign({ type: 'custom:mcd2-keypad', placeholder: 'Enter PIN' }, isObj(L.kp) ? L.kp : {}, { action: '' });
          delete cfg.entity; delete cfg.states; const ln = parseInt(L.length, 10); if (ln > 0) cfg.length = ln; else delete cfg.length;
          kp.setConfig(cfg); if (this._hass) kp.hass = this._hass;
          kp.addEventListener('mcd2-keypad', (e) => { e.stopPropagation(); const d = e.detail; if (!d) return; const ok = verify(d.code); d.result = ok; if (ok) setTimeout(unlock, 350); });
          ov.append(kp);
        }
        this._box.append(ov);
        const kpEl = ov.firstChild;
        if (wait > 0 && kpEl) { /* only the keypad waits for the end of the tab transition – the blur / dark layer is there from the start */
          kpEl.style.opacity = '0'; kpEl.style.pointerEvents = 'none';
          this._tlT = setTimeout(() => {
            this._tlT = 0; if (this._tlEl !== ov) return;
            kpEl.style.opacity = ''; kpEl.style.pointerEvents = '';
            if (kpEl.animate) kpEl.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
          }, wait);
        }
        if (ov.animate) ov.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 });
      }
      _tlUnlock(T, L, key) {
        const e = TAB_UNLOCK[key] = { relock: L.relock || 'leave', t: Date.now() };
        if (e.relock === 'time' && parseFloat(L.secs) > 0) {
          const relock = () => { delete TAB_UNLOCK[key]; TAB_REG.forEach((hs) => { if (hs.isConnected && hs._c && hs._c.mc_tabs && hs._c.mc_tabs.oid === T.oid) hs._tabs(); }); };
          e.arm = () => { clearTimeout(e.tm); e.tm = setTimeout(relock, parseFloat(L.secs) * 1000); }; e.arm();
        }
        this._tlClear(true);
        const root = kpRoot(this); if (root && root._kp) { root._kp.value = ''; root._kp.fb = ''; root._kpChange(); }
        this._tabs();
      }
      _tabs() {
        const T = this._c && this._c.mc_tabs;
        if (!T) { this._tlClear(); TAB_REG.delete(this); if (this._tb) { this._tb.remove(); this._tb = null; } if (this._tar) { this._tar.forEach((x) => x.remove()); this._tar = null; } return; }
        TAB_REG.add(this);
        const cur = tabCur(T, this._hass); tabPub(T, cur); const B = T.bar || {}, show = B.show !== false && T.ids.length > 0 && (T.hides || []).some((x) => !x) !== false;
        const pos = ['top', 'bottom', 'left', 'right'].includes(B.pos) ? B.pos : 'top', vert = pos === 'left' || pos === 'right';
        if (this._tcur !== undefined && this._tcur !== cur) { Object.keys(this._f).forEach((n) => { const d = this._f[n].d; if (d.getAnimations) d.getAnimations().forEach((x) => x.cancel()); }); this._tph = null; this._tabClean(); this._tlWait = this._tabAnim(T, this._tcur, cur) || 0; }
        this._tcur = cur;
        this._tabRet(T, cur);
        const vis = this._tph === 'out' ? this._tfrom : cur, bx = this._box;
        const cols = !show ? 'minmax(0,1fr)' : vert ? (pos === 'left' ? 'auto minmax(0,1fr)' : 'minmax(0,1fr) auto') : 'minmax(0,1fr)';
        const rows = !show ? 'minmax(0,1fr)' : vert ? 'minmax(0,1fr)' : (pos === 'top' ? 'auto minmax(0,1fr)' : 'minmax(0,1fr) auto');
        bx.style.gridTemplateAreas = 'none'; bx.style.gridTemplateColumns = cols; bx.style.gridTemplateRows = rows;
        const pageArea = !show ? '1 / 1' : pos === 'top' ? '2 / 1' : pos === 'left' ? '1 / 2' : '1 / 1';
        this._tlSync(T, cur, pageArea, this._tlWait || 0); this._tlWait = 0;
        T.ids.forEach((id) => { const f = this._f[id]; if (!f) return; const st = f.d.style; st.gridArea = pageArea; st.minWidth = '0'; st.minHeight = '0'; st.display = id === vis || (this._tph === 'sim' && id === this._tfrom) ? '' : 'none'; });
        if (!show) { if (this._tb) { this._tb.remove(); this._tb = null; } if (this._tar) { this._tar.forEach((x) => x.remove()); this._tar = null; } return; }
        if (!this._ts) { this._ts = document.createElement('style'); this._ts.textContent = '.mc-tabbar{display:flex;box-sizing:border-box;min-width:0;min-height:0;pointer-events:auto;overflow:auto}.mc-tabbar button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:var(--tb-fd,row);align-items:var(--tb-ai,center);justify-content:var(--tb-jc,center);gap:6px;white-space:nowrap;padding:var(--tb-pad,6px 14px);border-radius:var(--tb-radius,999px);color:var(--tb-color,inherit);background:var(--tb-bg,transparent);font-size:var(--tb-fs,14px);font-family:var(--tb-ff,inherit);font-weight:var(--tb-fw,500);border:var(--tb-bw,0) var(--tb-bs,solid) var(--tb-bc,currentColor);box-shadow:var(--tb-sh,none);transition:background .2s,color .2s,box-shadow .2s;-webkit-tap-highlight-color:transparent}.mc-tabbar button.on{color:var(--tb-acolor,var(--primary-color,#03a9f4));background:var(--tb-abg,rgba(128,128,128,.25));border:var(--tb-abw,var(--tb-bw,0)) var(--tb-abs,var(--tb-bs,solid)) var(--tb-abc,var(--tb-bc,currentColor));box-shadow:var(--tb-ash,var(--tb-sh,none))}.mc-tabbar.sh{overflow:visible}.mc-tabbar.fill button{flex:1 1 0}.mc-tabbar button ha-icon{--mdc-icon-size:var(--tb-is,18px)}.mc-tabbar.ov{justify-content:flex-start !important}.mc-tabbar.ov{padding:0 20px !important}.mc-tabbar.ov.vt{padding:20px 0 !important}.mc-tabbar.ov.shp{padding:14px 20px !important}.mc-tabbar.ov.vt.shp{padding:20px 14px !important}.mc-tabbar.scr{scrollbar-width:none;touch-action:pan-y;overscroll-behavior:contain}.mc-tabbar.scr.vt{touch-action:pan-x}.mc-tabbar.scr::-webkit-scrollbar{display:none}.mc-tabbar.scr.drag{cursor:grabbing;user-select:none}.mc-tbarrow{all:unset;box-sizing:border-box;z-index:3;cursor:pointer;width:26px;height:26px;border-radius:50%;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.5);color:#fff;pointer-events:auto;margin:2px;--mdc-icon-size:18px;-webkit-tap-highlight-color:transparent}.mc-tbarrow.on{display:flex}'; this.shadowRoot.append(this._ts); }
        if (!this._tb) { if (this._tar) { this._tar.forEach((x) => x.remove()); this._tar = null; } this._tb = document.createElement('div'); this._tb.className = 'mc-tabbar'; bx.prepend(this._tb); this._tbSig = ''; }
        const bar = this._tb, sig = JSON.stringify([T.ids, T.names, T.icons, T.hides, B]);
        const px = (v) => (v !== undefined && v !== '' && /^-?[\d.]+$/.test(String(v).trim()) ? String(v).trim() + 'px' : String(v));
        if (this._tbSig !== sig) {
          this._tbSig = sig; bar.replaceChildren();
          const vs = { '--tb-color': B.color, '--tb-acolor': B.activeColor, '--tb-bg': B.bg, '--tb-abg': B.activeBg, '--tb-ff': B.font, '--tb-fw': B.weight, '--tb-fs': B.fontSize ? px(B.fontSize) : '', '--tb-radius': B.radius !== undefined && B.radius !== '' ? px(B.radius) : '', '--tb-pad': B.pad ? String(B.pad).split(/\s+/).map(px).join(' ') : '', '--tb-is': B.iconSize ? px(B.iconSize) : '', '--tb-sh': B.shadow || '', '--tb-ash': B.activeShadow || '', '--tb-bw': B['border-width'] ? px(B['border-width']) : '', '--tb-bs': B['border-style'] || '', '--tb-bc': B['border-color'] || '', '--tb-abw': B['a-border-width'] ? px(B['a-border-width']) : '', '--tb-abs': B['a-border-style'] || '', '--tb-abc': B['a-border-color'] || '' };
          /* button content: the icon side (left / right / above / below) and the alignment along the width of the button */
          { const ip = ['left', 'right', 'top', 'bottom'].includes(B.iconPos) ? B.iconPos : 'left', vcol = ip === 'top' || ip === 'bottom', rev = ip === 'right' || ip === 'bottom';
            const al = B.btnAlign === 'start' ? 'flex-start' : B.btnAlign === 'end' ? 'flex-end' : 'center', fl = rev && !vcol ? (al === 'flex-start' ? 'flex-end' : al === 'flex-end' ? 'flex-start' : al) : al;
            vs['--tb-fd'] = vcol ? (rev ? 'column-reverse' : 'column') : (rev ? 'row-reverse' : 'row');
            vs['--tb-jc'] = vcol ? 'center' : fl; vs['--tb-ai'] = vcol ? al : 'center'; }
          bar.style.cssText = '';
          Object.keys(vs).forEach((k) => { if (vs[k] !== undefined && vs[k] !== '') bar.style.setProperty(k, vs[k]); });
          bar.style.flexDirection = vert ? 'column' : 'row';
          bar.style.gap = B.gap !== undefined && B.gap !== '' ? px(B.gap) : '6px';
          bar.style.justifyContent = B.align === 'center' ? 'safe center' : B.align === 'end' ? 'safe flex-end' : B.align === 'between' ? 'space-between' : 'flex-start';
          bar.classList.toggle('fill', !!B.fill); 
          T.ids.forEach((id, k) => {
            if ((T.hides || [])[k]) return; /* a hidden tab works (action, entity) but has no button */
            const b = document.createElement('button'); b.dataset.id = id;
            if (T.icons[k]) { const ic = document.createElement('ha-icon'); ic.setAttribute('icon', T.icons[k]); b.append(ic); }
            if (T.names[k] && !(B.iconsOnly && T.icons[k])) b.append(document.createTextNode(T.names[k]));
            b.addEventListener('click', (e) => { e.stopPropagation(); this._tabGo(id); });
            b.addEventListener('pointerdown', (e) => e.stopPropagation());
            bar.append(b);
          });
        }
        bar.style.gridArea = pos === 'bottom' ? '2 / 1' : pos === 'right' ? '1 / 2' : '1 / 1'; bar.style.zIndex = T.flat ? String(T.zb + T.zm) : '';
        [...bar.children].forEach((b) => b.classList.toggle('on', b.dataset.id === cur));
        this._tabScr(bar, vert, !!B.noscroll, !!(B.shadow || B.activeShadow), cur);
      }
      /* a strip whose buttons do not fit scrolls (wheel, drag with the mouse, touch) and shows arrows at its ends; the active button is kept in view */
      _tabScr(bar, vert, off, shadow, cur) {
        const ar = this._tar;
        if (off) { bar.classList.remove('scr', 'ov'); bar.classList.toggle('sh', shadow); if (ar) ar.forEach((a) => a.classList.remove('on')); return; }
        bar.classList.add('scr');
        if (!bar.__scr) {
          bar.__scr = true;
          bar.addEventListener('scroll', () => this._tabArrows());
          bar.addEventListener('wheel', (e) => { const v = bar.__vert; if (!bar.classList.contains('ov') || v || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return; bar.scrollLeft += e.deltaY; e.preventDefault(); }, { passive: false });
          bar.addEventListener('pointerdown', (e) => {
            if (e.pointerType !== 'mouse' || e.button !== 0 || !bar.classList.contains('ov')) return; /* a drag with the mouse; a finger is handled by the touch events below */
            const d = { x: e.clientX, y: e.clientY, sl: bar.scrollLeft, st: bar.scrollTop, on: false };
            const mv = (ev) => { const dx = ev.clientX - d.x, dy = ev.clientY - d.y; if (!d.on && Math.abs(bar.__vert ? dy : dx) < 5) return; d.on = true; bar.classList.add('drag'); if (bar.__vert) bar.scrollTop = d.st - dy; else bar.scrollLeft = d.sl - dx; };
            const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); bar.classList.remove('drag'); if (d.on) { bar.__moved = true; setTimeout(() => { bar.__moved = false; }, 0); } };
            window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
          }, true);
          /* one finger along the strip scrolls it (the browser / the dashboard otherwise often needs two fingers) */
          let tt = null;
          bar.addEventListener('touchstart', (e) => { tt = e.touches.length === 1 && bar.classList.contains('ov') ? { x: e.touches[0].clientX, y: e.touches[0].clientY, sl: bar.scrollLeft, st: bar.scrollTop, on: false } : null; }, { passive: true });
          bar.addEventListener('touchmove', (e) => {
            if (!tt || e.touches.length !== 1) return;
            const dx = e.touches[0].clientX - tt.x, dy = e.touches[0].clientY - tt.y, v = !!bar.__vert, al = v ? dy : dx, cr = v ? dx : dy;
            if (!tt.on) { if (Math.abs(al) < 6 || Math.abs(al) < Math.abs(cr)) return; tt.on = true; }
            if (e.cancelable) e.preventDefault();
            e.stopPropagation();
            if (v) bar.scrollTop = tt.st - dy; else bar.scrollLeft = tt.sl - dx;
          }, { passive: false });
          const tend = () => { if (tt && tt.on) { bar.__moved = true; setTimeout(() => { bar.__moved = false; }, 350); } tt = null; };
          bar.addEventListener('touchend', tend, { passive: true }); bar.addEventListener('touchcancel', tend, { passive: true });
          bar.addEventListener('click', (e) => { if (bar.__moved) { e.stopPropagation(); e.preventDefault(); } }, true);
          if (window.ResizeObserver) { new ResizeObserver(() => this._tabArrows()).observe(bar); }
        }
        bar.__vert = vert;
        if (!ar) {
          const mk = (dir) => { const b = document.createElement('button'); b.className = 'mc-tbarrow'; b.addEventListener('pointerdown', (e) => e.stopPropagation()); b.addEventListener('click', (e) => { e.stopPropagation(); const bb = this._tb; if (!bb) return; const st = (bb.__vert ? bb.clientHeight : bb.clientWidth) * 0.8 * dir; bb.scrollBy({ [bb.__vert ? 'top' : 'left']: st, behavior: 'smooth' }); }); const ic = document.createElement('ha-icon'); b.append(ic); this._box.append(b); return b; };
          this._tar = [mk(-1), mk(1)];
        }
        this._tshadow = shadow;
        requestAnimationFrame(() => {
          this._tabArrows();
          /* keep the active button in view */
          const on = bar.querySelector('button.on'); if (!on || !bar.classList.contains('ov') || this._tkeep === cur) return; this._tkeep = cur;
          const br = bar.getBoundingClientRect(), r = on.getBoundingClientRect();
          if (vert) { if (r.top < br.top) bar.scrollTop += r.top - br.top - 4; else if (r.bottom > br.bottom) bar.scrollTop += r.bottom - br.bottom + 4; }
          else { if (r.left < br.left) bar.scrollLeft += r.left - br.left - 4; else if (r.right > br.right) bar.scrollLeft += r.right - br.right + 4; }
        });
      }
      _tabArrows() {
        const bar = this._tb, ar = this._tar; if (!bar || !ar || !bar.classList.contains('scr')) return;
        const vert = !!bar.__vert, sz = vert ? bar.scrollHeight : bar.scrollWidth, vw = vert ? bar.clientHeight : bar.clientWidth, pos = vert ? bar.scrollTop : bar.scrollLeft;
        const ov = sz > vw + 1;
        bar.classList.toggle('ov', ov);
        bar.classList.toggle('vt', vert); bar.classList.toggle('shp', !!this._tshadow);
        bar.classList.toggle('sh', !!this._tshadow && !ov); /* the shadows of the buttons are only clipped while the strip scrolls */
        const area = bar.style.gridArea;
        ar.forEach((a, i) => {
          a.style.gridArea = area; { const TF = this._c && this._c.mc_tabs; a.style.zIndex = TF && TF.flat ? String(TF.zb + 400 * TF.zm) : '3'; }
          a.style.justifySelf = vert ? 'center' : (i ? 'end' : 'start'); a.style.alignSelf = vert ? (i ? 'end' : 'start') : 'center';
          const ic = a.firstChild; if (ic) ic.setAttribute('icon', vert ? (i ? 'mdi:chevron-down' : 'mdi:chevron-up') : (i ? 'mdi:chevron-right' : 'mdi:chevron-left'));
          a.classList.toggle('on', ov && (i ? pos + vw < sz - 1 : pos > 1));
        });
      }

      /* the ripple has the object shape (the rounding is not always passed through the shadow DOM, so it is set directly) */
      _ripFix() {
        const r = this._card && this._card.querySelector('ha-ripple'); if (!r) return;
        let rad = '';
        try { rad = this._card.style.borderRadius === 'inherit' && this.parentElement ? getComputedStyle(this.parentElement).borderRadius : getComputedStyle(this._card).borderRadius; } catch (e) { /* */ }
        /* the element is not attached yet (e.g. a preview in the editor) – the shape is computed once it is attached */
        if (!rad || !this.isConnected) { if (!this._ripN || this._ripN < 20) { this._ripN = (this._ripN || 0) + 1; requestAnimationFrame(() => this._ripFix()); } } else this._ripN = 0;
        if (rad && r.style.borderRadius !== rad) r.style.borderRadius = rad;
        if (r.style.overflow !== 'hidden') r.style.overflow = 'hidden';
      }
      /* ───── nested cards ───── */
      _child(f, cfg0, x, raw) {
        const cfg = raw ? cfg0 : mcdDeep(cfg0, x), sig = JSON.stringify(cfg);
        if (f.mode !== 'card') { f.d.textContent = ''; f.mode = 'card'; f.el = null; f.sig = null; f.html = null; }
        if (f.sig !== sig) { f.sig = sig; this._mk(f, cfg); }
        if (f.el && f.el.hass !== this._hass && this._hass) { try { f.el.hass = this._hass; } catch (e) { /* */ } }
      }
      _mk(f, cfg) {
        const t = String(cfg.type || ''), tok = (f.tok = (f.tok || 0) + 1);
        const put = (el) => { if (f.tok !== tok) return; f.el = el; f.d.replaceChildren(el); if (this._hass) { try { el.hass = this._hass; } catch (e) { /* */ } } };
        const err = (m) => { const e = document.createElement('div'); e.className = 'err'; e.textContent = 'Card “' + t + '“: ' + m; put(e); };
        try {
          if (t === 'custom:button-card' || t === 'custom:mcd2-card') { if (f.el && f.el.localName === 'mcd2-card' && typeof f.el.setConfig === 'function') { f.el.setConfig(cfg, true); return; } const el = document.createElement('mcd2-card'); el.setConfig(cfg); put(el); return; }
          if (t.startsWith('custom:')) {
            const tag = t.slice(7);
            /* a slider is updated in place: re-creating it (e.g. when a text template changes while it is dragged) would drop the pointer capture and the drag */
            if (tag === 'mcd2-slider' && f.el && f.el.localName === tag && typeof f.el.setConfig === 'function') { try { f.el.setConfig(cfg); return; } catch (e) { /* falls through to re-creation */ } }
            let el = document.createElement(tag); const early = !customElements.get(tag);
            /* a card defined later (loaded on demand): the element made before is replaced with a new one – the old one may stay not upgraded,
               or (upgraded later) keep the hass set on it before as a plain property that hides the card's own setter (the card then never gets hass) */
            const go = () => { try { if (early) el = document.createElement(tag); el.setConfig(cfg); } catch (e) { err(e.message || e); return; } put(el); };
            if (customElements.get(tag)) go(); else { put(el); Promise.race([customElements.whenDefined(tag), new Promise((r) => setTimeout(r, 4000))]).then(() => { if (customElements.get(tag)) go(); else err('is not loaded.'); }); }
            return;
          }
          if (!mcdHelpers && window.loadCardHelpers) mcdHelpers = window.loadCardHelpers();
          if (!mcdHelpers) return err('Home Assistant is not available.');
          mcdHelpers.then((hp) => put(hp.createCardElement(cfg)), (e) => err(e && e.message));
        } catch (e) { err(e.message || e); }
      }
    }
    if (!customElements.get('mcd2-card')) customElements.define('mcd2-card', McdCard);

    /* ───────────── CARD ───────────── */
    class ButtonCardDesigner extends HTMLElement {
      static async getConfigElement() { await loadEditor(); return document.createElement('magic-cards-editor'); } /* the editor file is loaded only now */
      static getStubConfig(hass) { return stubConfig(hass); }
      constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = '<style>:host{display:block;isolation:isolate}.wrap{position:relative;height:100%}.wrap>*{height:100%}.err{color:var(--error-color,red);padding:12px;font-size:13px}</style><div class="wrap"></div>';
        this._wrap = this.shadowRoot.querySelector('.wrap');
        this._cfg = normalize({});
        /* view switching: the "Switch card view" action or the view switcher (the mc-view event from inside the card) */
        this.addEventListener('mc-view', (e) => { if (this._lk && this._lk.locked && this._lkCfg()) { e.stopPropagation(); return; } if (!this._views) return; e.stopPropagation(); this._goView(e.detail && e.detail.page); });
        /* "Keypad key" / "Lock card" action from the card objects and a PIN entered on the keypad during the lock */
        this.addEventListener('mc-keypad', (e) => { e.stopPropagation(); this._kpKey(e.detail); });
        this.addEventListener('mc-lock', (e) => { e.stopPropagation(); this._lkLock(); });
        /* "Switch card state" action: the chosen card state is shown (or the card returns to its normal states); a nested card passes it up to the card that owns the state */
        /* "Switch theme" action: the theme is remembered on this device only (localStorage), all Magic Cards on the page follow */
        this.addEventListener('mc-theme', (e) => { if (!this._cfg.theme_base) return; e.stopPropagation(); const d = e.detail || {}, th = this._cfg.themes, names = ['light', 'dark'].concat(Object.keys(isObj(th) ? th : {}).filter((k) => k !== 'light' && k !== 'dark')), cur = this._themeName(); let n = d.theme || 'toggle'; if (n === 'toggle') n = cur === 'dark' ? 'light' : 'dark'; else if (n === 'next') n = names[(Math.max(0, names.indexOf(cur)) + 1) % names.length]; setDevTheme(n); });
        this.addEventListener('mc-state', (e) => { const d = e.detail || {}; if (!d.state || !(this._cfg.state_defs || []).some((x) => x.id === d.state)) return; e.stopPropagation(); this._setForced(d.mode, d.state); });
        this.addEventListener('mcd2-keypad', (e) => { const S = this._lk, d = e.detail; if (!(S && S.locked) || !this._lkCfg() || !d || d.result !== undefined) return; e.stopPropagation(); const ok = this._lkVerify(d.code); d.result = ok; if (ok) setTimeout(() => this._lkUnlock(), 350); });
        ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach((t) => this.addEventListener(t, () => this._lkTouch(), { capture: true, passive: true }));
      }
      /* the list of popup cards: only cards that are on the page (a card removed or re-created by the editor on every keystroke does not stay in it) */
      _popSync() {
        const M = (window.__mcPopupCards = window.__mcPopupCards || new Map()), n = this.isConnected ? this._popName : '';
        if (this._popReg && this._popReg !== n && M.get(this._popReg) === this._popCfg) M.delete(this._popReg);
        if (n && this._popRaw) { M.set(n, this._popRaw); this._popCfg = this._popRaw; }
        this._popReg = n || null;
      }
      connectedCallback() {
        this._popSync();
        if (!this._evL) { this._evL = (e) => { const v = e.detail; if (this._views && this._views.ids.includes(v) && this._inCardEditor()) this._goView(v); }; window.addEventListener('mc-edit-view', this._evL); }
        if (!this._stL) { this._stL = () => { if (this._inCardEditor() && !this._views) this._render(); }; window.addEventListener('mc-edit-state', this._stL); }
        this._lkTouch();
        if (!this._dtL) { this._dtL = () => { if (this._cfg.theme_base && this.isConnected && this._themeName() !== this._tn) this._render(); }; window.addEventListener('mc-theme-set', this._dtL); }
        if (!this._thL) { this._thL = () => { if (this._inCardEditor() && this._cfg.theme_base) this._render(); }; window.addEventListener('mc-edit-theme', this._thL); }
        if (!this._lyL) { this._lyL = () => { if (this._inCardEditor() && this._cfg.__preview === undefined) this._render(); }; window.addEventListener('mc-edit-lay', this._lyL); } /* the layout being edited */
        if (this._cfg && (this._cfg.preview_width || window.__mcEditLayW) && this._inCardEditor() && (!this._cfg.width || isRelDim(this._cfg.width) || isRelDim(this._cfg.height))) this._render(); /* the preview in the card edit window takes the canvas size */
        else if (window.__mcEditState && !this._views && this._inCardEditor()) this._render();
        else if (this._cfg.theme_base && this._tn !== undefined && this._themeName() !== this._tn) this._render(); /* the theme guess before attaching did not match */
        if (this._views && window.__mcEditView && this._vid !== window.__mcEditView && this._views.ids.includes(window.__mcEditView) && this._inCardEditor()) this._render();
        if (!this._selL) { this._selL = () => { if (!this._dyn) return; const sg = dynSig(this._cfg, this._hass); if (sg !== this._sig) { this._sig = sg; this._render(); } }; window.addEventListener('mcd-sel-change', this._selL); window.addEventListener('mcd-tab-pub', this._selL); } }
      /* sections view / auto height: the card must never be shorter than its grid content. The row is resized to the measured content height
         (minimum = rows from grid_options), so nothing is clipped even where the browser does not grow the row by itself. */
      _fit() {
        if (!this._autoFit || !this.isConnected) return;
        const c = this._cur, g = c && c.shadowRoot && c.shadowRoot.querySelector('ha-card > div');
        if (!g) return;
        const base = this._baseMin || '';
        this.style.minHeight = base;
        const need = Math.ceil(g.scrollHeight), ex = Math.max(0, (c.shadowRoot.querySelector('ha-card').offsetHeight || 0) - (g.offsetHeight || 0));
        this.style.minHeight = base ? `max(${base}, ${need + ex}px)` : `${need + ex}px`;
        this._popSz();
      }
      _fitSoon() {
        if (!this._autoFit) return;
        if (!this._fitRO && window.ResizeObserver) { this._fitW = 0; this._fitRO = new ResizeObserver(() => { const w = this.clientWidth; if (Math.abs(w - this._fitW) > 0.5) { this._fitW = w; this._fit(); } }); this._fitRO.observe(this); }
        requestAnimationFrame(() => this._fit()); clearTimeout(this._fitT); this._fitT = setTimeout(() => this._fit(), 400); setTimeout(() => this._fit(), 1500);
      }
      disconnectedCallback() { this._popSync(); if (this._lk) clearTimeout(this._lk.t); if (this._thL) { window.removeEventListener('mc-edit-theme', this._thL); this._thL = null; if (this._dtL) { window.removeEventListener('mc-theme-set', this._dtL); this._dtL = null; } } if (this._stL) { window.removeEventListener('mc-edit-state', this._stL); this._stL = null; } if (this._evL) { window.removeEventListener('mc-edit-view', this._evL); this._evL = null; } if (this._lyL) { window.removeEventListener('mc-edit-lay', this._lyL); this._lyL = null; } if (this._selL) { window.removeEventListener('mcd-sel-change', this._selL); window.removeEventListener('mcd-tab-pub', this._selL); this._selL = null; } }
      setConfig(c, soft) {
        this._softR = !!soft; /* read by _render0 (an in-place update of the shown card) */
        this._cfg = normalize(clone(c || {})); this._dyn = dynList(this._cfg).length > 0; this._sig = this._dyn ? dynSig(this._cfg, this._hass) : '';
        /* a card marked as a popup registers in the list for magic-cards-popup (by name) */
        /* on renaming (typing the name) the old name of this instance is removed so that "m, me, med…" do not stay in the list */
        { const cc = clone(c || {}); delete cc._in_popup; this._popRaw = cc; this._popName = this._cfg.popup && !this._cfg._in_popup ? String(this._cfg.popup_name || this._cfg.title || '').trim() : ''; this._popSync(); }
        /* sections view: a card with a % height fills the area HA gives it; the minimum height comes from grid_options.rows (56 px rows + gaps), so the card never collapses to a thin line */
        this._hostSize(c); this._layHs = -1;
        try { this._render(); } finally { this._softR = false; } this._icn = 0; this._iconWait();
        this._fitSoon(); this._layWatch();
      }
      /* the height of the card element on the dashboard (also for the selected responsive layout, which may have its own height / grid) */
      _hostSize(c) {
        const noH = !!c && (c.height == null || String(c.height).trim() === '' || String(c.height).trim() === 'auto') && !!c.grid && Array.isArray(c.grid.areas) && c.grid.areas.some((r) => String(r).trim()),
          rel = noH || (!!c && typeof c.height === 'string' && /%\s*$/.test(c.height.trim())), rows = Math.floor(Number(c && c.grid_options && c.grid_options.rows)) || 0;
        this.style.height = rel ? '100%' : '';
        this._baseMin = rel && rows > 0 ? `calc(${rows} * var(--row-height, 56px) + ${rows - 1} * var(--row-gap, var(--ha-view-sections-row-gap, 8px)))` : '';
        this.style.minHeight = this._baseMin; this._autoFit = rel && !!c.grid && !this._noPopupHide;
      }
      /* icon mask: after the icon shape is loaded the card is redrawn */
      _iconWait() {
        const P = window.__mcIconPend; if (!P || !P.size || (this._icn || 0) >= 3) return;
        this._icn = (this._icn || 0) + 1;
        Promise.all([...P.values()]).then(() => { if (this.isConnected) { this._render(); this._iconWait(); } });
      }
      /* HA sets editMode (dashboard editing) and preview (preview in the card editor) */
      set editMode(v) { const b = !!v; if (b !== this._em) { this._em = b; if (this._cfg.popup) this._render(); } }
      get editMode() { return !!this._em; }
      set preview(v) { const b = !!v; if (b !== this._pv) { this._pv = b; if (this._cfg.popup) this._render(); } }
      get preview() { return !!this._pv; }
      /* theme: in the card editor the theme being edited is shown, otherwise the Home Assistant mode (dark / light) */
      _themeName() {
        if (window.__mcEditTheme && (!this.isConnected || this._inCardEditor())) return window.__mcEditTheme; /* a not yet attached element (HA creates it on every change and only then inserts it into the preview) already uses the theme being edited - otherwise it would first be drawn in the HA mode and flicker right after */
        const ov = devTheme(), th = this._cfg.themes;
        if (ov && (ov === 'dark' || ov === 'light' || (isObj(th) && isObj(th[ov])))) return ov; /* chosen on this device by the "Switch theme" action */
        if (this._cfg.always_dark) return 'dark'; /* "Always dark": always the dark theme, regardless of the Home Assistant mode */
        const hs = this._hass; return hs && hs.themes && hs.themes.darkMode ? 'dark' : 'light';
      }      _themed() {
        let c = this._cfg;
        if (c.theme_base) { this._tn = this._themeName(); c = thEff(c, this._tn); }
        /* responsive layout: by the width of the card on the dashboard (the editor preview shows the edited layout itself and has no "layouts") */
        const L = this._cfg.layouts, edL = window.__mcEditLayOn && this._cfg.__preview === undefined && this._inCardEditor(), li = Array.isArray(L) && L.length ? (edL ? (window.__mcEditLayW ? layPick(this._cfg, window.__mcEditLayW) : -1) : layPick(this._cfg, this.clientWidth)) : -1;
        this._layCur = li;
        if (li >= 0) c = layApply(c, L[li]);
        if (li !== this._layHs) { this._layHs = li; this._hostSize(c); this._fitSoon(); }
        return c;
      }
      /* card state chosen by the "Switch card state" action: it is merged into the card (grid, height, objects) and the conditions are not used while it is on */
      _setForced(mode, id) {
        const was = this._forced || ''; let n = was;
        if (mode === 'on') n = id; else if (mode === 'off') n = was === id ? '' : was; else n = was === id ? '' : id;
        if (n === was) return;
        this._forced = n; this._render(); this._popSz();
      }
      /* a card shown in a popup window reports that its size may have changed (state switch, content fit) so the window can follow it */
      _popSz() { if (this._cfg && this._cfg._in_popup) this.dispatchEvent(new CustomEvent('mc-size', { bubbles: true, composed: true })); }
      /* a change of the card width may switch the layout */
      _layWatch() {
        const L = this._cfg && this._cfg.layouts;
        if (!(Array.isArray(L) && L.length)) { if (this._layRO) { this._layRO.disconnect(); this._layRO = null; } return; }
        if (this._layRO || !window.ResizeObserver) return;
        this._layRO = new ResizeObserver(() => { const w = this.clientWidth; if (!w) return; const li = layPick(this._cfg, w); if (li !== this._layCur && this.isConnected) this._render(); });
        this._layRO.observe(this);
      }
      /* ───── card keypad (the "Keypad key" action) ───── */
      _kpPub() {
        const K = this._kp || (this._kp = { value: '', fb: '' }), c = this._cfg.keypad || {}, hs = this._hass, e = c.entity || this._cfg.entity, st = e && hs && hs.states ? hs.states[e] : null;
        let sx = ''; if (st) { try { sx = hs.formatEntityState ? hs.formatEntityState(st) : String(st.state).replace(/_/g, ' '); } catch (er) { sx = String(st.state); } }
        return { value: K.value, length: K.value.length, dots: (c.dot || '●').repeat(K.value.length), fb: K.fb || '', locked: !!(this._lk && this._lk.locked) || !!this._tl, state: sx };
      }
      _kpChange() { window.dispatchEvent(new CustomEvent('mc-keypad-change', { detail: this })); }
      _kpIdle() {
        const K = this._kp, t = parseFloat((this._cfg.keypad || {}).clearAfter); clearTimeout(K.tIdle);
        if (t > 0 && K.value) K.tIdle = setTimeout(() => { K.value = ''; this._kpChange(); }, t * 1000);
      }
      _kpKey(d) {
        const K = this._kp = this._kp || { value: '', fb: '' }, c = this._cfg.keypad || {}, L = this._lkCfg(), locked = !!(L && this._lk && this._lk.locked), tl = !locked && this._tl ? this._tl : null, key = String(d && d.key != null ? d.key : '');
        if (K.busy) return;
        const auto = Math.max(0, parseInt(locked ? L.length : tl ? tl.length : c.length, 10) || 0), max = auto > 0 ? auto : Math.max(1, parseInt(c.maxLen, 10) || 8);
        if (/^\d$/.test(key)) { if (K.value.length < max) K.value += key; this._kpChange(); if (auto > 0 && K.value.length >= auto) { this._kpSubmit(); return; } }
        else if (key === 'back') { K.value = K.value.slice(0, -1); this._kpChange(); }
        else if (key === 'clear') { K.value = ''; this._kpChange(); }
        else if (key === 'enter') { if (K.value) this._kpSubmit(); return; }
        this._kpIdle();
      }
      _kpSubmit() {
        const K = this._kp, c = this._cfg.keypad || {}, code = K.value, L = this._lkCfg(); clearTimeout(K.tIdle);
        const fin = (ok) => {
          K.busy = false; K.value = ''; K.fb = ok === null ? '' : ok ? 'ok' : 'bad'; this._kpChange();
          clearTimeout(K.tFb); if (K.fb) K.tFb = setTimeout(() => { K.fb = ''; this._kpChange(); }, Math.max(100, parseFloat(c.flash) || 700));
        };
        if (L && this._lk && this._lk.locked) { const ok = this._lkVerify(code); fin(ok); if (ok) setTimeout(() => this._lkUnlock(), 350); return; }
        if (this._tl) { const tl = this._tl, ok = tl.verify(code); fin(ok); if (ok) setTimeout(() => tl.unlock(), 350); return; } /* a locked tab asks for its PIN */
        const pk = kpPopupLock(this, code); if (pk !== undefined) { fin(pk); return; }
        const r = kpRun(this._hass, c, code, c.entity || this._cfg.entity);
        if (r.bad) { fin(false); return; }
        if (r.p && typeof r.p.then === 'function') { K.busy = true; r.p.then(() => fin(true), () => fin(false)); } else fin(null);
      }
      /* ───── card lock ───── */
      _lkCfg() { const L = this._cfg.lock; return L && L.on && L.hash ? L : null; }
      _lkEditor() { return !!(this._em || this._inCardEditor()); }
      _lkTouch() {
        const S = this._lk = this._lk || {}, L = this._lkCfg(); clearTimeout(S.t);
        if (!L || S.locked || this._lkEditor()) return;
        const t = parseFloat(L.timeout); if (t > 0) S.t = setTimeout(() => this._lkLock(), t * 1000);
      }
      _lkLock() {
        const S = this._lk = this._lk || {}, L = this._lkCfg(); if (!L || S.locked) return;
        clearTimeout(S.t); S.locked = true; S.sub = ''; S.fresh = true; this._lkReg();
        const K = this._kp = this._kp || { value: '', fb: '' }; K.value = ''; K.fb = '';
        this._lkDraw(); this._kpChange();
      }
      _lkReg() { const L = this._lkCfg(), W = window.__mcLockWait = window.__mcLockWait || {}; if (L && L.popup && this._lk && this._lk.locked) W[String(L.popup)] = this; }
      _lkUnlock() { const S = this._lk; if (!S || !S.locked) return; S.locked = false; S.fails = 0; S.until = 0; this._lkClear(true); this._kpChange(); this._lkTouch(); }
      _lkVerify(code) {
        const L = this._lkCfg(), S = this._lk; if (!L || !S) return true;
        if (S.until && Date.now() < S.until) return false;
        if (kpPinHash(L.salt || '', String(code)) === L.hash) { S.fails = 0; return true; }
        S.fails = (S.fails || 0) + 1;
        const mx = L.tries === undefined || L.tries === '' ? 5 : parseInt(L.tries, 10) || 0;
        if (mx > 0 && S.fails >= mx) { S.fails = 0; S.until = Date.now() + (parseFloat(L.pause) > 0 ? parseFloat(L.pause) : 30) * 1000; }
        return false;
      }
      /* the lock overlay covers the whole visible card (even when it is wider / shifted relative to the wrapper) */
      _lkFit() {
        const S = this._lk, ov = S && S.ov; if (!ov || !ov.isConnected) return;
        const w = this._wrap.getBoundingClientRect(), cur = this._cur; if (!cur) return;
        /* zoom in / out (popup animation, transform) – the dimensions are recalculated to the overlay's own px */
        const kx = this._wrap.offsetWidth > 0 && w.width > 0 ? w.width / this._wrap.offsetWidth : 1, ky = this._wrap.offsetHeight > 0 && w.height > 0 ? w.height / this._wrap.offsetHeight : 1;
        const els = [cur]; const hc = cur.shadowRoot && cur.shadowRoot.querySelector('ha-card'); if (hc) els.push(hc);
        let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
        els.forEach((e) => { const q = e.getBoundingClientRect(); if (q.width < 1 || q.height < 1) return; l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); });
        if (!isFinite(l)) return;
        const st = ov.style; st.left = Math.round((l - w.left) / kx) + 'px'; st.top = Math.round((t - w.top) / ky) + 'px'; st.width = Math.round((r - l) / kx) + 'px'; st.height = Math.round((b - t) / ky) + 'px';
        /* the corners of the lock follow the real corners of the card (its own rounding), not the theme default */
        let rad = ''; try { if (hc) { const cs = getComputedStyle(hc); rad = [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].join(' '); } } catch (e) { rad = ''; }
        st.borderRadius = rad && !/^(0px\s?)+$/.test(rad.trim() + ' ') ? rad : (hc ? '0' : 'var(--ha-card-border-radius,12px)');
      }
      /* layer from objects marked with the role "screen" / "pin" (drawn as a card above a blurred backdrop) */
      _lkLayer(role) {
        const S = this._lk, base = this._lkBase;
        if (!S || !base || !Array.isArray(base.objects) || !base.objects.some((o) => o && o.lockrole === role)) return null;
        S.layers = S.layers || {};
        if (!S.layers[role]) {
          try { const el = document.createElement(window.MCD_RENDERER === 'button-card' && customElements.get('button-card') ? 'button-card' : 'mcd2-card'); el.setConfig(buildConfig(projectLock(base, role))); S.layers[role] = el; } catch (e) { return null; }
        }
        const el = S.layers[role]; if (this._hass) el.hass = this._hass; return el;
      }
      _lkPinTimer() { const S = this._lk; clearTimeout(S.tPin); if (S.locked && S.sub === 'pin') S.tPin = setTimeout(() => { if (S.locked && S.sub === 'pin') { S.sub = ''; this._lkDraw(); } }, 20000); }
      _lkClear(anim) {
        const S = this._lk; if (!S) return; const ov = S.ov; S.ov = null; S.panel = null; S.layers = {}; clearTimeout(S.tPin); if (S.ro) { S.ro.disconnect(); S.ro = null; }
        if (ov && ov.isConnected) { if (anim && ov.animate) { const a = ov.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220 }); a.onfinish = a.oncancel = () => ov.remove(); } else ov.remove(); }
      }
      _lkDraw() {
        const S = this._lk, L = this._lkCfg();
        if (!S || !S.locked || !L) { this._lkClear(false); return; }
        let ov = S.ov; const fresh = !ov || !ov.isConnected;
        if (fresh) {
          ov = document.createElement('div'); ov.className = 'lk'; S.ov = ov;
          ov.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;z-index:20;display:flex;align-items:center;justify-content:center;box-sizing:border-box;overflow:hidden;border-radius:inherit;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none';
          ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'wheel'].forEach((t) => ov.addEventListener(t, (e) => { e.stopPropagation(); if (t === 'pointerdown') this._lkPinTimer(); }, { passive: true }));
          ov.addEventListener('click', (e) => {
            e.stopPropagation(); const Lc = this._lkCfg(); if (!Lc) return;
            if (S.sub === 'pin') { if (S.panel && !e.composedPath().includes(S.panel) && e.target === ov) { S.sub = ''; this._lkDraw(); } return; }
            if (Lc.popup && window.MagicCardsPopup) { this._lkReg(); try { window.MagicCardsPopup.open({ id: String(Lc.popup) }); } catch (er) { /* */ } return; }
            S.sub = 'pin'; this._lkDraw();
          });
          this._wrap.append(ov);
          this._lkFit();
          if (window.ResizeObserver) { if (S.ro) S.ro.disconnect(); S.ro = new ResizeObserver(() => this._lkFit()); S.ro.observe(this._wrap); if (this._cur) S.ro.observe(this._cur); }
          if (S.fresh && ov.animate) ov.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
          S.fresh = false;
        }
        const bl = L.blur === undefined || L.blur === '' ? 8 : parseFloat(L.blur), br = L.bright === undefined || L.bright === '' ? 60 : parseFloat(L.bright), f = [];
        if (bl > 0) f.push(`blur(${bl}px)`); if (!isNaN(br) && br !== 100 && br >= 0) f.push(`brightness(${br}%)`);
        ov.style.backdropFilter = ov.style.webkitBackdropFilter = f.join(' ') || 'none'; ov.style.background = L.tint || ''; this._lkFit();
        ov.replaceChildren(); S.panel = null;
        const put = (el) => { el.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%'; ov.append(el); };
        const lS = this._lkLayer('screen'), lP = this._lkLayer('pin');
        if (S.sub === 'pin') {
          if (lP) put(lP);
          else {
            const kp = document.createElement('mcd2-keypad'); S.panel = kp;
            kp.style.cssText = 'position:relative;flex:none;width:min(280px,92%);height:min(400px,92%)';
            const cfg = Object.assign({ type: 'custom:mcd2-keypad', placeholder: 'Enter PIN' }, isObj(L.kp) ? L.kp : {}, { action: '' });
            delete cfg.entity; delete cfg.states; const ln = parseInt(L.length, 10); if (ln > 0) cfg.length = ln; else delete cfg.length;
            kp.setConfig(cfg); if (this._hass) kp.hass = this._hass;
            kp.addEventListener('mcd2-keypad', (e) => { e.stopPropagation(); const d = e.detail; if (!d) return; const ok = this._lkVerify(d.code); d.result = ok; if (ok) setTimeout(() => this._lkUnlock(), 350); });
            ov.append(kp);
          }
          const x = document.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', 'back');
          x.style.cssText = 'position:absolute;top:8px;right:8px;width:36px;height:36px;border-radius:50%;border:0;padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer;background:rgba(0,0,0,.35);color:#fff;z-index:2';
          const xi = document.createElement('ha-icon'); xi.setAttribute('icon', 'mdi:close'); xi.style.cssText = '--mdc-icon-size:22px;display:flex'; x.append(xi);
          x.addEventListener('click', (e) => { e.stopPropagation(); S.sub = ''; this._lkDraw(); });
          ov.append(x); this._lkPinTimer();
        } else if (lS) put(lS);
        else {
          const ic = document.createElement('ha-icon'); ic.setAttribute('icon', L.icon || 'mdi:lock');
          ic.style.cssText = `--mdc-icon-size:${parseFloat(L.iconSize) || 64}px;color:${L.iconColor || '#fff'};filter:drop-shadow(0 2px 6px rgba(0,0,0,.5));display:flex`;
          ov.append(ic);
        }
      }
      /* after every card render: the lock is restored / the inactivity countdown starts */
      _lkAfter() {
        const S = this._lk = this._lk || {}, L = this._lkCfg();
        /* a re-render keeps the previous card in the wrap for a moment – an overlay left over from it must not stay (otherwise the lock is stacked on top of the lock and never goes away) */
        if (S.ov) { S.ov.remove(); }
        Array.prototype.slice.call(this._wrap.children).forEach((ch) => { if (ch.classList && ch.classList.contains('lk')) ch.remove(); });
        if (S.ro) { S.ro.disconnect(); S.ro = null; }
        S.ov = null; S.layers = {}; S.panel = null; clearTimeout(S.tPin);
        if (!L) { S.locked = false; clearTimeout(S.t); return; }
        if (!S.started) { S.started = true; if (L.start && !this._lkEditor()) { S.locked = true; S.fresh = false; } }
        if (S.locked) { this._lkReg(); this._lkDraw(); } else this._lkTouch();
      }
      _render() { this._render0(); this._lkAfter(); }
      _isPopupHidden() { const c = this._cfg; return !!(c.popup && !c._in_popup && !this._noPopupHide && c.popup_hide !== false); }
      _popupEdit() { return this._em || this._pv || /[?&]edit=1/.test(location.search); }
      set hass(hs) {
        this._hass = hs;
        if (this._cfg.theme_base && this._themeName() !== this._tn) { this._render(); return; } /* switching the light / dark mode */
        /* dynamic entity: when the chosen entity changes (e.g. an input_select), the card is recalculated */
        if (this._dyn) { const sg = dynSig(this._cfg, hs); if (sg !== this._sig) { this._sig = sg; this._render(); return; } }
        if (this._views) Object.values(this._views.els).forEach((el) => { el.hass = hs; });
        else if (this._cur) this._cur.hass = hs;
        if (this._lk && this._lk.layers) Object.values(this._lk.layers).forEach((el) => { el.hass = hs; });
        if (this._pvEl) this._pvEl.hass = hs;
      }
      getCardSize() { return Math.max(1, Math.round((isRelDim(this._cfg.height) ? 200 : num(this._cfg.height, 200)) / 50)); }
      /* no height given + grid layout: the default is "fit height to content" (rows: auto), so the sections view never clips the content */
      getGridOptions() { const c = this._cfg || {}; if ((c.height == null || String(c.height).trim() === '' || String(c.height).trim() === 'auto') && c.grid && Array.isArray(c.grid.areas) && c.grid.areas.some((r) => String(r).trim())) return { columns: 12, rows: 'auto', min_rows: 1 }; return { columns: 12, rows: Math.max(1, Math.ceil((isRelDim(this._cfg.height) ? 200 : num(this._cfg.height, 200)) / 56)), min_rows: 1 }; }
      _err(e) { this._cur = null; this._wrap.replaceChildren(h('div', { class: 'err' }, 'Design error: ' + (e && e.message ? e.message : e))); }
      _render0() {
        /* popup card: not shown on the dashboard (and takes no space); when editing the dashboard only a small label */
        if (this._isPopupHidden()) {
          const edit = this._popupEdit(), name = this._cfg.popup_name || this._cfg.title || '(no name)';
          this.style.display = edit ? '' : 'none';
          this.dispatchEvent(new CustomEvent('card-visibility-changed', { detail: { value: edit }, bubbles: true, composed: true }));
          this._cur = null;
          this._views = null; this._pvEl = null;
          if (!edit) { this._wrap.replaceChildren(); return; }
          /* dashboard editing: a label + a reduced card preview (as in magic-cards-popup) */
          const esc = (t) => String(t).replace(/[<&>]/g, '');
          const box = document.createElement('div');
          box.style.cssText = 'border:1px dashed var(--primary-color,#03a9f4);border-radius:12px;padding:10px 12px 12px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);font:13px var(--paper-font-body1_-_font-family,Roboto,sans-serif)';
          box.innerHTML = `<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><ha-icon icon="mdi:card-multiple-outline" style="--mdc-icon-size:20px"></ha-icon><b style="font-weight:500;font-size:14px">Magic Cards popup: ${esc(name)}</b><span style="opacity:.6;margin-left:auto;font-size:12px">hidden on the dashboard</span></div><div class="pvw" style="position:relative;overflow:hidden;border-radius:8px;background:repeating-conic-gradient(rgba(127,127,127,.1) 0 25%,transparent 0 50%) 0 0/14px 14px"><div class="pvi" style="transform-origin:0 0;pointer-events:none"></div></div><div style="opacity:.6;font-size:12px;margin-top:6px">Opened by the “Open popup” action (${esc(name)}) or the magic_cards_popup.open service</div>`;
          const el = document.createElement('magic-cards'); el._noPopupHide = true;

          if (this._hass) el.hass = this._hass;
          this._pvEl = el;
          const pvw = box.querySelector('.pvw'), pvi = box.querySelector('.pvi');
          /* dimensions as in the designer: fixed px, otherwise (empty / %) the width and height of the preview from the editor */
          const pxd = (v) => (v != null && v !== '' && !isRelDim(v) ? num(v, 0) : 0);
          const cw = pxd(this._cfg.width) || num(this._cfg.preview_width, 0) || (this._cfg.width ? 0 : 360);
          const ch = pxd(this._cfg.height) || (isRelDim(this._cfg.height) ? num(this._cfg.preview_height, 0) : 0) || (this._cfg.height == null || this._cfg.height === '' ? 200 : 0);
          if (cw) pvi.style.width = cw + 'px'; if (ch) pvi.style.height = ch + 'px';
          /* relative dimensions (%) are replaced in the preview by the dimensions from the designer, otherwise the card would have nothing to compute from */
          try { const pc = clone(this._cfg); if (cw && (!pc.width || isRelDim(pc.width))) pc.width = cw; if (ch && isRelDim(pc.height)) pc.height = ch; el.setConfig(pc); } catch (e) { /* */ }
          if (this._hass) el.hass = this._hass;
          el.style.display = 'block';
          pvi.append(el);
          this._wrap.replaceChildren(box);
          /* the preview is scaled down to fit the card width on the dashboard (max. 1:1) */
          const fit = () => { const aw = pvw.clientWidth || 1, w = cw || aw, hh = ch || pvi.scrollHeight || 120, k = Math.min(1, aw / w); pvi.style.transform = `scale(${k})`; if (!cw) pvi.style.width = aw + 'px'; pvw.style.height = Math.ceil(hh * k) + 'px'; pvi.style.marginLeft = cw && cw * k < aw ? Math.floor((aw - cw * k) / 2) + 'px' : '0'; };
          if (this._pvRO) this._pvRO.disconnect();
          if (window.ResizeObserver) { this._pvRO = new ResizeObserver(fit); this._pvRO.observe(pvw); }
          requestAnimationFrame(fit); setTimeout(fit, 300);
          return;
        }
        if (this._cfg.popup && this.style.display === 'none') { this.style.display = ''; this.dispatchEvent(new CustomEvent('card-visibility-changed', { detail: { value: true }, bubbles: true, composed: true })); }
        const tc = this._themed();
        let base = this._dyn ? resolveDyn(tc, this._hass) : tc;
        /* the preview in the HA card edit window has the same size as the canvas (the size measured from the dashboard) when the card width / height is in % */
        if (base.__preview === undefined && this._inCardEditor()) { const pw = (window.__mcEditLayOn && window.__mcEditLayW) || num(base.preview_width, 0), ph = num(base.preview_height, 0); if (pw && (!base.width || isRelDim(base.width))) base = Object.assign({}, base, { width: pw }); if (ph && isRelDim(base.height)) base = Object.assign({}, base, { height: ph }); }
        { const fs = this._forced && (base.state_defs || []).some((d) => d.id === this._forced) ? this._forced : '';
          if (fs) base = flattenState(base, fs);
          if (fs || this._hsF) { this._hsF = !!fs; this._hostSize(base); this._fitSoon(); } }
        this._lkBase = base;
        if (hasViews(base) && !base.__view) return this._renderViews(base);
        this._views = null;
        const tag = window.MCD_RENDERER === 'button-card' && customElements.get('button-card') ? 'button-card' : 'mcd2-card';
        const pvSt = this._editState(base);
        let bc; try { bc = buildConfig(pvSt ? Object.assign({}, base, { __preview: pvSt }) : base); } catch (e) { return this._err(e); }
        /* SOFT update (the editor, a change that moves / resizes / adds nothing): the card that is shown is updated in place - its fields, nested cards and animations stay (only what changed is written), instead of building the whole card again (~60 ms on a big card, a ticker starts again) */
        if (this._softR && tag === 'mcd2-card' && this._cur && this._cur.isConnected && this._cur.localName === 'mcd2-card' && typeof this._cur.setConfig === 'function') {
          try { this._cur.setConfig(bc, true); } catch (e) { return this._err(e); }
          if (this._hass && this._cur.hass !== this._hass) this._cur.hass = this._hass;
          if (pvSt || this._pvF) { this._pvF = !!pvSt; this._fitSoon(); }
          return;
        }
        const el = document.createElement(tag);
        el._mcRoot = this;
        try { el.setConfig(bc); } catch (e) { return this._err(e); }
        if (this._hass) el.hass = this._hass;
        if (pvSt || this._pvF) { this._pvF = !!pvSt; this._fitSoon(); } /* the preview of a state in the card editor: the card grows with the state's grid (and returns) */
        const old = this._cur; this._cur = el;
        if (old && old.isConnected) {
          old.style.cssText = 'position:absolute;top:0;left:0;width:100%;pointer-events:none';
          this._wrap.append(el);
          requestAnimationFrame(() => requestAnimationFrame(() => { if (old.isConnected) old.remove(); }));
        } else this._wrap.replaceChildren(el);
      }
      /* card with views: each view is a separately rendered card, only the active one is shown (the others keep their state) */
      /* the card is a preview in the card edit dialog (HA) – it shows the view currently being edited */
      /* the preview in the card edit window shows the state chosen in the editor (window.__mcEditState is set by the editor) */
      _editState(base) {
        const sid = window.__mcEditState;
        if (!sid || base.__preview !== undefined || !(base.state_defs || []).some((d) => d.id === sid) || !this._inCardEditor()) return '';
        return sid;
      }
      _inCardEditor() {
        let n = this;
        for (let i = 0; n && i < 60; i++) { const ln = n.localName; if (ln === 'hui-dialog-edit-card' || ln === 'hui-card-preview' || ln === 'hui-section-preview') return true; n = n.parentNode || n.host; }
        return false;
      }
      _renderViews(base) {
        const ids = base.views.map((v) => v.id);
        const ev = window.__mcEditView;
        if (ev && ids.includes(ev) && this._inCardEditor()) this._vid = ev;
        if (!this._vid || !ids.includes(this._vid)) this._vid = ids.includes(base.start_view) ? base.start_view : ids[0];
        const tag = window.MCD_RENDERER === 'button-card' && customElements.get('button-card') ? 'button-card' : 'mcd2-card';
        const els = {};
        try { ids.forEach((id) => { const el = document.createElement(tag); el.setConfig(buildConfig(projectView(base, id))); if (this._hass) el.hass = this._hass; if (id !== this._vid) el.style.display = 'none'; els[id] = el; }); } catch (e) { return this._err(e); }
        this._views = { els, ids, base };
        this._cur = els[this._vid];
        this._wrap.replaceChildren(...ids.map((id) => els[id]));
        this._swipeInit();
      }
      _goView(p) {
        const V = this._views; if (!V) return;
        const L = V.ids.length, i = V.ids.indexOf(this._vid);
        const n = p === 'next' || !p ? V.ids[(i + 1) % L] : p === 'prev' ? V.ids[(i - 1 + L) % L] : (V.ids.includes(p) ? p : null);
        if (!n || n === this._vid) return;
        const dir = p === 'prev' || (p !== 'next' && p && V.ids.indexOf(n) < i) ? -1 : 1;
        if (this._vDone) this._vDone();
        const a = V.els[this._vid], b = V.els[n], w = this._wrap;
        this._vid = n; this._cur = b;
        const anim = V.base.view_anim || 'slide';
        const wA = w.offsetWidth, hA = w.offsetHeight;
        b.style.display = '';
        if (anim === 'none' || !b.animate) { a.style.display = 'none'; return; }
        Object.assign(a.style, { position: 'absolute', top: '0', left: '0', zIndex: '1' });
        const wB = w.offsetWidth, hB = w.offsetHeight, dur = Math.max(50, Number(V.base.view_dur) || 320), ease = 'cubic-bezier(.4,0,.2,1)';
        const list = [];
        /* blur: the outgoing view blurs, the incoming one comes into focus */
        const bl = Math.max(0, parseFloat(V.base.view_blur) || 0);
        const fA = bl ? [{ filter: 'blur(0px)' }, { filter: `blur(${bl}px)` }] : null, fB = bl ? [{ filter: `blur(${bl}px)` }, { filter: 'blur(0px)' }] : null;
        const kf = (base, f) => (f ? base.map((k, i) => ({ ...k, ...f[i] })) : base);
        if (anim === 'fade') {
          /* the incoming view is immediately fully below the outgoing one, the one above fades out – no background show-through */
          list.push(a.animate(kf([{ opacity: 1 }, { opacity: 0 }], fA), { duration: dur, easing: ease }));
          if (fB) list.push(b.animate(fB, { duration: dur, easing: ease }));
        } else {
          w.style.overflow = 'hidden';
          list.push(a.animate(kf([{ transform: 'translateX(0)' }, { transform: `translateX(${-dir * 100}%)` }], fA), { duration: dur, easing: ease }),
            b.animate(kf([{ transform: `translateX(${dir * 100}%)` }, { transform: 'translateX(0)' }], fB), { duration: dur, easing: ease }));
        }
        /* a different view size: the card smoothly grows / shrinks */
        if (Math.abs(wA - wB) > 1 || Math.abs(hA - hB) > 1) list.push(w.animate([{ width: wA + 'px', height: hA + 'px' }, { width: wB + 'px', height: hB + 'px' }], { duration: dur, easing: ease }));
        let done = false;
        const fin = () => { if (done) return; done = true; this._vDone = null; list.forEach((x) => { try { x.cancel(); } catch (e) { /* */ } }); a.style.display = 'none'; a.style.position = a.style.top = a.style.left = a.style.zIndex = ''; w.style.overflow = ''; };
        this._vDone = fin;
        list[0].finished.then(fin, fin);
      }
      /* a swipe with a finger / mouse left and right switches views (not on a slider, select and fields) */
      _swipeInit() {
        if (this._swOn) return; this._swOn = true;
        const w = this._wrap; let st = null;
        const skip = (path) => path.some((n) => n && n.localName && /^(mcd2-slider|mcd2-select|input|textarea|select|ha-slider|ha-textfield|ha-camera-stream|video)$/.test(n.localName));
        const on = () => this._views && this._views.base.view_swipe !== false;
        w.style.touchAction = 'pan-y';
        const end = (x, y) => {
          if (!st) return; const dx = x - st.x, dy = y - st.y, dt = Date.now() - st.t; st = null;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3 && dt < 1000) { this._swiped = Date.now(); this._goView(dx < 0 ? 'next' : 'prev'); }
        };
        /* mouse / pen through pointer events; finger through touch events (on mobile the pointer is often cancelled during a drag – pointercancel) */
        w.addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') return; st = on() && e.isPrimary && !skip(e.composedPath()) ? { x: e.clientX, y: e.clientY, t: Date.now() } : null; });
        w.addEventListener('pointerup', (e) => { if (e.pointerType !== 'touch') end(e.clientX, e.clientY); });
        w.addEventListener('pointercancel', (e) => { if (e.pointerType !== 'touch') st = null; });
        w.addEventListener('touchstart', (e) => { const t = e.touches[0]; st = on() && e.touches.length === 1 && !skip(e.composedPath()) ? { x: t.clientX, y: t.clientY, t: Date.now() } : null; }, { passive: true });
        w.addEventListener('touchend', (e) => { const t = e.changedTouches[0]; if (t) end(t.clientX, t.clientY); }, { passive: true });
        w.addEventListener('touchcancel', () => { st = null; }, { passive: true });
        /* after a swipe the tap on the object where the drag started is not triggered */
        w.addEventListener('click', (e) => { if (this._swiped && Date.now() - this._swiped < 400) { e.stopPropagation(); e.preventDefault(); } }, true);
      }
    }

    if (!customElements.get('magic-cards')) customElements.define('magic-cards', ButtonCardDesigner);
    window.customCards = window.customCards || [];
    if (!window.customCards.some((c) => c.type === 'magic-cards')) {
      window.customCards.push({ type: 'magic-cards', name: 'Magic Cards', preview: true,
        description: 'WYSIWYG card designer: objects, positions, colors, states, sliders, graphs, cameras….' });
    }
    console.info('%c MAGIC-CARDS %c 2026.12.384 ', 'color:#000;background:#42a5f5;font-weight:700', 'color:#42a5f5;background:#222');
  };

  try { define(); } catch (e) { console.error('[magic-cards] startup error:', e); }
})();
