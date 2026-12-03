/*!
 * magic-cards  (v2.9.134) – part of the Magic Cards bundle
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
  if (!base) { try { const r = performance.getEntriesByType('resource').map((x) => x.name).find((n) => /magic-cards[^/]*\.js/.test(n) && !/magic-cards-(template|grid|action|popup|help|library)/.test(n)); if (r) base = r; } catch (e) { /* */ } }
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
  if (!base) { try { const r = performance.getEntriesByType('resource').map((x) => x.name).find((n) => /magic-cards[^/]*\.js/.test(n) && !/magic-cards-(template|grid|action|popup|help|library)/.test(n)); if (r) base = r; } catch (e) { /* */ } }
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
  if (!base) { try { const r = performance.getEntriesByType('resource').map((x) => x.name).find((n) => /magic-cards[^/]*\.js/.test(n) && !/magic-cards-(template|grid|action|popup|help|library)/.test(n)); if (r) base = r; } catch (e) { /* */ } }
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
/* popup (magic-cards-popup.js) is part of the bundle: loaded right at startup so that magic_cards_popup: actions work on every dashboard.
   If it is also registered as a separate resource, it is not loaded twice. */
(() => {
  if (window.__mcPopupAuto) return; window.__mcPopupAuto = true;
  let base = '';
  try { const cs = document.currentScript; if (cs && cs.src) base = cs.src; } catch (e) { /* */ }
  if (!base) { try { const m = /([a-z][a-z0-9+.-]*:\/\/[^\s)'"]*magic-cards[^\s)'":]*\.js)/.exec(new Error().stack || ''); if (m) base = m[1]; } catch (e) { /* */ } }
  if (!base) { try { const r = performance.getEntriesByType('resource').map((x) => x.name).find((n) => /magic-cards[^/]*\.js/.test(n) && !/magic-cards-(template|grid|action|popup|help|library)/.test(n)); if (r) base = r; } catch (e) { /* */ } }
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
  if (!base) { try { const r = performance.getEntriesByType('resource').map((x) => x.name).find((n) => /magic-cards[^/]*\.js/.test(n) && !/magic-cards-(template|grid|action|popup|help|library)/.test(n)); if (r) base = r; } catch (e) { /* */ } }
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
  if (!base) { try { const r = performance.getEntriesByType('resource').map((x) => x.name).find((n) => /magic-cards[^/]*\.js/.test(n) && !/magic-cards-(template|grid|action|popup|help|library)/.test(n)); if (r) base = r; } catch (e) { /* */ } }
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
  const num = (v, d = 0) => { const n = parseFloat(v); return isNaN(n) ? d : n; };
  /* card dimensions: a number = px, a relative value (100 %, 50vh, calc(…)) is kept as is */
  const isRelDim = (v) => /^\s*(-?\d+(\.\d+)?\s*(%|vh|vw|rem|em)|calc\(.*\))\s*$/i.test(String(v == null ? '' : v));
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
  const deepMerge = (a, b) => {
    for (const k of Object.keys(b || {})) {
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
      const n = g.stops.length, st = g.stops.map((q, i) => `<stop offset="${q.p === '' ? (n > 1 ? i / (n - 1) : 0) : parseFloat(q.p) / 100}" stop-color="${q.c}"/>`).join('');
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
  const ANIM_OFF = ['off', 'unavailable', 'unknown', 'closed', 'idle', 'paused', 'standby', 'locked', 'not_home', 'away', 'disarmed'];
  const KIND_LABEL = { box: 'Rectangle', circle: 'Circle', text: 'Text', icon: 'Icon', image: 'Image', card: 'Card', slider: 'Slider', buttons: 'Buttons', group: 'Group', select: 'Select', lyrics: 'Lyrics', graph: 'Graph', gauge: 'Gauge', camera: 'Camera', pager: 'View switcher', switch: 'Switch', keypad: 'Keypad' };
  const KIND_ICON = { switch: 'mdi:toggle-switch-outline', pager: 'mdi:dots-horizontal-circle-outline', gauge: 'mdi:gauge', camera: 'mdi:cctv', graph: 'mdi:chart-areaspline', lyrics: 'mdi:text-box-music-outline', box: 'mdi:rectangle-outline', circle: 'mdi:circle-outline', text: 'mdi:format-text', icon: 'mdi:star-outline', image: 'mdi:image-outline', card: 'mdi:card-text-outline', slider: 'mdi:tune-variant', buttons: 'mdi:gesture-tap-button', group: 'mdi:group', select: 'mdi:form-dropdown', keypad: 'mdi:dialpad' };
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
  const slSafe = (S) => new Proxy(S, { get: (t, k) => (k in t || typeof k === 'symbol' ? t[k] : SL_NONE) });
  const SL_EMPTY = { value: undefined, num: undefined, min: undefined, max: undefined, dragging: false, id: '' };
  const KP_EMPTY = { value: '', length: 0, dots: '', fb: '', locked: false, state: '' };
  /* the topmost magic-cards card that contains the element (through shadow roots) */
  function kpRoot(el) {
    let n = el, r = null;
    for (let i = 0; n && i < 40; i++) { const rt = n.getRootNode && n.getRootNode(), hst = rt && rt.host; if (!hst) break; if (hst.localName === 'magic-cards') r = hst; n = hst; }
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
  const thSame = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const thIdKeyed = (a) => Array.isArray(a) && a.length > 0 && a.every((x) => isObj(x) && typeof x.id === 'string' && x.id !== '') && new Set(a.map((x) => x.id)).size === a.length;
  function thDiff(a, b) {
    if (thSame(a, b)) return undefined;
    if (isObj(a) && isObj(b)) {
      const d = {};
      Object.keys(a).forEach((k) => { if (!(k in b)) d[k] = { $del: 1 }; });
      Object.keys(b).forEach((k) => { if (!(k in a)) d[k] = { $set: clone(b[k]) }; else { const x = thDiff(a[k], b[k]); if (x !== undefined) d[k] = x; } });
      return d;
    }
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
    Object.keys(d).forEach((k) => { if (d[k] && d[k].$del) delete o[k]; else o[k] = thApply(o[k], d[k]); });
    return o;
  }
  /* the complete configuration for the given theme ('light' | 'dark'); without themes the configuration is returned as it is */
  function thEff(full, t) {
    const m = thStrip(full), b = full && full.theme_base, d = full && full.themes && full.themes[t];
    return !b || t === b || !isObj(d) ? m : thApply(m, d);
  }

  /* ───── responsive layouts ─────
   * cfg.layouts = [{ id, max_width, height?, grid?, objects?: { <object id>: { <geometry css keys>, abs? } } }]
   * The card uses the layout with the smallest max_width that is >= the card width (no layout = the base). A layout changes only the geometry:
   * the whole grid (columns / rows / areas / gap / grid mode) and per object the position / size keys (left, top, right, bottom, width, height…) and abs. */
  const laySet = (o, p, val) => {
    const a = p.split('.'), last = a.pop(); let v = o;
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
  const LAY_SHARED = ['id', 'kind', 'name', 'entity', 'tap_action', 'hold_action', 'double_tap_action', 'lockrole', 'view', 'locked', 'hidden', 'popup', 'children'];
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
  const TH_SHARED_OBJ = ['id', 'kind', 'name', 'entity', 'tap_action', 'hold_action', 'double_tap_action', 'lockrole', 'view', 'locked', 'hidden', 'abs', 'popup'];
  const TH_KEEP_CARD = ['css', 'objects', 'views', 'theme_base', 'themes'];
  function thFreeze(oldM, newM, oldO) {
    const syncList = (nl, ol, oldl) => {
      nl = Array.isArray(nl) ? nl : []; ol = Array.isArray(ol) ? ol : []; oldl = Array.isArray(oldl) ? oldl : [];
      const nm = new Map(nl.map((x) => [x.id, x])), oldIds = new Set(oldl.map((x) => x.id)), oi = new Map(ol.map((x) => [x.id, x]));
      const res = [];
      ol.forEach((x) => {
        const n = nm.get(x.id); if (!n) return;
        const c = clone(x); TH_SHARED_OBJ.forEach((k) => { if (k in n) c[k] = clone(n[k]); else delete c[k]; });
        const oo = oldl.find((y) => y.id === x.id);
        if (n.children || c.children) { const ch = syncList(n.children, c.children, oo && oo.children); if (ch.length) c.children = ch; else delete c.children; }
        res.push(c);
      });
      nl.forEach((n) => { if (!oi.has(n.id) && !oldIds.has(n.id)) res.push(clone(n)); });
      const pos = new Map(nl.map((x, i) => [x.id, i]));
      return res.map((x, i) => [x, i]).sort((p, q) => (pos.has(p[0].id) ? pos.get(p[0].id) : 1e6 + p[1]) - (pos.has(q[0].id) ? pos.get(q[0].id) : 1e6 + q[1])).map((p) => p[0]);
    };
    const out = clone(oldO);
    Object.keys(newM).forEach((k) => { if (!TH_KEEP_CARD.includes(k)) out[k] = clone(newM[k]); });
    Object.keys(out).forEach((k) => { if (!TH_KEEP_CARD.includes(k) && !(k in newM)) delete out[k]; });
    out.objects = syncList(newM.objects, out.objects, oldM.objects);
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
    if (kind === 'keypad') { /* numeric keypad with a display – passes the code to a service (e.g. Alarmo), an entity or an event */
      o.keypad = { placeholder: 'Enter PIN' };
      Object.assign(o.css, { width: '240px', height: '340px' });
    }
    if (kind === 'camera') { /* camera image (camera.*), image.* or a URL with refresh */
      o.camera = {};
      Object.assign(o.css, { width: '320px', height: '180px', background: 'rgba(0, 0, 0, 1)', 'border-radius': '12px' });
    }
    if (kind === 'graph') { /* history graph of a numeric entity – display only, cannot be clicked */
      o.graph = {};
      Object.assign(o.css, { width: '300px', height: '150px', background: 'rgba(0, 0, 0, 1)', 'border-radius': '12px' });
    }
    if (kind === 'lyrics') { /* song lyrics from LRCLIB based on a media_player entity */
      o.lyrics = {};
      Object.assign(o.css, { width: '280px', height: '160px', background: 'rgba(0, 0, 0, 0.35)', 'border-radius': '12px', color: 'rgba(255, 255, 255, 1)', 'font-size': '16px', 'font-weight': '600', 'text-align': 'center' });
    }
    if (kind === 'group') { o.group = { dir: 'row', gap: '8px', align: 'center' }; delete o.css.width; delete o.css.height; } /* without dimensions = adapts to the content */
    if (kind === 'image') { o.src = ''; o.fit = 'cover'; Object.assign(o.css, { width: '100px', height: '100px' }); }
    return o;
  }

  function stubConfig(hass) {
    const ids = Object.keys((hass && hass.states) || {});
    const ent = ids.find((i) => i.startsWith('light.')) || ids[0];
    const cfg = {
      type: 'custom:magic-cards', width: 300, height: 140,
      css: { background: 'rgba(30, 30, 46, 1)', 'border-radius': '20px' },
      objects: [
        { id: 'box_1', name: 'Panel', kind: 'box', css: { left: '10px', top: '10px', width: '280px', height: '120px',
          background: 'linear-gradient(135deg, rgba(255, 193, 7, 1), rgba(255, 152, 0, 1), rgba(255, 112, 67, 1))', 'border-radius': '16px', 'box-shadow': '0px 6px 16px 0px rgba(0,0,0,0.35)' } },
        { id: 'icon_2', name: 'Icon', kind: 'icon', icon: 'mdi:lightbulb', css: { left: '28px', top: '30px', width: '56px', height: '56px',
          color: 'rgba(30, 30, 46, 1)', display: 'flex', 'align-items': 'center', 'justify-content': 'center' } },
        { id: 'text_3', name: 'Name', kind: 'text', text: 'Living room', css: { left: '100px', top: '34px', width: '170px', height: '30px',
          color: 'rgba(30, 30, 46, 1)', 'font-size': '22px', 'font-weight': '700', display: 'flex', 'align-items': 'center', 'justify-content': 'flex-start' } },
      ],
    };
    if (ent) cfg.entity = ent;
    return cfg;
  }

  /* ═════════════ button-card configuration generator ═════════════ */
  /* bare numbers in dimension properties are taken as px (40 → 40px, 40% stays) */
  const LEN_PROP = /^(left|right|top|bottom|inset|width|height|min-width|min-height|max-width|max-height|margin|margin-(top|right|bottom|left)|padding|padding-(top|right|bottom|left)|border-width|border-(top|right|bottom|left)-width|border-radius|border-(top|bottom)-(left|right)-radius|outline-width|font-size|letter-spacing|word-spacing|text-indent|gap|row-gap|column-gap|grid-gap)$/;
  const bareLen = (v) => String(v).trim().split(/\s+/).map((t) => (/^-?(\d+\.?\d*|\.\d+)$/.test(t) && parseFloat(t) !== 0 ? t + 'px' : t)).join(' ');
  const cssList = (css) => Object.keys(css || {}).filter((k) => css[k] !== '' && css[k] != null).map((k) => ({ [k]: LEN_PROP.test(k) ? bareLen(css[k]) : String(css[k]) }));
  const ACTION_KEYS = ['tap_action', 'hold_action', 'double_tap_action'];
  const hasAction = (o) => ACTION_KEYS.some((k) => o[k] && o[k].action && o[k].action !== 'none');
  const gridOn = (cfg) => !!(cfg && isObj(cfg.grid) && Array.isArray(cfg.grid.areas) && !cfg.grid.off && cfg.grid.areas.some((r) => String(r).trim()));
  /* an embedded display-only card (graphs) lets clicks through to the card below it by default */
  const cardPass = (o) => o.passClick !== undefined ? !!o.passClick : /^custom:(mini-graph-card|apexcharts-card|mini-graph|history-graph|statistics-graph|sparkline)/.test(String((o.card && o.card.type) || ''));
  const inheritsAct = (o) => !ACTION_KEYS.some((k) => o[k] && o[k].action) && o.ripple !== 'on';
  const needsCard = (o) => o.kind === 'group' || o.kind !== 'card' && o.kind !== 'slider' && o.kind !== 'buttons' && o.kind !== 'select' && o.kind !== 'lyrics' && o.kind !== 'graph' && o.kind !== 'gauge' && o.kind !== 'camera' && o.kind !== 'pager' && o.kind !== 'switch' && o.kind !== 'keypad' && !!((o.children && o.children.length) || o.entity || hasAction(o) || o.ripple === 'on');

  /* ═════════════ select (custom:mcd2-select) ═════════════ */
  const SEL_LEN = ['size', 'radius', 'itemH', 'itemPad', 'maxH', 'width'], SEL_STR = ['bg', 'color', 'family', 'weight', 'border', 'shadow', 'hover', 'selBg', 'selColor'];
  /* values of Select objects without an entity ("Select on this card") – remembered in the browser and can determine the entity of other objects */
  const SEL_STORE = (() => {
    if (window.__mcdSel) return window.__mcdSel;
    const m = {}; try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith('mcdsel:')) m[k.slice(7)] = localStorage.getItem(k); } } catch (e) { /* no storage */ }
    window.__mcdSel = m; return m;
  })();
  const selSet = (sid, v) => { SEL_STORE[sid] = v; try { localStorage.setItem('mcdsel:' + sid, v); } catch (e) { /* */ } window.dispatchEvent(new CustomEvent('mcd-sel-change', { detail: { sid, value: v } })); };
  /* list of options of the Select object: [[value, name], …] */
  const selPairs = (o) => {
    const S = (o && o.select) || {}, lv = (ln) => { const m = /^([^=|]+?)\s*[=|]\s*(.+)$/.exec(ln); return m && !/:\/\//.test(m[1]) ? [m[1].trim(), m[2].trim()] : null; };
    return String(S.options || '').split('\n').map((x) => x.trim()).filter(Boolean).map((ln) => { const p = lv(ln); return p ? [p[1], p[0]] : [ln, ln]; });
  };
  function selectCard(o, ent, cfg) {
    const S = o.select || {}, c = { type: 'custom:mcd2-select' };
    /* the inherited card entity is used only if it is an input_select / select / climate (HVAC mode); the card may have e.g. a media_player */
    const e = o.entity || (ent && /^(input_select|select|climate)\./.test(dynEval(ent)) ? ent : ''); if (e) c.entity = e; else c.sid = o.id; /* without an entity: the selection is remembered in the browser */
    if (S.dir && S.dir !== 'down') c.dir = S.dir;
    ['gap', 'pad', 'arrowSize'].forEach((k) => { if (S[k] !== undefined && S[k] !== '') c[k] = bareLen(S[k]); });
    ['ph', 'align', 'icon', 'arrowColor'].forEach((k) => { if (S[k] !== undefined && String(S[k]).trim() !== '') c[k] = String(S[k]); });
    if (S.arrow === false) c.arrow = false;
    if (S.noRotate) c.noRotate = true;
    if (S.closeOnSelect === false) c.closeOnSelect = false;
    /* option row: "value" or "Name=value" (also "Name|value"); the name is shown, the value is sent to the service; the value may contain further "=" (URL) */
    const lv = (ln) => { const m = /^([^=|]+?)\s*[=|]\s*(.+)$/.exec(ln); return m && !/:\/\//.test(m[1]) ? [m[1].trim(), m[2].trim()] : null; };
    const opts = [], names = {};
    String(S.options || '').split('\n').map((x) => x.trim()).filter(Boolean).forEach((ln) => { const p = lv(ln); if (p && p[0] && p[1]) { opts.push(p[1]); names[p[1]] = p[0]; } else opts.push(ln); });
    /* bare names only (no "Name=value"): values are taken from the entity by order, the entered rows are only display names; if the entity has no options, they are used as values */
    if (opts.length) { if (Object.keys(names).length) c.options = opts; else c.labels = opts; }
    String(S.names || '').split('\n').forEach((ln) => { const i = ln.indexOf('='); if (i > 0 && ln.slice(i + 1).trim() !== '') names[ln.slice(0, i).trim()] = ln.slice(i + 1).trim(); });
    if (Object.keys(names).length) c.names = names;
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
    ['min', 'max', 'start', 'end', 'width', 'needleW', 'needleLen', 'hub', 'vSize', 'vDy', 'gap', 'rad', 'needleDur', 'needleAmp', 'needleRun', 'needleLoop', 'needleBack', 'needleEase', 'needleBackEase'].forEach((k) => { const x = num(G[k]); if (x !== undefined) c[k] = x; });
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
      const cx = (ostEid && ostEid !== c.entity) || sts.some((x) => { const t = String(x.state == null ? '' : x.state).trim(); return !t || t === '@hover' || t.slice(0, 3) === '[[['; });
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
      const cx = (ostEid && ostEid !== c.entity) || sts.some((x) => { const t = String(x.state == null ? '' : x.state).trim(); return !t || t === '@hover' || t.slice(0, 3) === '[[['; });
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
    ['url', 'fit', 'pos'].forEach((k) => { if (C[k] !== undefined && String(C[k]).trim() !== '') c[k] = String(C[k]); });
    const r = parseFloat(String(C.refresh == null ? '' : C.refresh).replace(',', '.')); if (!isNaN(r)) c.refresh = r;
    if (C.live) c.live = true;
    if (C.noIdle) c.noIdle = true;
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

  /* ═════════════ button row (custom:mcd2-buttons) ═════════════ */
  const BT_TXT = ['font-size', 'font-family', 'font-weight', 'font-style', 'letter-spacing', 'text-transform', 'text-decoration'];
  const BT_KEYS = ['margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'background', 'border', 'border-radius', 'border-width', 'border-style', 'border-color', 'box-shadow', 'width', 'height'];
  function buttonsCard(o, ent) {
    const B = o.buttons || {}, items = Array.isArray(B.items) ? B.items : [];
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
      if (b.text) x.name = b.text;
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
      if (s.thumbPos === 'center' || s.thumbPos === 'start') c.thumbPos = s.thumbPos;
      if (s.centerValue) c.centerValue = true;
    } else if (s.vertical) c.vertical = true;
    if (s.unit !== undefined && s.unit !== null) c.unit = String(s.unit);
    if (Array.isArray(s.texts)) {
      const L = s.texts.filter((it) => it && typeof it === 'object').map((it) => {
        const r = {};
        TX_STR.forEach((k) => { if (it[k] !== undefined && it[k] !== null && it[k] !== '') r[k] = String(it[k]); });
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
    const sty = {
      card: cssList({ width: '100%', height: '100%', background: 'none', 'box-shadow': 'none', border: 'none', 'border-radius': R }),
      container: cssList({ 'border-radius': R }),
      track: cssList({ background: ct ? '' : tpl('track', s.track), 'border-radius': R }),
      progress: cssList({ background: ct ? '' : tpl('progress', s.progress) }),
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
    + `const m = (x) => { x = String(x == null ? '' : x).trim(); if (!x) return false; if (x === '@hover') return !!(this && this._hovHas && this._hovHas(${JSON.stringify(ostOid)})); if (x.slice(0, 3) === '\\u005b\\u005b\\u005b' && x.slice(-3) === '\\u005d\\u005d\\u005d') { try { let b = x.slice(3, -3).trim(); if (!/\\breturn\\b/.test(b)) b = 'return (' + b + ');'; return !!(new Function('entity', 'states', 'hass', 'state', b))(entity, states, hass, entity ? entity.state : undefined); } catch (e) { return false; } } return !!entity && String(entity.state).toLowerCase() === x.toLowerCase(); }; `
    + `let c = {}; S.slice().reverse().forEach((x) => { if (m(x.state)) c = Object.assign(c, x, x.css ? { css: Object.assign({}, c.css, x.css) } : {}); }); `;
  /* templates in the configuration of a nested card are evaluated by button-card already at the parent (with its entity) – so we wrap them so that the nested card evaluates them */
  let nestDepth = 0;
  const wrapTpl = (t) => `[[[ return ${encTpl(JSON.stringify(t))}; ]]]`;
  const unwrapTpl = (t) => { const m = /^\s*\[\[\[ return ("(?:[^"\\]|\\.)*"); \]\]\]\s*$/.exec(String(t || '')); if (!m) return t; try { return JSON.parse(m[1]); } catch (e) { return t; } };
  const deepTpl = (t) => (nestDepth > 0 ? wrapTpl(t) : t);
  function iconStatesContent(o, size) {
    const list = iconStates(o);
    const used = {}; [o.anim, ...list.map((x) => x.anim)].forEach((k) => { if (ANIMS[k]) used[k] = ANIMS[k]; });
    const baseA = ANIMS[o.anim];
    const baseDur = baseA && o.anim_dur !== undefined && o.anim_dur !== '' && +o.anim_dur > 0 ? +o.anim_dur : null;
    return deepTpl(`[[[ ${stateJs(list)}const AN = ${JSON.stringify(used)}; const base = ${JSON.stringify(baseA ? o.anim : '')}; const act = ${JSON.stringify(o.anim_when === 'active')}; const off = ${JSON.stringify(ANIM_OFF)}; `
      + `let an = c.anim !== undefined && c.anim !== '' ? c.anim : ((base && (!act || (entity && !off.includes(String(entity.state))))) ? base : ''); if (an === 'none') an = ''; `
      + `let sty = ${JSON.stringify('--mdc-icon-size:' + size + ';display:flex')}; if (c.icon) sty += ';color:' + c.icon; let pre = ''; `
      + `if (an && AN[an]) { const A = AN[an]; const d = (an === base && ${JSON.stringify(baseDur)}) ? ${JSON.stringify(baseDur)} : A.dur; pre = '<style>@keyframes bcd-' + an + '{' + A.kf + '}</style>'; sty += ';animation:bcd-' + an + ' ' + d + 's ' + A.ease + ' infinite;transform-origin:' + (A.origin || 'center'); } `
      + `return pre + '<ha-icon icon="' + (c.mdi || ${JSON.stringify(o.icon || 'mdi:help')}) + '" style="' + sty + '"></ha-icon>'; ]]]`);
  }
  function iconBgTemplate(o) {
    const list = iconStates(o).filter((x) => x.bg);
    if (!list.length) return null;
    const fb = (o.css && (o.css.background || o.css['background-color'])) || 'transparent';
    return deepTpl(`[[[ ${stateJs(iconStates(o))}return c.bg || ${JSON.stringify(fb)}; ]]]`);
  }

  /* ───── custom states of the other objects (rectangle, text, image, embedded card) ─────
     state = { state, css:{…changed properties…}, text, src, fit, textRot } – only the difference from the base is stored */
  const OST_KINDS = ['box', 'circle', 'text', 'image', 'card', 'icon', 'buttons', 'slider', 'group', 'select', 'lyrics', 'graph', 'gauge', 'camera', 'switch', 'keypad'];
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
    if (o.kind !== 'image' || o.manualH || !(o.ratio > 0)) return false;
    const w = parseFloat(o.css.width);
    if (!/^\s*[\d.]+(px)?\s*$/.test(String(o.css.width || '')) || !(w > 0)) return false;
    const nh = Math.max(1, Math.round(w * o.ratio)) + 'px';
    if (o.css.height === nh) return false;
    o.css.height = nh; return true;
  }

  /* the main card ripple is always below all objects (also below an object with z-index 0): the card forms its own stacking context and the ripple gets a negative z-index */
  const RIP_RULE = 'ha-card{isolation:isolate}ha-ripple{z-index:-1 !important}';
  const RIP_OLD = 'ha-ripple{z-index:0 !important}';

  function contentHtml(o) {
    const base = contentHtmlBase(o);
    const list = objStates(o).filter((x) => OST_CONTENT.some((k) => ostSet(x, k)));
    if (!list.length || o.kind === 'card' || o.kind === 'buttons' || o.kind === 'slider') return base;
    /* content states: the content is generated in advance for every state, the template picks the last matching one (without wrapping – the entity is looked up directly) */
    const sv = nestDepth; nestDepth = 0;
    const b0 = contentHtmlBase(o);
    const vs = list.map((x) => { const v = Object.assign({}, o, { ostates: undefined }); OST_CONTENT.forEach((k) => { if (ostSet(x, k)) v[k] = x[k]; }); return contentHtmlBase(v); });
    nestDepth = sv;
    const code = (html) => { const m = /^\s*\[\[\[([\s\S]*)\]\]\]\s*$/.exec(html); return m ? `(() => { ${/\breturn\b/.test(m[1]) ? m[1] : 'return (' + m[1] + ');'} })()` : jsLit(html); };
    return `[[[ ${ostHead(ostEid)}${stateJs(list)}let ix = -1; S.forEach((x, i) => { if (m(x.state)) ix = i; }); const V = [${vs.map(code).join(', ')}]; return ix >= 0 ? V[ix] : ${code(b0)}; ]]]`;
  }

  function contentHtmlBase(o) {
    if (o.kind === 'icon') {
      const size = (o.icon_size && bareLen(o.icon_size)) || Math.min(num(o.css.width, 24), num(o.css.height, 24)) + 'px';
      /* icon shadow: list "[inset] x y blur color"; the outer one is drawn with the drop-shadow filter (follows the icon shape, not the box), the inner (inset) with an SVG filter */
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
      const base = (extra) => `${sdefs}<ha-icon icon="${o.icon || 'mdi:help'}" style="--mdc-icon-size:${size};display:flex${shd}${extra || ''}"></ha-icon>`;
      const A = ANIMS[o.anim];
      if (!A) return base('');
      const dur = o.anim_dur !== undefined && o.anim_dur !== '' && +o.anim_dur > 0 ? +o.anim_dur : A.dur;
      const withAnim = `<style>@keyframes bcd-${o.anim}{${A.kf}}</style>` + base(`;animation:bcd-${o.anim} ${dur}s ${A.ease} infinite;transform-origin:${A.origin || 'center'}`);
      /* animate only when the entity is active (not off / unavailable…) */
      if (o.anim_when === 'active') return deepTpl(`[[[ const off = ${JSON.stringify(ANIM_OFF)}; return (entity && !off.includes(String(entity.state))) ? ${JSON.stringify(withAnim)} : ${JSON.stringify(base(''))}; ]]]`);
      return withAnim;
    }
    if (o.kind === 'image') {
      const im = `width:100%;height:100%;object-fit:${o.fit || 'cover'};display:block`;
      /* the URL may also be a template [[[ … ]]] (e.g. the entity_picture attribute of a player): the address is returned and the <img> is built from it */
      if (/^\s*\[\[\[/.test(o.src || '')) {
        const inner = String(o.src).replace(/^\s*\[\[\[/, '').replace(/\]\]\]\s*$/, '');
        return deepTpl(`[[[ const __u = (() => { ${inner} })(); return __u ? '<img src="' + __u + '" style="${im}">' : ''; ]]]`);
      }
      return o.src ? `<img src="${o.src}" style="${im}">` : '';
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
  const CONTENT_KEYS = ['text', 'icon', 'icon_size', 'icon_shadow', 'icon_stroke', 'src'];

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
      CONTENT_KEYS.forEach((k) => { if (ov[k] !== undefined) o[k] = ov[k]; });
    };
    if (sid) apply(c, c.states && c.states[sid]);
    { const rc = sid && c.states && c.states[sid] && c.states[sid].css; if (rc) { if (rc.height !== undefined && String(rc.height).trim() !== '') c.height = rc.height; if (rc.width !== undefined && String(rc.width).trim() !== '') c.width = rc.width; } }
    { const sg = sid && c.states && c.states[sid] && c.states[sid].grid;
      if (isObj(sg)) { if (sg.off) c.grid = Object.assign({}, c.grid || {}, { off: true }); else if (Array.isArray(sg.areas)) { const ng = Object.assign({}, c.grid || {}, clone(sg)); delete ng.off; c.grid = ng; } } }
    { const so = sid && c.states && c.states[sid]; if (so) ['ripple', 'ripple_color', 'bg_image'].forEach((k) => { if (so[k] !== undefined) c[k] = clone(so[k]); }); }
    walk(c.objects, (o) => { if (sid) apply(o, o.states && o.states[sid]); delete o.states; });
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
  function buildFields(objs, ent, cfg, grid, inh, flow) {
    const cf = {}, st = {}, sst = {}, scf = {};
    objs = expandCardStates(objs);
    (objs || []).forEach((o, i) => {
      if (o.hidden) return;
      const inGrid = grid && !o.abs;
      const css = Object.assign(inGrid || flow ? {} : { position: 'absolute' }, o.css || {});
      if (inGrid) { delete css.left; delete css.top; if (!css['align-self'] && !(cfg && cfg.grid && cfg.grid.alignItems)) css['align-self'] = 'stretch'; }
      else if (grid) { delete css['align-self']; delete css['justify-self']; }
      else if (flow) { ['left', 'top', 'right', 'bottom'].forEach((k) => delete css[k]); } /* object in a group: the order and position are determined by the group layout */
      /* button-card always draws fields with a nested card after the ordinary fields – the layer order is therefore determined by z-index */
      if (css['z-index'] === undefined || css['z-index'] === '') css['z-index'] = String(i + 2); /* +2: the main card ripple behaves as layer 1, objects must be above it */
      if (!css['box-sizing']) css['box-sizing'] = 'border-box';
      /* the background gradient is by default sized only to the inside of the border and repeats under a transparent border (a seam) – so the size is taken from the outer edge */
      if (/gradient\(/i.test(String(css.background || css['background-image'] || '')) && !css['background-origin']) css['background-origin'] = 'border-box';
      /* image: radius and border – the content is clipped by the inner radius of the border (otherwise a gap appears between the border and the image) */
      if (o.kind === 'image') css.overflow = 'hidden';
      /* the Text object is plain text – without the object's background, border and shadow (even if an old configuration had them) */
      if (o.kind === 'text') Object.keys(css).forEach((k) => { if (/^(background|border|box-shadow|mix-blend-mode)/.test(k)) delete css[k]; });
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
        if (!x || !x.css || x.css.visibility !== 'hidden') return x;
        const y = Object.assign({}, x, { css: Object.assign({}, x.css) });
        delete y.css.visibility; if (y.css.opacity === undefined || y.css.opacity === '') y.css.opacity = '0'; y.css['pointer-events'] = 'none';
        return y;
      });
      if (ostL.length) {
        const props = new Set(); ostL.forEach((x) => Object.keys(x.css || {}).forEach((k) => props.add(k)));
        const only = ostL.filter((x) => x.css && Object.keys(x.css).length);
        props.forEach((pr) => {
          if (nested && /^(padding|align-items|justify-content|display)$/.test(pr)) return;
          const bv = css[pr] !== undefined ? css[pr] : (o.css || {})[pr];
          css[pr] = `[[[ ${ostHead(ostEid)}${stateJs(only)}return (c.css && c.css[${JSON.stringify(pr)}] !== undefined) ? c.css[${JSON.stringify(pr)}] : ${jsLit(bv === undefined ? '' : bv)}; ]]]`;
        });
      }
      if (o.kind === 'card') {
        cf[o.id] = { card: clone(isObj(o.card) ? o.card : { type: 'markdown', content: '' }) };
        /* the Card object is only a holder for a foreign card – the wrapper has no background, border, shadow or rounding */
        Object.keys(css).forEach((k) => { if (/^(background|border|box-shadow|mix-blend-mode|padding|overflow|color|font|text|letter|line-height)/.test(k)) delete css[k]; });
        if (css['pointer-events'] === undefined && cardPass(o)) css['pointer-events'] = 'none';
      } else if (o.kind === 'slider') {
        Object.keys(css).forEach((k) => { if (/^(background|border|box-shadow|mix-blend-mode)/.test(k)) delete css[k]; });
        const cdAct = !!(o.slider && o.slider.cd && hasAction(o));
        if (cdAct || (o.children || []).some((k) => k && !k.hidden)) {
          /* slider with nested objects: a wrapper with a card in which the slider is on the bottom layer and the nested objects above it */
          const sl = { id: o.id + '_slider', name: o.name, kind: 'slider', entity: o.entity, slider: o.slider, passClick: o.passClick, ostates: o.ostates, children: [], css: { left: '0px', top: '0px', width: '100%', height: '100%', 'pointer-events': (o.passClick || (o.slider && o.slider.cd)) ? 'none' : 'auto' } };
          const inner = Object.assign({}, o, cdAct && !o.entity && o.slider.cd.entity ? { entity: o.slider.cd.entity } : {}, { kind: 'box', slider: undefined, states: undefined, istates: undefined, ostates: undefined, passClick: undefined, children: [sl].concat(o.children || []) });
          if (css['pointer-events'] === undefined) css['pointer-events'] = cdAct ? 'auto' : 'none';
          cf[o.id] = { card: buildInner(inner, ent, undefined, cfg, inh) };
        } else {
          cf[o.id] = { card: sliderCard(o, ent) };
          if (css['pointer-events'] === undefined && (o.passClick || (o.slider && o.slider.cd))) css['pointer-events'] = 'none';
        }
      } else if (o.kind === 'camera' && hasAction(o)) {
        /* camera with an action: a wrapper with a card (carries the action) in which the camera is on the bottom layer without mouse events */
        const cam = { id: o.id + '_cam', name: o.name, kind: 'camera', entity: o.entity, camera: o.camera, ostates: o.ostates, children: [], css: { left: '0px', top: '0px', width: '100%', height: '100%', 'pointer-events': 'none' } };
        const inner = Object.assign({}, o, { kind: 'box', camera: undefined, states: undefined, istates: undefined, ostates: undefined, passClick: undefined, children: [cam] });
        if (css['pointer-events'] === undefined) css['pointer-events'] = 'auto';
        if (css.overflow === undefined) css.overflow = 'hidden';
        cf[o.id] = { card: buildInner(inner, ent, undefined, cfg, inh) };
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
      } else if (o.kind === 'lyrics') {
        cf[o.id] = { card: lyricsCard(o, ent) };
        if (css['pointer-events'] === undefined) css['pointer-events'] = 'none'; /* scrolling is taken only by the text itself in "Manual scroll" mode */
        ['padding'].forEach((k) => { delete css[k]; });
      } else if (o.kind === 'switch') {
        cf[o.id] = { card: switchCard(o, ent) };
        ['padding'].forEach((k) => { delete css[k]; });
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
          /* an empty group without dimensions is 100 × 100 px (so it can be grabbed and something inserted); with content it adapts to the content */
          if (!(o.children && o.children.length)) { if (oc.width == null || oc.width === '') css['min-width'] = '100px'; if (oc.height == null || oc.height === '') css['min-height'] = '100px'; }
          if ((gp.fill === undefined || gp.dir === 'free') && inGrid) { gp = Object.assign({}, gp, { fill: true }); o = Object.assign({}, o, { group: gp }); } /* in a grid it fills the cell like other objects until "Fill" is turned off */
          if (gp.fill) { if (inGrid) { css['align-self'] = 'stretch'; css['justify-self'] = 'stretch'; } else if (flow) css['flex-grow'] = '1'; } /* "Fill" takes precedence over the area alignment (center / start…) */ /* "Fill" applies even when the grid has its own item alignment */
          else if (inGrid) { if (!oc['align-self'] && !(cfg.grid && cfg.grid.alignItems)) css['align-self'] = 'start'; if (!oc['justify-self'] && !(cfg.grid && cfg.grid.justifyItems)) css['justify-self'] = 'start'; }
        }
        cf[o.id] = { card: buildInner(o, ent, pad, cfg, inh) };
      } else {
        /* an ordinary object (text, icon, image, shape) never swallows a click – it passes to the card below it */
        if (css['pointer-events'] === undefined) css['pointer-events'] = 'none';
        if ((css['align-items'] || css['justify-content']) && !css.display) css.display = 'flex';
        ostEid = ostEntity(o, ent); ostOid = o.hovId || o.id; /* the state layer (a copy of the object) evaluates "mouse over object" by the original object – its own box is hidden */
        const c = contentHtml(o);
        cf[o.id] = c === '' ? '<span></span>' : c;
      }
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
    return { cf, st, sst, scf };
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
  const groupFlex = (o, pad) => { const g = o.group || {}; if (g.dir === 'free') return { display: 'block', padding: pad || '0', 'box-sizing': 'border-box' }; return { display: 'flex', 'flex-direction': g.dir === 'column' ? 'column' : 'row', 'flex-wrap': g.wrap ? 'wrap' : 'nowrap',
    gap: g.gap != null && g.gap !== '' ? bareLen(g.gap) : '8px', 'align-items': g.align || 'center', 'justify-content': g.justify || 'flex-start', padding: pad || '0', 'box-sizing': 'border-box' }; };
  const hostCssGroup = (o) => {
    const c = o.css || {}, g = o.group || {}, fx = !g.fill && !!c.width, fy = !g.fill && !!c.height, b = borderW(o);
    if (g.fill || (fx && fy)) return hostCss(o);
    return ':host{display:block !important;max-width:none !important;flex:none !important;width:' + (fx ? '100%' : 'max-content') + ' !important;height:' + (fy ? '100%' : 'auto') + ' !important' + (b ? `;margin:-${b}px !important` : '') + '}';
  };
  function buildInner(o, ent, pad, cfg, inh) {
    const e = o.entity || ent;
    /* actions: own, otherwise inherited from the parent object / card (while the object has no entity of its own) */
    const act = {};
    ACTION_KEYS.forEach((k) => {
      if (o[k] && o[k].action) act[k] = withTarget(o[k], e);
      else if (!o.entity && inh && inh[k]) act[k] = clone(inh[k]);
    });
    const eff = {};
    ACTION_KEYS.forEach((k) => { if (act[k] && act[k].action !== 'none') eff[k] = act[k]; });
    nestDepth++; const kids = buildFields(o.children, e, cfg, undefined, eff, o.kind === 'group' && (o.group || {}).dir !== 'free'); nestDepth--;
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
    const card = { type: 'custom:button-card', extra_styles: isGrp ? hostCssGroup(o) : hostCss(o) };
    if (e) card.entity = e;
    Object.assign(card, { show_name: false, show_icon: false, show_state: false, show_label: false });
    ACTION_KEYS.forEach((k) => {
      if (act[k] && !(inheritsAct(o) && inh && inh[k])) card[k] = act[k];
      else if (k === 'tap_action') card[k] = { action: 'none' };
    });
    applyRipple(card, o);
    card.styles = {
      card: cssList(Object.assign({ width: '100%', height: '100%', padding: '0', margin: '0', border: 'none', 'border-radius': 'inherit', background: 'none',
        'box-shadow': 'none', position: 'relative', overflow: 'visible', color: 'inherit', font: 'inherit', 'text-align': 'inherit',
        cursor: Object.keys(eff).length ? 'pointer' : 'default' }, rippleVars(o))),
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
  /* card background image: adjusts rootCss (background-*) and returns a separate layer if needed (transparency / blur) */
  function bgBuild(cfg, rootCss) {
    let bgLayer = null;
    if (cfg.bg_image && cfg.bg_image.src) {
      const bi = cfg.bg_image, src = String(bi.src), grad = /gradient\(/i.test(String(rootCss.background || '')) ? String(rootCss.background) : '';
      const FIT = { cover: ['cover', 'no-repeat'], contain: ['contain', 'no-repeat'], stretch: ['100% 100%', 'no-repeat'], auto: ['auto', 'no-repeat'], repeat: ['auto', 'repeat'] };
      let [sz, rp] = FIT[bi.fit] || FIT.cover, pos = bi.pos || 'center';
      const zm = parseFloat(bi.zoom), bx = parseFloat(bi.x), by = parseFloat(bi.y);
      if (zm > 0) sz = zm + '% auto'; /* custom size: % of the card width, height from the aspect ratio */
      if (!isNaN(bx) || !isNaN(by)) pos = (isNaN(bx) ? 50 : bx) + '% ' + (isNaN(by) ? 50 : by) + '%'; /* 50 % = stred, posun v osiach X a Y */
      const op = bi.opacity != null && bi.opacity !== '' ? Math.min(100, Math.max(0, parseFloat(bi.opacity))) : 100, bl = Math.max(0, parseFloat(bi.blur) || 0);
      const isT = /^\s*\[\[\[/.test(src), inner = isT ? src.replace(/^\s*\[\[\[/, '').replace(/\]\]\]\s*$/, '') : '';
      if (op < 100 || bl > 0) {
        /* transparency and blur are possible only on a separate layer below the objects (the gradient stays on the card background) */
        const e = Math.ceil(bl * 2), css = `position:absolute;inset:${e ? '-' + e + 'px' : '0'};background-repeat:${rp};background-size:${sz};background-position:${pos};` + (op < 100 ? `opacity:${op / 100};` : '') + (bl > 0 ? `filter:blur(${bl}px);` : '');
        const html = isT ? `[[[ const __u = (() => { ${inner} })(); return __u ? '<div style="${css}background-image:url(\\'' + __u + '\\')"></div>' : ''; ]]]`
          : `<div style="${css}background-image:url('${src.replace(/'/g, '%27').replace(/"/g, '%22')}')"></div>`;
        bgLayer = { html, css: [{ position: 'absolute' }, { inset: '0' }, { 'z-index': '0' }, { overflow: 'hidden' }, { 'border-radius': rootCss['border-radius'] || 'inherit' }, { 'pointer-events': 'none' }] };
      } else {
        if (isT) rootCss['background-image'] = `[[[ const __u = (() => { ${inner} })(); return __u ? 'url("' + __u + '")' + ${JSON.stringify(grad ? ', ' + grad : '')} : ${JSON.stringify(grad || 'none')}; ]]]`;
        else rootCss['background-image'] = `url("${src.replace(/"/g, '%22')}")` + (grad ? ', ' + grad : '');
        rootCss['background-size'] = grad ? sz + ', auto' : sz;
        rootCss['background-repeat'] = grad ? rp + ', no-repeat' : rp;
        rootCss['background-position'] = grad ? pos + ', center' : pos;
      }
    }
    return bgLayer;
  }
  function buildConfig(cfg) {
    IN_EDITOR = cfg.__preview !== undefined && cfg.__preview !== null;
    if (cfg.__preview !== undefined && cfg.__preview !== null) cfg = flattenState(cfg, cfg.__preview);
    /* objects marked for the card lock (lockrole) are not drawn in the normal card – only the lock shows them; in the designer they are always visible */
    if (!IN_EDITOR && !cfg.__lockLayer && Array.isArray(cfg.objects) && cfg.objects.some((o) => o && o.lockrole)) cfg = Object.assign({}, cfg, { objects: cfg.objects.filter((o) => !(o && o.lockrole)) });
    const defs = stDefs(cfg);
    const grid = gridOn(cfg);
    const rootAct = {};
    ACTION_KEYS.forEach((k) => { if (cfg[k] && cfg[k].action && cfg[k].action !== 'none') rootAct[k] = withTarget(cfg[k], cfg.entity); });
    const { cf, st, sst, scf } = buildFields(cfg.objects, cfg.entity, cfg, grid, rootAct);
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
        if (Object.keys(sc).length) styles.card = cssList(sc);
        const cfs = Object.assign({}, sst[s.id] || {});
        if (sOn !== grid) (cfg.objects || []).forEach((o) => {
          if (o.hidden || o.abs) return;
          const c0 = Object.assign({}, o.css || {}, (o.states && o.states[s.id] && o.states[s.id].css) || {});
          const lay = sOn ? { position: 'static', left: 'auto', top: 'auto', right: 'auto', bottom: 'auto', 'align-self': c0['align-self'] || 'stretch' }
            : { position: 'absolute', left: c0.left, top: c0.top, right: c0.right, bottom: c0.bottom, 'align-self': 'auto', 'justify-self': 'auto' };
          cfs[o.id] = (cfs[o.id] || []).concat(cssList(lay));
        });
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
    root.extra_styles = RIP_RULE + '\n' + (hb ? hb + (cfg.extra_styles ? '\n' : '') : '') + (cfg.extra_styles || '');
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
        const key = [W, H, this._insSh, this._pc.track, this._pc.progress, tb.c].join('|');
        if (this._dk === key) return; this._dk = key;
        const defs = [], u = ++gaSeq;
        this._ptk = this._svgPaint(this._pc.track, 'agt' + u, W, H, defs); this._pp = this._svgPaint(this._pc.progress, 'agp' + u, W, H, defs);
        this._pb = this._svgPaint(tb.c || 'rgba(255,255,255,.8)', 'agb' + u, W, H, defs);
        const f = this._insSh ? gaShadow(this._insSh, false, W, H, 'inner') : null;
        this._insId = f ? f.id : null; if (f) defs.push(f.xml);
        el.aid.innerHTML = defs.join('');
      }
      /* ───── circular slider (shape: arc): an arc with angles, thickness and radius ───── */
      _buildArc() {
        const c = this._c, st = c.styles || {}, sr = this.shadowRoot, hi = !!c.thumb_icon;
        sr.innerHTML = `<style>${CSS_}</style><div class="card"><div class="container"><div class="cg"></div><svg class="arc" xmlns="http://www.w3.org/2000/svg"><defs><mask id="atm" maskUnits="userSpaceOnUse" x="-50%" y="-50%" width="200%" height="200%"><path class="atmask" fill="none" stroke="#fff"/></mask></defs><defs class="aid"></defs><path class="abrd" fill="none"/><path class="atrack" fill="none"/><path class="aprog" fill="none" mask="url(#atm)"/><path class="ains" fill="none" stroke="#000"/></svg><svg class="ticks" xmlns="http://www.w3.org/2000/svg"><path class="tmj" fill="none"/><path class="tmn" fill="none"/></svg><div class="txts"></div><div class="thumb">${hi ? '<ha-icon></ha-icon>' : ''}</div><div class="label alab"><span class="lv"></span><span class="lt"></span></div><div class="bubble"></div></div></div>`;
        const q = (x) => sr.querySelector(x);
        this._el = { card: q('.card'), container: q('.container'), track: q('.atrack'), progress: q('.aprog'), cg: q('.cg'), aid: q('.aid'), abrd: q('.abrd'), ains: q('.ains'), thumb: q('.thumb'), label: q('.label'), lv: q('.lv'), lt: q('.lt'), bubble: q('.bubble'), ticks: q('.ticks'), tmj: q('.tmj'), tmn: q('.tmn'), txts: q('.txts') };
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
        const key = [arc ? 1 : 0, W, H, mn, mx, step, len, mlen, wd, mwd, gap, pos, col, minor, hideS, hideE, !!c.flipped, !!c.inverse, vert, tw, arc ? [g.cx, g.cy, g.r, g.sw, g.a0, g.sweep].join(',') : ''].join('|');
        if (key === this._tk) return; this._tk = key;
        const f = (n) => Math.round(n * 100) / 100;
        const tt = (v) => { const fr = (v - mn) / rg, L = c.inverse ? 1 - fr : fr; return c.flipped ? 1 - L : L; };
        const seg = (t, ln) => {
          if (arc) {
            const A = (g.a0 + t * g.sweep) * Math.PI / 180, s1 = Math.sin(A), c1 = Math.cos(A);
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
        marks.slice(hideS, marks.length - hideE).forEach((m) => { const d = seg(tt(m.v), m.ln); if (m.big) dj += d; else dn += d; });
        [['tmj', dj, wd], ['tmn', dn, mwd]].forEach(([k, d, w]) => { const e = el[k]; e.setAttribute('d', d); e.setAttribute('stroke', col); e.setAttribute('stroke-width', w); e.setAttribute('stroke-linecap', 'round'); });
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
            seekbar: () => ({ min: 0, max: A.media_duration || 100, value: A.media_position || 0, set: (v) => call('media_seek', { seek_position: Math.round(v) }) }),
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
        if (!this._c || !this._c.countdown || !this.isConnected) return;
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
        /* arc radius in % of the largest possible – a smaller arc = a bigger gap to the object edge */
        const r = c.rad > 0 && c.rad < 100 ? Math.max(5, rM * c.rad / 100) : rM;
        const P = (a, rr) => [cx + rr * Math.sin(a * Math.PI / 180), cy - rr * Math.cos(a * Math.PI / 180)];
        const arc = (A, B, rr) => { if (B - A < 0.01) return ''; if (B - A >= 359.99) B = A + 359.99; const p = P(A, rr), q = P(B, rr); return `M${p[0].toFixed(2)} ${p[1].toFixed(2)}A${rr} ${rr} 0 ${B - A > 180 ? 1 : 0} 1 ${q[0].toFixed(2)} ${q[1].toFixed(2)}`; };
        const ang = (v) => a0 + Math.max(0, Math.min(1, (v - mn) / (mx - mn))) * S;
        const v = this._v, has = !isNaN(v), va = has ? ang(v) : a0;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.replaceChildren();
        const cap = c.round ? 'round' : 'butt';
        /* the gauge shadow is cast from the whole arc (the whole range, regardless of the color bands): the outer one lies below the arc,
           the inner (inset) one above all bands; both layers draw their own opaque arc shape that is not visible */
        const sil = () => el('path', { d: arc(a0, a0 + S, r), fill: 'none', stroke: '#000', 'stroke-width': sw, 'stroke-linecap': cap });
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
        if (!TGc) arcG.append(el('path', { d: arc(a0, a0 + S, r), fill: 'none', stroke: c.track || 'rgba(255, 255, 255, 0.12)', 'stroke-width': sw, 'stroke-linecap': cap }));
        else gradPainter(TGc.stops, TGc.cx, TGc.cy).paint(a0, a0 + S, !!c.round, !!c.round);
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
        const ix = c.states.map((x, i) => i).filter((i) => { const w = W[i]; if (w === undefined) return tpl.indexOf(i) >= 0; const t = String(w == null ? '' : w).trim(); if (!t || t === '@hover' || t.slice(0, 3) === '\u005b\u005b\u005b') return tpl.indexOf(i) >= 0; return !!st && sv === t.toLowerCase(); });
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
        const ix = c.states.map((x, i) => i).filter((i) => { const w = W[i]; if (w === undefined) return tpl.indexOf(i) >= 0; const t = String(w == null ? '' : w).trim(); if (!t || t === '@hover' || t.slice(0, 3) === '[[[') return tpl.indexOf(i) >= 0; return t.toLowerCase() === sv; });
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
.msg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:12px var(--paper-font-body1_-_font-family,Roboto,sans-serif);color:rgba(255,255,255,.55);text-align:center;padding:8px}`;
    class BcdCamera extends HTMLElement {
      constructor() { super(); this.attachShadow({ mode: 'open' }); }
      setConfig(c) {
        this._c = c || {}; this._src = null; this._live = null;
        this.shadowRoot.innerHTML = `<style>${CA_CSS}</style><img alt=""><img alt=""><div class="msg"></div>`;
        this._imgs = [...this.shadowRoot.querySelectorAll('img')]; this._cur = 0; this._msg = this.shadowRoot.querySelector('.msg');
        const fit = this._c.fit || 'cover'; this._imgs.forEach((i) => { i.style.objectFit = fit; i.style.objectPosition = this._c.pos || 'center'; i.addEventListener('load', () => this._swap(i)); i.addEventListener('error', () => { if (i === this._next) this._note('The image could not be loaded'); }); });
        this._timer(); if (this._hass) this.hass = this._hass;
      }
      getCardSize() { return 3; }
      connectedCallback() { this._timer(); this._vis(); }
      disconnectedCallback() { clearInterval(this._iv); this._iv = 0; if (this._io) { this._io.disconnect(); this._io = null; } }
      _vis() { if (this._io || !('IntersectionObserver' in window)) return; this._io = new IntersectionObserver((en) => { this._seen = en.some((x) => x.isIntersecting); if (this._seen) this._load(true); }); this._io.observe(this); }
      _timer() {
        clearInterval(this._iv); this._iv = 0; if (!this.isConnected || !this._c) return;
        const c = this._c, cam = /^camera\./.test(c.entity || ''), r = c.refresh !== undefined ? c.refresh : (cam ? 10 : (c.url ? 60 : 0));
        if (r > 0 && !(c.live && cam)) this._iv = setInterval(() => { if (this._seen !== false && !document.hidden) this._load(true); }, Math.max(1, r) * 1000);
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
        this._on = img; this._note('');
      }
      set hass(hs) {
        this._hass = hs; const c = this._c || {}; if (!this._imgs) return;
        const st = c.entity && hs && hs.states ? hs.states[c.entity] : null;
        /* live camera stream through the HA element ha-camera-stream (only in Home Assistant) */
        if (c.live && st && /^camera\./.test(c.entity) && customElements.get('ha-camera-stream')) {
          if (!this._live) { this._live = document.createElement('ha-camera-stream'); this._live.className = 'live'; this._live.muted = true; this._live.controls = false; this._live.allowExoPlayer = false; this.shadowRoot.append(this._live); this._imgs.forEach((i) => { i.style.display = 'none'; }); }
          this._live.hass = hs; this._live.stateObj = st; this._note(st.state === 'unavailable' ? 'Camera is unavailable' : ''); return;
        }
        const key = this._url(st);
        if (key !== this._src) { this._src = key; this._load(false); }
      }
      _url(st) {
        const c = this._c || {};
        if (c.url) return c.url;
        if (!st) return c.entity ? '' : null;
        return (st.attributes && st.attributes.entity_picture) || '';
      }
      _load(bust) {
        const c = this._c || {}, u = this._src;
        if (u === null) return this._note('Pick an entity (camera.*, image.*) or enter a URL');
        if (!u) return this._note(c.entity ? 'The entity has no picture' : '');
        if (c.noIdle && this._hass && c.entity && /^camera\./.test(c.entity) && (this._hass.states[c.entity] || {}).state === 'idle') return;
        let url = u; if (url.startsWith('/') && this._hass && this._hass.hassUrl) url = this._hass.hassUrl(url);
        if (bust || /^camera\./.test(c.entity || '') || c.refresh) url += (url.includes('?') ? '&' : '?') + '_t=' + Date.now();
        if (this._next && this._next !== this._on && this._next.src && !this._next.complete) return; /* the previous image is still loading */
        const nx = this._imgs.find((i) => i !== this._on) || this._imgs[0];
        this._next = nx; nx.src = url;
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
        sr.innerHTML = `<style>${LCSS}</style><div class="box" style="${V.join(';')}"><div class="hd"></div><div class="vp"><div class="in"></div></div></div>`;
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
        this.shadowRoot.innerHTML = `<style>${css}</style><div class="w"></div>`;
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
.it{display:flex;align-items:center;box-sizing:border-box;flex:none;cursor:pointer;white-space:nowrap;padding:var(--ipad);min-height:var(--ih)}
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
      _opts() {
        const c = this._c, st = this._st();
        if (Array.isArray(c.options) && c.options.length) return c.options.map(String);
        const eo = this._eo();
        if (eo.length) return eo;
        return Array.isArray(c.labels) ? c.labels.map(String) : [];
      }
      _eo() { const st = this._st(), a = st && st.attributes, cl = this._c.entity && /^climate\./.test(this._c.entity); return a && Array.isArray(cl ? a.hvac_modes : a.options) ? (cl ? a.hvac_modes : a.options).map(String) : []; }
      _cur() {
        const st = this._st();
        if (this._local !== null) return this._local;
        if (st && !['unknown', 'unavailable', ''].includes(String(st.state))) return String(st.state);
        return null;
      }
      _label(v) {
        const n = this._c.names; if (n && n[v] !== undefined) return String(n[v]);
        const lb = this._c.labels; if (Array.isArray(lb) && !(Array.isArray(this._c.options) && this._c.options.length)) { const i = this._eo().indexOf(String(v)); if (i >= 0 && lb[i] !== undefined && String(lb[i]) !== '') return String(lb[i]); }
        return String(v);
      }
      _update() {
        if (!this._v) return;
        const st = this._st(); if (st && this._local !== null && String(st.state) === this._local) this._local = null;
        const cur = this._cur();
        const co = Array.isArray(this._c.options) && this._c.options.length ? this._c.options.map(String) : (Array.isArray(this._c.labels) && this._c.labels.length && !this._eo().length ? this._c.labels.map(String) : null);
        this._v.textContent = cur !== null && (!co || co.includes(cur)) ? this._label(cur) : (this._c.ph !== undefined ? this._c.ph : 'Select…');
        if (this._pop) { const key = JSON.stringify([this._opts(), cur]); if (key !== this._pkey) this._renderList(); }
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
        if (vert) { st.minWidth = (this._f.offsetWidth || 0) + 'px'; if (L.width) { st.width = px(L.width); st.minWidth = '0'; } }
        else { st.minHeight = (this._f.offsetHeight || 0) + 'px'; st.alignItems = 'stretch'; }
        b.replaceChildren();
        if (!opts.length) { const d = document.createElement('div'); d.className = 'it'; d.style.cursor = 'default'; d.style.opacity = '.6'; d.textContent = 'No options'; b.append(d); }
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
      setConfig(c) { this._c = c || {}; this._build(); this._update(); }
      set hass(hs) { this._hass = hs; this._update(); }
      getCardSize() { return 1; }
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
          if (c.pass || b.pass) d.classList.add('pass'); else this._bind(d, b);
        });
      }
      _bind(d, b) {
        let held = false, ht = null, dt = null;
        const has = (k) => b[k] && b[k].action && b[k].action !== 'none';
        d.addEventListener('pointerdown', () => { held = false; clearTimeout(ht); if (has('hold_action')) ht = setTimeout(() => { held = true; this._act(b, 'hold'); }, 500); });
        ['pointerup', 'pointerleave', 'pointercancel'].forEach((t) => d.addEventListener(t, () => clearTimeout(ht)));
        d.addEventListener('click', (ev) => {
          ev.stopPropagation();
          if (held) { held = false; return; }
          if (!has('double_tap_action')) { this._act(b, 'tap'); return; }
          if (dt) { clearTimeout(dt); dt = null; this._act(b, 'double_tap'); } else dt = setTimeout(() => { dt = null; this._act(b, 'tap'); }, 250);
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
        else if (a.action === 'magic-popup') { if (a.popup && window.MagicCardsPopup) window.MagicCardsPopup.open(popupReq(a)); }
        else if (a.action === 'magic-keypad') fire(this, 'mc-keypad', { key: a.key || '1' });
        else if (a.action === 'magic-lock') fire(this, 'mc-lock', {});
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

  window.__mcDesigner2 = { buildConfig, toYaml, normalize, stubConfig, newObj, parseColor, fmtRgba, parseGradient, fmtGradient, parseYaml, importConfig, fixYamlIndent, autoFixYaml };

  /* ═════════════ element definitions (only when button-card exists) ═════════════ */
  const define = () => {
    window.customCards = window.customCards || [];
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
        try { f = new Function('states', 'entity', 'user', 'hass', 'variables', 'config', 'html', 'keypad', 'slider', b); } catch (e) { f = null; console.warn('[magic-cards] error in template:', e.message); }
        MCD_FN.set(body, f);
      }
      return f;
    };
    const mcdTpl = (v, x) => {
      if (typeof v !== 'string') return v;
      const m = MCD_TPL.exec(v); if (!m) return v;
      const f = mcdFn(m[1]); if (!f) return undefined;
      try { return f.call(x.self, x.hass.states, x.entity, x.hass.user, x.hass, x.vars, x.cfg, (s) => s, (() => { const r = kpRoot(x.self); return r && r._kpPub ? r._kpPub() : KP_EMPTY; })(), (() => { const r = kpRoot(x.self); return slSafe((r && r._slv) || SL_EMPTY); })()); } catch (e) { if (!x.self._warned) { x.self._warned = true; console.warn('[magic-cards] template failed:', e.message); } return undefined; }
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
        this._wire();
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
      setConfig(c) {
        this._c = JSON.parse(JSON.stringify(c || {}));
        this._hvObj = JSON.stringify(this._c).includes('@hover'); this._hovSet = null; this._hovKey = '';
        this._box.textContent = ''; this._f = {}; this._sig = {}; this._rip = null;
        this._tm = JSON.stringify(this._c).includes('const tm = (x)'); this._tmStart();
        this._slu = /(^|[^\w."'-])slider\s*[.\[]/.test(JSON.stringify(this._c).replace(/\\n/g, ' ')); /* the template reads slider.value → it is redrawn while the slider is dragged */
        this._kpu = /(^|[^\w-])keypad(?![\w-])/.test(JSON.stringify(this._c)); /* the template uses the keypad variable → it is redrawn when the entered code changes */
        const old = this._card.querySelector('ha-ripple'); if (old) old.remove();
        const a = (k) => (this._c[k] && this._c[k].action ? this._c[k] : null);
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
      connectedCallback() { this._tmStart(); if (!this._slL) { this._slL = (e) => { if (this._slu && this._hass && this._card && kpRoot(this) === e.detail) this._update(); }; window.addEventListener('mc-slider-live', this._slL); } if (!this._kpL) { this._kpL = (e) => { if (this._kpu && this._hass && this._card && kpRoot(this) === e.detail) this._update(); }; window.addEventListener('mc-keypad-change', this._kpL); } }
      disconnectedCallback() { if (this._tmI) { clearInterval(this._tmI); this._tmI = null; } if (this._slL) { window.removeEventListener('mc-slider-live', this._slL); this._slL = null; } if (this._kpL) { window.removeEventListener('mc-keypad-change', this._kpL); this._kpL = null; } }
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
        const inside = (ev) => ev.composedPath().some((n) => n && n.tagName && /^(MCD-SLIDER|MCD-BUTTONS)$/.test(n.tagName));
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
          case 'magic-popup': if (a.popup && window.MagicCardsPopup) window.MagicCardsPopup.open(popupReq(a)); break;
          case 'magic-keypad': this._fire('mc-keypad', { key: a.key || '1' }); break;
          case 'magic-lock': this._fire('mc-lock', {}); break;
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
          f.d.className = v && typeof v === 'object' && v.card ? '' : 'cf';
          this._sty(f.d, mcdCss(cat('custom_fields', n), x) + 'grid-area:' + n + ';');
          if (v && typeof v === 'object' && v.card) this._child(f, v.card, x, v.do_not_eval);
          else {
            if (f.mode !== 'html') { f.d.textContent = ''; f.mode = 'html'; f.html = null; f.el = null; f.sig = null; }
            let html = mcdTpl(typeof v === 'string' ? v : '', x); html = html == null ? '' : String(html);
            if (f.html !== html) { f.html = html; f.d.innerHTML = html; }
          }
        });
        Object.keys(this._f).forEach((n) => { if (!names.includes(n)) { this._f[n].d.remove(); delete this._f[n]; } });
        this._ripFix();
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
          if (t === 'custom:button-card' || t === 'custom:mcd2-card') { if (f.el && f.el.tagName === 'MCD-CARD') { f.el.setConfig(cfg); return; } const el = document.createElement('mcd2-card'); el.setConfig(cfg); put(el); return; }
          if (t.startsWith('custom:')) {
            const tag = t.slice(7);
            /* a slider is updated in place: re-creating it (e.g. when a text template changes while it is dragged) would drop the pointer capture and the drag */
            if (tag === 'mcd2-slider' && f.el && f.el.localName === tag && typeof f.el.setConfig === 'function') { try { f.el.setConfig(cfg); return; } catch (e) { /* falls through to re-creation */ } }
            const el = document.createElement(tag);
            const go = () => { try { el.setConfig(cfg); } catch (e) { err(e.message || e); return; } put(el); };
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
      static getConfigElement() { return document.createElement('magic-cards-editor'); }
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
        if (!this._thL) { this._thL = () => { if (this._inCardEditor() && this._cfg.theme_base) this._render(); }; window.addEventListener('mc-edit-theme', this._thL); }
        if (window.__mcEditState && !this._views && this._inCardEditor()) this._render();
        else if (this._cfg.theme_base && this._dk !== undefined && this._isDark() !== this._dk) this._render(); /* the theme guess before attaching did not match */
        if (this._views && window.__mcEditView && this._vid !== window.__mcEditView && this._views.ids.includes(window.__mcEditView) && this._inCardEditor()) this._render();
        if (!this._selL) { this._selL = () => { if (!this._dyn) return; const sg = dynSig(this._cfg, this._hass); if (sg !== this._sig) { this._sig = sg; this._render(); } }; window.addEventListener('mcd-sel-change', this._selL); } }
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
      }
      _fitSoon() {
        if (!this._autoFit) return;
        if (!this._fitRO && window.ResizeObserver) { this._fitW = 0; this._fitRO = new ResizeObserver(() => { const w = this.clientWidth; if (Math.abs(w - this._fitW) > 0.5) { this._fitW = w; this._fit(); } }); this._fitRO.observe(this); }
        requestAnimationFrame(() => this._fit()); clearTimeout(this._fitT); this._fitT = setTimeout(() => this._fit(), 400); setTimeout(() => this._fit(), 1500);
      }
      disconnectedCallback() { this._popSync(); if (this._lk) clearTimeout(this._lk.t); if (this._thL) { window.removeEventListener('mc-edit-theme', this._thL); this._thL = null; } if (this._stL) { window.removeEventListener('mc-edit-state', this._stL); this._stL = null; } if (this._evL) { window.removeEventListener('mc-edit-view', this._evL); this._evL = null; } if (this._selL) { window.removeEventListener('mcd-sel-change', this._selL); this._selL = null; } }
      setConfig(c) {
        this._cfg = normalize(clone(c || {})); this._dyn = dynList(this._cfg).length > 0; this._sig = this._dyn ? dynSig(this._cfg, this._hass) : '';
        /* a card marked as a popup registers in the list for magic-cards-popup (by name) */
        /* on renaming (typing the name) the old name of this instance is removed so that "m, me, med…" do not stay in the list */
        { const cc = clone(c || {}); delete cc._in_popup; this._popRaw = cc; this._popName = this._cfg.popup && !this._cfg._in_popup ? String(this._cfg.popup_name || this._cfg.title || '').trim() : ''; this._popSync(); }
        /* sections view: a card with a % height fills the area HA gives it; the minimum height comes from grid_options.rows (56 px rows + gaps), so the card never collapses to a thin line */
        this._hostSize(c); this._layHs = -1;
        this._render(); this._icn = 0; this._iconWait();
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
      _isDark() {
        if (window.__mcEditTheme && (!this.isConnected || this._inCardEditor())) return window.__mcEditTheme === 'dark'; /* a not yet attached element (HA creates it on every change and only then inserts it into the preview) already uses the theme being edited – otherwise it would first be drawn in the HA mode and flicker right after */
        if (this._cfg.always_dark) return true; /* "Always dark": always the dark theme, regardless of the Home Assistant mode */
        const hs = this._hass; return !!(hs && hs.themes && hs.themes.darkMode);
      }
      _themed() {
        let c = this._cfg;
        if (c.theme_base) { this._dk = this._isDark(); c = thEff(c, this._dk ? 'dark' : 'light'); }
        /* responsive layout: by the width of the card on the dashboard (the editor preview shows the edited layout itself and has no "layouts") */
        const L = this._cfg.layouts, li = Array.isArray(L) && L.length ? layPick(this._cfg, this.clientWidth) : -1;
        this._layCur = li;
        if (li >= 0) c = layApply(c, L[li]);
        if (li !== this._layHs) { this._layHs = li; this._hostSize(c); this._fitSoon(); }
        return c;
      }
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
        return { value: K.value, length: K.value.length, dots: (c.dot || '●').repeat(K.value.length), fb: K.fb || '', locked: !!(this._lk && this._lk.locked), state: sx };
      }
      _kpChange() { window.dispatchEvent(new CustomEvent('mc-keypad-change', { detail: this })); }
      _kpIdle() {
        const K = this._kp, t = parseFloat((this._cfg.keypad || {}).clearAfter); clearTimeout(K.tIdle);
        if (t > 0 && K.value) K.tIdle = setTimeout(() => { K.value = ''; this._kpChange(); }, t * 1000);
      }
      _kpKey(d) {
        const K = this._kp = this._kp || { value: '', fb: '' }, c = this._cfg.keypad || {}, L = this._lkCfg(), locked = !!(L && this._lk && this._lk.locked), key = String(d && d.key != null ? d.key : '');
        if (K.busy) return;
        const auto = Math.max(0, parseInt(locked ? L.length : c.length, 10) || 0), max = auto > 0 ? auto : Math.max(1, parseInt(c.maxLen, 10) || 8);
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
        st.borderRadius = 'var(--ha-card-border-radius,12px)';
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
        if (this._cfg.theme_base && this._isDark() !== this._dk) { this._render(); return; } /* switching the light / dark mode */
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
        const base = this._dyn ? resolveDyn(tc, this._hass) : tc;
        this._lkBase = base;
        if (hasViews(base) && !base.__view) return this._renderViews(base);
        this._views = null;
        const el = document.createElement(window.MCD_RENDERER === 'button-card' && customElements.get('button-card') ? 'button-card' : 'mcd2-card');
        const pvSt = this._editState(base);
        try { el.setConfig(buildConfig(pvSt ? Object.assign({}, base, { __preview: pvSt }) : base)); } catch (e) { return this._err(e); }
        if (this._hass) el.hass = this._hass;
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

    /* ───────────── EDITOR ───────────── */
    const H = (g, s, d, e, v) => ({ g, s, d, e, v });
    const GROUPS = ['Layout', 'Appearance', 'Text', 'Effects', 'Behavior and animations'];
    const CSS_HELP = {
      /* Layout */
      left: H('Layout', 'distance from left', 'Horizontal distance from the left edge of the parent (card or parent object).', '20px'),
      top: H('Layout', 'distance from top', 'Vertical distance from the top edge of the parent.', '20px'),
      right: H('Layout', 'distance from right', 'Distance from the right edge of the parent. Use instead of “left”. The canvas in the editor shows only left/top.', '10px'),
      bottom: H('Layout', 'distance from bottom', 'Distance from the bottom edge of the parent. Use instead of “top”. The canvas in the editor shows only left/top.', '10px'),
      width: H('Layout', 'width', 'Object width. Can be in px, % or calc().', '120px'),
      height: H('Layout', 'height', 'Object height. Can be in px, % or calc().', '60px'),
      'min-width': H('Layout', 'minimum width', 'The object will not shrink below this width.', '40px'),
      'min-height': H('Layout', 'minimum height', 'The object will not shrink below this height.', '40px'),
      'max-width': H('Layout', 'maximum width', 'The object will not be wider than this value.', '300px'),
      'max-height': H('Layout', 'maximum height', 'The object will not be taller than this value.', '200px'),
      display: H('Layout', 'display type', 'Determines how the element is displayed. “flex” lets you align the content, “none” hides the element.', 'flex', ['flex', 'block', 'none', 'grid', 'inline-block']),
      position: H('Layout', 'placement', 'Positioning method. Objects are “absolute” by default (relative to the parent).', 'absolute', ['absolute', 'relative', 'static']),
      'z-index': H('Layout', 'layer order', 'Higher number = the element is more on top. Changing the order in the object list is usually enough.', '5'),
      overflow: H('Layout', 'content overflow', '“hidden” clips content that exceeds the object (e.g. at rounded corners).', 'hidden', ['visible', 'hidden', 'auto', 'scroll']),
      padding: H('Layout', 'inner padding', 'Padding of the content from the object edges (top, right, bottom, left). When the content is aligned to an edge, it moves it inwards.', '8px 12px'),
      margin: H('Layout', 'outer margin', 'Margin around the object. Usually unnecessary with absolute positioning.', '0'),
      'box-sizing': H('Layout', 'size calculation', '“border-box” includes the border and padding in the object width/height.', 'border-box', ['border-box', 'content-box']),
      'flex-direction': H('Layout', 'flex direction', 'Direction in which the content is laid out with display: flex.', 'column', ['row', 'column', 'row-reverse', 'column-reverse']),
      gap: H('Layout', 'gap between items', 'Gap between items in flex/grid.', '8px'),
      'align-items': H('Layout', 'vertical alignment', 'Vertical alignment of the content inside the object (display: flex is turned on automatically).', 'center', ['flex-start', 'center', 'flex-end', 'stretch']),
      'justify-content': H('Layout', 'horizontal alignment', 'Horizontal alignment of the content inside the object (display: flex is turned on automatically).', 'center', ['flex-start', 'center', 'flex-end', 'space-between', 'space-around']),
      transform: H('Layout', 'rotate / move / scale', 'Rotates, moves or scales the object. Separate multiple functions with a space.', 'rotate(15deg) scale(1.1)'),
      'transform-origin': H('Layout', 'transform origin', 'The point around which the object rotates or scales (center by default).', 'top left'),
      /* Appearance */
      background: H('Appearance', 'background', 'Color, gradient or background image.', 'linear-gradient(135deg, #ffc107, #ff7043)'),
      'background-image': H('Appearance', 'background image', 'Image or gradient as the background.', 'url(/local/background.jpg)'),
      'background-size': H('Appearance', 'background size', '“cover” fills the whole area, “contain” shows the whole image.', 'cover', ['cover', 'contain', 'auto', '100% 100%']),
      'background-position': H('Appearance', 'background position', 'Alignment of the background image in the object.', 'center', ['center', 'top', 'bottom', 'left', 'right']),
      'background-blend-mode': H('Appearance', 'background blending', 'How the background layers (color and image) are blended.', 'multiply', ['multiply', 'screen', 'overlay', 'darken', 'lighten']),
      border: H('Appearance', 'border (shorthand)', 'Shorthand border: width style color.', '2px solid #ffffff'),
      'mix-blend-mode': H('Appearance', 'blending with the backdrop', 'How the object colors mix with what is below it (multiply darkens, screen lightens, overlay boosts contrast…).', 'multiply', ['normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge', 'color-burn', 'hard-light', 'soft-light', 'difference', 'exclusion', 'hue', 'saturation', 'color', 'luminosity', 'plus-lighter']),
      'background-blend-mode': H('Appearance', 'background layer blending', 'How the background layers (color, gradient, image) blend with each other – useful with multiple backgrounds.', 'overlay', ['normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge', 'color-burn', 'hard-light', 'soft-light', 'difference', 'exclusion', 'hue', 'saturation', 'color', 'luminosity', 'plus-lighter']),
      'border-width': H('Appearance', 'border width', 'Border thickness. The border appears only after a border style is set.', '2px'),
      'border-style': H('Appearance', 'border style', 'Border line type. Without it the border is not shown.', 'solid', ['solid', 'dashed', 'dotted', 'double', 'none']),
      'border-color': H('Appearance', 'border color', 'Border color (hex, rgba, var(--…)).', '#ffffff'),
      'border-radius': H('Appearance', 'corner radius', 'Corner radius. 50 % makes a circle or ellipse; up to 4 values are possible.', '12px'),
      'border-top': H('Appearance', 'top border', 'Border on the top side only: width style color.', '1px solid #fff'),
      'border-bottom': H('Appearance', 'bottom border', 'Border on the bottom side only: width style color.', '1px solid #fff'),
      'border-left': H('Appearance', 'left border', 'Border on the left side only: width style color.', '4px solid #ffc107'),
      'border-right': H('Appearance', 'right border', 'Border on the right side only: width style color.', '4px solid #ffc107'),
      outline: H('Appearance', 'outline', 'Outline outside the border. Does not change the object size.', '2px dashed #42a5f5'),
      'box-shadow': H('Appearance', 'shadow', 'Object shadow: x y blur spread color. “inset” at the start makes an inner shadow. Separate multiple shadows with a comma.', '0px 4px 12px 0px rgba(0,0,0,0.35)'),
      opacity: H('Appearance', 'opacity', 'Opacity of the whole object including its content: 0 (transparent) to 1 (fully visible). The transparency of a color itself is set directly in the color.', '0.8'),
      /* Text */
      color: H('Text', 'text color', 'Text and icon color.', '#ffffff'),
      font: H('Text', 'font (shorthand)', 'Shorthand: style weight size/line family.', 'italic 600 16px/1.2 Arial'),
      'font-size': H('Text', 'font size', 'Font size. For an icon, the size is set in the Content tab.', '18px'),
      'font-weight': H('Text', 'font weight', 'Weight from 100 to 900 (400 normal, 700 bold).', '600', ['300', '400', '500', '600', '700', '900']),
      'font-family': H('Text', 'font family', 'Font name; separate multiple options with a comma.', 'Roboto, sans-serif'),
      'font-style': H('Text', 'font style', '“italic” shows the text in italics.', 'italic', ['normal', 'italic']),
      'text-align': H('Text', 'text alignment', 'Alignment of text lines inside the object.', 'center', ['left', 'center', 'right', 'justify']),
      'text-transform': H('Text', 'text case', 'Changes the text to uppercase, lowercase or small caps.', 'uppercase', ['none', 'uppercase', 'lowercase', 'capitalize']),
      'text-decoration': H('Text', 'text decoration', 'Underline, strikethrough and similar.', 'underline', ['none', 'underline', 'line-through', 'overline']),
      'text-shadow': H('Text', 'text shadow', 'Text shadow: x y blur color.', '0 1px 3px rgba(0,0,0,0.5)'),
      'letter-spacing': H('Text', 'letter spacing', 'Gap between letters. Can be negative.', '1px'),
      'line-height': H('Text', 'line height', 'Line height: a number (multiple of the font) or px.', '1.3'),
      'white-space': H('Text', 'wrapping', '“nowrap” prevents the text from wrapping onto multiple lines.', 'nowrap', ['normal', 'nowrap', 'pre-line', 'pre-wrap']),
      'word-break': H('Text', 'word breaking', '“break-all” breaks long words anywhere so they fit.', 'break-word', ['normal', 'break-all', 'break-word']),
      /* Efekty */
      filter: H('Effects', 'graphic filter', 'Image effects: blur, brightness, contrast, grayscale, drop-shadow… Separate multiple filters with a space.', 'blur(2px) brightness(1.2)'),
      'backdrop-filter': H('Effects', 'background filter (glass)', 'Blurs or adjusts what is behind the object. For a glass effect combine with a semi-transparent background.', 'blur(10px)'),
      'mix-blend-mode': H('Effects', 'layer blending', 'How the object blends with the layers below it.', 'overlay', ['multiply', 'screen', 'overlay', 'darken', 'lighten', 'difference']),
      'clip-path': H('Effects', 'shape clipping', 'Clips the object to a shape, e.g. a triangle or circle.', 'polygon(50% 0, 100% 100%, 0 100%)'),
      visibility: H('Effects', 'visibility', '“hidden” hides the object but keeps its space.', 'hidden', ['visible', 'hidden']),
      'object-fit': H('Effects', 'image fit', 'How the image fits the object size.', 'cover', ['cover', 'contain', 'fill', 'none']),
      /* Behavior and animations */
      cursor: H('Behavior and animations', 'mouse cursor', 'Cursor shape over the object.', 'pointer', ['pointer', 'default', 'move', 'not-allowed', 'grab']),
      'pointer-events': H('Behavior and animations', 'reaction to tap', '“none” cancels taps on the object (they pass through to the object below).', 'none', ['auto', 'none']),
      'user-select': H('Behavior and animations', 'text selection', '“none” prevents text selection.', 'none', ['auto', 'none', 'text']),
      transition: H('Behavior and animations', 'smooth transition', 'Smooth change of properties: property duration easing.', 'all 0.3s ease'),
      animation: H('Behavior and animations', 'animation', 'Starts an animation defined via @keyframes in “extra_styles” (Card tab): name duration repeat.', 'pulse 2s infinite'),
      'animation-delay': H('Behavior and animations', 'animation delay', 'Delay of the animation start.', '0.5s'),
    };
    const helpHint = (prop) => {
      const x = CSS_HELP[prop]; if (!x) return null;
      return h('div', { class: 'hint' }, x.d + ' E.g.: ' + x.e);
    };
    const STRUCT = new Set(['transition', 'left', 'top', 'width', 'height', 'z-index', 'overflow', 'padding', 'background', 'border', 'border-width', 'border-style', 'border-color', 'mix-blend-mode', 'background-blend-mode',
      'border-radius', 'box-shadow', 'color', 'font-size', 'font-weight', 'font-family', 'text-align', 'align-items', 'justify-content', 'letter-spacing', 'line-height']);
    const ROOT_STRUCT = new Set(['transition', 'background', 'border-radius', 'border', 'box-shadow', 'mix-blend-mode', 'background-blend-mode']);
    /* data that the "Open popup" action sends to the popup (overrides its settings): view, position, offset, closing time */
  const popupReq = (a) => {
    const r = { id: String(a.popup) };
    if (a.page) r.page = String(a.page);
    if (a.position) r.position = String(a.position);
    ['offset_x', 'offset_y', 'auto_close'].forEach((k) => { const x = parseFloat(String(a[k] == null ? '' : a[k]).replace(',', '.')); if (!isNaN(x)) r[k] = x; });
    return r;
  };
  const ACTIONS = ['', 'toggle', 'more-info', 'navigate', 'url', 'perform-action', 'magic-page', 'magic-popup', 'magic-keypad', 'magic-lock', 'none'];
    const ACTION_LBL = { '': '(none)', toggle: 'Toggle', 'more-info': 'More info', navigate: 'Navigate', url: 'Open URL', 'perform-action': 'Call service', 'magic-page': 'Switch card view', 'magic-popup': 'Open popup', 'magic-keypad': 'Keypad key', 'magic-lock': 'Lock card', none: 'None' };
    const hex6 = (v) => {
      v = v || '';
      if (/^#[0-9a-f]{6}$/i.test(v)) return v;
      if (/^#[0-9a-f]{3}$/i.test(v)) return '#' + v.slice(1).split('').map((c) => c + c).join('');
      return '#000000';
    };

    /* the datalist shows all options even when the field is filled (on focus the field is temporarily emptied) */
    /* clickable ▲▼ arrows (and keyboard arrows) for numeric text fields; the unit is kept, composite values are not changed */
    const NUM_RE = /^\s*(-?\d*\.?\d+)\s*(px|%|deg|°|em|rem|vh|vw|s|ms)?\s*$/i;
    /* ↑ / ↓ arrows in any numeric field of the editor: by 1, with Shift by 10, with Alt / Ctrl by 0.1 (fields with spin() handle it themselves) */
    const numKey = (e) => {
      if (e.defaultPrevented || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
      const t = e.composedPath()[0];
      if (!t || t.localName !== 'input' || !/^(text|number|search)?$/.test(t.type || '') || t.readOnly || t.disabled || t.getAttribute('list')) return;
      const raw = String(t.value || '').trim();
      let m = NUM_RE.exec(raw);
      if (raw && !m) return; /* text or a composite value – the arrows keep the normal behavior */
      if (!raw) { m = NUM_RE.exec(t.placeholder || ''); if (!m) { if (t.type !== 'number') return; m = ['', '0', '']; } }
      const bs = t.type === 'number' && t.step && t.step !== 'any' ? (parseFloat(t.step) || 1) : 1;
      const inc = e.shiftKey ? 10 * bs : (e.altKey || e.ctrlKey) ? 0.1 * bs : bs;
      let v = Math.round((parseFloat(m[1]) + (e.key === 'ArrowUp' ? 1 : -1) * inc) * 1000) / 1000;
      if (t.type === 'number') { if (t.min !== '' && v < +t.min) v = +t.min; if (t.max !== '' && v > +t.max) v = +t.max; }
      e.preventDefault(); e.stopPropagation();
      t.value = t.type === 'number' ? String(v) : v + (m[2] || '');
      t.dispatchEvent(new Event('input', { bubbles: true }));
      t.dispatchEvent(new Event('change', { bubbles: true }));
    };
    window.__mcNumKey = numKey;
    const spin = (input, defUnit, base) => {
      const step = (dir, ev) => {
        const raw = input.value.trim();
        let m = NUM_RE.exec(raw);
        if (raw && !m) return; /* composite value – we do not change it */
        if (!raw) m = NUM_RE.exec(input.placeholder || '') || ['', '0', ''];
        let unit = (m[2] || '');
        if (!raw && !m[2]) unit = defUnit || '';
        const bs = base || 1; const inc = (ev && ev.shiftKey) ? 10 * bs : (ev && (ev.altKey || ev.ctrlKey)) ? 0.1 * bs : bs;
        const v = Math.round((parseFloat(m[1]) + dir * inc) * 100) / 100;
        input.value = v + unit;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      };
      input.addEventListener('keydown', (e) => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); step(e.key === 'ArrowUp' ? 1 : -1, e); } });
      const mk = (txt, dir, title) => { const b = h('button', { type: 'button', class: 'spb1', title, tabindex: '-1' }, txt); b.addEventListener('mousedown', (e) => e.preventDefault());
        /* holding an arrow = the value smoothly increases / decreases (after a short delay, then it accelerates) */
        let t1 = null, t2 = null, t3 = null;
        const stop = () => { clearTimeout(t1); clearInterval(t2); clearTimeout(t3); t1 = t2 = t3 = null; };
        b.addEventListener('pointerdown', (e) => {
          if (e.button !== undefined && e.button > 0) return;
          e.preventDefault(); e.stopPropagation(); stop();
          try { b.setPointerCapture(e.pointerId); } catch (x) { /* */ }
          step(dir, e);
          t1 = setTimeout(() => {
            t2 = setInterval(() => step(dir, e), 90);
            t3 = setTimeout(() => { clearInterval(t2); t2 = setInterval(() => step(dir, e), 35); }, 1200);
          }, 400);
        });
        ['pointerup', 'pointercancel', 'lostpointercapture', 'pointerleave'].forEach((n) => b.addEventListener(n, stop));
        b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); });
        return b; };
      return h('div', { class: 'sp' }, input, h('div', { class: 'spb' }, mk('▲', 1, 'Increase (Shift = 10, Alt = 0.1)'), mk('▼', -1, 'Decrease (Shift = 10, Alt = 0.1)')));
    };
    const allOpts = (i) => {
      const lid = i.getAttribute('list'); i.removeAttribute('list'); i.setAttribute('autocomplete', 'off');
      i.style.cssText += ';padding-right:26px;background:no-repeat right 8px center / 10px url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 10 6\'%3E%3Cpath d=\'M0 0l5 6 5-6z\' fill=\'%23777\'/%3E%3C/svg%3E")';
      let pop = null, shown = [], idx = -1, typed = false;
      const all = () => { const root = i.getRootNode(); const dl = root && root.getElementById ? root.getElementById(lid) : null; return dl ? [...dl.querySelectorAll('option')].map((o) => ({ v: o.value, l: o.label || '' })) : []; };
      const close = () => { if (pop) { pop.remove(); pop = null; } idx = -1; };
      const pick = (v) => { i.value = v; typed = false; close(); i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); };
      const hi = (n) => {
        if (!pop) return;
        [...pop.children].forEach((c, k) => { const on = k === n; c.style.background = on ? '#1967d2' : ''; c.style.color = on ? '#fff' : ''; if (on) c.scrollIntoView({ block: 'nearest' }); });
        idx = n;
      };
      const open = () => {
        close();
        const terms = typed ? i.value.toLowerCase().split(/\s+/).filter(Boolean) : [];
        shown = all().filter((o) => { const hay = (o.v + ' ' + o.l).toLowerCase(); return terms.every((t) => hay.includes(t)); }).slice(0, 500);
        const host = i.parentNode; if (!shown.length || !host) return;
        if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
        pop = document.createElement('div');
        pop.style.cssText = `position:absolute;left:${i.offsetLeft}px;top:${i.offsetTop + i.offsetHeight + 2}px;min-width:${i.offsetWidth}px;max-width:90vw;max-height:260px;overflow:auto;box-sizing:border-box;background:var(--card-background-color,#fff);color:var(--primary-text-color,#000);border:1px solid #767676;border-radius:4px;box-shadow:0 2px 10px rgba(0,0,0,.25);z-index:10000;font:14px/1.4 sans-serif;text-align:left`;
        shown.forEach((o, k) => {
          const d = document.createElement('div'); d.textContent = o.v + (o.l && o.l !== o.v ? '  –  ' + o.l : '');
          d.style.cssText = 'padding:6px 12px;cursor:default;white-space:nowrap';
          d.addEventListener('mousedown', (e) => { e.preventDefault(); pick(o.v); });
          d.addEventListener('mouseenter', () => hi(k));
          pop.append(d);
        });
        host.append(pop);
        const cur = shown.findIndex((o) => o.v === i.value); if (cur >= 0) hi(cur);
      };
      i.addEventListener('focus', () => { typed = false; open(); });
      i.addEventListener('mousedown', () => { if (!pop) { typed = false; open(); } });
      i.addEventListener('input', (e) => { if (e.inputType) { typed = true; open(); } });
      i.addEventListener('blur', close);
      i.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!pop) { typed = false; open(); return; } hi(Math.max(0, Math.min(shown.length - 1, idx + (e.key === 'ArrowDown' ? 1 : -1)))); }
        else if (e.key === 'Enter' && pop && idx >= 0) { e.preventDefault(); pick(shown[idx].v); }
        else if (e.key === 'Escape' && pop) { e.stopPropagation(); close(); }
      });
      i._clear = () => { i.value = ''; i.dispatchEvent(new Event('input')); i.dispatchEvent(new Event('change')); };
      return i;
    };
    /* sample data for common services (if HA does not provide them in its own "example" field) */
    const SAMPLES = {
      'light.turn_on': { brightness_pct: 50, rgb_color: [255, 150, 0], transition: 2 },
      'light.turn_off': { transition: 2 },
      'light.toggle': { transition: 1 },
      'switch.turn_on': {}, 'switch.turn_off': {}, 'switch.toggle': {},
      'homeassistant.turn_on': {}, 'homeassistant.turn_off': {}, 'homeassistant.toggle': {}, 'homeassistant.update_entity': {},
      'climate.set_temperature': { temperature: 21 },
      'climate.set_hvac_mode': { hvac_mode: 'heat' },
      'climate.set_preset_mode': { preset_mode: 'eco' },
      'cover.open_cover': {}, 'cover.close_cover': {}, 'cover.stop_cover': {},
      'cover.set_cover_position': { position: 50 },
      'fan.set_percentage': { percentage: 50 },
      'fan.turn_on': { percentage: 50 },
      'media_player.volume_set': { volume_level: 0.4 },
      'media_player.media_play_pause': {},
      'media_player.select_source': { source: 'TV' },
      'number.set_value': { value: 10 },
      'input_number.set_value': { value: 5 },
      'input_text.set_value': { value: 'text' },
      'input_select.select_option': { option: 'Option 1' },
      'select.select_option': { option: 'Option 1' },
      'input_boolean.toggle': {},
      'scene.turn_on': { transition: 1 },
      'script.turn_on': {},
      'automation.trigger': { skip_condition: true },
      'lock.lock': {}, 'lock.unlock': {},
      'vacuum.start': {}, 'vacuum.return_to_base': {},
      'button.press': {},
      'humidifier.set_humidity': { humidity: 50 },
      'water_heater.set_temperature': { temperature: 50 },
      'alarm_control_panel.alarm_arm_away': { code: '1234' },
    };
    const sampleFor = (hass, id) => {
      if (SAMPLES[id]) return clone(SAMPLES[id]);
      const [d, s] = id.split('.');
      const f = hass && hass.services && hass.services[d] && hass.services[d][s] && hass.services[d][s].fields;
      const out = {};
      if (f) Object.keys(f).filter((k) => f[k] && f[k].example !== undefined).slice(0, 4).forEach((k) => { out[k] = f[k].example; });
      return out;
    };
    /* all services grouped by domain; the entity domain is first, then homeassistant, then the others alphabetically */
    const servicesFor = (hass, dom) => {
      const groups = {};
      const add = (d, s, name) => { (groups[d] = groups[d] || {})[d + '.' + s] = name || ''; };
      const live = hass && hass.services;
      if (live) Object.keys(live).forEach((d) => Object.keys(live[d] || {}).forEach((s) => add(d, s, live[d][s] && live[d][s].name)));
      else Object.keys(SAMPLES).forEach((k) => add(k.split('.')[0], k.split('.')[1]));
      ['turn_on', 'turn_off', 'toggle', 'update_entity'].forEach((s) => { if (!(groups.homeassistant && groups.homeassistant['homeassistant.' + s])) add('homeassistant', s); });
      const rank = (d) => (d === dom ? 0 : d === 'homeassistant' ? 1 : 2);
      /* entity set → only its domain + homeassistant; without an entity → all services */
      return Object.keys(groups).filter((d) => !dom || d === dom || d === 'homeassistant').sort((x, y) => rank(x) - rank(y) || x.localeCompare(y))
        .map((d) => [d, Object.keys(groups[d]).sort().map((id) => [id, groups[d][id] ? `${id} — ${groups[d][id]}` : id])]);
    };
    const ED_CSS = `
      :host{display:block;color:var(--primary-text-color)}
      *{box-sizing:border-box}
      .modes,.tabs,.bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px}
      /* Card, Design, Library, Help buttons: left column, stays in place when scrolling */
      .shell{display:flex;gap:12px;align-items:flex-start}
      .nav{flex:0 0 auto;position:sticky;top:8px;align-self:flex-start;display:flex;flex-direction:column;gap:6px;z-index:5}
      .nav .mode{justify-content:flex-start;width:100%;white-space:nowrap;max-width:170px;overflow:hidden;text-overflow:ellipsis}
      .nav .navgap{height:76px;flex:0 0 auto}
      .nav .mode.ind,.nav .hint.ind{margin-left:14px;width:calc(100% - 14px)}
      .nav .hint.ind{display:block}
      .nav .modes{flex-direction:column;align-items:stretch;gap:6px;margin:0}
      .shellmain{flex:1 1 0;min-width:0}
      @media (max-width:560px){.nav .mode.ind,.nav .hint.ind{margin-left:0;width:auto}.nav .navgap{display:none}.nav .modes{flex-direction:row;align-items:center}.shell{flex-direction:column;gap:0}.nav{position:sticky;top:0;flex-direction:row;flex-wrap:wrap;width:100%;background:var(--card-background-color,#fff);padding:4px 0;margin-bottom:6px}.nav .mode{width:auto}}
      .mode,.tab,.tb{border:1px solid var(--divider-color);background:var(--card-background-color);color:var(--primary-text-color);border-radius:8px;
        padding:6px 10px;font:inherit;font-size:13px;cursor:pointer;display:inline-flex;align-items:center;gap:4px;--mdc-icon-size:18px}
      .mode.on,.tab.on{background:var(--primary-color);color:var(--text-primary-color,#fff);border-color:var(--primary-color)}
      .tb.danger{color:var(--error-color)}
      .tb.dim{opacity:.4}
      .canvaswrap{position:relative;overflow:auto;resize:vertical;min-height:70px;border:1px solid var(--divider-color);border-radius:8px;padding:12px;margin-bottom:10px;
        background:conic-gradient(rgba(127,127,127,.12) 25%,transparent 0 50%,rgba(127,127,127,.12) 0 75%,transparent 0) 0 0/16px 16px;outline:none}
      .zoomwrap{position:relative;margin:0 auto}
      .stage{position:absolute;left:0;top:0;transform-origin:0 0}
      .item.vbar{background:rgba(3,169,244,.07);background:color-mix(in srgb,var(--primary-color,#03a9f4) 8%,transparent);border:1px solid rgba(3,169,244,.35);border-color:color-mix(in srgb,var(--primary-color,#03a9f4) 40%,transparent);border-radius:12px}
      .vbar .vbh{display:flex;align-items:center;gap:6px;font-weight:600;font-size:13px;color:var(--primary-color,#03a9f4);margin-bottom:8px}
      .vbar .vbh ha-icon{--mdc-icon-size:18px}
      .vbar .vbh span{font-weight:400;font-size:12px;opacity:.75;margin-left:auto;color:var(--secondary-text-color,#727272)}
      .devcol{position:absolute;left:0;top:0;box-sizing:border-box;border:1px dashed var(--primary-color,#03a9f4);border-radius:6px;pointer-events:none;z-index:3}
      .devcol>span{position:absolute;left:0;top:100%;margin-top:2px;font-size:11px;line-height:14px;white-space:nowrap;color:var(--primary-color,#03a9f4)}
      .devcol.over{border-color:var(--error-color,#db4437)}
      .devcol>i{position:absolute;left:100%;top:0;bottom:0;background:repeating-linear-gradient(135deg,rgba(219,68,55,.15) 0 8px,rgba(219,68,55,.4) 8px 16px)}
      .devcol.over>span{color:var(--error-color,#db4437)}
      .prev{position:absolute;left:0;top:0;pointer-events:none;z-index:0;isolation:isolate}
      .ov{position:absolute;left:0;top:0;right:0;bottom:0;z-index:1}
      .bx{position:absolute;outline:1px dashed rgba(66,165,245,.8);cursor:move;touch-action:none}
      .bx:hover{background:rgba(66,165,245,.12)}
      .bx .ctr{position:absolute;width:0;height:0;pointer-events:none;z-index:3}.bx .ctr::before,.bx .ctr::after{content:'';position:absolute;background:#ff4081;box-shadow:0 0 0 1px rgba(255,255,255,.85)}.bx .ctr::before{left:-7px;top:-.5px;width:14px;height:1px}.bx .ctr::after{top:-7px;left:-.5px;height:14px;width:1px}
      .bx.sel{outline:2px solid #42a5f5;background:rgba(66,165,245,.10)}.bx.msel{outline:2px solid #ffa726;background:rgba(255,167,38,.14)}.mq{position:absolute;border:1px dashed #ffa726;background:rgba(255,167,38,.15);pointer-events:none;z-index:9}
      .hd{position:absolute;width:var(--hs,10px);height:var(--hs,10px);background:#fff;border:2px solid #42a5f5;border-radius:2px;touch-action:none}
      .hd.nw{left:calc(var(--hs,10px)/-2);top:calc(var(--hs,10px)/-2);cursor:nwse-resize}.hd.n{left:calc(50% - var(--hs,10px)/2);top:calc(var(--hs,10px)/-2);cursor:ns-resize}
      .hd.ne{right:calc(var(--hs,10px)/-2);top:calc(var(--hs,10px)/-2);cursor:nesw-resize}.hd.e{right:calc(var(--hs,10px)/-2);top:calc(50% - var(--hs,10px)/2);cursor:ew-resize}
      .hd.se{right:calc(var(--hs,10px)/-2);bottom:calc(var(--hs,10px)/-2);cursor:nwse-resize}.hd.s{left:calc(50% - var(--hs,10px)/2);bottom:calc(var(--hs,10px)/-2);cursor:ns-resize}
      .hd.card{background:#ffa726;border-color:#fff;z-index:5}.hd.card.e{right:calc(var(--hs,10px)/-2 - 3px)}.hd.card.s{bottom:calc(var(--hs,10px)/-2 - 3px)}.hd.card.se{right:calc(var(--hs,10px)/-2 - 3px);bottom:calc(var(--hs,10px)/-2 - 3px)}
      .hd.sw{left:calc(var(--hs,10px)/-2);bottom:calc(var(--hs,10px)/-2);cursor:nesw-resize}.hd.w{left:calc(var(--hs,10px)/-2);top:calc(50% - var(--hs,10px)/2);cursor:ew-resize}
      .tree{border:1px solid var(--divider-color);border-radius:8px;margin-bottom:10px;max-height:200px;overflow:auto}
      .tr{display:flex;align-items:center;gap:6px;padding:5px 8px;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:pan-y;font-size:13px;--mdc-icon-size:16px;border-bottom:1px solid var(--divider-color)}
      .tr:last-child{border-bottom:0}.tr.sel,.tr.msel{background:color-mix(in srgb,var(--primary-color) 20%,transparent)}.tr.msel{box-shadow:inset 3px 0 #ffa726}.tr .nm{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .tr .eye.edh{color:var(--error-color,#db4437)}.tr .chs{width:16px;flex:none;margin-right:-2px}.tr .chv{cursor:pointer;opacity:.7;margin-right:-2px}.tr .cnt{opacity:.55;font-size:12px}.tr.dragging{opacity:.4}.tr.dropa{box-shadow:inset 0 3px 0 var(--primary-color)}.tr.dropb{box-shadow:inset 0 -3px 0 var(--primary-color)}.tr.dropi{outline:2px dashed var(--primary-color);outline-offset:-2px}
      .tr .ib{margin-left:4px;opacity:.3;--mdc-icon-size:18px;cursor:pointer}.tr:hover .ib{opacity:.7}.tr .ib.off{opacity:.12!important;cursor:default}.tr .ib.dng:hover:not(.off){color:var(--error-color,#db4437);opacity:1}.tr .eye{opacity:.7}.tr.hid{opacity:.5}.tr .cp{margin-left:auto;opacity:.3;--mdc-icon-size:18px;cursor:pointer}.tr:hover .cp{opacity:.7}.tr .lck{margin-left:4px;opacity:.3;--mdc-icon-size:18px}.tr .lck.on{opacity:.9;color:var(--warning-color,#f9a825)}.tr:hover .lck{opacity:.7}.bx.lk{pointer-events:none;cursor:default;outline-color:rgba(249,168,37,.9)}
      .props{border:1px solid var(--divider-color);border-radius:8px;padding:10px}
      .f{display:flex;flex-direction:column;gap:3px;margin-bottom:10px}.f>label,.mini span{font-size:12px;color:var(--secondary-text-color)}
      input[type=text],input[type=number],select,textarea{font:inherit;font-size:14px;padding:8px;border-radius:8px;border:1px solid var(--divider-color);
        background:var(--card-background-color);color:var(--primary-text-color);width:100%}
      textarea{font-family:monospace;font-size:12px;min-height:90px}textarea.bad{border-color:var(--error-color)}
      input[type=color]{width:38px;height:36px;padding:0;border:1px solid var(--divider-color);border-radius:8px;background:none;flex:none}
      .inl{display:flex;gap:6px;align-items:center}.inl>input[type=text]{flex:1}
      .g2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.sp{position:relative}.sp>input{padding-right:24px}.spb{position:absolute;right:5px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:0}.spb1{border:none;background:transparent;color:var(--secondary-text-color);font-size:8px;line-height:11px;padding:0 3px;cursor:pointer;min-width:0}.spb1:hover{color:var(--primary-color)}
      .r5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}.r4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}.r5 input,.r4 input{min-width:0}.g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}.g5{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:6px}
      .mini{display:flex;flex-direction:column;gap:2px}.mini input{padding:6px}
      .acc{border:1px solid var(--mcl);border-radius:12px;margin-bottom:10px;background:var(--mcb)}
      .acc>summary{padding:12px 14px;font-weight:600;font-size:14px;cursor:pointer;border-radius:12px}
      :host{--mcb:rgba(3,169,244,.07);--mcb:color-mix(in srgb,var(--primary-color,#03a9f4) 7%,transparent);--mch:rgba(3,169,244,.18);--mch:color-mix(in srgb,var(--primary-color,#03a9f4) 18%,transparent);--mcl:rgba(3,169,244,.4);--mcl:color-mix(in srgb,var(--primary-color,#03a9f4) 40%,transparent);--mcd:rgba(3,169,244,.3);--mcd:color-mix(in srgb,var(--primary-color,#03a9f4) 30%,transparent)}
      .acc[open]>summary{border-bottom:1px solid var(--mcl);border-radius:12px 12px 0 0;background:var(--mch);font-weight:700}
      .pkb.open>.pkh{background:var(--mch);border-radius:11px 11px 0 0;padding-bottom:6px;margin-bottom:4px}
      details.item[open]>summary{background:var(--mch);font-weight:700;border-radius:6px;margin:-8px -8px 8px;padding:8px}
      .acc>summary:focus-visible{outline:2px solid var(--primary-text-color)}
      .accb{padding:10px 12px}
      .otabs{display:flex;gap:4px;margin:0;border-bottom:1px solid var(--divider-color,#ccc);overflow-x:auto}
      .otabs button{font:inherit;font-size:14px;font-weight:600;background:none;border:0;border-bottom:3px solid transparent;margin-bottom:-1px;padding:9px 14px;cursor:pointer;color:var(--secondary-text-color);border-radius:8px 8px 0 0;white-space:nowrap}
      .otabs button:hover{background:var(--secondary-background-color,rgba(127,127,127,.12))}
      .otabs button.on{color:var(--primary-text-color);background:var(--mch);border-bottom-color:var(--primary-color,#03a9f4)}
      .otabs button.on:hover{background:var(--mch)}
      .otabc{background:var(--mcb);border:1px solid var(--mcl);border-top:0;border-radius:0 0 12px 12px;padding:10px 12px}
            .otabc:has(>.acc>.accb>.pk){padding:6px 10px 10px}
            .otabc .pkb{background:var(--card-background-color,#fff)}
            .otabc>.acc>.accb>details.acc{background:var(--card-background-color,#fff);border-color:var(--mcl)}
            .pk{margin-top:8px}.pkb{margin-bottom:10px;border-radius:12px;background:var(--mcb);border:1px solid var(--mcl);padding:0 0 4px}
      .pkh{display:flex;align-items:center;justify-content:space-between;padding:7px 8px 5px 14px;font-weight:700;font-size:13px;cursor:pointer;user-select:none}
      .pkt{display:inline-flex;align-items:center;gap:8px}.pka{display:inline-block;width:10px;font-size:12px}
      .pkh .tb{padding:1px 8px;line-height:1.2}.pkh .pkdel{padding:2px 6px;display:inline-flex;align-items:center}.pkh .pkdel ha-icon{--mdc-icon-size:16px;width:16px;height:16px}.pkb>.blk{margin:0 4px}
      .pkadd{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:6px 0}.pkadd select{flex:1;min-width:180px;background:#0288d1;background:color-mix(in srgb,var(--primary-color,#03a9f4) 82%,#000);color:#fff;border:0;font-weight:700;cursor:pointer;border-radius:10px}
      .pkadd select option{background:#0277bd;background:color-mix(in srgb,var(--primary-color,#03a9f4) 82%,#000);color:#fff;font-weight:400}
      .acc.intab{border:0;box-shadow:none;background:none;margin:0}.acc.intab>.accb{padding:0}
      .blk{padding:8px 10px;border-radius:8px;margin-bottom:8px}
      .item.act>.item{border:none;padding:4px 0 0;margin:0}.item.act>.item>.sec:first-child{display:none}
      .item.bt>.grp{padding:10px 2px 4px;margin:6px 0 4px;border-top:1px dashed var(--mcd)}
      .item.bt{border-radius:8px;background:var(--mcb);border:1px solid var(--mcl)}
      .cdgrp>*+*{margin-top:8px}.blk+.blk{border-top:1px dashed var(--mcd);border-top-left-radius:0;border-top-right-radius:0}.blk:has(+.blk){border-bottom-left-radius:0;border-bottom-right-radius:0;margin-bottom:0}
      .sec{font-weight:600;margin:6px 0 8px;font-size:13px}.item{border:1px solid var(--divider-color);border-radius:8px;padding:8px;margin-bottom:8px}
      .cb{display:flex;flex-direction:column;gap:6px}
      .swp{width:30px;height:30px;border-radius:6px;border:1px solid var(--divider-color);flex:none;overflow:hidden;background:conic-gradient(rgba(127,127,127,.35) 25%,transparent 0 50%,rgba(127,127,127,.35) 0 75%,transparent 0) 0 0/10px 10px}
      .swi{width:100%;height:100%}
      input[type=range]{padding:0;border:0;background:none;width:auto}
      .hint{font-size:11px;opacity:.65}.chk{flex-direction:row;align-items:center;gap:8px}.chk input{width:auto}
      .frow2{display:grid;grid-template-columns:1fr 1.4fr auto;gap:6px;align-items:center;margin-bottom:4px}
      .frow2 select:only-of-type,.frow2>:first-child:not(code){grid-column:span 2}
      .pk{font-size:13px;font-weight:600;word-break:break-all}
      textarea.ymlbox{min-height:260px;white-space:pre}
    `;

    class ButtonCardDesignerEditor extends HTMLElement {
      /* card edit window in Home Assistant (hui-dialog-edit-card): editor on the left, HA preview on the right; the preview width is set by a style inserted into that window */
      _hostDlg() { let n = this; for (let i = 0; i < 40 && n; i++) { if (n.tagName === 'HUI-DIALOG-EDIT-CARD') return n; n = n.parentNode || n.host || null; } return null; }
      _prevMode() { let v = ''; try { v = localStorage.getItem('mcd-prev') || ''; } catch (e) { /* */ } return ['narrow', 'normal'].includes(v) ? v : 'narrow'; }
      _applyPrev() {
        const d = this._hostDlg(); if (d) this._pvDlg = d; if (this._pvBtn) this._pvBtn.style.display = d ? '' : 'none'; if (!d || !d.shadowRoot) return false;
        let st = d.shadowRoot.getElementById('mc-prev-style');
        const m = this._prevMode(), bg = this._thBgCss();
        let css = m === 'normal' ? '' : '@media (min-width:1280px){.content > .element-editor{flex:2 1 0 !important}.content > .element-preview{flex:1 1 0 !important}}'; /* preview = 2/3 of the usual width (normally half, now a third) */
        if (bg) css += '.content > .element-preview{background:' + bg + ' !important}'; /* preview background by the theme being edited */
        if (!css) { if (st) st.remove(); return true; }
        if (!st) { st = document.createElement('style'); st.id = 'mc-prev-style'; d.shadowRoot.append(st); }
        if (st.textContent !== css) st.textContent = css;
        return true;
      }
      /* preview background for the theme being edited: from the HA theme (variable lovelace-background / primary-background-color), for the other mode from the theme definition */
      _thBgCss() {
        const F = this._full || this._cfg; if (!F || !F.theme_base) return '';
        if (this._vbg) return this._vbg; /* the own background of the dashboard view (color / image) takes precedence over the theme */
        const t = this._th || F.theme_base, hs = this._hass, th = hs && hs.themes;
        let v = '';
        try {
          if (th && !!th.darkMode === (t === 'dark')) { const cs = getComputedStyle(this); v = cs.getPropertyValue('--lovelace-background').trim() || cs.getPropertyValue('--primary-background-color').trim(); }
          else {
            const def = th && th.themes && th.themes[th.theme], pick = (o) => o && (o['lovelace-background'] || o['primary-background-color']);
            v = pick(def && def.modes && def.modes[t]) || pick(def) || '';
          }
        } catch (e) { v = ''; }
        v = String(v || '').replace(/[;{}]/g, '').trim();
        if (!v || (typeof CSS !== 'undefined' && CSS.supports && !CSS.supports('background', v))) v = t === 'dark' ? '#111111' : '#fafafa';
        return v;
      }
      /* the editor canvas and the HA preview get the background of the theme being edited (the transparency checkerboard stays) */
      /* the background of the dashboard view the card lies on (dashboard config: view.background) is loaded once */
      _loadViewBg() {
        if (this._vbgP || !this._hass || !this._hass.callWS || (this._vbgTry || 0) >= 3) return;
        this._vbgTry = (this._vbgTry || 0) + 1;
        this._vbgP = (async () => {
          try {
            const parts = location.pathname.split('/').filter(Boolean), dash = parts[0], vp = parts[1];
            const cfg = await this._hass.callWS(Object.assign({ type: 'lovelace/config' }, dash && dash !== 'lovelace' ? { url_path: dash } : {}));
            const views = (cfg && cfg.views) || [];
            const v = views.find((x) => x && (x.path === vp || x.title === vp)) || (/^\d+$/.test(vp || '') ? views[Number(vp)] : null) || views[0];
            let bg = v && v.background;
            if (bg && typeof bg === 'object') {
              let img = typeof bg.image === 'string' ? bg.image : (bg.image && (bg.image.media_content_id || bg.image.url)) || '';
              /* an uploaded image (media-source://image_upload/…) must be resolved to the real address */
              if (/^media-source:/.test(img)) { try { const r = await this._hass.callWS({ type: 'media_source/resolve_media', media_content_id: img }); img = (r && r.url) || ''; } catch (e) { img = ''; } }
              bg = img ? 'url("' + String(img).replace(/"/g, '') + '") ' + (bg.alignment || 'center') + ' / ' + (bg.size === 'auto' || !bg.size ? (bg.size === 'auto' ? 'auto' : 'cover') : bg.size) + ' ' + (bg.repeat || 'no-repeat') + (bg.attachment ? ' ' + bg.attachment : '') : '';
            }
            bg = String(bg || '').replace(/[;{}]/g, '').trim();
            if (bg && typeof CSS !== 'undefined' && CSS.supports && CSS.supports('background', bg)) { this._vbg = bg; this._thPaint(); }
            else console.info('[magic-cards] view background: ' + (bg ? 'invalid value ' + bg : 'view ' + (vp || '0') + ' in the dashboard ' + (dash || '') + ' does not have it'));
          } catch (e) { console.warn('[magic-cards] view background did not load', e); }
          this._vbgP = this._vbg ? this._vbgP : null; /* without a result it can be tried again */
        })();
      }
      _thPaint() {
        this._loadViewBg();
        if (this._cw) {
          const bg = this._thBgCss();
          this._cw.style.background = bg ? 'conic-gradient(rgba(127,127,127,.18) 25%,transparent 0 50%,rgba(127,127,127,.18) 0 75%,transparent 0) 0 0/16px 16px, ' + bg : '';
        }
        this._applyPrev();
      }
      /* in a narrow preview the card is scaled down (zoom) so that it fits entirely into the preview width and height in the aspect ratio */
      _fitPrev() {
        const d = this._pvDlg || this._hostDlg(); const pv = d && d.shadowRoot && d.shadowRoot.querySelector('.content > .element-preview'); const inner = pv && pv.firstElementChild; if (!inner) return;
        const px = (v) => (typeof v === 'number' ? v : (/^\d+(\.\d+)?(px)?$/.test(String(v || '').trim()) ? parseFloat(v) : 0));
        const W = this._layW() || px(this._full ? this._full.width : this._cfg.width), H = px(this._full ? this._full.height : this._cfg.height);
        let z = 1;
        if (this._prevMode() === 'narrow' && W) {
          const aw = pv.clientWidth - 24, ah = pv.clientHeight - 24;
          if (aw > 0) z = Math.min(1, aw / W);
          if (H && ah > 0) z = Math.min(z, ah / H);
          z = Math.max(0.2, Math.round(z * 100) / 100);
        }
        /* editing a responsive layout: the preview card is as wide as the layout, so it also picks that layout itself */
        const lw = this._layW(), sw = lw ? lw + 'px' : '';
        if ((inner.style.width || '') !== sw || (inner.style.maxWidth || '') !== sw) { if (lw) { inner.style.width = sw; inner.style.maxWidth = sw; inner.style.marginRight = 'auto'; } else { inner.style.removeProperty('width'); inner.style.removeProperty('max-width'); inner.style.removeProperty('margin-right'); } }
        const cur = inner.style.zoom || '1';
        if (String(z) !== String(cur)) { if (z === 1) inner.style.removeProperty('zoom'); else inner.style.zoom = String(z); }
      }
      connectedCallback() { this._applyPrev(); if (!this._pvT) this._pvT = setTimeout(() => { this._pvT = 0; this._thPaint(); }, 400); if (!this._pvI) this._pvI = setInterval(() => { try { this._fitPrev(); } catch (e) { /* */ } }, 700); }
      disconnectedCallback() { if (window.__mcEditTheme) { window.__mcEditTheme = ''; window.dispatchEvent(new CustomEvent('mc-edit-theme', { detail: '' })); } if (window.__mcEditState) { window.__mcEditState = ''; window.dispatchEvent(new CustomEvent('mc-edit-state', { detail: '' })); } if (this._pvT) { clearTimeout(this._pvT); this._pvT = 0; } if (this._pvI) { clearInterval(this._pvI); this._pvI = 0; } { const d0 = this._pvDlg, pv0 = d0 && d0.shadowRoot && d0.shadowRoot.querySelector('.content > .element-preview'); if (pv0 && pv0.firstElementChild) pv0.firstElementChild.style.removeProperty('zoom'); } const d = this._pvDlg || this._hostDlg(); const st = d && d.shadowRoot && d.shadowRoot.getElementById('mc-prev-style'); if (st) st.remove(); }
      constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this._cfg = normalize({}); this._sel = null; this._ms = new Set(); this._mode = 'card'; this._tab = 'layout';
        this._zoom = 1; this._grid = 1; this._asChild = false; this._pos = {}; this._st = '';
        this._hist = null; this._view = 'main'; this._lay = ''; this._full = null;
        try { this._dev = localStorage.getItem('mcd-dev') || ''; } catch (e) { this._dev = ''; }
        this.shadowRoot.addEventListener('keydown', numKey);
        /* clicking the view switcher in the preview switches the view being edited */
        this.addEventListener('mc-view', (e) => { e.stopPropagation(); const p = e.detail && e.detail.page; if (p && p !== 'next' && p !== 'prev') this._setView(p); });
        /* the template helper is in an external file – it is loaded when the editor is opened and then the editor is redrawn */
        if (!window.McdTemplateHelper && window.__mcdThLoad) {
          window.addEventListener('mcd-th-ready', () => { if (this._built) { try { this._build(); } catch (e) { /* */ } } }, { once: true });
          window.__mcdThLoad();
        }
        this.addEventListener('keydown', (e) => {
          if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
          const t = e.composedPath()[0]; const tag = t && t.tagName;
          if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
          const k = (e.key || '').toLowerCase();
          if (k === 'z' && !e.shiftKey) { e.preventDefault(); this._undo(); }
          else if (k === 'y' || (k === 'z' && e.shiftKey)) { e.preventDefault(); this._redo(); }
        });
      }
      /* ── change history (Undo / Redo) ── */
      _rec(force) {
        if (this._noHist) return;
        const s = JSON.stringify({ f: this._full || this._cfg, v: this._view });
        if (!this._hist) this._hist = { st: [s], i: 0, t: 0 };
        const H = this._hist; if (H.st[H.i] === s) return;
        const now = Date.now();
        if (!force && H.i > 0 && H.i === H.st.length - 1 && now - H.t < 700) H.st[H.i] = s;
        else { H.st.length = H.i + 1; H.st.push(s); H.i++; if (H.st.length > 100) { H.st.shift(); H.i--; } }
        H.t = now; this._histBtns();
      }
      _histTo(i) {
        const H = this._hist; if (!H || i < 0 || i >= H.st.length) return;
        H.i = i; H.t = 0;
        const j = JSON.parse(H.st[i]);
        this._full = normalize(j.f);
        this._view = hasViews(this._full) && this._full.views.some((v) => v.id === j.v) ? j.v : 'main';
        this._project();
        if (this._sel && !this._find(this._sel)) this._sel = null;
        this._noHist = true; try { this._emit(); } finally { this._noHist = false; }
        this._build();
      }
      _undo() { if (this._hist) this._histTo(this._hist.i - 1); }
      _redo() { if (this._hist) this._histTo(this._hist.i + 1); }
      _histBtns() {
        const H = this._hist;
        if (this._undoB) this._undoB.classList.toggle('dim', !H || H.i <= 0);
        if (this._redoB) this._redoB.classList.toggle('dim', !H || H.i >= H.st.length - 1);
      }
      setConfig(c) {
        const n = normalize(clone(c || {}));
        if (!this._cfg0) this._cfg0 = clone(n);
        if (this._built && this._full && JSON.stringify(n) === JSON.stringify(this._full)) return;
        this._full = n;
        if (!hasViews(n) || !n.views.some((v) => v.id === this._view)) this._view = 'main';
        this._project(); this._geoSnap();
        if (this._sel && !this._find(this._sel)) this._sel = null;
        this._rec(true);
        this._build();
      }
      set hass(hs) {
        const first = !this._hass; this._hass = hs;
        if (this._thDlg && this._thDlg.element) this._thDlg.element.hass = hs; /* the helper preview changes live */
        if (this._prev) this._prev.hass = hs;
        if (first || !this._dlEnt || !this._dlEnt.childElementCount || !this._dlTmr) this._fillEntities();
        if (first) this._thPaint(); /* hass arrives only after the editor is built: the view background is loaded */
      }
      _fillEntities() {
        if (!this._dlEnt) return;
        const ids = Object.keys((this._hass && this._hass.states) || {}).sort();
        this._dlEnt.replaceChildren(...ids.map((i) => h('option', { value: i })));
        if (this._dlTmr) this._dlTmr.replaceChildren(...ids.filter((i) => i.startsWith('timer.')).map((i) => h('option', { value: i })));
      }

      /* ── model helpers ── */
      _find(id) {
        let res = null;
        walk(this._cfg.objects, (o, list, i, parent) => { if (o.id === id) res = { o, list, i, parent }; });
        return res;
      }
      _pcfg() { const c = clone(this._cfg); const eh = (l) => (l || []).forEach((k) => { if (k && k.edhide) k.hidden = true; if (k && k.children) eh(k.children); }); eh(c.objects); /* the "editor only" eye */ const o = { __preview: this._st || this._cst || '' }; if (this._selOpen && this._find(this._selOpen)) o.__selopen = this._selOpen; if (!c.width) o.width = this._pw(); return Object.assign(c, o); }
      /* finds this card on the dashboard (behind the editor window) and sets the preview size by its real size */
      _measureReal() {
        const found = [], seen = new Set(), todo = [document];
        while (todo.length) {
          const r = todo.pop(); if (!r || seen.has(r)) continue; seen.add(r);
          let all; try { all = r.querySelectorAll('*'); } catch (e) { continue; }
          for (const n of all) {
            if (n.localName === 'magic-cards' && !(this.shadowRoot && this.shadowRoot.contains(n))) found.push(n);
            if (n.shadowRoot) todo.push(n.shadowRoot);
          }
        }
        /* the preview in the HA editor dialog (not the real card on the dashboard) is skipped */
        const inDlg = (n) => { let x = n; while (x) { if (x.localName && /dialog|card-preview|card-editor/.test(x.localName)) return true; x = x.parentNode || x.host; } return false; };
        const vis = found.filter((n) => !inDlg(n)).map((n) => ({ n, r: n.getBoundingClientRect() })).filter((x) => x.r.width > 20 && x.r.height > 20);
        if (!vis.length) return 'I could not find the card on the dashboard (open the editor directly from the dashboard).';
        const key = (c) => { try { return JSON.stringify(c); } catch (e) { return ''; } };
        const mine = key(this._cfg0 || {}), best = vis.find((x) => key(x.n._cfg) === mine) || vis.find((x) => x.n._cfg && x.n._cfg.entity && x.n._cfg.entity === this._cfg.entity) || vis[0];
        const w = Math.round(best.r.width), hh = Math.round(best.r.height), out = [];
        if (!this._cfg.width || isRelDim(this._cfg.width)) { this._cfg.preview_width = w; out.push('width ' + w + ' px'); }
        if (isRelDim(this._cfg.height)) { this._cfg.preview_height = hh; out.push('height ' + hh + ' px'); }
        if (this._pwIn) this._pwIn.value = this._cfg.preview_width || '';
        if (this._phIn) this._phIn.value = this._cfg.preview_height || '';
        this._changed(); this._updateStage();
        return 'The real card has ' + w + ' × ' + hh + ' px' + (vis.length > 1 ? ' (found ' + vis.length + ' cards, I took the most similar)' : '') + (out.length ? '; preview set to: ' + out.join(', ') + '.' : '; both the card width and height are fixed, the preview does not change.');
      }
      _pw() { const d = DEVICES.find((x) => x[0] === this._dev); return d && d[2] ? d[2] : this._layW() || num(this._cfg.preview_width, 360); }
      _ph() { return num(this._cfg.preview_height, 200); }
      /* card dimensions on the canvas (px): the % width / height is computed from the preview dimensions */
      _cw0() { const w = this._cfg.width; if (!w) return this._pw(); if (isRelDim(w)) { const m = /^\s*(-?\d+(?:\.\d+)?)\s*%/.exec(String(w)); return m ? this._pw() * parseFloat(m[1]) / 100 : this._pw(); } return num(w, 360); }
      _ch0() { const v = this._cfg.height; if (isRelDim(v)) { const m = /^\s*(-?\d+(?:\.\d+)?)\s*%/.exec(String(v)); return m ? this._ph() * parseFloat(m[1]) / 100 : this._ph(); } return num(v, 200); }
      /* view of an object in state mode: read = base + state changes, write = only into the state changes */
      _layer(o) {
        const st = this._st; if (!st || !o) return o;
        const peek = () => (o.states && o.states[st]) || null;
        const make = () => { o.states = o.states || {}; return (o.states[st] = o.states[st] || {}); };
        const clean = () => {
          const ov = peek(); if (!ov) return;
          if (ov.css && !Object.keys(ov.css).length) delete ov.css;
          if (!Object.keys(ov).length) { delete o.states[st]; if (!Object.keys(o.states).length) delete o.states; }
        };
        const GEOK = []; /* the position and size of the object and the card is stored separately for each state (the difference from the base) */
        const base = o.css || (o.css = {});
        const cssProxy = new Proxy({}, {
          get: (_, k) => { const x = peek(); const oc = x && x.css; return (oc && k in oc) ? oc[k] : base[k]; },
          has: (_, k) => { const x = peek(); const oc = x && x.css; return !!(oc && k in oc) || k in base; },
          ownKeys: () => { const x = peek(); return [...new Set([...Object.keys(base), ...Object.keys((x && x.css) || {})])]; },
          getOwnPropertyDescriptor: (_, k) => {
            const x = peek(); const oc = x && x.css;
            if ((oc && k in oc) || k in base) return { enumerable: true, configurable: true, writable: true, value: (oc && k in oc) ? oc[k] : base[k] };
          },
          set: (_, k, v) => { if (GEOK.includes(k)) { base[k] = v; const x = peek(); if (x && x.css) { delete x.css[k]; clean(); } return true; } const m = make(); (m.css = m.css || {})[k] = v; return true; },
          deleteProperty: (_, k) => { const x = peek(); if (x && x.css) { delete x.css[k]; clean(); } if (GEOK.includes(k)) delete base[k]; return true; },
        });
        const TXT = ['text', 'icon', 'icon_size', 'icon_shadow', 'icon_stroke', 'src', 'thSpec'].concat(o === this._cfg ? ['ripple', 'ripple_color', 'bg_image'] : []);
        return new Proxy(o, {
          get: (t, k) => {
            if (k === 'css') return cssProxy;
            if (k === '__ov') return (peek() && peek().css) || {};
            const x = peek();
            return (TXT.includes(k) && x && k in x) ? x[k] : t[k];
          },
          set: (t, k, v) => { if (TXT.includes(k)) make()[k] = v; else t[k] = v; return true; },
          deleteProperty: (t, k) => { if (TXT.includes(k)) { const x = peek(); if (x) { delete x[k]; clean(); } } else delete t[k]; return true; },
        });
      }
      /* whether the grid is on in the currently shown state (a state can change the layout) */
      _gon() {
        const c = this._cfg, g = this._st && c.states && c.states[this._st] && c.states[this._st].grid;
        if (g) return !g.off && Array.isArray(g.areas) && g.areas.some((r) => String(r).trim());
        return gridOn(c);
      }
      get _o() { const f = this._sel && this._find(this._sel); return f ? f.o : null; }
      /* the position and size of an object is one for all states: when the base changes, older position changes in states are cancelled (the object always appears where you put it) */
      _geoSnap() { const m = {}; walk(this._cfg.objects, (o) => { const c = o.css || {}; m[o.id] = [c.left, c.top, c.width, c.height, c.right, c.bottom].join('|'); }); this._geo = m; }
      _geoSync() {
        return; /* positions in states are no longer cancelled, each state remembers its own */
        if (!this._geo) return;
        const GEO = ['left', 'top', 'width', 'height', 'right', 'bottom'];
        walk(this._cfg.objects, (o) => {
          const c = o.css || {}, now = [c.left, c.top, c.width, c.height, c.right, c.bottom].join('|');
          if (this._geo[o.id] !== undefined && this._geo[o.id] !== now && o.states) {
            Object.keys(o.states).forEach((sid) => { const ov = o.states[sid] && o.states[sid].css; if (!ov) return; GEO.forEach((k) => { delete ov[k]; }); if (!Object.keys(ov).length) delete o.states[sid].css; if (!Object.keys(o.states[sid]).length) delete o.states[sid]; });
            if (!Object.keys(o.states).length) delete o.states;
          }
        });
        this._geoSnap();
      }
      _emit() {
        if (this._sdSyncs) this._sdSyncs.forEach((f) => { try { f(); } catch (e) { /* */ } }); this._geoSync();
        this._full = this._mergedFull();
        this._rec();
        this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: clone(this._full) }, bubbles: true, composed: true }));
      }
      /* ── views: the editor always edits one view (this._cfg = a cut-out of the whole configuration this._full) ── */
      _project() {
        const f00 = this._full || normalize({});
        const f0 = Object.assign({}, f00); delete f0.layouts; /* the layouts are kept aside; the editor works on one layout applied to the card */
        let f = f0.theme_base ? thEff(f0, this._th || f0.theme_base) : f0; /* theme being edited */
        if (this._lay) { const L = (f00.layouts || []).find((l) => l.id === this._lay); if (L) f = layApply(f, L); else this._lay = ''; }
        if (window.__mcEditView !== this._view) { window.__mcEditView = this._view; window.dispatchEvent(new CustomEvent('mc-edit-view', { detail: this._view })); }
        this._cfg = normalize(projectView(f, this._view));
        const xs = []; if (hasViews(f)) f.objects.forEach((o) => { if (!inView(o, this._view)) walk([o], (x) => xs.push(x.id)); });
        Object.defineProperty(this._cfg, '__xids', { value: xs, enumerable: false, configurable: true, writable: true });
        if (this._sel && !this._find(this._sel)) this._sel = null;
      }
      /* the whole configuration after writing the changes of the current view and theme: the base theme complete, the other theme as a difference from it */
      _mergedFull() {
        const F0 = this._full || this._cfg, Ls = F0.layouts ? clone(F0.layouts) : null, F = Object.assign({}, F0); delete F.layouts;
        const b = F.theme_base, t = b ? (this._th || b) : '';
        const eff0 = t ? thEff(F, t) : thStrip(F);
        const L0 = this._lay && Ls ? Ls.find((l) => l.id === this._lay) : null;
        const eff = L0 ? layApply(eff0, L0) : eff0;
        let merged = normalize(mergeView(eff, this._cfg, this._view));
        if (L0) {
          const sp = laySplit(eff0, merged, L0, !hasViews(F) || this._view === 'main');
          merged = normalize(sp.base); Ls[Ls.findIndex((l) => l.id === this._lay)] = sp.layout;
        }
        const out = this._mergedTh(F, merged, b, t);
        if (Ls) out.layouts = Ls;
        return out;
      }
      _mergedTh(F, merged, b, t) {
        if (!b) return merged;
        if (t === b) {
          const out = Object.assign(merged, { theme_base: b, themes: clone(F.themes || {}) }), ot = b === 'dark' ? 'light' : 'dark';
          if (this._thIndep() && isObj(out.themes[ot]) && !thSame(thStrip(F), thStrip(merged))) {
            const newO = thFreeze(thStrip(F), thStrip(merged), thEff(F, ot)), d = thDiff(thStrip(merged), newO);
            out.themes[ot] = d === undefined ? {} : d;
          }
          return out;
        }
        const master = thStrip(F), d = thDiff(master, thStrip(merged)), th = clone(F.themes || {});
        th[t] = d === undefined ? {} : d;
        return Object.assign(normalize(master), { theme_base: b, themes: th });
      }
      /* ── themes: light and dark ── */
      _thSet(t) {
        this._th = t || '';
        if ((window.__mcEditTheme || '') !== (t || '')) { window.__mcEditTheme = t || ''; window.dispatchEvent(new CustomEvent('mc-edit-theme', { detail: t || '' })); }
        this._thPaint();
      }
      _setTheme(t) {
        const F = this._full || this._cfg; if (!F.theme_base || t === (this._th || F.theme_base)) return;
        this._full = this._mergedFull(); this._thSet(t);
        this._project(); this._geoSnap(); this._build();
      }
      _addTheme(t) {
        const F = this._mergedFull(), other = t === 'dark' ? 'light' : 'dark';
        if (!F.theme_base) {
          /* a card with content becomes the other theme (dark / light) and the new theme starts as its copy; empty canvas: the chosen theme is created */
          if ((F.objects || []).length) { F.theme_base = other; F.themes = { [t]: {} }; } else { F.theme_base = t; F.themes = {}; }
        } else { F.themes = F.themes || {}; if (t !== F.theme_base && !F.themes[t]) F.themes[t] = {}; }
        this._full = F; this._thSet(t);
        this._project(); this._geoSnap(); this._emit(); this._build();
      }
      _delTheme(t) {
        const F = this._mergedFull(), b = F.theme_base; if (!b) return;
        const other = t === 'dark' ? 'light' : 'dark', nm = t === 'dark' ? 'dark' : 'light';
        if (!confirm('Remove ' + nm + ' theme? The card will remain only in the other theme and will apply in both light and dark mode.')) return;
        const keep = thEff(F, other);
        this._full = Object.assign(normalize(keep), { theme_base: other, themes: {} });
        this._thSet(other);
        this._project(); this._geoSnap(); this._emit(); this._build();
      }
      /* ── responsive layouts: the card geometry (grid / positions) for narrower cards ── */
      _layList() { const F = this._full || this._cfg; return Array.isArray(F.layouts) ? F.layouts : []; }
      _layW() { const L = this._lay ? this._layList().find((l) => l.id === this._lay) : null; return L && layMax(L) ? layMax(L) : 0; }
      _setLay(id) {
        id = id || ''; if (id === (this._lay || '')) return;
        this._full = this._mergedFull(); this._lay = id;
        this._project(); this._geoSnap(); this._build(); this._updateStage();
      }
      _addLay() {
        const F = this._mergedFull(), L = Array.isArray(F.layouts) ? F.layouts : [];
        let n = 1; while (L.some((l) => l.id === 'lay_' + n)) n++;
        const ws = L.map(layMax).filter((x) => x), w = ws.length ? Math.max(200, Math.min(...ws) - 120) : 480;
        F.layouts = [...L, { id: 'lay_' + n, name: 'Layout ' + n, max_width: w }];
        this._full = F; this._lay = 'lay_' + n;
        this._project(); this._geoSnap(); this._emit(); this._build(); this._updateStage();
      }
      _delLay(id) {
        id = id || this._lay;
        if (!id || !confirm('Remove this layout? The card will use the other layouts / the default one at these widths.')) return;
        const F = this._mergedFull(); F.layouts = (F.layouts || []).filter((l) => l.id !== id); if (!F.layouts.length) delete F.layouts;
        this._full = F; if (this._lay === id) this._lay = '';
        this._project(); this._geoSnap(); this._emit(); this._build(); this._updateStage();
      }
      _layBar() {
        if (this._mode === 'yaml' || this._st) return null;
        const L = this._layList(), cur = this._lay || '';
        const sorted = [...L].sort((a, b) => layMax(b) - layMax(a));
        const btn = (id, label, tip) => h('button', { class: 'mode ind' + (cur === id ? ' on' : ''), style: 'flex:1', title: tip, onclick: () => this._setLay(id) }, label);
        const items = [btn('', 'Default', 'The base layout – used when the card is wider than all other layouts')];
        sorted.forEach((l) => {
          const del = h('ha-icon', { icon: 'mdi:delete', title: 'Remove this layout', style: '--mdc-icon-size:18px;margin-left:auto;opacity:.6;cursor:pointer;flex:0 0 auto' });
          del.addEventListener('click', (e) => { e.stopPropagation(); this._delLay(l.id); });
          items.push(h('button', { class: 'mode ind' + (cur === l.id ? ' on' : ''), style: 'flex:1;display:flex;align-items:center;gap:6px', title: 'Layout for cards up to ' + layMax(l) + ' px wide' + ((l.grid || l.objects) ? ' (has its own changes)' : ''), onclick: () => this._setLay(l.id) },
            h('span', {}, '≤ ' + layMax(l) + ' px' + (l.name && !/^Layout \d+$/.test(l.name) ? ' · ' + l.name : '')), del));
        });
        const add = h('button', { class: 'mode ind', title: 'Adds a layout for narrower cards (e.g. a phone). It starts as a copy of the default one; only the grid and the positions of objects you change are stored in it.', onclick: () => this._addLay() }, h('ha-icon', { icon: 'mdi:plus' }), 'Add layout');
        let ed = null;
        const cl = cur ? L.find((l) => l.id === cur) : null;
        if (cl) {
          const w = h('input', { type: 'number', min: 100, style: 'width:70px', value: layMax(cl) || '', title: 'The layout is used when the card is at most this wide (px). The smallest matching one wins.' });
          w.addEventListener('change', () => { const v = parseFloat(w.value); if (v >= 100) { cl.max_width = v; this._full = this._mergedFull(); const F = this._full; const x = (F.layouts || []).find((q) => q.id === cur); if (x) x.max_width = v; this._emit(); this._build(); this._updateStage(); } });
          ed = h('div', { class: 'inl', style: 'gap:4px;margin-top:4px;align-items:center;max-width:166px' }, h('span', { class: 'hint' }, 'max width'), w, h('span', { class: 'hint' }, 'px'));
        }
        const tip = 'You are editing this layout: grid mode, the grid (window) and the positions / sizes of objects are saved only in it, together with the look of the objects (sizes, fonts, colors, thickness…). Entities, actions, names and the list of objects are shared.';
        const q = h('ha-icon', { icon: 'mdi:help-circle-outline', title: tip, style: '--mdc-icon-size:16px;opacity:.6;cursor:help;flex:0 0 auto' });
        return h('div', { class: 'modes' }, h('span', { class: 'hint ind', style: 'display:flex;align-items:center;gap:4px' }, 'CARD LAYOUT', cl ? q : null), ...items, add, ed);
      }
      _thIndep() { try { return localStorage.getItem('mcThIndep') !== '0'; } catch (e) { return true; } }
      _thBar() {
        if (this._mode === 'yaml') return null;
        const F = this._full || this._cfg, b = F.theme_base || '', cur = b ? (this._th || b) : 'light';
        const darkMade = !!b && (b === 'dark' || !!(F.themes && F.themes.dark));
        const chg = (t) => t !== b && !!b && !!F.themes && isObj(F.themes[t]) && Object.keys(F.themes[t]).length > 0;
        const tab = (t, label) => h('button', { class: 'mode ind' + (cur === t ? ' on' : ''), style: 'flex:1', title: 'Edit and show the ' + (t === 'dark' ? 'dark' : 'light') + ' theme' + (chg(t) ? ' (has its own changes)' : ''), onclick: () => this._setTheme(t) },
          h('ha-icon', { icon: t === 'dark' ? 'mdi:weather-night' : 'mdi:white-balance-sunny' }), label, chg(t) ? h('span', { style: 'margin-left:4px' }, '•') : null);
        const light = darkMade ? tab('light', 'Light theme') : h('button', { class: 'mode ind on', style: 'flex:1', title: 'The light theme is the base of the card' }, h('ha-icon', { icon: 'mdi:white-balance-sunny' }), 'Light theme');
        const dark = darkMade
          ? h('div', { style: 'display:flex;gap:4px;align-items:center' }, tab('dark', 'Dark theme'), h('button', { class: 'tb danger', title: 'Remove the dark theme', style: 'padding:2px 6px', onclick: () => this._delTheme('dark') }, h('ha-icon', { icon: 'mdi:delete' })))
          : h('button', { class: 'mode ind', title: 'Adds a dark theme to the card. If the canvas is empty, you start building the card directly in the dark theme; otherwise it starts as a copy of the light one and only the changes are stored.', onclick: () => this._addTheme('dark') }, h('ha-icon', { icon: 'mdi:plus' }), 'Dark theme');
        const alw = darkMade ? this._chk('Always dark', () => !!F.always_dark, (v) => {
          [this._full, this._cfg].forEach((x) => { if (x) { if (v) x.always_dark = true; else delete x.always_dark; } });
          this._emit();
        }) : null;
        const ind = darkMade && cur === b ? this._chk('Keep the ' + (b === 'dark' ? 'light' : 'dark') + ' theme unchanged', () => this._thIndep(), (v) => { try { localStorage.setItem('mcThIndep', v ? '1' : '0'); } catch (e) { /* */ } }) : null;
        if (ind) { ind.title = 'While you edit this theme, the look of the other theme stays as it is. New, deleted and reordered objects, entities and actions are still shared. Turn it off to let the other theme follow your changes wherever it has no changes of its own.'; ind.style.margin = '4px 0 0'; }
        if (alw) { alw.title = 'The card is always drawn in the dark theme, even when Home Assistant uses a light theme'; alw.style.margin = '4px 0 0'; }
        return h('div', { class: 'modes' }, h('span', { class: 'hint ind' }, 'CARD THEME'), light, dark, ind, alw);
      }
      _setView(id) {
        if (!this._full || !hasViews(this._full) || id === this._view || !this._full.views.some((v) => v.id === id)) return;
        this._full = this._mergedFull();
        this._view = id; this._sel = null; this._ms.clear(); this._st = '';
        this._project(); this._geoSnap(); this._build();
      }
      _addView() {
        const f = this._mergedFull();
        if (!hasViews(f)) f.views = [{ id: 'main', name: 'Main' }];
        let n = 2; while (f.views.some((v) => v.id === 'v' + n)) n++;
        f.views.push({ id: 'v' + n, name: 'View ' + (f.views.length + 1) });
        this._full = normalize(f);
        this._view = 'v' + n; this._sel = null; this._ms.clear(); this._st = '';
        this._project(); this._geoSnap(); this._emit(); this._build();
      }
      _delView(id) {
        const f = this._mergedFull();
        if (!hasViews(f) || id === 'main') return;
        const V = f.views.find((v) => v.id === id); if (!V) return;
        const cnt = f.objects.filter((o) => o.view === id).length;
        if (!confirm('Remove view “' + (V.name || id) + '“' + (cnt ? ' together with its objects (' + cnt + ')' : '') + '?')) return;
        f.objects = f.objects.filter((o) => o.view !== id);
        f.views = f.views.filter((v) => v.id !== id);
        f.objects.forEach((o) => { if (o.kind === 'pager') return; walk([o], (x) => { ['tap_action', 'hold_action', 'double_tap_action'].forEach((k) => { if (x[k] && x[k].action === 'magic-page' && x[k].page === id) delete x[k].page; }); }); });
        if (f.views.length < 2) { delete f.views; f.objects.forEach((o) => { delete o.view; }); }
        this._full = normalize(f); this._view = 'main'; this._sel = null; this._ms.clear();
        this._project(); this._geoSnap(); this._emit(); this._build();
      }
      _moveView(id, d) {
        const vs = this._cfg.views; if (!vs) return;
        const i = vs.findIndex((v) => v.id === id), j = i + d;
        if (i < 1 || j < 1 || j >= vs.length) return; /* the main view stays first */
        [vs[i], vs[j]] = [vs[j], vs[i]]; this._changed(); this._build();
      }
      _viewBar() {
        const C = this._cfg;
        if (!hasViews(C)) {
          return h('div', { class: 'item vbar', style: 'margin-bottom:8px;padding:6px 12px;display:flex;align-items:center;gap:8px' },
            h('ha-icon', { icon: 'mdi:view-carousel-outline', style: 'color:var(--primary-color,#03a9f4);flex:none' }),
            h('span', { class: 'hint', style: 'flex:1;margin:0' }, 'Views: multiple screens in one card, switched by a button or a swipe.'),
            h('button', { class: 'tb', onclick: () => this._addView() }, h('ha-icon', { icon: 'mdi:plus' }), 'View'));
        }
        const V = C.views.find((v) => v.id === this._view) || C.views[0], main = V.id === 'main';
        const tabs = h('div', { style: 'display:flex;flex-wrap:wrap;gap:4px;align-items:center' },
          ...C.views.map((v) => h('button', { class: 'mode' + (v.id === V.id ? ' on' : ''), style: 'flex:0 1 auto;padding:4px 10px', onclick: () => this._setView(v.id) }, v.icon ? h('ha-icon', { icon: v.icon }) : null, v.name || v.id)),
          h('button', { class: 'tb', title: 'Add a view (starts with an empty canvas)', onclick: () => this._addView() }, h('ha-icon', { icon: 'mdi:plus' }), 'View'));
        const name = this._txt('View name', () => V.name, (v) => { V.name = v.trim() || V.id; this._changed(); }, { ph: V.id });
        const icon = this._txt('Icon (for a switcher with icon tabs)', () => V.icon, (v) => { if (v.trim()) V.icon = v.trim(); else delete V.icon; this._changed(); }, { ph: 'mdi:playlist-music' });
        const rows = [tabs, h('div', { class: 'g2', style: 'margin-top:6px' }, name, icon)];
        if (!main) {
          rows.push(this._chk('Custom size of this view (otherwise the same as the main card)', () => !!V.size, (on) => {
            if (on) { V.size = true; const f = this._full || {}; if (f.width !== undefined) V.width = f.width; if (f.height !== undefined) V.height = f.height; }
            else { delete V.size; delete V.width; delete V.height; const f = this._full || {}; ['width', 'height'].forEach((k) => { if (f[k] !== undefined) this._cfg[k] = f[k]; else delete this._cfg[k]; }); this._changed(); this._build(); return; }
            this._changed(); this._build();
          }));
          if (V.size) rows.push(h('div', { class: 'hint' }, 'Set the width and height of this view in the Card tab (Card size). On switching, the card smoothly grows / shrinks.'));
          rows.push(h('div', { class: 'hint' }, 'Each view has its own grid and background. An object on all views: icon ' + '◫' + ' in the object list.'));
          rows.push(h('div', { style: 'display:flex;gap:6px;margin-top:4px' },
            h('button', { class: 'tb', title: 'Move left', onclick: () => this._moveView(V.id, -1) }, h('ha-icon', { icon: 'mdi:arrow-left' })),
            h('button', { class: 'tb', title: 'Move right', onclick: () => this._moveView(V.id, 1) }, h('ha-icon', { icon: 'mdi:arrow-right' })),
            h('button', { class: 'tb danger', style: 'margin-left:auto', onclick: () => this._delView(V.id) }, h('ha-icon', { icon: 'mdi:delete' }), 'Remove view')));
        } else {
          const an = h('select', {}, [['', 'slide'], ['fade', 'crossfade'], ['none', 'no animation']].map(([v, l]) => h('option', { value: v, selected: (C.view_anim || '') === v }, l)));
          an.addEventListener('change', () => { if (an.value) C.view_anim = an.value; else delete C.view_anim; this._changed(); });
          rows.push(this._txt('Blur during transition (px)', () => C.view_blur, (v) => { const n = parseFloat(v); if (n > 0) C.view_blur = n; else delete C.view_blur; this._changed(); }, { ph: '0', spin: true, hint: '0 = no blur. The outgoing view blurs, the new one comes into focus (e.g. 6 – 12).' }));
          rows.push(this._txt('Transition length (ms)', () => C.view_dur, (v) => { const n = parseInt(v, 10); if (n > 0) C.view_dur = n; else delete C.view_dur; this._changed(); }, { ph: '320', spin: true, hint: 'Applies to both slide and crossfade, e.g. 600 = slower, 150 = faster.' }));
          rows.push(h('div', { class: 'g2' }, this._row('Transition between views', an),
            this._chk('Switch by swiping', () => C.view_swipe !== false, (v) => { if (v) delete C.view_swipe; else C.view_swipe = false; this._changed(); })));
          rows.push(h('div', { class: 'hint' }, 'Switching: the “View switcher” object (dots / tabs) or the “Switch card view” action on any object.'));
        }
        return h('div', { class: 'item vbar', style: 'margin-bottom:8px;padding:8px 12px 10px' },
          h('div', { class: 'vbh' }, h('ha-icon', { icon: 'mdi:view-carousel-outline' }), 'Card views', h('span', {}, main ? 'settings apply to the whole card' : 'view settings “' + (V.name || V.id) + '“')), ...rows);
      }
      _changed() { this._emit(); this._schedule(); }
      _schedule() {
        if (this._raf) return;
        this._raf = requestAnimationFrame(() => { this._raf = 0; if (this._fitAll()) { this._emit(); this._renderOverlay && this._renderOverlay(); } this._updateStage(); });
      }
      /* the box of a Slider object (an arc with a set radius) adapts to the arc perimeter; the circle center stays at the same place on the canvas */
      /* adapts the object box to the arc (the circle center stays where the arc is drawn):
       * with a set radius the box wraps the arc exactly, without a radius the box is made a square that the circle fits into */
      _boxForArc(o) {
        const s = o.slider || {}, css = o.css = o.css || {};
        const px = (v) => { const m = /^\s*(-?\d+(?:\.\d+)?)(?:px)?\s*$/.exec(String(v == null ? '' : v)); return m ? +m[1] : null; };
        const n = (v, d) => { const x = parseFloat(v); return isNaN(x) ? d : x; };
        const r2 = (x) => Math.round(x * 100) / 100;
        let L = px(css.left), T = px(css.top), W = px(css.width), H = px(css.height);
        if ((css.width != null && css.width !== '' && W === null) || (css.height != null && css.height !== '' && H === null)) return; /* dimensions in % / calc – do not recalculate */
        if (L === null) L = 0; if (T === null) T = 0; if (W === null) W = 200; if (H === null) H = 200;
        const cx = L + W / 2 + n(s.arcDx, 0), cy = T + H / 2 + n(s.arcDy, 0); /* circle center on the canvas */
        const R = parseFloat(s.arcRadius);
        const sw = Math.max(1, n(s.arcWidth, 12)), hi = !!s.thumbIcon, tw = parseFloat(s.thumbW) || (hi ? 28 : 22), th = parseFloat(s.thumbH) || (hi ? 28 : 22);
        const ext = Math.max(sw / 2, Math.max(tw, th) / 2), tk = tickExt(s);
        let nl, nt, w, hh, dx = 0, dy = 0;
        if (R > 0) {
          const a0 = n(s.arcStart, -135), a1 = n(s.arcEnd, 135);
          let S = (((a1 - a0) % 360) + 360) % 360; if (S < 0.5) S = 360;
          const bb = arcBounds(a0, S, R, ext, tk);
          w = Math.max(10, Math.ceil(bb.x1 - bb.x0)); hh = Math.max(10, Math.ceil(bb.y1 - bb.y0));
          nl = Math.round(cx + bb.x0); nt = Math.round(cy + bb.y0);
          dx = r2(cx - nl - w / 2); dy = r2(cy - nt - hh / 2);
        } else {
          const side = Math.round(Math.min(220, Math.max(60, W, H)));
          w = hh = side; nl = Math.round(cx - side / 2); nt = Math.round(cy - side / 2);
        }
        /* nested objects stay at the same place on the canvas */
        const oL = px(css.left), oT = px(css.top);
        (o.children || []).forEach((k) => {
          if (!k || !k.css || oL === null || oT === null) return;
          const kl = px(k.css.left), kt = px(k.css.top);
          if (kl !== null) k.css.left = r2(kl + oL - nl) + 'px';
          if (kt !== null) k.css.top = r2(kt + oT - nt) + 'px';
        });
        css.left = nl + 'px'; css.top = nt + 'px'; css.width = w + 'px'; css.height = hh + 'px';
        if (dx) s.arcDx = String(dx); else delete s.arcDx;
        if (dy) s.arcDy = String(dy); else delete s.arcDy;
        ['arcDx', 'arcDy'].forEach((k) => { const i = this._arcFld && this._arcFld[k]; if (i && i.isConnected) i.value = s[k] || ''; });
        this._syncPos();
      }
      _fitArc(o) {
        return false; /* the object box no longer changes by the arc – the center moves within the box ("Center X / Y" fields) */
        if (this._st) return false;
        const s = o.slider || {}; if (s.shape !== 'arc') return false;
        const R = parseFloat(s.arcRadius); if (!(R > 0)) return false;
        const px = (v) => { const m = /^\s*(-?\d+(?:\.\d+)?)(?:px)?\s*$/.exec(String(v == null ? '' : v)); return m ? +m[1] : null; };
        const L = px(o.css.left), T = px(o.css.top), W = px(o.css.width), H = px(o.css.height);
        if ([L, T, W, H].some((v) => v === null)) return false;
        const n = (v, d) => { const x = parseFloat(v); return isNaN(x) ? d : x; };
        const a0 = n(s.arcStart, -135), a1 = n(s.arcEnd, 135);
        let S = (((a1 - a0) % 360) + 360) % 360; if (S < 0.5) S = 360;
        const sw = Math.max(1, n(s.arcWidth, 12)), hi = !!s.thumbIcon;
        const tw = parseFloat(s.thumbW) || (hi ? 28 : 22), th = parseFloat(s.thumbH) || (hi ? 28 : 22);
        const ext = Math.max(sw / 2, Math.max(tw, th) / 2);
        const b = arcBounds(a0, S, R, ext, tickExt(s));
        const cx = L + W / 2 + n(s.arcDx, 0), cy = T + H / 2 + n(s.arcDy, 0);
        const w = Math.max(10, Math.ceil(b.x1 - b.x0)), hh = Math.max(10, Math.ceil(b.y1 - b.y0));
        const nl = Math.round(cx + b.x0), nt = Math.round(cy + b.y0);
        const r1 = (x) => Math.round(x * 100) / 100, dx = r1(cx - nl - w / 2), dy = r1(cy - nt - hh / 2);
        if (nl === L && nt === T && w === W && hh === H && Math.abs(dx - n(s.arcDx, 0)) < 0.011 && Math.abs(dy - n(s.arcDy, 0)) < 0.011) return false;
        /* nested objects stay at the same place on the canvas (their position is from the top-left corner of the parent) */
        (o.children || []).forEach((k) => {
          if (!k || !k.css) return;
          const kl = px(k.css.left), kt = px(k.css.top);
          if (kl !== null && nl !== L) k.css.left = (Math.round((kl + L - nl) * 100) / 100) + 'px';
          if (kt !== null && nt !== T) k.css.top = (Math.round((kt + T - nt) * 100) / 100) + 'px';
        });
        o.css.left = nl + 'px'; o.css.top = nt + 'px'; o.css.width = w + 'px'; o.css.height = hh + 'px';
        if (dx) s.arcDx = String(dx); else delete s.arcDx;
        if (dy) s.arcDy = String(dy); else delete s.arcDy;
        ['arcDx', 'arcDy'].forEach((k) => { const i = this._arcFld && this._arcFld[k]; if (i && i.isConnected) i.value = s[k] || ''; });
        { const q = (x) => String(Math.round(x * 100) / 100); const fx = this._arcFld && this._arcFld.cx, fy = this._arcFld && this._arcFld.cy; if (fx && fx.isConnected) fx.value = q(cx); if (fy && fy.isConnected) fy.value = q(cy); }
        this._syncPos();
        return true;
      }
      /* arcs with a set radius: the object box always sits on the arc perimeter (also after resizing the object by dragging) */
      _fitAll() {
        let ch = false;
        const walk = (list) => (list || []).forEach((o) => { if (o.kind === 'slider' && this._fitArc(o)) ch = true; walk(o.children); });
        walk(this._cfg && this._cfg.objects);
        return ch;
      }
      _setCss(o, prop, val) {
        if (val === '' || val == null) delete o.css[prop]; else o.css[prop] = val;
        if (prop === 'width' && imgAutoH(o)) this._syncPos();
        this._changed();
      }

      /* ── actions on objects ── */
      _add(kind, preset) {
        if (this._st) return;
        const o = newObj(this._cfg, kind, preset);
        if (this._pk) delete this._pk[o.id]; /* a new object starts with a clean settings selection (the id may repeat) */
        const parent = this._asChild && this._o;
        if (parent) { parent.children = parent.children || []; parent.children.push(o); if (parent.kind === 'group' && (parent.group || {}).dir !== 'free') { delete o.css.left; delete o.css.top; } } else {
          this._cfg.objects.push(o);
          /* in a grid a new object is not placed into the grid (no row is added) – it lies freely above the grid at an absolute position; you assign it to a cell in its settings */
          if (gridOn(this._cfg)) { o.abs = true; if (o.css.left == null && o.css.right == null) o.css.left = '10px'; if (o.css.top == null && o.css.bottom == null) o.css.top = '10px'; }
        }
        this._sel = o.id; this._emit(); this._build();
      }
      /* an object inserted into a card with a grid (new, copy, pasted) does not go into the grid – it lies freely above the grid */
      _absNew(c) { c.abs = true; c.css = c.css || {}; if (c.css.left == null && c.css.right == null) c.css.left = '10px'; if (c.css.top == null && c.css.bottom == null) c.css.top = '10px'; }
      _isLocked(id) {
        let r = false;
        const w = (list, plk) => (list || []).forEach((o) => { const lk = plk || !!o.locked; if (o.id === id) r = lk; w(o.children, lk); });
        w(this._cfg.objects, false); return r;
      }
      _toggleLock(o) {
        const on = !o.locked;
        walk([o], (x) => { if (on) x.locked = true; else delete x.locked; });
        this._emit(); this._renderSide(); this._renderOverlay();
      }
      _del(id) {
        if (this._st) return;
        const f = (id || this._sel) && this._find(id || this._sel); if (!f) return;
        if (this._isLocked(f.o.id)) return;
        if (this._pk && f.list[f.i]) delete this._pk[f.list[f.i].id];
        f.list.splice(f.i, 1);
        if (this._cfg.grid && !f.parent) this._gridRename(f.o.id, '.');
        if (f.parent && !f.parent.children.length) delete f.parent.children;
        if (this._sel === f.o.id || !this._find(this._sel)) this._sel = f.parent ? f.parent.id : null;
        this._emit(); this._build();
      }
      _reid(c) {
        const ids = new Set(this._cfg.__xids || []); walk(this._cfg.objects, (o) => ids.add(o.id));
        const re = (o) => { let n = 1; while (ids.has(o.kind + '_' + n)) n++; o.id = o.kind + '_' + n; ids.add(o.id); (o.children || []).forEach(re); };
        re(c);
      }
      _dup(id) {
        if (this._st) return;
        const f = (id || this._sel) && this._find(id || this._sel); if (!f) return;
        const c = clone(f.o); walk([c], (x) => { delete x.locked; });
        this._reid(c); c.name = (c.name || '') + ' (copy)';
        f.list.splice(f.i + 1, 0, c); this._sel = c.id;
        if (gridOn(this._cfg) && !f.parent) this._absNew(c);
        this._emit(); this._build();
      }
      /* layer clipboard: a copy of an object (with all children and states) can be pasted into another layer, to the top level and into another card */
      _copy(id) {
        const set = this._ms, ids = !id && set.size > 1 ? [...set].filter((x) => this._find(x) && !this._hasSelAncestor(x, set)) : [id || this._sel];
        const items = ids.map((x) => x && this._find(x)).filter(Boolean).map((f) => { const c = clone(f.o); walk([c], (y) => { delete y.locked; }); return { o: c, parent: f.parent ? f.parent.id : null, id: f.o.id }; });
        if (!items.length) return;
        CLIP = { o: items[0].o, parent: items[0].parent, items };
        try { localStorage.setItem('bcd-clip', JSON.stringify(CLIP)); } catch (e) { /* no storage */ }
        this._renderSide();
      }
      _clip() {
        if (CLIP) return CLIP;
        try { const j = JSON.parse(localStorage.getItem('bcd-clip') || 'null'); if (j && j.o && j.o.kind) CLIP = j; } catch (e) { /* */ }
        return CLIP;
      }
      /* mode: 'child' = into layer id, 'root' = to the top level, 'after' = next to layer id (into the same parent) */
      _paste(mode, id) {
        if (this._st) return;
        const k = this._clip(); if (!k) return;
        let list0, parent0 = null, at0 = -1;
        if (mode === 'root') list0 = this._cfg.objects;
        else {
          const f = (id || this._sel) && this._find(id || this._sel);
          if (!f) { list0 = this._cfg.objects; }
          else if (mode === 'child') { if (this._isLocked(f.o.id)) return; parent0 = f.o; parent0.children = parent0.children || []; list0 = parent0.children; }
          else { if (f.parent && this._isLocked(f.parent.id)) return; list0 = f.list; parent0 = f.parent; at0 = f.i + 1; }
        }
        const made = [], its = k.items || [k];
        /* multiple layers at once: each copy goes right after its original (into the same parent) so that it does not move into a foreign group */
        const home = mode === 'after' && its.length > 1 && its.every((it) => it.id && this._find(it.id)) ? its.map((it) => this._find(it.id)) : null;
        its.forEach((it, ix) => {
          let list = list0, parent = parent0, at = at0;
          if (home) { const hf = home[ix]; list = hf.list; parent = hf.parent; at = list.indexOf(hf.o) + 1; }
          const pid = parent ? parent.id : null;
          const c = clone(it.o); this._reid(c);
          if (pid === it.parent) c.name = (c.name || '') + ' (copy)'; /* the copy stays exactly in the same place */
          if (parent && parent.kind === 'group' && (parent.group || {}).dir !== 'free' && c.css) { delete c.css.left; delete c.css.top; }
          if (at < 0) list.push(c); else if (home) list.splice(at, 0, c); else list.splice(at0++, 0, c);
          if (!parent && gridOn(this._cfg)) this._absNew(c);
          made.push(c.id);
        });
        this._emit(); this._build(); if (made.length > 1) this._setMulti(made); else this._select(made[0]);
        try { this._cw.focus({ preventScroll: true }); } catch (er) { /* */ }
      }
      /* collapsed groups in the layer list (editor only); a selected object inside a collapsed group expands it */
      /* dragging a layer in the list with the mouse (pointer events, works also when the list is redrawn during the drag) */
      _treeDrag(e0, id, tree) {
        if (e0.button !== 0 || !e0.isPrimary) return;
        const x0 = e0.clientX, y0 = e0.clientY; let on = false, hit = null;
        const rows = () => [...tree.querySelectorAll('.tr[data-id]')];
        const clear = () => tree.querySelectorAll('.dropa,.dropb,.dropi,.dragging').forEach((x) => x.classList.remove('dropa', 'dropb', 'dropi', 'dragging'));
        const find = (e) => {
          for (const r of rows()) {
            const b = r.getBoundingClientRect(); if (e.clientY < b.top || e.clientY >= b.bottom) continue;
            const tid = r.dataset.id; if (tid === id) return null;
            const f = this._find(tid); if (!f) return null;
            const y = (e.clientY - b.top) / (b.height || 1);
            if (e.ctrlKey || e.metaKey) return { tid, r, z: 'inside', ctrl: true };
            return { tid, r, z: f.o.kind === 'group' ? (y < 0.28 ? 'above' : y > 0.72 ? 'below' : 'inside') : (y < 0.5 ? 'above' : 'below') };
          }
          return null;
        };
        const move = (e) => {
          if (!on) { if (Math.abs(e.clientX - x0) + Math.abs(e.clientY - y0) < 6) return; on = true; }
          e.preventDefault(); clear();
          const me = rows().find((r) => r.dataset.id === id); if (me) me.classList.add('dragging');
          hit = find(e);
          if (hit) hit.r.classList.add(hit.z === 'above' ? 'dropa' : hit.z === 'below' ? 'dropb' : 'dropi');
        };
        const up = () => {
          document.removeEventListener('pointermove', move, true); document.removeEventListener('pointerup', up, true); document.removeEventListener('pointercancel', up, true);
          clear();
          try { this._cw.focus({ preventScroll: true }); } catch (er) { /* */ }
          if (!on) return;
          const kill = (ev) => { ev.stopPropagation(); ev.preventDefault(); }; /* after a drag do not select the row by a click */
          tree.addEventListener('click', kill, true); setTimeout(() => tree.removeEventListener('click', kill, true), 0);
          if (!hit) return;
          const tf = this._find(hit.tid);
          if (hit.ctrl && tf && tf.o.kind !== 'group') { /* Ctrl + drop onto an ordinary object: both are wrapped in a new group */
            this._moveObj(id, hit.tid, 'above'); const f1 = this._find(id), f2 = this._find(hit.tid);
            if (f1 && f2 && f1.list === f2.list) { this._setMulti([id, hit.tid]); this._groupMulti(); }
          } else this._moveObj(id, hit.tid, hit.z);
        };
        document.addEventListener('pointermove', move, true); document.addEventListener('pointerup', up, true); document.addEventListener('pointercancel', up, true);
      }
      _expandTo(id) {
        const C = this._coll; if (!C || !C.size) return false;
        let f = this._find(id), ch = false;
        while (f && f.parent) { if (C.delete(f.parent.id)) ch = true; f = this._find(f.parent.id); }
        return ch;
      }
      _countDesc(o) { let n = 0; (o.children || []).forEach((c) => { n += 1 + this._countDesc(c); }); return n; }
      /* moving a layer with the mouse: where = 'above' (visually above the target) | 'below' | 'inside' (into a group) */
      _moveObj(srcId, tgtId, where) {
        if (this._st || srcId === tgtId) return;
        const f = this._find(srcId), t = this._find(tgtId); if (!f || !t) return;
        let anc = t; while (anc) { if (anc.o.id === srcId) return; anc = anc.parent ? this._find(anc.parent.id) : null; } /* not into its own descendant */
        if (this._isLocked(srcId)) return;
        const destParent = where === 'inside' ? t.o : t.parent;
        if (destParent && (this._isLocked(destParent.id) || (where === 'inside' && destParent.kind !== 'group'))) return;
        if (where !== 'inside' && t.parent && this._isLocked(t.parent.id)) return;
        const o = f.o, c = (o.css = o.css || {});
        const px = (v) => (v == null || v === '' ? 0 : /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim()) ? num(v) : null);
        const offs = (par) => { let x = 0, y = 0; for (let p = par; p;) { if ((p.group || {}).dir !== 'free') return null; const l = px(p.css && p.css.left), tp = px(p.css && p.css.top); if (l == null || tp == null) return null; x += l; y += tp; const q = this._find(p.id); p = q && q.parent; } return { x, y }; };
        const same = f.parent === destParent || (f.parent && destParent && f.parent.id === destParent.id);
        if (!same) {
          const od = offs(f.parent), nd = offs(destParent), l = px(c.left), tp = px(c.top);
          const destFlow = destParent && (destParent.group || {}).dir !== 'free';
          if (destFlow) { delete c.left; delete c.top; }
          else if (od && nd && l != null && tp != null && c.left !== undefined && c.top !== undefined) { c.left = (l + od.x - nd.x) + 'px'; c.top = (tp + od.y - nd.y) + 'px'; }
          else if (c.left === undefined && c.right === undefined) { c.left = '10px'; if (c.top === undefined && c.bottom === undefined) c.top = '10px'; }
          if (!f.parent && gridOn(this._cfg)) this._gridRename(srcId, '.');
          if (destParent) { delete o.abs; delete o.view; } else {
            if (gridOn(this._cfg)) o.abs = true;
            if (hasViews(this._cfg) && this._view && this._view !== 'main') o.view = this._view;
          }
        }
        f.list.splice(f.i, 1);
        if (f.parent && !f.parent.children.length) delete f.parent.children;
        let list, idx;
        if (where === 'inside') { destParent.children = destParent.children || []; list = destParent.children; idx = list.length; }
        else { const t2 = this._find(tgtId); list = t2.list; idx = where === 'above' ? t2.i + 1 : t2.i; }
        list.splice(idx, 0, o);
        if (where === 'inside' && this._coll) this._coll.delete(destParent.id);
        this._emit(); this._build();
      }
      _order(dir, id) {
        if (this._st) return;
        const f = (id || this._sel) && this._find(id || this._sel); if (!f) return;
        const j = f.i + dir; if (j < 0 || j >= f.list.length) return;
        [f.list[f.i], f.list[j]] = [f.list[j], f.list[f.i]];
        this._emit(); this._build();
      }
      _selBtn(icon, title, fn, extra = '') {
        const b = h('button', { class: 'tb ' + extra, title, onclick: fn }, h('ha-icon', { icon }));
        b.classList.toggle('dim', !this._o || !!this._st);
        this._selBtns.push(b);
        return b;
      }
      /* remembers the page scroll, all scrolling parents and the layer list – restored after a redraw so that the window does not "jump" up */
      _scrollSave() {
        const els = [];
        let n = this;
        while (n) {
          if (n.nodeType === 1 && n.scrollHeight > n.clientHeight + 1) { let ov = ''; try { ov = getComputedStyle(n).overflowY; } catch (e) { /* */ } if (ov === 'auto' || ov === 'scroll') els.push([n, n.scrollTop]); }
          n = n.parentElement || (n.getRootNode && n.getRootNode() && n.getRootNode().host) || null;
        }
        const wy = window.scrollY, wx = window.scrollX;
        const tr = this._side && this._side.querySelector ? this._side.querySelector('.tree') : null; const tt = tr ? tr.scrollTop : 0;
        return () => {
          const go = () => {
            els.forEach(([e, t]) => { if (e.scrollTop !== t) e.scrollTop = t; });
            if (window.scrollY !== wy) window.scrollTo(wx, wy);
            const nt = this._side && this._side.querySelector ? this._side.querySelector('.tree') : null; if (nt && nt.scrollTop !== tt) nt.scrollTop = tt;
          };
          go(); requestAnimationFrame(go);
        };
      }
      _updateToolbar() {
        const has = !!this._o && !this._st;
        (this._selBtns || []).forEach((b) => { b.classList.toggle('dim', !has); });
      }
      /* a change of the main selection also clears the multiple selection (except when we set it ourselves) */
      get _sel() { return this.__sel; }
      set _sel(v) { this.__sel = v; if (!this.__keepMs) this._ms = new Set(); }
      _select(id, add) {
        if (add && id) { /* Shift / Ctrl + click: adds or removes an object from the selection */
          const cur = new Set(this._ms.size ? this._ms : (this._sel ? [this._sel] : []));
          if (cur.has(id)) cur.delete(id); else cur.add(id);
          this._setMulti([...cur], id); return;
        }
        const expd = id ? this._expandTo(id) : false;
        if (this._sel === id && !this._ms.size && !expd) return;
        this._ms = new Set(); this._sel = id; this._renderOverlay(); this._renderSide(); this._updateToolbar();
      }
      /* selecting multiple objects at once (ids = list of ids, prim = the last selected) */
      _setMulti(ids, prim) {
        ids = ids.filter((x) => this._find(x));
        if (ids.length > 1) { this.__keepMs = true; this._sel = ids.includes(prim) ? prim : ids[ids.length - 1]; this.__keepMs = false; this._ms = new Set(ids); }
        else { this._ms = new Set(); this._sel = ids[0] || null; }
        this._renderOverlay(); this._renderSide(); this._updateToolbar();
      }
      _pruneMs() {
        if (!this._ms || !this._ms.size) return;
        const alive = [...this._ms].filter((x) => this._find(x));
        if (alive.length === this._ms.size) return;
        this._ms = alive.length > 1 ? new Set(alive) : new Set();
        if (alive.length === 1) this._sel = alive[0];
      }
      /* parents of the selected objects are not counted twice when moving together */
      _hasSelAncestor(id, set) {
        let f = this._find(id);
        while (f && f.parent) { if (set.has(f.parent.id)) return true; f = this._find(f.parent.id); }
        return false;
      }
      _multiTargets() {
        const set = this._ms;
        return [...set].map((id) => this._find(id)).filter((f) => f && !this._isLocked(f.o.id) && !(this._gon() && !f.parent && !f.o.abs) && !this._hasSelAncestor(f.o.id, set)).map((f) => this._layer(f.o)); /* in a card state only the difference from the base is written */
      }

      /* ── fields ── */
      _row(label, ...nodes) { return h('div', { class: 'f' }, label ? h('label', {}, label) : null, ...nodes); }
      _txt(label, get, set, o = {}) {
        const i = h('input', { type: 'text', value: get() == null ? '' : get(), placeholder: o.ph || '', list: o.list });
        i.addEventListener('input', () => set(i.value));
        if (o.list) {
          allOpts(i);
          const x = h('button', { class: 'tb danger', title: 'Clear', onclick: () => i._clear() }, '✕');
          const fx = o.list === 'bcd-ent' ? h('button', { class: 'tb', title: 'Helper: entity chosen by a selection (e.g. by input_select)', onclick: () => this._dynEntDlg(i.value, (v) => { i.value = v; set(v); this._updateStage(); this._renderSide2(); }) }, h('ha-icon', { icon: 'mdi:swap-horizontal-circle-outline' })) : null;
          const dn = o.list === 'bcd-ent' && DYN_RE.test(i.value) ? h('div', { class: 'hint', style: 'color:var(--primary-color,#03a9f4)' }, 'Entity by selection – now: ' + (dynEval(i.value, this._hass) || '(none)')) : null;
          return this._row(label, h('div', { class: 'inl' }, i, fx, x), dn, o.hint ? h('div', { class: 'hint' }, o.hint) : null);
        }
        const numeric = o.spin || (NUM_RE.test(i.value) && i.value !== '') || (i.value === '' && NUM_RE.test(i.placeholder));
        return this._row(label, numeric ? spin(i, o.unit, o.step) : i, o.hint ? h('div', { class: 'hint' }, o.hint) : null);
      }
      /* transition as select fields: kind · property · duration in ms · easing; a more complex notation stays as custom text */
      _trEd(obj) {
        const PR = [['all', 'all (all)'], ['opacity', 'opacity'], ['background', 'background'], ['background-color', 'background color'], ['color', 'color'], ['border-color', 'border color'], ['box-shadow', 'shadow (box-shadow)'], ['text-shadow', 'text shadow'], ['transform', 'transform (rotate, scale)'], ['filter', 'filter'], ['border-radius', 'corner radius']];
        const TM = [['ease', 'ease (smooth)'], ['linear', 'linear (uniform)'], ['ease-in', 'ease-in (slow start)'], ['ease-out', 'ease-out (slow end)'], ['ease-in-out', 'ease-in-out (slow start and end)'], ['cubic-bezier(0.34,1.56,0.64,1)', 'bounce (slight overshoot)'], ['step-start', 'jump at the start'], ['step-end', 'jump at the end']];
        const MS = [50, 100, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1500, 2000, 3000, 5000];
        const raw = String(obj.css.transition == null ? '' : obj.css.transition).trim();
        const m = /^([a-z-]+)\s+(\d*\.?\d+)(ms|s)(?:\s+(ease-in-out|ease-in|ease-out|ease|linear|step-start|step-end|cubic-bezier\([^)]*\)))?$/i.exec(raw);
        const S = { mode: !raw ? 'none' : m ? 'tr' : 'raw', prop: m ? m[1].toLowerCase() : 'all', ms: m ? Math.round(parseFloat(m[2]) * (m[3].toLowerCase() === 's' ? 1000 : 1)) : 200, tm: m && m[4] ? m[4].replace(/\s+/g, '') : 'ease' };
        const sel = (opts, cur, fn) => { const x = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: String(cur) === String(v) }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
        const prOpts = PR.some(([v]) => v === S.prop) ? PR : [...PR, [S.prop, S.prop]];
        const msOpts = MS.includes(S.ms) ? MS : [...MS, S.ms].sort((a, b) => a - b);
        const tmOpts = TM.some(([v]) => v === S.tm.toLowerCase()) ? TM : [...TM, [S.tm, S.tm]];
        const write = () => this._setCss(obj, 'transition', S.mode === 'none' ? '' : S.mode === 'raw' ? rawIn.value.trim() : `${S.prop} ${S.ms}ms ${S.tm}`);
        const rawIn = h('input', { type: 'text', value: raw, placeholder: 'e.g. opacity 0.3s ease, transform 0.5s linear' });
        rawIn.addEventListener('input', write);
        const sProp = sel(prOpts, S.prop, (v) => { S.prop = v; write(); });
        const sMs = sel(msOpts.map((v) => [v, v + ' ms']), S.ms, (v) => { S.ms = +v; write(); });
        const sTm = sel(tmOpts, S.tm, (v) => { S.tm = v; write(); });
        const grp = h('div', { class: 'inl', style: 'flex-wrap:wrap;gap:6px;margin-top:6px' }, sProp, sMs, sTm);
        const show = () => { grp.style.display = S.mode === 'tr' ? '' : 'none'; rawIn.style.display = S.mode === 'raw' ? '' : 'none'; rawIn.style.marginTop = '6px'; };
        const sMode = sel([['none', 'No transition'], ['tr', 'transition'], ['raw', 'Other (custom)']], S.mode, (v) => { const was = S.mode; S.mode = v; if (v === 'raw' && (was === 'tr' || !rawIn.value)) rawIn.value = `${S.prop} ${S.ms}ms ${S.tm}`; show(); write(); });
        show();
        return h('div', {}, sMode, grp, rawIn);
      }
      /* Right / Bottom anchor: setting one clears the opposite side (left / top), so the object really sticks to the edge */
      _anchorTxt(label, obj, prop, opp) {
        const row = this._cssTxt(label, obj, prop, { px: true, ph: 'auto', nohint: true }), i = row.querySelector('input');
        if (i) i.addEventListener('input', () => { if (i.value.trim() !== '' && obj.css[opp] !== undefined && obj.css[opp] !== '') { this._setCss(obj, opp, ''); if (this._pos[opp]) this._pos[opp].value = ''; } });
        return row;
      }
      _cssTxt(label, obj, prop, o = {}) {
        if (/^(color|background-color|border-color|border-(top|bottom|left|right)-color|outline-color|fill|stroke|caret-color|accent-color|text-decoration-color|column-rule-color)$/.test(prop)) return this._cssColor(label, obj, prop);
        if (prop === 'transition') return this._row(label, this._trEd(obj), o.hint ? h('div', { class: 'hint' }, o.hint) : null);
        if (prop === 'opacity') { /* opacity = slider 0 – 100 % */
          const cur = parseFloat(obj.css.opacity), v0 = isNaN(cur) ? 1 : Math.min(1, Math.max(0, cur));
          const rg = h('input', { type: 'range', min: 0, max: 100, step: 1, value: Math.round(v0 * 100), style: 'flex:1;min-width:0' });
          const pc = h('span', { class: 'hint', style: 'min-width:42px;text-align:right' }, Math.round(v0 * 100) + ' %');
          rg.addEventListener('input', () => { const n = +rg.value; pc.textContent = n + ' %'; this._setCss(obj, 'opacity', n >= 100 ? '' : String(n / 100)); });
          return this._row(label, h('div', { class: 'inl' }, rg, pc), ...(o.nohint ? [] : [h('div', { class: 'hint' }, o.hint || '0 % = invisible, 100 % = fully visible.')]));
        }
        const i = h('input', { type: 'text', value: obj.css[prop] == null ? '' : obj.css[prop], placeholder: o.ph || '' });
        i.addEventListener('input', () => this._setCss(obj, prop, i.value));
        if (o.px || LEN_PROP.test(prop)) i.addEventListener('change', () => {
          const v = bareLen(i.value); if (v !== i.value.trim()) { i.value = v; this._setCss(obj, prop, v); }
        });
        if (o.pos) this._pos[prop] = i;
        const lenP = o.px || LEN_PROP.test(prop);
        return this._row(label, (lenP || /^(z-index|opacity|line-height|flex-grow|order)$/.test(prop)) ? spin(i, lenP ? 'px' : '', prop === 'opacity' ? 0.1 : undefined) : i, o.hint ? h('div', { class: 'hint' }, o.hint) : o.nohint ? null : helpHint(prop));
      }
      _colorBox(value, onChange) {
        const st = parseColor(value) || { r: 0, g: 0, b: 0, a: 1 };
        const inner = h('div', { class: 'swi' });
        const pick = h('input', { type: 'color', value: toHex(st) });
        const al = h('input', { type: 'range', min: 0, max: 100, value: Math.round(st.a * 100), style: 'flex:1;min-width:0' });
        const pct = h('span', { class: 'hint', style: 'min-width:38px;text-align:right' }, Math.round(st.a * 100) + ' %');
        const txt = h('input', { type: 'text', value: value || '', placeholder: 'rgba(255, 193, 7, 1)' });
        const paint = () => { inner.style.background = fmtRgba(st); };
        const sync = () => { pick.value = toHex(st); al.value = Math.round(st.a * 100); pct.textContent = Math.round(st.a * 100) + ' %'; paint(); };
        const apply = () => { const v = fmtRgba(st); txt.value = v; onChange(v); };
        pick.addEventListener('input', () => { const c = parseColor(pick.value); st.r = c.r; st.g = c.g; st.b = c.b; paint(); apply(); });
        al.addEventListener('input', () => { st.a = al.value / 100; pct.textContent = al.value + ' %'; paint(); apply(); });
        txt.addEventListener('input', () => { onChange(txt.value); const c = parseColor(txt.value); if (c) { Object.assign(st, c); sync(); } });
        paint();
        return h('div', { class: 'cb' }, h('div', { class: 'inl' }, h('div', { class: 'swp' }, inner), pick, al, pct), txt);
      }
      _cssColor(label, obj, prop) {
        return this._row(label, this._colorBox(obj.css[prop] || '', (v) => this._setCss(obj, prop, v)), helpHint(prop));
      }
      _background(o, skipBlend, label) {
        const v = o.css.background || '';
        const g = parseGradient(v);
        const isGrad = !!g || /gradient\(/i.test(v);
        const DEF = ['rgba(255, 193, 7, 1)', 'rgba(255, 152, 0, 1)', 'rgba(255, 112, 67, 1)'];
        const chk = h('input', { type: 'checkbox', checked: isGrad });
        chk.addEventListener('change', () => {
          if (chk.checked) {
            const c = parseColor(v);
            o.css.background = `linear-gradient(135deg, ${c ? fmtRgba(c) : DEF[0]}, ${DEF[1]})`;
          } else {
            o.css.background = g && !g.custom ? g.stops[0].c : DEF[0];
          }
          this._changed(); this._renderSide2();
        });
        const wrap = h('div', { class: 'f' }, h('label', {}, label || 'Background'), h('label', { class: 'inl', style: 'font-size:13px' }, chk, 'Gradient'));
        if (g && !g.custom) {
          const st = { type: g.type, angle: g.angle, shape: g.shape, at: g.at, stops: g.stops.map((s) => Object.assign({}, s)) };
          const apply = () => this._setCss(o, 'background', fmtGradient(st));
          const mk = (opts, cur, fn) => { const s = h('select', {}, opts.map(([x, l]) => h('option', { value: x, selected: cur === x }, l))); s.addEventListener('change', () => fn(s.value)); return s; };
          wrap.append(this._row('Gradient type', mk([['linear', 'Linear'], ['radial', 'Radial'], ['conic', 'Conic']], st.type, (x) => { if (x === 'conic' && st.type !== 'conic') st.angle = 0; else if (x === 'linear' && st.type === 'conic') st.angle = 180; st.type = x; apply(); this._renderSide2(); })));
          if (st.type === 'linear') {
            const ang = h('input', { type: 'number', value: st.angle });
            ang.addEventListener('input', () => { st.angle = ang.value === '' ? 0 : +ang.value; apply(); });
            wrap.append(this._row('Angle (°)', ang));
          }
          if (st.type === 'conic') {
            const ang = h('input', { type: 'number', value: st.angle });
            ang.addEventListener('input', () => { st.angle = ang.value === '' ? 0 : +ang.value; apply(); });
            wrap.append(this._row('Rotation start (°)', ang, h('div', { class: 'hint' }, '0° = top, colors go clockwise. If the first and last color have the same value, there is no seam.')));
          }
          if (st.type !== 'linear') {
            const KW = { center: 50, left: 0, right: 100, top: 0, bottom: 100 };
            const parseAt = (a) => {
              const t = String(a || 'center').trim().toLowerCase().split(/\s+/);
              if (t.length > 2) return null;
              const isX = (w) => w === 'left' || w === 'right', isY = (w) => w === 'top' || w === 'bottom';
              const pc = (w) => (/^-?[\d.]+%$/.test(w) ? parseFloat(w) : (w in KW ? KW[w] : null));
              if (t.length === 1) {
                const w = t[0];
                if (w === 'center') return { x: 50, y: 50 };
                if (isX(w)) return { x: KW[w], y: 50 };
                if (isY(w)) return { x: 50, y: KW[w] };
                const v = pc(w); return v == null ? null : { x: v, y: 50 };
              }
              let [a1, b1] = t;
              if (isY(a1) || isX(b1)) [a1, b1] = [b1, a1];
              const x = pc(a1), y = pc(b1); return x == null || y == null ? null : { x, y };
            };
            const pos = parseAt(st.at);
            if (st.type === 'radial') wrap.append(this._row('Shape', mk([['circle', 'Circle'], ['ellipse', 'Ellipse']], st.shape, (x) => { st.shape = x; apply(); })));
            if (pos) {
              const ax = (label, key) => {
                const sl = h('input', { type: 'range', min: 0, max: 100, step: 1, value: Math.max(0, Math.min(100, pos[key])), style: 'flex:1;min-width:0' });
                const nm = h('input', { type: 'number', value: pos[key], style: 'width:76px' });
                const upd = (val) => { pos[key] = val; st.at = `${pos.x}% ${pos.y}%`; apply(); };
                sl.addEventListener('input', () => { nm.value = sl.value; upd(+sl.value); });
                nm.addEventListener('input', () => { if (nm.value === '') return; sl.value = nm.value; upd(+nm.value); });
                return this._row(label, h('div', { class: 'inl' }, sl, nm, h('span', { class: 'hint' }, '%')));
              };
              wrap.append(ax('Center – horizontal (X)', 'x'), ax('Center – vertical (Y)', 'y'),
                h('button', { class: 'tb', onclick: () => { st.at = 'center'; apply(); this._renderSide2(); } }, 'Center'));
            } else {
              const t = h('input', { type: 'text', value: st.at });
              t.addEventListener('input', () => { st.at = t.value.trim() || 'center'; apply(); });
              wrap.append(this._row('Center (custom value)', t));
            }
          }
          st.stops.forEach((s, i) => {
            const pos = h('input', { type: 'number', min: 0, max: 100, value: s.p, placeholder: 'auto', style: 'width:76px' });
            pos.addEventListener('input', () => { s.p = pos.value === '' ? '' : pos.value; apply(); });
            const head = h('div', { class: 'inl' }, h('span', { class: 'hint', style: 'flex:1' }, 'Color ' + (i + 1)),
              h('span', { class: 'hint' }, 'position %'), pos);
            if (st.stops.length > 2) head.append(h('button', { class: 'tb danger', title: 'Remove color', onclick: () => { st.stops.splice(i, 1); apply(); this._renderSide2(); } }, '✕'));
            wrap.append(head, this._colorBox(s.c, (nv) => { s.c = nv || 'rgba(0, 0, 0, 0)'; apply(); }));
          });
          if (st.stops.length < 10) wrap.append(h('button', { class: 'tb', onclick: () => {
            const last = st.stops[st.stops.length - 1];
            st.stops.push({ c: DEF[st.stops.length % DEF.length], p: '' }); void last; apply(); this._renderSide2();
          } }, h('ha-icon', { icon: 'mdi:plus' }), 'Add color'));
        } else if (isGrad) {
          const t = h('input', { type: 'text', value: v });
          t.addEventListener('input', () => this._setCss(o, 'background', t.value));
          wrap.append(t, h('div', { class: 'hint' }, 'Custom gradient – edit the text, or turn the gradient off.'));
        } else wrap.append(this._colorBox(v, (nv) => this._setCss(o, 'background', nv)));
        if (!skipBlend && (o.css['background-blend-mode'] || isGrad)) wrap.append(this._blend(o, true));
        wrap.append(helpHint('background'));
        return wrap;
      }
      /* border: width + style + color (the same look everywhere), also takes over the shorthand "border" */
      _border(o) {
        const c = o.css;
        const wsplit = (s) => { const out = []; let d = 0, cur = ''; for (const ch of String(s)) { if (ch === '(') d++; if (ch === ')') d--; if (/\s/.test(ch) && d === 0) { if (cur) out.push(cur); cur = ''; } else cur += ch; } if (cur) out.push(cur); return out; };
        let sh = null;
        if (c.border) {
          sh = { w: '', s: '', c: '' }; const rest = [];
          wsplit(c.border).forEach((t) => {
            if (/^(\d*\.?\d+(px|em|rem)?|thin|medium|thick)$/i.test(t) && !sh.w) sh.w = t;
            else if (/^(none|hidden|solid|dashed|dotted|double|groove|ridge|inset|outset)$/i.test(t) && !sh.s) sh.s = t.toLowerCase();
            else rest.push(t);
          });
          sh.c = rest.join(' ');
        }
        const cur = { w: c['border-width'] != null ? c['border-width'] : (sh ? sh.w : ''), s: c['border-style'] != null ? c['border-style'] : (sh ? sh.s : ''), c: c['border-color'] != null ? c['border-color'] : (sh ? sh.c : '') };
        const commit = (k, val) => {
          cur[k] = val;
          if (c.border !== undefined) this._setCss(o, 'border', '');
          this._setCss(o, 'border-width', cur.w ? bareLen(cur.w) : '');
          this._setCss(o, 'border-style', cur.s);
          this._setCss(o, 'border-color', cur.c);
        };
        const wIn = h('input', { type: 'text', value: cur.w, placeholder: 'e.g. 2px' });
        wIn.addEventListener('input', () => commit('w', wIn.value.trim()));
        wIn.addEventListener('change', () => { const v = bareLen(wIn.value); if (v !== wIn.value.trim()) { wIn.value = v; commit('w', v); } });
        const sel = h('select', {}, [['', '(none)'], ['solid', 'solid'], ['dashed', 'dashed'], ['dotted', 'dotted'], ['double', 'double']].map(([x, l]) => h('option', { value: x, selected: cur.s === x }, l)));
        sel.addEventListener('change', () => commit('s', sel.value));
        return h('div', {},
          h('div', { class: 'g2' }, this._row('Border width', spin(wIn, 'px'), helpHint('border-width')), this._row('Border style', sel, helpHint('border-style'))),
          this._row('Border color', this._colorBox(cur.c, (nv) => commit('c', nv)), helpHint('border-color')));
      }
      _blend(o, bg) {
        const L = [['', '(normal)']].concat(['normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge', 'color-burn', 'hard-light', 'soft-light', 'difference', 'exclusion', 'hue', 'saturation', 'color', 'luminosity', 'plus-lighter'].map((x) => [x, x]));
        return this._cssSel(bg ? 'Background layer blending (background-blend-mode)' : 'Blending with the backdrop (mix-blend-mode)', o, bg ? 'background-blend-mode' : 'mix-blend-mode', L);
      }
      _ripple(o) {
        const wrap = h('div', { class: 'f' }, h('label', {}, 'Ripple effect (wave on tap)'));
        const sel = h('select', {}, [['', '(default)'], ['on', 'Show'], ['off', 'Do not show']].map(([v, l]) => h('option', { value: v, selected: (o.ripple || '') === v }, l)));
        sel.addEventListener('change', () => { if (sel.value) o.ripple = sel.value; else delete o.ripple; this._changed(); this._renderSide2(); });
        wrap.append(sel);
        if (o.ripple !== 'off') {
          wrap.append(h('div', { class: 'hint' }, 'Ripple color (empty = default; transparency is set by the alpha slider in the color)'),
            this._colorBox(o.ripple_color || '', (v) => { if (v) o.ripple_color = v; else delete o.ripple_color; this._changed(); }));
        }
        wrap.append(h('div', { class: 'hint' }, 'The ripple is shown only on an object/card with an action (Actions tab). An object with ripple is rendered as a nested card.'));
        return wrap;
      }
      _padding(o) {
        const raw = (o.css.padding || '').trim();
        const parts = raw ? raw.split(/\s+/) : [];
        const ok = parts.length <= 4 && parts.every((p) => /^-?[\d.]+(px)?$/.test(p));
        const wrap = h('div', { class: 'f' }, h('label', {}, 'Content padding'));
        if (!ok) {
          const t = h('input', { type: 'text', value: raw });
          t.addEventListener('input', () => this._setCss(o, 'padding', t.value));
          wrap.append(t, h('div', { class: 'hint' }, 'Custom value – edit the text (e.g. 4px 8px).'), helpHint('padding'));
          return wrap;
        }
        const n = parts.map(parseFloat);
        let v;
        if (n.length === 0) v = [0, 0, 0, 0];
        else if (n.length === 1) v = [n[0], n[0], n[0], n[0]];
        else if (n.length === 2) v = [n[0], n[1], n[0], n[1]];
        else if (n.length === 3) v = [n[0], n[1], n[2], n[1]];
        else v = n;
        const apply = () => this._setCss(o, 'padding', v.every((x) => !x) ? '' : v.map((x) => x + 'px').join(' '));
        const mk = (lab, i) => {
          const inp = h('input', { type: 'number', value: v[i] });
          inp.addEventListener('input', () => { v[i] = inp.value === '' ? 0 : +inp.value; apply(); });
          return h('div', { class: 'mini' }, h('span', {}, lab), inp);
        };
        wrap.append(h('div', { class: 'g5' }, mk('Top', 0), mk('Right', 1), mk('Bottom', 2), mk('Left', 3)), helpHint('padding'));
        return wrap;
      }
      _cssSel(label, obj, prop, opts) {
        const cur = obj.css[prop] || '';
        const s = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: cur === v }, l)));
        s.addEventListener('change', () => this._setCss(obj, prop, s.value));
        return this._row(label, s, helpHint(prop));
      }
      _chk(label, get, set) {
        const c = h('input', { type: 'checkbox', checked: !!get() });
        c.addEventListener('change', () => set(c.checked));
        return h('div', { class: 'f chk' }, c, h('label', {}, label));
      }
      /* "Condition helper" button for fields where a template returns true / false; spec() returns the saved building blocks (or undefined), raw = only the function body without [[[ ]]] */
      _thCond(ent, spec, raw, apply) {
        const TH = window.McdTemplateHelper; if (!TH) return null;
        return h('div', { style: 'margin:0 0 8px' }, h('button', { class: 'tb', title: 'Build the condition (true / false) by clicking – entity state or attribute, comparison with a value…', onclick: () => {
          this._thDlg = TH.open({ parent: this.shadowRoot, hass: this._hass, ...this._thE(ent), spec: spec(), mode: 'bool', raw: !!raw, applyLabel: 'Insert condition',
            onApply: (js, sp) => { this._thDlg = null; apply(js, sp); }, onCancel: () => { this._thDlg = null; } });
        } }, h('ha-icon', { icon: 'mdi:auto-fix' }), 'Condition helper'));
      }
      /* "Help" button: a list of functions (placeholders / variables) of the given object and what they mean */
      _helpBtn(kind) {
        const H = HELP[kind]; if (!H) return null;
        return h('div', { style: 'margin:-2px 0 8px' }, h('button', { class: 'tb', title: 'List of this object\'s functions and what they mean', onclick: () => this._helpDlg(H) }, h('ha-icon', { icon: 'mdi:help-circle-outline' }), 'Help'));
      }
      _helpDlg(H) {
        const dlg = h('dialog', { style: 'padding:0;border:0;margin:auto;max-width:min(680px,96vw);width:100%;max-height:88vh;overflow:auto;border-radius:14px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);box-shadow:0 10px 40px rgba(0,0,0,.4);font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif)' });
        const close = () => { try { dlg.close(); } catch (e) { /* */ } dlg.remove(); };
        const cell = 'padding:6px 8px;vertical-align:top;border-bottom:1px solid var(--divider-color,rgba(127,127,127,.3))';
        dlg.append(h('div', { style: 'padding:16px 20px' },
          h('div', { style: 'font-size:18px;font-weight:600;margin-bottom:6px' }, H.title),
          h('div', { style: 'font-size:13px;opacity:.85;margin-bottom:10px' }, H.intro),
          h('table', { style: 'width:100%;border-collapse:collapse;font-size:13px' }, ...H.rows.map(([k, v]) => h('tr', {}, h('td', { style: cell + ';white-space:nowrap;font-family:monospace;font-weight:600' }, k), h('td', { style: cell }, v)))),
          h('div', { style: 'text-align:right;margin-top:14px' }, h('button', { class: 'tb', onclick: close }, 'Close'))));
        dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
        dlg.addEventListener('close', () => dlg.remove());
        this.shadowRoot.append(dlg); dlg.showModal();
      }
      _area(label, get, set, o = {}) {
        const ta = h('textarea', { value: get() || '', placeholder: o.ph || '' });
        ta.addEventListener('input', () => set(ta.value));
        return this._row(label, ta, o.hint ? h('div', { class: 'hint' }, o.hint) : null);
      }
      _slugId(real, text) {
        let id = String(text || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '');
        if (!id) return real.id;
        if (/^[0-9]/.test(id)) id = 'o_' + id;
        if (id === '_content') id = 'content';
        const taken = (x) => { const f = this._find(x); return !!f && f.o !== real; };
        let out = id, n = 2; while (taken(out)) out = id + '_' + n++;
        return out;
      }
      _setPlacement(real, abs) {
        const g = this._cfg.grid; if (!g) return;
        if (abs) { real.abs = true; this._gridRename(real.id, '.'); if (real.css.left == null && real.css.right == null) real.css.left = '10px'; if (real.css.top == null && real.css.bottom == null) real.css.top = '10px'; }
        else { delete real.abs; if (!g.areas.join(' ').split(/\s+/).includes(real.id)) g.areas.push(real.id); }
        this._changed(); this._renderSide();
      }
      _gridRename(from, to) {
        const g = this._cfg.grid; if (!g || !Array.isArray(g.areas)) return;
        g.areas = g.areas.map((r) => String(r).trim().split(/\s+/).map((t) => (t === from ? to : t)).join(' '));
      }
      _applyId(real, id) {
        if (!id || id === real.id) return;
        this._gridRename(real.id, id);
        real.id = id; this._sel = id; this._emit(); this._renderOverlay(); this._renderSide();
      }
      /* Name and ID: renaming carries over the same ID; the ID can also be edited separately */
      _nameId(o, which) {
        const real = this._o;
        const ro = !!this._st || !real;
        const i = h('input', { type: 'text', value: which === 'name' ? (o.name || '') : o.id, readonly: which === 'id' && ro });
        if (which === 'name') {
          i.addEventListener('input', () => { o.name = i.value; this._emit(); });
          i.addEventListener('change', () => { if (!ro) this._applyId(real, this._slugId(real, i.value)); });
          return this._row('Name (and ID)', i);
        }
        i.addEventListener('change', () => { if (ro) return; const id = this._slugId(real, i.value); if (id === real.id) i.value = real.id; else this._applyId(real, id); });
        return this._row('ID (custom_field key)', i);
      }
      /* button colors by entity state – none by default, added with the "Add state" button */
      _btnStates(b, o, rr, opt) {
        const KEY = (opt && opt.key) || 'states';
        if (!b[KEY] && (b.on_bg || b.on_icon || b.on_color)) {
          b[KEY] = [{ state: 'on', bg: b.on_bg, icon: b.on_icon, color: b.on_color }];
          b[KEY].forEach((e) => Object.keys(e).forEach((k) => { if (!e[k]) delete e[k]; }));
          delete b.on_bg; delete b.on_icon; delete b.on_color;
        }
        const states = Array.isArray(b[KEY]) ? b[KEY] : [];
        const ent = b.entity || this._effEnt(o), dom = (ent || '').split('.')[0];
        const BY = { light: ['on', 'off'], switch: ['on', 'off'], fan: ['on', 'off'], input_boolean: ['on', 'off'], binary_sensor: ['on', 'off'], automation: ['on', 'off'], cover: ['open', 'closed', 'opening', 'closing'],
          lock: ['locked', 'unlocked', 'locking', 'unlocking', 'jammed'], climate: ['off', 'heat', 'cool', 'heat_cool', 'auto', 'dry', 'fan_only'],
          media_player: ['playing', 'paused', 'idle', 'standby', 'on', 'off'], person: ['home', 'not_home'], device_tracker: ['home', 'not_home'],
          alarm_control_panel: ['disarmed', 'armed_home', 'armed_away', 'armed_night', 'arming', 'pending', 'triggered'], vacuum: ['cleaning', 'docked', 'returning', 'idle', 'paused', 'error'] };
        const live = this._hass && this._hass.states && ent && this._hass.states[ent] ? String(this._hass.states[ent].state) : '';
        const opts = [...new Set([...(BY[dom] || ['on', 'off']), '@hover', 'unavailable', 'unknown', ...(live ? [live] : [])])];
        const wrap = h('div', {}, h('div', { class: 'sec' }, (opt && opt.title) || (opt && opt.icon ? 'Icon states (by entity state)' : 'Colors by entity state')));
        if (!states.length) wrap.append(h('div', { class: 'hint' }, 'No state yet. Add an entity state and set its colors.' + (ent ? '' : (opt && opt.icon ? ' (The icon has no entity; states are used once one is set.)' : ' (The button has no entity; states are used once one is set.)'))));
        this._sdOpen = this._sdOpen || new WeakSet();
        states.forEach((sd, j) => {
          const known = opts.includes(sd.state);
          const label = () => 'State: ' + stateLabel(sd);
          const sum = h('span', { style: 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap' }, label());
          const sel = h('select', {}, [...opts.map((v) => h('option', { value: v, selected: sd.state === v }, v === '@hover' ? 'Mouse over button (hover)' : v)), h('option', { value: '__custom', selected: !known }, 'Custom state / template…')]);
          const txt = h('textarea', { spellcheck: 'false', rows: 2, value: known ? '' : (sd.state || ''), placeholder: 'text (e.g. heat) or a template [[[ return entity.attributes.current_temperature > 22 ]]]', style: known ? 'display:none' : 'width:100%;margin:6px 0;font-family:monospace;min-height:48px' });
          const hovHint = h('div', { class: 'hint', style: sd.state === '@hover' ? '' : 'display:none' }, 'Applies while the mouse cursor is over this button (mouse only, not touch). Every satisfied state applies, a later one overrides an earlier one.');
          sel.addEventListener('change', () => { hovHint.style.display = sel.value === '@hover' ? '' : 'none'; });
          const tip = h('div', { class: 'hint', style: known ? 'display:none' : '' }, 'The template must return true for the colors to be applied. Available: entity (state and attributes of the button entity), states, hass, state.');
          sel.addEventListener('change', () => { tip.style.display = sel.value === '__custom' ? '' : 'none'; if (sel.value === '__custom') { txt.style.cssText = 'width:100%;margin:6px 0;font-family:monospace;min-height:48px'; txt.focus(); sd.state = txt.value.trim(); } else { txt.style.display = 'none'; sd.state = sel.value; } sum.textContent = label(); this._changed(); });
          txt.addEventListener('input', () => { sd.state = txt.value.trim(); sum.textContent = label(); this._changed(); });
          const thRow = this._thCond(ent, () => { const TH = window.McdTemplateHelper; return sd.thSpec && sd.state && TH.generate(sd.thSpec, 'bool') === sd.state ? sd.thSpec : undefined; }, false,
            (js, sp) => { sd.state = js; sd.thSpec = sp; sel.value = '__custom'; txt.style.cssText = 'width:100%;margin:6px 0;font-family:monospace;min-height:48px'; txt.value = js; tip.style.display = ''; sum.textContent = label(); this._changed(); });
          const del = h('button', { class: 'tb danger', title: 'Remove state', style: 'padding:2px 6px', onclick: (ev) => { ev.preventDefault(); ev.stopPropagation(); states.splice(j, 1); if (!states.length) delete b[KEY]; this._changed(); rr(); } }, h('ha-icon', { icon: 'mdi:delete' }));
          const col = (lab, k) => this._row(lab, this._colorBox(sd[k] || '', (v) => { if (v) sd[k] = v; else delete sd[k]; this._changed(); }));
          const mvB = (dir, ic, ttl) => h('button', { class: 'tb', title: ttl, style: 'padding:2px 6px', disabled: j + dir < 0 || j + dir >= states.length, onclick: (ev) => { ev.preventDefault(); ev.stopPropagation(); const n = j + dir; if (n < 0 || n >= states.length) return; [states[j], states[n]] = [states[n], states[j]]; this._sdOpen.add(states[n]); this._changed(); rr(); } }, h('ha-icon', { icon: ic }));
          const det = h('details', { class: 'item stt', open: this._sdOpen.has(sd) },
            h('summary', { style: 'display:flex;align-items:center;gap:6px;cursor:pointer' }, sum, mvB(-1, 'mdi:arrow-up', 'Move up (a later state overrides an earlier one)'), mvB(1, 'mdi:arrow-down', 'Move down'), del),
            h('div', { class: 'f' }, h('label', {}, 'Entity state'), sel), txt, tip, hovHint, thRow,
            ...(opt && opt.rows ? opt.rows(sd, col) : opt && opt.icon ? [col('Background', 'bg'), col('Icon color', 'icon'),
              this._txt('Different icon (mdi:…)', () => sd.mdi, (v) => { if (v.trim()) sd.mdi = v.trim(); else delete sd.mdi; this._changed(); }, { ph: 'empty = unchanged' }),
              this._row('Animation', (() => { const sl = h('select', {}, h('option', { value: '' }, '(unchanged)'), h('option', { value: 'none', selected: sd.anim === 'none' }, 'No animation'), ...Object.keys(ANIMS).map((k) => h('option', { value: k, selected: sd.anim === k }, ANIMS[k].label))); sl.addEventListener('change', () => { if (sl.value) sd.anim = sl.value; else delete sd.anim; this._changed(); }); return sl; })())]
              : [col('Background', 'bg'), col('Icon', 'icon'), col('Text', 'color')]));
          det.addEventListener('toggle', () => { if (det.open) this._sdOpen.add(sd); else this._sdOpen.delete(sd); });
          wrap.append(det);
        });
        wrap.append(h('button', { class: 'tb', onclick: () => {
          const used = new Set(states.map((x) => x.state));
          const nsd = { state: opts.find((v) => !used.has(v)) || 'on' }; (b[KEY] = b[KEY] || []).push(nsd); this._sdOpen.add(nsd);
          this._changed(); rr();
        } }, h('ha-icon', { icon: 'mdi:plus' }), 'Add state'));
        return wrap;
      }
      /* view of an object that writes only changes into the state (css + content); reading takes the value from the state, otherwise from the base */
      /* slider state: a working copy of the slider settings (base + state changes); changes from the form are written into the state as a difference from the base */
      _sdDraft(o, sd) {
        this._sdD = this._sdD || new WeakMap(); this._sdP = this._sdP || new WeakMap();
        const K = o.kind, base = o[K] || {}, ov = sd[K] || {};
        let d = this._sdD.get(sd); if (!d) { d = {}; this._sdD.set(sd, d); }
        new Set([...Object.keys(base), ...Object.keys(ov), ...Object.keys(d)]).forEach((k) => {
          const w = k in ov ? (ov[k] === null ? undefined : ov[k]) : base[k];
          if (w === undefined) { delete d[k]; return; }
          if (JSON.stringify(d[k]) !== JSON.stringify(w)) d[k] = JSON.parse(JSON.stringify(w));
        });
        this._sdP.set(sd, JSON.parse(JSON.stringify(d)));
        return d;
      }
      _sdSync(o, sd, d) {
        const K = o.kind, prev = this._sdP.get(sd) || {}, base = o[K] || {}, ov = Object.assign({}, sd[K] || {});
        let ch = false;
        new Set([...Object.keys(prev), ...Object.keys(d)]).forEach((k) => {
          if (JSON.stringify(d[k]) === JSON.stringify(prev[k])) return;
          ch = true;
          /* a cleared field = back to the base; unchecking a turned-on option (checkbox) = it is turned off in the state */
          if (JSON.stringify(d[k]) === JSON.stringify(base[k]) || (d[k] === undefined && base[k] !== true) || (isObj(d[k]) && !Object.keys(d[k]).length && base[k] === undefined)) delete ov[k]; else ov[k] = d[k] === undefined ? null : JSON.parse(JSON.stringify(d[k]));
        });
        if (!ch) return;
        this._sdP.set(sd, JSON.parse(JSON.stringify(d)));
        if (Object.keys(ov).length) sd[K] = ov; else delete sd[K];
      }
      /* in the state of a Select / Lyrics object: font (inherited into the select field and into the lyrics text) */
      _stTextBlocks(o, tg) {
        return [tg('tcolor', 'Text color', this._cssColor('Text color', o, 'color')),
          tg('tfont', 'Font size and weight', h('div', { class: 'g2' }, this._cssTxt('Font size', o, 'font-size', { px: true }),
            this._cssSel('Weight', o, 'font-weight', [['', '(default)'], ['300', 'thin'], ['400', 'normal'], ['600', 'semi-bold'], ['700', 'bold'], ['900', 'extra bold']]))),
          tg('tfam', 'Font family and alignment', h('div', { class: 'g2' }, this._cssSel('Text-align', o, 'text-align', [['', '(default)'], ['left', 'left'], ['center', 'center'], ['right', 'right']]), this._cssTxt('Font', o, 'font-family')))];
      }
      _ostLayer(o, sd) {
        let dr = null;
        if (o.kind === 'slider' || o.kind === 'switch' || o.kind === 'keypad' || o.kind === 'gauge' || o.kind === 'camera') { dr = this._sdDraft(o, sd); (this._sdSyncs = this._sdSyncs || []).push(() => this._sdSync(o, sd, dr)); }
        const TXT = ['mask', 'card', 'text', 'src', 'fit', 'textRot', 'manualH', 'ratio', 'icon', 'icon_size', 'icon_shadow', 'icon_stroke', 'anim', 'anim_dur', 'anim_when', 'thSpec'];
        const base = o.css || {};
        const cssProxy = new Proxy({}, {
          get: (_, k) => ((sd.css && k in sd.css) ? sd.css[k] : base[k]),
          has: (_, k) => !!(sd.css && k in sd.css) || k in base,
          ownKeys: () => [...new Set([...Object.keys(base), ...Object.keys(sd.css || {})])],
          getOwnPropertyDescriptor: (_, k) => { if ((sd.css && k in sd.css) || k in base) return { enumerable: true, configurable: true, writable: true, value: (sd.css && k in sd.css) ? sd.css[k] : base[k] }; },
          set: (_, k, v) => { (sd.css = sd.css || {})[k] = v; return true; },
          deleteProperty: (_, k) => { if (sd.css) { delete sd.css[k]; if (!Object.keys(sd.css).length) delete sd.css; } return true; },
        });
        return new Proxy(o, {
          get: (t, k) => (k === 'css' ? cssProxy : k === '__sd' ? true : k === 'mask' ? sd.mask : (k === o.kind && dr) ? dr : (TXT.includes(k) && k in sd) ? sd[k] : t[k]),
          set: (t, k, v) => { if (k === o.kind && dr) return true; if (TXT.includes(k)) sd[k] = v; else t[k] = v; return true; },
          deleteProperty: (t, k) => { if (TXT.includes(k)) delete sd[k]; else delete t[k]; return true; },
        });
      }
      /* "States" section of the object: each state contains the same sections as the object – only what you change is changed */
      _ostEditor(o) {
        objStates(o);
        this._sdSyncs = [];
        const list = (o.ostates = Array.isArray(o.ostates) ? o.ostates : []);
        const ent = this._effEnt(o), dom = (ent || '').split('.')[0];
        const BY = { light: ['on', 'off'], switch: ['on', 'off'], fan: ['on', 'off'], input_boolean: ['on', 'off'], binary_sensor: ['on', 'off'], automation: ['on', 'off'], cover: ['open', 'closed', 'opening', 'closing'],
          lock: ['locked', 'unlocked', 'locking', 'unlocking', 'jammed'], climate: ['off', 'heat', 'cool', 'heat_cool', 'auto', 'dry', 'fan_only'],
          media_player: ['playing', 'paused', 'idle', 'standby', 'on', 'off'], timer: ['active', 'paused', 'idle'], person: ['home', 'not_home'], device_tracker: ['home', 'not_home'],
          alarm_control_panel: ['disarmed', 'armed_home', 'armed_away', 'armed_night', 'arming', 'pending', 'triggered'], vacuum: ['cleaning', 'docked', 'returning', 'idle', 'paused', 'error'] };
        const live = this._hass && this._hass.states && ent && this._hass.states[ent] ? String(this._hass.states[ent].state) : '';
        const opts = [...new Set([...(BY[dom] || ['on', 'off']), '@hover', 'unavailable', 'unknown', ...(live ? [live] : [])])];
        const wrap = h('div', {}, h('div', { class: 'sec' }, 'Object states (by entity state)'),
          h('div', { class: 'hint', style: 'margin-bottom:6px' }, 'Add a state and change in it what should change in this state (the sections are the same as in the object). Only the difference from the base is stored; return a value to the base by clearing the field. The FIRST state from the top whose condition holds is used – put more specific states (e.g. time-based) above general ones (e.g. active); change the order with the arrows.' + (ent ? '' : ' The object has no entity (not even an inherited one); states are used once one is set.')));
        this._sdOpen = this._sdOpen || new WeakSet();
        const rr = () => this._renderSide();
        list.forEach((sd, j) => {
          const known = opts.includes(sd.state);
          const label = () => 'State: ' + stateLabel(sd);
          const sum = h('span', { style: 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap' }, label());
          const sel = h('select', {}, [...opts.map((v) => h('option', { value: v, selected: sd.state === v }, v === '@hover' ? 'Mouse over object (hover)' : v)), h('option', { value: '__custom', selected: !known }, 'Custom state / template…')]);
          const txt = h('textarea', { spellcheck: 'false', rows: 2, value: known ? '' : (sd.state || ''), placeholder: 'text (e.g. heat) or a template [[[ return entity.attributes.current_temperature > 22 ]]]', style: known ? 'display:none' : 'width:100%;margin:6px 0;font-family:monospace;min-height:48px' });
          const hovHint = h('div', { class: 'hint', style: sd.state === '@hover' ? '' : 'display:none' }, 'Applies while the mouse cursor is over this object (mouse only, not touch). The first satisfied state from the top applies, so put it above entity states if it should take precedence. Set a smooth transition in the object with the “Transition” field.');
          sel.addEventListener('change', () => { hovHint.style.display = sel.value === '@hover' ? '' : 'none'; });
          const tip = h('div', { class: 'hint', style: known ? 'display:none' : '' }, 'The template must return true for the state to be applied. Available: entity, states, hass, state.');
          sel.addEventListener('change', () => { tip.style.display = sel.value === '__custom' ? '' : 'none'; if (sel.value === '__custom') { txt.style.cssText = 'width:100%;margin:6px 0;font-family:monospace;min-height:48px'; txt.focus(); sd.state = txt.value.trim(); } else { txt.style.display = 'none'; sd.state = sel.value; } sum.textContent = label(); this._changed(); });
          txt.addEventListener('input', () => { sd.state = txt.value.trim(); sum.textContent = label(); this._changed(); });
          const thRow = this._thCond(ent, () => { const TH = window.McdTemplateHelper; return sd.thSpec && sd.state && TH.generate(sd.thSpec, 'bool') === sd.state ? sd.thSpec : undefined; }, false,
            (js, sp) => { sd.state = js; sd.thSpec = sp; sel.value = '__custom'; txt.style.cssText = 'width:100%;margin:6px 0;font-family:monospace;min-height:48px'; txt.value = js; tip.style.display = ''; sum.textContent = label(); this._changed(); });
          const del = h('button', { class: 'tb danger', title: 'Remove state', style: 'padding:2px 6px', onclick: (ev) => { ev.preventDefault(); ev.stopPropagation(); list.splice(j, 1); if (!list.length) delete o.ostates; this._changed(); rr(); } }, h('ha-icon', { icon: 'mdi:delete' }));
          const mvS = (dir, ic, ttl) => h('button', { class: 'tb', title: ttl, style: 'padding:2px 6px', disabled: j + dir < 0 || j + dir >= list.length, onclick: (ev) => { ev.preventDefault(); ev.stopPropagation(); const n = j + dir; if (n < 0 || n >= list.length) return; [list[j], list[n]] = [list[n], list[j]]; this._sdOpen.add(list[n]); this._changed(); rr(); } }, h('ha-icon', { icon: ic }));
          const saved = Object.assign({}, this._pos), savedMsg = this._imgMsg;
          const U = (k, v) => { if (v === '' || v == null) delete sd[k]; else sd[k] = v; this._changed(); };
          const sub = this._props(this._ostLayer(o, sd), { state: true, pfx: 's' + j + '_', sd });
          this._pos = saved; this._imgMsg = savedMsg;
          const det = h('details', { class: 'item stt', open: this._sdOpen.has(sd) },
            h('summary', { style: 'display:flex;align-items:center;gap:6px;cursor:pointer' }, sum, mvS(-1, 'mdi:arrow-up', 'Move up (higher states take precedence)'), mvS(1, 'mdi:arrow-down', 'Move down'), del),
            h('div', { class: 'f' }, h('label', {}, 'Entity state'), sel), txt, tip, hovHint, thRow,
            /* hide the object in this state: its space stays (the layout does not move), it cannot be clicked */
            this._chk('Hide the object in this state', () => !!(sd.css && sd.css.visibility === 'hidden'), (v) => { sd.css = sd.css || {}; if (v) { sd.css.visibility = 'hidden'; sd.css['pointer-events'] = 'none'; } else { delete sd.css.visibility; delete sd.css['pointer-events']; if (!Object.keys(sd.css).length) delete sd.css; } this._changed(); this._updateStage(); this._renderSide(); }),
            sd.css && sd.css.visibility === 'hidden' ? null : sub);
          det.addEventListener('toggle', (ev) => { if (ev.target !== det) return; if (det.open) this._sdOpen.add(sd); else this._sdOpen.delete(sd); });
          wrap.append(det);
        });
        wrap.append(h('button', { class: 'tb', onclick: () => {
          const used = new Set(list.map((x) => x.state));
          const nsd = { state: opts.find((v) => !used.has(v)) || 'on' }; list.push(nsd); this._sdOpen.add(nsd);
          this._changed(); rr();
        } }, h('ha-icon', { icon: 'mdi:plus' }), 'Add state'));
        return wrap;
      }
      _buttonsForm(o) {
        const B = (o.buttons = o.buttons || { items: [] });
        const items = (B.items = Array.isArray(B.items) ? B.items : []);
        const set = (k, v) => { if (v === '' || v == null || v === false) delete B[k]; else B[k] = v; this._changed(); };
        const wrap = h('div', {});
        const e = this._effEnt(o);
        const entRow = this._txt('Default entity of the buttons (empty = card / parent object entity)', () => o.entity, (v) => { if (v) o.entity = v; else delete o.entity; this._changed(); }, { list: 'bcd-ent', hint: e ? 'A button without its own entity uses: ' + e : '' });
        const sel = (label, opts, cur, fn) => { const s = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: cur === v }, l))); s.addEventListener('change', () => fn(s.value)); return this._row(label, s); };
        const lay = [h('div', { class: 'g2' },
          sel('Direction', [['', 'Horizontal'], ['v', 'Vertical']], B.vertical ? 'v' : '', (v) => { set('vertical', v === 'v'); }),
          this._txt('Gap between buttons', () => B.gap, (v) => set('gap', v.trim()), { ph: '6px' })),
          h('div', { class: 'g2' },
            sel('Alignment', [['', 'Center'], ['flex-start', 'Start'], ['flex-end', 'End'], ['space-between', 'Space evenly (edges)'], ['space-around', 'Space around'], ['space-evenly', 'Space evenly (equal gaps)']], B.justify || '', (v) => set('justify', v)),
            sel('Icon and text', [['', 'Icon beside text'], ['column', 'Icon above text']], B.content || '', (v) => set('content', v))),
          h('div', { class: 'g2' },
            this._chk('Stretch the buttons over the whole area', () => B.fill !== false, (v) => { if (v) delete B.fill; else B.fill = false; this._changed(); }),
            this._chk('Wrap to the next line', () => B.wrap, (v) => set('wrap', v)))];
        wrap.append(
          this._chk('Pass the clicks of all buttons through to the card below the object', () => o.passClick, (v) => { if (v) o.passClick = true; else delete o.passClick; this._changed(); }),
          h('div', { class: 'hint' }, 'Set the size of the whole object in the Size and position block. The buttons share it according to the settings above; for a button you can also set a custom width and height.'));
        const setB = (b, k, v) => { if (v === '' || v == null) delete b[k]; else b[k] = v; this._changed(); };
        items.forEach((b, i) => {
          b.css = b.css || {};
          const d = h('details', { class: 'item bt', open: this._btnOpen === i });
          d.addEventListener('toggle', () => { if (d.open) this._btnOpen = i; else if (this._btnOpen === i) this._btnOpen = -1; });
          const mini = (ic, title, fn) => { const x = h('button', { class: 'tb', title, style: 'padding:2px 6px' }, h('ha-icon', { icon: ic })); x.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); fn(); }); return x; };
          const move = (dir) => { const j = i + dir; if (j < 0 || j >= items.length) return; [items[i], items[j]] = [items[j], items[i]]; this._btnOpen = j; this._changed(); this._renderSide(); };
          d.append(h('summary', { style: 'display:flex;align-items:center;gap:6px;cursor:pointer' },
            h('ha-icon', { icon: b.icon || 'mdi:help' }), h('span', { style: 'flex:1' }, b.text || 'Button ' + (i + 1)),
            mini('mdi:content-copy', 'Duplicate button', () => { const cp = clone(b); cp.id = 'b' + (items.length + 1); if (cp.text) cp.text = cp.text + ' (copy)'; items.splice(i + 1, 0, cp); this._btnOpen = i + 1; this._changed(); this._renderSide(); }),
            mini('mdi:arrow-up', 'Move up', () => move(-1)), mini('mdi:arrow-down', 'Move down', () => move(1)),
            mini('mdi:delete', 'Remove button', () => { items.splice(i, 1); this._btnOpen = -1; this._changed(); this._renderSide(); })));
          const prev = h('ha-icon', { icon: b.icon || 'mdi:help', style: '--mdc-icon-size:28px' });
          const ii = h('input', { type: 'text', value: b.icon || '', placeholder: 'mdi:lightbulb' });
          ii.addEventListener('input', () => { setB(b, 'icon', ii.value.trim()); prev.setAttribute('icon', ii.value || 'mdi:help'); });
          d.append(h('div', { class: 'grp' }, this._chk('Pass the click through (the button does not react, the click goes to the card below it)', () => b.pass, (v) => { if (v) b.pass = true; else delete b.pass; this._changed(); }),
            this._row('Icon (mdi:…)', h('div', { class: 'inl' }, ii, prev)),
            this._txt('Text', () => b.text, (v) => setB(b, 'text', v), { ph: 'empty = no text' }),
            this._txt('Button entity (empty = default)', () => b.entity, (v) => setB(b, 'entity', v.trim()), { list: 'bcd-ent' }),
            this._cardActions(b, () => { this._btnOpen = i; this._renderSide(); }),
            h('div', { class: 'hint' }, 'Without an added action the button does nothing (the entity is used only for colors by state).')),
            h('div', { class: 'grp' }, h('div', { class: 'r5' }, this._cssTxt('Width', b, 'width', { px: true }), this._cssTxt('Height', b, 'height', { px: true }),
              this._txt('Icon size', () => b.icon_size, (v) => setB(b, 'icon_size', v.trim()), { ph: '22px' }), this._cssTxt('Font size', b, 'font-size', { px: true, nohint: true }),
              this._cssTxt('Corner radius', b, 'border-radius', { px: true, ph: '12px or 50%', hint: '12px | 50% | 0px 10px 0px 10px' }))),
            h('div', { class: 'grp' }, h('div', { class: 'sec' }, 'Button font (empty = as the object)'),
              h('div', { class: 'g2' }, this._cssTxt('Font', b, 'font-family', { ph: 'Roboto, sans-serif' }),
                this._cssSel('Weight', b, 'font-weight', [['', '(default)'], ['300', 'thin'], ['400', 'normal'], ['600', 'semi-bold'], ['700', 'bold'], ['900', 'extra bold']])),
              h('div', { class: 'g3' }, this._cssSel('Style', b, 'font-style', [['', '(default)'], ['normal', 'normal'], ['italic', 'italic']]),
                this._cssSel('Letter case', b, 'text-transform', [['', '(default)'], ['none', 'no change'], ['uppercase', 'UPPERCASE'], ['lowercase', 'lowercase'], ['capitalize', 'Capitalized']]),
                this._cssSel('Line', b, 'text-decoration', [['', '(default)'], ['none', 'none'], ['underline', 'underline'], ['line-through', 'strikethrough']])),
              this._cssTxt('Letter spacing', b, 'letter-spacing', { px: true, ph: '1px' })),
            h('div', { class: 'grp' }, h('div', { class: 'sec' }, 'Outer margin of the button (margin)'),
            h('div', { class: 'r4' }, this._cssTxt('Top', b, 'margin-top', { px: true, ph: '0px' }), this._cssTxt('Bottom', b, 'margin-bottom', { px: true, ph: '0px' }),
              this._cssTxt('Left', b, 'margin-left', { px: true, ph: '0px' }), this._cssTxt('Right', b, 'margin-right', { px: true, ph: '0px' })),
            h('div', { class: 'hint' }, 'Added to the common gap between buttons. Values can be negative.')),
            h('div', { class: 'grp' }, this._cssColor('Background color', b, 'background'),
              this._row('Icon color', this._colorBox(b.icon_color || '', (v) => setB(b, 'icon_color', v))),
              this._cssColor('Text color', b, 'color')),
            h('div', { class: 'grp' }, this._border(b), this._shadow(b)),
            h('div', { class: 'grp' }, this._btnStates(b, o, () => { this._btnOpen = i; this._renderSide(); })));
          wrap.append(d);
        });
        const add = h('button', { class: 'tb', onclick: () => { const n = items.length + 1; items.push(newBtn(n)); this._btnOpen = items.length - 1; this._changed(); this._renderSide(); } }, h('ha-icon', { icon: 'mdi:plus' }), 'Add button');
        wrap.append(add);
        wrap._parts = { ent: entRow, lay };
        return wrap;
      }
      /* ───── countdown: settings (timer.* timer, fill direction) ───── */
      _cdForm(o, s) {
        const d = s.cd, out = [];
        if (!d) return out;
        const U = (k, v) => { if (v === '' || v == null || v === false) delete d[k]; else d[k] = v; this._changed(); };
        const ef = this._effEnt(o) || '', e = d.entity || (/^timer\./.test(ef) ? ef : '');
        const er = this._txt('Timer (timer.* entity)', () => d.entity, (v) => U('entity', v.trim()), { list: 'bcd-timer', ph: e || 'timer.washer' });
        er.querySelector('input').addEventListener('change', () => this._renderSide());
        out.push(er);
        out.push(this._chk('Increases – the fill grows (instead of shrinking)', () => d.up, (v) => U('up', v ? true : '')));
        out.push(this._chk('Reverse direction', () => s.flipped, (v) => { if (v) s.flipped = true; else delete s.flipped; this._changed(); }));
        return out;
      }
      _sliderForm(o) {
        const s = (o.slider = o.slider || {});
        const SD = !!o.__sd; /* editing an object state: the position and box of the object do not change here */
        const FITK = ['arcStart', 'arcEnd', 'arcWidth', 'arcRadius', 'thumbW', 'thumbH', 'thumbIcon'];
        const set = (k, v) => { if (v === '' || v == null || v === false) delete s[k]; else s[k] = v; if (FITK.includes(k) && !this._st && !SD && s.shape === 'arc' && parseFloat(s.arcRadius) > 0) { clearTimeout(this._fitT); this._fitT = setTimeout(() => { if (this._st || s.shape !== 'arc' || !(parseFloat(s.arcRadius) > 0)) return; this._boxForArc(o); this._changed(); }, 500); } this._changed(); };
        this._arcFld = {};
        const pn = (v) => { const x = parseFloat(v); return isNaN(x) ? '' : String(x); };
        /* old label / value in the middle → list of texts */
        if (!s.texts && (s.label || s.centerValue)) {
          const base = {}; if (s.labelFont) base.font = s.labelFont; if (s.labelColor) base.color = s.labelColor; if (s.labelShadow) base.shadow = s.labelShadow;
          const ls = parseFloat(s.labelSize), both = !!(s.centerValue && s.label), arr = [];
          if (s.centerValue) arr.push(Object.assign({}, base, { text: '{value}', size: (ls ? Math.round(ls * 1.9) : 27) + 'px', weight: s.labelWeight || '600' }, both ? { dy: -14 } : {}));
          if (s.label) arr.push(Object.assign({}, base, { text: String(s.label) }, s.labelSize ? { size: s.labelSize } : {}, s.labelWeight ? { weight: s.labelWeight } : {}, both ? { dy: 16 } : {}));
          s.texts = arr;
          ['label', 'centerValue', 'labelFont', 'labelSize', 'labelColor', 'labelWeight', 'labelShadow'].forEach((k) => { delete s[k]; });
          this._changed();
        }
        const e = this._effEnt(o);
        const dom = (e || '').split('.')[0];
        const st = this._hass && this._hass.states && e ? this._hass.states[e] : null;
        let MODES = SL_MODES[dom] || [];
        /* light: offer only what it supports (supported_color_modes) */
        const scm = st && st.attributes && Array.isArray(st.attributes.supported_color_modes) ? st.attributes.supported_color_modes : null;
        if (dom === 'light' && scm) {
          const colorM = ['hs', 'rgb', 'rgbw', 'rgbww', 'xy'];
          MODES = MODES.filter(([id]) => id === 'brightness' ? !(scm.length === 1 && scm[0] === 'onoff')
            : id === 'temperature' ? scm.includes('color_temp') : scm.some((m) => colorM.includes(m)));
        }
        const attrs = st ? Object.keys(st.attributes || {}).filter((k) => typeof st.attributes[k] === 'number' && !/^(min|max|supported|step|hs_|xy_|rgb|color_temp)/.test(k) && k !== 'brightness') : [];
        const wrap = h('div', {}), entP = [], layP = [], extraP = [];
        /* entity + controlled property */
        /* change of the entity or of what the slider controls: the range (Min / Max / Step) is reset – it is loaded from the entity */
        const clrRange = () => { delete s.min; delete s.max; delete s.step; };
        const er = this._txt('Entity (empty = card / parent object entity)', () => o.entity, (v) => { if ((o.entity || '') !== (v || '')) { clrRange(); /* another domain = other controllable properties → "What the slider controls" back to default */ if ((o.entity || '').split('.')[0] !== (v || '').split('.')[0]) { delete s.mode; delete s.attribute; } } if (v) o.entity = v; else delete o.entity; this._changed(); }, { list: 'bcd-ent', hint: e ? 'Controls: ' + e : 'No entity is set – the slider has nothing to control.' });
        er.querySelector('input').addEventListener('input', (ev) => { if (!ev.inputType) this._renderSide(); });
        er.querySelector('input').addEventListener('change', () => this._renderSide());
        if (!s.cd) entP.push(er);
        if (!s.cd && dom === 'sensor') entP.push(h('div', { class: 'hint', style: 'color:var(--primary-color,#03a9f4)' }, 'The entity is a sensor: the slider only displays the value (no thumb, cannot be dragged). Set the range in Min / Max; the unit is taken from the sensor.'));
        const cur = s.attribute ? 'a:' + s.attribute : s.mode ? 'm:' + s.mode : '';
        const opts = [['', 'By entity (default)'], ...MODES.map(([id, l]) => ['m:' + id, l]), ...attrs.map((k) => ['a:' + k, `Attribute: ${k} (${st.attributes[k]})`])];
        if (cur && !opts.some(([v]) => v === cur)) opts.push([cur, cur.slice(2) + ' (custom)']);
        const ms = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: v === cur }, l)));
        ms.addEventListener('change', () => { delete s.mode; delete s.attribute; clrRange(); if (ms.value.startsWith('m:')) s.mode = ms.value.slice(2); else if (ms.value.startsWith('a:')) s.attribute = ms.value.slice(2); this._changed(); this._renderSide(); });
        if (!s.cd && opts.length > 1) entP.push(this._row('What the slider controls', ms, h('div', { class: 'hint' }, st ? 'The menu comes from the entity and its numeric attributes.' : 'Once an entity is set, its controllable properties appear here.')));
        entP.unshift(...this._cdForm(o, s));
        const orient = h('select', {}, [['', 'Horizontal'], ['v', 'Vertical']].map(([v, l]) => h('option', { value: v, selected: (v === 'v') === !!s.vertical }, l)));
        orient.addEventListener('change', () => {
          const vert = orient.value === 'v';
          if (vert !== !!s.vertical && !SD) { const w = o.css.width, hh = o.css.height; if (w && hh) { o.css.width = hh; o.css.height = w; } }
          set('vertical', vert); this._renderSide();
        });
        const arc = s.shape === 'arc';
        const shapeSel = h('select', {}, [['', 'Straight bar (horizontal / vertical)'], ['arc', 'Arc (circle, semicircle, sector)']].map(([v, l]) => h('option', { value: v, selected: (s.shape || '') === v }, l)));
        shapeSel.addEventListener('change', () => {
          if (shapeSel.value === 'arc' && s.vertical) { const w = o.css.width, hh = o.css.height; if (w && hh && !SD) { o.css.width = hh; o.css.height = w; } delete s.vertical; }
          const toArc = shapeSel.value === 'arc' && s.shape !== 'arc';
          set('shape', shapeSel.value);
          if (toArc && !this._st && !SD) this._boxForArc(o);
          this._renderSide();
        });
        layP.push(this._row('Slider shape', shapeSel, h('div', { class: 'hint' }, arc ? 'The value changes by dragging along the perimeter. Without a set radius the circle fits into the object box; with a set radius the box adapts to the arc.' : 'The arc draws a circle or only a part of it (semicircle, ¾ circle…).')));
        if (arc && !this._st && !SD && parseFloat(s.arcRadius) > 0) {
          /* arc with a radius: the box is adapted once right after the object is opened */
          this._fitSeen = this._fitSeen || {};
          if (!this._fitSeen[o.id]) { this._fitSeen[o.id] = 1; setTimeout(() => { if (this._st || s.shape !== 'arc') return; const b = JSON.stringify([o.css.left, o.css.top, o.css.width, o.css.height, s.arcDx, s.arcDy]); this._boxForArc(o); if (b !== JSON.stringify([o.css.left, o.css.top, o.css.width, o.css.height, s.arcDx, s.arcDy])) { this._changed(); this._renderSide(); } }, 0); }
        }
        if (arc) {
          const an = (label, k, ph, unit) => { const w = this._txt(label, () => s[k], (v) => set(k, pn(v)), { ph, spin: true, unit }); this._arcFld[k] = w.querySelector('input'); return w; };
          layP.push(
            h('div', { class: 'g2' }, an('Start (angle)', 'arcStart', '-135', '°'), an('End (angle)', 'arcEnd', '135', '°')),
            h('div', { class: 'hint' }, '0° is at the top and the angle grows clockwise (90° = right, 180° = bottom, 270° = left). The Min value is at the start, Max at the end. The end can be “smaller” than the start (225 → 135 is a ¾ circle).'),
            h('div', { class: 'g2' }, an('Arc thickness', 'arcWidth', '12', 'px'), an('Radius', 'arcRadius', 'auto', 'px')),

            h('div', { class: 'hint' }, 'Empty radius = the circle fits into the object box. With a set radius the object box adapts to the arc. The rotation center (cross) is set separately with the “Center X / Y” fields at the object position.'),
            this._chk('Rounded track ends (background)', () => s.arcCap !== 'butt', (v) => set('arcCap', v ? '' : 'butt')),
            this._chk('Rounded progress ends (fill)', () => (s.progCap || s.arcCap || 'round') !== 'butt', (v) => set('progCap', v ? 'round' : 'butt')),
            this._row('Thumb placement at the end of the fill', (() => { const x = h('select', {}, [['', 'end – leading edge of the thumb at the value'], ['center', 'center – in the middle of the rounded end'], ['start', 'start – at the start of the rounding']].map(([v, l]) => h('option', { value: v, selected: (s.thumbPos || '') === v }, l))); x.addEventListener('change', () => set('thumbPos', x.value)); return x; })()),
            SD ? null : h('button', { class: 'tb', title: 'Turns the object box into a square matching the arc (the box center stays in place)', onclick: () => { this._boxForArc(o); this._changed(); this._renderSide(); } }, h('ha-icon', { icon: 'mdi:fit-to-page-outline' }), 'Fit the box to the arc'));
        } else layP.push(this._row('Orientation', orient, h('div', { class: 'hint' }, 'When the orientation changes, width and height are swapped.')));
        if (!s.cd) layP.push(this._chk('Reverse direction', () => s.flipped, (v) => set('flipped', v)));
        if (!s.cd) extraP.push(this._chk('Inverse value', () => s.inverse, (v) => set('inverse', v)));
        const num2 = (label, k, ph) => this._txt(label, () => s[k], (v) => set(k, v.trim()), { ph });
        /* real values from the entity (by the selected mode / attribute) as defaults in the fields */
        let spec = null;
        try { const C = customElements.get('mcd2-slider'); if (C && e && this._hass) spec = C.prototype._spec.call({ _c: { entity: e, mode: s.mode, attribute: s.attribute }, _hass: this._hass }); } catch (x) { spec = null; }
        const fmt = (n) => (n === undefined || n === null || isNaN(n) ? '' : String(Math.round(n * 1000) / 1000));
        if (!s.cd) extraP.push(h('div', { class: 'g3' }, num2('Min', 'min', spec ? fmt(spec.min) : '0'), num2('Max', 'max', spec ? fmt(spec.max) : '100'), num2('Step', 'step', spec ? fmt(spec.step) : '1')),
          h('div', { class: 'hint' }, spec ? 'Gray values are the actual values from the entity (' + e + '); an empty field = these are used. A custom value overrides them.' : 'Empty field = values from the entity (shown once an entity is set).'));
        /* colors */
        const ct = h('select', {}, [['', 'Automatic (by property)'], ['on', 'Color strip (on)'], ['off', 'Solid track']].map(([v, l]) => h('option', { value: v, selected: (s.colorTrack || '') === v }, l)));
        ct.addEventListener('change', () => { set('colorTrack', ct.value); this._renderSide(); });
        const colored = s.colorTrack === 'on' || (s.colorTrack !== 'off' && !s.attribute && (s.mode === 'rgb' || SL_COLOR_MODES.includes(s.mode)));
        /* color / gradient (the same editor as the object background) for the value s[key] */
        const PNT = (key, label) => {
          const css = new Proxy({}, { get: (t, k) => (k === 'background' ? (s[key] || '') : undefined), set: (t, k, v) => { if (k === 'background') set(key, v); return true; }, deleteProperty: (t, k) => { if (k === 'background') set(key, ''); return true; } });
          return this._background({ css }, true, label);
        };
        /* border: width + style + color (also gradient) – the same look as the border of other objects */
        const BRD = (pre, style) => {
          const wIn = h('input', { type: 'text', value: s[pre + 'W'] || '', placeholder: 'e.g. 2px' });
          wIn.addEventListener('input', () => set(pre + 'W', wIn.value.trim()));
          wIn.addEventListener('change', () => { const v = bareLen(wIn.value); if (v !== wIn.value.trim()) { wIn.value = v; set(pre + 'W', v); } });
          const sel = h('select', {}, [['', '(solid)'], ['solid', 'solid'], ['dashed', 'dashed'], ['dotted', 'dotted'], ['double', 'double']].map(([x, l]) => h('option', { value: x, selected: (s[pre + 'S'] || '') === x }, l)));
          sel.addEventListener('change', () => set(pre + 'S', sel.value));
          return h('div', {}, h('div', { class: 'g2' }, this._row('Border width', spin(wIn, 'px')), style ? this._row('Border style', sel) : null), PNT(pre + 'C', 'Border color'));
        };
        /* an old one-line thumb border (e.g. "2px solid #fff") is converted to width / style / color */
        if (s.thumbBorder && s.thumbBorderW === undefined && s.thumbBorderS === undefined && s.thumbBorderC === undefined) {
          const tk = []; { let d = 0, cur = ''; for (const ch of String(s.thumbBorder)) { if (ch === '(') d++; if (ch === ')') d--; if (/\s/.test(ch) && d === 0) { if (cur) tk.push(cur); cur = ''; } else cur += ch; } if (cur) tk.push(cur); }
          const rest = []; tk.forEach((t) => { if (/^(\d*\.?\d+(px|em|rem)?|thin|medium|thick)$/i.test(t) && s.thumbBorderW === undefined) s.thumbBorderW = t; else if (/^(none|hidden|solid|dashed|dotted|double|groove|ridge|inset|outset)$/i.test(t) && s.thumbBorderS === undefined) s.thumbBorderS = t.toLowerCase(); else rest.push(t); });
          if (rest.length) s.thumbBorderC = rest.join(' ');
          delete s.thumbBorder; this._changed();
        }
        const g1 = h('div', {}, s.cd || SD ? null : this._chk('Pass the clicks through (the slider does not react, the click goes to the card below it)', () => o.passClick, (v) => { if (v) o.passClick = true; else delete o.passClick; this._changed(); }));
        if (!colored) g1.append(PNT('track', 'Track color'));
        g1.append(h('div', { class: 'sec' }, 'Slider border'), BRD('trackBorder', !arc), arc ? h('div', { class: 'hint' }, 'The arc border is drawn as an outline around the strip (always a solid line).') : null);
        /* Progress section: fill color, opacity at zero and a smooth opacity change by value */
        const pN = (label, k, ph, hint) => this._txt(label, () => s[k], (v) => set(k, v.trim()), { ph, hint, spin: true });
        const gP = h('div', {}, colored ? h('div', { class: 'hint' }, 'Color strip – the fill color is not determined.') : PNT('progress', 'Fill color (progress)'),
          pN('Fill opacity at zero value (%)', 'zeroOp', '50', 'At zero only the rounded end around the thumb is drawn; 100 = full color, 0 = invisible.'),
          h('div', { class: 'hint', style: 'font-weight:600;margin:12px 0 2px;color:var(--primary-text-color)' }, 'Fill opacity by value'),
          h('div', { class: 'g2' }, pN('From value', 'opVFrom', 'slider min'), pN('To value', 'opVTo', 'slider max')),
          h('div', { class: 'g2' }, pN('Opacity at the start (%)', 'opFrom', '100'), pN('Opacity at the end (%)', 'opTo', '100')),
          h('div', { class: 'hint' }, 'The fill opacity (visibility) changes smoothly between the given values – e.g. from value 0 to 30 opacity 20 → 100 %. Below “From value” the start opacity applies, above “To value” the end opacity. Empty = the whole slider range.'));
        const T = (label, k, ph, hint) => this._txt(label, () => s[k], (v) => set(k, v.trim()), { ph, hint });
        const C = (label, k) => this._row(label, this._colorBox(s[k] || '', (v) => set(k, v)));
        const sec = (t) => h('div', { class: 'hint', style: 'font-weight:600;margin:12px 0 2px;color:var(--primary-text-color)' }, t);
        const gS = h('div', {}, this._shadow(o, { label: 'Slider shadow (by shape)', get: () => s.shadow || '', set: (v) => set('shadow', v) }));
        const g2 = h('div', {}, PNT('thumb', 'Thumb color'),
          arc ? null : this._txt('Rounding', () => s.radius, (v) => set('radius', v.trim()), { ph: '20px or 50%', spin: true, unit: 'px' }),
          sec('Thumb shape'),
          h('div', { class: 'g2' }, T('Thumb width', 'thumbW', arc ? '22px' : '8px'), T('Thumb height', 'thumbH', arc ? '22px' : '70%')),
          this._txt('Thumb rounding', () => s.thumbRadius, (v) => set('thumbRadius', v.trim()), { ph: '4px or 50%', spin: true, unit: 'px' }),
          sec('Thumb border'), BRD('thumbBorder', true),
          this._shadow(o, { label: 'Thumb shadow', get: () => s.thumbShadow || '', set: (v) => set('thumbShadow', v) }),
          T('Icon in thumb', 'thumbIcon', 'mdi:chevron-right', 'Icon name (e.g. mdi:lightbulb). Empty = no icon; with an icon the thumb is round 28 px by default.' + (arc ? ' A narrow and long thumb (e.g. 6 × 26 px) is rotated like a tick along the radius.' : '')),
          h('div', { class: 'g2' }, C('Icon color', 'iconColor'), T('Icon size', 'iconSize', '18px')),
          null);
        const posOpts = arc ? [['out', 'Outside (around the arc)'], ['in', 'Inside the arc'], ['mid', 'On the strip']] : s.vertical ? [['out', 'Left'], ['in', 'Right'], ['mid', 'In the middle']] : [['out', 'Top'], ['in', 'Bottom'], ['mid', 'In the middle']];
        const gT = h('div', {}, sec('Ticks (scale)'),
          this._chk('Show ticks by Min and Max', () => s.ticks, (v) => { set('ticks', v); this._renderSide(); }),
          s.ticks ? h('div', {},
            this._chk('Small ticks between the large ones', () => !s.tickNoMinor, (v) => { if (v) delete s.tickNoMinor; else s.tickNoMinor = true; this._changed(); }),
            this._row('Tick position', (() => { const x = h('select', {}, posOpts.map(([v, l]) => h('option', { value: v, selected: (s.tickPos || 'out') === v }, l))); x.addEventListener('change', () => set('tickPos', x.value === 'out' ? '' : x.value)); return x; })()),
            T('Large tick step (in value)', 'tickStep', 'auto', 'Value between two large ticks (e.g. 10 for the range 0–100). Small ticks are always halfway between them. Empty = about 10 divisions.'),
            h('div', { class: 'g2', style: 'grid-template-columns:repeat(4,minmax(0,1fr))' },
              this._txt('Large length', () => s.tickLen, (v) => set('tickLen', pn(v)), { ph: '10', spin: true, unit: 'px' }),
              this._txt('Small length', () => s.tickMinorLen, (v) => set('tickMinorLen', pn(v)), { ph: 'half', spin: true, unit: 'px' }),
              this._txt('Large thickness', () => s.tickWidth, (v) => set('tickWidth', pn(v)), { ph: '1.5', spin: true, unit: 'px' }),
              this._txt('Small thickness', () => s.tickMinorWidth, (v) => set('tickMinorWidth', pn(v)), { ph: '70 %', spin: true, unit: 'px' })),
            h('div', { class: 'g2' },
              this._txt('Hide at the start', () => s.tickHideStart, (v) => set('tickHideStart', pn(v)), { ph: '0', spin: true, hint: 'How many ticks to leave out at the start of the scale (large and small ticks count together).' }),
              this._txt('Hide at the end', () => s.tickHideEnd, (v) => set('tickHideEnd', pn(v)), { ph: '0', spin: true, hint: 'How many ticks to leave out at the end of the scale.' })),
            C('Tick color', 'tickColor'),
            this._txt('Distance from the strip', () => s.tickGap, (v) => set('tickGap', pn(v)), { ph: '3', spin: true, unit: 'px' })) : null,
          null);
        /* slider texts: each text has its own content, font, color, shadow and placement within the object */
        this._txOpen = this._txOpen || new Set();
        const WEIGHTS = [['', '(default)'], ['300', 'thin'], ['400', 'normal'], ['600', 'semi-bold'], ['700', 'bold'], ['900', 'extra bold']];
        const textItem = (it, i) => {
          const U = (k, v) => { if (v === '' || v == null) delete it[k]; else it[k] = v; this._changed(); };
          const lab = () => { if (it.name) return it.name; const t = tplResult(it.text, it.thSpec, this._hass, this._cfg.entity); return 'Text ' + (i + 1) + ': ' + (t.length > 28 ? t.slice(0, 28) + '…' : (t || '(empty)')); };
          const sum = h('span', { style: 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap' }, lab());
          const mini = (icon, title, fn, cls) => h('button', { class: 'tb ' + (cls || ''), title, style: 'padding:2px 6px', onclick: (ev) => { ev.preventDefault(); ev.stopPropagation(); fn(); } }, h('ha-icon', { icon }));
          const dup = mini('mdi:content-copy', 'Duplicate text with its settings', () => { const cp = JSON.parse(JSON.stringify(it)); if (cp.name) cp.name += ' (copy)'; s.texts.splice(i + 1, 0, cp); this._txOpen.add(cp); this._changed(); this._renderSide(); });
          const del = mini('mdi:delete', 'Remove text', () => { s.texts.splice(i, 1); if (!s.texts.length) delete s.texts; this._txOpen.delete(it); this._changed(); this._renderSide(); }, 'danger');
          const d = h('details', { class: 'item stt', open: this._txOpen.has(it) }, h('summary', { style: 'display:flex;align-items:center;gap:6px;cursor:pointer' }, sum, dup, del));
          d.addEventListener('toggle', () => { if (d.open) this._txOpen.add(it); else this._txOpen.delete(it); });
          d.append(
            this._txt('Name (header)', () => it.name, (v) => { U('name', v.trim()); sum.textContent = lab(); }, { ph: 'empty = by text' }),
            this._area('Text / [[[ JS template ]]]', () => it.text, (v) => { U('text', v); sum.textContent = lab(); }, { ph: '{value}', hint: 'You can use placeholders (e.g. {value}) as well as the template [[[ return … ]]] – the list is in Help.' }),
            this._helpBtn(s.cd ? 'countdown' : 'slider'),
            window.McdTemplateHelper ? h('div', { style: 'margin:-2px 0 8px' }, h('button', { class: 'tb', title: 'Build the template by clicking – entity state or attribute, rounding, unit, value translation…', onclick: () => {
              const TH = window.McdTemplateHelper;
              const nz = (t) => String(t).replace(/let v = (?:st;|s\.state;(?: \/\* [^*]*\*\/)?)/, 'let v = V;');
              const spec = it.thSpec && it.text && nz(TH.generate(it.thSpec)) === nz(it.text) ? it.thSpec : undefined;
              this._thDlg = TH.open({ parent: this.shadowRoot, hass: this._hass, ...this._thE(this._cfg.entity), spec, applyLabel: 'Insert into text',
                onApply: (js, sp) => { this._thDlg = null; it.text = js; it.thSpec = sp; this._changed(); this._renderSide(); }, onCancel: () => { this._thDlg = null; } });
            } }, h('ha-icon', { icon: 'mdi:auto-fix' }), 'Template helper'), h('div', { class: 'hint' }, 'A template without a selected entity uses the entity of the whole card' + (this._cfg.entity ? ' (' + this._cfg.entity + ')' : '') + ', not the slider entity.')) : null,
            ...(s.cd ? [h('div', { class: 'g2' }, this._txt('Position X', () => it.dx, (v) => U('dx', pn(v)), { ph: '0', spin: true, unit: 'px' }), this._txt('Position Y', () => it.dy, (v) => U('dy', pn(v)), { ph: '0', spin: true, unit: 'px' })), h('div', { class: 'hint' }, 'Offset of the text from its place according to alignment (0 = no offset).'), this._row('Alignment', (() => { const x = h('select', {}, [['', 'Center'], ['left', 'Left'], ['right', 'Right']].map(([v, l]) => h('option', { value: v, selected: (it.align || '') === v }, l))); x.addEventListener('change', () => U('align', x.value)); return x; })(), h('div', { class: 'hint' }, 'Left / right is calculated from the object size: the text aligns to its edge.'))] : [
            h('div', { class: 'g2' }, this._txt(s.cd ? 'X offset from center' : 'X placement', () => it.x, (v) => U('x', v.trim()), { ph: s.cd ? '0' : 'center', spin: !!s.cd, unit: s.cd ? 'px' : undefined }), this._txt(s.cd ? 'Y offset from center' : 'Y placement', () => it.y, (v) => U('y', v.trim()), { ph: s.cd ? '0' : 'center', spin: !!s.cd, unit: s.cd ? 'px' : undefined })),
            h('div', { class: 'hint' }, 'Position of the text center from the top-left corner of the object (e.g. 20, 20px or 50%). Empty = object center (for an arc, the circle center).'),
            h('div', { class: 'g2' }, this._txt('X offset', () => it.dx, (v) => U('dx', pn(v)), { ph: '0', spin: true, unit: 'px' }), this._txt('Y offset', () => it.dy, (v) => U('dy', pn(v)), { ph: '0', spin: true, unit: 'px' }))]),
            h('div', { class: 'g2' }, this._txt('Font', () => it.font, (v) => U('font', v.trim()), { ph: 'Roboto, sans-serif' }), this._txt('Font size', () => it.size, (v) => U('size', v.trim()), { ph: '16px', spin: true, unit: 'px' })),
            h('div', { class: 'g2' }, this._row('Weight', (() => { const x = h('select', {}, WEIGHTS.map(([v, l]) => h('option', { value: v, selected: String(it.weight || '') === v }, l))); x.addEventListener('change', () => U('weight', x.value)); return x; })()),
              this._txt('Rotation', () => it.rotate, (v) => U('rotate', pn(v)), { ph: '0', spin: true, unit: '°' })),
            this._row('Text color', this._colorBox(it.color || '', (v) => U('color', v))),
            ...(s.cd ? [] : [
            this._row('Text background', this._colorBox(it.bg || '', (v) => U('bg', v))),
            this._txt('Background rounding', () => it.radius, (v) => U('radius', v.trim()), { ph: '0', spin: true, unit: 'px' }),
            this._padPair(it, U)
            ]),
            this._shadow(o, { text: true, label: 'Text shadow', get: () => it.shadow || '', set: (v) => U('shadow', v) }),
            this._shadow(o, { label: 'Box shadow', get: () => it.boxShadow || '', set: (v) => U('boxShadow', v) }));
          return d;
        };
        const g3 = h('div', {},
          s.cd ? null : this._txt('Unit for the value ({value})', () => s.unit, (v) => { if (v === '') { delete s.unit; this._changed(); } else set('unit', v); }, { ph: 'e.g. %  (empty = by property)' }),
          ...(s.texts || []).map(textItem),
          h('button', { class: 'tb', onclick: () => { const it = { text: '{value}' }; (s.texts = s.texts || []).push(it); this._txOpen.add(it); this._changed(); this._renderSide(); } }, '+ Add text'),
          null);
        this._acc = this._acc || {};
        const gTx = h('details', { class: 'acc', open: !!this._acc.o_sltexty }, h('summary', {}, 'Texts'), h('div', { class: 'accb' }, g3));
        gTx.addEventListener('toggle', () => { this._acc.o_sltexty = gTx.open; });
        const g4 = h('div', {}, sec('Default look of texts and value when dragging'), h('div', { class: 'hint' }, 'Applies to all texts and to the value bubble when dragging. Each text can override it in its own settings (Texts section).'),
          h('div', { class: 'g2' }, T('Font', 'valFont', 'Roboto, sans-serif'), T('Font size', 'valSize', '12px')),
          h('div', { class: 'g2' }, C('Value color', 'valColor'), C('Value background', 'valBg')),
          h('div', { class: 'g2' }, T('Track rounding', 'valRadius', '8px'), T('Padding', 'valPad', '4px 8px')),
          h('div', { class: 'g2' }, T('Bubble width', 'valW', 'by text'), T('Bubble height', 'valH', 'by text')),
          h('div', { class: 'hint' }, 'With a set width / height the padding is not applied to the bubble – the value is always centered. The padding stays for the slider texts.'),
          this._row('Value weight', (() => { const x = h('select', {}, [['', '(default)'], ['300', 'thin'], ['400', 'normal'], ['600', 'semi-bold'], ['700', 'bold'], ['900', 'extra bold']].map(([v, l]) => h('option', { value: v, selected: (s.valWeight || '') === v }, l))); x.addEventListener('change', () => set('valWeight', x.value)); return x; })()),
          null);
        if (!s.cd) extraP.push(
          this._chk('Fill color by light (colorFromEntity)', () => s.colorFromEntity, (v) => set('colorFromEntity', v)),
          h('div', { class: 'g2' }, this._chk('Show the value when dragging', () => s.showValue, (v) => set('showValue', v)), this._chk('Change the value while dragging', () => s.intermediate, (v) => set('intermediate', v))),
          this._chk('Value in a bubble above the slider (vertical: beside it)', () => s.bubble, (v) => set('bubble', v)),
          this._chk('Scroll by dragging anywhere (touch anywhere on the slider and swipe, also works outside the slider)', () => s.swipe, (v) => { if (v) s.swipe = true; else delete s.swipe; this._changed(); this._renderSide(); }),
          this._chk('Tapping the strip sets the value' + (s.swipe ? ' (not used when scrolling by dragging)' : ''), () => s.allowTapping !== false && !s.swipe, (v) => { if (v) { delete s.allowTapping; delete s.swipe; } else s.allowTapping = false; this._changed(); this._renderSide(); }),
          null);
        wrap._parts = { ent: entP.filter(Boolean), lay: layP.filter(Boolean), main: [g1, gS, gT, g2, g4, gTx, gP], extra: extraP.filter(Boolean) };
        return wrap;
      }
      _cardYaml(o) {
        o = o.__sd ? o : (this._o || o);
        const ta = h('textarea', { class: 'ymlbox', spellcheck: 'false', value: toYaml(o.card || {}).replace(/\n$/, '') });
        const msg = h('div', { class: 'hint' }, 'YAML configuration of the embedded card (e.g. type: custom:paper-buttons-row). Invalid input is not saved.');
        ta.addEventListener('input', () => {
          const t = ta.value;
          try {
            let v; try { v = parseYaml(t); } catch (e1) { v = parseYaml(fixYamlIndent(t)); }
            if (!isObj(v)) throw new Error('an object with the key type is expected');
            ta.classList.remove('bad'); msg.textContent = v.type ? 'Card: ' + v.type : 'Warning: “type” is missing.';
            o.card = v; this._changed();
          } catch (e) { ta.classList.add('bad'); msg.textContent = 'Error: ' + e.message; }
        });
        this._cardTa = ta;
        ta.addEventListener('change', () => { if (!ta.classList.contains('bad')) this._renderSide(); });
        return this._row('Card configuration (YAML)', ta, msg);
      }
      _json(label, get, set, hint) {
        const v = get();
        const ta = h('textarea', { value: v === undefined ? '' : JSON.stringify(v, null, 2) });
        ta.addEventListener('change', () => {
          const t = ta.value.trim();
          if (!t) { ta.classList.remove('bad'); return set(undefined); }
          try { set(JSON.parse(t)); ta.classList.remove('bad'); } catch (e) { ta.classList.add('bad'); }
        });
        return this._row(label, ta, h('div', { class: 'hint' }, hint || 'JSON. Invalid input is not saved.'));
      }
      _shadow(o, opt) {
        const put = (v) => (opt ? opt.set(v) : this._setCss(o, 'box-shadow', v));
        const raw = String(opt ? opt.get() : (o.css['box-shadow'] || '')).trim();
        const re = /^\s*(inset\s+)?(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?\s+([\d.]+)(?:px)?\s+(?:(-?[\d.]+)(?:px)?\s+)?(rgba?\([^)]*\)|#[0-9a-f]{3,8}|[a-z]+)\s*$/i;
        const list = (raw && raw !== 'none' ? splitTop(raw) : []).map((p) => {
          const m = re.exec(p);
          return m ? { inset: !!m[1], x: m[2], y: m[3], b: m[4], s: m[5] || '0', c: m[6] } : null;
        });
        const simple = list.every(Boolean);
        const txt = h('input', { type: 'text', value: raw, placeholder: opt && opt.text ? '0px 1px 3px rgba(0,0,0,0.5)' : '0px 4px 12px 0px rgba(0,0,0,0.35)' });
        txt.addEventListener('input', () => put(txt.value));
        txt.addEventListener('change', () => this._renderSide2());
        const wrap = h('div', { class: 'f' }, h('label', {}, opt && opt.label || 'Shadow (box-shadow)'), txt, helpHint(opt && opt.text ? 'text-shadow' : 'box-shadow'));
        if (!simple) { wrap.append(h('div', { class: 'hint' }, 'Custom shadow notation – edit the text. After editing it into a regular notation, fields for the individual shadows appear.')); return wrap; }
        const apply = () => {
          const v = list.map((st) => (opt && opt.text ? `${opt.inset && st.inset ? 'inset ' : ''}${st.x}px ${st.y}px ${st.b}px ${opt.spread ? st.s + 'px ' : ''}${st.c}` : `${st.inset ? 'inset ' : ''}${st.x}px ${st.y}px ${st.b}px ${st.s}px ${st.c}`)).join(', ');
          txt.value = v; put(v);
        };
        list.forEach((st, idx) => {
          const mk = (lab, key) => {
            const i = h('input', { type: 'number', value: st[key] });
            i.addEventListener('input', () => { st[key] = i.value || '0'; apply(); });
            return h('div', { class: 'mini' }, h('span', {}, lab), i);
          };
          const col = this._colorBox(st.c, (nv) => { st.c = nv || 'rgba(0, 0, 0, 0.35)'; apply(); });
          const ins = h('input', { type: 'checkbox', checked: st.inset });
          ins.addEventListener('change', () => { st.inset = ins.checked; apply(); });
          const del = h('button', { class: 'tb danger', title: 'Remove shadow', onclick: () => { list.splice(idx, 1); apply(); this._renderSide2(); } }, '✕');
          wrap.append(h('div', { class: 'item' },
            h('div', { class: 'inl', style: 'justify-content:space-between' }, h('div', { class: 'sec', style: 'margin:0' }, 'Shadow ' + (idx + 1)), del),
            opt && opt.text && !opt.spread ? h('div', { class: 'g3' }, mk('X', 'x'), mk('Y', 'y'), mk('Blur', 'b')) : h('div', { class: 'g5' }, mk('X', 'x'), mk('Y', 'y'), mk('Blur', 'b'), mk('Spread', 's')),
            h('div', { class: 'hint', style: 'margin-top:6px' }, 'Shadow color'), col,
            opt && opt.text && !opt.inset ? null : h('label', { class: 'inl hint', style: 'margin-top:6px' }, ins, ' inset (inner shadow)')));
        });
        wrap.append(h('button', { class: 'tb', onclick: () => {
          list.push(opt && opt.text ? { inset: false, x: '0', y: '1', b: '3', s: '0', c: 'rgba(0, 0, 0, 0.5)' } : { inset: false, x: '0', y: '4', b: '12', s: '0', c: 'rgba(0, 0, 0, 0.35)' }); apply(); this._renderSide2();
        } }, h('ha-icon', { icon: 'mdi:plus' }), 'Add shadow'));
        return wrap;
      }
      _freeCss(o, skip = STRUCT) {
        const hk = (o.id || '__root') + (this._st || '');
        const pend = (this._pend = this._pend || {});
        const rows = (pend[hk] = pend[hk] || []);
        const box = h('div', {}, h('div', { class: 'sec' }, 'Other CSS properties'));
        const refresh = () => this._renderSide2();
        // existing rows
        Object.keys(o.__ov !== undefined ? o.__ov : o.css).filter((k) => !skip.has(k)).forEach((k) => {
          const x = CSS_HELP[k];
          const isCol = /(^|-)color$|^(fill|stroke)$/.test(k);
          let vi = h('input', { type: 'text', value: o.css[k], placeholder: x ? x.e : 'value', list: x && x.v ? 'bcd-v-' + k : undefined });
          vi.addEventListener('input', () => { o.css[k] = vi.value; this._changed(); });
          if (x && x.v) allOpts(vi);
          if (isCol) vi = this._colorBox(o.css[k] || '', (v) => { o.css[k] = v; this._changed(); });
          const del = h('button', { class: 'tb danger', title: 'Remove', onclick: () => { delete o.css[k]; this._changed(); refresh(); } }, '✕');
          box.append(h('div', { class: 'item' },
            h('div', { class: 'frow2' }, h('code', { class: 'pk' }, k), vi, del),
            x ? h('div', { class: 'hint' }, x.d + ' E.g.: ' + x.e) : h('div', { class: 'hint' }, 'Custom CSS property.')));
        });
        // new (not yet selected) rows
        const used = new Set(Object.keys(o.__ov !== undefined ? o.__ov : o.css));
        const addKey = (row, key) => {
          key = (key || '').trim();
          if (!key) return;
          if (skip.has(key)) { row.msg = `“${key}” has its own field (in the Layout / Appearance / Content tabs, or higher in the card settings).`; return refresh(); }
          if (used.has(key)) { row.msg = `“${key}” is already added.`; return refresh(); }
          o.css[key] = '';
          rows.splice(rows.indexOf(row), 1);
          this._changed(); refresh();
        };
        rows.forEach((row) => {
          const del = h('button', { class: 'tb danger', title: 'Cancel', onclick: () => { rows.splice(rows.indexOf(row), 1); refresh(); } }, '✕');
          let picker;
          if (row.custom) {
            picker = h('input', { type: 'text', placeholder: 'property name (e.g. aspect-ratio)', value: row.k || '' });
            picker.addEventListener('change', () => addKey(row, picker.value));
          } else {
            const dlId = 'bcd-cssp-' + (this._dlN = (this._dlN || 0) + 1);
            const dl = h('datalist', { id: dlId });
            GROUPS.forEach((g) => Object.keys(CSS_HELP)
              .filter((k) => CSS_HELP[k].g === g && !skip.has(k) && !used.has(k))
              .forEach((k) => dl.append(h('option', { value: k, label: `${CSS_HELP[k].s} (${g})` }))));
            picker = h('input', { type: 'text', placeholder: 'search for a property… (e.g. radius, shadow, opacity)', list: dlId, autocomplete: 'off' });
            const known = (v) => CSS_HELP[v] && !skip.has(v) && !used.has(v);
            picker.addEventListener('change', () => { if (known(picker.value.trim())) addKey(row, picker.value); });
            picker.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); addKey(row, picker.value); } });
            row.dl = dl;
            if (!row.seen) { row.seen = true; setTimeout(() => picker.focus(), 0); }
          }
          box.append(h('div', { class: 'item' }, row.dl || '', h('div', { class: 'frow2' }, picker, del),
            h('div', { class: 'hint' }, row.msg || 'Start typing and pick from the list; confirm a custom name with Enter. You enter the value in the next step.')));
        });
        box.append(h('button', { class: 'tb', onclick: () => { rows.push({}); refresh(); } }, h('ha-icon', { icon: 'mdi:plus' }), 'Add CSS property'));
        return box;
      }
      /* the action data helper is in a separate file magic-cards-action.js (same folder); loaded on first open */
      _dataDlg(svc, data0, apply, tgt0) {
        const go = () => {
          const AH = window.McdActionHelper; if (!AH) { alert('The data helper could not be loaded (the file magic-cards-action.js must be in the same folder as magic-cards.js).'); return; }
          const selects = []; walk(this._cfg.objects, (q) => { if (q.kind === 'select') selects.push({ id: q.id, name: q.name || q.id, entity: q.entity || '', pairs: selPairs(q) }); });
          AH.open({ parent: this.shadowRoot, hass: this._hass, service: svc, data: data0, selects, entity: this._effEnt(this._o || this._cfg), target: tgt0, onApply: apply });
        };
        if (window.McdActionHelper) go(); else window.__mcdAhLoad().then(go);
      }
      /* "entity by selection" helper: returns a template [[[ … ]]] with an entity ID by the state of another entity (input_select, select, input_text…) */
      /* ───── shared modal window ───── */
      _modal(maxW) {
        const dlg = h('dialog', { style: `padding:0;border:0;border-radius:14px;max-width:min(${maxW || 760}px,96vw);width:100%;max-height:90vh;overflow:hidden;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);box-shadow:0 10px 40px rgba(0,0,0,.4)` });
        const close = () => { try { dlg.close(); } catch (e) { /* */ } dlg.remove(); };
        dlg.addEventListener('cancel', (e) => { e.stopPropagation(); close(); });
        dlg.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); close(); } });
        /* a click outside the window closes it only when both the mouse press and release happened on the backdrop (selecting text and releasing the mouse outside the window does not close it) */
        let downOnBg = false;
        dlg.addEventListener('pointerdown', (e) => { downOnBg = e.target === dlg; });
        dlg.addEventListener('click', (e) => { if (e.target === dlg && downOnBg) close(); downOnBg = false; });
        const head = (title, icon) => h('div', { style: 'display:flex;align-items:center;gap:8px;padding:12px 16px;border-bottom:1px solid var(--divider-color,#ddd)' },
          icon ? h('ha-icon', { icon }) : null, h('b', { style: 'flex:1;font-size:16px' }, title), h('button', { class: 'tb', title: 'Close', onclick: close }, '✕'));
        this.shadowRoot.append(dlg);
        return { dlg, close, head, show: () => dlg.showModal() };
      }
      async _helpLoad(M) {
        if (window.MagicCardsHelp) return true;
        if (M) M.dlg.replaceChildren(M.head('Loading…'), h('div', { style: 'padding:16px' }, 'Loading guide…'));
        const ok = window.__mcdHelpLoad ? await window.__mcdHelpLoad() : false;
        if (!ok && M) M.dlg.replaceChildren(M.head('Help'), h('div', { style: 'padding:16px' }, 'The file magic-cards-help.js could not be loaded. Check that it is in the same folder as magic-cards.js.'));
        return ok;
      }
      /* ───── help: chapters chosen by what you are editing ───── */
      async _helpDlg(topicId) {
        const M = this._modal(820); M.show();
        if (!await this._helpLoad(M)) return;
        const H = window.MagicCardsHelp, T = H.topics;
        if (!topicId) {
          const o = this._mode === 'design' && this._o;
          const k = o && T.find((t) => t.kinds && t.kinds.includes(o.kind));
          topicId = k ? k.id : this._mode === 'card' ? 'card' : hasViews(this._cfg) ? 'views' : 'start';
        }
        let cur = T.find((t) => t.id === topicId) || T[0];
        const side = h('div', { style: 'width:210px;flex:none;overflow:auto;border-right:1px solid var(--divider-color,#ddd);padding:8px 0' });
        const body = h('div', { class: 'mc-help', style: 'flex:1;overflow:auto;padding:4px 20px 20px;line-height:1.5;font-size:14px' });
        const draw = () => {
          side.replaceChildren(); let g = '';
          T.forEach((t) => {
            if (t.group !== g) { g = t.group; side.append(h('div', { style: 'padding:10px 14px 4px;font-size:11px;text-transform:uppercase;letter-spacing:.06em;opacity:.6' }, g)); }
            side.append(h('div', { style: `padding:6px 14px;cursor:pointer;font-size:13px;${t === cur ? 'background:rgba(3,169,244,.14);color:var(--primary-color,#03a9f4);font-weight:600' : ''}`, onclick: () => { cur = t; draw(); } }, t.title));
          });
          body.innerHTML = `<h2 style="margin:14px 0 8px;font-size:19px">${cur.title}</h2>` + cur.html;
          body.scrollTop = 0;
        };
        const st = h('style', {}, '.mc-help code{background:rgba(127,127,127,.15);padding:1px 5px;border-radius:4px;font-size:12.5px}.mc-help li{margin:4px 0}.mc-help ul{padding-left:20px}');
        M.dlg.replaceChildren(st, M.head('Help – Magic Cards', 'mdi:help-circle-outline'),
          h('div', { style: 'display:flex;height:min(70vh,620px)' }, side, body),
          h('div', { style: 'padding:8px 16px;border-top:1px solid var(--divider-color,#ddd);display:flex;gap:8px;align-items:center' },
            h('span', { class: 'hint', style: 'flex:1;margin:0' }, 'Help v' + H.version + ' · the same content is also in the web manual (docs on GitHub).'),
            h('button', { class: 'tb', onclick: () => { M.close(); this._libDlg('mine'); } }, h('ha-icon', { icon: 'mdi:storefront-outline' }), 'Library')));
        draw();
      }
      /* ───── template library: My / Import / Export (magic-cards-library.js) ───── */
      async _libDlg(tab, arg) {
        if (!window.MagicCardsLibrary) {
          const M = this._modal(520); M.show();
          M.dlg.replaceChildren(M.head('Template library', 'mdi:storefront-outline'), h('div', { style: 'padding:16px' }, 'Loading library…'));
          const ok = window.__mcdLibLoad ? await window.__mcdLibLoad() : false;
          if (!ok) { M.dlg.replaceChildren(M.head('Template library', 'mdi:storefront-outline'), h('div', { style: 'padding:16px' }, 'The file magic-cards-library.js could not be loaded. Check that it is in the same folder as magic-cards.js.')); return; }
          M.close();
        }
        window.MagicCardsLibrary.open(this, { h, clone, walk, isObj, normalize, mergeView, hasViews, gridOn, KIND_LABEL, thEff, VERSION: '2.9.134' }, tab || 'mine', arg || '');
      }
      _exDlg() { return this._libDlg('examples'); }
      _dynEntDlg(cur, apply) {
        let sp = null; const mm = /\/\*dyn:([\s\S]*?)\*\//.exec(String(cur || '')); if (mm) { try { sp = JSON.parse(mm[1]); } catch (e) { sp = null; } }
        const ids = Object.keys((this._hass && this._hass.states) || {}).sort();
        const sel0 = ids.find((x) => /^input_select\./.test(x)) || '';
        /* a new dynamic entity starts empty; a saved one is loaded from the template */
        sp = Object.assign({ kind: 'ent', src: '', oid: '', mode: 'map', map: [], pfx: 'media_player.', def: '' }, sp || {});
        /* Select objects without an entity on this card */
        const sels = []; walk(this._cfg.objects, (q) => { if (q.kind === 'select' && !q.entity) sels.push(q); });
        const selObj = () => sels.find((q) => q.id === sp.oid);
        const opts = () => { if (sp.kind === 'sel') { const q = selObj(); return q ? selPairs(q).map((p) => p[0]) : []; } const st = this._hass && this._hass.states && this._hass.states[sp.src]; return st && st.attributes && Array.isArray(st.attributes.options) ? st.attributes.options.map(String) : []; };
        const gen = () => {
          const J = (v) => JSON.stringify(v), meta = '/*dyn:' + JSON.stringify(sp).replace(/\*\//g, '* /') + '*/';
          const head = sp.kind === 'sel' ? `const s = String((window.__mcdSel || {})[${J(sp.oid)}] ?? '').trim();` : `const s = String(states[${J(sp.src)}]?.state ?? '').trim();`;
          let ret;
          if (sp.mode === 'direct') ret = `return s.includes('.') && states[s] ? s : ${J(sp.def || '')};`;
          else if (sp.mode === 'prefix') ret = `return s && !['unknown', 'unavailable'].includes(s) ? ${J(sp.pfx || '')} + s : ${J(sp.def || '')};`;
          else {
            const M = {}; (sp.map || []).forEach(([a, b]) => { if (String(a).trim() !== '' && String(b).trim() !== '') M[String(a).trim()] = String(b).trim(); });
            /* for a Select object the value can also be written by its displayed name */
            const q = sp.kind === 'sel' ? selObj() : null, N = {}; if (q) selPairs(q).forEach(([v, n]) => { if (n !== v) N[v] = n; });
            ret = Object.keys(N).length ? `const M = ${J(M)}, N = ${J(N)}; return M[s] || M[N[s]] || ${J(sp.def || '')};` : `const M = ${J(M)}; return M[s] || ${J(sp.def || '')};`;
          }
          return `[[[ ${meta} ${head} ${ret} ]]]`;
        };
        const dlg = h('dialog', { style: 'padding:0;border:0;border-radius:14px;max-width:min(640px,96vw);width:100%;max-height:90vh;overflow:auto;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);box-shadow:0 10px 40px rgba(0,0,0,.4)' });
        const body = h('div', { style: 'padding:14px 16px' });
        const close = () => { try { dlg.close(); } catch (e) { /* */ } dlg.remove(); };
        const out = h('div', { class: 'hint', style: 'font-size:14px;margin-top:10px' });
        const upd = () => { const t = gen(); out.textContent = 'Currently used: ' + (dynEval(t, this._hass) || '(no entity)'); };
        const inp = (val, ph, fn, list) => { const x = h('input', { type: 'text', value: val || '', placeholder: ph || '', list: list || null, style: 'width:100%;box-sizing:border-box' }); x.addEventListener('input', () => { fn(x.value.trim()); upd(); }); x.addEventListener('change', () => { fn(x.value.trim()); upd(); }); return x; };
        const draw = () => {
          const rows = [];
          if (sp.mode === 'map') {
            sp.map.forEach((p, i) => rows.push(h('div', { style: 'display:grid;grid-template-columns:1fr auto 1.4fr auto;gap:6px;align-items:center;margin:4px 0' },
              inp(p[0], 'value (e.g. Living room)', (v) => { p[0] = v; }), h('span', {}, '→'), inp(p[1], 'entity (e.g. media_player.living_room)', (v) => { p[1] = v; }, 'bcd-ent'),
              h('button', { class: 'tb danger', onclick: () => { sp.map.splice(i, 1); draw(); } }, '✕'))));
            rows.push(h('div', { class: 'inl', style: 'gap:6px;margin-top:4px' }, h('button', { class: 'tb', onclick: () => { sp.map.push(['', '']); draw(); } }, h('ha-icon', { icon: 'mdi:plus' }), 'Add row'),
              opts().length ? h('button', { class: 'tb', title: 'Fill in rows from the options of the selected entity / Select object', onclick: () => { const have = new Set(sp.map.map((p) => p[0])); opts().forEach((v) => { if (!have.has(v)) sp.map.push([v, '']); }); draw(); } }, 'Load entity options') : null));
          } else if (sp.mode === 'prefix') rows.push(this._row('Text before state', inp(sp.pfx, 'media_player.', (v) => { sp.pfx = v; })), h('div', { class: 'hint' }, 'E.g. the state “living_room” + “media_player.” = media_player.living_room.'));
          else rows.push(h('div', { class: 'hint' }, sp.kind === 'sel' ? 'The values in the Select are directly entity IDs (Name=media_player.…).' : 'The entity options are directly entity IDs (e.g. an input_select with the options media_player.living_room, media_player.kitchen).'));
          const modeSel = h('select', { style: 'width:100%' }, [['map', 'Translate the value to an entity (table)'], ['direct', 'The state is the entity ID itself'], ['prefix', 'Fill in text before state']].map(([v, l]) => h('option', { value: v, selected: sp.mode === v }, l)));
          modeSel.addEventListener('change', () => { sp.mode = modeSel.value; if (sp.mode === 'map' && !sp.map.length) sp.map = opts().map((v) => [v, '']); draw(); });
          const srcIn = inp(sp.src, 'e.g. input_select.player', (v) => { sp.src = v; }, 'bcd-ent'); srcIn.addEventListener('change', () => draw());
          const kindSel = h('select', { style: 'width:100%' }, h('option', { value: 'ent', selected: sp.kind !== 'sel' }, 'entity state in Home Assistant (e.g. input_select)'), h('option', { value: 'sel', selected: sp.kind === 'sel' }, 'of the Select object on this card (without an entity)'));
          kindSel.addEventListener('change', () => { sp.kind = kindSel.value; if (sp.kind === 'sel') { if (!sp.oid && sels[0]) sp.oid = sels[0].id; sp.mode = 'direct'; } sp.map = []; if (sp.mode === 'map') sp.map = opts().map((v) => [v, '']); draw(); });
          const oSel = h('select', { style: 'width:100%' }, sels.length ? sels.map((q) => h('option', { value: q.id, selected: q.id === sp.oid }, (q.name || q.id) + ' (' + q.id + ')')) : h('option', { value: '' }, '(there is no Select without an entity on the card)'));
          oSel.addEventListener('change', () => { sp.oid = oSel.value; draw(); });
          const selHint = sp.kind === 'sel' ? h('div', { class: 'hint' }, 'In the Select write the options as Name=entity, e.g. “Living room=media_player.speaker_2” – the name is shown and the value is directly the entity (the “State is directly the entity ID” method). The selection is remembered in this browser / device.' + (selObj() ? ' Currently selected: ' + (SEL_STORE[sp.oid] || '(nothing)') : '')) : null;
          body.replaceChildren(...[h('h3', { style: 'margin:0 0 4px;font-size:17px;font-weight:500' }, 'Entity by selection'),
            h('div', { class: 'hint', style: 'margin-bottom:10px' }, 'The object will not have a fixed entity – it uses the one determined by the state of another entity. E.g. one player control for multiple speakers according to an input_select. The card switches by itself when the selection changes.'),
            this._row('The entity is determined by', kindSel), sp.kind === 'sel' ? this._row('Select object', oSel) : this._row('By entity state', srcIn), selHint, this._row('Method', modeSel), ...rows,
            this._row('If nothing matches, use the entity', inp(sp.def, 'empty = none', (v) => { sp.def = v; }, 'bcd-ent')), out,
            h('div', { class: 'inl', style: 'justify-content:flex-end;gap:8px;margin-top:14px' },
              cur && DYN_RE.test(cur) ? h('button', { class: 'tb danger', style: 'margin-right:auto', onclick: () => { close(); apply(sp.def || ''); } }, 'Cancel the dynamic entity') : null,
              h('button', { class: 'tb', onclick: close }, 'Cancel'), h('button', { class: 'tb', style: 'background:var(--primary-color,#03a9f4);color:#fff;border-color:transparent', onclick: () => { const t = gen(); close(); apply(t); } }, 'Use'))].filter(Boolean));
          upd();
        };
        dlg.append(h('style', {}, 'dialog::backdrop{background:rgba(0,0,0,.5)}'), body);
        dlg.addEventListener('cancel', (e) => { e.stopPropagation(); close(); }); dlg.addEventListener('keydown', (e) => e.stopPropagation());
        this.shadowRoot.append(dlg); draw(); dlg.showModal();
      }
      /* entity for the template helper: the dynamic entity is not written into the template (the template uses "entity" = the currently selected one), the preview shows the current one */
      _thE(e) { const raw = String(e || ''); const dyn = DYN_RE.test(raw); return { cardEntity: dyn ? dynEval(raw, this._hass) : raw, dynEnt: dyn }; }
      _effEnt(o, raw) {
        if (o === this._cfg) return !raw && DYN_RE.test(this._cfg.entity || '') ? dynEval(this._cfg.entity, this._hass) : (this._cfg.entity || '');
        if (o && o.kind === 'slider' && o.slider && o.slider.cd && o.slider.cd.entity) return o.slider.cd.entity; /* countdown: states by timer */
        let cur = o;
        while (cur) {
          if (cur.entity) return !raw && DYN_RE.test(cur.entity) ? dynEval(cur.entity, this._hass) : cur.entity;
          const f = this._find(cur.id); cur = f && f.parent;
        }
        return !raw && DYN_RE.test(this._cfg.entity || '') ? dynEval(this._cfg.entity, this._hass) : (this._cfg.entity || '');
      }
      /* Settings of the built-in popup (size, position, animation, background, closing, access) – stored in the card's popup_cfg */
      _popupSettings(C0) {
        const box = h('details', { class: 'item', style: 'margin-top:6px;padding:4px 8px' }, h('summary', { style: 'cursor:pointer;font-weight:500;padding:6px 0' }, 'Popup settings'));
        if (this._popOpen) box.open = true;
        box.addEventListener('toggle', () => { this._popOpen = box.open; });
        if (!customElements.get('magic-cards-popup-editor')) { box.append(h('div', { class: 'hint' }, 'The popup editor is still loading – open the editor again in a moment.')); return box; }
        const ed = document.createElement('magic-cards-popup-editor');
        ed.setAttribute('embedded', '');
        if (this._hass) ed.hass = this._hass;
        ed.setConfig(clone(C0.popup_cfg || {}));
        ed.embeddedCard = clone(C0);
        ed.addEventListener('config-changed', (e) => {
          e.stopPropagation();
          const c = e.detail && e.detail.config;
          if (c && Object.keys(c).length) C0.popup_cfg = clone(c); else delete C0.popup_cfg;
          this._changed();
          ed.embeddedCard = clone(C0);
        });
        this._popEd = ed;
        box.append(h('div', { class: 'hint', style: 'margin-bottom:6px' }, 'Window size: if you do not enter the width and height, they are taken from the card. The window content is always this card.'), ed);
        return box;
      }
      _actionEd(label, o, key) {
        const a = o[key] || {};
        const wrap = h('div', { class: 'item' }, h('div', { class: 'sec' }, label));
        const sel = h('select', {}, ACTIONS.map((x) => h('option', { value: x, selected: (a.action || '') === x }, ACTION_LBL[x])));
        sel.addEventListener('change', () => { if (!sel.value) delete o[key]; else { o[key] = { action: sel.value }; if (sel.value === 'magic-keypad') o[key].key = '1'; } this._changed(); this._renderSide2(); });
        wrap.append(this._row('Action', sel));
        const act = a.action || '';
        if (act === 'navigate') wrap.append(this._txt('Path', () => a.navigation_path, (v) => { o[key].navigation_path = v; this._changed(); }, { ph: '/lovelace/0' }));
        if (act === 'url') wrap.append(this._txt('URL', () => a.url_path, (v) => { o[key].url_path = v; this._changed(); }));
        if (act === 'magic-keypad') {
          const ks = h('select', {}, [...'1234567890'.split('').map((d) => [d, 'Digit ' + d]), ['back', 'Backspace'], ['clear', 'Clear'], ['enter', 'Enter (confirm)']].map(([v, l]) => h('option', { value: v, selected: (a.key || '1') === v }, l)));
          ks.addEventListener('change', () => { o[key].key = ks.value; this._changed(); });
          wrap.append(this._row('Key', ks), h('div', { class: 'hint' }, 'Builds your own keypad from ordinary objects. The entered code is shown in a text object with the template [[[ return keypad.dots ]]]. What “Enter” does is set in the Card tab, section “Keypad”; while the card is locked, “Enter” checks the PIN.'));
        }
        if (act === 'magic-lock') wrap.append(h('div', { class: 'hint' }, 'Locks the card at once (the card lock must be set up with a PIN in the Card tab, section “Card lock”).'));
        if (act === 'magic-page') {
          const vs = (this._full && hasViews(this._full) ? this._full.views : (hasViews(this._cfg) ? this._cfg.views : []));
          const ps = h('select', {}, [['next', 'Next view'], ['prev', 'Previous view'], ...vs.map((v) => [v.id, 'View: ' + (v.name || v.id)])].map(([v, l]) => h('option', { value: v, selected: (a.page || 'next') === v }, l)));
          ps.addEventListener('change', () => { if (ps.value === 'next') delete o[key].page; else o[key].page = ps.value; this._changed(); });
          wrap.append(this._row('Switch to', ps), vs.length ? null : h('div', { class: 'hint' }, 'The card has no other views yet – add them with the “+ View” button at the top of the editor.'));
        }
        if (act === 'magic-popup') {
          const MP = window.MagicCardsPopup;
          const names = ((MP && MP.names && MP.names()) || []).slice();
          const mine = this._cfg.popup ? String(this._cfg.popup_name || this._cfg.title || '') : '';
          if (mine && !names.includes(mine)) names.push(mine);
          if (a.popup && !names.includes(a.popup)) names.push(a.popup);
          names.sort((x, y) => x.localeCompare(y));
          const pp = h('select', {}, [h('option', { value: '', selected: !a.popup }, '— pick a popup —'), ...names.map((n) => h('option', { value: n, selected: a.popup === n }, n))]);
          pp.addEventListener('change', () => { if (pp.value) o[key].popup = pp.value; else delete o[key].popup; this._changed(); });
          wrap.append(this._row('Popup', pp, h('div', { class: 'hint' }, names.length ? 'List of cards that have “This card is a popup” turned on. A card you have not yet opened on this device appears in the list after saving.' : 'No popup yet. Create one: in another Magic Cards card turn on “This card is a popup”.')));
          wrap.append(this._txt('Open on view (optional)', () => a.page, (v) => { if (v.trim()) o[key].page = v.trim(); else delete o[key].page; this._changed(); }, { ph: 'popup view id; empty = main view' }));
          wrap.append(this._row('Window position (optional)', (() => { const POS = [['', 'from the popup settings'], ['center', 'center'], ['top', 'top'], ['bottom', 'bottom'], ['left', 'left'], ['right', 'right'], ['top-left', 'top left'], ['top-right', 'top right'], ['bottom-left', 'bottom left'], ['bottom-right', 'bottom right'], ['pointer', 'at the tap position']]; const ps = h('select', {}, POS.map(([v, l]) => h('option', { value: v, selected: (a.position || '') === v }, l))); ps.addEventListener('change', () => { if (ps.value) o[key].position = ps.value; else delete o[key].position; this._changed(); }); return ps; })()));
          wrap.append(h('div', { class: 'g2' },
            this._txt('X offset (px)', () => a.offset_x, (v) => { const x = parseFloat(String(v).replace(',', '.')); if (isNaN(x)) delete o[key].offset_x; else o[key].offset_x = x; this._changed(); }, { ph: 'from the popup', spin: true, unit: 'px' }),
            this._txt('Y offset (px)', () => a.offset_y, (v) => { const x = parseFloat(String(v).replace(',', '.')); if (isNaN(x)) delete o[key].offset_y; else o[key].offset_y = x; this._changed(); }, { ph: 'from the popup', spin: true, unit: 'px' })));
          wrap.append(this._txt('Close after (s)', () => a.auto_close, (v) => { const x = parseFloat(String(v).replace(',', '.')); if (isNaN(x)) delete o[key].auto_close; else o[key].auto_close = x; this._changed(); }, { ph: 'from the popup settings; 0 = do not close', spin: true, unit: 's', hint: 'Time after which the popup closes itself. The position, offset and time are sent to the popup on every open and override its own settings.' }));
          if (MP && MP.scan) MP.scan().then(() => { if (!pp.isConnected) return; const have = new Set([...pp.options].map((x) => x.value)); (MP.names() || []).forEach((n) => { if (!have.has(n)) pp.append(h('option', { value: n }, n)); }); }).catch(() => {});
        }
        if (act === 'perform-action') {
          const te = a.target && a.target.entity_id;
          const tgt = Array.isArray(te) ? te[0] : te;
          const own = this._effEnt(o);
          const eff = tgt || own;
          const dom = (eff || '').split('.')[0];
          /* searchable list of all services (the entity domain on top) */
          const flat = []; servicesFor(this._hass, '').slice().sort((x, y) => (x[0] === dom ? 0 : x[0] === 'homeassistant' ? 1 : 2) - (y[0] === dom ? 0 : y[0] === 'homeassistant' ? 1 : 2) || x[0].localeCompare(y[0]))
            .forEach(([d, list]) => list.forEach(([id, l]) => flat.push([id, l.includes(' — ') ? l.split(' — ').slice(1).join(' — ') : ''])));
          const known = new Set(flat.map((x) => x[0]));
          const dl = h('datalist', { id: 'bcd-svc-' + key }, flat.map(([id, nm]) => h('option', { value: id, label: nm })));
          const si = h('input', { type: 'text', value: a.perform_action || '', list: 'bcd-svc-' + key, placeholder: 'e.g. light.turn_on – start typing (domain, service name…)' });
          allOpts(si);
          let last = a.perform_action || '';
          si.addEventListener('input', () => { const v = si.value.trim(); if (v) o[key].perform_action = v; else delete o[key].perform_action; this._changed(); });
          si.addEventListener('change', () => {
            const v = si.value.trim();
            if (known.has(v) && v !== last) { const d = sampleFor(this._hass, v); if (Object.keys(d).length) o[key].data = d; else delete o[key].data; last = v; this._changed(); this._renderSide2(); } else last = v;
          });
          wrap.append(dl, this._row('Service (' + flat.length + ' available, search by domain and name)', si,
            h('div', { class: 'hint' }, 'Picking a service fills in sample data, which you then edit in the Data field.' + (dom ? ' Services of the domain “' + dom + '” and homeassistant are on top.' : ''))));
          wrap.append(this._json('Data', () => a.data, (v) => { if (v === undefined) delete o[key].data; else o[key].data = v; this._changed(); }),
            h('button', { class: 'tb', style: 'margin:-4px 0 8px', onclick: () => this._dataDlg(o[key].perform_action || '', o[key].data, (d, sv, tg) => { if (sv) o[key].perform_action = sv; if (d && Object.keys(d).length) o[key].data = d; else delete o[key].data; if (tg) o[key].target = tg; else delete o[key].target; this._changed(); this._renderSide2(); }, o[key].target) },
              h('ha-icon', { icon: 'mdi:auto-fix' }), 'Action helper (service and data)'));
          if (a.target && Object.keys(a.target).some((k) => k !== 'entity_id')) {
            wrap.append(this._json('Target (advanced)', () => a.target, (v) => { if (v === undefined) delete o[key].target; else o[key].target = v; this._changed(); },
              'Empty = the entity of the object/card is used.'));
          } else {
            const i = h('input', { type: 'text', value: tgt || '', list: 'bcd-ent', placeholder: own ? 'empty = ' + own : 'empty = card entity' });
            allOpts(i);
            i.addEventListener('input', () => { const v = i.value.trim(); if (v) o[key].target = { entity_id: v }; else delete o[key].target; this._changed(); });
            i.addEventListener('change', () => this._renderSide2());
            const x = h('button', { class: 'tb danger', title: 'Clear target' }, '✕');
            x.addEventListener('mousedown', (e) => { e.preventDefault(); i._clear(); this._renderSide2(); });
            wrap.append(this._row('Target entity (optional)', h('div', { class: 'inl' }, i, x),
              h('div', { class: 'hint' }, 'Empty = the service runs on the entity of the object/card' + (own ? ' (' + own + ')' : '') + '. Fill in for another entity.')));
          }
        }
        return wrap;
      }

      /* ── skladanie UI ── */
      _build() { const rs = this._scrollSave(); this._build0(); rs(); }
      _build0() {
        this._built = true; this._pos = {};
        if ((window.__mcEditState || '') !== (this._st || '')) { window.__mcEditState = this._st || ''; window.dispatchEvent(new CustomEvent('mc-edit-state', { detail: this._st || '' })); }
        { const F = this._full || this._cfg, ct = F.theme_base ? (this._th || F.theme_base) : ''; if ((window.__mcEditTheme || '') !== ct) { window.__mcEditTheme = ct; window.dispatchEvent(new CustomEvent('mc-edit-theme', { detail: ct })); } }
        if (this._st && !(this._cfg.state_defs || []).some((d) => d.id === this._st)) this._st = '';
        const root = this.shadowRoot;
        this._dlEnt = h('datalist', { id: 'bcd-ent' });
        this._dlTmr = h('datalist', { id: 'bcd-timer' });
        this._fillEntities();
        const dlVals = Object.keys(CSS_HELP).filter((k) => CSS_HELP[k].v).map((k) => h('datalist', { id: 'bcd-v-' + k }, CSS_HELP[k].v.map((v) => h('option', { value: v }))));
        const modes = h('div', { class: 'nav' }, ...[['card', 'mdi:cog', 'Card'], ['design', 'mdi:pencil-ruler', 'Design']].map(([k, ic, l]) =>
          h('button', { class: 'mode' + (this._mode === k ? ' on' : ''), onclick: () => { this._mode = k; this._build(); } }, h('ha-icon', { icon: ic }), l)),
          h('button', { class: 'mode', style: 'flex:0 0 auto', title: 'My templates, import and export of objects and cards (.json files)', onclick: () => this._libDlg('mine') }, h('ha-icon', { icon: 'mdi:storefront-outline' }), 'Library'),
          h('button', { class: 'mode', style: 'flex:0 0 auto', title: 'Guide to what you are currently editing', onclick: () => this._helpDlg() }, h('ha-icon', { icon: 'mdi:help-circle-outline' }), 'Help'),
          ...([(() => { const L = { narrow: 'Preview: narrow', normal: 'Preview: regular' }; const b = h('button', { class: 'mode', style: 'flex:0 0 auto', title: 'Width of the card preview in the Home Assistant window: narrow (2/3 of the regular width, the editor is wider) or regular (half / half). The preview directly in the editor (canvas) is not affected.' }, h('ha-icon', { icon: 'mdi:page-layout-sidebar-right' }), L[this._prevMode()]); this._pvBtn = b; b.style.display = this._hostDlg() ? '' : 'none';
            b.addEventListener('click', () => { const o = ['narrow', 'normal'], n = o[(o.indexOf(this._prevMode()) + 1) % 2]; try { localStorage.setItem('mcd-prev', n); } catch (e) { /* */ } this._applyPrev(); this._fitPrev(); b.lastChild.textContent = L[n]; }); return b; })()]));
        /* card as a popup: hidden on the dashboard, opened by magic-cards-popup (content "Magic Cards card") */
        const C0 = this._cfg;
        const pop = h('div', { class: 'item', style: 'margin-bottom:8px;padding:8px 12px' },
          this._chk('This card is a popup (opened by the “Open popup” action or a service)', () => !!C0.popup, (v) => { if (v) { C0.popup = true; if (!C0.popup_name) C0.popup_name = C0.title || 'Popup ' + Math.random().toString(36).slice(2, 6); } else { delete C0.popup; delete C0.popup_name; } this._changed(); this._build(); }),
          C0.popup ? this._txt('Popup name', () => C0.popup_name, (v) => { if (v.trim()) C0.popup_name = v.trim(); else delete C0.popup_name; this._changed(); }, { ph: 'e.g. Light detail', hint: 'You find it under this name in the “Open popup” action (and in the magic_cards_popup.open service, parameter id). The name must be unique.' }) : null,
          C0.popup ? this._chk('Hide the card on the dashboard (it is shown only as a popup)', () => C0.popup_hide !== false, (v) => { if (v) delete C0.popup_hide; else C0.popup_hide = false; this._changed(); }) : null,
          C0.popup ? this._popupSettings(C0) : null);
        const body = h('div', {});
        if (this._mode === 'design') this._buildDesign(body);
        if (this._mode === 'card') this._buildCard(body);
        const noteBox = this._note && this._mode !== 'yaml' ? h('div', { class: 'item' }, h('div', { class: 'inl', style: 'justify-content:space-between;align-items:flex-start' },
          h('div', { class: 'hint', style: 'white-space:pre-wrap;opacity:1' }, this._note.join('\n')),
          h('button', { class: 'tb', title: 'Hide', onclick: () => { this._note = null; this._build(); } }, '✕'))) : null;
        { const stb = this._stBar(); if (stb) modes.append(h('div', { class: 'navgap' }), stb); }
        { const lyb = this._layBar(); if (lyb) modes.append(h('div', { class: 'navgap' }), lyb); }
        { const thb = this._thBar(); if (thb) modes.append(h('div', { class: 'navgap' }), thb); } /* the state preview is also in the left column, below the buttons with a gap */
        root.replaceChildren(h('style', { textContent: ED_CSS }), this._dlEnt, this._dlTmr, ...dlVals, h('div', { class: 'shell' }, modes, h('div', { class: 'shellmain' }, ...(this._mode === 'card' && this._st ? [] : [pop, this._viewBar()]), ...[window.__mcdThFail && !window.McdTemplateHelper ? h('div', { class: 'hint', style: 'color:var(--error-color);margin-bottom:8px' }, 'The file magic-cards-template.js is missing in the card folder – the template helper is not available.') : null, noteBox].filter(Boolean), body)));
        this._fillEntities(); this._thPaint();
        if (this._mode === 'design') { this._applyStage(); this._renderOverlay(); this._renderSide(); }
      }

      _buildDesign(body) {
        this._selBtns = [];
        const tb = h('div', { class: 'bar' },
          [...Object.keys(KIND_LABEL).filter((k) => k !== 'circle').map((k) => [KIND_LABEL[k], h('button', { class: 'tb', onclick: () => this._add(k) }, h('ha-icon', { icon: KIND_ICON[k] }), '+ ' + KIND_LABEL[k])]), ['Countdown', h('button', { class: 'tb', onclick: () => this._add('slider', 'countdown') }, h('ha-icon', { icon: 'mdi:timer-sand' }), '+ Countdown')]].sort((a, b) => a[0].localeCompare(b[0])).map((x) => x[1]));
        this._undoB = h('button', { class: 'tb', title: 'Undo (Ctrl+Z)', onclick: () => this._undo() }, h('ha-icon', { icon: 'mdi:undo' }));
        this._redoB = h('button', { class: 'tb', title: 'Redo (Ctrl+Y)', onclick: () => this._redo() }, h('ha-icon', { icon: 'mdi:redo' }));
        this._rec(); this._histBtns();
        const tb2 = h('div', { class: 'bar' },
          this._undoB, this._redoB,
          h('button', { class: 'tb', title: 'Export the selected objects (or the whole card) as a .json template for sharing', onclick: () => this._libDlg('export', (this._ms && this._ms.size > 1) || this._sel ? 'selection' : 'card') }, h('ha-icon', { icon: 'mdi:export-variant' }), 'Export'),
          h('label', { class: 'hint', style: 'display:flex;align-items:center;gap:4px' }, h('input', { type: 'checkbox', checked: this._asChild, onchange: (e) => { this._asChild = e.target.checked; } }), 'add to selected'),
          (() => { const s = h('select', { style: 'width:auto', title: 'Zoom' }, [0.5, 0.75, 1, 1.5, 2].map((z) => h('option', { value: z, selected: this._zoom === z }, Math.round(z * 100) + ' %')));
            s.addEventListener('change', () => { this._zoom = +s.value; this._applyStage(); this._renderOverlay(); }); return s; })(),
          (() => {
            const s = h('select', { style: 'width:auto', title: 'Preview on device: width of the space for the card on the dashboard (approximate). Stored only in this browser, does not change the card.' },
              DEVICES.map(([k, l, w]) => h('option', { value: k, selected: (this._dev || '') === k }, (k ? '📱 ' : '') + l + (w && !/px\)/.test(l) ? ' (' + w + ' px)' : ''))));
            s.addEventListener('change', () => {
              this._dev = s.value; try { localStorage.setItem('mcd-dev', this._dev); } catch (e) { /* */ }
              if (this._pwIn) { this._pwIn.disabled = !!this._dev || !!this._layW() || (!!this._cfg.width && !isRelDim(this._cfg.width)); this._pwIn.value = this._dev || this._layW() ? this._pw() : (this._cfg.preview_width || ''); }
              this._updateStage();
            });
            return s;
          })(),
          (() => {
            const i = h('input', { type: 'number', min: 40, style: 'width:78px', placeholder: '360', value: this._dev || this._layW() ? this._pw() : (this._cfg.preview_width || ''),
              title: 'Preview width in the editor (px). Used when the card width is empty (the card then has 100 % of the column width in the dashboard). Set it to the width of your column.' });
            i.disabled = !!this._dev || !!this._layW() || (!!this._cfg.width && !isRelDim(this._cfg.width));
            i.addEventListener('change', () => { const v = parseFloat(i.value); if (v > 0) this._cfg.preview_width = v; else delete this._cfg.preview_width; this._changed(); this._updateStage(); });
            this._pwIn = i;
            return h('label', { class: 'hint', style: 'display:flex;align-items:center;gap:4px' }, 'preview width', i);
          })(),
          (() => {
            const i = h('input', { type: 'number', min: 40, style: 'width:78px', placeholder: '200', value: this._cfg.preview_height || '',
              title: 'Preview height in the editor (px). Used when the card height is in % – the card then has this relative height of its parent in the dashboard.' });
            i.disabled = !isRelDim(this._cfg.height);
            i.addEventListener('change', () => { const v = parseFloat(i.value); if (v > 0) this._cfg.preview_height = v; else delete this._cfg.preview_height; this._changed(); this._updateStage(); });
            this._phIn = i;
            return h('label', { class: 'hint', style: 'display:flex;align-items:center;gap:4px' }, 'preview height', i);
          })(),
          (() => {
            const msg = h('span', { class: 'hint' }), b = h('button', { class: 'tb', title: 'Reads the actual size of this card on the dashboard (behind the editor window) and sets it as the preview size so the canvas matches the real card.', onclick: () => { msg.textContent = this._measureReal(); } }, h('ha-icon', { icon: 'mdi:ruler' }), 'size from dashboard');
            return h('span', { style: 'display:flex;align-items:center;gap:6px;flex-wrap:wrap' }, b, msg);
          })(),
          h('label', { class: 'hint', style: 'display:flex;align-items:center;gap:4px', title: 'Shows the cells of the card grid as dashed lines on the canvas (in grid mode)' }, h('input', { type: 'checkbox', checked: this._glOn(), onchange: (e) => { try { localStorage.setItem('mcd-gl', e.target.checked ? '1' : '0'); } catch (x) { /* */ } this._renderOverlay(); } }), 'grid lines'),
          (() => { const s = h('select', { style: 'width:auto', title: 'Grid' }, [1, 5, 10, 20].map((g) => h('option', { value: g, selected: this._grid === g }, 'grid ' + g + 'px')));
            s.addEventListener('change', () => { this._grid = +s.value; }); return s; })());
        this._prev = document.createElement('magic-cards');
        this._prev._noPopupHide = true; /* in the editor the popup card is drawn normally */
        this._prev.setConfig(this._pcfg());
        if (this._hass) this._prev.hass = this._hass;
        this._prevHost = h('div', { class: 'prev' }, this._prev);
        this._ov = h('div', { class: 'ov' });
        
        this._stage = h('div', { class: 'stage' }, this._prevHost, this._ov);
        this._zw = h('div', { class: 'zoomwrap' }, this._stage);
        this._cw = h('div', { class: 'canvaswrap', tabindex: '0' }, this._zw);
        this._cw.addEventListener('keydown', (e) => this._key(e));
        /* click / drag anywhere on the empty canvas (also outside the card): clears the selection or draws a selection rectangle */
        this._cw.addEventListener('pointerdown', (e) => {
          if (e.button !== 0) return;
          const t = e.composedPath && e.composedPath()[0];
          if (t && t.closest && t.closest('.bx')) return;
          if (e.target === this._cw && (e.offsetX > this._cw.clientWidth || e.offsetY > this._cw.clientHeight)) return; /* slider / handle for changing the height */
          e.preventDefault(); try { this._cw.focus({ preventScroll: true }); } catch (er) { /* */ }
          this._marquee(e);
        });
        try { const v = parseFloat(localStorage.getItem('bcd-canvas-h')); if (v > 60) this._cwH = v; } catch (e) { /* no storage */ }
        if (typeof ResizeObserver === 'function') new ResizeObserver(() => {
          const hh = this._cw.offsetHeight;
          if (!hh || this._cwAuto == null || Math.abs(hh - this._cwAuto) < 3) return;
          this._cwH = hh; this._cwAuto = hh;
          try { localStorage.setItem('bcd-canvas-h', String(Math.round(hh))); } catch (e) { /* no storage */ }
        }).observe(this._cw);
        this._side = h('div', {});
        body.append(tb, tb2, this._cw, h('div', { class: 'hint', style: 'margin:2px 0 6px' }, 'Fine nudge: select an object and use the arrows (1 px, Shift = 10 px, Alt = 0.5 px). Shift/Ctrl+click or dragging a rectangle over the empty canvas selects multiple objects (they move together). Ctrl+D duplicates, Ctrl+C / Ctrl+V copies and pastes a layer, Delete removes an object, locked layers do not move.'), this._side);
      }

      _nudge(o, d) {
        if (this._gon() && !o.abs && this._cfg.objects.some((x) => x.id === o.id)) return; /* in a grid the position is determined by the cell, not by coordinates */
        /* parent size (for values in %) */
        let pw = 0, ph = 0;
        try { const el = this._prev._cur.shadowRoot.getElementById(o.id), P = el && el.offsetParent; if (P) { pw = P.clientWidth; ph = P.clientHeight; } } catch (er) { /* no preview */ }
        const css = o.css;
        const mv = (a, b, delta, size) => {
          const useB = css[a] == null && css[b] != null, prop = useB ? b : a, sg = useB ? -1 : 1;
          const cur = String(css[prop] == null ? '0' : css[prop]).trim();
          if (/%$/.test(cur)) { if (!size) return; css[prop] = Math.round((parseFloat(cur) + sg * delta / size * 100) * 100) / 100 + '%'; }
          else css[prop] = Math.round((num(cur) + sg * delta) * 100) / 100 + 'px';
        };
        if (d[0]) mv('left', 'right', d[0], pw);
        if (d[1]) mv('top', 'bottom', d[1], ph);
      }
      _key(e) {
        const step = e.shiftKey ? 10 : e.altKey ? 0.5 : 1;
        const d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
        if (this._ms.size > 1) { /* multiple selected objects */
          if (e.key === 'Escape') { e.preventDefault(); return this._select(null); }
          if ((e.ctrlKey || e.metaKey) && (e.key === 'd' || e.key === 'D')) { e.preventDefault(); return this._dupMulti(); }
          if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'C')) { e.preventDefault(); return this._copy(); }
          if ((e.ctrlKey || e.metaKey) && (e.key === 'v' || e.key === 'V')) { e.preventDefault(); return this._paste('after'); }
          if ((e.ctrlKey || e.metaKey) && (e.key === 'g' || e.key === 'G')) { e.preventDefault(); return this._groupMulti(); }
          if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); return this._delMulti(); }
          if (!d) return;
          e.preventDefault();
          this._multiTargets().forEach((x) => this._nudge(x, d));
          this._changed(); return;
        }
        const o = this._layer(this._o); if (!o) return;
        if ((e.ctrlKey || e.metaKey) && (e.key === 'd' || e.key === 'D')) { e.preventDefault(); return this._dup(); }
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'g' || e.key === 'G')) { e.preventDefault(); return this._ungroup(); }
        if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'C')) { e.preventDefault(); return this._copy(); }
        if ((e.ctrlKey || e.metaKey) && (e.key === 'v' || e.key === 'V')) { e.preventDefault(); return this._paste('after'); }
        if (this._isLocked(this._sel)) return;
        if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); return this._del(); }
        if (!d) return;
        e.preventDefault();
        this._nudge(o, d);
        this._syncPos(); this._changed();
      }
      _delMulti() {
        if (this._st) return;
        const ids = [...this._ms].filter((id) => !this._isLocked(id) && this._find(id));
        ids.forEach((id) => { const f = this._find(id); if (!f) return; if (this._pk) delete this._pk[id]; f.list.splice(f.i, 1); if (this._cfg.grid && !f.parent) this._gridRename(id, '.'); if (f.parent && !f.parent.children.length) delete f.parent.children; });
        this._ms = new Set(); this._sel = null; this._emit(); this._build(); try { this._cw.focus({ preventScroll: true }); } catch (er) { /* */ }
      }
      /* Ctrl+G: the selected objects (with position and size in px, in the same list) are put into a new group with a free layout */
      _groupMulti() {
        if (this._st) return;
        const set = this._ms, px = (v) => v != null && /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim());
        const fs = [...set].map((id) => this._find(id)).filter((f) => f && !this._isLocked(f.o.id) && !this._hasSelAncestor(f.o.id, set));
        const fail = (m) => { this._note = [m]; this._build(); };
        if (fs.length < 2) return fail('Select at least two objects (Shift/Ctrl+click) to group them.');
        if (fs.some((f) => f.list !== fs[0].list)) return fail('Objects can be grouped only when they are on the same level (all on the card, or all inside the same group).');
        if (fs.some((f) => !['left', 'top', 'width', 'height'].every((k) => px((f.o.css || {})[k])))) return fail('Only objects with a position and size in px can be grouped (not in %, anchored right/bottom or placed by a flow group).');
        if (fs.some((f) => (f.o.view || '') !== (fs[0].o.view || ''))) return fail('The objects are on different card views.');
        const par = fs[0].parent; if (par && (par.group || {}).dir !== 'free') return fail('Objects inside a row/column group cannot be grouped.');
        const R = fs.map((f) => ({ f, l: num(f.o.css.left), t: num(f.o.css.top), w: num(f.o.css.width), h: num(f.o.css.height) }));
        const L = Math.min(...R.map((r) => r.l)), T = Math.min(...R.map((r) => r.t)), Rr = Math.max(...R.map((r) => r.l + r.w)), B = Math.max(...R.map((r) => r.t + r.h));
        const g = newObj(this._cfg, 'group'); g.name = 'Group'; g.group = { dir: 'free' };
        g.css = Object.assign({}, g.css, { left: L + 'px', top: T + 'px', width: (Rr - L) + 'px', height: (B - T) + 'px' });
        if (fs[0].o.view) g.view = fs[0].o.view;
        const roles = new Set(fs.map((f) => f.o.lockrole || '')); if (roles.size === 1 && fs[0].o.lockrole) g.lockrole = fs[0].o.lockrole;
        const list = fs[0].list, pos = Math.max(...fs.map((f) => f.i)), idx = fs.map((f) => f.i).sort((a, b) => a - b);
        const kids = idx.map((i) => list[i]);
        kids.forEach((o) => { o.css.left = (num(o.css.left) - L) + 'px'; o.css.top = (num(o.css.top) - T) + 'px'; delete o.view; delete o.lockrole; delete o.abs; });
        g.children = kids;
        const before = idx.filter((i) => i < pos).length;
        kids.forEach((o) => list.splice(list.indexOf(o), 1));
        list.splice(pos - before, 0, g);
        if (this._cfg.grid && !par) g.abs = true;
        this._emit(); this._select(g.id); this._build(); try { this._cw.focus({ preventScroll: true }); } catch (er) { /* */ }
      }
      /* Ctrl+Shift+G: dissolves a group with a free layout – the objects stay in their places */
      _ungroup() {
        if (this._st) return;
        const f = this._find(this._sel); if (!f || f.o.kind !== 'group' || this._isLocked(f.o.id)) return;
        const g = f.o, px = (v) => v == null || v === '' || /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim());
        if ((g.group || {}).dir !== 'free' || !px(g.css.left) || !px(g.css.top)) { this._note = ['Only a group with free layout and a position in px can be ungrouped.']; this._build(); return; }
        const L = num(g.css.left), T = num(g.css.top), kids = g.children || [];
        kids.forEach((o) => { o.css = o.css || {}; o.css.left = (num(o.css.left) + L) + 'px'; o.css.top = (num(o.css.top) + T) + 'px'; if (g.view) o.view = g.view; if (g.abs) o.abs = true; });
        if (g.lockrole && !f.parent) kids.forEach((o) => { o.lockrole = g.lockrole; });
        f.list.splice(f.i, 1, ...kids);
        this._emit(); this._setMulti(kids.map((o) => o.id)); this._build(); try { this._cw.focus({ preventScroll: true }); } catch (er) { /* */ }
      }
      _dupMulti() {
        if (this._st) return;
        const set = this._ms, created = [];
        [...set].filter((id) => this._find(id) && !this._hasSelAncestor(id, set)).forEach((id) => {
          const f = this._find(id); const c = clone(f.o); walk([c], (x) => { delete x.locked; });
          this._reid(c); c.name = (c.name || '') + ' (copy)';
          f.list.splice(f.i + 1, 0, c); created.push(c.id);
          if (gridOn(this._cfg) && !f.parent) this._absNew(c);
        });
        this._emit(); this._build(); if (created.length) this._setMulti(created); try { this._cw.focus({ preventScroll: true }); } catch (er) { /* */ }
      }
      /* alignment of the selected objects (only those with a position in px) */
      _alignMulti(mode) {
        const ob = this._multiTargets().filter((o) => o.css.left != null && o.css.top != null && o.css.width != null && o.css.height != null && [o.css.left, o.css.top, o.css.width, o.css.height].every((v) => /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim())));
        if (ob.length < 2) { this._note = ['Objects with a position and size in px can be aligned (not in % or anchored right/bottom).']; this._build(); return; }
        const R = ob.map((o) => ({ o, l: num(o.css.left), t: num(o.css.top), w: num(o.css.width), h: num(o.css.height) }));
        const L = Math.min(...R.map((r) => r.l)), Rr = Math.max(...R.map((r) => r.l + r.w)), T = Math.min(...R.map((r) => r.t)), B = Math.max(...R.map((r) => r.t + r.h));
        R.forEach((r) => {
          if (mode === 'l') r.o.css.left = L + 'px'; else if (mode === 'r') r.o.css.left = (Rr - r.w) + 'px'; else if (mode === 'c') r.o.css.left = Math.round((L + Rr) / 2 - r.w / 2) + 'px';
          else if (mode === 't') r.o.css.top = T + 'px'; else if (mode === 'b') r.o.css.top = (B - r.h) + 'px'; else if (mode === 'm') r.o.css.top = Math.round((T + B) / 2 - r.h / 2) + 'px';
        });
        this._changed();
      }
      /* object in the card state preview: the position and size are stored for the current state */
      _objStatePos(real) {
        const o = this._layer(real);
        const ov = (real.states && real.states[this._st] && real.states[this._st].css) || {};
        const changed = ['left', 'top', 'width', 'height', 'right', 'bottom'].filter((k) => k in ov);
        return h('div', { class: 'props' }, h('div', { class: 'sec' }, 'Object “' + (real.name || real.id) + '“'),
          h('div', { class: 'hint', style: 'margin-bottom:8px' }, 'You change the object position and size by dragging on the canvas, with the arrows or here. It applies only in this state; the base and the other states stay as they were.'),
          h('div', { class: 'g2' }, this._cssTxt('X (left)', o, 'left', { px: true, pos: true, nohint: true }), this._cssTxt('Y (top)', o, 'top', { px: true, pos: true, nohint: true })),
          h('div', { class: 'g2' }, this._cssTxt('Width', o, 'width', { px: true, pos: true, nohint: true }), this._cssTxt('Height', o, 'height', { px: true, pos: true, nohint: true })),
          h('div', { class: 'g2' }, this._anchorTxt('X (right)', o, 'right', 'left'), this._anchorTxt('Y (bottom)', o, 'bottom', 'top')));
      }
      _multiPanel() {
        const n = this._ms.size;
        const al = (icon, title, m) => h('button', { class: 'tb', title, onclick: () => this._alignMulti(m) }, h('ha-icon', { icon }));
        return h('div', { class: 'f' },
          h('div', { class: 'sec' }, 'Selected objects: ' + n),
          h('div', { class: 'hint', style: 'margin:4px 0 8px' }, 'Drag any of them and all move. The arrows move them by 1 px (Shift = 10 px). Shift/Ctrl+click adds or removes an object, Ctrl+G puts them into a group, Esc clears the selection. Size and properties are edited one at a time.'),
          h('div', { class: 'hint' }, 'Align:'),
          h('div', { style: 'display:flex;gap:4px;flex-wrap:wrap;margin:4px 0 8px' },
            al('mdi:align-horizontal-left', 'Align left', 'l'), al('mdi:align-horizontal-center', 'Align center (horizontal)', 'c'), al('mdi:align-horizontal-right', 'Align right', 'r'),
            al('mdi:align-vertical-top', 'Align top', 't'), al('mdi:align-vertical-center', 'Align middle (vertical)', 'm'), al('mdi:align-vertical-bottom', 'Align bottom', 'b')),
          h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap' },
            this._st ? null : h('button', { class: 'tb', title: 'Ctrl+G', onclick: () => this._groupMulti() }, h('ha-icon', { icon: 'mdi:group' }), 'Group'),
            this._st ? null : h('button', { class: 'tb', onclick: () => this._dupMulti() }, h('ha-icon', { icon: 'mdi:content-duplicate' }), 'Duplicate'),
            this._st ? null : h('button', { class: 'tb danger', onclick: () => this._delMulti() }, h('ha-icon', { icon: 'mdi:delete' }), 'Delete'),
            h('button', { class: 'tb', onclick: () => this._select(null) }, 'Clear selection')));
      }

      _applyStage() {
        if (!this._stage) return;
        /* in a state the card size can differ from the base (width/height in the state changes) */
        const so = (this._st && this._cfg.states && this._cfg.states[this._st] && this._cfg.states[this._st].css) || {};
        const pxv = (v) => (v != null && /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim()) ? num(v) : null);
        const W = pxv(so.width) || this._cw0(), z = this._zoom;
        let H = pxv(so.height) || this._ch0();
        /* without a set height the card grows with the grid content – the canvas stretches with it (the real card height is measured) */
        if (!pxv(so.height) && (this._cfg.height == null || String(this._cfg.height).trim() === '' || String(this._cfg.height).trim() === 'auto') && gridOn(this._cfg)) {
          H = Math.max(H, this._ph());
          const pe = this._prev && this._prev._cur, nat = pe && pe.offsetHeight ? pe.offsetHeight : 0;
          if (nat > H) H = nat;
          if (Math.abs((this._autoH || 0) - H) > 0.5) { this._autoH = H; requestAnimationFrame(() => this._applyStage && this._applyStage()); }
        }
        const dv = DEVICES.find((x) => x[0] === this._dev && x[2]), DW = dv ? dv[2] : 0;
        this._zw.style.width = Math.max(W, DW) * z + 'px'; this._zw.style.height = H * z + 'px';
        /* device preview: dashed column = space for the card; a card with a fixed width larger than the column is highlighted */
        if (!this._devCol) { this._devCol = h('div', { class: 'devcol' }, h('span', {}), h('i', {})); }
        if (DW) {
          const over = W > DW + 0.5;
          this._devCol.className = 'devcol' + (over ? ' over' : '');
          Object.assign(this._devCol.style, { width: DW * z + 'px', height: H * z + 'px', display: '' });
          this._devCol.lastChild.style.width = over ? (W - DW) * z + 'px' : '0';
          this._devCol.firstChild.textContent = dv[1] + ' · ' + DW + ' px' + (over ? ' – card (' + Math.round(W) + ' px) does not fit' : '');
          if (this._devCol.parentNode !== this._zw) this._zw.append(this._devCol);
        } else this._devCol.style.display = 'none';
        this._stage.style.width = W + 'px'; this._stage.style.height = H + 'px'; this._stage.style.transform = `scale(${z})`;
        this._prevHost.style.width = W + 'px'; this._prevHost.style.height = H + 'px';
        if (this._prev) { this._prev.style.height = isRelDim(this._cfg.height) ? '100%' : ''; this._prev.style.width = isRelDim(this._cfg.width) ? '100%' : ''; } /* the % dimensions of the card in the preview are computed from the host */
        this._ov.style.setProperty('--hs', 10 / z + 'px');
        if (this._cw) {
          const hh = this._cwH || Math.min(H * z + 44, Math.round(window.innerHeight * 0.6));
          this._cwAuto = hh; this._cw.style.height = Math.round(hh) + 'px';
        }
      }
      _updateStage() {
        if (!this._prev) return;
        this._prev.setConfig(this._pcfg()); this._applyStage(); this._renderOverlay();
      }
      _syncPos() {
        const o = this._layer(this._o); if (!o) return;
        ['left', 'top', 'width', 'height'].forEach((p) => { if (this._pos[p] && this._pos[p].isConnected) this._pos[p].value = o.css[p] || ''; });
      }

      /* real position and size of the object on the canvas (from the preview), in canvas coordinates without zoom */
      _measId(id) {
        try {
          const deep = (root, i) => {
            const el = root.getElementById ? root.getElementById(i) : null; if (el) return el;
            for (const n of root.querySelectorAll('*')) { if (n.shadowRoot) { const r = deep(n.shadowRoot, i); if (r) return r; } }
            return null;
          };
          const el = deep(this._prev._cur.shadowRoot, id); if (!el) return null;
          const r = el.getBoundingClientRect(), sr = this._stage.getBoundingClientRect(), z = this._zoom || 1;
          const cs = getComputedStyle(el);
          return { x: (r.left - sr.left) / z, y: (r.top - sr.top) / z, w: r.width / z, h: r.height / z, ml: parseFloat(cs.marginLeft) || 0, mt: parseFloat(cs.marginTop) || 0 };
        } catch (e) { return null; }
      }
      /* an object without a stored position (X / Y) gets coordinates by where it really lies (when switching from grid to absolute positioning) */
      _fillPos(o, css, mr) {
        if (!mr) return;
        const noX = css.left == null && css.right == null, noY = css.top == null && css.bottom == null;
        if (noX) css.left = Math.round(mr.x - (mr.ml || 0)) + 'px';
        if (noY) css.top = Math.round(mr.y - (mr.mt || 0)) + 'px';
        if ((noX || noY) && (css.width == null || css.width === '')) css.width = Math.round(mr.w) + 'px';
        if ((noX || noY) && (css.height == null || css.height === '')) css.height = Math.round(mr.h) + 'px';
      }
      /* live preview of the card in the grid designer window (scaled to the width of the left panel) */
      _gdPreview(slot) {
        const cfg = this._pcfg(), w0 = parseFloat(cfg.width) > 0 ? parseFloat(cfg.width) : this._pw();
        const el = document.createElement('magic-cards'); el._noPopupHide = true; el.style.cssText = 'display:block';
        el.setConfig(cfg); if (this._hass) el.hass = this._hass;
        const inner = h('div', { style: 'position:absolute;left:0;top:0;transform-origin:0 0;pointer-events:none;width:' + w0 + 'px' }, el);
        const wrap = h('div', { style: 'position:relative;overflow:hidden;border-radius:8px;border:1px solid var(--divider-color,#ddd);box-sizing:border-box;max-width:100%;height:60px;background:' + (this._thBgCss() || 'var(--card-background-color,#fff)') }, inner);
        slot.replaceChildren(h('div', { class: 'hint', style: 'margin:0 0 4px' }, 'Live preview (' + Math.round(w0) + ' px)'), wrap);
        const fit = () => {
          if (!wrap.isConnected) return; const w = inner.offsetWidth, hh = inner.offsetHeight; if (!w || !hh) return;
          const k = Math.min(1, 322 / w, 260 / hh); inner.style.transform = 'scale(' + k + ')'; wrap.style.width = Math.ceil(w * k + 2) + 'px'; wrap.style.height = Math.ceil(hh * k + 2) + 'px';
        };
        [60, 300, 800, 1600].forEach((t) => setTimeout(fit, t));
      }
      /* the cells of the card grid as white dashed lines on the canvas (by the real, computed size of the tracks) */
      _glOn() { try { return localStorage.getItem('mcd-gl') !== '0'; } catch (e) { return true; } }
      _gridLines() {
        if (!this._glOn()) return;
        try {
          const deep = (root) => { const el = root.getElementById ? root.getElementById('container') : null; if (el) return el; for (const n of root.querySelectorAll('*')) { if (n.shadowRoot) { const r = deep(n.shadowRoot); if (r) return r; } } return null; };
          const g = deep(this._prev._cur.shadowRoot); if (!g) return;
          const cs = getComputedStyle(g); if (cs.display !== 'grid') return;
          const cols = cs.gridTemplateColumns.split(/\s+/).map(parseFloat).filter((v) => !isNaN(v)), rows = cs.gridTemplateRows.split(/\s+/).map(parseFloat).filter((v) => !isNaN(v));
          if (!cols.length || !rows.length) return;
          const cg = parseFloat(cs.columnGap) || 0, rg = parseFloat(cs.rowGap) || 0, r = g.getBoundingClientRect(), sr = this._stage.getBoundingClientRect(), z = this._zoom || 1;
          const k = g.offsetWidth ? r.width / g.offsetWidth : z; /* the real scale on the screen */
          const ox = (r.left - sr.left) / z + ((parseFloat(cs.borderLeftWidth) || 0) + (parseFloat(cs.paddingLeft) || 0)) * k / z, oy = (r.top - sr.top) / z + ((parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.paddingTop) || 0)) * k / z;
          const f = k / z, box = h('div', { style: 'position:absolute;left:0;top:0;width:0;height:0;pointer-events:none' });
          let y = oy;
          rows.forEach((rh) => {
            let x = ox;
            cols.forEach((cw) => {
              box.append(h('div', { style: 'position:absolute;box-sizing:border-box;left:' + x + 'px;top:' + y + 'px;width:' + cw * f + 'px;height:' + rh * f + 'px;border:1px dashed rgba(255,255,255,.95);box-shadow:0 0 0 1px rgba(0,0,0,.28),inset 0 0 0 1px rgba(0,0,0,.18)' }));
              x += (cw + cg) * f;
            });
            y += (rh + rg) * f;
          });
          this._ov.append(box);
        } catch (e) { /* */ }
      }
      _renderOverlay() {
        if (!this._ov) return;
        this._pruneMs();
        this._ov.replaceChildren();
        const gridMode = this._gon();
        let wantM = gridMode;
        /* the field of an object in a group lives in a nested card (its own shadow root) – searched in depth */
        const deepEl = (root, id) => {
          const el = root.getElementById ? root.getElementById(id) : null; if (el) return el;
          for (const n of root.querySelectorAll('*')) { if (n.shadowRoot) { const r = deepEl(n.shadowRoot, id); if (r) return r; } }
          return null;
        };
        const meas = (id) => this._measId(id);
        const draw = (list, ox, oy, top, plk, flow) => (list || []).forEach((o) => {
          if (o.hidden || o.edhide) return;
          const lk = !!(plk || o.locked);
          const oc = this._st ? Object.assign({}, o.css, (((o.states || {})[this._st]) || {}).css || {}) : o.css;
          const isPx = (v) => v == null || v === '' || /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim());
          const fixedG = gridMode && top && !o.abs;
          const hasMar = !!top && !gridMode && !flow && Object.keys(oc).some((k) => /^margin(-(top|left))?$/.test(k) && String(oc[k]).trim() !== '' && !/^0(px)?(\s+0(px)?)*$/.test(String(oc[k]).trim()));
          const posMissing = !!top && !gridMode && !flow && ((oc.left == null && oc.right == null) || (oc.top == null && oc.bottom == null));
          const needM = !!flow || top && (fixedG || posMissing || hasMar || !isPx(oc.width) || !isPx(oc.height) || oc.width == null || oc.height == null || oc.bottom != null || oc.right != null);
          if (needM) wantM = true;
          const mr = needM ? meas(o.id) : null;
          if ((fixedG || flow) && !mr) return;
          const x = mr ? mr.x : ox + num(oc.left), y = mr ? mr.y : oy + num(oc.top), w = mr ? mr.w : num(oc.width, 40), hh = mr ? mr.h : num(oc.height, 40);
          const b = h('div', { 'data-id': o.id, class: 'bx' + (this._ms.size > 1 ? (this._ms.has(o.id) ? ' msel' : '') : (o.id === this._sel ? ' sel' : '')) + (lk ? ' lk' : ''), title: (lk ? '🔒 ' : '') + (o.name || o.id),
            style: `left:${x}px;top:${y}px;width:${w}px;height:${hh}px;` + (oc.transform && !mr ? `transform:${oc.transform};transform-origin:${oc['transform-origin'] || '50% 50%'};` : '') });
          const fixed = (gridMode && top && !o.abs) || lk || !!flow;
          if (!lk) b.addEventListener('pointerdown', (e) => {
            e.stopPropagation(); e.preventDefault();
            if (e.shiftKey || e.ctrlKey || e.metaKey) { this._select(o.id, true); return; }
            const inMulti = this._ms.size > 1 && this._ms.has(o.id);
            /* Select: a click on an already selected object (without movement) expands / closes the list preview on the canvas */
            if (o.kind === 'select' && o.id === this._sel && !inMulti) {
              const x0 = e.clientX, y0 = e.clientY, up = (ev) => { window.removeEventListener('pointerup', up, true); if (Math.abs(ev.clientX - x0) < 4 && Math.abs(ev.clientY - y0) < 4) { this._selOpen = this._selOpen === o.id ? null : o.id; this._updateStage(); this._renderSide(); } };
              window.addEventListener('pointerup', up, true);
            }
            if (!inMulti) this._select(o.id);
            if (posMissing && mr) { const L = this._layer(o); L.css = L.css || {}; this._fillPos(o, L.css, mr); }
            if (!fixed || inMulti) this._startDrag(e, this._layer(o), 'move', inMulti);
          });
          if (o.id === this._sel || this._ms.has(o.id)) {
            const cc = ctrOf(o), cx = w / 2 + cc.x, cy = hh / 2 + cc.y;
            b.append(h('div', { class: 'ctr', title: 'Object center', style: `left:${cx}px;top:${cy}px` }));
          }
          if (o.id === this._sel && !this._ms.size && !fixed) ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'].forEach((d) => {
            const hd = h('div', { class: 'hd ' + d });
            hd.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); this._startDrag(e, this._layer(o), d); });
            b.append(hd);
          });
          /* object in a grid: the position is given by the cell, but the size (width / height) can be changed by dragging; an empty width / height = fills the cell */
          if ((fixedG || flow) && !lk && o.id === this._sel && !this._ms.size) ['e', 's', 'se'].forEach((d) => {
            const hd = h('div', { class: 'hd ' + d, title: d === 'e' ? 'Drag to change the object width in the cell' : d === 's' ? 'Drag to change the object height in the cell' : 'Drag to change the object width and height in the cell' });
            hd.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); this._startGridResize(e, this._layer(o), d, w, hh); });
            b.append(hd);
          });
          this._ov.append(b);
          draw(o.children, x, y, false, lk, o.kind === 'group' && (o.group || {}).dir !== 'free');
        });
        if (gridMode) this._gridLines();
        draw(this._cfg.objects, 0, 0, true, false);
        /* handles of the main card (width / height) at the canvas edge; in a state the card size changes in the state changes */
        if (!this._st) ['e', 's', 'se'].forEach((d) => {
          const hd = h('div', { class: 'hd card ' + d, title: d === 'e' ? 'Drag to change the card width' : d === 's' ? 'Drag to change the card height' : 'Drag to change the card width and height' });
          hd.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); this._startCardDrag(e, d); });
          this._ov.append(hd);
        });
        if (wantM) {
          if (this._ovSkip) this._ovSkip = false;
          else { clearTimeout(this._ovT); this._ovT = setTimeout(() => { this._ovSkip = true; this._renderOverlay(); }, 250); }
        }
      }

      /* dragging a rectangle over the empty canvas selects all objects whose box it touches */
      _marquee(e) {
        const add = e.shiftKey || e.ctrlKey || e.metaKey, cw = this._cw;
        const x0 = e.clientX, y0 = e.clientY;
        let box = null, moved = false;
        const clampX = (x) => { const r = cw.getBoundingClientRect(); return Math.max(r.left, Math.min(r.right, x)); };
        const clampY = (y) => { const r = cw.getBoundingClientRect(); return Math.max(r.top, Math.min(r.bottom, y)); };
        const mv = (ev) => {
          if (!moved && Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < 5) return;
          moved = true;
          if (!box) { box = h('div', { class: 'mq' }); cw.append(box); }
          const r = cw.getBoundingClientRect();
          const xa = clampX(x0), ya = clampY(y0), xb = clampX(ev.clientX), yb = clampY(ev.clientY);
          box.style.cssText = `left:${Math.min(xa, xb) - r.left - cw.clientLeft + cw.scrollLeft}px;top:${Math.min(ya, yb) - r.top - cw.clientTop + cw.scrollTop}px;width:${Math.abs(xb - xa)}px;height:${Math.abs(yb - ya)}px`;
        };
        const up = (ev) => {
          window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          if (box) box.remove();
          if (!moved) { if (!add) this._select(null); return; }
          const x1 = Math.min(x0, ev.clientX), x2 = Math.max(x0, ev.clientX), y1 = Math.min(y0, ev.clientY), y2 = Math.max(y0, ev.clientY);
          const hit = [...this._ov.querySelectorAll('.bx:not(.lk)')].filter((b) => { const r = b.getBoundingClientRect(); return r.right >= x1 && r.left <= x2 && r.bottom >= y1 && r.top <= y2; }).map((b) => b.getAttribute('data-id'));
          const base = add ? (this._ms.size ? [...this._ms] : (this._sel ? [this._sel] : [])) : [];
          this._setMulti([...new Set(base.concat(hit))]);
        };
        window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      }

      _startGridResize(e, o, mode, w0, h0) {
        try { this._cw.focus({ preventScroll: true }); } catch (er) { /* */ }
        const z = this._zoom, g = this._grid || 1, sn = (v) => Math.round(v / g) * g, css = o.css;
        const x0 = e.clientX, y0 = e.clientY; let moved = false;
        const mv = (ev) => {
          const dx = (ev.clientX - x0) / z, dy = (ev.clientY - y0) / z; moved = true;
          if (mode.includes('e')) css.width = Math.max(1, sn(w0 + dx)) + 'px';
          if (mode.includes('s')) css.height = Math.max(1, sn(h0 + dy)) + 'px';
          this._syncPos(); this._schedule();
        };
        const up = () => {
          window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          if (moved) { this._emit(); this._renderOverlay(); }
        };
        window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      }
      _startCardDrag(e, mode) {
        try { this._cw.focus({ preventScroll: true }); } catch (er) { /* */ }
        const c = this._cfg, z = this._zoom, g = this._grid || 1, sn = (v) => Math.round(v / g) * g;
        const W0 = this._cw0(), H0 = this._ch0(), x0 = e.clientX, y0 = e.clientY;
        let moved = false;
        const mv = (ev) => {
          const dx = (ev.clientX - x0) / z, dy = (ev.clientY - y0) / z; moved = true;
          if (mode.includes('e')) c.width = Math.max(20, sn(W0 + dx));
          if (mode.includes('s')) c.height = Math.max(10, sn(H0 + dy));
          this._applyStage(); this._schedule();
        };
        const up = () => {
          window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          if (moved) { this._emit(); this._renderOverlay(); }
        };
        window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      }
      _startDrag(e, o, mode, multi) {
        try { this._cw.focus({ preventScroll: true }); } catch (er) { /* */ }
        const z = this._zoom, g = this._grid || 1, css = o.css;
        const bxEl = e.target && e.target.closest && e.target.closest('.bx');
        const s = { x: e.clientX, y: e.clientY, l: num(css.left), t: num(css.top), w: bxEl ? bxEl.offsetWidth : num(css.width, 40), h: bxEl ? bxEl.offsetHeight : num(css.height, 40), r: num(css.right), b: num(css.bottom) };
        const useB = css.top == null && css.bottom != null, useR = css.left == null && css.right != null;
        const sn = (v) => Math.round(v / g) * g;
        let moved = false;
        /* moving multiple selected objects together: each remembers its start position */
        const T = multi && mode === 'move' ? this._multiTargets().map((x) => ({ css: x.css, l: num(x.css.left), t: num(x.css.top), r: num(x.css.right), b: num(x.css.bottom), uB: x.css.top == null && x.css.bottom != null, uR: x.css.left == null && x.css.right != null })) : null;
        const mv = (ev) => {
          const dx = (ev.clientX - s.x) / z, dy = (ev.clientY - s.y) / z; moved = true;
          if (T) {
            T.forEach((q) => {
              if (q.uR) q.css.right = sn(q.r - dx) + 'px'; else q.css.left = sn(q.l + dx) + 'px';
              if (q.uB) q.css.bottom = sn(q.b - dy) + 'px'; else q.css.top = sn(q.t + dy) + 'px';
            });
          } else if (mode === 'move') {
            if (useR) css.right = sn(s.r - dx) + 'px'; else css.left = sn(s.l + dx) + 'px';
            if (useB) css.bottom = sn(s.b - dy) + 'px'; else css.top = sn(s.t + dy) + 'px';
          }
          else {
            if (bxEl && (useB || useR) && !s.fx) { s.fx = 1; s.l = bxEl.offsetLeft; s.t = bxEl.offsetTop; delete css.bottom; delete css.right; }
            let l = s.l, t = s.t, w = s.w, hh = s.h;
            if (mode.includes('e')) w = Math.max(1, sn(s.w + dx));
            if (mode.includes('s')) hh = Math.max(1, sn(s.h + dy));
            if (mode.includes('w')) { w = Math.max(1, sn(s.w - dx)); l = s.l + (s.w - w); }
            if (mode.includes('n')) { hh = Math.max(1, sn(s.h - dy)); t = s.t + (s.h - hh); }
            css.left = l + 'px'; css.top = t + 'px'; css.width = w + 'px'; css.height = hh + 'px';
            if (o.kind === 'image' && !o.manualH && o.ratio > 0) { const nh = Math.max(1, Math.round(w * o.ratio)); if (mode.includes('n')) css.top = (s.t + s.h - nh) + 'px'; css.height = nh + 'px'; }
          }
          this._syncPos(); this._schedule();
        };
        const up = () => {
          window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          if (moved) { this._emit(); if (T) this._renderOverlay(); }
          else if (multi && !(e.shiftKey || e.ctrlKey || e.metaKey)) this._select(o.id); /* a click without a drag on an object from the selection = selects only that one */
        };
        window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      }

      /* ── tree + properties ── */
      _renderSide2() {
        if (this._mode === 'card') this._build(); else this._renderSide();
      }
      _renderSide() {
        if (!this._side) return;
        if (this._selOpen && this._sel !== this._selOpen) { this._selOpen = null; Promise.resolve().then(() => this._updateStage && this._updateStage()); }
        const rs = this._scrollSave();
        this._renderSide0();
        rs();
      }
      _renderSide0() {
        this._pos = {}; this._pruneMs();
        const tree = h('div', { class: 'tree' });
        const draw = (list, d) => {
          for (let i = list.length - 1; i >= 0; i--) {
            const o = list[i];
            const eye = h('ha-icon', { class: 'eye' + (o.edhide ? ' edh' : ''), icon: o.hidden || o.edhide ? 'mdi:eye-off' : 'mdi:eye', title: o.edhide ? 'Hidden only in the editor (shown on the dashboard). Click to show it again.' : o.hidden ? 'Hidden everywhere. Click to hide it only in the editor.' : 'Visible. Click to hide it.' });
            eye.addEventListener('pointerdown', (e) => e.stopPropagation());
            eye.addEventListener('click', (e) => { e.stopPropagation(); if (o.edhide) { delete o.edhide; } else if (o.hidden) { delete o.hidden; o.edhide = true; } else o.hidden = true; this._emit(); this._build(); this._schedule(); this._renderSide(); });
            const cp = h('ha-icon', { class: 'cp', icon: 'mdi:content-duplicate', title: 'Duplicate the object with all its settings (Ctrl+D)' });
            cp.addEventListener('pointerdown', (e) => e.stopPropagation());
            cp.addEventListener('click', (e) => { e.stopPropagation(); this._dup(o.id); });
            const lck = h('ha-icon', { class: 'lck' + (o.locked ? ' on' : ''), icon: o.locked ? 'mdi:lock' : 'mdi:lock-open-variant-outline', title: o.locked ? 'Unlock the layer' : 'Lock the layer (it cannot be moved or resized with the mouse)' });
            lck.addEventListener('pointerdown', (e) => e.stopPropagation());
            lck.addEventListener('click', (e) => { e.stopPropagation(); this._toggleLock(o); });
            const mkIb = (icon, title, fn, cls, off) => { const x = h('ha-icon', { class: 'ib ' + (cls || '') + (off ? ' off' : ''), icon, title }); x.addEventListener('pointerdown', (e) => e.stopPropagation()); x.addEventListener('click', (e) => { e.stopPropagation(); if (!off) fn(); }); return x; };
            const cc = mkIb('mdi:content-copy', 'Copy the layer to the clipboard (Ctrl+C) – it can be pasted into another layer, to the top level and into another card', () => this._copy(o.id));
            const cv = mkIb('mdi:content-paste', o.locked ? 'The layer is locked' : 'Paste the copied layer inside this layer', () => this._paste('child', o.id), '', !this._clip() || !!o.locked || !!this._st);
            const up = mkIb('mdi:arrow-up', 'One layer up (forward)', () => this._order(1, o.id), '', i >= list.length - 1);
            const dn = mkIb('mdi:arrow-down', 'One layer down (backward)', () => this._order(-1, o.id), '', i <= 0);
            const vw = d === 0 && hasViews(this._cfg) ? mkIb(o.view === '*' ? 'mdi:layers-triple' : 'mdi:layers-outline', o.view === '*' ? 'The object is on all views – click to keep it only on this one' : 'Show the object on all views', () => { if (o.view === '*') { if (this._view === 'main') delete o.view; else o.view = this._view; } else o.view = '*'; this._emit(); this._renderSide(); }, o.view === '*' ? 'on' : '') : null;
            const dl = mkIb('mdi:delete', o.locked ? 'Unlock the layer so it can be removed' : 'Remove the object', () => this._del(o.id), 'dng', !!o.locked || !!this._st);
            this._coll = this._coll || new Set();
            const nk = (o.children || []).length, coll = nk > 0 && this._coll.has(o.id);
            const chv = nk ? h('ha-icon', { class: 'chv', icon: coll ? 'mdi:chevron-right' : 'mdi:chevron-down', title: coll ? 'Expand the group' : 'Collapse the group' }) : null;
            if (chv) { chv.addEventListener('pointerdown', (e) => e.stopPropagation()); chv.addEventListener('click', (e) => { e.stopPropagation(); if (coll) this._coll.delete(o.id); else this._coll.add(o.id); this._renderSide(); }); }
            const cnt = coll ? h('span', { class: 'cnt' }, ' (' + this._countDesc(o) + (this._countDesc(o) === 1 ? ' object)' : ' objects)')) : null;
            const r = h('div', { class: 'tr' + (this._ms.size > 1 ? (this._ms.has(o.id) ? ' msel' : '') : (o.id === this._sel ? ' sel' : '')) + (o.hidden || o.edhide ? ' hid' : ''), style: `padding-left:${8 + d * 26}px` },
              chv || h('span', { class: 'chs' }), eye, h('ha-icon', { icon: o.kind === 'slider' && o.slider && o.slider.cd ? 'mdi:timer-sand' : KIND_ICON[o.kind] }), h('span', { class: 'nm' }, o.name || o.id, cnt), vw, cp, cc, cv, lck, up, dn, dl);
            r.addEventListener('click', (ev) => { this._select(o.id, ev.shiftKey || ev.ctrlKey || ev.metaKey); try { this._cw.focus({ preventScroll: true }); } catch (er) { /* */ } });
            /* moving layers with the mouse: drag a row above / below another (row edge) or into a group (middle of the group row) */
            r.dataset.id = o.id;
            if (!this._st && !this._isLocked(o.id)) r.addEventListener('pointerdown', (e) => this._treeDrag(e, o.id, tree));
            tree.append(r);
            if (o.children && !coll) draw(o.children, d + 1);
          }
        };
        if (!this._cfg.objects.length) tree.append(h('div', { class: 'tr hint', style: 'display:flex;align-items:center;gap:8px;flex-wrap:wrap' }, 'No objects yet. Add them with the buttons above, or',
          h('button', { class: 'tb', onclick: () => this._exDlg() }, h('ha-icon', { icon: 'mdi:lightbulb-on-outline' }), 'start with an example')));
        draw(this._cfg.objects, 0);
        const parts = [tree];
        if (!this._st && this._clip()) {
          const pb = h('button', { class: 'tb', title: 'Paste the copied layer to the top level (outside other objects); Ctrl+V pastes next to the selected layer', style: 'margin:4px 0' }, h('ha-icon', { icon: 'mdi:content-paste' }), 'Paste the layer to the top level (' + (this._clip().o.name || this._clip().o.id) + ')');
          pb.addEventListener('click', () => this._paste('root'));
          parts.push(pb);
        }
        const o = this._o, st = !!this._st;
        const cardForm = () => (st ? [this._cardStateForm()] : []);
        if (this._ms.size > 1) parts.push(this._multiPanel(), ...cardForm());
        else if (o) parts.push(st ? this._objStatePos(o) : this._props(this._layer(o)), ...cardForm());
        else if (st) parts.push(h('div', { class: 'hint', style: 'margin-bottom:6px' }, 'Select an object on the canvas or in the list and move it if it should have a different position or size in this state. Below are the settings of the card itself in this state.'), this._cardStateForm());
        else parts.push(h('div', { class: 'hint' }, 'Select an object on the canvas or in the list. The settings of the card itself are in the “Card” tab.'));
        this._side.replaceChildren(...parts);
      }

      _props(o, opts) {
        const SO = !!(opts && opts.state); const PF = (opts && opts.pfx) || '';
        const isCd = o.kind === 'slider' && !!(o.slider && o.slider.cd) && !SO, isCdAny = o.kind === 'slider' && !!(o.slider && o.slider.cd); /* countdown: the same offer in states as in the base */
        const col = () => { const a = []; a.append = (...k) => { k.forEach((x) => { if (x) a.push(x); }); }; return a; };
        const dz = col(), ent = col(), cssL = col(), rest = col(), xtra = col();
        /* v2: below the canvas the rectangle has only the Entity and a settings selection; the individual blocks are marked and added as needed */
        const SDo = SO && opts && opts.sd; /* editing an object state: also a settings selection (only those the state changes are shown) */
        const PK = !this._st && (!SO || !!SDo);
        const tg = (id, label, el, core) => { if (el && PK) { el.dataset.blk = id; el.dataset.blkl = label; if (core && !SO) el.dataset.core = '1'; } return el; };
        const head = SO ? null : h('div', { class: 'g2' }, this._nameId(o, 'name'), this._nameId(o, 'id'));
        const inGrid = this._gon() && (() => { const ff = this._find(o.id); return !!ff && !ff.parent; })();
        {
          const body = dz;
          const ALN = [['', '(default: stretch)'], ['stretch', 'stretch'], ['start', 'start'], ['center', 'center'], ['end', 'end']];
          const real = this._o;
          const placeSel = (!SO && this._gon() && real && !this._st && (() => { const ff = this._find(o.id); return !!ff && !ff.parent; })())
            ? this._row('Object placement', (() => { const s = h('select', {}, [['grid', 'In the grid (area by ID)'], ['abs', 'Absolute (position: absolute, X / Y)']].map(([v, l]) => h('option', { value: v, selected: (v === 'abs') === !!real.abs }, l)));
              s.addEventListener('change', () => this._setPlacement(real, s.value === 'abs')); return s; })()) : null;
          /* rectangle: order of the Design section – overflow, transition, size, position, center, radius, rotation, z-index, opacity, colors, border, shadow, ripple, blending */
          const isBox = PK;
          const ovSel = tg('overflow', 'Overflow (clip content)', o.kind === 'image' || o.kind === 'card' || o.kind === 'slider' || o.kind === 'buttons' || o.kind === 'group' || o.kind === 'select' || o.kind === 'lyrics' || o.kind === 'graph' || o.kind === 'pager' || o.kind === 'switch' || o.kind === 'keypad' ? null : this._cssSel('Overflow', o, 'overflow', [['', '(default)'], ['visible', 'visible'], ['hidden', 'hidden'], ['auto', 'auto']]));
          const trEl = o.kind === 'pager' || o.kind === 'switch' || o.kind === 'keypad' || isCdAny ? null : o.kind === 'graph' ? tg('ganim', 'Graph drawing animation', this._graphAnimForm(o)) : tg('transition', 'Transition', this._cssTxt('Transition', o, 'transition', { ph: 'all 0.2s ease', hint: 'Smooth transition when the look changes (e.g. on a state or hover), written as a CSS transition: property, duration, easing – e.g. all 0.2s ease. It applies to the change into the given look: if you set it in a state, it applies on the transition into that state, if in the base, on the return.' }));
          if (isBox) body.append(...[ovSel, trEl].filter(Boolean));
          let geo = null, geoB = null;
          if (placeSel && !PK) body.append(placeSel);
          const gridParts = () => [
            h('div', { class: 'hint', style: 'margin-bottom:6px' }, `The object is placed in the grid in area “${o.id}” (by ID). Areas are defined in the Card tab.`),
            h('div', { class: 'g2' }, this._cssSel('Vertical alignment (align-self)', o, 'align-self', ALN), this._cssSel('Horizontal alignment (justify-self)', o, 'justify-self', ALN)),
            h('div', { class: 'g2' }, this._cssTxt('Width (empty = fills the cell)', o, 'width', { px: true }), this._cssTxt('Height (empty = fills the cell)', o, 'height', { px: true })),
            h('div', { class: 'g2' }, this._cssTxt('Min. width', o, 'min-width', { px: true, ph: '–' }), this._cssTxt('Min. height', o, 'min-height', { px: true, ph: '–' })),
            this._cssTxt('Aspect ratio', o, 'aspect-ratio', { ph: '1 / 1', hint: 'E.g. 1 / 1 keeps the object square – the width follows the height (or the other way round).' }),
            this._cssTxt('Outer margin (margin)', o, 'margin', { px: true, ph: '0 or 4px 8px' })];
          if (inGrid && !(real && real.abs)) {
            if (PK) { /* v2: the same blocks as outside the grid – Size and position (+ placement, alignment, margin) and Radius / rotation / opacity */
              const gp = gridParts();
              geo = h('div', {}, placeSel, h('div', { class: 'hint', style: 'margin-bottom:6px' }, `The object is in the grid in area “${o.id}” (by ID); areas are defined in the Card tab.`), ...gp.slice(1));
              geoB = h('div', {}); tg('geo', 'Size and position', geo); tg('shape', o.kind === 'buttons' ? 'z-index, opacity' : o.kind === 'slider' || o.kind === 'switch' || o.kind === 'keypad' || o.kind === 'text' || o.kind === 'card' || o.kind === 'group' ? 'Rotation, z-index, opacity' : 'Rounding, rotation, opacity', geoB);
              body.append(geo, geoB);
            } else body.append(...gridParts());
          }
          else if (isBox) { /* size, position and center = one common block, without a hint */
            geo = h('div', {}, h('div', { class: 'g2' }, this._cssTxt('Width', o, 'width', { px: true, pos: true, nohint: true }), this._cssTxt('Height', o, 'height', { px: true, pos: true, nohint: true })),
              h('div', { class: 'g2' }, this._cssTxt('X (left)', o, 'left', { px: true, pos: true, nohint: true }), this._cssTxt('Y (top)', o, 'top', { px: true, pos: true, nohint: true })),
              h('div', { class: 'g2' }, this._anchorTxt('X (right)', o, 'right', 'left'), this._anchorTxt('Y (bottom)', o, 'bottom', 'top')));
            geoB = h('div', {}); tg('geo', 'Size and position', geo); tg('shape', o.kind === 'buttons' ? 'z-index, opacity' : o.kind === 'slider' || o.kind === 'switch' || o.kind === 'keypad' || o.kind === 'text' || o.kind === 'card' || o.kind === 'group' ? 'Rotation, z-index, opacity' : 'Rounding, rotation, opacity', geoB);
            if (placeSel) geo.prepend(placeSel);
            body.append(geo, geoB);
          }
          else body.append(h('div', { class: 'g2' },
            this._cssTxt('X (left)', o, 'left', { px: true, pos: true }), this._cssTxt('Y (top)', o, 'top', { px: true, pos: true }),
            this._cssTxt('Width', o, 'width', { px: true, pos: true }), this._cssTxt('Height', o, 'height', { px: true, pos: true }),
            this._anchorTxt('X (right)', o, 'right', 'left'), this._anchorTxt('Y (bottom)', o, 'bottom', 'top')));
          if (o.kind !== 'buttons' && !SO) {
            const setC = (ax, v) => {
              const n = parseFloat(v), val = isNaN(n) ? 0 : Math.round(n * 100) / 100;
              const k = ax === 'x' ? 'cx' : 'cy'; if (val) o[k] = val; else delete o[k];
              applyOrigin(o); this._changed();
            };
            const stredRow = h('div', { class: 'g2' }, this._txt('Center X (offset from box center)', () => { const v = ctrOf(o).x; return v || ''; }, (v) => setC('x', v), { ph: '0', spin: true, unit: 'px' }),
              this._txt('Center Y (offset from box center)', () => { const v = ctrOf(o).y; return v || ''; }, (v) => setC('y', v), { ph: '0', spin: true, unit: 'px' }));
            if (geo) geo.append(stredRow); else body.append(stredRow, h('div', { class: 'hint' }, 'The center is by default in the middle of the box (cross on the canvas). Only the cross moves, the object stays in the box; the object rotates around the center.'));
          }
          const rot = /rotate\((-?[\d.]+)deg\)/.exec(o.css.transform || '');
          const ri = h('input', { type: 'number', value: rot ? rot[1] : '' });
          ri.addEventListener('input', () => this._setCss(o, 'transform', ri.value === '' ? '' : `rotate(${ri.value}deg)`));
          const put = (...k) => (geoB || geo || body).append(...k.filter(Boolean));
          /* button row: radius and rotation are set on the individual buttons / make no sense */
          const BTN = o.kind === 'buttons';
          put(h('div', { class: BTN ? '' : o.kind === 'slider' || o.kind === 'switch' || o.kind === 'keypad' || o.kind === 'text' || o.kind === 'card' || o.kind === 'group' ? 'g2' : 'g3' }, BTN || o.kind === 'slider' || o.kind === 'switch' || o.kind === 'keypad' || o.kind === 'text' || o.kind === 'card' || o.kind === 'group' ? null : this._cssTxt('Corner radius', o, 'border-radius', { px: true, ph: '12px | 50%', nohint: !!geo }), BTN ? null : this._row('Rotation (°)', ri), this._cssTxt('z-index', o, 'z-index', { nohint: !!geo })),
            isBox ? null : ovSel,
            OST_KINDS.includes(o.kind) ? this._cssTxt('Opacity', o, 'opacity', { ph: '1', hint: '0 % = invisible, 100 % = fully visible.', nohint: !!geo }) : null);
          if (!isBox && trEl) body.append(trEl);
        }
        {
          const body = dz;
          /* the button row and the slider have no own text / icon – colors and ripple are set on the buttons, or in the slider */
          const own = o.kind === 'buttons' || o.kind === 'slider' || o.kind === 'select' || o.kind === 'lyrics' || o.kind === 'graph' || o.kind === 'gauge' || o.kind === 'camera' || o.kind === 'pager' || o.kind === 'switch' || o.kind === 'keypad';
          /* the slider draws the track, fill and rounding itself (Slider section) – the object around it is only a transparent box without background, border, rounding and shadow */
          const inText = o.kind === 'box' || o.kind === 'circle' || o.kind === 'text';
          if (o.kind === 'image') body.append(tg('border', 'Border', this._border(o)), tg('shadow', 'Object shadow (box-shadow)', this._shadow(o)));
          /* a group is only a container – the look (colors, background, border, shadow, ripple, blending) belongs to the objects in it */
          if (o.kind !== 'slider' && o.kind !== 'text' && o.kind !== 'image' && o.kind !== 'card' && o.kind !== 'group' && o.kind !== 'switch' && o.kind !== 'keypad') body.append(...[own || inText ? null : tg('color', o.kind === 'icon' ? 'Icon color' : 'Text color', this._cssColor(o.kind === 'icon' ? 'Icon color' : 'Text color', o, 'color')), o.kind === 'buttons' ? null : tg('bg', 'Background color', this._background(o)),
            o.kind === 'buttons' ? null : tg('border', 'Border', this._border(o)), o.kind === 'buttons' ? null : tg('shadow', 'Object shadow (box-shadow)', this._shadow(o)), ...(PK ? [own || SO ? null : tg('ripple', 'Ripple effect', this._ripple(o)), ...(o.kind === 'pager' ? [] : [tg('blend', 'Blending with the backdrop', this._blend(o))])] : [...(o.kind === 'pager' ? [] : [this._blend(o)]), own || SO ? null : this._ripple(o)])].filter(Boolean));
          if ((!SO || SDo) && o.kind !== 'buttons' && o.kind !== 'select' && o.kind !== 'lyrics' && o.kind !== 'pager' && o.kind !== 'switch' && o.kind !== 'keypad' && !isCdAny) body.append(tg('mask', 'Mask', this._maskForm(o)));
          if (!SO && !((this._find(o.id) || {}).parent)) body.append(tg('lockrole', 'Card lock role', this._lockRoleForm(o)));
        }
        {
          const body = rest;
          if (SO && o.kind === 'buttons') {
          /* in a state only the look of the field changes (position, size, opacity…) */
        } else if (o.kind === 'buttons') {
          const bf = this._buttonsForm(o);
          body.append(bf); ent.append(bf._parts.ent); if (PK) dz.unshift(tg('btnlay', 'Button layout', h('div', {}, ...bf._parts.lay), true)); else dz.unshift(...bf._parts.lay);
        } else if (o.kind === 'slider') {
          const sf = this._sliderForm(o);
          if (PK) { /* v2: in Entity only the entity and "What the slider controls", everything else is separate blocks to add */
            const CDX = isCdAny, ent0 = SO && !CDX ? [] : sf._parts.ent;
            if (!SO) ent.append(...(CDX ? ent0.slice(0, 1) : ent0));
            const m = sf._parts.main, ex = sf._parts.extra, pc = m[0] && m[0].firstElementChild;
            if (pc && /Pass the clicks through/.test(pc.textContent)) ent.append(pc);
            dz.unshift(tg('sllay', 'Slider shape', h('div', {}, ...sf._parts.lay), true));
            if (CDX) body.append(tg('cddir', 'Countdown direction', h('div', {}, ...ent0.slice(1))), SO ? null : tg('act', 'Action (tap / hold)', h('div', {}, this._cardActions(o, () => this._renderSide()), h('div', { class: 'hint' }, 'Without an added action the countdown does not react to clicks. The action runs on the timer.'))));
            body.append(ex.length ? tg('slrange', 'Value range (min, max, step)', h('div', {}, ...ex.slice(0, 2))) : null, ex.length > 2 ? tg('slbeh', 'Control and value display', h('div', {}, ...ex.slice(2))) : null,
              tg('slcol', 'Track color', m[0]), tg('slprog', 'Progress (fill)', m[6]), tg('slshadow', 'Slider shadow', m[1]), tg('slticks', 'Ticks (scale)', m[2]), (CDX ? null : tg('slthumb', 'Thumb', m[3])),
              (CDX ? null : tg('sltxtdef', 'Look of texts and value when dragging', m[4])), tg('sltexts', 'Texts', (m[5] && m[5].querySelector && m[5].querySelector('.accb')) || m[5]));
          } else { ent.append(...(SO ? [] : sf._parts.ent), ...sf._parts.extra); dz.unshift(...sf._parts.lay); body.append(...sf._parts.main); }
        } else if (o.kind === 'gauge') {
          {
            const gf = this._gaugeForm(o);
            if (!SO) ent.append(...gf.ent);
            body.append(tg('gamain', 'Gauge range and shape', gf.main, true), tg('gabands', 'Color bands', gf.bands, true),
              tg('ganeedle', 'Needle', gf.needle), tg('gaticks', 'Ticks (scale)', gf.ticks), tg('gatexts', 'Texts', gf.texts));
          }
        } else if (o.kind === 'pager') {
          if (!SO) body.append(tg('pgmain', 'View switcher', this._pagerForm(o), true));
        } else if (o.kind === 'switch') {
          const wf = this._switchForm(o);
          if (!SO) ent.append(...wf.ent);
          body.append(tg('swmain', 'Switch look', wf.main, true), tg('swborder', 'Border', wf.border), tg('swshadow', 'Shadows', wf.shadow), tg('swtxt', 'Texts and icons', wf.txt), tg('swanim', 'Animation', wf.anim));
        } else if (o.kind === 'keypad') {
          const kf = this._keypadForm(o);
          if (!SO) ent.append(...kf.ent);
          if (!SO) body.append(tg('kpact', 'Code and action', kf.act, true), tg('kplay', 'Layout and key labels', kf.lay));
          body.append(tg('kpdisp', 'Display', kf.disp, true), tg('kpkeys', 'Keys', kf.keys, true), tg('kpfn', 'Function keys', kf.fn), tg('kpfb', 'Feedback (success / error)', kf.fb));
        } else if (o.kind === 'camera') {
          {
            const cf2 = this._cameraForm(o);
            if (!SO) ent.append(...cf2.ent);
            body.append(tg('camain', 'Image and refresh', cf2.main, true));
            if (!SO) body.append(tg('act', 'Action (tap / hold)', h('div', {}, this._cardActions(o, () => this._renderSide()), h('div', { class: 'hint' }, 'Without an added action the camera does not react to clicks.'))));
          }
        } else if (o.kind === 'graph') {
          if (!SO) {
            const gf = this._graphForm(o);
            ent.append(...gf.ent);
            body.append(tg('grmain', 'Graph data (range, number of values)', gf.main, true), tg('grcol', 'Graph colors (fill, line)', gf.col),
              tg('grdots', 'Dots on the line', gf.dots), tg('grhover', 'Value bubble (mouse / touch)', gf.hover));
          }
        } else if (o.kind === 'lyrics') {
          if (!SO) {
            const lf = this._lyricsForm(o);
            ent.append(...lf.ent);
            body.append(tg('lymain', 'Text display', lf.main, true),
              tg('tcolor', 'Text color', this._cssColor('Text color', o, 'color')),
              tg('tfont', 'Font size and weight', h('div', { class: 'g2' }, this._cssTxt('Font size', o, 'font-size', { px: true }),
                this._cssSel('Weight', o, 'font-weight', [['', '(default)'], ['300', 'thin'], ['400', 'normal'], ['600', 'semi-bold'], ['700', 'bold'], ['900', 'extra bold']]))),
              tg('tfam', 'Font family and alignment', h('div', { class: 'g2' }, this._cssSel('Text-align', o, 'text-align', [['', '(default)'], ['left', 'left'], ['center', 'center'], ['right', 'right']]), this._cssTxt('Font', o, 'font-family'))),
              tg('lyview', 'Row look', lf.view), tg('lymsg', 'Message texts', lf.msg));
          } else body.append(...this._stTextBlocks(o, tg));
        } else if (o.kind === 'select') {
          if (!SO) {
            const sf = this._selectForm(o);
            ent.append(...sf.ent);
            body.append(tg('selmain', 'List expansion', sf.main, true),
              tg('tcolor', 'Text color', this._cssColor('Text color', o, 'color')),
              tg('tfont', 'Font size and weight', h('div', { class: 'g2' }, this._cssTxt('Font size', o, 'font-size', { px: true }),
                this._cssSel('Weight', o, 'font-weight', [['', '(default)'], ['300', 'thin'], ['400', 'normal'], ['600', 'semi-bold'], ['700', 'bold'], ['900', 'extra bold']]))),
              tg('tfam', 'Font family', h('div', { class: 'g2' }, this._cssSel('Text-align', o, 'text-align', [['', '(default)'], ['left', 'left'], ['center', 'center'], ['right', 'right']]), this._cssTxt('Font', o, 'font-family'))),
              tg('tspace', 'Letter spacing and line height', h('div', { class: 'g2' }, this._cssTxt('Letter spacing', o, 'letter-spacing', { px: true }), this._cssTxt('Line height', o, 'line-height'))),
              tg('tpad', 'Padding', this._padding(o)),
              tg('seltext', 'Text in the select', sf.text), tg('selarrow', 'Arrow', sf.arrow), tg('sellist', 'List look', sf.list), tg('selopts', 'Custom options and names', sf.opts));
          } else body.append(...this._stTextBlocks(o, tg));
        } else if (o.kind === 'group') {
          if (!SO) { const gf = this._groupForm(o); if (PK) dz.unshift(tg('grplay', 'Group layout', gf, true)); else dz.unshift(gf); }
        } else if (o.kind === 'card') {
          body.append(...(SO ? [] : [this._chk('Pass clicks through (the card is display-only, the click goes to the card below it)', () => cardPass(o), (v) => { o.passClick = !!v; this._changed(); })]),
            this._cardYaml(o));
        } else {
          const mk0 = rest.length;
          const isIcon = o.kind === 'icon';
          if (o.kind === 'icon') {
            const prev = h('ha-icon', { icon: o.icon || 'mdi:help', style: '--mdc-icon-size:28px' });
            const ii = h('input', { type: 'text', value: o.icon || '', placeholder: 'mdi:lightbulb' });
            ii.addEventListener('input', () => { o.icon = ii.value; prev.setAttribute('icon', ii.value); this._changed(); });
            body.append(this._row('Icon (mdi:…)', h('div', { class: 'inl' }, ii, prev)), this._txt('Icon size', () => o.icon_size, (v) => { if (v) o.icon_size = v; else delete o.icon_size; this._changed(); }, { ph: 'empty = by size', hint: 'e.g. 32px', spin: true, unit: 'px' }),
              tg('ishadow', 'Icon shadow (drop-shadow / SVG)', this._shadow(o, { text: true, inset: true, spread: true, label: 'Icon shadow', get: () => o.icon_shadow || '', set: (v) => { if (v) o.icon_shadow = v; else delete o.icon_shadow; this._changed(); } })),
              tg('istroke', 'Icon border', (() => {
                const SK = () => { const m = /^(-?[\d.]+)(?:px)?\s+(.+)$/.exec(String(o.icon_stroke || '')); return { w: m ? m[1] : '', c: m ? m[2] : '' }; };
                const setSK = (w, c) => { if (w === '' || !(parseFloat(w) > 0)) delete o.icon_stroke; else o.icon_stroke = parseFloat(w) + 'px ' + (c || 'rgba(255, 255, 255, 1)'); this._changed(); };
                return h('div', {}, this._txt('Border width', () => SK().w, (v) => { setSK(v.trim(), SK().c); }, { ph: '0 = no border', hint: 'The border is drawn around the icon shape (outside).', spin: true, unit: 'px' }),
                  this._row('Border color', this._colorBox(SK().c, (v) => { const w = SK().w; setSK(w === '' ? '2' : w, v); })));
              })()),
              /* icon animation */
              tg('ianim', 'Icon animation', h('div', {}, h('div', { class: 'g2' },
                this._row('Animation', (() => { const sl = h('select', {}, h('option', { value: '' }, SO ? '(as base)' : '(none)'), ...(SO ? [h('option', { value: 'none', selected: o.anim === 'none' }, 'No animation')] : []), ...Object.keys(ANIMS).map((k) => h('option', { value: k, selected: o.anim === k }, ANIMS[k].label))); sl.addEventListener('change', () => { if (sl.value) o.anim = sl.value; else { delete o.anim; delete o.anim_dur; delete o.anim_when; } this._changed(); this._renderSide(); }); return sl; })()),
                o.anim && ANIMS[o.anim] ? this._txt('Cycle duration (s)', () => o.anim_dur, (v) => { if (v === '' || isNaN(parseFloat(v))) delete o.anim_dur; else o.anim_dur = String(parseFloat(v)); this._changed(); }, { ph: String(ANIMS[o.anim].dur) + 's', spin: true, unit: 's' }) : null),
                o.anim && ANIMS[o.anim] ? this._chk('Animate only when the entity is active (on, open, playing…)', () => o.anim_when === 'active', (v) => { if (v) o.anim_when = 'active'; else delete o.anim_when; this._changed(); }) : null,
                o.anim && ANIMS[o.anim] ? h('div', { class: 'hint' }, 'Speed: smaller number = faster. With “only when active” the icon (or the card) must have an entity assigned.') : null)));
          } else if (o.kind === 'image') {
            /* detects the real image size and computes the height (when the automatic mode is on) */
            const probe = (url) => {
              clearTimeout(this._imgT);
              this._imgT = setTimeout(() => {
                const u = String(url || '').trim(); if (!u) { delete o.ratio; this._imgMsg && (this._imgMsg.textContent = ''); return; }
                const im = new Image();
                im.onload = () => {
                  if (o.src !== url || !im.naturalWidth) return;
                  o.ratio = im.naturalHeight / im.naturalWidth;
                  if (this._imgMsg) this._imgMsg.textContent = `Actual size: ${im.naturalWidth} × ${im.naturalHeight} px`;
                  if (imgAutoH(o)) { this._syncPos(); this._changed(); }
                };
                im.onerror = () => { if (o.src === url && this._imgMsg) this._imgMsg.textContent = 'The image could not be loaded (check the URL).'; };
                im.src = u;
              }, 350);
            };
            this._imgMsg = h('div', { class: 'hint' }, '');
            if (o.src && !(o.ratio > 0) && !/\[\[\[/.test(o.src)) probe(o.src);
            body.append(this._txt('Image URL (local /local/… or http/https)', () => o.src, (v) => { o.src = v; if (!v) delete o.ratio; this._changed(); if (!/\[\[\[/.test(v)) probe(v); else if (this._imgMsg) this._imgMsg.textContent = ''; }, { ph: '/local/image.png or a template [[[ … ]]]' }),
              this._imgMsg,
              window.McdTemplateHelper ? h('div', { style: 'margin:-2px 0 8px' }, h('button', { class: 'tb', title: 'Build the image address by clicking – e.g. the entity_picture attribute of a player', onclick: () => {
                const TH = window.McdTemplateHelper;
                const nz = (t) => String(t).replace(/let v = (?:st;|s\.state;(?: \/\* [^*]*\*\/)?)/, 'let v = V;');
                const spec = o.thSpec && o.src && nz(TH.generate(o.thSpec)) === nz(o.src) ? o.thSpec : undefined;
                this._thDlg = TH.open({ parent: this.shadowRoot, hass: this._hass, ...this._thE(this._effEnt(o, true)), spec, applyLabel: 'Insert as the image URL',
                  onApply: (js, sp) => { this._thDlg = null; o.src = js; o.thSpec = sp; delete o.ratio; this._changed(); this._renderSide(); }, onCancel: () => { this._thDlg = null; } });
              } }, h('ha-icon', { icon: 'mdi:auto-fix' }), 'Template helper (URL from entity)')) : null,
              this._chk('Manual height (otherwise calculated from the image size)', () => o.manualH, (v) => { if (v) o.manualH = true; else { delete o.manualH; if (imgAutoH(o)) this._syncPos(); } this._changed(); this._renderSide(); }),
              this._row('Fit', (() => { const s = h('select', {}, ['cover', 'contain', 'fill', 'none'].map((x) => h('option', { value: x, selected: (o.fit || 'cover') === x }, x))); s.addEventListener('change', () => { o.fit = s.value; this._changed(); }); return s; })()));
          } else {
            body.append(this._area('Text / HTML / [[[ JS template ]]]', () => o.text, (v) => { if (v === '') delete o.text; else o.text = v; this._changed(); },
              { hint: 'A template can also be used: [[[ return entity.state ]]]' }), this._helpBtn('text'));
            if (window.McdTemplateHelper) body.append(h('div', { style: 'margin:-2px 0 8px' }, h('button', { class: 'tb', title: 'Build the template by clicking – entity state or attribute, rounding, unit, value translation…', onclick: () => {
              const TH = window.McdTemplateHelper;
              const nz = (t) => String(t).replace(/let v = (?:st;|s\.state;(?: \/\* [^*]*\*\/)?)/, 'let v = V;'); /* templates saved before the fix (states[…] is an object, not a text) are still recognized */
              const spec = o.thSpec && o.text && nz(TH.generate(o.thSpec)) === nz(o.text) ? o.thSpec : undefined; /* editing a manually rewritten template would be lost */
              this._thDlg = TH.open({ parent: this.shadowRoot, hass: this._hass, ...this._thE(this._effEnt(o, true)), spec, applyLabel: 'Insert into text',
                onApply: (js, sp) => { this._thDlg = null; o.text = js; o.thSpec = sp; this._changed(); this._renderSide(); }, onCancel: () => { this._thDlg = null; } });
            } }, h('ha-icon', { icon: 'mdi:auto-fix' }), 'Template helper')));
          }
          if (PK) { /* object content (icon / text / image) = a separate block */
            const all0 = rest.splice(mk0), isTg0 = (n) => n.dataset && n.dataset.blk, g = all0.filter((n) => !isTg0(n)), keep0 = all0.filter(isTg0);
            if (g.length) rest.push(tg(o.kind === 'icon' ? 'icon' : o.kind === 'image' ? 'image' : 'text', o.kind === 'icon' ? 'Icon' : o.kind === 'image' ? 'Image' : 'Text', h('div', {}, ...g), o.kind !== 'box' && o.kind !== 'circle'));
            rest.push(...keep0);
          }
          if (o.kind !== 'image') body.append(
            o.kind === 'box' || o.kind === 'circle' || o.kind === 'text' ? tg('tcolor', 'Text color', this._cssColor('Text color', o, 'color')) : null,
            isIcon ? null : tg('tfont', 'Font size and weight', h('div', { class: 'g2' }, this._cssTxt('Font size', o, 'font-size', { px: true }),
              this._cssSel('Weight', o, 'font-weight', [['', '(default)'], ['300', 'thin'], ['400', 'normal'], ['600', 'semi-bold'], ['700', 'bold'], ['900', 'extra bold']]))),
            tg('talign', isIcon ? 'Icon alignment' : 'Text alignment and rotation', h('div', { class: isIcon ? 'g2' : 'g3' },
              this._cssSel('Alignment (horizontal)', o, 'justify-content', [['', '(default)'], ['flex-start', 'left'], ['center', 'center'], ['flex-end', 'right']]),
              this._cssSel('Alignment (vertical)', o, 'align-items', [['', '(default)'], ['flex-start', 'top'], ['center', 'center'], ['flex-end', 'bottom']]),
              isIcon ? null : this._row('Text rotation (°)', (() => { const i = h('input', { type: 'number', value: o.textRot !== undefined ? o.textRot : '', placeholder: '0' }); i.addEventListener('input', () => { if (i.value === '') delete o.textRot; else o.textRot = i.value; this._changed(); }); return i; })()))),
            tg('tpad', 'Padding', this._padding(o)),
            isIcon ? null : tg('tfam', 'Font family and text alignment', h('div', { class: 'g2' }, this._cssSel('Text-align', o, 'text-align', [['', '(default)'], ['left', 'left'], ['center', 'center'], ['right', 'right']]),
              this._cssTxt('Font', o, 'font-family'))),
            isIcon ? null : tg('tspace', 'Letter spacing and line height', h('div', { class: 'g2' }, this._cssTxt('Letter spacing', o, 'letter-spacing', { px: true }), this._cssTxt('Line height', o, 'line-height'))));
          if (o.kind === 'box' || o.kind === 'circle' || o.kind === 'text') body.append(tg('tshadow', 'Text shadow', this._shadow(o, { text: true, label: 'Text shadow', get: () => o.css['text-shadow'] || '', set: (v) => this._setCss(o, 'text-shadow', v) })));
        }
        }
        if (o.kind === 'image' && !o.manualH && !this._st) {
          const hi = this._pos && this._pos.height;
          if (hi && hi.isConnected !== false && hi.parentElement) hi.parentElement.querySelectorAll('input,button').forEach((x) => { x.disabled = true; });
          else if (hi) hi.disabled = true;
        }
        if (!this._st && !SO && !(o.kind === 'card' || o.kind === 'slider' || o.kind === 'buttons' || o.kind === 'select' || o.kind === 'lyrics' || o.kind === 'graph' || o.kind === 'gauge' || o.kind === 'camera' || o.kind === 'pager' || o.kind === 'switch' || o.kind === 'keypad')) {
          ent.append(this._txt('Entity (optional, otherwise inherited)', () => o.entity, (v) => { if (v) o.entity = v; else delete o.entity; this._changed(); }, { list: 'bcd-ent', hint: 'An object with an entity or an action is rendered as a nested button-card. Without its own entity it inherits the entity and actions (Tap, Double-tap, Hold) from the parent object or card.' }),
            ...(PK ? [] : [this._cardActions(o, () => this._renderSide())]),
            this._chk('Pass clicks through (the object does not react, the click goes to the card or object below it)', () => o.passClick, (v) => { if (v) o.passClick = true; else delete o.passClick; this._changed(); }));
          if (PK && o.kind !== 'group') dz.append(tg('act', 'Action (tap / hold)', h('div', {}, this._cardActions(o, () => this._renderSide()), h('div', { class: 'hint' }, 'Without an added action the object does not react to clicks (it inherits the action from the parent object or card).'))));
        }
        this._acc = this._acc || {};
        const sec = (id, title, kids, blocks) => {
          id = PF + id;
          const d = h('details', { class: 'acc', open: this._acc['o_' + id] === undefined ? (PK && id === 'entita') : !!this._acc['o_' + id] }, h('summary', {}, title),
            h('div', { class: 'accb' }, ...(blocks ? kids.map((k) => h('div', { class: 'blk' }, k)) : kids)));
          d.addEventListener('toggle', () => { this._acc['o_' + id] = d.open; });
          return d;
        };
        const body = h('div', {});
        if (head) body.append(head);
        if (ent.length) body.append(sec('entita', 'Entity', ent, true));
        const CDM = !PK && o.kind === 'slider' && o.slider && o.slider.cd && rest.length;
        if (CDM) {
          /* countdown: one Design section – first the slider shape, then position and rotation, finally the look (ticks, thumb, font, texts) */
          const tx = (n) => (n.textContent || '').trim(), isShape = (n) => /^(Slider shape|Orientation|Reverse direction)/.test(tx(n));
          const drop = (n) => /^(The center is by default|Thumb color|Default look of texts)/.test(tx(n));
          const isOp = (n) => /^Opacity/.test(tx(n)), isCol = (n) => /^(Track color|Slider shadow)/.test(tx(n));
          const rr = rest.filter((n) => !drop(n));
          const grp = [...dz.filter(isShape), ...dz.filter((n) => !isShape(n) && !isOp(n))].filter((n) => !drop(n));
          const grp2 = [...rr.filter(isCol), ...dz.filter(isOp)];
          const merged = [h('div', { class: 'cdgrp' }, ...grp), h('div', { class: 'cdgrp' }, ...grp2), ...rr.filter((n) => !isCol(n))]; /* shape + position = one continuous base */
          body.append(sec('dizajn', 'Design', merged, true));
        } else if (PK) {
          const tagged = dz.filter((n) => n.dataset && n.dataset.blk), always = dz.filter((n) => !(n.dataset && n.dataset.blk));
          const RL = { text: ['text', 'Text', true], icon: ['icon', 'Icon and text', true], image: ['image', 'Image', true], card: ['card', 'Embedded card', true], buttons: ['buttons', 'Buttons', true], slider: ['slider', 'Slider', true] }[o.kind] || ['text', 'Text and font', false];
          const isT = (n) => n.dataset && n.dataset.blk, restTagged = rest.filter(isT), restPlain = rest.filter((n) => !isT(n));
          const textEl = restPlain.length ? tg(RL[0], RL[1], h('div', {}, ...restPlain), RL[2]) : null;
          const typo = o.kind === 'text' || o.kind === 'icon'; /* for text and icon the font goes right after the content */
          let PL = [...(typo ? [...restTagged, ...tagged] : [...tagged, ...restTagged]), textEl].filter(Boolean);
          /* rectangle: a fixed order of settings; the four font settings are merged into one block */
          if (o.kind === 'box' || o.kind === 'text' || o.kind === 'select') {
            const TY = ['tfam', 'tfont', 'talign', 'tspace'], parts = TY.map((id) => PL.find((i) => i.dataset.blk === id)).filter(Boolean);
            if (parts.length) {
              const kids = (id) => [...(((parts.find((x) => x.dataset.blk === id)) || { children: [] }).children)];
              const [ta, fo] = kids('tfam'), [sz, wt] = kids('tfont'), [jh, av, rt] = kids('talign'), [ls, lh] = kids('tspace');
              /* order in the block: font (font, size, weight) / spacing and line height / alignment of text and content / rotation */
              const rows = [[fo, sz, wt], [ls, lh], [ta, jh, av], [rt]].filter((r) => r.some(Boolean)).map((r) => h('div', { class: r.length === 2 ? 'g2' : 'g3' }, ...r.filter(Boolean)));
              parts.forEach((x) => { delete x.dataset.blk; delete x.dataset.blkl; }); PL = PL.filter((i) => i.dataset.blk); PL.push(tg('typo', o.kind === 'select' ? 'Text settings' : 'Text – family, size, padding, alignment', h('div', {}, ...rows), parts.some((x) => x.dataset.core)));
            }
            const BO = ['geo', 'overflow', 'act', 'shape', 'tpad', 'bg', 'border', 'shadow', 'ripple', 'blend', 'text', 'typo', 'tcolor', 'tshadow', 'transition', 'mask'], rk = (i) => { const k = BO.indexOf(i.dataset.blk); return k < 0 ? 99 : k; };
            PL = PL.map((x, n) => [x, n]).sort((a, b) => rk(a[0]) - rk(b[0]) || a[1] - b[1]).map((x) => x[0]);
          }
          /* lyrics: the font and the look of the lines are merged into one "Texts" block */
          if (o.kind === 'lyrics') {
            const parts = ['tfont', 'tfam', 'lyview'].map((id) => PL.find((i) => i.dataset.blk === id)).filter(Boolean);
            if (parts.length) {
              const kids = (id) => [...(((parts.find((x) => x.dataset.blk === id)) || { children: [] }).children)];
              const [ta, fo] = kids('tfam'), [sz, wt] = kids('tfont');
              const rows = [[fo, sz, wt], [ta]].filter((r) => r.some(Boolean)).map((r) => h('div', { class: r.length === 2 ? 'g2' : 'g3' }, ...r.filter(Boolean)));
              const vw = kids('lyview');
              parts.forEach((x) => { delete x.dataset.blk; delete x.dataset.blkl; }); PL = PL.filter((i) => i.dataset.blk);
              PL.push(tg('typo', 'Texts', h('div', {}, ...rows, ...vw)));
            }
          }
          /* icon: a fixed order of settings (the same in the object and in its states) */
          if (o.kind === 'icon' || o.kind === 'image' || o.kind === 'card' || o.kind === 'slider' || o.kind === 'buttons' || o.kind === 'group' || o.kind === 'select' || o.kind === 'lyrics' || o.kind === 'graph' || o.kind === 'gauge' || o.kind === 'camera' || o.kind === 'keypad') {
            const IO = o.kind === 'keypad' ? ['kpact', 'kpdisp', 'kpkeys', 'kpfn', 'kplay', 'kpfb', 'geo', 'shape'] : o.kind === 'camera' ? ['camain', 'act', 'geo', 'shape', 'border', 'shadow', 'blend', 'mask'] : o.kind === 'gauge' ? ['gamain', 'overflow', 'gabands', 'geo', 'shape', 'bg', 'border', 'shadow', 'gatexts', 'ganeedle', 'gaticks', 'transition', 'blend', 'mask'] : o.kind === 'graph' ? ['grmain', 'grdots', 'grhover', 'geo', 'shape', 'bg', 'grcol', 'shadow', 'border', 'ganim', 'blend', 'mask'] : o.kind === 'lyrics' ? ['lymain', 'lymsg', 'geo', 'shape', 'bg', 'border', 'shadow', 'tcolor', 'typo', 'blend', 'transition'] : o.kind === 'select' ? ['selmain', 'selopts', 'geo', 'shape', 'tpad', 'bg', 'border', 'shadow', 'seltext', 'typo', 'tcolor', 'selarrow', 'sellist', 'blend', 'transition', 'mask'] : o.kind === 'group' ? ['grplay', 'geo', 'shape', 'transition', 'mask'] : o.kind === 'buttons' ? ['geo', 'shape', 'btnlay', 'buttons', 'blend', 'transition'] : o.kind === 'slider' ? ['sllay', 'slbeh', 'slrange', 'geo', 'shape', 'slcol', 'slshadow', 'slticks', 'slprog', 'slthumb', 'sltexts', 'sltxtdef', 'transition', 'mask'] : o.kind === 'card' ? ['card', 'geo', 'shape', 'transition', 'mask'] : o.kind === 'image' ? ['image', 'act', 'geo', 'shape', 'border', 'shadow', 'transition', 'mask'] : ['icon', 'act', 'geo', 'overflow', 'ripple', 'talign', 'tpad', 'shape', 'bg', 'shadow', 'border', 'color', 'ishadow', 'istroke', 'ianim', 'blend', 'transition', 'mask'], rk = (i) => { const k = IO.indexOf(i.dataset.blk); return k < 0 ? 99 : k; };
            if (o.kind === 'icon') PL.forEach((i) => { if (i.dataset.blk === 'border') i.dataset.blkl = 'Object border'; });
            if (o.kind === 'gauge') PL.forEach((i) => { if (i.dataset.blk === 'border') i.dataset.blkl = 'Object border'; if (i.dataset.blk === 'gamain') i.dataset.blkl = 'Range, shape, color, shadows'; });
            if (o.kind === 'buttons') PL.forEach((i) => { if (i.dataset.blk === 'shape') i.dataset.blkl = 'Z-index, opacity'; });
            PL = PL.map((x, n) => [x, n]).sort((a, b) => rk(a[0]) - rk(b[0]) || a[1] - b[1]).map((x) => x[0]);
            if (o.kind === 'camera') PL = PL.filter((i) => !['overflow', 'transition', 'bg'].includes(i.dataset.blk)); /* camera: without Overflow, Transition and Background color */
          }
          body.append(this._picker(o, PL, always, SDo || null));
        } else body.append(sec('dizajn', 'Design', dz, true));
        const restSec = rest.length && !CDM && !PK ? sec('rest', o.kind === 'buttons' ? 'Buttons' : o.kind === 'slider' ? (o.slider && o.slider.cd ? 'Countdown' : 'Slider') : o.kind === 'box' || o.kind === 'circle' || o.kind === 'text' ? 'Text' : o.kind === 'icon' ? 'Icon' : o.kind === 'image' ? 'Image' : o.kind === 'card' ? 'Card' : 'Uncategorized (we will sort it later)', rest, o.kind === 'slider' || o.kind === 'box' || o.kind === 'circle' || o.kind === 'text' || o.kind === 'icon' || o.kind === 'image' || o.kind === 'card') : null;
        if ((o.kind === 'buttons' || o.kind === 'slider') && restSec) body.append(restSec);
        if (xtra.length) body.append(sec('xtra', 'Uncategorized (we will sort it later)', xtra, true));
        if (o.kind !== 'buttons' && o.kind !== 'slider' && restSec) body.append(restSec);
        if (OST_KINDS.includes(o.kind) && !this._st && !SO) body.append(sec('ostav', 'States', [this._ostEditor(o)], false));
        if (!this._st && !SO && !PK) this._tabify(body, head, o.id, restSec ? restSec.querySelector('summary').textContent : '');
        if (this._st) {
          body.append(h('button', { class: 'tb danger', style: 'margin-top:8px', onclick: () => {
            const real = this._o; if (real && real.states) { delete real.states[this._st]; if (!Object.keys(real.states).length) delete real.states; }
            this._changed(); this._renderSide();
          } }, 'Cancel the edits of this object in the state'));
        }
        return h('div', { class: 'props' }, body);
      }

      /* turns the sections (details.acc) in the body into tabs: one open, a colored area below the selected tab */
      _tabify(body, head, key, defTitle) {
        const dets = [...body.children].filter((n) => n.tagName === 'DETAILS' && n.classList.contains('acc'));
        if (dets.length < 2) return;
        this._otab = this._otab || {};
        const ttl = (d) => d.querySelector('summary').textContent, titles = dets.map(ttl);
        let cur = this._otab[key]; if (!titles.includes(cur)) cur = titles.includes(defTitle) ? defTitle : titles[0];
        const bar = h('div', { class: 'otabs' }, titles.map((t) => h('button', { class: t === cur ? 'on' : '', onclick: () => { this._otab[key] = t; this._renderSide2(); } }, t)));
        const pane = h('div', { class: 'otabc' });
        dets.forEach((d) => { if (ttl(d) !== cur) d.remove(); else { d.open = true; d.classList.add('intab'); d.querySelector('summary').style.display = 'none'; pane.append(d); } });
        if (head) head.after(bar); else body.prepend(bar);
        bar.after(pane);
      }
      /* v2: object settings selection – only the chosen blocks are shown (and those that already have a value), the others are added with a select field */
      _picker(o, items, always, sd) {
        /* values with which a new rectangle is created are not considered "set" – so a new object starts only with Size and position */
        let DEF = {}; if (!sd) { try { DEF = newObj({ objects: [] }, o.kind).css || {}; } catch (e) { /* */ } }
        const ov = sd || o; /* in a state only the values that the state itself overrides are taken */
        const c = (sd ? sd.css : o.css) || {}, has = (...ks) => ks.some((k) => c[k] !== undefined && String(c[k]).trim() !== '' && String(c[k]).trim() !== DEF[k]);
        const USED = {
          geo: () => sd ? has('width', 'height', 'left', 'top') : true,
          shape: () => has('border-radius', 'transform', 'z-index', 'opacity'),
          overflow: () => has('overflow'),
          mask: () => !!(o.mask && (o.mask.is || o.mask.use)),
          lockrole: () => !!o.lockrole,
          transition: () => has('transition'),
          ganim: () => !!(o.graph && o.graph.anim),
          bg: () => has('background', 'background-color', 'background-image'),
          border: () => Object.keys(c).some((k) => /^border(?!-radius)/.test(k) && String(c[k]).trim() !== ''),
          shadow: () => has('box-shadow'),
          ripple: () => !!(ov.ripple || ov.ripple_color),
          blend: () => has('mix-blend-mode', 'background-blend-mode'),
          text: () => sd ? (sd.text !== undefined || sd.textRot !== undefined) : !!(o.text),
          icon: () => !!sd && ['icon', 'icon_size'].some((k) => sd[k] !== undefined),
          image: () => !!sd && ['src', 'fit', 'ratio', 'manualH'].some((k) => sd[k] !== undefined),
          act: () => ['tap_action', 'hold_action', 'double_tap_action'].some((k) => o[k] && o[k].action),
          cddir: () => !!((sl.cd && sl.cd.up) || sl.flipped),
          sllay: () => slHas(/^(shape|vertical|flipped|arc)/),
          slrange: () => slHas(/^(inverse|min|max|step)$/),
          slbeh: () => slHas(/^(colorFromEntity|showValue|intermediate|bubble|swipe|allowTapping)$/),
          slcol: () => slHas(/^(track|colorTrack)$/),
          slprog: () => slHas(/^(progress|zeroOp|opFrom|opTo|opVFrom|opVTo)$/),
          slshadow: () => slHas(/^shadow$/),
          slticks: () => slHas(/^(ticks|tick)/),
          slthumb: () => slHas(/^(thumb|iconColor|iconSize|radius$)/),
          sltxtdef: () => slHas(/^(valFont|valSize|valColor|valBg|valWeight|valRadius|valPad|valW|valH)$/),
          sltexts: () => (!!(sl.texts && sl.texts.length) && JSON.stringify(sl.texts) !== JSON.stringify(SDEF.texts)) || !!(sl.label || sl.centerValue),
          selmain: () => true,
          lymain: () => true,
          grmain: () => true,
          gamain: () => true,
          gabands: () => true,
          camain: () => true,
          swmain: () => !sd || swHas('onColor', 'offColor', 'thumbColor', 'thumbOffColor', 'thumbW', 'thumbH', 'pad', 'thumbRadius', 'radius', 'vertical', 'inverse', 'on'),
          swborder: () => !!(wx && [wx.tcss, wx.thcss].some((x) => x && Object.keys(x).some((k) => String(x[k]).trim() !== ''))),
          swshadow: () => swHas('trackShadow', 'thumbShadow'),
          swtxt: () => swHas('onText', 'offText', 'textColor', 'textOffColor', 'textSize', 'weight', 'font', 'textShadow', 'onIcon', 'offIcon', 'iconColor', 'iconSize', 'textPad', 'iconPad'),
          swanim: () => swHas('dur', 'ease'),
          kpact: () => !sd || kpHas(...KPG.kpact),
          kplay: () => !sd || kpHas(...KPG.kplay),
          kpdisp: () => !sd || kpHas(...KPG.kpdisp),
          kpkeys: () => !sd || kpHas(...KPG.kpkeys),
          kpfn: () => !sd || kpHas(...KPG.kpfn),
          kpfb: () => !sd || kpHas(...KPG.kpfb),
          ganeedle: () => gaHas('needle', 'needleColor', 'needleW', 'needleLen', 'hub', 'hubColor', 'needleShadow', 'needleShadowUnder', 'needleAnim', 'needleTrig', 'needleDur', 'needleAmp', 'needleRun', 'needleLoop', 'needleBack', 'needleEase', 'needleBackEase'),
          gaticks: () => gaHas('ticks', 'tickStep', 'tickLen', 'tickMinorLen', 'tickWidth', 'tickMinorWidth', 'tickGap', 'tickHideStart', 'tickHideEnd', 'tickColor', 'tickPos', 'tickNoMinor'),
          gatexts: () => !!(gax.texts && Array.isArray(gax.texts) && gax.texts.length),
          gamain: () => !!sd && gaHas('min', 'max', 'start', 'end', 'width', 'gap', 'rad', 'track', 'trackGrad', 'shadow', 'shadowUnder', 'round', 'fill'), gabands: () => !!sd && ((gax.bands !== undefined && gax.bands !== null) || gaHas('upto', 'bandMode')),
          grcol: () => grHas('fill', 'line', 'lw'),
          grdots: () => !!gx.dots || grHas('dotColor', 'dotSize'),
          grhover: () => !!gx.hover || grHas('dec', 'unit', 'bubbleBg', 'bubbleColor'),
          lyview: () => lyHas('active', 'dim', 'fade', 'lineH', 'gap', 'pad'),
          lymsg: () => lyHas('idle', 'ld', 'nf', 'instr'),
          seltext: () => selHas('ph', 'align', 'pad'),
          selarrow: () => selHas('arrow', 'icon', 'arrowSize', 'arrowColor', 'noRotate'),
          sellist: () => !!(sx.list && Object.keys(sx.list).length),
          selopts: () => !!(sx.options || sx.names),
          ishadow: () => !!ov.icon_shadow,
          istroke: () => !!ov.icon_stroke,
          camain: () => !!sd && !!(sd.camera && Object.keys(sd.camera).length),
          card: () => !!sd && sd.card !== undefined,
          ianim: () => !!(ov.anim || ov.anim_dur || ov.anim_when),
          tcolor: () => has('color'),
          color: () => has('color'),
          tfont: () => has('font-size', 'font-weight'),
          talign: () => has('justify-content', 'align-items') || (ov.textRot !== undefined && ov.textRot !== ''),
          tpad: () => Object.keys(c).some((k) => /^padding/.test(k) && String(c[k]).trim() !== '' && String(c[k]).trim() !== DEF[k]),
          tfam: () => has('text-align', 'font-family'),
          tspace: () => has('letter-spacing', 'line-height'),
          tshadow: () => has('text-shadow'),
        };
        USED.typo = () => USED.tfont() || USED.talign() || USED.tfam() || USED.tspace() || !!(USED.lyview && USED.lyview());
        const gax = (sd ? sd.gauge : o.gauge) || {}, gaHas = (...ks) => ks.some((k) => gax[k] !== undefined && String(gax[k]).trim() !== '');
        const wx = (sd ? sd.switch : o.switch) || {}, swHas = (...ks) => ks.some((k) => wx[k] !== undefined && String(wx[k]).trim() !== '');
        const kx = (sd ? sd.keypad : o.keypad) || {}, kpHas = (...ks) => ks.some((k) => kx[k] !== undefined && kx[k] !== null && (typeof kx[k] === 'object' ? Object.keys(kx[k]).some((q) => String(kx[k][q]).trim() !== '') : String(kx[k]).trim() !== ''));
        const gx = (sd ? null : o.graph) || {}, grHas = (...ks) => ks.some((k) => gx[k] !== undefined && String(gx[k]).trim() !== '');
        const lx = (sd ? null : o.lyrics) || {}, lyHas = (...ks) => ks.some((k) => lx[k] !== undefined && String(lx[k]).trim() !== '');
        const sx = (sd ? null : o.select) || {}, selHas = (...ks) => ks.some((k) => sx[k] !== undefined && sx[k] !== '' && !(k === 'arrow' && sx[k] !== false) && !(k === 'noRotate' && !sx[k]));
        const sl = (sd ? sd.slider : o.slider) || {}; let SDEF = {}; if (!sd) try { SDEF = newObj({ objects: [] }, 'slider', o.slider && o.slider.cd ? 'countdown' : undefined).slider || {}; } catch (e) { /* */ }
        const slHas = (re) => Object.keys(sl).some((k) => re.test(k) && sl[k] !== undefined && sl[k] !== null && sl[k] !== '' && sl[k] !== false && JSON.stringify(sl[k]) !== JSON.stringify(SDEF[k]));
        this._pk = this._pk || {}; this._pkS = this._pkS || new WeakMap();
        const stGet = () => sd ? this._pkS.get(sd) : this._pk[o.id], stSet = (v) => { if (sd) this._pkS.set(sd, v); else this._pk[o.id] = v; return v; };
        const st = stGet() || stSet(new Set(items.filter((i) => i.dataset.core || (USED[i.dataset.blk] || (() => false))() || (sd && Array.isArray(sd.__pk) && (sd.__pk.includes(i.dataset.blk) || (i.dataset.blk === 'typo' && ['tfont', 'talign', 'tfam', 'tspace'].some((k) => sd.__pk.includes(k)))))).map((i) => i.dataset.blk)));
        /* in a state we also remember added, still empty blocks (stored with the state; they do not go into the resulting card) */
        const savePk = () => { if (!sd) return; const l = [...st].filter((k) => typeof k === 'string'); if (l.length) sd.__pk = l; else delete sd.__pk; };
        { const cf = (i) => o.kind !== 'buttons' && o.kind !== 'gauge' && i.dataset.core || (sd && o.kind === 'text' && i.dataset.blk === 'text'); items = [...items.filter(cf), ...items.filter((i) => !cf(i))]; } /* the essence of the object (content) goes on top */
        /* in a state, removing a block also cancels the values the block set (the state then no longer overrides that property) */
        /* removing a block = return to the defaults: in a state the values are cancelled (the state does not override the property), in the base the values of a new object are restored */
        const resetSd = (blk) => {
          if (blk === 'typo') { ['tfont', 'talign', 'tfam', 'tspace', ...(o.kind === 'lyrics' ? ['lyview'] : [])].forEach(resetSd); return; }
          const T = sd || o;
          const cs = T.css || {}, dc = (re) => Object.keys(cs).forEach((k) => { if (re.test(k)) { delete cs[k]; if (!sd && DEF[k] !== undefined) cs[k] = DEF[k]; } }), dp = (...ks) => ks.forEach((k) => { delete T[k]; });
          const sub = (obj, ks) => { const x = T[obj]; if (!x) return; ks.forEach((k) => { delete x[k]; }); if (!Object.keys(x).length) delete T[obj]; };
          if (blk === 'mask') delete T.mask;
          if (blk === 'lockrole') delete T.lockrole;
          if (blk === 'act') dp('tap_action', 'hold_action', 'double_tap_action');
          if (blk === 'camain' && sd) delete T.camera;
          if (blk === 'ganeedle') sub('gauge', ['needle', 'needleColor', 'needleW', 'needleLen', 'hub', 'hubColor', 'needleShadow', 'needleShadowUnder', 'needleAnim', 'needleTrig', 'needleDur', 'needleAmp', 'needleRun', 'needleLoop', 'needleBack', 'needleEase', 'needleBackEase']);
          if (blk === 'gaticks') sub('gauge', ['ticks', 'tickStep', 'tickLen', 'tickMinorLen', 'tickWidth', 'tickMinorWidth', 'tickGap', 'tickHideStart', 'tickHideEnd', 'tickColor', 'tickPos', 'tickNoMinor']);
          if (blk === 'gatexts') sub('gauge', ['texts']);
          if (blk === 'swmain') sub('switch', ['onColor', 'offColor', 'thumbColor', 'thumbOffColor', 'thumbW', 'thumbH', 'pad', 'thumbRadius', 'radius', 'vertical', 'inverse', 'on']);
          if (blk === 'swborder') sub('switch', ['tcss', 'thcss']);
          if (blk === 'swshadow') sub('switch', ['trackShadow', 'thumbShadow']);
          if (blk === 'swtxt') sub('switch', ['onText', 'offText', 'textColor', 'textOffColor', 'textSize', 'weight', 'font', 'textShadow', 'onIcon', 'offIcon', 'iconColor', 'iconSize', 'textPad', 'iconPad']);
          if (blk === 'swanim') sub('switch', ['dur', 'ease']);
          if (KPG[blk]) sub('keypad', KPG[blk]);
          if (blk === 'grcol') sub('graph', ['fill', 'line', 'lw']);
          if (blk === 'grdots') sub('graph', ['dots', 'dotColor', 'dotSize']);
          if (blk === 'grhover') sub('graph', ['hover', 'dec', 'unit', 'bubbleBg', 'bubbleColor']);
          const GAR = { gamain: /^(min|max|start|end|width|gap|rad|track|trackGrad|shadow|shadowUnder|round|fill)$/, gabands: /^(bands|bandMode|upto)$/, ganeedle: /^(needle|hub|anim)/, gaticks: /^tick/, gatexts: /^texts$/ };
          if (GAR[blk] && T.gauge && sd) { Object.keys(T.gauge).forEach((k) => { if (GAR[blk].test(k)) delete T.gauge[k]; }); if (!Object.keys(T.gauge).length) delete T.gauge; }
          if (blk === 'lyview') sub('lyrics', ['active', 'dim', 'fade', 'lineH', 'gap', 'pad']);
          if (blk === 'lymsg') sub('lyrics', ['idle', 'ld', 'nf', 'instr']);
          if (blk === 'seltext') sub('select', ['ph', 'align', 'pad']);
          if (blk === 'selarrow') sub('select', ['arrow', 'icon', 'arrowSize', 'arrowColor', 'noRotate']);
          if (blk === 'sellist') sub('select', ['list']);
          if (blk === 'selopts') sub('select', ['options', 'names', 'labels']);
          if (blk === 'cddir' && T.slider) { if (T.slider.cd) delete T.slider.cd.up; delete T.slider.flipped; }
          const CS = { geo: /^(width|height|left|top)$/, shape: /^(border-radius|transform|z-index|opacity)$/, overflow: /^overflow$/, transition: /^transition$/, bg: /^(background|background-color|background-image)$/,
            border: /^border(?!-radius)/, shadow: /^box-shadow$/, blend: /^(mix-blend-mode|background-blend-mode)$/, tcolor: /^color$/, color: /^color$/, color: /^color$/, tfont: /^(font-size|font-weight)$/, talign: /^(justify-content|align-items)$/,
            tpad: /^padding/, tfam: /^(text-align|font-family)$/, tspace: /^(letter-spacing|line-height)$/, tshadow: /^text-shadow$/ };
          if (CS[blk]) dc(CS[blk]);
          const PR = { ripple: ['ripple', 'ripple_color'], text: ['text', 'textRot'], talign: ['textRot'], icon: ['icon', 'icon_size'], image: ['src', 'fit', 'ratio', 'manualH'], ishadow: ['icon_shadow'], istroke: ['icon_stroke'], card: ['card'], ianim: ['anim', 'anim_dur', 'anim_when'] };
          if (PR[blk]) dp(...PR[blk]);
          const SLR = { sllay: /^(shape|vertical|flipped|arc)/, slrange: /^(inverse|min|max|step)$/, slbeh: /^(colorFromEntity|showValue|intermediate|bubble|swipe|allowTapping)$/, slcol: /^(track|colorTrack)$/, slprog: /^(progress|zeroOp|opFrom|opTo|opVFrom|opVTo)$/, slshadow: /^shadow$/, slticks: /^(ticks|tick)/, slthumb: /^(thumb|iconColor|iconSize|radius$)/, sltxtdef: /^(valFont|valSize|valColor|valBg|valWeight|valRadius|valPad|valW|valH)$/ };
          if (SLR[blk] && T.slider) { Object.keys(T.slider).forEach((k) => { if (SLR[blk].test(k)) { delete T.slider[k]; if (!sd && SDEF[k] !== undefined) T.slider[k] = clone(SDEF[k]); } }); if (sd && !Object.keys(T.slider).length) delete T.slider; }
          if (blk === 'ganim' && T.graph) { ['anim', 'animDur', 'animLoop', 'animNew', 'animTap'].forEach((k) => delete T.graph[k]); }
          if (blk === 'sltexts' && T.slider) { delete T.slider.texts; delete T.slider.label; delete T.slider.centerValue; if (!sd && SDEF.texts) T.slider.texts = clone(SDEF.texts); if (sd && !Object.keys(T.slider).length) delete T.slider; }
        };
        const all = !!this._pkAll;
        const wrap = h('div', { class: 'pk' });
        const SRCH = o.kind === 'gauge'; /* search in the settings: so far only for the gauge */
        const alwaysBoxes = [];
        always.forEach((k) => { const bx = h('div', { class: 'blk' }, k); alwaysBoxes.push(bx); wrap.append(bx); });
        /* accordion: after the editor opens all blocks are collapsed; at most one is open (opening another collapses the previous one) */
        const rows = [];
        items.filter((i) => SRCH || all || i.dataset.core || st.has(i.dataset.blk)).forEach((i) => {
          const blk = i.dataset.blk, col = st.open !== blk, vis = all || !!i.dataset.core || st.has(blk);
          const arrow = h('span', { class: 'pka' }, col ? '▸' : '▾');
          const body = h('div', { class: 'blk' }, i); if (col) body.style.display = 'none';
          rows.push({ blk, arrow, body, item: i, vis });
          const hd = h('div', { class: 'pkh', title: 'Click to collapse / expand' }, h('span', { class: 'pkt' }, arrow, h('span', {}, i.dataset.blkl)), all || i.dataset.core ? null : h('button', { class: 'tb danger pkdel', title: sd ? 'Remove the setting (the values in this state are cleared)' : 'Remove the setting (the values return to defaults)', onclick: (ev) => { ev.stopPropagation(); resetSd(blk); st.delete(blk); savePk(); if (st.open === blk) st.open = null; this._changed(); this._updateStage(); this._renderSide(); } }, h('ha-icon', { icon: 'mdi:delete' })));
          const pkb = h('div', { class: 'pkb' + (col ? '' : ' open') }, hd, body);
          rows[rows.length - 1].box = pkb; if (!vis) pkb.style.display = 'none';
          hd.addEventListener('click', () => { st.open = st.open === blk ? null : blk; rows.forEach((r) => { const c = st.open !== r.blk; r.body.style.display = c ? 'none' : ''; r.arrow.textContent = c ? '▸' : '▾'; r.box.classList.toggle('open', !c); }); });
          wrap.append(pkb);
        });
        let addBar = null;
        if (SRCH) {
          /* search without diacritics; "color" also finds "Colored" */
          const nz = (x) => String(x == null ? '' : x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/farebn/g, 'farb');
          const stem = (t) => (t.length >= 5 && /[aeiouy]$/.test(t) ? t.slice(0, -1) : t);
          const leaves = (el) => [...el.querySelectorAll('.f')].filter((f) => !f.querySelector('.f'));
          const ftxt = (f) => nz([...f.children].filter((c) => c.tagName === 'LABEL' || (c.classList && c.classList.contains('hint'))).map((c) => c.textContent).join(' ') + ' ' + [...f.querySelectorAll('.hint,option,input[placeholder]')].map((c) => (c.tagName === 'INPUT' ? c.placeholder : c.textContent)).join(' '));
          const apply = (qs) => {
            const toks = nz(qs).split(/\s+/).filter(Boolean).map(stem);
            this._gaq = qs;
            const hit = (t) => toks.every((k) => t.includes(k));
            rows.forEach((r) => {
              const lv = leaves(r.item), hints = [...r.item.querySelectorAll('.hint')];
              lv.forEach((f) => { f.style.display = ''; f.style.background = ''; }); hints.forEach((x) => { x.style.display = ''; });
              if (!toks.length) { r.box.style.display = r.vis ? '' : 'none'; r.body.style.display = st.open !== r.blk ? 'none' : ''; r.arrow.textContent = st.open !== r.blk ? '▸' : '▾'; r.box.classList.toggle('open', st.open === r.blk); return; }
              const hl = hit(nz(r.item.dataset.blkl)), fm = lv.filter((f) => hit(ftxt(f)));
              if (!hl && !fm.length) { r.box.style.display = 'none'; return; }
              r.box.style.display = ''; r.body.style.display = ''; r.arrow.textContent = '▾'; r.box.classList.add('open');
              if (fm.length) {
                lv.forEach((f) => { if (fm.includes(f)) f.style.background = 'color-mix(in srgb, #ffc107 22%, transparent)'; else f.style.display = 'none'; });
                hints.forEach((x) => { if (!fm.some((f) => f.contains(x))) x.style.display = 'none'; });
              }
            });
            alwaysBoxes.forEach((b) => { b.style.display = toks.length ? 'none' : ''; });
            if (addBar) addBar.style.display = toks.length ? 'none' : '';
          };
          const qi = h('input', { type: 'search', placeholder: 'Search settings (e.g. color, thickness, shadow)…', value: this._gaq || '', style: 'width:100%;box-sizing:border-box;margin:0 0 8px' });
          qi.addEventListener('input', () => apply(qi.value));
          wrap.insertBefore(qi, wrap.firstChild);
          this._gaApply = () => apply(qi.value);
        }
        const left = items.filter((i) => !i.dataset.core && !st.has(i.dataset.blk));
        const sel = h('select', {}, h('option', { value: '' }, '+ Add setting…'), ...left.map((i) => h('option', { value: i.dataset.blk }, i.dataset.blkl)));
        sel.addEventListener('change', () => { if (sel.value) { st.add(sel.value); st.open = sel.value; savePk(); if (sd) this._changed(); this._renderSide(); } });
        const chk = h('input', { type: 'checkbox', checked: all, onchange: (e) => { this._pkAll = e.target.checked; this._renderSide(); } });
        const pkAddEl = h('div', { class: 'pkadd' }, left.length && !all ? sel : null, h('label', { style: 'display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:13px' }, chk, 'Show all settings'));
        wrap.append(pkAddEl);
        if (SRCH) { addBar = pkAddEl; if (this._gaApply) this._gaApply(); }
        return wrap;
      }
      /* main card settings selection (base and state): only the basic blocks and those with a value are shown; the others are added with the "+ Add setting" field */
      _cardPicker(key, blocks, o) {
        o = o || {};
        this._cpk = this._cpk || {};
        let S = this._cpk[key];
        if (!S) { const pre = o.saved ? o.saved() : []; S = this._cpk[key] = { set: new Set(blocks.filter((b) => b.core || pre.includes(b.id) || (b.used && b.used())).map((b) => b.id)), open: null }; }
        const all = !!this._pkAll, wrap = h('div', { class: 'pk' }), rows = [];
        const save = () => { if (o.save) o.save([...S.set].filter((id) => { const b = blocks.find((x) => x.id === id); return b && !b.core; })); };
        blocks.filter((b) => b.el && (all || S.set.has(b.id))).forEach((b) => {
          const col = S.open !== b.id, arrow = h('span', { class: 'pka' }, col ? '▸' : '▾'), body = h('div', { class: 'blk' }, b.el);
          if (col) body.style.display = 'none';
          rows.push({ id: b.id, arrow, body });
          const hd = h('div', { class: 'pkh', title: 'Click to collapse / expand' }, h('span', { class: 'pkt' }, arrow, h('span', {}, b.label)),
            all || b.core ? null : h('button', { class: 'tb danger pkdel', title: 'Remove the setting (the values return to defaults)', onclick: (ev) => { ev.stopPropagation(); if (b.reset) b.reset(); S.set.delete(b.id); if (S.open === b.id) S.open = null; save(); this._changed(); this._updateStage(); this._renderSide2(); } }, h('ha-icon', { icon: 'mdi:delete' })));
          const pkb = h('div', { class: 'pkb' + (col ? '' : ' open') }, hd, body);
          rows[rows.length - 1].box = pkb;
          hd.addEventListener('click', () => { S.open = S.open === b.id ? null : b.id; rows.forEach((r) => { const c = S.open !== r.id; r.body.style.display = c ? 'none' : ''; r.arrow.textContent = c ? '▸' : '▾'; if (r.box) r.box.classList.toggle('open', !c); }); });
          wrap.append(pkb);
        });
        const left = blocks.filter((b) => b.el && !b.core && !S.set.has(b.id));
        const sel = h('select', {}, h('option', { value: '' }, '+ Add setting…'), ...left.map((b) => h('option', { value: b.id }, b.label)));
        sel.addEventListener('change', () => { if (sel.value) { S.set.add(sel.value); S.open = sel.value; save(); this._renderSide2(); } });
        const chk = h('input', { type: 'checkbox', checked: all, onchange: (e) => { this._pkAll = e.target.checked; this._renderSide2(); } });
        wrap.append(h('div', { class: 'pkadd' }, left.length && !all ? sel : null, h('label', { style: 'display:flex;align-items:center;gap:6px;cursor:pointer;font-size:13px' }, chk, 'Show all settings')));
        return wrap;
      }
      /* a different grid in a card state: its own copy of the grid (areas, columns, rows, gap) valid only in this state */
      /* layout of objects in a state: as in the base, absolute positioning or a grid (also its own) */
      _stateLayout() {
        const sid = this._st, c = this._cfg, cur = () => (c.states && c.states[sid] && c.states[sid].grid) || null;
        const g = cur(), val = !g ? '' : g.off ? 'abs' : 'grid';
        const drop = () => { if (c.states && c.states[sid]) { delete c.states[sid].grid; if (!Object.keys(c.states[sid]).length) delete c.states[sid]; if (!Object.keys(c.states).length) delete c.states; } };
        const sel = h('select', {}, [['', 'As in the base'], ['abs', 'Absolute positioning (X / Y)'], ['grid', 'Grid (grid-template-areas)']].map(([v, l]) => h('option', { value: v, selected: val === v }, l)));
        sel.addEventListener('change', () => {
          const v = sel.value;
          if (v === '') drop();
          else if (v === 'abs') { if (gridOn(c)) { c.states = c.states || {}; (c.states[sid] = c.states[sid] || {}).grid = { off: true }; } else drop(); }
          else {
            c.states = c.states || {}; const so = (c.states[sid] = c.states[sid] || {});
            if (c.grid && Array.isArray(c.grid.areas) && c.grid.areas.some((r) => String(r).trim())) { so.grid = clone(c.grid); delete so.grid.off; } /* the grid is copied from the base (also when off), in the state it can be edited further */
            else { const top = c.objects.filter((o) => !o.hidden); so.grid = { columns: '1fr', rows: top.map((o) => (/^\d+(\.\d+)?px$/.test((o.css || {}).height || '') ? o.css.height : 'auto')).join(' ') || 'auto', areas: top.length ? top.map((o) => o.id) : ['.'] }; }
          }
          this._changed(); this._build();
        });
        return h('div', {}, this._row('Object layout in this state', sel),
          h('div', { class: 'hint' }, g && !g.off ? 'The grid is replaced by this one in this state (areas, columns, rows, gap). An object missing from the areas is placed automatically; you can add it to the areas by its ID.' : g ? 'In this state the objects are positioned absolutely (X / Y) according to the position you set for them in the state.' : 'Empty = layout as in the base. Choose it if the layout should differ in this state (another grid or switching between the grid and absolute positioning).'),
          g && !g.off ? this._gridEd(g) : null);
      }
      _cardStateForm() {
        const cl = this._layer(this._cfg), c = this._cfg, sid = this._st;
        const ov = () => (c.states && c.states[sid]) || null;
        const has = (re) => { const o2 = ov(); return !!(o2 && o2.css && Object.keys(o2.css).some((k) => re.test(k) && String(o2.css[k]).trim() !== '')); };
        const rs = (re) => () => { const o2 = ov(); if (!o2) return; if (o2.css) { Object.keys(o2.css).forEach((k) => { if (re.test(k)) delete o2.css[k]; }); if (!Object.keys(o2.css).length) delete o2.css; } if (!Object.keys(o2).length) { delete c.states[sid]; if (!Object.keys(c.states).length) delete c.states; } };
        const BG = /^(background|background-color|background-image)$/, GL = /^(-webkit-)?backdrop-filter$/, BD = /^border(?!-radius)/, SH = /^box-shadow$/, TR = /^transition$/;
        const blocks = [
          { id: 'size', label: 'Width, height, rounding', core: true, el: h('div', { class: 'g3' },
            this._cssTxt('Card width in this state', cl, 'width', { px: true, ph: c.width ? c.width + 'px' : 'as base' }),
            this._cssTxt('Card height in this state', cl, 'height', { px: true, ph: c.height ? c.height + 'px' : 'as base' }),
            this._cssTxt('Corner radius', cl, 'border-radius', { px: true }),
            h('div', { class: 'r4', style: 'grid-column:1/-1' },
              this._cssTxt('Min. width', cl, 'min-width', { px: true, ph: '–', nohint: true }),
              this._cssTxt('Max. width', cl, 'max-width', { px: true, ph: '–', nohint: true }),
              this._cssTxt('Min. height', cl, 'min-height', { px: true, ph: '–', nohint: true }),
              this._cssTxt('Max. height', cl, 'max-height', { px: true, ph: '–', nohint: true }))) },
          { id: 'lay', label: 'Object layout (absolute / grid)', core: true, el: this._stateLayout() },
          { id: 'ripple', label: 'Ripple effect', el: this._ripple(cl), used: () => !!(ov() && (ov().ripple || ov().ripple_color)), reset: () => { const o2 = ov(); if (!o2) return; delete o2.ripple; delete o2.ripple_color; if (!Object.keys(o2).length) { delete c.states[sid]; if (!Object.keys(c.states).length) delete c.states; } } },
          { id: 'bg', label: 'Background color', el: this._background(cl), used: () => has(BG), reset: rs(BG) },
          { id: 'bgimg', label: 'Background image', el: this._cardBgImage(cl), used: () => !!(ov() && ov().bg_image && ov().bg_image.src), reset: () => { const o2 = ov(); if (!o2) return; delete o2.bg_image; if (!Object.keys(o2).length) { delete c.states[sid]; if (!Object.keys(c.states).length) delete c.states; } } },
          { id: 'glass', label: 'Glass (blur behind the card)', el: this._glass(cl), used: () => has(GL), reset: rs(GL) },
          { id: 'border', label: 'Border', el: this._border(cl), used: () => has(BD), reset: rs(BD) },
          { id: 'shadow', label: 'Card shadow', el: this._shadow(cl), used: () => has(SH), reset: rs(SH) },
          { id: 'blend', label: 'Background layer blending', el: this._blend(cl, true), used: () => has(/^background-blend-mode$/), reset: rs(/^background-blend-mode$/) },
          { id: 'overflow', label: 'Overflow (clip content)', el: this._cssSel('Overflow', cl, 'overflow', [['', '(default)'], ['visible', 'visible – the content may overflow'], ['hidden', 'hidden – the content is clipped'], ['auto', 'auto – shows scrollbars'], ['clip', 'clip']]), used: () => has(/^overflow(-[xy])?$/), reset: rs(/^overflow(-[xy])?$/) },
          { id: 'transition', label: 'Transition into this state', el: this._cssTxt('Transition into this state', cl, 'transition', { ph: 'all 0.2s ease', hint: 'Smooth transition when the look changes (e.g. on a state or hover), written as a CSS transition: property, duration, easing – e.g. all 0.2s ease. It applies to the change into the given look: if you set it in a state, it applies on the transition into that state, if in the base, on the return.' }), used: () => has(TR), reset: rs(TR) },
        ].filter(Boolean);
        const saved = () => (ov() && Array.isArray(ov().__pk) ? ov().__pk : []);
        const save = (list) => { if (list.length) { c.states = c.states || {}; (c.states[sid] = c.states[sid] || {}).__pk = list; } else if (ov()) { delete ov().__pk; if (!Object.keys(ov()).length) { delete c.states[sid]; if (!Object.keys(c.states).length) delete c.states; } } };
        return h('div', { class: 'props' },
          h('div', { class: 'hint', style: 'margin-bottom:8px' }, 'Only differences from the base are stored. You add other card settings in this state with the “+ Add setting” field.'),
          this._cardPicker('__cardst:' + sid, blocks, { saved, save, reset: true }));
      }
      _buildCard(body) {
        const c = this._cfg;
        if (this._st) { body.append(this._statesEd(this._st)); return; }
        /* sections (accordion) – the content will be added gradually */
        this._acc = this._acc || {};
        const sec = (id, title, ...kids) => {
          const d = h('details', { class: 'acc', open: !!this._acc[id] }, h('summary', {}, title),
            h('div', { class: 'accb' }, ...(kids.length && id !== 'rest' && id !== 'dizajn' ? kids.map((k) => h('div', { class: 'blk' }, k)) : kids.length ? kids : [h('div', { class: 'hint' }, '(empty so far)')])));
          d.addEventListener('toggle', () => { this._acc[id] = d.open; });
          return d;
        };
        /* card states are at the bottom below the design settings – the same as for objects */
        body.append(
          sec('entita', 'Entity',
            this._txt('Default card entity', () => c.entity, (v) => { if (v) c.entity = v; else delete c.entity; this._changed(); }, { list: 'bcd-ent', hint: 'All objects inherit it (available in templates as entity).' }),
            this._cardActions(c)), sec('dizajn', 'Design', ...this._cardDesign()), sec('keypad', 'Keypad (for the “Keypad key” action)', this._cardKeypad()), sec('lock', 'Card lock', this._cardLock()), sec('import', 'Import from button-card (YAML)', this._importBox()));
        this._tabify(body, null, '__card', 'Design');
      }

      /* import of a finished custom:button-card: it splits it into objects, what it does not know it drops and lists */
      _importBox() {
        const ta = h('textarea', { class: 'ymlbox', spellcheck: 'false', placeholder: 'Paste the custom:button-card YAML here …', style: 'min-height:160px' });
        const msg = h('div', { class: 'hint' });
        const setMsg = (t, bad) => { msg.textContent = t; msg.style.color = bad ? 'var(--error-color,#f44336)' : ''; };
        const load = h('button', { class: 'tb', onclick: () => {
          const src = ta.value; if (!src.trim()) return setMsg('Paste the card YAML.', true);
          let res, fixed = false;
          try { res = importConfig(parseYaml(src)); } catch (e1) {
            try { res = importConfig(parseYaml(fixYamlIndent(src))); fixed = true; } catch (e2) {
              let af = null; try { af = autoFixYaml(fixYamlIndent(src)) || autoFixYaml(src); } catch (e3) { af = null; }
              try { if (!af) throw e2; res = importConfig(parseYaml(af)); fixed = true; } catch (e4) { return setMsg('Error: ' + (e2 && e2.message ? e2.message : e2) + ' (the automatic indentation fix did not help; check the indentation on the shown line)', true); }
            }
          }
          if (fixed) res.notes.push('The indentation of the pasted YAML was fixed automatically.');
          this._undoCfg = clone(this._cfg);
          this._pk = {}; this._cfg = res.cfg; this._sel = null; this._st = ''; this._mode = 'design'; this._note = res.notes;
          this._emit(); this._build();
        } }, h('ha-icon', { icon: 'mdi:tray-arrow-down' }), 'Import');
        const bar = h('div', { class: 'bar' }, load);
        if (this._undoCfg) bar.append(h('button', { class: 'tb', onclick: () => {
          this._pk = {}; this._cfg = normalize(this._undoCfg); this._undoCfg = null; this._sel = null; this._st = ''; this._note = ['The import was undone.'];
          this._emit(); this._mode = 'design'; this._build();
        } }, 'Undo the last import'));
        return h('div', {}, h('div', { class: 'hint', style: 'margin-bottom:8px' }, 'Paste the YAML of a custom:button-card and click “Import”. The card is broken down into objects (texts, icons, shapes, nested cards, states). The current design is replaced – you can undo it with the “Undo the last import” button. What the import does not recognize is dropped and listed.'), bar, msg, ta);
      }
      /* card actions: none by default; added with the "Add action" button */
      _cardActions(c, rr) {
        const KEYS = [['tap_action', 'Tap'], ['double_tap_action', 'Double-tap'], ['hold_action', 'Hold']];
        const wrap = h('div', {});
        this._actOpen = this._actOpen || new WeakMap();
        const opened = () => { let st = this._actOpen.get(c); if (!st) { st = new Set(); this._actOpen.set(c, st); } return st; };
        const rerender = rr || (() => this._build());
        KEYS.filter(([k]) => c[k]).forEach(([k, l]) => {
          const rm = h('button', { class: 'tb danger', title: 'Remove action', style: 'padding:2px 6px', onclick: (ev) => { ev.preventDefault(); ev.stopPropagation(); delete c[k]; opened().delete(k); this._changed(); rerender(); } }, h('ha-icon', { icon: 'mdi:delete' }));
          const det = h('details', { class: 'item act', open: opened().has(k) },
            h('summary', { style: 'display:flex;align-items:center;gap:6px;cursor:pointer' }, h('span', { style: 'flex:1' }, l + ' – ' + (ACTION_LBL[c[k].action] || c[k].action || '(none)')), rm),
            this._actionEd(l, c, k));
          det.addEventListener('toggle', () => { if (det.open) opened().add(k); else opened().delete(k); });
          wrap.append(det);
        });
        const rest = KEYS.filter(([k]) => !c[k]);
        if (!KEYS.some(([k]) => c[k])) wrap.append(h('div', { class: 'hint' }, 'No action yet.'));
        if (rest.length) {
          const sel = h('select', {}, h('option', { value: '' }, '+ Add action…'), rest.map(([k, l]) => h('option', { value: k }, l)));
          sel.addEventListener('change', () => { if (!sel.value) return; c[sel.value] = { action: 'more-info' }; opened().add(sel.value); this._changed(); rerender(); });
          wrap.append(sel);
        }
        return wrap;
      }
      _buildCardRest(body) {
        const c = this._cfg;
        body.append(
          this._freeCss(c, ROOT_STRUCT),
          this._area('extra_styles (e.g. @keyframes)', () => c.extra_styles, (v) => { if (v === '') delete c.extra_styles; else c.extra_styles = v; this._changed(); },
            { ph: '@keyframes pulse { 0%{opacity:1} 50%{opacity:.4} 100%{opacity:1} }', hint: 'Then use in the object CSS: animation: pulse 2s infinite' }),
          this._json('Extra configuration (merged into the root)', () => c.extra, (v) => { if (v === undefined) delete c.extra; else c.extra = v; this._changed(); }));
      }
      /* card background blur (backdrop-filter: blur + optional saturation) – "glass" */
      _glass(c) {
        const get = () => String((c.css && c.css['backdrop-filter']) || '');
        const BL = /blur\(\s*([\d.]+)(?:px)?\s*\)/, SA = /saturate\(\s*([\d.]+)%?\s*\)/;
        const apply = (blur, sat) => {
          const rest = get().replace(BL, '').replace(SA, '').replace(/\s+/g, ' ').trim();
          const v = [blur > 0 ? `blur(${blur}px)` : '', sat >= 0 && sat !== 100 ? `saturate(${sat}%)` : '', rest].filter(Boolean).join(' ');
          this._setCss(c, 'backdrop-filter', v);
        };
        const cur = () => { const b = BL.exec(get()), s2 = SA.exec(get()); return { b: b ? parseFloat(b[1]) : 0, s: s2 ? parseFloat(s2[1]) : 100 }; };
        return h('div', {},
          h('div', { class: 'sec' }, 'Background blur (glass)'),
          h('div', { class: 'g2' },
            this._txt('Blur', () => (cur().b ? cur().b + 'px' : ''), (v) => apply(parseFloat(v) || 0, cur().s), { spin: true, unit: 'px', ph: '0px' }),
            this._txt('Saturation of the colors behind the card', () => (cur().s !== 100 ? cur().s + '%' : ''), (v) => { const n = parseFloat(v); apply(cur().b, isNaN(n) ? 100 : Math.max(0, n)); }, { spin: true, unit: '%', ph: '100%' })),
          h('div', { class: 'hint' }, 'Blurs what is behind the card (the dashboard background image, other cards). It is visible only through a semi-transparent card background, e.g. rgba(255,255,255,0.15). Empty or 0 = no blur.'));
      }
      _cardDesign() {
        const c = this._cfg, cs = () => c.css || {};
        const has = (re) => Object.keys(cs()).some((k) => re.test(k) && String(cs()[k]).trim() !== '');
        const rcs = (re) => () => { const x = c.css; if (!x) return; Object.keys(x).forEach((k) => { if (re.test(k)) delete x[k]; }); };
        const blocks = [
          { id: 'lay', label: 'Object layout (absolute / grid)', core: true, el: this._gridEd() },
          { id: 'size', label: 'Width, height, rounding', core: true, el: h('div', { class: 'g3' },
            this._txt('Width (px or %)', () => c.width, (v) => { if (v.trim() === '') delete c.width; else c.width = dimIn(v); this._changed(); this._updateStage(); }, { ph: '100 %', hint: 'A number = px, or e.g. 100%.' }),
            this._txt('Height (px or %)', () => c.height, (v) => { if (v.trim() === '') delete c.height; else c.height = dimIn(v); this._changed(); this._updateStage(); }, { ph: '200', hint: 'A number = px; 100% works only if the parent has a fixed height.' }),
            this._cssTxt('Corner radius', c, 'border-radius', { px: true }),
            h('div', { class: 'r4', style: 'grid-column:1/-1' },
              this._cssTxt('Min. width', c, 'min-width', { px: true, ph: '–', nohint: true }),
              this._cssTxt('Max. width', c, 'max-width', { px: true, ph: '–', nohint: true }),
              this._cssTxt('Min. height', c, 'min-height', { px: true, ph: '–', nohint: true }),
              this._cssTxt('Max. height', c, 'max-height', { px: true, ph: '–', nohint: true })),
            h('div', { class: 'hint', style: 'grid-column:1/-1;margin-top:-2px' }, 'Size limits: a number = px, or e.g. 50 %; empty = no limit.')) },
          /* removing the block returns the card properties to the defaults */
          { id: 'ripple', label: 'Ripple effect', el: this._ripple(c), used: () => !!(c.ripple || c.ripple_color), reset: () => { delete c.ripple; delete c.ripple_color; } },
          { id: 'bg', label: 'Background color', el: this._background(c, true), used: () => has(/^(background|background-color|background-image)$/), reset: rcs(/^(background|background-color|background-image)$/) },
          { id: 'bgimg', label: 'Background image', el: this._cardBgImage(c), used: () => !!(c.bg_image && c.bg_image.src), reset: () => { delete c.bg_image; } },
          { id: 'glass', label: 'Glass (blur behind the card)', el: this._glass(c), used: () => has(/^(-webkit-)?backdrop-filter$/), reset: rcs(/^(-webkit-)?backdrop-filter$/) },
          { id: 'border', label: 'Border', el: this._border(c), used: () => has(/^border(?!-radius)/), reset: rcs(/^border(?!-radius)/) },
          { id: 'shadow', label: 'Card shadow', el: this._shadow(c), used: () => has(/^box-shadow$/), reset: rcs(/^box-shadow$/) },
          { id: 'blend', label: 'Blending with the backdrop', el: h('div', {}, this._blend(c), (c.css && (c.css['background-blend-mode'] || /gradient\(/i.test(c.css.background || ''))) ? this._blend(c, true) : null), used: () => has(/^(mix-blend-mode|background-blend-mode)$/), reset: rcs(/^(mix-blend-mode|background-blend-mode)$/) },
          { id: 'overflow', label: 'Overflow (clip content)', el: this._cssSel('Overflow', c, 'overflow', [['', '(default)'], ['visible', 'visible – the content may overflow'], ['hidden', 'hidden – the content is clipped'], ['auto', 'auto – shows scrollbars'], ['clip', 'clip']]), used: () => has(/^overflow(-[xy])?$/), reset: rcs(/^overflow(-[xy])?$/) },
          { id: 'transition', label: 'Transition', el: this._cssTxt('Transition', c, 'transition', { ph: 'all 0.2s ease', hint: 'Smooth transition when the look changes (e.g. on a state or hover), written as a CSS transition: property, duration, easing – e.g. all 0.2s ease. It applies to the change into the given look: if you set it in a state, it applies on the transition into that state, if in the base, on the return.' }), used: () => has(/^transition$/), reset: rcs(/^transition$/) },
        ];
        return [this._cardPicker('__card', blocks)];
      }

      /* background image of the whole card: a URL or a template (helper), fit and position */
      _cardBgImage(c) {
        const bi = c.bg_image || {};
        const upd = (k, v) => { const n = Object.assign({}, c.bg_image || {}); if (v === '' || v == null) delete n[k]; else n[k] = v; if (!n.src) delete c.bg_image; else c.bg_image = n; this._changed(); };
        const sel = (opts, cur, fn) => { const x = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: (cur || '') === v }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
        const out = [h('div', { class: 'sec' }, 'Card background image'),
          this._txt('Image URL (/local/… , http/https or a template [[[ … ]]])', () => (c.bg_image || {}).src, (v) => upd('src', v.trim()), { ph: '/local/background.jpg' })];
        if (window.McdTemplateHelper) out.push(h('div', { style: 'margin:-2px 0 8px' }, h('button', { class: 'tb', title: 'Build the image address by clicking – e.g. the entity_picture attribute of a player', onclick: () => {
          const TH = window.McdTemplateHelper, cur = c.bg_image || {};
          const nz = (t) => String(t).replace(/let v = (?:st;|s\.state;(?: \/\* [^*]*\*\/)?)/, 'let v = V;');
          const spec = cur.thSpec && cur.src && nz(TH.generate(cur.thSpec)) === nz(cur.src) ? cur.thSpec : undefined;
          this._thDlg = TH.open({ parent: this.shadowRoot, hass: this._hass, ...this._thE(c.entity), spec, applyLabel: 'Insert as the background URL',
            onApply: (js, sp) => { this._thDlg = null; c.bg_image = Object.assign({}, c.bg_image || {}, { src: js, thSpec: sp }); this._changed(); this._build(); }, onCancel: () => { this._thDlg = null; } });
        } }, h('ha-icon', { icon: 'mdi:auto-fix' }), 'Template helper (URL from entity)')));
        if (bi.src) {
          out.push(h('div', { class: 'g2' },
            this._row('Fit', sel([['cover', 'Fill (cover)'], ['contain', 'Whole image (contain)'], ['stretch', 'Stretch (100 % × 100 %)'], ['auto', 'Original size'], ['repeat', 'Tile (repeat)']], bi.fit || 'cover', (v) => upd('fit', v === 'cover' ? '' : v))),
            this._row('Position', sel([['center', 'Center'], ['top', 'Top'], ['bottom', 'Bottom'], ['left', 'Left'], ['right', 'Right'], ['top left', 'Top left'], ['top right', 'Top right'], ['bottom left', 'Bottom left'], ['bottom right', 'Bottom right']], bi.pos || 'center', (v) => { upd('x', ''); upd('y', ''); upd('pos', v === 'center' ? '' : v); this._renderSide2(); }))));
          /* sliders: size in % and offset on the X / Y axes (50 % = center) */
          const sld = (label, key, min, max, dflt, unit, hint) => {
            const has = () => (c.bg_image || {})[key] != null && (c.bg_image || {})[key] !== '';
            const cur = has() ? +c.bg_image[key] : dflt;
            const rg = h('input', { type: 'range', min, max, step: 1, value: cur, style: 'flex:1;min-width:0' });
            const lab = h('span', { class: 'hint', style: 'min-width:54px;text-align:right' }, has() ? cur + ' ' + unit : 'auto');
            rg.addEventListener('input', () => { lab.textContent = rg.value + ' ' + unit; upd(key, +rg.value); if (key === 'x' || key === 'y') { const o = c.bg_image; if (o.pos) { delete o.pos; } } });
            const rs = h('button', { class: 'tb danger', title: 'Restore defaults', onclick: () => { upd(key, ''); this._renderSide2(); } }, '✕');
            return this._row(label, h('div', { class: 'inl' }, rg, lab, rs), hint ? h('div', { class: 'hint' }, hint) : null);
          };
          out.push(sld('Image opacity', 'opacity', 0, 100, 100, '%', '100 % = fully visible. Below 100 % the image is rendered as a separate layer below the objects.'),
            sld('Image blur', 'blur', 0, 40, 0, 'px', '0 = sharp. The blur is also done on a separate layer below the objects.'));
          out.push(sld('Image size', 'zoom', 10, 400, 100, '%', 'In % of the card width, scales around the chosen position (center by default). Empty = by Fit.'),
            sld('X offset (horizontal)', 'x', 0, 100, 50, '%', '0 % = left edge of the image at the left edge of the card, 50 % = center, 100 % = right edge.'),
            sld('Y offset (vertical)', 'y', 0, 100, 50, '%', '0 % = top edge, 50 % = center, 100 % = bottom edge.'));
        }
        return h('div', {}, ...out);
      }
      /* Mask block: an object can be a mask (it is not displayed, only its shape is used) and / or use the mask of another object */
      _maskForm(o) {
        const M = o.mask = o.mask || {};
        const clean = () => { if (!M.is && !M.use) delete o.mask; else { if (!M.use) delete M.mode; } };
        const done = () => { clean(); this._changed(); this._updateStage(); this._renderSide(); };
        const masks = []; walk(this._cfg.objects, (q) => { if (q.id !== o.id && q.mask && q.mask.is) masks.push(q); });
        const stt = !!o.__sd; /* object state: overrides only the mask selection and the mode (the rest is taken from the main object) */
        const sel = h('select', {}, h('option', { value: '' }, stt ? '(as the main object)' : '(none)'), ...(stt ? [h('option', { value: '-', selected: M.use === '-' }, '(no mask in this state)')] : []), ...masks.map((q) => h('option', { value: q.id, selected: M.use === q.id }, (q.name || q.id) + ' (' + q.id + ')')));
        sel.addEventListener('change', () => { if (sel.value) M.use = sel.value; else delete M.use; done(); });
        const mode = h('select', {}, [['', 'Cut out – there will be a hole where the mask is'], ['in', 'Clip – only the part in the mask shape remains']].map(([v, l]) => h('option', { value: v, selected: (M.mode || '') === v }, l)));
        mode.addEventListener('change', () => { if (mode.value) M.mode = mode.value; else delete M.mode; done(); });
        const ok = !M.use || M.use === '-' || !!maskCss(o, this._cfg);
        return h('div', {},
          stt ? null : this._chk(o.kind === 'group' ? 'This group is a mask (it is not shown; the mask shape is made by the objects in it, not the whole group)' : 'This object is a mask (it is not shown, only its shape is used)', () => !!M.is, (v) => { if (v) M.is = true; else delete M.is; done(); }),
          h('div', { class: 'hint' }, 'A mask is an object with a shape (circle, rounded rectangle). On the canvas it is only indicated by a dashed frame, on the card it is not visible. The mask opacity (opacity) determines how strongly it masks: at 50 % the target is covered (or kept) only by half.'),
          this._row('Apply mask from…', sel, masks.length ? null : h('div', { class: 'hint' }, 'No object is marked as a mask yet.')),
          M.use && M.use !== '-' ? this._row('Method of use', mode) : null,
          M.use && !ok ? h('div', { class: 'hint', style: 'color:#b3261e' }, 'The mask is not applied: the object and the mask must have a width and height in px and a position in absolute layout (a card without a grid or a group “Absolute position”).') : null);
      }
      /* Select object: the field looks like a white rectangle, clicking it expands a list of options (an input_select / select entity or custom options) */
      _gaugeForm(o) {
        const G = o.gauge = o.gauge || {};
        const U = (k, v) => { if (v === '' || v == null || v === false && k !== 'needle' && k !== 'value') delete G[k]; else G[k] = v; this._changed(); this._updateStage(); };
        const N = (label, k, ph, hint) => this._txt(label, () => G[k], (v) => U(k, v.trim()), { ph, hint, spin: true });
        const arcShadow = h('div', {},
          this._shadow(o, { label: 'Gauge shadow (arc)', get: () => G.shadow || '', set: (v) => U('shadow', v) }),
          this._chk('Draw the outer shadow also under the arc (shows through transparent colors)', () => !!G.shadowUnder, (v) => U('shadowUnder', v ? true : '')),
          h('div', { class: 'hint' }, 'The shadow is cast from the whole arc at once (independent of the color bands). The outer shadow is only around the arc, not under it or in the bands; the inner (inset) one lies above all bands and only inside the arc.'));
        const needleShadow = h('div', {},
          this._shadow(o, { label: 'Needle shadow', get: () => G.needleShadow || '', set: (v) => U('needleShadow', v) }),
          this._chk('Draw the outer shadow also under the needle (shows through a transparent color)', () => !!G.needleShadowUnder, (v) => U('needleShadowUnder', v ? true : '')));
        const ent = [this._txt('Entity (numeric, e.g. sensor.temperature)', () => o.entity, (v) => { if (v) o.entity = v; else delete o.entity; this._changed(); this._updateStage(); }, { list: 'bcd-ent', hint: 'The gauge only displays the value, it cannot control anything. Without its own entity the card entity is used.' }),
          this._txt('Attribute (optional)', () => G.attr, (v) => U('attr', v.trim()), { ph: 'empty = entity state' })];
        const main = h('div', {},
          h('div', { class: 'g2' }, N('Minimum', 'min', '0'), N('Maximum', 'max', '100')),
          h('div', { class: 'g2' }, N('Arc start (angle)', 'start', '-120'), N('Arc end (angle)', 'end', '120')),
          h('div', { class: 'hint' }, '0° = top, the angle grows clockwise. Semicircle: -90 and 90; horseshoe: -120 and 120.'),
          h('div', { class: 'g2' }, N('Arc thickness (px)', 'width', '14'), N('Gap between bands (px)', 'gap', '0')),
          N('Arc radius (%)', 'rad', '100', '100 = the largest possible arc; a smaller number shrinks the arc (the center stays) – a bigger gap to the object / track edge.'),
          this._row('Arc track color', this._colorBox(G.track || '', (v) => U('track', v))),
          (() => {
            const box = h('div', {});
            const T = () => G.trackGrad = G.trackGrad || {};
            const chg = () => { this._changed(); this._updateStage(); };
            const drawT = () => {
              const TG = G.trackGrad || {}, on = !!TG.on, a0 = parseFloat(G.start), a1 = parseFloat(G.end);
              const L = on ? (TG.stops = Array.isArray(TG.stops) ? TG.stops : []) : [];
              box.replaceChildren(
                this._chk('Conic gradient of the track (instead of a single color)', () => !!(G.trackGrad && G.trackGrad.on), (v) => {
                  const t = T(); t.on = v ? true : undefined; if (!v) delete t.on;
                  if (v && !(Array.isArray(t.stops) && t.stops.length)) t.stops = [{ at: String(isNaN(a0) ? -120 : a0), color: 'rgba(33, 150, 243, 1)' }, { at: String(isNaN(a1) ? 120 : a1), color: 'rgba(244, 67, 54, 1)' }];
                  chg(); drawT();
                }),
                on ? h('div', {},
                  h('div', { class: 'hint', style: 'margin-bottom:6px' }, 'The gradient is drawn only in the arc track. The color bands (below) stay above it. The gradient center is always the needle center. The color position is an angle, the same as the arc Start / End (0° = top, clockwise).'),
                  ...L.map((b, i) => h('div', { style: 'display:grid;grid-template-columns:1fr auto auto;gap:6px;align-items:end;margin:4px 0' },
                    this._txt('Position (°)', () => b.at, (v) => { b.at = v.trim(); chg(); }, { ph: '0', spin: true }),
                    this._colorBox(b.color || '', (v) => { b.color = v; chg(); }),
                    h('button', { class: 'tb danger', title: 'Remove color', onclick: () => { L.splice(i, 1); chg(); drawT(); } }, '✕'))),
                  h('button', { class: 'tb', onclick: () => { const last = L[L.length - 1]; L.push({ at: String(last && !isNaN(parseFloat(last.at)) ? parseFloat(last.at) + 30 : 0), color: 'rgba(255, 193, 7, 1)' }); chg(); drawT(); } }, h('ha-icon', { icon: 'mdi:plus' }), 'Add color')) : null);
            };
            drawT(); return box;
          })(),
          arcShadow,
          this._chk('Rounded ends', () => !!G.round, (v) => U('round', v ? true : '')));
        const bands = h('div', {});
        const drawB = () => {
          const L = G.bands = G.bands || [];
          bands.replaceChildren(
            this._chk('Color the bands only up to the current value', () => !!G.upto, (v) => U('upto', v ? true : '')),
            this._row('Band display', (() => { const sel = h('select', {}, [['', 'Bands (sharp boundaries)'], ['grad', 'Conic gradient (smooth transitions)']].map(([v, l]) => h('option', { value: v, selected: (G.bandMode || '') === v }, l))); sel.addEventListener('change', () => { U('bandMode', sel.value); drawB(); }); return sel; })()),
            G.bandMode === 'grad' ? h('div', {}, h('div', { class: 'hint', style: 'margin-bottom:6px' }, 'The bands are defined the same way, but the colors blend smoothly: a band color applies across the whole band and the transitions are at the boundaries between bands. The gradient center is always the needle center. It is drawn only in the range of the bands (and up to the current value if “only up to value” is on).'),) : null,
            h('div', { class: 'hint', style: 'margin-bottom:6px' }, 'Each band has a value range and a color. Empty “from” = from the minimum, empty “to” = up to the maximum.'),
            ...L.map((b, i) => h('div', { style: 'display:grid;grid-template-columns:1fr 1fr auto auto;gap:6px;align-items:end;margin:4px 0' },
              this._txt('From', () => b.from, (v) => { if (v.trim()) b.from = v.trim(); else delete b.from; this._changed(); this._updateStage(); }, { ph: 'min', spin: true }),
              this._txt('To', () => b.to, (v) => { if (v.trim()) b.to = v.trim(); else delete b.to; this._changed(); this._updateStage(); }, { ph: 'max', spin: true }),
              this._colorBox(b.color || '', (v) => { b.color = v; this._changed(); this._updateStage(); }),
              h('button', { class: 'tb danger', title: 'Remove band', onclick: () => { L.splice(i, 1); this._changed(); this._updateStage(); drawB(); } }, '✕'))),
            h('button', { class: 'tb', onclick: () => { const last = L[L.length - 1]; L.push({ from: last && last.to !== undefined ? last.to : '', color: 'rgba(255, 193, 7, 1)' }); if (L[L.length - 1].from === '') delete L[L.length - 1].from; this._changed(); this._updateStage(); drawB(); } }, h('ha-icon', { icon: 'mdi:plus' }), 'Add band'),
            ...(L.length ? [] : [this._row('Arc color without bands', this._colorBox(G.fill || '', (v) => U('fill', v)))]));
        };
        drawB();
        const needle = h('div', {},
          this._chk('Show the needle', () => G.needle !== false, (v) => U('needle', v ? '' : false)),
          this._row('Needle color', this._colorBox(G.needleColor || '', (v) => U('needleColor', v))),
          h('div', { class: 'g2' }, N('Needle thickness (px)', 'needleW', '4'), N('Needle length (% of radius)', 'needleLen', '92')),
          h('div', { class: 'g2' }, N('Needle hub – diameter (px)', 'hub', 'auto'), this._row('Hub color', this._colorBox(G.hubColor || '', (v) => U('hubColor', v)))),
          needleShadow,
          (() => {
            const sel = (opts, cur, fn) => { const x = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: (cur || '') === v }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
            const EA = (label, key, defLabel) => this._row(label, sel([['', '(default: ' + defLabel + ')'], ...NEEDLE_EASE], G[key], (v) => U(key, v)));
            const stt = !!o.__sd, an = G.needleAnim || '', anOn = an === 'shake' || an === 'sweep'; /* in a state "no animation" = the value none (empty = as the base) */
            return h('div', {},
              this._row('Needle animation', sel([stt ? ['', '(as base)'] : ['', 'no animation'], ...(stt ? [['none', 'no animation']] : []), ['shake', 'shake (back and forth around the value)'], ['sweep', 'sweep from zero to the value']], an, (v) => { U('needleAnim', v); this._renderSide(); })),
              anOn ? h('div', {},
                h('div', { class: 'g2' }, N(an === 'shake' ? 'Period of one swing (ms)' : 'Sweep duration (ms)', 'needleDur', an === 'shake' ? '300' : '900'), an === 'shake' ? N('Amplitude (± degrees)', 'needleAmp', '3') : null),
                h('div', { class: 'g2' }, ...(an === 'shake' ? [EA('Shake easing', 'needleEase', 'ease-in-out (slow start and end)')] : [EA('Sweep easing (up)', 'needleEase', 'smooth, slows at the end'), EA('Return easing (down)', 'needleBackEase', 'ease-in-out (slow start and end)')])),
                h('div', { class: 'g2' }, an === 'shake' ? N('Shake duration (s)', 'needleRun', '0 = always') : N('Duration of the return to zero (ms)', 'needleBack', 'half of the sweep'), N('Restart after (s)', 'needleLoop', '0 = do not repeat')),
                h('div', { class: 'hint' }, an === 'shake' ? 'Shake duration: how long the needle shakes (empty = always). Restart after: a pause after the shake ends, then the shake starts again (makes sense with a set duration).' : 'Restart after: a pause after the sweep ends. Then the needle returns to zero (Return duration) and sweeps again (empty = only once).'),
                h('div', { class: 'hint' }, 'You set the start on mouse hover or another change in the object state (e.g. “@hover”).')) : null);
          })());
        const pnum = (v) => { const x = parseFloat(v); return isNaN(x) ? '' : String(x); };
        const tickPosOpts = [['out', 'Outside (around the arc)'], ['in', 'Inside the arc'], ['mid', 'On the strip']];
        const ticks = h('div', {},
          this._chk('Show ticks by Min and Max', () => !!G.ticks, (v) => { U('ticks', v ? true : ''); this._renderSide(); }),
          G.ticks ? h('div', {},
            this._chk('Small ticks between the large ones', () => !G.tickNoMinor, (v) => U('tickNoMinor', v ? '' : true)),
            this._row('Tick position', (() => { const x = h('select', {}, tickPosOpts.map(([v, l]) => h('option', { value: v, selected: (G.tickPos || 'out') === v }, l))); x.addEventListener('change', () => U('tickPos', x.value === 'out' ? '' : x.value)); return x; })()),
            this._txt('Large tick step (in value)', () => G.tickStep, (v) => U('tickStep', pnum(v)), { ph: 'auto', spin: true, hint: 'Value between two large ticks (e.g. 10 for the range 0–100). Small ticks are always halfway between them. Empty = about 10 divisions.' }),
            h('div', { class: 'g2', style: 'grid-template-columns:repeat(4,minmax(0,1fr))' },
              this._txt('Large length', () => G.tickLen, (v) => U('tickLen', pnum(v)), { ph: '10', spin: true, unit: 'px' }),
              this._txt('Small length', () => G.tickMinorLen, (v) => U('tickMinorLen', pnum(v)), { ph: 'half', spin: true, unit: 'px' }),
              this._txt('Large thickness', () => G.tickWidth, (v) => U('tickWidth', pnum(v)), { ph: '1.5', spin: true, unit: 'px' }),
              this._txt('Small thickness', () => G.tickMinorWidth, (v) => U('tickMinorWidth', pnum(v)), { ph: '70 %', spin: true, unit: 'px' })),
            h('div', { class: 'g2' },
              this._txt('Hide at the start', () => G.tickHideStart, (v) => U('tickHideStart', pnum(v)), { ph: '0', spin: true, hint: 'How many ticks to leave out at the start of the scale (large and small ticks count together).' }),
              this._txt('Hide at the end', () => G.tickHideEnd, (v) => U('tickHideEnd', pnum(v)), { ph: '0', spin: true, hint: 'How many ticks to leave out at the end of the scale.' })),
            this._row('Tick color', this._colorBox(G.tickColor || '', (v) => U('tickColor', v))),
            this._txt('Distance from the strip', () => G.tickGap, (v) => U('tickGap', pnum(v)), { ph: '3', spin: true, unit: 'px' })) : null);
        const texts = this._textsEd(G, o, () => { this._changed(); this._updateStage(); }, 'Placeholders: {value} (value with unit), {num}, {unit}, {name}, {min}, {max}. Empty position = gauge center.');
        return { ent, main, bands, needle, ticks, texts };
      }
      /* text padding separately on the X and Y axes; stored as `pad` = "Y X" (or one number if they are equal) */
      _padPair(it, U) {
        const t = String(it.pad == null ? '' : it.pad).trim().split(/\s+/).filter(Boolean);
        const bare = (x) => (x === undefined ? '' : String(x).replace(/px$/, ''));
        let y = bare(t[0]), x = bare(t.length > 1 ? t[1] : t[0]);
        const put = () => { const yy = y === '' ? '0' : y, xx = x === '' ? '0' : x; U('pad', y === '' && x === '' ? '' : (yy === xx ? xx : yy + ' ' + xx)); };
        return h('div', { class: 'g2' },
          this._txt('Padding X', () => x, (v) => { x = v.trim(); put(); }, { ph: '0', spin: true, unit: 'px' }),
          this._txt('Padding Y', () => y, (v) => { y = v.trim(); put(); }, { ph: '0', spin: true, unit: 'px' }));
      }
      /* list of custom texts (as for the slider) – S.texts; any number, each with position, font, colors and the template helper */
      _textsEd(S, o, ch, hint) {
        this._txOpen = this._txOpen || new Set();
        const WEIGHTS = [['', '(default)'], ['300', 'thin'], ['400', 'normal'], ['600', 'semi-bold'], ['700', 'bold'], ['900', 'extra bold']];
        const pn = (v) => { const x = parseFloat(v); return isNaN(x) ? '' : String(x); };
        const item = (it, i) => {
          const U = (k, v) => { if (v === '' || v == null) delete it[k]; else it[k] = v; ch(); };
          const lab = () => { if (it.name) return it.name; const t = tplResult(it.text, it.thSpec, this._hass, this._cfg.entity); return 'Text ' + (i + 1) + ': ' + (t.length > 28 ? t.slice(0, 28) + '…' : (t || '(empty)')); };
          const sum = h('span', { style: 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap' }, lab());
          const mini = (icon, title, fn, cls) => h('button', { class: 'tb ' + (cls || ''), title, style: 'padding:2px 6px', onclick: (ev) => { ev.preventDefault(); ev.stopPropagation(); fn(); } }, h('ha-icon', { icon }));
          const dup = mini('mdi:content-copy', 'Duplicate text with its settings', () => { const cp = JSON.parse(JSON.stringify(it)); if (cp.name) cp.name += ' (copy)'; S.texts.splice(i + 1, 0, cp); this._txOpen.add(cp); ch(); this._renderSide(); });
          const del = mini('mdi:delete', 'Remove text', () => { S.texts.splice(i, 1); if (!S.texts.length) delete S.texts; this._txOpen.delete(it); ch(); this._renderSide(); }, 'danger');
          const d = h('details', { class: 'item stt', open: this._txOpen.has(it) }, h('summary', { style: 'display:flex;align-items:center;gap:6px;cursor:pointer' }, sum, dup, del));
          d.addEventListener('toggle', () => { if (d.open) this._txOpen.add(it); else this._txOpen.delete(it); });
          d.append(
            this._txt('Name (header)', () => it.name, (v) => { U('name', v.trim()); sum.textContent = lab(); }, { ph: 'empty = by text' }),
            this._area('Text / [[[ JS template ]]]', () => it.text, (v) => { U('text', v); sum.textContent = lab(); }, { ph: '{value}', hint: hint || 'You can use placeholders as well as the template [[[ return … ]]].' }),
            window.McdTemplateHelper ? h('div', { style: 'margin:-2px 0 8px' }, h('button', { class: 'tb', title: 'Build the template by clicking – entity state or attribute, rounding, unit, value translation…', onclick: () => {
              const TH = window.McdTemplateHelper;
              const nz = (t) => String(t).replace(/let v = (?:st;|s\.state;(?: \/\* [^*]*\*\/)?)/, 'let v = V;');
              const spec = it.thSpec && it.text && nz(TH.generate(it.thSpec)) === nz(it.text) ? it.thSpec : undefined;
              this._thDlg = TH.open({ parent: this.shadowRoot, hass: this._hass, ...this._thE(o.entity || this._cfg.entity), spec, applyLabel: 'Insert into text',
                onApply: (js, sp) => { this._thDlg = null; it.text = js; it.thSpec = sp; ch(); this._renderSide(); }, onCancel: () => { this._thDlg = null; } });
            } }, h('ha-icon', { icon: 'mdi:auto-fix' }), 'Template helper')) : null,
            h('div', { class: 'g2' }, this._txt('X offset from center', () => it.x, (v) => U('x', pn(v)), { ph: '0', spin: true, unit: 'px' }), this._txt('Y offset from center', () => it.y, (v) => U('y', pn(v)), { ph: '0', spin: true, unit: 'px' })),
            h('div', { class: 'hint' }, 'Position of the text center relative to the gauge center (X = 0, Y = 0 is the center, positive numbers right and down, negative left and up). The ↑ ↓ arrows change it by 1, with Shift by 10.'),
            h('div', { class: 'g2' }, this._txt('Font', () => it.font, (v) => U('font', v.trim()), { ph: 'Roboto, sans-serif' }), this._txt('Font size', () => it.size, (v) => U('size', v.trim()), { ph: '16px', spin: true, unit: 'px' })),
            h('div', { class: 'g2' }, this._row('Weight', (() => { const x = h('select', {}, WEIGHTS.map(([v, l]) => h('option', { value: v, selected: String(it.weight || '') === v }, l))); x.addEventListener('change', () => U('weight', x.value)); return x; })()),
              this._txt('Rotation', () => it.rotate, (v) => U('rotate', pn(v)), { ph: '0', spin: true, unit: '°' })),
            this._row('Text color', this._colorBox(it.color || '', (v) => U('color', v))),
            this._row('Text background', this._colorBox(it.bg || '', (v) => U('bg', v))),
            this._txt('Background rounding', () => it.radius, (v) => U('radius', v.trim()), { ph: '0', spin: true, unit: 'px' }),
            this._padPair(it, U),
            this._shadow(o, { text: true, label: 'Text shadow', get: () => it.shadow || '', set: (v) => U('shadow', v) }),
            this._shadow(o, { label: 'Box shadow', get: () => it.boxShadow || '', set: (v) => U('boxShadow', v) }));
          return d;
        };
        return h('div', {}, ...(S.texts || []).map(item),
          h('button', { class: 'tb', onclick: () => { const it = { text: '{value}' }; (S.texts = S.texts || []).push(it); this._txOpen.add(it); ch(); this._renderSide(); } }, '+ Add text'));
      }
      _graphAnimForm(o) {
        const G = o.graph = o.graph || {};
        const U = (k, v) => { if (v === '' || v == null) delete G[k]; else G[k] = v; this._changed(); this._updateStage(); };
        const sel = h('select', {}, [['', 'no animation'], ['rise', 'rising from zero (from the bottom)'], ['draw', 'drawing from left to right'], ['wave', 'wave and settle on the values']].map(([v, l]) => h('option', { value: v, selected: (G.anim || '') === v }, l)));
        sel.addEventListener('change', () => U('anim', sel.value));
        return h('div', {},
          this._row('Animation', sel),
          h('div', { class: 'g2' },
            this._txt('Animation duration (ms)', () => G.animDur, (v) => { const n = parseInt(v, 10); U('animDur', n > 0 ? n : ''); }, { ph: '1200', spin: true }),
            this._txt('Repeat after a pause (s)', () => G.animLoop, (v) => { const n = parseFloat(String(v).replace(',', '.')); U('animLoop', n > 0 ? n : ''); }, { ph: '0 = do not repeat', spin: true })),
          this._chk('Play the animation also on a new value', () => !!G.animNew, (v) => U('animNew', v ? true : '')),
          this._chk('Play the animation on click / tap on the graph', () => !!G.animTap, (v) => U('animTap', v ? true : '')),
          h('div', { class: 'hint' }, 'The animation plays when the graph is shown (dashboard loaded / popup opened). “Repeat after a pause”: the graph rests for that many seconds and then starts moving again, over and over. “On a new value”: when the entity sends a new value, the graph is redrawn with an animation.'));
      }
      _pagerForm(o) {
        const P = o.pager = o.pager || {};
        const U = (k, v) => { if (v === '' || v == null) delete P[k]; else P[k] = v; this._changed(); this._updateStage(); };
        const st = h('select', {}, [['dots', 'dots'], ['tabs', 'tabs with names'], ['icons', 'tabs with icons'], ['both', 'tabs with icon and name']].map(([v, l]) => h('option', { value: v, selected: (P.style || 'dots') === v }, l)));
        st.addEventListener('change', () => { U('style', st.value === 'dots' ? '' : st.value); this._renderSide(); });
        const tabs = P.style === 'tabs' || P.style === 'icons' || P.style === 'both';
        if (!isObj(P.css)) P.css = {};
        return h('div', {},
          h('div', { class: 'hint' }, 'Shows the card views; clicking switches. The current view is highlighted. You add views with the “+ View” button at the top of the editor' + (P.style === 'icons' || P.style === 'both' ? '. You set the icon of each view in the views bar (the “Icon” field) – without it the view number is shown.' : '.')),
          this._row('Style', st),
          h('div', { class: 'g2' },
            this._row('Color', this._colorBox(P.color || '', (v) => U('color', v.trim()))),
            this._row('Active color', this._colorBox(P.active_color || '', (v) => U('active_color', v.trim())))),
          h('div', { class: 'g2' },
            this._txt(tabs ? 'Font size' : 'Dot size', () => P.size, (v) => U('size', v.trim()), { ph: tabs ? '13' : '8', spin: true }),
            this._txt('Gap', () => P.gap, (v) => U('gap', v.trim()), { ph: tabs ? '4' : '8', spin: true })),
          tabs ? h('div', { class: 'g2' },
            this._row('Tab background', this._colorBox(P.bg || '', (v) => U('bg', v.trim()))),
            this._row('Active background', this._colorBox(P.active_bg || '', (v) => U('active_bg', v.trim())))) : null,
          tabs ? this._txt('Tab rounding', () => P.radius, (v) => U('radius', v.trim()), { ph: '999' }) : null,
          tabs && P.style !== 'icons' ? h('div', { class: 'grp' }, h('div', { class: 'sec' }, 'Tab font'),
            h('div', { class: 'g2' }, this._cssTxt('Font', P, 'font-family', { ph: 'Roboto, sans-serif' }),
              this._cssSel('Weight', P, 'font-weight', [['', '(default)'], ['300', 'thin'], ['400', 'normal'], ['500', 'medium'], ['600', 'semi-bold'], ['700', 'bold'], ['900', 'extra bold']])),
            h('div', { class: 'g2' }, this._cssSel('Style', P, 'font-style', [['', '(default)'], ['normal', 'normal'], ['italic', 'italic']]),
              this._cssSel('Letter case', P, 'text-transform', [['', '(default)'], ['none', 'no change'], ['uppercase', 'UPPERCASE'], ['lowercase', 'lowercase'], ['capitalize', 'Capitalized']])),
            h('div', { class: 'g2' }, this._cssTxt('Letter spacing', P, 'letter-spacing', { px: true, ph: '1px' }),
              this._cssTxt('Tab padding', P, 'padding', { ph: '0 10px' }))) : null);
      }
      _switchForm(o) {
        const S = o.switch = o.switch || {};
        const U = (k, v) => { if (v === '' || v == null || v === false) delete S[k]; else S[k] = v; this._changed(); this._updateStage(); };
        const N = (label, k, ph, hint) => this._txt(label, () => S[k], (v) => U(k, v.trim()), { ph, hint, spin: true });
        const C = (label, k) => this._row(label, this._colorBox(S[k] || '', (v) => U(k, v.trim())));
        const ent = [this._txt('Entity (optional – switch, light, input_boolean, lock, cover…)', () => o.entity, (v) => { if (v) o.entity = v; else delete o.entity; this._changed(); this._updateStage(); }, { list: 'bcd-ent', hint: 'A click toggles the entity; the state is displayed according to it. Without an entity (and without one inherited from the card) the switch only changes its look and keeps its state until the page is refreshed.' })];
        const main = h('div', {},
          h('div', { class: 'g2' }, C('Track color – on', 'onColor'), C('Track color – off', 'offColor')),
          h('div', { class: 'g2' }, C('Thumb color – on', 'thumbColor'), C('Thumb color – off', 'thumbOffColor')),
          h('div', { class: 'g2' }, N('Thumb width (px)', 'thumbW', 'auto', 'Empty = the smaller track dimension minus padding (circle).'), N('Thumb height (px)', 'thumbH', 'auto', 'Empty = the smaller track dimension minus padding (circle).')),
          h('div', { class: 'g2' }, N('Thumb padding (px)', 'pad', '3'), N('Thumb rounding (px)', 'thumbRadius', '999')),
          N('Track rounding (px)', 'radius', '999'),
          this._chk('Vertical switch (the thumb moves up / down)', () => !!S.vertical, (v) => { const cs = o.css || (o.css = {}), w = cs.width, hh = cs.height; if (w !== undefined && hh !== undefined) { cs.width = hh; cs.height = w; } const tw0 = S.thumbW, th0 = S.thumbH; delete S.thumbW; delete S.thumbH; if (th0 !== undefined) S.thumbW = th0; if (tw0 !== undefined) S.thumbH = tw0; U('vertical', v ? true : ''); this._renderSide(); }),
          this._chk('Inverted state (on = entity off)', () => !!S.inverse, (v) => U('inverse', v ? true : '')),
          this._chk('On at start (only without an entity)', () => !!S.on, (v) => U('on', v ? true : '')));
        const tc = S.tcss = S.tcss || {}, hc = S.thcss = S.thcss || {};
        const sec = (t) => h('div', { class: 'sec' }, t);
        const border = h('div', {}, sec('Track border'), this._border({ css: tc }), sec('Thumb border'), this._border({ css: hc }));
        /* two separate parts with a heading and a clear gap so that it is obvious they are two different things */
        const shadow = h('div', {},
          sec('Track shadow'),
          this._shadow(o, { label: 'Track shadow (by shape)', get: () => S.trackShadow || '', set: (v) => U('trackShadow', v) }),
          h('div', { style: 'margin-top:28px;padding-top:10px;border-top:1px solid var(--divider-color,rgba(127,127,127,.35))' },
            sec('Thumb shadow'),
            this._shadow(o, { label: 'Thumb shadow', get: () => S.thumbShadow || '', set: (v) => U('thumbShadow', v) })));
        const txt = h('div', {},
          h('div', { class: 'hint' }, 'The current state text is shown in the free part of the track on the side opposite the thumb: on – at the start of the track, off – at the end. The icon is on the thumb.'),
          h('div', { class: 'g2' }, this._txt('Text – on', () => S.onText, (v) => U('onText', v), { ph: 'ON' }), this._txt('Text – off', () => S.offText, (v) => U('offText', v), { ph: 'OFF' })),
          h('div', { class: 'g2' }, C('Text color – on', 'textColor'), C('Text color – off', 'textOffColor')),
          h('div', { class: 'g2' }, N('Font size (px)', 'textSize', 'auto'), this._row('Font weight', (() => { const x = h('select', {}, [['', '(default)'], ['300', 'thin'], ['400', 'normal'], ['600', 'semi-bold'], ['700', 'bold'], ['900', 'extra bold']].map(([v, l]) => h('option', { value: v, selected: String(S.weight || '') === v }, l))); x.addEventListener('change', () => U('weight', x.value)); return x; })())),
          N('Text distance from the track edge (px)', 'textPad', 'centered', 'Empty = the text is centered in the free part of the track. A number (even 0) = the text is offset from the track edge by that many px: positive goes inwards, negative out of the object. The left text moves left / right, the right one analogously (up and down for a vertical switch).'),
          this._txt('Font', () => S.font, (v) => U('font', v.trim()), { ph: 'Roboto, sans-serif' }),
          this._shadow(o, { text: true, label: 'Text shadow', get: () => S.textShadow || '', set: (v) => U('textShadow', v) }),
          h('div', { class: 'g2' }, this._txt('Thumb icon – on', () => S.onIcon, (v) => U('onIcon', v.trim()), { ph: 'mdi:check' }), this._txt('Thumb icon – off', () => S.offIcon, (v) => U('offIcon', v.trim()), { ph: 'mdi:close' })),
          h('div', { class: 'g2' }, C('Icon color', 'iconColor'), N('Icon size (px)', 'iconSize', 'auto')),
          N('Icon distance from thumb edge (px)', 'iconPad', 'centered', 'Empty = the icon is centered in the thumb. A number (even 0) = the icon is offset by that many px from the thumb edge on the track-end side: positive goes into the thumb, negative out of it.'));
        const anim = h('div', {},
          h('div', { class: 'g2' }, N('Transition duration (ms)', 'dur', '250'), this._row('Easing', (() => {
            const cur = S.ease || 'ease', opts = NEEDLE_EASE.some((x) => x[0] === cur) ? NEEDLE_EASE : [...NEEDLE_EASE, [cur, 'custom: ' + cur]];
            const x = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: cur === v }, l)));
            x.addEventListener('change', () => U('ease', x.value === 'ease' && !o.__sd ? '' : x.value)); /* in a state "ease" must stay written, otherwise an empty value would bring back the easing from the base */
            return x;
          })())));
        return { ent, main, border, shadow, txt, anim };
      }
      _keypadForm(o, rerender) {
        const rr = rerender || (() => this._renderSide());
        const S = o.keypad = o.keypad || {};
        const U = (k, v) => { if (v === '' || v == null || v === false) delete S[k]; else S[k] = v; this._changed(); this._updateStage(); };
        const N = (label, k, ph, hint) => this._txt(label, () => S[k], (v) => U(k, v.trim()), { ph, hint, spin: true });
        const T = (label, k, ph, hint) => this._txt(label, () => S[k], (v) => U(k, v.trim()), { ph, hint });
        const C = (label, k) => this._row(label, this._colorBox(S[k] || '', (v) => U(k, v.trim())));
        const SEL = (label, k, opts, after) => this._row(label, (() => { const x = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: String(S[k] || '') === v }, l))); x.addEventListener('change', () => { U(k, x.value); if (after) after(); }); return x; })());
        const sec = (t) => h('div', { class: 'sec' }, t);
        const act = S.action || 'event';
        const ent = [this._txt('Entity (optional – e.g. alarm_control_panel.alarmo)', () => o.entity, (v) => { if (v) o.entity = v; else delete o.entity; this._changed(); this._updateStage(); }, { list: 'bcd-ent', hint: 'Used by the “Alarm panel” action and, if you turn it on, to show the entity state in the display. Without an own entity the card entity is used.' })];
        const FNK = [['clear', 'Clear (×)'], ['back', 'Backspace (⌫)'], ['enter', 'Enter (✓)'], ['none', 'empty']];
        const actBlock = h('div', {},
          SEL('When the code is confirmed', 'action', [['', 'only fire an event (no action)'], ['alarm', 'Alarm panel (alarm_control_panel, e.g. Alarmo)'], ['service', 'Call a service'], ['entity', 'Write the code into an entity (input_text…)']], rr),
          act === 'alarm' ? h('div', {},
            SEL('Alarm action', 'alarmAct', [['', 'automatic – arm when disarmed, otherwise disarm'], ['disarm', 'Disarm'], ['arm_away', 'Arm away'], ['arm_home', 'Arm home'], ['arm_night', 'Arm night'], ['arm_vacation', 'Arm vacation'], ['arm_custom_bypass', 'Arm custom bypass']], rr),
            !S.alarmAct ? SEL('Arm mode (automatic action)', 'armAct', [['', 'Arm away'], ['arm_home', 'Arm home'], ['arm_night', 'Arm night'], ['arm_vacation', 'Arm vacation']]) : null,
            h('div', { class: 'hint' }, 'Calls alarm_control_panel.alarm_disarm / alarm_arm_* on the entity above with the entered code (Alarmo and the other alarm panels). A wrong code makes the display shake.')) : null,
          act === 'service' ? h('div', {},
            T('Service', 'service', 'alarmo.arm', 'In the form domain.service.'),
            T('Service data (JSON)', 'data', '{"entity_id":"alarm_control_panel.alarmo","code":"{{code}}","mode":"away"}', 'Write {{code}} where the entered code should go. If the service fails, the display shakes.')) : null,
          act === 'entity' ? T('Entity to write the code into', 'target', 'input_text.pin', 'input_text, text or input_number – the code is set with set_value.') : null,
          h('div', { class: 'g2' }, N('Confirm automatically after (digits)', 'length', 'with the ✓ key', 'E.g. 4 – the code is sent as soon as the 4th digit is entered. Empty = only with the Enter key.'), N('Maximum length (digits)', 'maxLen', '8')),
          h('div', { class: 'g2' }, N('Clear the code after (seconds)', 'clearAfter', 'never', 'Forgets a half-entered code when nobody presses a key for that long.'), N('Vibrate on key press (ms)', 'vibrate', 'off', 'Phones and tablets that support it.')),
          this._chk('Random key positions (new order after every entry)', () => !!S.shuffle, (v) => U('shuffle', v ? true : '')),
          h('div', { class: 'hint' }, 'On every confirmation the card also fires a “mcd2-keypad” event with the code in detail.code – for custom use.'));
        const lay = h('div', {},
          h('div', { class: 'g2' }, N('Gap between keys (px)', 'gap', '8'), N('Padding of the keypad (px)', 'padding', '0')),
          h('div', { class: 'g2' }, SEL('Bottom left key', 'leftKey', FNK), SEL('Bottom right key', 'rightKey', FNK)),
          T('Digit labels', 'labels', '0,1,2,3,4,5,6,7,8,9', 'Optional: ten comma-separated labels for 0 – 9 (e.g. another script or letters).'));
        const disp = h('div', {},
          SEL('Display', 'disp', [['', 'dots'], ['digits', 'digits'], ['none', 'hidden']], rr),
          h('div', { class: 'g2' }, N('Display height (px)', 'dispH', '56'), N('Gap to the keys (px)', 'dispGap', '10')),
          h('div', { class: 'g2' }, C('Background', 'dispBg'), C('Text color', 'dispColor')),
          h('div', { class: 'g2' }, N('Font size (px)', 'dispSize', 'auto'), N('Rounding (px)', 'dispRadius', '12')),
          h('div', { class: 'g2' }, T('Dot character', 'dot', '●'), T('Letter spacing', 'dispSpacing', '4px')),
          T('Placeholder (empty display)', 'placeholder', 'Enter PIN'),
          this._chk('Show the entity state when the display is empty (e.g. “Armed away”)', () => !!S.showState, (v) => U('showState', v ? true : '')),
          h('div', { class: 'g2' }, SEL('Font weight', 'dispWeight', [['', '(default)'], ['300', 'thin'], ['400', 'normal'], ['600', 'semi-bold'], ['700', 'bold']]), T('Font', 'dispFont', 'Roboto, sans-serif')),
          sec('Display border'), this._border({ css: S.dcss = S.dcss || {} }),
          sec('Display shadow'), this._shadow(o, { label: 'Display shadow', get: () => S.dispShadow || '', set: (v) => U('dispShadow', v) }));
        const keys = h('div', {},
          h('div', { class: 'g2' }, C('Key color', 'keyBg'), C('Text color', 'keyColor')),
          h('div', { class: 'g2' }, N('Key rounding (px)', 'keyRadius', '12'), N('Font size (px)', 'keyFontSize', 'auto')),
          h('div', { class: 'g2' }, SEL('Font weight', 'keyWeight', [['', '(default)'], ['300', 'thin'], ['400', 'normal'], ['600', 'semi-bold'], ['700', 'bold'], ['900', 'extra bold']]), T('Font', 'keyFont', 'Roboto, sans-serif')),
          sec('Pressed key'),
          h('div', { class: 'g2' }, C('Color when pressed', 'pressBg'), C('Text color when pressed', 'pressColor')),
          h('div', { class: 'g2' }, N('Scale when pressed', 'pressScale', '0.95'), N('Transition (ms)', 'dur', '120')),
          sec('Key border'), this._border({ css: S.kcss = S.kcss || {} }),
          sec('Key shadow'), this._shadow(o, { label: 'Key shadow', get: () => S.keyShadow || '', set: (v) => U('keyShadow', v) }));
        const fn = h('div', {},
          h('div', { class: 'hint' }, 'Clear, backspace and enter keys. Empty colors = the same as the digit keys.'),
          h('div', { class: 'g2' }, C('Function key color', 'fnBg'), C('Function key text / icon', 'fnColor')),
          h('div', { class: 'g2' }, C('Enter key color', 'enterBg'), C('Enter key text / icon', 'enterColor')),
          N('Icon / text size (px)', 'fnSize', 'auto'),
          h('div', { class: 'g3' }, T('Clear icon', 'clearIcon', 'mdi:close-circle-outline'), T('Backspace icon', 'backIcon', 'mdi:backspace-outline'), T('Enter icon', 'enterIcon', 'mdi:check')),
          h('div', { class: 'g3' }, T('Clear text', 'clearText', 'icon'), T('Backspace text', 'backText', 'icon'), T('Enter text', 'enterText', 'icon')),
          h('div', { class: 'hint' }, 'A text replaces the icon of that key (e.g. “OK”).'));
        const fb = h('div', {},
          h('div', { class: 'g2' }, C('Success color', 'okColor'), C('Error color', 'badColor')),
          N('Feedback duration (ms)', 'flash', '700'),
          this._chk('Shake the display on a wrong code', () => !S.noShake, (v) => U('noShake', v ? '' : true)));
        return { ent, act: actBlock, lay, disp, keys, fn, fb };
      }
      /* settings that are written into the card only at the first value (and removed again when emptied) */
      _lazyObj(key) {
        const C = this._cfg, t = isObj(C[key]) ? C[key] : {};
        const sync = () => { if (kpHasAny(t)) C[key] = t; else delete C[key]; };
        return new Proxy(t, { set: (o, k, v) => { o[k] = v; sync(); return true; }, deleteProperty: (o, k) => { delete o[k]; sync(); return true; } });
      }
      /* card-level Keypad: what happens after the code is confirmed with the "Enter" key from the "Keypad key" action */
      _cardKeypad() {
        const K = this._lazyObj('keypad'), fo = new Proxy({ keypad: K, css: {}, kind: 'keypad' }, {
          get: (t, k) => (k === 'entity' ? K.entity : t[k]),
          set: (t, k, v) => { if (k === 'entity') { if (v) K.entity = v; else delete K.entity; } else t[k] = v; return true; },
          deleteProperty: (t, k) => { if (k === 'entity') delete K.entity; else delete t[k]; return true; }
        });
        const f = this._keypadForm(fo, () => this._renderSide2());
        return h('div', {},
          h('div', { class: 'hint' }, 'Used by the “Keypad key” action (tap / hold on any object): digits, backspace, clear and enter keys of a keypad you build yourself from ordinary objects. The entered code is available in the text of any object as the template [[[ return keypad.dots ]]] (or keypad.value, keypad.length, keypad.state, keypad.fb). The “Keypad” object has its own, independent settings.'),
          ...f.ent, f.act);
      }
      /* card lock */
      _cardLock() {
        const L = this._lazyObj('lock'), C = this._cfg, rr = () => this._renderSide2();
        const U = (k, v) => { if (v === '' || v == null || v === false) delete L[k]; else L[k] = v; this._changed(); };
        const N = (label, k, ph, hint) => this._txt(label, () => L[k], (v) => U(k, v.trim()), { ph, hint, spin: true });
        const Tt = (label, k, ph, hint) => this._txt(label, () => L[k], (v) => U(k, v.trim()), { ph, hint });
        const Cc = (label, k) => this._row(label, this._colorBox(L[k] || '', (v) => U(k, v.trim())));
        const has = !!L.hash;
        const pinRow = h('div', { class: 'inl', style: 'gap:8px;align-items:center;flex-wrap:wrap' },
          h('ha-icon', { icon: has ? 'mdi:lock-check' : 'mdi:lock-open-outline' }), h('span', {}, has ? 'A PIN is set.' : 'No PIN set – the lock is inactive.'),
          h('button', { class: 'tb', onclick: () => this._pinDialog(L, () => { this._changed(); this._build(); }) }, has ? 'Change PIN…' : 'Set PIN…'),
          has ? h('button', { class: 'tb danger', onclick: () => { delete L.hash; delete L.salt; this._changed(); this._build(); } }, 'Remove PIN') : null);
        const kpo = new Proxy({ css: {}, kind: 'keypad', keypad: this._lazyKp(L) }, {});
        const kf = this._keypadForm(kpo, rr);
        const built = h('details', { class: 'item', style: 'margin-top:8px;padding:4px 8px' }, h('summary', { style: 'cursor:pointer;font-weight:500;padding:6px 0' }, 'Built-in keypad design'),
          h('div', { class: 'hint' }, 'Used when no object has the “PIN keypad” role. Same settings as the Keypad object (the code length is set above).'),
          kf.disp, kf.keys, kf.fn, kf.fb);
        return h('div', {},
          h('div', { class: 'hint' }, 'Locks the whole card after some time without touch: the card is blurred / darkened / brightened and a lock appears in the middle. A tap on it opens a numeric keypad; with the right PIN the card unlocks. It protects against accidental or childish touches – it is not real security (the same entities can still be controlled from other cards, the app or developer tools). The PIN is stored in the card configuration only as a salted hash.'),
          pinRow,
          this._chk('Lock enabled (needs a PIN)', () => !!L.on, (v) => U('on', v ? true : '')),
          h('div', { class: 'g2' }, N('Lock after (seconds without touch)', 'timeout', '30', 'Empty or 0 = never automatically (use the “Lock card” action).'), this._chk('Locked when the page loads', () => !!L.start, (v) => U('start', v ? true : ''))),
          h('div', { class: 'sec' }, 'Look of the locked card'),
          h('div', { class: 'g2' }, N('Blur (px)', 'blur', '8', '0 = no blur.'), N('Brightness (%)', 'bright', '60', 'Below 100 darkens, above 100 brightens (e.g. 160). 100 = unchanged.')),
          h('div', { class: 'g2' }, Cc('Tint (optional)', 'tint'), Cc('Lock icon color', 'iconColor')),
          h('div', { class: 'g2' }, Tt('Lock icon', 'icon', 'mdi:lock'), N('Lock icon size (px)', 'iconSize', '64')),
          this._row('Enter the PIN in a popup (optional)', (() => { const MP = window.MagicCardsPopup, ns = ((MP && MP.names && MP.names()) || []).slice(); if (L.popup && !ns.includes(L.popup)) ns.push(L.popup); const ps = h('select', {}, [h('option', { value: '', selected: !L.popup }, '— no popup: use the keypad on the card —'), ...ns.sort((x, y) => x.localeCompare(y)).map((n) => h('option', { value: n, selected: L.popup === n }, n))]); ps.addEventListener('change', () => U('popup', ps.value)); return ps; })(), h('div', { class: 'hint' }, 'A tap on the locked card opens this popup instead. Make a popup card (“This card is a popup”) with a Keypad object in it – its code is checked against the PIN of this card, and the popup closes after unlocking. The popup name must be unique.')),
          h('div', { class: 'hint' }, 'Own lock and own keypad: put the objects (or a Group holding a whole keypad) on the card, open the object’s settings and set “Card lock role” – “Lock screen” (shown on the blurred card instead of the built-in lock icon) or “PIN keypad” (shown after a tap, for entering the PIN). Such objects are hidden while the card is unlocked. Use a Keypad object or your own keys with the “Keypad key” action; while the card is locked, Enter checks the PIN. Without them the built-in lock icon and keypad are used.'),
          h('div', { class: 'g3' }, N('PIN length (auto-confirm)', 'length', 'with the ✓ key', 'E.g. 4 – checked as soon as the 4th digit is entered.'), N('Wrong tries before a pause', 'tries', '5', '0 = never pause.'), N('Pause (seconds)', 'pause', '30')),
          built);
      }
      _lazyKp(L) { /* the settings of the built-in lock keypad are in lock.kp */
        const t = isObj(L.kp) ? L.kp : {};
        const sync = () => { if (kpHasAny(t)) L.kp = t; else delete L.kp; };
        return new Proxy(t, { set: (o, k, v) => { o[k] = v; sync(); return true; }, deleteProperty: (o, k) => { delete o[k]; sync(); return true; } });
      }
      /* object (or group) marked for the card lock */
      _lockRoleForm(o) {
        const sel = h('select', {}, [['', 'Not used for the lock'], ['screen', 'Lock screen – shown on the locked card'], ['pin', 'PIN keypad – shown when entering the PIN']].map(([v, l]) => h('option', { value: v, selected: (o.lockrole || '') === v }, l)));
        sel.addEventListener('change', () => { if (sel.value) o.lockrole = sel.value; else delete o.lockrole; this._changed(); this._updateStage(); });
        return h('div', {}, this._row('Role', sel), h('div', { class: 'hint' }, 'The object is hidden on the card while it is unlocked (in this designer it is always visible) and is shown above the blurred card when it is locked. Put a whole keypad into a Group and mark the group. Set the PIN and time in the Card tab, section “Card lock”.'));
      }
      _pinDialog(L, done) {
        const M = this._modal(380); M.show();
        const a = h('input', { type: 'password', inputmode: 'numeric', autocomplete: 'off', placeholder: 'New PIN (digits)', style: 'width:100%;box-sizing:border-box;padding:8px;font-size:16px' });
        const b = h('input', { type: 'password', inputmode: 'numeric', autocomplete: 'off', placeholder: 'Repeat the PIN', style: 'width:100%;box-sizing:border-box;padding:8px;font-size:16px;margin-top:8px' });
        const msg = h('div', { class: 'hint', style: 'min-height:18px;margin-top:6px' });
        const ok = h('button', { class: 'tb', onclick: () => {
          const p = a.value.trim();
          if (!/^\d{3,12}$/.test(p)) { msg.textContent = 'The PIN must have 3 to 12 digits.'; msg.style.color = 'var(--error-color,#f44336)'; return; }
          if (p !== b.value.trim()) { msg.textContent = 'The two PINs differ.'; msg.style.color = 'var(--error-color,#f44336)'; return; }
          const salt = Math.random().toString(36).slice(2, 10) + Math.random().toString(36).slice(2, 10);
          L.salt = salt; L.hash = kpPinHash(salt, p); if (!L.length && p.length <= 8) { /* the user sets the length */ }
          M.close(); done();
        } }, 'Save PIN');
        M.dlg.append(M.head('Card lock PIN', 'mdi:lock'), h('div', { style: 'padding:16px' }, a, b, msg, h('div', { class: 'hint' }, 'The PIN is stored only as a salted hash and cannot be read back – if you forget it, set a new one.'), h('div', { style: 'margin-top:12px;display:flex;justify-content:flex-end' }, ok)));
        setTimeout(() => a.focus(), 50);
      }
      _cameraForm(o) {
        const C = o.camera = o.camera || {};
        const U = (k, v) => { if (v === '' || v == null || v === false) delete C[k]; else C[k] = v; this._changed(); this._updateStage(); this._renderSide(); };
        const e = this._effEnt(o), cam = /^camera\./.test(e || '');
        const ent = [this._txt('Entity (camera.* or image.*)', () => o.entity, (v) => { if (v) o.entity = v; else delete o.entity; this._changed(); this._updateStage(); }, { list: 'bcd-ent', hint: 'Camera image or an entity picture (e.g. image.*, also media_player.* with album art). Or enter a URL below.' })];
        const main = h('div', {},
          this._txt('Image URL (optional)', () => C.url, (v) => U('url', v.trim()), { ph: 'https://… or /local/…', hint: 'If filled in, it is used instead of the entity (e.g. an image from the web that changes – radar, weather).' }),
          cam ? this._chk('Live stream', () => !!C.live, (v) => U('live', v ? true : '')) : null,
          cam && C.live ? h('div', { class: 'hint' }, 'The live stream uses the Home Assistant player (works only in HA; the camera must support streaming). The editor may show only a still image.') : null,
          C.live && cam ? null : this._txt('Refresh the image every (seconds)', () => C.refresh, (v) => U('refresh', v.trim()), { spin: true, ph: cam ? '10' : (C.url ? '60' : 'do not refresh'), hint: '0 = do not refresh. The image is replaced smoothly only after the new one is loaded; it is not refreshed while off screen.' }),
          this._row('Image fit', (() => { const x = h('select', {}, [['', 'fill (crop) – cover'], ['contain', 'whole image – contain'], ['fill', 'stretch – fill']].map(([v, l]) => h('option', { value: v, selected: (C.fit || '') === v }, l))); x.addEventListener('change', () => U('fit', x.value)); return x; })()),
          this._txt('Crop position', () => C.pos, (v) => U('pos', v.trim()), { ph: 'center', hint: 'With “fill”: e.g. top, bottom, 30% 50%.' }));
        return { ent, main };
      }
      _graphForm(o) {
        const G = o.graph = o.graph || {};
        const U = (k, v) => { if (v === '' || v == null || v === false) delete G[k]; else G[k] = v; this._changed(); this._updateStage(); };
        const ent = [this._txt('Entity (numeric, e.g. sensor.temperature)', () => o.entity, (v) => { if (v) o.entity = v; else delete o.entity; this._changed(); this._updateStage(); }, { list: 'bcd-ent',
          hint: 'The graph shows the state history of the entity from Home Assistant. Without its own entity the card entity is used.' }),
          this._txt('Attribute (optional)', () => G.attr, (v) => U('attr', v.trim()), { ph: 'empty = entity state', hint: 'E.g. current_temperature for a thermostat.' })];
        const N = (label, k, ph, hint) => this._txt(label, () => G[k], (v) => U(k, v.trim()), { ph, hint, spin: true });
        const main = h('div', {},
          h('div', { class: 'g2' }, N('Time range (hours)', 'hours', '24'), N('Number of values in the range', 'points', '48', 'The range is split into that many segments; the average is used in each.')),
          this._chk('Smooth (curved) line', () => G.smooth !== false, (v) => U('smooth', v ? '' : false)),
          h('div', { class: 'g2' }, N('Graph bottom (min)', 'min', 'auto'), N('Graph top (max)', 'max', 'auto')),
          h('div', { class: 'hint' }, 'You set the graph background (color and transparency) in the Background color block. The graph cannot be clicked; the history refreshes every 5 minutes, the last point immediately on an entity change.'));
        const col = h('div', {},
          (() => { /* color / gradient (the same editor as the object background) */
            const css = new Proxy({}, { get: (t, k) => (k === 'background' ? (G.fill || '') : undefined), set: (t, k, v) => { if (k === 'background') U('fill', v); return true; }, deleteProperty: (t, k) => { if (k === 'background') U('fill', ''); return true; } });
            return this._background({ css }, true, 'Fill color under the line');
          })(),
          this._row('Line color (border)', this._colorBox(G.line || '', (v) => U('line', v))),
          N('Line width (px)', 'lw', '2', '0 = no line, fill only.'));
        const dots = h('div', {},
          this._chk('Draw dots on the line', () => !!G.dots, (v) => U('dots', v ? true : '')),
          this._row('Dot color', this._colorBox(G.dotColor || '', (v) => U('dotColor', v))),
          N('Dot size (px)', 'dotSize', '6'));
        const hover = h('div', {},
          this._chk('Show the value in a bubble above the point', () => !!G.hover, (v) => U('hover', v ? true : '')),
          h('div', { class: 'hint' }, 'On mouse hover (or finger touch) the value and time are shown above the nearest point.'),
          h('div', { class: 'g2' }, N('Decimal places', 'dec', '1'), this._txt('Unit', () => G.unit, (v) => U('unit', v), { ph: 'from entity' })),
          this._row('Bubble background', this._colorBox(G.bubbleBg || '', (v) => U('bubbleBg', v))),
          this._row('Bubble text color', this._colorBox(G.bubbleColor || '', (v) => U('bubbleColor', v))));
        return { ent, main, col, dots, hover };
      }
      _lyricsForm(o) {
        const S = o.lyrics = o.lyrics || {};
        const U = (k, v) => { if (v === '' || v == null || v === false) delete S[k]; else S[k] = v; this._changed(); };
        const sel = (opts, cur, fn) => { const x = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: (cur || '') === v }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
        const ent = [this._txt('Entity (media_player)', () => o.entity, (v) => { if (v) o.entity = v; else delete o.entity; this._changed(); }, { list: 'bcd-ent',
          hint: 'Player from which the artist and title are taken (attributes media_artist, media_title). Without its own entity the card entity is used. For an internet radio the title in the form “Artist - Title” is enough.' })];
        const mode = S.mode || 'sync';
        const MODES = { sync: 'Timed lyrics: the current line is highlighted and the text moves with the music. If the track has no timed lyrics, scrolling follows the track length.',
          line: 'Only the current line is shown (karaoke). Requires timed lyrics; otherwise the text scrolls by the track length.',
          auto: 'The whole text scrolls smoothly by the track length (or at a fixed speed).',
          marq: 'The current line appears on the right and runs to the left until the next one comes. Requires timed lyrics; otherwise a running strip is used.',
          tick: 'All lines are in one strip that runs from right to left. With timed lyrics the current line is highlighted, otherwise the strip runs during the track or at the set speed.',
          manual: 'Static text, scrolled by finger or mouse wheel. Does not move with the music.' };
        const main = h('div', {},
          this._row('Display mode', sel([['sync', 'Timed lyrics (highlighted line)'], ['line', 'Current line only'], ['auto', 'Smooth scrolling by track length'], ['marq', 'Running line (right to left)'], ['tick', 'Running strip of the whole text (right to left)'], ['manual', 'Manual scrolling']], mode, (v) => { U('mode', v === 'sync' ? '' : v); this._updateStage(); this._renderSide(); }),
            h('div', { class: 'hint' }, MODES[mode])),
          mode === 'manual' ? null : h('div', { class: 'g2' },
            this._txt('Text offset relative to the music (s)', () => S.offset, (v) => { U('offset', v.trim()); this._updateStage(); }, { ph: '0', hint: 'A positive number = the text appears earlier, negative = later.' }),
            mode === 'auto' || mode === 'tick' ? this._txt('Scroll speed (px/s)', () => S.speed, (v) => { U('speed', v.trim()); this._updateStage(); }, { ph: 'by track length', hint: 'Empty = the text runs exactly during the track.' }) : null),
          mode === 'manual' || mode === 'line' ? null : this._txt('Manual scroll: return to automatic after (s)', () => S.hold, (v) => { U('hold', v.trim()); this._updateStage(); }, { ph: '5', hint: 'The text can be scrolled with the mouse wheel or by finger; after this time it returns to the right place. 0 = manual scrolling off.' }),
          this._chk('Show the artist and track title above the text', () => !!S.showTitle, (v) => { U('showTitle', v ? true : ''); this._updateStage(); }),
          this._txt('LRCLIB server address', () => S.server, (v) => { U('server', v.trim()); this._updateStage(); }, { ph: 'https://lrclib.net', hint: 'The public server lrclib.net by default. The lyrics are stored in the browser, so each track is downloaded only once.' }));
        const view = h('div', {},
          h('div', { class: 'g2' }, this._row('Current line color', this._colorBox(S.active || '', (v) => { U('active', v); this._updateStage(); })),
            this._txt('Opacity of the other lines (%)', () => S.dim, (v) => { U('dim', v.trim()); this._updateStage(); }, { spin: true, ph: '45' })),
          h('div', { class: 'g2' }, this._txt('Line height (multiple)', () => S.lineH, (v) => { U('lineH', v.trim()); this._updateStage(); }, { spin: true, ph: '1.45' }),
            this._txt('Line gap', () => S.gap, (v) => { U('gap', v.trim()); this._updateStage(); }, { spin: true, unit: 'px', ph: '2px' })),
          h('div', { class: 'g2' }, this._txt('Fade at the top and bottom', () => S.fade, (v) => { U('fade', v.trim()); this._updateStage(); }, { spin: true, unit: 'px', ph: '28px', hint: '0 = no fade.' }),
            this._txt('Padding left / right', () => S.pad, (v) => { U('pad', v.trim()); this._updateStage(); }, { spin: true, unit: 'px', ph: '0px' })));
        const msg = h('div', {},
          this._txt('When nothing is playing', () => S.idle, (v) => { U('idle', v); this._updateStage(); }, { ph: 'empty' }),
          this._txt('While loading', () => S.ld, (v) => { U('ld', v); this._updateStage(); }, { ph: 'Loading lyrics…' }),
          this._txt('When the lyrics are not found', () => S.nf, (v) => { U('nf', v); this._updateStage(); }, { ph: 'Lyrics not found' }),
          this._txt('Instrumental track', () => S.instr, (v) => { U('instr', v); this._updateStage(); }, { ph: '♪ Instrumental track' }));
        return { ent, main, view, msg };
      }
      _selectForm(o) {
        const S = o.select = o.select || {};
        const U = (k, v) => { if (v === '' || v == null) delete S[k]; else S[k] = v; this._changed(); };
        const UL = (k, v) => { S.list = S.list || {}; if (v === '' || v == null) delete S.list[k]; else S.list[k] = v; if (!Object.keys(S.list).length) delete S.list; this._changed(); };
        const L = () => S.list || {};
        const sel = (opts, cur, fn) => { const x = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: (cur || '') === v }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
        const ent = [this._txt('Entity (input_select / select)', () => o.entity, (v) => { if (v) o.entity = v; else delete o.entity; this._changed(); }, { list: 'bcd-ent',
          hint: 'The options are taken from the options attribute of the entity and after a selection the select_option service is called. For a climate entity the HVAC modes (hvac_modes) are used and climate.set_hvac_mode is called. Without its own entity the card entity is used; without any entity use “Custom options”.' })];
        const open = this._selOpen === o.id;
        const main = h('div', {},
          h('div', { class: 'g2' },
            this._row('Expand direction', sel([['down', 'Down'], ['up', 'Up'], ['right', 'Right'], ['left', 'Left']], S.dir || 'down', (v) => { U('dir', v === 'down' ? '' : v); this._renderSide(); })),
            this._txt('List distance from the field', () => S.gap, (v) => U('gap', v.trim()), { spin: true, unit: 'px', ph: '4px' })),
          this._chk('Close the list after selecting an option', () => S.closeOnSelect !== false, (v) => U('closeOnSelect', v ? '' : false)),
          h('button', { class: 'tb', title: 'Expands the list directly on the canvas so you can see its look (it closes when another object is selected).', onclick: () => { this._selOpen = open ? null : o.id; this._updateStage(); this._renderSide(); } },
            h('ha-icon', { icon: open ? 'mdi:eye-off-outline' : 'mdi:eye-outline' }), open ? 'Hide the list on the canvas' : 'Show the list on the canvas'),
          h('div', { class: 'hint' }, 'The list is shown outside the card, so the card edge does not clip it. You cannot affect it on the canvas by dragging the object – it is only a preview.'));
        const text = h('div', {},
          this._txt('Text when nothing is selected', () => S.ph, (v) => U('ph', v), { ph: 'Select…' }),
          h('div', { class: 'g2' },
            this._row('Text alignment', sel([['', 'left'], ['center', 'center'], ['flex-end', 'right']], S.align || '', (v) => U('align', v))),
            this._txt('Padding left / right', () => S.pad, (v) => U('pad', v.trim()), { spin: true, unit: 'px', ph: '12px' })));
        const arrow = h('div', {},
          this._chk('Show the arrow', () => S.arrow !== false, (v) => { U('arrow', v ? '' : false); this._renderSide(); }),
          h('div', { class: 'g2' },
            this._txt('Arrow size', () => S.arrowSize, (v) => U('arrowSize', v.trim()), { spin: true, unit: 'px', ph: '20px' }),
            this._row('Arrow color', this._colorBox(S.arrowColor || '', (v) => U('arrowColor', v)))),
          this._txt('Arrow icon (mdi:…)', () => S.icon, (v) => U('icon', v.trim()), { ph: 'by direction (mdi:chevron-down)' }),
          this._chk('Do not rotate the arrow on expand', () => !!S.noRotate, (v) => U('noRotate', v ? true : '')));
        const list = h('div', {},
          h('div', { class: 'g2' }, this._row('List background', this._colorBox(L().bg || '', (v) => UL('bg', v))), this._row('Text color', this._colorBox(L().color || '', (v) => UL('color', v)))),
          h('div', { class: 'g2' }, this._txt('Font size', () => L().size, (v) => UL('size', v.trim()), { spin: true, unit: 'px', ph: 'as field' }),
            this._row('Weight', sel([['', '(as field)'], ['300', 'thin'], ['400', 'normal'], ['600', 'semi-bold'], ['700', 'bold']], L().weight || '', (v) => UL('weight', v)))),
          this._txt('Font', () => L().family, (v) => UL('family', v.trim()), { ph: 'as field' }),
          h('div', { class: 'g2' }, this._txt('Corner radius', () => L().radius, (v) => UL('radius', v.trim()), { spin: true, unit: 'px', ph: 'as field' }),
            this._txt('Border', () => L().border, (v) => UL('border', v.trim()), { ph: '1px solid rgba(0,0,0,.2)' })),
          this._txt('List shadow (box-shadow)', () => L().shadow, (v) => UL('shadow', v.trim()), { ph: '0 6px 18px rgba(0,0,0,.3)' }),
          h('div', { class: 'g2' }, this._txt('List width', () => L().width, (v) => UL('width', v.trim()), { spin: true, unit: 'px', ph: 'as field (min.)' }),
            this._txt('Maximum height (then it scrolls)', () => L().maxH, (v) => UL('maxH', v.trim()), { spin: true, unit: 'px', ph: '260px' })),
          h('div', { class: 'g2' }, this._txt('Option row height', () => L().itemH, (v) => UL('itemH', v.trim()), { spin: true, unit: 'px', ph: '36px' }),
            this._txt('Option padding', () => L().itemPad, (v) => UL('itemPad', v.trim()), { ph: '8px 14px' })),
          h('div', { class: 'g2' }, this._row('Color on mouse hover', this._colorBox(L().hover || '', (v) => UL('hover', v))), this._row('Selected option background', this._colorBox(L().selBg || '', (v) => UL('selBg', v)))),
          this._row('Selected option text', this._colorBox(L().selColor || '', (v) => UL('selColor', v))));
        const opts = h('div', {},
          this._area('Custom options – Name=value (one per line)', () => S.options, (v) => U('options', v), { hint: 'Without an entity the lines are taken as options. With an input_select / select entity: if you write only names (one per line), they are shown in order instead of the entity options and the values stay from the entity. The notation “Name=value” (e.g. Fun=http://…/fun128.mp3) creates a custom list – the name is shown and the value is sent, the entity is ignored.' }));
        return { ent, main, text, arrow, list, opts };
      }
      /* Group object: multiple objects in one grid cell; the layout of the children (side by side / one below another / free X-Y) and size adaptation */
      _groupForm(o) {
        const g = o.group = o.group || { dir: 'row', gap: '8px', align: 'center' };
        const sel = (opts, cur, fn) => { const x = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: (cur || '') === v }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
        const set = (k, v) => { if (v === '' || v == null || v === false) delete g[k]; else g[k] = v; this._changed(); };
        const free = g.dir === 'free', col = g.dir === 'column';
        const kids = [h('div', { class: 'hint', style: 'margin-bottom:6px' }, free
          ? 'Free layout: each object in the group keeps its X / Y (from the top-left corner of the group) and can be dragged on the canvas. You add objects with the “Insert into selected” button.'
          : 'Objects inserted into the group (the “Insert into selected” button when adding) are arranged by this layout and the group adapts to their size. Their X / Y is ignored.'),
          this._row('Layout', sel([['row', 'Side by side'], ['column', 'Stacked'], ['free', 'Free (absolute position X / Y)']], g.dir || 'row', (v) => {
            const was = g.dir === 'free';
            set('dir', v === 'row' ? '' : v);
            if (v === 'free') {
              o.css = o.css || {};
              if (!(this._cfg.grid && gridOn(this._cfg) && !o.abs)) { if (!o.css.width) o.css.width = '160px'; if (!o.css.height) o.css.height = '80px'; }
              (o.children || []).forEach((k, i) => { k.css = k.css || {}; if (k.css.left == null || k.css.left === '') k.css.left = (8 + i * 12) + 'px'; if (k.css.top == null || k.css.top === '') k.css.top = (8 + i * 12) + 'px'; });
            } else if (was) (o.children || []).forEach((k) => { if (k.css) { delete k.css.left; delete k.css.top; } });
            this._changed(); this._renderSide();
          }))];
        if (!free) kids.push(
          h('div', { class: 'g2' },
            this._txt('Gap between objects', () => g.gap, (v) => set('gap', v.trim()), { spin: true, unit: 'px', ph: '8px' }),
            this._row(col ? 'Horizontal alignment' : 'Vertical alignment', sel([['', 'default (center)'], ['flex-start', 'start'], ['center', 'center'], ['flex-end', 'end'], ['stretch', 'stretch']], g.align || '', (v) => set('align', v)))),
          this._row(col ? 'Vertical layout' : 'Horizontal layout', sel([['', 'from the start'], ['center', 'center'], ['flex-end', 'to the end'], ['space-between', 'space between'], ['space-around', 'space around']], g.justify || '', (v) => set('justify', v))),
          this._chk('Wrap objects to the next row / column', () => !!g.wrap, (v) => set('wrap', !!v)));
        kids.push(this._chk('Fill the whole cell / parent (off = adapts to the content)', () => (g.fill !== undefined ? !!g.fill : (gridOn(this._cfg) && !o.abs && !((this._find(o.id) || {}).parent))), (v) => { g.fill = !!v; this._changed(); }),
          h('div', { class: 'hint' }, 'With “Fill” on, the area alignment (align-self / justify-self) is ignored. An empty group width and height (Size) = adapts to the content or fills the cell; a set value fixes it.'));
        return h('div', {}, ...kids);
      }
      _gridEd(stG) {
        const c = this._cfg, on = stG ? true : gridOn(c);
        const sel = h('select', {}, [['abs', 'Absolute positioning (X / Y)'], ['grid', 'Grid (grid-template-areas)']].map(([v, l]) => h('option', { value: v, selected: (v === 'grid') === on }, l)));
        sel.addEventListener('change', () => {
          if (sel.value === 'grid') {
            if (!c.grid || !c.grid.areas || !c.grid.areas.some((r) => String(r).trim())) {
              const top = c.objects.filter((o) => !o.hidden || true);
              c.grid = { columns: '1fr', rows: top.map((o) => (/^\d+(\.\d+)?px$/.test(o.css.height || '') ? o.css.height : 'auto')).join(' ') || 'auto', areas: top.map((o) => o.id) };
              if (!top.length) c.grid.areas = ['.'];
            } else delete c.grid.off;
          } else if (c.grid) {
            /* objects in a grid have no X / Y: before the grid is turned off, where they currently lie is written down so they do not jump and the boxes match */
            if (gridOn(c)) c.objects.forEach((o) => { if (!o.hidden && !o.abs) { o.css = o.css || {}; this._fillPos(o, o.css, this._measId(o.id)); } });
            c.grid.off = true;
          }
          this._changed(); this._build();
        });
        const out = stG ? [] : [this._row('Object layout', sel)];
        if (on) {
          const g = stG || c.grid;
          const ta = h('textarea', { spellcheck: 'false', style: 'min-height:90px;font-family:monospace', value: g.areas.join('\n') });
          const info = h('div', { class: 'hint' });
          const upd = () => {
            const used = new Set(g.areas.join(' ').split(/\s+/).filter(Boolean)), ids = [];
            c.objects.forEach((o) => { if (!o.abs) ids.push(o.id); });
            const miss = ids.filter((i) => !used.has(i));
            info.textContent = 'Each row = one grid row, separate names with a space (a dot = an empty cell). The area name is the object ID.' + (miss.length ? ' Objects outside the grid: ' + miss.join(', ') + '.' : '');
          };
          /* an object lying freely above the grid whose ID is written into the areas is switched into the grid */
          const toGrid = () => { const used = new Set(g.areas.join(' ').split(/\s+/)); c.objects.forEach((o) => { if (o.abs && used.has(o.id)) { delete o.abs; ['left', 'top', 'right', 'bottom'].forEach((k) => { delete o.css[k]; }); } }); };
          ta.addEventListener('change', () => { toGrid(); this._changed(); });
          ta.addEventListener('input', () => { g.areas = ta.value.split('\n'); upd(); this._changed(); });
          upd();
          const colsRow = this._txt('Columns (grid-template-columns)', () => g.columns, (v) => { if (v === '') delete g.columns; else g.columns = v; this._changed(); }, { ph: '1fr 1fr' });
          const rowsRow = this._txt('Rows (grid-template-rows)', () => g.rows, (v) => { if (v === '') delete g.rows; else g.rows = v; this._changed(); }, { ph: '90px 50px 50px' });
          const sync = () => { const a = colsRow.querySelector('input'), b2 = rowsRow.querySelector('input'); if (a) a.value = g.columns || ''; if (b2) b2.value = g.rows || ''; ta.value = g.areas.join('\n'); upd(); };
          /* the grid designer opens in a large separate window (a modal <dialog> inside the editor, like the Template helper); an error in it is only shown and does not break the rest of the editor */
          const dbtn = h('button', { class: 'tb' }, h('ha-icon', { icon: 'mdi:table-edit' }), 'Open the grid designer');
          let gdlg = null;
          let snap = null; /* the state when the window was opened – "Cancel" returns to it */
          const restoreD = () => {
            if (!snap) return;
            const gs = JSON.parse(snap.g), os = JSON.parse(snap.o);
            Object.keys(g).forEach((k) => { delete g[k]; }); Object.assign(g, gs);
            if (c.objects.length === os.length && c.objects.every((o, i) => o.id === os[i].id)) c.objects.forEach((o, i) => { Object.keys(o).forEach((k) => { delete o[k]; }); Object.assign(o, os[i]); });
            else c.objects.splice(0, c.objects.length, ...os);
          };
          const closeD = (cancel) => {
            if (!gdlg) return; const d = gdlg; gdlg = null; this._gdOpen = false;
            if (cancel === true) restoreD();
            try { d.close(); } catch (e) { /* */ } d.remove();
            this._changed(); this._build(); /* the object list / text fields reflect what was changed in the window */
          };
          const fillD = (body) => {
            body.replaceChildren();
            try {
              if (window.McdGridDesigner) { body.append(window.McdGridDesigner.create({ cfg: c, grid: g, sync, changed: () => this._changed(), fill: body, measure: (id) => this._measId(id), preview: (slot) => this._gdPreview(slot) })); return; }
              if (!window.__mcdGdLoad || window.__mcdGdFail) { body.append(h('div', { class: 'hint', style: 'color:var(--error-color,#db4437)' }, 'The grid designer could not be loaded (the file magic-cards-grid.js must be in the same folder as the card). You can edit the grid with the text in the editor.')); return; }
              body.append(h('div', { class: 'hint' }, 'Loading the grid designer…'));
              window.__mcdGdLoad().then(() => { if (gdlg && body.isConnected) fillD(body); });
            } catch (e) {
              console.error('[magic-cards] grid designer', e);
              body.replaceChildren(h('div', { class: 'hint', style: 'color:var(--error-color,#db4437)' }, 'The grid designer failed: ' + (e && e.message ? e.message : e) + '. You can edit the grid with the text in the editor.'));
            }
          };
          const openD = () => {
            if (gdlg) return; this._gdOpen = true;
            snap = { g: JSON.stringify(g), o: JSON.stringify(c.objects) };
            const dlg = document.createElement('dialog');
            dlg.setAttribute('style', 'padding:0;border:0;margin:auto;width:min(1180px,96vw);height:min(860px,94vh);max-width:96vw;max-height:94vh;overflow:hidden;border-radius:14px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);box-shadow:0 10px 40px rgba(0,0,0,.45);font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif)');
            const body = h('div', { style: 'flex:1;min-height:0;overflow:auto;padding:12px 16px' });
            const bar = h('div', { style: 'display:flex;align-items:center;gap:10px;padding:10px 16px;border-bottom:1px solid var(--divider-color,#e0e0e0)' },
              h('ha-icon', { icon: 'mdi:table-edit' }), h('b', { style: 'font-size:16px;font-weight:500;flex:1' }, 'Grid designer'),
              h('span', { class: 'hint', style: 'margin:0' }, 'Changes are applied live; Cancel undoes them.'),
              h('button', { style: 'font:inherit;padding:8px 16px;border:1px solid var(--divider-color,#ccc);border-radius:8px;cursor:pointer;background:transparent;color:var(--primary-text-color,#212121)', title: 'Discard everything changed in this window', onclick: () => closeD(true) }, 'Cancel'),
              h('button', { style: 'font:inherit;padding:8px 16px;border:0;border-radius:8px;cursor:pointer;background:var(--primary-color,#03a9f4);color:#fff', onclick: () => closeD() }, 'Done'));
            dlg.append(h('div', { style: 'display:flex;flex-direction:column;height:100%' }, bar, body));
            /* Esc and a click on the backdrop close it; Esc must not also close the parent editor dialog */
            dlg.addEventListener('cancel', (e) => { e.preventDefault(); e.stopPropagation(); closeD(); });
            dlg.addEventListener('keydown', (e) => e.stopPropagation());
            dlg.addEventListener('mousedown', (e) => { if (e.target === dlg) closeD(); });
            gdlg = dlg; this.shadowRoot.append(dlg);
            if (typeof dlg.showModal === 'function') dlg.showModal(); else { dlg.setAttribute('open', ''); dlg.style.position = 'fixed'; dlg.style.zIndex = '2147483647'; dlg.style.inset = '3vh 0 auto 0'; }
            fillD(body);
          };
          dbtn.addEventListener('click', openD);
          out.push(
            h('div', { class: 'sec', style: 'margin-top:8px' }, 'Grid designer'), dbtn);
        }
        return h('div', { class: 'sec2' }, ...out);
      }

      _stBar() {
        if (this._mode === 'yaml') return null;
        const defs = this._cfg.state_defs || [];
        this._chipEls = {};
        const mk = (id, label) => {
          const b = h('button', { class: 'mode' + (this._st === id ? ' on' : ''), onclick: () => { this._st = id; this._build(); }, title: 'State preview: ' + label }, label);
          b.classList.add('ind');
          if (id) this._chipEls[id] = b;
          return b;
        };
        const bar = h('div', { class: 'modes' }, h('button', { class: 'mode', style: 'flex:0 0 auto', title: 'Adds a new card state. Click its button and set the condition and the card look in this state.', onclick: () => this._addCardState() }, h('ha-icon', { icon: 'mdi:plus' }), 'Add state'), h('span', { class: 'hint ind' }, 'CARD STATES'), mk('', 'Base'), defs.map((d) => mk(d.id, d.name || d.id)));
        if (!this._st) return bar;
        const d = defs.find((x) => x.id === this._st);
        return h('div', {}, bar);
      }

      /* new card state ("Add state" button in the left column); open its settings by clicking its button */
      _addCardState() {
        const c = this._cfg, defs = c.state_defs || [];
        const ids = new Set(defs.map((x) => x.id)); let n = 1; while (ids.has('st_' + n)) n++;
        const used = new Set(defs.map((x) => (x.cond || {}).value)), v = ['on', 'off', 'unavailable'].find((x) => !used.has(x)) || '';
        (c.state_defs = c.state_defs || []).push({ id: 'st_' + n, name: '', cond: { kind: 'state', op: '==', value: v } });
        this._changed(); this._build();
      }

      _dropState(id) {
        const c = this._cfg;
        walk(c.objects, (o) => { if (o.states) { delete o.states[id]; if (!Object.keys(o.states).length) delete o.states; } });
        if (c.states) { delete c.states[id]; if (!Object.keys(c.states).length) delete c.states; }
        if (this._st === id) this._st = '';
      }

      _statesEd(only) {
        const c = this._cfg, defs = c.state_defs || [];
        const OPS = [['==', 'equals'], ['!=', 'does not equal'], ['in', 'is one of (separate with a comma)'], ['regex', 'matches regex'], ['<', '<'], ['<=', '≤'], ['>', '>'], ['>=', '≥'], ['between', 'range (from – to)']];
        const KINDS = [['state', 'Entity state'], ['attribute', 'Entity attribute'], ['template', 'JS template'], ['hover', 'Mouse over card (hover)'], ['default', 'Otherwise (all others)']];
        const sel = (opts, cur, fn) => {
          const s = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: cur === v }, l)));
          s.addEventListener('change', () => fn(s.value));
          return s;
        };
        /* look like the object states: each state is an expandable block with a condition, a helper and the card settings in this state */
        const box = only ? h('div', {}) : h('div', {}, h('div', { class: 'sec' }, 'Card states (by condition)'),
          h('div', { class: 'hint', style: 'margin-bottom:6px' }, 'Add a state, set the condition and change in it what should change on the card. Only the difference from the base is stored. The FIRST state from the top whose condition holds is used – put more specific states above general ones; change the order with the arrows. The open state is shown in the preview.'));
        this._cstOpen = this._cstOpen || new Set();
        const KL = Object.fromEntries(KINDS);
        const label = (d) => {
          const cd = d.cond || {}, k = cd.kind || 'state';
          const cond = k === 'state' || k === 'attribute' ? (k === 'attribute' ? (cd.attribute || '?') + ' ' : '') + (cd.op || '==') + ' ' + (cd.op === 'between' ? (cd.value || '') + ' – ' + (cd.value2 || '') : (cd.value || '')) : KL[k] || k;
          return 'State: ' + (d.name ? d.name + ' (' + cond + ')' : cond);
        };
        defs.forEach((d, i) => {
          if (only && d.id !== only) return;
          const cd = d.cond || (d.cond = { kind: 'state', op: '==', value: '' });
          const kind = cd.kind || 'state';
          const sum = h('span', { style: 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap' }, label(d));
          const upd = () => { sum.textContent = label(d); };
          const stop = (fn) => (ev) => { ev.preventDefault(); ev.stopPropagation(); fn(); };
          const mv = (dir, ic, ttl) => h('button', { class: 'tb', title: ttl, style: 'padding:2px 6px', disabled: i + dir < 0 || i + dir >= defs.length, onclick: stop(() => { const j = i + dir; if (j < 0 || j >= defs.length) return; [defs[i], defs[j]] = [defs[j], defs[i]]; this._changed(); this._build(); }) }, h('ha-icon', { icon: ic }));
          const del = h('button', { class: 'tb danger', title: 'Remove state', style: 'padding:2px 6px', onclick: stop(() => { this._dropState(d.id); defs.splice(i, 1); if (!defs.length) delete c.state_defs; this._cstOpen.delete(d.id); if (this._cst === d.id) this._cst = ''; this._changed(); this._build(); }) }, h('ha-icon', { icon: 'mdi:delete' }));
          const body = h('div', {},
            this._txt('State name', () => d.name, (v) => { d.name = v; this._changed(); upd(); const ch = this._chipEls && this._chipEls[d.id]; if (ch) ch.textContent = v || d.id; }),
            this._row('Condition', sel(KINDS, kind, (v) => { cd.kind = v; this._changed(); this._build(); })));
          if (kind === 'state' || kind === 'attribute') {
            body.append(this._txt('Entity (empty = card entity)', () => cd.entity, (v) => { if (v) cd.entity = v; else delete cd.entity; this._changed(); }, { list: 'bcd-ent' }));
            if (kind === 'attribute') body.append(this._txt('Attribute', () => cd.attribute, (v) => { cd.attribute = v; this._changed(); upd(); }, { ph: 'brightness' }));
            body.append(h('div', { class: 'g2' },
              this._row('Operator', sel(OPS, cd.op || '==', (v) => { const was = cd.op === 'between'; cd.op = v; this._changed(); upd(); if (was || v === 'between') this._build(); })),
              cd.op === 'between' ? h('div', { class: 'g2' }, this._txt('From', () => cd.value, (v) => { cd.value = v.trim(); this._changed(); upd(); }, { ph: '20' }), this._txt('To', () => cd.value2, (v) => { cd.value2 = v.trim(); this._changed(); upd(); }, { ph: '50' }))
                : this._txt('Value', () => cd.value, (v) => { cd.value = v; this._changed(); upd(); }, { ph: kind === 'attribute' ? '200' : 'on' })));
            /* condition helper: builds the condition by clicking and the state switches to a JS template */
            body.append(this._thCond(cd.entity || c.entity || '', () => undefined, true, (js, sp) => { cd.kind = 'template'; cd.value = js; cd.thSpec = sp; this._changed(); this._build(); }));
          } else if (kind === 'template') {
            body.append(this._area('JS code (function body with return)', () => cd.value, (v) => { cd.value = v; this._changed(); },
              { ph: "return entity.state === 'on';", hint: 'Return true / false. Available: entity, states, hass.' }),
              this._thCond(c.entity || '', () => { const TH = window.McdTemplateHelper; return cd.thSpec && cd.value && TH.body(cd.thSpec, undefined, 'bool') === cd.value ? cd.thSpec : undefined; }, true,
                (js, sp) => { cd.value = js; cd.thSpec = sp; this._changed(); this._build(); }));
          } else if (kind === 'hover') body.append(h('div', { class: 'hint' }, 'Applies while the mouse cursor is over the card. Not used on a touch display (phone, tablet). The first satisfied state from the top applies, so put it above entity states.'));
          else body.append(h('div', { class: 'hint' }, 'Applies if none of the previous states match. Put it at the end.'));
          /* card settings in this state – the same form as when choosing a state in the "State preview" bar */
          /* hide the whole card in this state (the card takes no space on the dashboard) */
          const ovs = () => (c.states && c.states[d.id]) || null, hid = !!(ovs() && ovs().css && ovs().css.display === 'none');
          body.append(this._chk('Hide the whole card in this state', () => hid, (v) => {
            if (v) { c.states = c.states || {}; const o2 = (c.states[d.id] = c.states[d.id] || {}); (o2.css = o2.css || {}).display = 'none'; }
            else { const o2 = ovs(); if (o2 && o2.css) { delete o2.css.display; if (!Object.keys(o2.css).length) delete o2.css; } if (o2 && !Object.keys(o2).length) { delete c.states[d.id]; if (!Object.keys(c.states).length) delete c.states; } }
            this._changed(); this._build(); }));
          const open = (only || this._cstOpen.has(d.id)) && !hid;
          if (open) { const prev = this._st; this._st = d.id; try { body.append(h('div', { class: 'sec', style: 'margin-top:10px' }, 'Card look in this state'), this._cardStateForm()); } finally { this._st = prev; } }
          const det = h('details', { class: 'item stt', open: only ? true : open },
            h('summary', { style: 'display:flex;align-items:center;gap:6px;cursor:pointer' }, sum, mv(-1, 'mdi:arrow-up', 'Move up (higher states take precedence)'), mv(1, 'mdi:arrow-down', 'Move down'), del), body);
          if (only) det.firstChild.addEventListener('click', (ev) => ev.preventDefault()); /* the editor of a single state is always expanded */
          else det.addEventListener('toggle', (ev) => {
            if (ev.target !== det || det.open === this._cstOpen.has(d.id)) return; /* a new block with open also triggers toggle – there is no redraw without a change */
            if (det.open) { this._cstOpen.add(d.id); this._cst = d.id; } else { this._cstOpen.delete(d.id); if (this._cst === d.id) this._cst = ''; }
            this._build();
          });
          box.append(det);
        });
        if (!only) box.append(h('button', { class: 'tb', onclick: () => {
          const ids = new Set(defs.map((x) => x.id)); let n = 1; while (ids.has('st_' + n)) n++;
          const used = new Set(defs.map((x) => (x.cond || {}).value)), v = ['on', 'off', 'unavailable'].find((x) => !used.has(x)) || '';
          const id = 'st_' + n; (c.state_defs = c.state_defs || []).push({ id, name: '', cond: { kind: 'state', op: '==', value: v } });
          this._cstOpen.add(id); this._cst = id; this._changed(); this._build();
        } }, h('ha-icon', { icon: 'mdi:plus' }), 'Add state'));
        return box;
      }
    }

    if (!customElements.get('magic-cards')) customElements.define('magic-cards', ButtonCardDesigner);
    if (!customElements.get('magic-cards-editor')) customElements.define('magic-cards-editor', ButtonCardDesignerEditor);
    window.customCards = window.customCards || [];
    if (!window.customCards.some((c) => c.type === 'magic-cards')) {
      window.customCards.push({ type: 'magic-cards', name: 'Magic Cards', preview: true,
        description: 'WYSIWYG card designer: objects, positions, colors, states, sliders, graphs, cameras….' });
    }
    console.info('%c MAGIC-CARDS %c 2.9.134 ', 'color:#000;background:#42a5f5;font-weight:700', 'color:#42a5f5;background:#222');
  };

  try { define(); } catch (e) { console.error('[magic-cards] startup error:', e); }
})();
