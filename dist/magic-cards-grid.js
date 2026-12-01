/* magic-cards-grid.js (v1.5.0) – WYSIWYG návrhár gridu pre hlavnú kartu Magic Cards
 * Samostatný súbor v rovnakom priečinku ako magic-cards.js; karta ho načíta až pri otvorení editora.
 * Rozhranie: window.McdGridDesigner.create({ cfg, grid, changed, sync }) → element (DOM), kde
 *   cfg     – konfigurácia karty (zoznam objektov, šírka karty),
 *   grid    – objekt cfg.grid { columns, rows, areas, gap } (upravuje sa priamo),
 *   changed – funkcia, ktorú návrhár zavolá po každej zmene (uloženie + prekreslenie náhľadu),
 *   sync    – funkcia, ktorú zavolá po zmene, aby sa prepísali textové polia (stĺpce / riadky / oblasti). */
(() => {
  'use strict';
  const VERSION = '1.5.0';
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
      .gdx{border:0;background:none;color:var(--error-color,#db4437);cursor:pointer;font-size:11px;padding:0 2px;opacity:.6;flex:none}.gdx:hover{opacity:1}
      .gdrs{position:absolute;background:transparent;z-index:2}.gdrc{right:-3px;top:0;bottom:0;width:6px;cursor:col-resize}.gdrr{left:0;right:0;bottom:-3px;height:6px;cursor:row-resize}.gdrs:hover{background:#42a5f5}
      .gdc{min-height:20px;box-sizing:border-box;display:flex;align-items:flex-start;padding:2px 4px;font-size:12px;overflow:hidden;cursor:cell;background:rgba(127,127,127,.08)}
      .gdc.sel{outline:2px solid #42a5f5;outline-offset:-2px}.gdc.noobj{font-style:italic;opacity:.85}
      .gdbar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}.gdl{display:flex;flex-direction:column;font-size:12px}
`;
      /* WYSIWYG návrhár gridu hlavnej karty: stĺpce / riadky sa pridávajú tlačidlami, veľkosť sa mení ťahaním hlavičiek,
       * bunky sa vyberú ťahaním myši a dajú sa zlúčiť / rozdeliť / pomenovať (názov oblasti = ID objektu) */
      function create(opts) {
        const c = opts.cfg, g = opts.grid, sync = opts.sync || (() => {}), changed = opts.changed || (() => {});
        const root = h('div', { class: 'gd' });
        const tok = (str) => { const out = []; let d = 0, cur = ''; String(str || '').trim().split('').forEach((ch) => { if (ch === '(') d++; if (ch === ')') d--; if (/\s/.test(ch) && d === 0) { if (cur) out.push(cur); cur = ''; } else cur += ch; }); if (cur) out.push(cur); return out; };
        const expand = (t) => { const o = []; for (const x of t) { const m = /^repeat\(\s*(\d+)\s*,\s*(.+)\)$/i.exec(x); if (m) { const inner = tok(m[2]); for (let i = 0; i < +m[1]; i++) o.push(...inner); } else o.push(x); } return o; };
        const okTok = (x) => /^(\d+(\.\d+)?(px|fr|%)?|auto|min-content|max-content)$/i.test(x);
        const relW = (v) => /%|vw|auto/i.test(String(v == null ? '' : v)), cw0 = Math.max(60, (c.width && !relW(c.width)) ? num(c.width, 360) : (!relW(c.preview_width) ? num(c.preview_width, 360) : 360)),
          PW = Math.min(cw0, 900), sc = PW / cw0; /* skutočné pixely: 88px = 88px (zmenšuje sa len pri šírke nad 900 px); relatívna šírka (100 %) sa zobrazí v 360 px */
        const S = STATE;
        const fmt = (n) => String(Math.round(n * 100) / 100);
        let A, C, R;
        const load = () => {
          A = (g.areas || []).map((r) => String(r).trim()).filter(Boolean).map((r) => r.split(/\s+/));
          const nc = Math.max(1, ...A.map((r) => r.length));
          A = A.map((r) => r.concat(Array(nc - r.length).fill('.')));
          C = expand(tok(g.columns)); R = expand(tok(g.rows));
          if (!A.length) A = [Array(nc).fill('.')];
          while (C.length < nc) C.push('1fr'); C.length = nc;
          while (R.length < A.length) R.push('50px'); R.length = A.length;
        };
        const save = () => {
          g.areas = A.map((r) => r.join(' ')); g.columns = C.join(' '); g.rows = R.join(' ');
          sync(); changed();
        };
        const hue = (n) => { let x = 0; for (const ch of n) x = (x * 31 + ch.charCodeAt(0)) % 360; return x; };
        const ids = () => c.objects.filter((o) => !o.abs).map((o) => o.id);
        const free = () => c.objects.filter((o) => o.abs).map((o) => o.id); /* objekty voľne nad gridom – po zaradení do bunky sa prepnú do gridu */
        const trk = (t, rows) => { const m = /^(\d+(?:\.\d+)?)(px|fr|%)?$/i.exec(t); if (!m) return rows ? 'minmax(34px,auto)' : 'minmax(0,1fr)'; const n = parseFloat(m[1]), u = (m[2] || 'px').toLowerCase();
          if (u === 'fr') return rows ? `minmax(34px,${n}fr)` : `minmax(0,${n}fr)`; if (u === '%') return rows ? 'minmax(34px,1fr)' : `${n}%`; return `${Math.max(rows ? 12 : 18, n * sc)}px`; };
        const norm = (s) => s ? { r1: Math.min(s.r1, s.r2), r2: Math.max(s.r1, s.r2), c1: Math.min(s.c1, s.c2), c2: Math.max(s.c1, s.c2) } : null;
        const render = () => {
          load();
          const bad = [...C, ...R].some((x) => !okTok(x));
          root.replaceChildren(h('style', {}, CSS));
          if (bad) { root.append(h('div', { class: 'hint' }, 'The columns or rows have a more complex notation (e.g. minmax, calc) – the designer cannot display them. Edit them with the text below.')); return; }
          const sel = norm(S.sel);
          if (sel && (sel.r2 >= A.length || sel.c2 >= C.length)) S.sel = null;
          const grid = h('div', { class: 'gdg', style: `grid-template-columns:70px ${C.map((x) => trk(x, false)).join(' ')};grid-template-rows:48px ${R.map((x) => trk(x, true)).join(' ')};width:${PW + 72}px` });
          /* číselné pole so šípkami (▲▼ aj klávesy ↑ ↓; Shift = ×10, Alt = ×0,1) – drží jednotku px / fr / % */
          const spin = (i, o = {}) => {
            const go = (dir, ev) => {
              const raw = i.value.trim(), m = /^(-?\d+(?:\.\d+)?)(px|fr|%)?$/i.exec(raw);
              if (raw && !m && !o.track) return;
              let n = 0, u = 'px';
              if (m) { n = parseFloat(m[1]); u = (m[2] || 'px').toLowerCase(); } else if (raw) { n = 50; dir = 0; } /* auto, min-content … → začne od 50px */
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
              h('div', { class: 'gdhi' }, inp(t, (v) => { C[i] = v; save(); }), h('button', { class: 'gdx', title: 'Delete column', onclick: () => { delCols(i, i); } }, '✕')));
            chs.push(hd); grid.append(hd);
          });
          R.forEach((t, i) => {
            const hd = h('div', { class: 'gdh gdhr', style: `grid-column:1;grid-row:${i + 2}` },
              h('div', { class: 'gdn gdnr', 'data-k': 'r', 'data-i': i, title: 'Click / drag over the headers = selects whole rows (Shift = extends the selection)' }, i + 1),
              h('div', { class: 'gdhi gdhir' }, inp(t, (v) => { R[i] = v; save(); }), h('button', { class: 'gdx', title: 'Delete row', onclick: () => { delRows(i, i); } }, '✕')));
            rhs.push(hd); grid.append(hd);
          });
          const first = {}; /* ľavý horný roh každej oblasti = tu sa píše názov */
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
          /* výber: ťahanie cez bunky (obdĺžnik), alebo cez hlavičky stĺpcov / riadkov (celé stĺpce / riadky); Shift rozšíri existujúci výber */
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
          /* rozdeľovače v medzerách: ťahaním za hranicu sa mení veľkosť stĺpca / riadka */
          C.forEach((t, i) => { const sp = h('div', { class: 'gdsp gdspc', style: `grid-column:${i + 2};grid-row:1 / ${R.length + 2}`, title: 'Drag to change the column width' }); sp.addEventListener('pointerdown', (e) => resizeTrk(e, 'x', i, chs)); grid.append(sp); });
          R.forEach((t, i) => { const sp = h('div', { class: 'gdsp gdspr', style: `grid-row:${i + 2};grid-column:1 / ${C.length + 2}`, title: 'Drag to change the row height' }); sp.addEventListener('pointerdown', (e) => resizeTrk(e, 'y', i, rhs)); grid.append(sp); });
          root.append(h('div', { style: 'overflow:auto;max-width:100%' }, grid));
          /* zarovnanie a odsadenia: celý grid + vybraná oblasť (nastavuje sa jej objektu) */
          const ALNO = [['', 'default (stretch)'], ['start', 'start'], ['center', 'stred'], ['end', 'koniec'], ['stretch', 'stretch']];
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
                  h('div', { class: 'gdbar' }, fld('Hore', tx(m4[0], (v) => setM(0, v), '0', true)), fld('Vpravo', tx(m4[1], (v) => setM(1, v), '0', true)), fld('Dole', tx(m4[2], (v) => setM(2, v), '0', true)), fld('Left', tx(m4[3], (v) => setM(3, v), '0', true))));
              }
            } else kids.push(h('div', { class: 'hint', style: 'margin:8px 0 4px' }, 'Select one area with an object and set its alignment and padding.'));
            const d = h('details', { class: 'gdset', open: S.dOpen !== false }, ...kids);
            d.addEventListener('toggle', () => { S.dOpen = d.open; });
            return d;
          };
          /* ovládanie */
          const b = (icon, txt, fn, dis, title) => { const x = h('button', { class: 'tb', title: title || txt, disabled: !!dis, onclick: fn }, h('ha-icon', { icon }), txt); return x; };
          const hasSel = !!sel;
          const bar1 = h('div', { class: 'gdbar' },
            b('mdi:table-row-plus-after', 'Add row', () => insRows(A.length)), b('mdi:table-column-plus-after', 'Add column', () => insCols(C.length)),
            b('mdi:table-row-plus-before', 'Row above', () => insRows(sel.r1), !hasSel), b('mdi:table-row-plus-after', 'Row below', () => insRows(sel.r2 + 1), !hasSel),
            b('mdi:table-column-plus-before', 'Column on the left', () => insCols(sel.c1), !hasSel), b('mdi:table-column-plus-after', 'Column on the right', () => insCols(sel.c2 + 1), !hasSel));
          root.append(bar1);
          if (!hasSel) { root.append(settings(), h('div', { class: 'hint' }, 'Click a cell or drag to select multiple cells. Change the column / row size by dragging the edge of its header or by typing (1fr, 120px, auto).')); return; }
          const cur = [...new Set(A.slice(sel.r1, sel.r2 + 1).flatMap((r) => r.slice(sel.c1, sel.c2 + 1)))].filter((x) => x !== '.');
          const many = (sel.r2 - sel.r1 + 1) * (sel.c2 - sel.c1 + 1) > 1;
          const nm = h('input', { type: 'text', list: 'gd-ids', value: cur.length === 1 ? cur[0] : '', placeholder: cur.length > 1 ? 'multiple areas – enter a new name' : 'area name = object ID' });
          const dl = h('datalist', { id: 'gd-ids' }, ids().map((i) => h('option', { value: i })), free().map((i) => h('option', { value: i, label: i + ' – free above the grid (it will be placed into the grid)' })));
          const apply = (name) => { name = String(name).trim().replace(/\s+/g, '_').replace(/["'.]/g, ''); if (!name) return; forSel((r, cc) => { A[r][cc] = name; }); const fo = c.objects.find((x) => x.id === name && x.abs); if (fo) { delete fo.abs; if (fo.css) ['left', 'top', 'right', 'bottom'].forEach((k) => { delete fo.css[k]; }); } fixOrphans(); save(); render(); };
          nm.addEventListener('change', () => apply(nm.value));
          const nxt = () => { let k = 1; const u = new Set(A.flat()); while (u.has('oblast_' + k)) k++; return 'oblast_' + k; };
          root.append(h('div', { class: 'gdbar' }, h('label', { class: 'gdl' }, 'Area name', nm, dl),
            b('mdi:table-merge-cells', 'Merge', () => apply(cur[0] || (nm.value.trim() || nxt())), !many, 'Merges the selected cells into one area'),
            b('mdi:table-split-cell', 'Split', () => { const names = new Set(cur); forSel2(names); save(); render(); }, !cur.length, 'The area returns to a single cell, the other cells become empty'),
            b('mdi:eraser', 'Clear', () => { forSel((r, cc) => { A[r][cc] = '.'; }); save(); render(); }, !cur.length)));
          root.append(h('div', { class: 'hint' }, 'The area name must match the ID of the object placed in it. Select cells and type a name (or pick from the menu) – the selected cells are merged as well.'));
          root.append(settings());
          function forSel(fn) { for (let r = sel.r1; r <= sel.r2; r++) for (let cc = sel.c1; cc <= sel.c2; cc++) fn(r, cc); }
          function forSel2(names) { /* v každej oblasti z výberu ostane len ľavá horná bunka */
            names.forEach((n) => { let done = false; A.forEach((row, r) => row.forEach((x, cc) => { if (x === n) { if (!done) done = true; else A[r][cc] = '.'; } })); });
          }
        };
        /* oblasť musí byť obdĺžnik – po úprave zostanú len bunky v pôvodnom obdĺžniku (bounding box) a zvyšok sa vyprázdni */
        const fixOrphans = () => {
          const names = [...new Set(A.flat())].filter((x) => x !== '.');
          names.forEach((n) => {
            let r1 = 1e9, r2 = -1, c1 = 1e9, c2 = -1; A.forEach((row, r) => row.forEach((x, cc) => { if (x === n) { r1 = Math.min(r1, r); r2 = Math.max(r2, r); c1 = Math.min(c1, cc); c2 = Math.max(c2, cc); } }));
            const holes = []; for (let r = r1; r <= r2; r++) for (let cc = c1; cc <= c2; cc++) if (A[r][cc] !== n) holes.push([r, cc]);
            if (!holes.length) return;
            /* neobdĺžnik: nechaj najväčší súvislý obdĺžnik z ľavého horného rohu – ostatné bunky tejto oblasti vyprázdni */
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
        /* zmena veľkosti ťahaním: dvojica susedných stôp si rozdelí spoločnú veľkosť, posledná stopa mení celkovú veľkosť */
        const resizeTrk = (e, axis, i, hdrs) => {
          e.preventDefault(); e.stopPropagation();
          const getT = () => (axis === 'x' ? C : R), key = axis === 'x' ? 'clientX' : 'clientY', p0 = e[key]; /* C a R sa pri každom prekreslení načítajú nanovo */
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
  window.McdGridDesigner = { version: VERSION, create };
  console.info('%c MAGIC-CARDS-GRID %c ' + VERSION + ' ', 'color:#000;background:#66bb6a;font-weight:700', 'color:#66bb6a;background:#222');
})();
