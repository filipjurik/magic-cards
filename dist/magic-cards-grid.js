/* magic-cards-grid.js (v2026.12.0) – WYSIWYG grid designer for the main Magic Cards card
 * A separate file in the same folder as magic-cards.js; the card loads it only when the editor is opened.
 * Interface: window.McdGridDesigner.create({ cfg, grid, changed, sync }) → element (DOM), where
 *   cfg     – card configuration (list of objects, card width),
 *   grid    – the object cfg.grid { columns, rows, areas, gap } (edited directly),
 *   changed – a function the designer calls after every change (save + redraw of the preview),
 *   measure – (optional) function id → { h, mt } = measured box of an object in the live preview (auto rows are drawn that tall)
 *   sync    – a function it calls after a change so that the text fields (columns / rows / areas) are rewritten. */
(() => {
  'use strict';
  const VERSION = '2026.12.0';
  if (window.McdGridDesigner && window.McdGridDesigner.version === VERSION) return;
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
  const num = (v, d = 0) => { const n = parseFloat(v); return isNaN(n) ? d : n; };
  const STATE = { sel: null, drag: false };
  const CSS = `      .gd{margin:6px 0}.gdg{display:grid;gap:2px;user-select:none;touch-action:none}.gdh{position:relative;display:flex;align-items:center;gap:2px;min-width:0}
      .gdhc{flex-direction:column;align-items:stretch;gap:2px}.gdhr{flex-direction:row;align-items:stretch;gap:2px}.gdhi{display:flex;align-items:center;gap:2px;min-width:0;flex:1}.gdhir{flex-direction:column;justify-content:center}
      .gdn{background:rgba(66,165,245,.25);font-size:10px;text-align:center;line-height:16px;height:16px;cursor:pointer;border-radius:3px;white-space:nowrap;overflow:hidden;flex:none}.gdn:hover{background:rgba(66,165,245,.5)}.gdnr{height:auto;width:16px;line-height:normal;display:flex;align-items:center;justify-content:center}
      .gdset{margin:8px 0}.gdset summary{cursor:pointer;font-weight:600}.gdw{width:100%!important}.gdwr{width:82px;flex:none!important}
      .gdsp{z-index:3;position:relative}.gdspc{justify-self:end;width:8px;margin-right:-5px;cursor:col-resize}.gdspr{align-self:end;height:8px;margin-bottom:-5px;cursor:row-resize}.gdsp:hover{background:rgba(66,165,245,.55)}.gds{position:relative;display:block;flex:1;min-width:0}.gdhir .gds{flex:none;align-self:flex-start;width:100%}.gds .gdi{width:100%;padding-right:13px}.gdsb{position:absolute;right:2px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:0}.gdsb button{border:none;background:transparent;color:var(--secondary-text-color,#888);cursor:pointer;font-size:8px;line-height:10px;padding:0 2px;margin:0;min-width:0;min-height:0}.gdsb button:hover{color:var(--primary-color,#03a9f4)}.gdi{width:100%;min-width:0;box-sizing:border-box;font-size:11px;padding:2px 3px;text-align:center}
      .gdx{border:0;background:none;color:var(--error-color,#db4437);cursor:pointer;font-size:11px;padding:0 2px;opacity:.6;flex:none}.gdx:hover{opacity:1}.gdxc,.gdxr{position:absolute;z-index:3;font-size:14px;line-height:16px;width:18px;height:18px;padding:0;opacity:.75}.gdxc{top:-20px;left:50%;transform:translateX(-50%)}.gdxr{left:-20px;top:50%;transform:translateY(-50%)}
      .gdrs{position:absolute;background:transparent;z-index:2}.gdrc{right:-3px;top:0;bottom:0;width:6px;cursor:col-resize}.gdrr{left:0;right:0;bottom:-3px;height:6px;cursor:row-resize}.gdrs:hover{background:#42a5f5}
      .gdc{min-height:20px;box-sizing:border-box;display:flex;align-items:flex-start;padding:2px 4px;font-size:12px;overflow:hidden;cursor:cell;background:rgba(127,127,127,.08)}
      .gdc.sel{outline:2px solid #42a5f5;outline-offset:-2px}.gdc.noobj{font-style:italic;opacity:.85}
      .gdbar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}.gdl{display:flex;flex-direction:column;font-size:12px}
`;
      /* WYSIWYG grid designer of the main card: columns / rows are added with buttons, the size is changed by dragging the headers,
       * cells are selected by dragging the mouse and can be merged / split / named (area name = object ID) */
      function create(opts) {
        const c = opts.cfg, g = opts.grid, sync = opts.sync || (() => {}), changed = opts.changed || (() => {});
        const root = h('div', { class: 'gd' });
        const tok = (str) => { const out = []; let d = 0, cur = ''; String(str || '').trim().split('').forEach((ch) => { if (ch === '(') d++; if (ch === ')') d--; if (/\s/.test(ch) && d === 0) { if (cur) out.push(cur); cur = ''; } else cur += ch; }); if (cur) out.push(cur); return out; };
        const expand = (t) => { const o = []; for (const x of t) { const m = /^repeat\(\s*(\d+)\s*,\s*(.+)\)$/i.exec(x); if (m) { const inner = tok(m[2]); for (let i = 0; i < +m[1]; i++) o.push(...inner); } else o.push(x); } return o; };
        const okTok = (x) => /^(\d+(\.\d+)?(px|fr|%)?|auto|min-content|max-content)$/i.test(x);
        let relW = (v) => /%|vw|auto/i.test(String(v == null ? '' : v)), cw0 = Math.max(60, (c.width && !relW(c.width)) ? num(c.width, 360) : (!relW(c.preview_width) ? num(c.preview_width, 360) : 360)),
          PW = Math.min(cw0, 900), sc = PW / cw0; /* real pixels: 88px = 88px (scaled down only for widths above 900 px); a relative width (100 %) is shown at 360 px */
        const S = STATE;
        if (opts.fill && window.ResizeObserver) { let lw = 0, lh = 0; const ro = new ResizeObserver(() => { const w = opts.fill.clientWidth, hh = opts.fill.clientHeight; if ((Math.abs(w - lw) > 6 || Math.abs(hh - lh) > 6) && root.isConnected) { lw = w; lh = hh; render(); } }); ro.observe(opts.fill); }
        const fmt = (n) => String(Math.round(n * 100) / 100);
        let A, C, R;
        let uFlex = null, Wn = cw0;
        const load = () => {
          A = (g.areas || []).map((r) => String(r).trim()).filter(Boolean).map((r) => r.split(/\s+/));
          const nc = Math.max(1, ...A.map((r) => r.length));
          A = A.map((r) => r.concat(Array(nc - r.length).fill('.')));
          C = expand(tok(g.columns)); R = expand(tok(g.rows));
          if (!A.length) A = [Array(nc).fill('.')];
          while (C.length < nc) C.push('1fr'); C.length = nc;
          while (R.length < A.length) R.push('50px'); R.length = A.length;
          /* natural width of the grid: fixed (px) columns + a constant width per flexible (fr / auto / %) column – an added column makes the grid wider, the existing columns keep their size */
          const fx = C.reduce((a, t) => a + (/^\d+(\.\d+)?(px)?$/i.test(t) ? parseFloat(t) : 0), 0), nf = C.filter((t) => !/^\d+(\.\d+)?(px)?$/i.test(t)).length;
          if (uFlex === null) uFlex = nf ? Math.max(40, (cw0 - fx) / nf) : 0;
          Wn = Math.max(60, fx + nf * uFlex);
        };
        const save = () => {
          g.areas = A.map((r) => r.join(' ')); g.columns = C.join(' '); g.rows = R.join(' ');
          sync(); changed();
        };
        const hue = (n) => { let x = 0; for (const ch of n) x = (x * 31 + ch.charCodeAt(0)) % 360; return x; };
        const ids = () => c.objects.filter((o) => !o.abs).map((o) => o.id);
        const free = () => c.objects.filter((o) => o.abs).map((o) => o.id); /* objects lying freely above the grid – after being assigned to a cell they switch to the grid */
        /* the height an auto / fr row really needs: the measured height of the objects that sit only in this row (from the live preview, opts.measure) */
        let rowNeed = [];
        const calcNeed = () => {
          rowNeed = R.map(() => 0);
          if (!opts.measure) return;
          ids().forEach((id) => {
            const rs = []; A.forEach((row, r) => { if (row.includes(id)) rs.push(r); });
            if (rs.length !== 1) return;
            let m = null; try { m = opts.measure(id); } catch (e) { /* */ }
            let need = m && m.h > 0 ? m.h + (m.mt || 0) : 0;
            /* no measurement (no live preview): an estimate from the object's own CSS – height / min-height and the aspect ratio (a round slider: min-height 200px, aspect-ratio 1/1) */
            if (!need) {
              const o = c.objects.find((x) => x.id === id), css = (o && o.css) || {}, px = (v) => { const n = parseFloat(v); return /^-?[\d.]+(px)?$/.test(String(v == null ? '' : v).trim()) && !isNaN(n) ? n : 0; };
              need = Math.max(px(css.height), px(css['min-height']));
              const ar = /^([\d.]+)\s*\/\s*([\d.]+)$/.exec(String(css['aspect-ratio'] || '').trim()) || /^([\d.]+)$/.exec(String(css['aspect-ratio'] || '').trim());
              if (ar) { const r = parseFloat(ar[1]) / (ar[2] ? parseFloat(ar[2]) : 1), w = Math.max(px(css.width), px(css['min-width'])); if (r > 0 && w) need = Math.max(need, w / r); }
            }
            if (need > 0) rowNeed[rs[0]] = Math.max(rowNeed[rs[0]], need);
          });
        };
        const trk = (t, rows, i) => { const hn = rows ? Math.max(34, Math.min(900, (rowNeed[i] || 0) * sc)) : 34, m = /^(\d+(?:\.\d+)?)(px|fr|%)?$/i.exec(t); if (!m) return rows ? `minmax(${hn}px,auto)` : 'minmax(0,1fr)'; const n = parseFloat(m[1]), u = (m[2] || 'px').toLowerCase();
          if (u === 'fr') return rows ? `minmax(${hn}px,${n}fr)` : `minmax(0,${n}fr)`; if (u === '%') return rows ? `minmax(${hn}px,1fr)` : `${n}%`; return `${Math.max(rows ? 12 : 18, n * sc)}px`; };
        const norm = (s) => s ? { r1: Math.min(s.r1, s.r2), r2: Math.max(s.r1, s.r2), c1: Math.min(s.c1, s.c2), c2: Math.max(s.c1, s.c2) } : null;
        /* big window (opts.fill = the scrolling container): the whole grid is scaled up proportionally to fill its width */
        /* big window: the whole grid fits into the free space without scrollbars – at real size (50px = 50 px) while there is room, otherwise it shrinks proportionally in width and height */
        let fitK = 1, zoomK = 1, lastGrid = null, pvHost = null, pvT = 0; /* zoomK = the user's zoom (× the width fit); the window then scrolls */
        const realSize = () => { try { return localStorage.getItem('mcd-gd-real') === '1'; } catch (e) { return false; } };
        const availW = () => (opts.fill.clientWidth || 0) - 32 - 356 - 22, availH = () => (opts.fill.clientHeight || 0) - 24 - 22;
        const fitW = () => {
          if (!opts.fill) return;
          const aw = availW();
          /* "Fit to window" (default) also enlarges a small grid (up to ×3); "Real size" keeps 1 px = 1 px and only shrinks */
          if (aw > 300) { sc = Math.max(0.15, Math.min(realSize() ? 1 : 3, (aw - 72) / Wn) * fitK * zoomK); PW = Wn * sc; }
        };
        /* after drawing: if the grid is taller than the window, shrink it and draw again (the fixed parts do not shrink, so a few passes) */
        const fitCheck = () => {
          if (!opts.fill || !lastGrid || !root.isConnected || zoomK !== 1) return false;
          const ah = availH(); if (ah < 200) return false;
          const H = lastGrid.getBoundingClientRect().height;
          if (H > ah + 2 && sc > 0.16) { fitK = Math.max(0.05, fitK * Math.max(0.5, ah / H) * 0.985); return true; }
          return false;
        };
        const zset0 = (k) => { zoomK = Math.max(0.5, Math.min(12, k)); render(); };
        const render = () => {
          fitK = 1; let n = 0;
          do { render0(); } while (fitCheck() && ++n < 8);
        };
        const render0 = () => {
          load(); fitW(); calcNeed();
          const bad = [...C, ...R].some((x) => !okTok(x));
          root.replaceChildren(h('style', {}, CSS));
          if (bad) { root.append(h('div', { class: 'hint' }, 'The columns or rows have a more complex notation (e.g. minmax, calc) – the designer cannot display them. Edit them with the text below.')); return; }
          /* big window: the grid with the row / column buttons on the right, everything else (area name, alignment and offsets) in a panel on the left */
          let M = root, P = root;
          if (opts.fill) { M = h('div', { style: 'flex:1;min-width:0' }); P = h('div', { style: 'box-sizing:border-box;width:340px;flex:none;padding-right:16px;border-right:1px solid var(--divider-color,#e0e0e0)' }); root.append(h('div', { style: 'display:flex;gap:16px;align-items:flex-start' }, P, M));
            /* live preview of the card (made by the editor) at the top of the left panel; it is kept between redraws and refreshed with a small delay */
            if (opts.preview) { if (!pvHost) pvHost = h('div', { style: 'margin:0 0 12px' }); P.append(pvHost); clearTimeout(pvT); pvT = setTimeout(() => { if (pvHost && pvHost.isConnected) { try { opts.preview(pvHost); } catch (e) { /* */ } } }, 150); } }
          const sel = norm(S.sel);
          if (sel && (sel.r2 >= A.length || sel.c2 >= C.length)) S.sel = null;
          const grid = h('div', { class: 'gdg', style: `grid-template-columns:70px ${C.map((x) => trk(x, false)).join(' ')};grid-template-rows:48px ${R.map((x, i) => trk(x, true, i)).join(' ')};width:${PW + 72 + 22}px;box-sizing:border-box;padding:22px 0 0 22px` });
          /* numeric field with arrows (▲▼ and the ↑ ↓ keys; Shift = ×10, Alt = ×0.1) – keeps the unit px / fr / % */
          const spin = (i, o = {}) => {
            const go = (dir, ev) => {
              const raw = i.value.trim(), m = /^(-?\d+(?:\.\d+)?)(px|fr|%)?$/i.exec(raw);
              if (raw && !m && !o.track) return;
              let n = 0, u = 'px';
              if (m) { n = parseFloat(m[1]); u = (m[2] || 'px').toLowerCase(); } else if (raw) { n = 50; dir = 0; } /* auto, min-content … → starts from 50px */
              const inc = (u === 'fr' ? 0.1 : 1) * (ev && ev.shiftKey ? 10 : ev && (ev.altKey || ev.ctrlKey) ? 0.1 : 1);
              let v = Math.round((n + dir * inc) * 100) / 100; if (o.min != null && v < o.min) v = o.min;
              i.value = v + u; i.dispatchEvent(new Event('change', { bubbles: true }));
            };
            i.addEventListener('keydown', (e) => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); e.stopPropagation(); go(e.key === 'ArrowUp' ? 1 : -1, e); } });
            const mk = (t, dir) => { const b = h('button', { type: 'button', tabindex: '-1', title: 'Shift = ×10, Alt = ×0,1' }, t); b.addEventListener('mousedown', (e) => e.preventDefault()); b.addEventListener('pointerdown', (e) => e.stopPropagation()); b.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); go(dir, e); }); return b; };
            return h('span', { class: 'gds' + (i.classList.contains('gdw') ? ' gdwr' : '') }, i, h('span', { class: 'gdsb' }, mk('▲', 1), mk('▼', -1)));
          };
          const inp = (val, fn, cls) => { const i = h('input', { type: 'text', value: val, class: 'gdi ' + (cls || ''), title: 'Size: 1fr, 120px, auto…' }); i.addEventListener('change', () => { const v = i.value.trim(); if (v && okTok(v)) fn(/^\d+(\.\d+)?$/.test(v) ? v + 'px' : v); render(); }); i.addEventListener('pointerdown', (e) => e.stopPropagation()); return spin(i, { track: true, min: 0 }); };
          const meas = (hdrs, axis) => hdrs.map((e) => e.getBoundingClientRect()[axis === 'x' ? 'width' : 'height']);
          const chs = [], rhs = [];
          grid.append(h('div', { class: 'gdh gdcorner', style: 'grid-row:1;grid-column:1' }));
          C.forEach((t, i) => {
            const hd = h('div', { class: 'gdh gdhc', style: `grid-row:1;grid-column:${i + 2}` },
              h('div', { class: 'gdn', 'data-k': 'c', 'data-i': i, title: 'Click / drag over the headers = selects whole columns (Shift = extends the selection)' }, 'Column ' + (i + 1)),
              h('div', { class: 'gdhi' }, inp(t, (v) => { C[i] = v; save(); })), h('button', { class: 'gdx gdxc', title: 'Delete column', onclick: () => { delCols(i, i); } }, '✕'));
            chs.push(hd); grid.append(hd);
          });
          R.forEach((t, i) => {
            const hd = h('div', { class: 'gdh gdhr', style: `grid-column:1;grid-row:${i + 2}` },
              h('div', { class: 'gdn gdnr', 'data-k': 'r', 'data-i': i, title: 'Click / drag over the headers = selects whole rows (Shift = extends the selection)' }, i + 1),
              h('div', { class: 'gdhi gdhir' }, inp(t, (v) => { R[i] = v; save(); })), h('button', { class: 'gdx gdxr', title: 'Delete row', onclick: () => { delRows(i, i); } }, '✕'));
            rhs.push(hd); grid.append(hd);
          });
          const first = {}; /* the top-left corner of each area = the name is written here */
          A.forEach((row, r) => row.forEach((n, cI) => { if (n !== '.' && !first[n]) first[n] = [r, cI]; }));
          const objIds = new Set(c.objects.map((o) => o.id));
          A.forEach((row, r) => row.forEach((n, cI) => {
            const same = (rr, cc) => rr >= 0 && cc >= 0 && rr < A.length && cc < C.length && n !== '.' && A[rr][cc] === n;
            const inS = sel && r >= sel.r1 && r <= sel.r2 && cI >= sel.c1 && cI <= sel.c2;
            const st = `grid-row:${r + 2};grid-column:${cI + 2};` + (n === '.' ? '' : `background:hsla(${hue(n)},65%,55%,.38);`)
              + (same(r, cI + 1) ? 'margin-right:-2px;' : '') + (same(r + 1, cI) ? 'margin-bottom:-2px;' : '')
              + `border-top:${same(r - 1, cI) ? '0' : '1px dashed rgba(127,127,127,.7)'};border-bottom:${same(r + 1, cI) ? '0' : '1px dashed rgba(127,127,127,.7)'};border-left:${same(r, cI - 1) ? '0' : '1px dashed rgba(127,127,127,.7)'};border-right:${same(r, cI + 1) ? '0' : '1px dashed rgba(127,127,127,.7)'};`;
            const cell = h('div', { class: 'gdc' + (inS ? ' sel' : '') + (n !== '.' && !objIds.has(n) ? ' noobj' : ''), style: st, 'data-r': r, 'data-c': cI, title: n === '.' ? 'Empty cell' : n + (objIds.has(n) ? '' : ' (no object yet)') },
              first[n] && first[n][0] === r && first[n][1] === cI ? n : '');
            cell.addEventListener('pointerdown', (e) => { if (e.button) return; e.preventDefault(); startSel(e, 'cell', r, cI); });
            grid.append(cell);
          }));
          const mark = () => { const s2 = norm(S.sel); grid.querySelectorAll('.gdc').forEach((el) => { const rr = (parseInt(el.style.gridRow, 10) || 2) - 2, cc = (parseInt(el.style.gridColumn, 10) || 2) - 2; el.classList.toggle('sel', !!s2 && rr >= s2.r1 && rr <= s2.r2 && cc >= s2.c1 && cc <= s2.c2); }); };
          /* selection: dragging over cells (a rectangle), or over column / row headers (whole columns / rows); Shift extends the existing selection */
          const startSel = (e, kind, i, j) => {
            const full = (k, a0, b0) => k === 'c' ? { r1: 0, r2: A.length - 1, c1: a0, c2: b0 } : { r1: a0, r2: b0, c1: 0, c2: C.length - 1 };
            let anchor;
            if (kind === 'cell') { if (e.shiftKey && S.sel) { S.sel.r2 = i; S.sel.c2 = j; anchor = [S.sel.r1, S.sel.c1]; } else { S.sel = { r1: i, c1: j, r2: i, c2: j }; anchor = [i, j]; } }
            else { const ex = S.sel; if (e.shiftKey && ex && (kind === 'c' ? ex.r1 === 0 && ex.r2 === A.length - 1 : ex.c1 === 0 && ex.c2 === C.length - 1)) { anchor = [kind === 'c' ? ex.c1 : ex.r1]; S.sel = full(kind, anchor[0], i); } else { anchor = [i]; S.sel = full(kind, i, i); } }
            S.drag = true; mark();
            const root2 = root.getRootNode();
            const mv = (ev) => {
              const el = root2.elementFromPoint ? root2.elementFromPoint(ev.clientX, ev.clientY) : null; if (!el || !el.closest) return;
              if (kind === 'cell') { const cl = el.closest('.gdc'); if (cl) { S.sel.r1 = anchor[0]; S.sel.c1 = anchor[1]; S.sel.r2 = +cl.dataset.r; S.sel.c2 = +cl.dataset.c; mark(); } }
              else { const hd = el.closest('.gdn'); if (hd && hd.dataset.k === kind) { S.sel = full(kind, anchor[0], +hd.dataset.i); mark(); } }
            };
            const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); S.drag = false; render(); };
            window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
          };
          grid.querySelectorAll('.gdn').forEach((el) => el.addEventListener('pointerdown', (e) => { if (e.button) return; e.preventDefault(); startSel(e, el.dataset.k, +el.dataset.i); }));
          /* dividers in the gaps: dragging across the boundary changes the column / row size */
          C.forEach((t, i) => { const sp = h('div', { class: 'gdsp gdspc', style: `grid-column:${i + 2};grid-row:1 / ${R.length + 2}`, title: 'Drag to change the column width' }); sp.addEventListener('pointerdown', (e) => resizeTrk(e, 'x', i, chs)); grid.append(sp); });
          R.forEach((t, i) => { const sp = h('div', { class: 'gdsp gdspr', style: `grid-row:${i + 2};grid-column:1 / ${C.length + 2}`, title: 'Drag to change the row height' }); sp.addEventListener('pointerdown', (e) => resizeTrk(e, 'y', i, rhs)); grid.append(sp); });
          if (opts.fill) {
            const zb = h('button', { type: 'button', style: 'cursor:pointer;font:inherit;font-size:12px;padding:3px 10px;border:1px solid var(--divider-color,#bbb);border-radius:8px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121)', title: realSize() ? 'Fit the grid to the window (a small grid is enlarged)' : 'Show the grid at real size (1 px = 1 px)', onclick: () => { try { localStorage.setItem('mcd-gd-real', realSize() ? '0' : '1'); } catch (e) { /* ignore */ } render(); } }, realSize() ? 'Real size 1:1 – click to fit' : 'Fit to window ×' + (Math.round(sc * 10) / 10) + ' – click for real size');
            const sb = 'cursor:pointer;font:inherit;font-size:14px;line-height:1;padding:3px 10px;border:1px solid var(--divider-color,#bbb);border-radius:8px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121)';
            const zset = zset0;
            M.append(h('div', { style: 'margin:0 0 6px;font-size:12px;display:flex;gap:6px;align-items:center;flex-wrap:wrap' }, zb,
              h('button', { type: 'button', style: sb, title: 'Zoom out', onclick: () => zset(zoomK / 1.35) }, '−'),
              h('button', { type: 'button', style: sb, title: 'Zoom in (the window scrolls)', onclick: () => zset(zoomK * 1.35) }, '+'),
              zoomK !== 1 ? h('button', { type: 'button', style: sb.replace('font-size:14px', 'font-size:12px'), title: 'Back to the fit of the window', onclick: () => zset(1) }, 'Fit') : null,
              h('span', { style: 'color:var(--secondary-text-color,#727272)' }, Math.round(sc * 100) + ' %')));
          }
          M.append(h('div', { style: opts.fill ? 'overflow:visible' : 'overflow:auto;max-width:100%' }, grid)); lastGrid = grid;
          if (opts.fill) M.addEventListener('wheel', (e) => { if (!e.ctrlKey) return; e.preventDefault(); zset0(e.deltaY < 0 ? zoomK * 1.15 : zoomK / 1.15); }, { passive: false });
          /* alignment and padding: the whole grid + the selected area (set on its object) */
          const ALNO = [['', 'default (stretch)'], ['start', 'start'], ['center', 'center'], ['end', 'end'], ['stretch', 'stretch']];
          const sl = (val, fn) => { const x = h('select', {}, ALNO.map(([v, l]) => h('option', { value: v, selected: (val || '') === v }, l))); x.addEventListener('change', () => { fn(x.value); changed(); }); return x; };
          const fld = (label, el) => h('label', { class: 'gdl' }, label, el);
          const tx = (val, fn, ph, neg) => { const i = h('input', { type: 'text', value: val || '', placeholder: ph || '', class: 'gdi gdw' }); i.addEventListener('change', () => { let v = i.value.trim(); if (/^-?\d+(\.\d+)?$/.test(v) && parseFloat(v) !== 0) v += 'px'; i.value = v; fn(v); changed(); sync(); }); return spin(i, { min: neg ? null : 0 }); };
          const settings = () => {
            const gp = String(g.gap || '').trim().split(/\s+/).filter(Boolean); const gr = gp[0] || '', gc = gp[1] || gp[0] || '';
            const setGap = (idx, v) => { const q = String(g.gap || '').trim().split(/\s+/).filter(Boolean); const cr = q[0] || '', cc = q[1] || q[0] || ''; const rv = idx === 0 ? v : cr, cv = idx === 1 ? v : cc; if (!rv && !cv) delete g.gap; else g.gap = (rv || '0') === (cv || '0') ? (rv || '0') : (rv || '0') + ' ' + (cv || '0'); };
            const kids = [h('summary', {}, 'Alignment and offsets'),
              h('div', { class: 'hint', style: 'margin:4px 0' }, 'Whole grid'),
              h('div', { class: 'gdbar' }, fld('Horizontal (justify-items)', sl(g.justifyItems, (v) => { if (v) g.justifyItems = v; else delete g.justifyItems; })), fld('Vertical (align-items)', sl(g.alignItems, (v) => { if (v) g.alignItems = v; else delete g.alignItems; })),
                fld('Gap between rows', tx(gr, (v) => setGap(0, v), '0')), fld('Gap between columns', tx(gc, (v) => setGap(1, v), '0')))];
            const names = sel ? [...new Set(A.slice(sel.r1, sel.r2 + 1).flatMap((r) => r.slice(sel.c1, sel.c2 + 1)))].filter((x) => x !== '.') : [];
            if (names.length === 1) {
              const o = c.objects.find((x) => x.id === names[0]);
              kids.push(h('div', { class: 'hint', style: 'margin:8px 0 4px' }, 'Area “' + names[0] + '“' + (o ? '' : ' – no object yet, the alignment is set on its object')));
              if (o) {
                o.css = o.css || {};
                const setC = (k, v) => { if (v) o.css[k] = v; else delete o.css[k]; };
                const mg = String(o.css.margin || '').trim().split(/\s+/).filter(Boolean); const m4 = mg.length === 1 ? [mg[0], mg[0], mg[0], mg[0]] : mg.length === 2 ? [mg[0], mg[1], mg[0], mg[1]] : mg.length === 3 ? [mg[0], mg[1], mg[2], mg[1]] : mg.length === 4 ? mg : ['', '', '', ''];
                const setM = (i, v) => { m4[i] = v || '0'; if (m4.every((x) => !x || parseFloat(x) === 0)) delete o.css.margin; else o.css.margin = m4.map((x) => x || '0').join(' '); };
                kids.push(h('div', { class: 'gdbar' }, fld('Horizontal (justify-self)', sl(o.css['justify-self'], (v) => setC('justify-self', v))), fld('Vertical (align-self)', sl(o.css['align-self'] === 'stretch' ? '' : o.css['align-self'], (v) => setC('align-self', v)))),
                  h('div', { class: 'hint', style: 'margin:4px 0' }, 'Offset of the object from the area edges (margin)'),
                  h('div', { class: 'gdbar' }, fld('Top', tx(m4[0], (v) => setM(0, v), '0', true)), fld('Right', tx(m4[1], (v) => setM(1, v), '0', true)), fld('Bottom', tx(m4[2], (v) => setM(2, v), '0', true)), fld('Left', tx(m4[3], (v) => setM(3, v), '0', true))));
              }
            } else kids.push(h('div', { class: 'hint', style: 'margin:8px 0 4px' }, 'Select one area with an object and set its alignment and padding.'));
            const d = h('details', { class: 'gdset', open: S.dOpen !== false }, ...kids);
            d.addEventListener('toggle', () => { S.dOpen = d.open; });
            return d;
          };
          /* controls */
          const b = (icon, txt, fn, dis, title) => { const x = h('button', { class: 'tb', title: title || txt, disabled: !!dis, onclick: fn }, h('ha-icon', { icon }), txt); return x; };
          const hasSel = !!sel;
          const wide = (x) => { x.style.cssText += ';width:100%;justify-content:flex-start;box-sizing:border-box'; return x; };
          const bar1 = h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0' },
            h('div', { style: 'display:flex;flex-direction:column;gap:6px' }, wide(b('mdi:table-row-plus-after', 'Add row', () => insRows(A.length))), wide(b('mdi:table-row-plus-before', 'Row above', () => insRows(sel.r1), !hasSel)), wide(b('mdi:table-row-plus-after', 'Row below', () => insRows(sel.r2 + 1), !hasSel))),
            h('div', { style: 'display:flex;flex-direction:column;gap:6px' }, wide(b('mdi:table-column-plus-after', 'Add column', () => insCols(C.length))), wide(b('mdi:table-column-plus-before', 'Column on the left', () => insCols(sel.c1), !hasSel)), wide(b('mdi:table-column-plus-after', 'Column on the right', () => insCols(sel.c2 + 1), !hasSel))));
          P.append(bar1);
          if (!hasSel) { P.append(settings(), h('div', { class: 'hint' }, 'Click a cell or drag to select multiple cells. Change the column / row size by dragging the edge of its header or by typing (1fr, 120px, auto).')); return; }
          const cur = [...new Set(A.slice(sel.r1, sel.r2 + 1).flatMap((r) => r.slice(sel.c1, sel.c2 + 1)))].filter((x) => x !== '.');
          const many = (sel.r2 - sel.r1 + 1) * (sel.c2 - sel.c1 + 1) > 1;
          const nm = h('input', { type: 'text', list: 'gd-ids', value: cur.length === 1 ? cur[0] : '', placeholder: cur.length > 1 ? 'multiple areas – enter a new name' : 'area name = object ID' });
          const dl = h('datalist', { id: 'gd-ids' }, ids().map((i) => h('option', { value: i })), free().map((i) => h('option', { value: i, label: i + ' – free above the grid (it will be placed into the grid)' })));
          const apply = (name) => { name = String(name).trim().replace(/\s+/g, '_').replace(/["'.]/g, ''); if (!name) return; forSel((r, cc) => { A[r][cc] = name; }); const fo = c.objects.find((x) => x.id === name && x.abs); if (fo) { delete fo.abs; if (fo.css) ['left', 'top', 'right', 'bottom'].forEach((k) => { delete fo.css[k]; }); } fixOrphans(); save(); render(); };
          nm.addEventListener('change', () => apply(nm.value));
          /* the list of objects filters by the typed text – so on focus the field is emptied (the current name stays as a hint) and all objects are offered; leaving it empty restores the name */
          let prevNm = nm.value; const ph0 = nm.placeholder;
          nm.addEventListener('focus', () => { prevNm = nm.value; if (prevNm) { nm.placeholder = prevNm; nm.value = ''; } });
          nm.addEventListener('blur', () => { if (nm.value === '' && prevNm) nm.value = prevNm; nm.placeholder = ph0; });
          const nxt = () => { let k = 1; const u = new Set(A.flat()); while (u.has('area_' + k)) k++; return 'area_' + k; };
          P.append(h('div', { class: 'gdbar' }, h('label', { class: 'gdl', style: 'flex:1 1 100%' }, 'Area name', nm, dl)), h('div', { class: 'gdbar' },
            b('mdi:table-merge-cells', 'Merge', () => apply(cur[0] || (nm.value.trim() || nxt())), !many, 'Merges the selected cells into one area'),
            b('mdi:table-split-cell', 'Split', () => { const names = new Set(cur); forSel2(names); save(); render(); }, !cur.length, 'The area returns to a single cell, the other cells become empty'),
            b('mdi:eraser', 'Clear', () => { forSel((r, cc) => { A[r][cc] = '.'; }); save(); render(); }, !cur.length)));
          P.append(h('div', { class: 'hint' }, 'The area name must match the ID of the object placed in it. Select cells and type a name (or pick from the menu) – the selected cells are merged as well.'));
          P.append(settings());
          function forSel(fn) { for (let r = sel.r1; r <= sel.r2; r++) for (let cc = sel.c1; cc <= sel.c2; cc++) fn(r, cc); }
          function forSel2(names) { /* in each area of the selection only the top-left cell stays */
            names.forEach((n) => { let done = false; A.forEach((row, r) => row.forEach((x, cc) => { if (x === n) { if (!done) done = true; else A[r][cc] = '.'; } })); });
          }
        };
        /* an area must be a rectangle – after the edit only the cells in the original rectangle (bounding box) stay and the rest is emptied */
        const fixOrphans = () => {
          const names = [...new Set(A.flat())].filter((x) => x !== '.');
          names.forEach((n) => {
            let r1 = 1e9, r2 = -1, c1 = 1e9, c2 = -1; A.forEach((row, r) => row.forEach((x, cc) => { if (x === n) { r1 = Math.min(r1, r); r2 = Math.max(r2, r); c1 = Math.min(c1, cc); c2 = Math.max(c2, cc); } }));
            const holes = []; for (let r = r1; r <= r2; r++) for (let cc = c1; cc <= c2; cc++) if (A[r][cc] !== n) holes.push([r, cc]);
            if (!holes.length) return;
            /* non-rectangle: keep the largest contiguous rectangle from the top-left corner – the other cells of this area are emptied */
            let w = 0; for (let cc = c1; cc <= c2 && A[r1][cc] === n; cc++) w++;
            let hgt = 0; for (let r = r1; r <= r2; r++) { let ok = true; for (let cc = c1; cc < c1 + w; cc++) if (A[r][cc] !== n) ok = false; if (!ok) break; hgt++; }
            A.forEach((row, r) => row.forEach((x, cc) => { if (x === n && !(r >= r1 && r < r1 + hgt && cc >= c1 && cc < c1 + w)) A[r][cc] = '.'; }));
          });
        };
        const insRows = (k) => {
          const row = Array.from({ length: C.length }, (_, cc) => (k > 0 && k < A.length && A[k - 1][cc] !== '.' && A[k - 1][cc] === A[k][cc]) ? A[k][cc] : '.');
          A.splice(k, 0, row); R.splice(k, 0, '50px'); S.sel = { r1: k, c1: 0, r2: k, c2: C.length - 1 }; save(); render();
        };
        const insCols = (k) => {
          A.forEach((row, r) => row.splice(k, 0, (k > 0 && k < C.length && row[k - 1] !== '.' && row[k - 1] === row[k]) ? row[k] : '.')); C.splice(k, 0, '1fr');
          S.sel = { r1: 0, c1: k, r2: A.length - 1, c2: k }; save(); render();
        };
        const delRows = (a, b2) => { if (A.length <= 1) return; A.splice(a, b2 - a + 1); R.splice(a, b2 - a + 1); S.sel = null; fixOrphans(); save(); render(); };
        const delCols = (a, b2) => { if (C.length <= 1) return; A.forEach((row) => row.splice(a, b2 - a + 1)); C.splice(a, b2 - a + 1); S.sel = null; fixOrphans(); save(); render(); };
        /* resizing by dragging: a pair of neighboring tracks shares their common size, the last track changes the total size */
        const resizeTrk = (e, axis, i, hdrs) => {
          e.preventDefault(); e.stopPropagation();
          const getT = () => (axis === 'x' ? C : R), key = axis === 'x' ? 'clientX' : 'clientY', p0 = e[key]; /* C and R are reloaded on every redraw */
          const sz = hdrs.map((el) => el.getBoundingClientRect()[axis === 'x' ? 'width' : 'height']);
          const t0 = getT().slice();
          const unit = (t) => /fr$/i.test(t) ? 'fr' : 'px';
          const mv = (ev) => {
            const T = getT(), d = ev[key] - p0, j = i + 1 < T.length ? i + 1 : -1;
            const wi = Math.max(14, sz[i] + d), wj = j >= 0 ? Math.max(14, sz[j] - d) : 0;
            const px = (w) => Math.round(w / sc) + 'px';
            if (j >= 0 && unit(t0[i]) === 'fr' && unit(t0[j]) === 'fr') { const f = (parseFloat(t0[i]) || 1) + (parseFloat(t0[j]) || 1), tot = sz[i] + sz[j]; T[i] = fmt(Math.max(0.05, f * wi / tot)) + 'fr'; T[j] = fmt(Math.max(0.05, f * wj / tot)) + 'fr'; }
            else {
              if (j < 0 || unit(t0[i]) !== 'fr') T[i] = px(wi);
              if (j >= 0 && unit(t0[j]) !== 'fr' && unit(t0[i]) !== 'fr') T[j] = px(wj);
              else if (j >= 0 && unit(t0[j]) !== 'fr') T[j] = px(wj);
            }
            save(); render();
          };
          const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); };
          window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
        };
        root._render = render;
        render();
        return root;
      }
  /* Generates a grid (columns, rows, areas) from the places of objects laid out by X / Y.
   * items = [{ id, x, y, w, h }] (px, relative to the parent), opts = { tol, unit: 'px'|'fr', W, H } (the parent size).
   * The edges closer than `tol` are merged (the edges of the parent too), the space between two edges is a column / row, an object
   * covers the cells between its edges. Objects that overlap another one (or are too thin for the tolerance) are not placed (`failed`);
   * the smaller object wins, so a background that holds other objects stays outside the grid. */
  function generate(items, opts) {
    const tol = Math.max(0, opts && opts.tol != null ? +opts.tol : 4), unit = opts && opts.unit === 'fr' ? 'fr' : 'px';
    const W = Math.round((opts && opts.W) || 0), H = Math.round((opts && opts.H) || 0), r1 = (v) => Math.round(v * 10) / 10;
    const failed = [];
    let list = (items || []).filter((it) => { if (it.w > 0.5 && it.h > 0.5) return true; failed.push({ id: it.id, why: 'it has no size' }); return false; });
    const snapper = (vals, lo, hi) => {
      const sv = [...new Set(vals.concat(lo != null ? [lo] : [], hi != null ? [hi] : []).map(r1))].sort((a, b) => a - b), cl = [];
      sv.forEach((v) => { const l = cl[cl.length - 1]; if (l && v - l.max <= tol) { l.max = v; l.vs.push(v); } else cl.push({ max: v, vs: [v] }); });
      const map = new Map(), B = [];
      cl.forEach((c) => { let val = Math.round(c.vs.reduce((a, b) => a + b, 0) / c.vs.length); if (lo != null && c.vs.includes(r1(lo))) val = Math.round(lo); else if (hi != null && c.vs.includes(r1(hi))) val = Math.round(hi); c.vs.forEach((v) => map.set(v, val)); B.push(val); });
      return { map, B: [...new Set(B)].sort((a, b) => a - b) };
    };
    const build = () => {
      const X = snapper(list.flatMap((it) => [it.x, it.x + it.w]), 0, W || null), Y = snapper(list.flatMap((it) => [it.y, it.y + it.h]), 0, H || null);
      const nc = X.B.length - 1, nr = Y.B.length - 1, M = Array.from({ length: Math.max(0, nr) }, () => Array(Math.max(0, nc)).fill(''));
      const cells = list.map((it) => { const l = X.map.get(r1(it.x)), r = X.map.get(r1(it.x + it.w)), t = Y.map.get(r1(it.y)), b = Y.map.get(r1(it.y + it.h)); return { it, c1: X.B.indexOf(l), c2: X.B.indexOf(r), r1: Y.B.indexOf(t), r2: Y.B.indexOf(b), l, r, t, b }; });
      const bad = [], ok = [];
      cells.slice().sort((a, b) => a.it.w * a.it.h - b.it.w * b.it.h).forEach((c) => {
        if (c.c2 <= c.c1 || c.r2 <= c.r1) { bad.push({ id: c.it.id, why: 'too thin for the tolerance' }); return; }
        let hit = ''; for (let y = c.r1; y < c.r2 && !hit; y++) for (let x = c.c1; x < c.c2; x++) if (M[y][x]) { hit = M[y][x]; break; }
        if (hit) { bad.push({ id: c.it.id, why: 'overlaps ' + hit }); return; }
        for (let y = c.r1; y < c.r2; y++) for (let x = c.c1; x < c.c2; x++) M[y][x] = c.it.id; ok.push(c);
      });
      return { X, Y, M, ok, bad, nc, nr };
    };
    let res = build(), n = 0;
    while (res.bad.length && n++ < 4) { const ids = new Set(res.bad.map((x) => x.id)); res.bad.forEach((x) => failed.push(x)); list = list.filter((it) => !ids.has(it.id)); res = build(); }
    const trk = (B) => B.slice(1).map((v, i) => Math.max(1, v - B[i])).map((d) => (unit === 'fr' ? d + 'fr' : d + 'px')).join(' ');
    const placed = res.ok.map((c) => ({ id: c.it.id, x: c.l, y: c.t, w: c.r - c.l, h: c.b - c.t, dx: Math.round(c.l - c.it.x), dy: Math.round(c.t - c.it.y), dw: Math.round((c.r - c.l) - c.it.w), dh: Math.round((c.b - c.t) - c.it.h) }));
    return { columns: trk(res.X.B), rows: trk(res.Y.B), areas: res.M.map((r) => r.map((x) => x || '.').join(' ')), placed, failed, cols: res.nc, rowsN: res.nr, bx: res.X.B, by: res.Y.B };
  }
  window.McdGridDesigner = { version: VERSION, create, generate };
  console.info('%c MAGIC-CARDS-GRID %c ' + VERSION + ' ', 'color:#000;background:#66bb6a;font-weight:700', 'color:#66bb6a;background:#222');
})();
