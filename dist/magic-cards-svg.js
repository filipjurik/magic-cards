/* magic-cards-svg (v2026.12.193) – a small vector editor for SVG icons and pictures
 * Draw shapes and curves, give them colors and animations, import an SVG from the Assets Library (or a file / pasted code)
 * and save the result back to the library (or download it). The result is a plain SVG without scripts – animations are CSS keyframes in a <style>.
 * Loaded by the card editor only when it is opened.
 *
 * window.MagicCardsSvg = { version, open(ed, { h }, opts), toSvg, parseSvg }
 *   opts = { src: url of an SVG to edit, name: file name, onSaved(url, item) }
 */
(() => {
  if (window.MagicCardsSvg) return;
  const VERSION = '2026.12.193';
  const NS = 'http://www.w3.org/2000/svg';
  const R2 = (n) => Math.round(n * 100) / 100;
  const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const clone = (o) => JSON.parse(JSON.stringify(o));
  let UID = 0; const uid = () => 's' + (++UID) + Math.random().toString(36).slice(2, 5);
  const DRAFT = 'mcd-svg-draft';

  /* ───── path data ⇄ sub-paths of nodes ───── */
  /* node = { x, y, i: [x,y]|null (handle before), o: [x,y]|null (handle after), a: {rx,ry,rot,la,sw}|null (the segment INTO this node is an arc), sm: smooth } */
  const parsePath = (d) => {
    d = String(d || ''); const n = d.length; let i = 0; const subs = []; let cur = null, cx = 0, cy = 0, sx = 0, sy = 0, lc = null, lq = null, cmd = '';
    const skip = () => { while (i < n && /[\s,]/.test(d[i])) i++; };
    const num = () => { skip(); const m = /^[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/.exec(d.slice(i, i + 40)); if (!m) return NaN; i += m[0].length; return parseFloat(m[0]); };
    const flag = () => { skip(); const c = d[i]; if (c === '0' || c === '1') { i++; return +c; } return NaN; };
    const ensure = () => { if (!cur) { cur = { closed: false, nodes: [{ x: cx, y: cy, i: null, o: null, a: null }] }; subs.push(cur); } };
    const lastN = () => cur.nodes[cur.nodes.length - 1];
    const close = () => {
      if (!cur) return; cur.closed = true; const f = cur.nodes[0], l = lastN();
      if (cur.nodes.length > 1 && Math.hypot(l.x - f.x, l.y - f.y) < 1e-6) { if (l.i) f.i = l.i; cur.nodes.pop(); }
      cx = sx; cy = sy; cur = null;
    };
    for (let guard = 0; guard < 100000; guard++) {
      skip(); if (i >= n) break;
      if (/[A-Za-z]/.test(d[i])) cmd = d[i++]; else if (!cmd) break;
      const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase();
      if (C === 'Z') { close(); lc = lq = null; cmd = ''; continue; }
      let ok = true;
      const rd = (k) => { const v = []; for (let q = 0; q < k; q++) { const x = num(); if (isNaN(x)) { ok = false; return v; } v.push(x); } return v; };
      if (C === 'M') {
        const [x0, y0] = rd(2); if (!ok) break; const x = rel && cur !== undefined && subs.length ? cx + x0 : x0, y = rel && subs.length ? cy + y0 : y0;
        cur = { closed: false, nodes: [{ x, y, i: null, o: null, a: null }] }; subs.push(cur); cx = sx = x; cy = sy = y; cmd = rel ? 'l' : 'L'; lc = lq = null;
      } else if (C === 'L') { const [x0, y0] = rd(2); if (!ok) break; ensure(); cx = rel ? cx + x0 : x0; cy = rel ? cy + y0 : y0; cur.nodes.push({ x: cx, y: cy, i: null, o: null, a: null }); lc = lq = null; }
      else if (C === 'H') { const [x0] = rd(1); if (!ok) break; ensure(); cx = rel ? cx + x0 : x0; cur.nodes.push({ x: cx, y: cy, i: null, o: null, a: null }); lc = lq = null; }
      else if (C === 'V') { const [y0] = rd(1); if (!ok) break; ensure(); cy = rel ? cy + y0 : y0; cur.nodes.push({ x: cx, y: cy, i: null, o: null, a: null }); lc = lq = null; }
      else if (C === 'C' || C === 'S') {
        let c1, c2, e;
        if (C === 'C') { const v = rd(6); if (!ok) break; const o = rel ? [cx, cy] : [0, 0]; c1 = [v[0] + o[0], v[1] + o[1]]; c2 = [v[2] + o[0], v[3] + o[1]]; e = [v[4] + o[0], v[5] + o[1]]; }
        else { const v = rd(4); if (!ok) break; const o = rel ? [cx, cy] : [0, 0]; c1 = lc ? [2 * cx - lc[0], 2 * cy - lc[1]] : [cx, cy]; c2 = [v[0] + o[0], v[1] + o[1]]; e = [v[2] + o[0], v[3] + o[1]]; }
        ensure(); lastN().o = c1; cur.nodes.push({ x: e[0], y: e[1], i: c2, o: null, a: null }); cx = e[0]; cy = e[1]; lc = c2; lq = null;
      } else if (C === 'Q' || C === 'T') {
        let q, e;
        if (C === 'Q') { const v = rd(4); if (!ok) break; const o = rel ? [cx, cy] : [0, 0]; q = [v[0] + o[0], v[1] + o[1]]; e = [v[2] + o[0], v[3] + o[1]]; }
        else { const v = rd(2); if (!ok) break; const o = rel ? [cx, cy] : [0, 0]; q = lq ? [2 * cx - lq[0], 2 * cy - lq[1]] : [cx, cy]; e = [v[0] + o[0], v[1] + o[1]]; }
        ensure(); lastN().o = [cx + 2 / 3 * (q[0] - cx), cy + 2 / 3 * (q[1] - cy)];
        cur.nodes.push({ x: e[0], y: e[1], i: [e[0] + 2 / 3 * (q[0] - e[0]), e[1] + 2 / 3 * (q[1] - e[1])], o: null, a: null }); cx = e[0]; cy = e[1]; lq = q; lc = null;
      } else if (C === 'A') {
        const a = rd(2); if (!ok) break; const rot = num(); const la = flag(), sw = flag(); const e = rd(2); if (!ok || isNaN(rot) || isNaN(la) || isNaN(sw)) break;
        ensure(); cx = rel ? cx + e[0] : e[0]; cy = rel ? cy + e[1] : e[1]; cur.nodes.push({ x: cx, y: cy, i: null, o: null, a: { rx: a[0], ry: a[1], rot, la, sw } }); lc = lq = null;
      } else break;
    }
    return subs.filter((s) => s.nodes.length);
  };
  const toD = (subs) => {
    const f = R2; let d = '';
    const seg = (a, b) => {
      if (b.a) return `A${f(b.a.rx)} ${f(b.a.ry)} ${f(b.a.rot)} ${b.a.la} ${b.a.sw} ${f(b.x)} ${f(b.y)}`;
      if (a.o || b.i) { const c1 = a.o || [a.x, a.y], c2 = b.i || [b.x, b.y]; return `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(b.x)} ${f(b.y)}`; }
      return `L${f(b.x)} ${f(b.y)}`;
    };
    (subs || []).forEach((s) => {
      const N = s.nodes; if (!N.length) return; d += `M${f(N[0].x)} ${f(N[0].y)}`;
      for (let k = 1; k < N.length; k++) d += seg(N[k - 1], N[k]);
      if (s.closed) { const a = N[N.length - 1], b = N[0]; if (N.length > 1 && (a.o || b.i)) d += seg(a, { x: b.x, y: b.y, i: b.i, a: null }); d += 'Z'; }
    });
    return d;
  };
  /* cubic split (insert a node on a segment) */
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const segPoint = (a, b, t) => { const p0 = [a.x, a.y], p3 = [b.x, b.y], p1 = a.o || p0, p2 = b.i || p3; const q0 = lerp(p0, p1, t), q1 = lerp(p1, p2, t), q2 = lerp(p2, p3, t), r0 = lerp(q0, q1, t), r1 = lerp(q1, q2, t); return { pt: lerp(r0, r1, t), q0, r0, r1, q2 }; };

  /* ───── shapes ───── */
  let SHAPE_MODE = false;
  let DEF_SW = null; /* shape mode: thickness of the outline of new layers (editor preview only; remembered in the browser) */
  try { const v = parseFloat(localStorage.getItem('mcd-shape-sw')); if (v >= 0) DEF_SW = v; } catch (e) { /* */ }
  let CLIP = null, CLIPN = 0; /* copied layers – kept between openings of the editor, so layers can be copied from one drawing / Shape to another */
  const newShape = (t, o) => Object.assign({ id: uid(), t, fill: t === 'line' || t === 'path' ? 'none' : (SHAPE_MODE ? 'rgba(77,163,255,.35)' : '#4da3ff'), stroke: t === 'line' || t === 'path' ? '#1c3d5a' : '#1c3d5a', sw: SHAPE_MODE && DEF_SW != null ? DEF_SW : 2, op: 1, cap: '', join: '', dash: '', tr: '', name: '', hidden: false, anim: null, animRaw: '', x0: {} }, o);
  const typeName = { rect: 'Rectangle', ellipse: 'Ellipse', line: 'Line', path: 'Path', raw: 'Imported' };
  const label = (s) => s.name || typeName[s.t] || s.t;

  const mapShape = (s, fn, sx, sy) => {
    const ax = Math.abs(sx), ay = Math.abs(sy);
    if (s.t === 'rect') { const p = fn(s.x, s.y), q = fn(s.x + s.w, s.y + s.h); s.x = Math.min(p[0], q[0]); s.y = Math.min(p[1], q[1]); s.w = Math.abs(q[0] - p[0]); s.h = Math.abs(q[1] - p[1]); s.rx = (s.rx || 0) * ax; }
    else if (s.t === 'ellipse') { const c = fn(s.cx, s.cy); s.cx = c[0]; s.cy = c[1]; s.rx *= ax; s.ry *= ay; }
    else if (s.t === 'line') { const p = fn(s.x1, s.y1), q = fn(s.x2, s.y2); s.x1 = p[0]; s.y1 = p[1]; s.x2 = q[0]; s.y2 = q[1]; }
    else if (s.t === 'path') {
      s.subs.forEach((sub) => sub.nodes.forEach((n) => {
        const p = fn(n.x, n.y); n.x = p[0]; n.y = p[1];
        if (n.i) n.i = fn(n.i[0], n.i[1]); if (n.o) n.o = fn(n.o[0], n.o[1]);
        if (n.a) { n.a.rx *= ax; n.a.ry *= ay; if (sx * sy < 0) n.a.sw = n.a.sw ? 0 : 1; }
      }));
    }
  };
  const moveShape = (s, dx, dy) => {
    if (s.t === 'raw' || s.tr) s.tr = `translate(${R2(dx)} ${R2(dy)})` + (s.tr ? ' ' + s.tr : '');
    else mapShape(s, (x, y) => [x + dx, y + dy], 1, 1);
  };
  const canScale = (s) => s.t !== 'raw' && !s.tr;

  /* ───── animations (CSS keyframes) ───── */
  const ANIMS = [
    ['', 'None'], ['rotate', 'Rotate'], ['swing', 'Swing'], ['pulse', 'Pulse (grow and shrink)'], ['blink', 'Blink (fade)'], ['float', 'Float (up and down)'], ['slide', 'Slide (left and right)'],
    ['draw', 'Draw the outline'], ['flow', 'Flowing dashes'], ['color', 'Color change']];
  const ANIM_DEF = { rotate: [360, 'Angle (°)'], swing: [15, 'Angle (°)'], pulse: [1.2, 'Scale'], blink: [0.2, 'Lowest opacity'], float: [6, 'Distance (px)'], slide: [6, 'Distance (px)'], draw: [0, ''], flow: ['6 4', 'Dashes'], color: ['#ffffff', 'Second color'] };
  const BOXED = ['rotate', 'swing', 'pulse', 'float', 'slide'];
  const animCss = (s, k) => {
    const a = s.anim; if (!a || !a.k) return '';
    const dur = (+a.dur > 0 ? +a.dur : 2) + 's', dl = (+a.delay || 0) + 's', ease = a.ease || 'linear', dir = a.alt ? 'alternate' : 'normal', rep = a.rep && +a.rep > 0 ? +a.rep : 'infinite';
    const amt = a.amt === undefined || a.amt === '' ? ANIM_DEF[a.k][0] : a.amt, cl = 'mc' + k, kn = 'mck' + k;
    let kf = '', extra = '';
    if (a.k === 'rotate') kf = `0%{transform:rotate(0deg)}100%{transform:rotate(${+amt}deg)}`;
    else if (a.k === 'swing') kf = `0%,100%{transform:rotate(${-amt}deg)}50%{transform:rotate(${+amt}deg)}`;
    else if (a.k === 'pulse') kf = `0%,100%{transform:scale(1)}50%{transform:scale(${+amt})}`;
    else if (a.k === 'blink') kf = `0%,100%{opacity:1}50%{opacity:${+amt}}`;
    else if (a.k === 'float') kf = `0%,100%{transform:translateY(0)}50%{transform:translateY(${-amt}px)}`;
    else if (a.k === 'slide') kf = `0%,100%{transform:translateX(${-amt}px)}50%{transform:translateX(${+amt}px)}`;
    else if (a.k === 'draw') { kf = '0%{stroke-dashoffset:1}100%{stroke-dashoffset:0}'; extra = 'stroke-dasharray:1;'; }
    else if (a.k === 'flow') { const v = String(amt).split(/[\s,]+/).map(Number).filter((x) => x >= 0); const sum = (v.length % 2 ? v.concat(v) : v).reduce((p, c) => p + c, 0) || 10; kf = `to{stroke-dashoffset:${-sum}}`; extra = `stroke-dasharray:${esc(String(amt))};`; }
    else if (a.k === 'color') kf = `0%,100%{fill:${esc(a.c1 || s.fill)}}50%{fill:${esc(amt)}}`;
    const box = BOXED.includes(a.k) ? 'transform-box:fill-box;transform-origin:center;' : '';
    return `.${cl}{${extra}${box}animation:${kn} ${dur} ${ease} ${dl} ${rep} ${dir}}@keyframes ${kn}{${kf}}`;
  };

  /* ───── timeline (keyframes) ───── */
  /* shape.tl = { delay, tx:[{t,v,e}], ty, rot, sc, op, fill, stroke, sw, draw, morph } – times in seconds, e = easing after this key */
  const R3 = (n) => Math.round(n * 1000) / 1000;
  const TRACKS = [['tx', 'Move X', 'num'], ['ty', 'Move Y', 'num'], ['rot', 'Rotate', 'num'], ['sc', 'Scale', 'num'], ['op', 'Opacity', 'num'], ['fill', 'Fill', 'col'], ['stroke', 'Stroke', 'col'], ['sw', 'Stroke width', 'num'], ['draw', 'Draw outline', 'num'], ['morph', 'Shape (points)', 'morph']];
  const TF = ['tx', 'ty', 'rot', 'sc'], EL = ['fill', 'stroke', 'sw', 'op', 'draw'];
  const kindOf = (k) => (TRACKS.find((x) => x[0] === k) || [])[2] || 'num';
  const EASES = [['ease-in-out', 'Smooth'], ['linear', 'Linear'], ['ease-in', 'Slow start'], ['ease-out', 'Slow end'], ['hold', 'Hold (jump)']];
  const BEZ = { 'ease-in-out': [0.42, 0, 0.58, 1], 'ease-in': [0.42, 0, 1, 1], 'ease-out': [0, 0, 0.58, 1] };
  const bezEase = (p, u) => { let lo = 0, hi = 1, t = u; for (let i = 0; i < 24; i++) { const x = 3 * (1 - t) * (1 - t) * t * p[0] + 3 * (1 - t) * t * t * p[2] + t * t * t; if (x < u) lo = t; else hi = t; t = (lo + hi) / 2; } return 3 * (1 - t) * (1 - t) * t * p[1] + 3 * (1 - t) * t * t * p[3] + t * t * t; };
  const easeU = (e, u) => (!e || e === 'linear' ? u : e === 'hold' ? (u < 1 ? 0 : 1) : BEZ[e] ? bezEase(BEZ[e], u) : u);
  let _cc = null;
  const parseCol = (c) => {
    if (!c || c === 'none' || /^url|^current/i.test(c)) return null;
    try { _cc = _cc || document.createElement('canvas').getContext('2d'); _cc.fillStyle = '#000'; _cc.fillStyle = c; const v = _cc.fillStyle; if (/^#[0-9a-f]{6}$/i.test(v)) return [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16)); const m = /rgba?\(([^)]+)\)/.exec(v); if (m) return m[1].split(',').slice(0, 3).map(parseFloat); } catch (e) { /* */ }
    return null;
  };
  const hexOf = (a) => '#' + a.map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0')).join('');
  const lerpN = (a, b, w) => a + (b - a) * w;
  const morphAt = (A, B, w) => {
    if (A.length !== B.length) return A;
    return A.map((sa, si) => {
      const sb = B[si]; if (sa.nodes.length !== sb.nodes.length) return sa;
      return { closed: sa.closed, nodes: sa.nodes.map((a, ni) => {
        const b = sb.nodes[ni], pt = (n, k) => n[k] || [n.x, n.y], mix = (k) => (a[k] || b[k] ? [lerpN(pt(a, k)[0], pt(b, k)[0], w), lerpN(pt(a, k)[1], pt(b, k)[1], w)] : null);
        return { x: lerpN(a.x, b.x, w), y: lerpN(a.y, b.y, w), i: mix('i'), o: mix('o'), a: a.a && b.a ? { rx: lerpN(a.a.rx, b.a.rx, w), ry: lerpN(a.a.ry, b.a.ry, w), rot: lerpN(a.a.rot, b.a.rot, w), la: a.a.la, sw: a.a.sw } : a.a, sm: a.sm };
      }) };
    });
  };
  const evalTrack = (keys, t, kind) => {
    if (!keys || !keys.length) return undefined;
    if (t <= keys[0].t) return keys[0].v;
    const L = keys[keys.length - 1]; if (t >= L.t) return L.v;
    let i = 0; while (i < keys.length - 2 && keys[i + 1].t <= t) i++;
    const a = keys[i], b = keys[i + 1], w = easeU(a.e, (t - a.t) / ((b.t - a.t) || 1));
    if (kind === 'num') return lerpN(a.v, b.v, w);
    if (kind === 'col') { const ca = parseCol(a.v), cb = parseCol(b.v); if (!ca || !cb) return w < 1 ? a.v : b.v; return hexOf(ca.map((x, q) => lerpN(x, cb[q], w))); }
    return morphAt(a.v, b.v, w);
  };
  const hasTl = (s) => !!(s.tl && TRACKS.some(([k]) => s.tl[k] && s.tl[k].length));
  const multi = (tl, k) => (tl[k] || []).length > 1;
  const tlTime = (doc, s, t) => { const d = +doc.dur > 0 ? +doc.dur : 2; let x = t - ((s.tl && s.tl.delay) || 0); if (doc.loop !== false) { if (x < 0 || x > d) x = ((x % d) + d) % d; } else x = Math.max(0, Math.min(d, x)); return x; };
  const evalAt = (doc, s, t) => {
    const tl = s.tl, tt = tlTime(doc, s, t), s2 = Object.assign({}, s);
    ['fill', 'stroke'].forEach((k) => { if (tl[k] && tl[k].length) s2[k] = evalTrack(tl[k], tt, 'col'); });
    ['sw', 'op'].forEach((k) => { if (tl[k] && tl[k].length) s2[k] = evalTrack(tl[k], tt, 'num'); });
    if (tl.draw && tl.draw.length) s2.drawV = evalTrack(tl.draw, tt, 'num');
    if (tl.morph && tl.morph.length) s2.subs = evalTrack(tl.morph, tt, 'morph');
    return { s2, tf: tfStr(tl, tt, true) };
  };
  const tfStr = (tl, t, skipId) => {
    const g = (k, d) => (tl[k] && tl[k].length ? evalTrack(tl[k], t, 'num') : d), tx = g('tx', 0), ty = g('ty', 0), rot = g('rot', 0), sc = g('sc', 1);
    if (skipId && !tx && !ty && !rot && sc === 1) return '';
    return `translate(${R3(tx)}px,${R3(ty)}px) rotate(${R3(rot)}deg) scale(${R3(sc)})`;
  };
  const cssv = (v) => String(v).replace(/[;{}<>"]/g, '');
  const elFrame = (tl, t) => {
    let o = '';
    if (tl.fill && tl.fill.length) o += `fill:${cssv(evalTrack(tl.fill, t, 'col'))};`;
    if (tl.stroke && tl.stroke.length) o += `stroke:${cssv(evalTrack(tl.stroke, t, 'col'))};`;
    if (tl.sw && tl.sw.length) o += `stroke-width:${R3(evalTrack(tl.sw, t, 'num'))};`;
    if (tl.op && tl.op.length) o += `opacity:${R3(evalTrack(tl.op, t, 'num'))};`;
    if (tl.draw && tl.draw.length) o += `stroke-dashoffset:${R3(1 - evalTrack(tl.draw, t, 'num'))};`;
    return o;
  };
  const sampleTimes = (tl, d, keys) => {
    const set = new Set([0, d]), cl = (x) => Math.max(0, Math.min(d, R3(x)));
    keys.forEach((kk) => { const ks = tl[kk] || []; ks.forEach((x, i) => { set.add(cl(x.t)); const n = ks[i + 1]; if (n && x.e && x.e !== 'linear') { if (x.e === 'hold') set.add(cl(n.t - 0.001)); else for (let q = 1; q < 8; q++) set.add(cl(x.t + (n.t - x.t) * q / 8)); } }); });
    return [...set].sort((a, b) => a - b);
  };
  const PCT = (t, d) => Math.round(t / d * 100000) / 1000 + '%';
  const normMorph = (ks) => {
    const out = ks.map((x) => ({ t: x.t, e: x.e, v: clone(x.v) }));
    const n0 = out[0].v; n0.forEach((sub, si) => sub.nodes.forEach((n, ni) => {
      const needI = out.some((x) => x.v[si] && x.v[si].nodes[ni] && x.v[si].nodes[ni].i), needO = out.some((x) => x.v[si] && x.v[si].nodes[ni] && x.v[si].nodes[ni].o);
      out.forEach((x) => { const q = x.v[si] && x.v[si].nodes[ni]; if (!q) return; if (needI && !q.i) q.i = [q.x, q.y]; if (needO && !q.o) q.o = [q.x, q.y]; });
    }));
    return out;
  };
  const morphSmil = (doc, s) => {
    const d = +doc.dur > 0 ? +doc.dur : 2;
    let ks = (s.tl.morph || []).slice().sort((a, b) => a.t - b.t).map((x) => ({ t: Math.min(d, Math.max(0, x.t)), v: x.v, e: x.e }));
    if (ks.length < 2) return '';
    if (ks[0].t > 0) ks.unshift({ t: 0, v: ks[0].v, e: 'linear' });
    if (ks[ks.length - 1].t < d) ks.push({ t: d, v: ks[ks.length - 1].v, e: 'linear' });
    ks = normMorph(ks);
    const kt = ks.map((x) => R3(x.t / d)).join(';'), vals = ks.map((x) => toD(x.v)).join(';');
    const spl = ks.slice(0, -1).map((x) => (BEZ[x.e] ? BEZ[x.e].join(' ') : x.e === 'hold' ? '1 0 1 0' : '0 0 1 1')).join(';');
    const loop = doc.loop !== false;
    return `<animate attributeName="d" dur="${d}s" begin="${s.tl.delay || 0}s" repeatCount="${loop ? 'indefinite' : '1'}"${loop ? '' : ' fill="freeze"'} calcMode="spline" keyTimes="${kt}" keySplines="${spl}" values="${esc(vals)}"/>`;
  };

  /* ───── document → SVG text ───── */
  const shapeAttrs = (s, k) => {
    let a = '';
    const put = (n, v) => { if (v !== '' && v !== undefined && v !== null) a += ` ${n}="${esc(v)}"`; };
    const an = s.anim && s.anim.k;
    put('fill', s.fill); put('stroke', s.stroke === 'none' ? '' : s.stroke); if (s.stroke && s.stroke !== 'none') { put('stroke-width', s.sw); put('stroke-linecap', s.cap); put('stroke-linejoin', s.join); if (!(an === 'draw' || an === 'flow')) put('stroke-dasharray', s.dash); }
    if (s.op !== undefined && +s.op !== 1) put('opacity', R3(s.op));
    Object.keys(s.x0 || {}).forEach((n) => { if (!/^(class)$/.test(n)) put(n, s.x0[n]); });
    if (s.x0 && s.x0.class) put('class', s.x0.class);
    return a;
  };
  const geoEl = (s, o) => {
    let geo = '';
    if (s.t === 'rect') geo = `<rect x="${R2(s.x)}" y="${R2(s.y)}" width="${R2(s.w)}" height="${R2(s.h)}"${s.rx ? ` rx="${R2(s.rx)}"` : ''}`;
    else if (s.t === 'ellipse') geo = `<ellipse cx="${R2(s.cx)}" cy="${R2(s.cy)}" rx="${R2(s.rx)}" ry="${R2(s.ry)}"`;
    else if (s.t === 'line') geo = `<line x1="${R2(s.x1)}" y1="${R2(s.y1)}" x2="${R2(s.x2)}" y2="${R2(s.y2)}"`;
    else geo = `<path d="${toD(s.subs)}"`;
    const tag = geo.slice(1).split(' ')[0];
    return `${geo}${o.attrs || ''}${o.id || ''}${o.inner ? `>${o.inner}</${tag}>` : '/>'}`;
  };
  const shapeXml = (s, k, edit) => {
    if (s.t === 'raw') { return s.tr ? `<g transform="${esc(s.tr)}"${edit ? ` data-id="${s.id}"` : ''}>${s.raw}</g>` : (edit ? `<g data-id="${s.id}">${s.raw}</g>` : s.raw); }
    const an = s.anim && s.anim.k, boxed = BOXED.includes(an), onEl = an && !boxed;
    let attrs = shapeAttrs(s, k);
    if (s.tr) attrs += ` transform="${esc(s.tr)}"`;
    if (onEl) { attrs = attrs.replace(/ class="[^"]*"/, ''); attrs += ` class="mc${k}"` + (an === 'draw' ? ' pathLength="1"' : ''); }
    const el = geoEl(s, { attrs, id: edit && !boxed ? ` data-id="${s.id}"` : '', inner: s.animRaw });
    if (boxed) return `<g class="mc${k}"${edit ? ` data-id="${s.id}"` : ''}>${el}</g>`;
    return el;
  };
  /* a shape with a timeline: at = undefined → exported (CSS keyframes / SMIL); at = seconds → a still of that moment (editor) */
  const tlXml = (doc, s, k, edit, at) => {
    const tl = s.tl, d = +doc.dur > 0 ? +doc.dur : 2, live = typeof at !== 'number', raw = s.t === 'raw', delay = tl.delay || 0, rep = doc.loop === false ? '1' : 'infinite';
    const anim = (n) => `${n} ${d}s linear ${delay}s ${rep} both`;
    const o = evalAt(doc, s, live ? 0 : at), s2 = o.s2, tf = o.tf;
    const wKeys = raw ? TF.concat(['op']) : TF, wAnim = live && wKeys.some((q) => multi(tl, q)), eAnim = live && !raw && EL.some((q) => multi(tl, q));
    let css = '', wst = '', wcls = '';
    if (wAnim) {
      css += `.tw${k}{transform-box:fill-box;transform-origin:center;animation:${anim('tk' + k)}}@keyframes tk${k}{` + sampleTimes(tl, d, wKeys).map((t) => `${PCT(t, d)}{transform:${tfStr(tl, t)};${raw && tl.op && tl.op.length ? `opacity:${R3(evalTrack(tl.op, t, 'num'))};` : ''}}`).join('') + '}';
      wcls = ` class="tw${k}"`;
    } else {
      const ro = raw && s2.op !== undefined && +s2.op !== 1;
      if (tf || ro) wst = ` style="transform-box:fill-box;transform-origin:center;${tf ? 'transform:' + tf + ';' : ''}${ro ? 'opacity:' + R3(s2.op) + ';' : ''}"`;
    }
    let el;
    if (raw) el = s.tr ? `<g transform="${esc(s.tr)}"${edit ? ` data-id="${s.id}"` : ''}>${s.raw}</g>` : (edit ? `<g data-id="${s.id}">${s.raw}</g>` : s.raw);
    else {
      const dr = tl.draw && tl.draw.length;
      let attrs = shapeAttrs(Object.assign({}, s2, { anim: null, dash: dr ? '' : s2.dash }), k);
      if (s.tr) attrs += ` transform="${esc(s.tr)}"`;
      if (eAnim) {
        css += `.tl${k}{${dr ? 'stroke-dasharray:1;' : ''}animation:${anim('ek' + k)}}@keyframes ek${k}{` + sampleTimes(tl, d, EL).map((t) => `${PCT(t, d)}{${elFrame(tl, t)}}`).join('') + '}';
        attrs = attrs.replace(/ class="[^"]*"/, '') + ` class="tl${k}"`;
      }
      if (dr) attrs += ' pathLength="1"' + (eAnim ? '' : ` stroke-dasharray="1" stroke-dashoffset="${R3(1 - (s2.drawV === undefined ? 1 : s2.drawV))}"`);
      const inner = (s.animRaw || '') + (live && s.t === 'path' && multi(tl, 'morph') ? morphSmil(doc, s) : '');
      el = geoEl(s2, { attrs, id: edit ? ` data-id="${s.id}"` : '', inner });
    }
    return { css, xml: wcls || wst ? `<g${wcls}${wst}>${el}</g>` : el };
  };
  const toSvg = (doc, edit, at) => {
    let css = '', body = '';
    doc.shapes.forEach((s, k) => {
      if (s.hidden) return;
      if (hasTl(s)) { const r = tlXml(doc, s, k, edit, at); css += r.css; body += r.xml; return; }
      css += animCss(s, k); body += shapeXml(s, k, edit);
    });
    const w = R2(doc.w), h = R2(doc.h), vb = `${R2(doc.x0 || 0)} ${R2(doc.y0 || 0)} ${w} ${h}`;
    const bg = doc.bg ? `<rect x="${R2(doc.x0 || 0)}" y="${R2(doc.y0 || 0)}" width="${w}" height="${h}" fill="${esc(doc.bg)}"/>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}">${doc.defs || ''}${css ? `<style>${css}</style>` : ''}${bg}${body}</svg>`;
  };

  /* ───── SVG text → document ───── */
  const BAD_TAG = /^(script|foreignobject|iframe|embed|object|audio|video|link|meta|base)$/i;
  const sanitize = (root) => {
    const all = [root, ...root.querySelectorAll('*')];
    all.forEach((el) => {
      if (!el.parentNode && el !== root) return;
      if (BAD_TAG.test(el.localName)) { el.remove(); return; }
      [...el.attributes].forEach((at) => {
        const n = at.name.toLowerCase(), v = at.value;
        if (/^on/.test(n)) el.removeAttribute(at.name);
        else if ((n === 'href' || n === 'xlink:href') && !/^#/.test(v) && !/^data:image\//i.test(v)) el.removeAttribute(at.name);
        else if (/javascript\s*:/i.test(v) || /(^|[^a-z])(https?:)?\/\/[^\s"')]+/i.test(n === 'style' || n === 'fill' || n === 'stroke' ? v : '') && /url\s*\(/i.test(v)) el.removeAttribute(at.name);
      });
      if (el.localName === 'style') el.textContent = el.textContent.replace(/@import[^;]*;?/gi, '').replace(/url\s*\(\s*["']?\s*(https?:)?\/\/[^)]*\)/gi, 'none');
    });
  };
  const ANIM_TAGS = /^(animate|animateTransform|animateMotion|set)$/i;
  const PRES = ['fill', 'stroke', 'stroke-width', 'opacity', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray'];
  const parseStyleAttr = (st) => { const o = {}; String(st || '').split(';').forEach((p) => { const i = p.indexOf(':'); if (i > 0) o[p.slice(0, i).trim().toLowerCase()] = p.slice(i + 1).trim(); }); return o; };
  const smilToTl = (anims, doc) => {
    const secs = (v) => { const m = /^\s*(-?[\d.]+)\s*(ms|s)?\s*$/.exec(v == null ? '0' : v); return m ? parseFloat(m[1]) * (m[2] === 'ms' ? 0.001 : 1) : NaN; };
    const nums = (v) => v.split(/[\s,]+/).map(parseFloat);
    const tl = {}; let dur = 0, delay = null, loop = null;
    for (const a of anims) {
      if (a.localName === 'set' || a.localName === 'animateMotion') return null;
      const du = secs(a.getAttribute('dur')), be = secs(a.getAttribute('begin'));
      if (!(du > 0) || isNaN(be)) return null;
      if (dur && Math.abs(dur - du) > 1e-6) return null; dur = du;
      if (delay !== null && Math.abs(delay - be) > 1e-6) return null; delay = be;
      const lp = a.getAttribute('repeatCount') === 'indefinite'; if (loop !== null && loop !== lp) return null; loop = lp;
      let vals = String(a.getAttribute('values') || '').split(';').map((x) => x.trim()).filter(Boolean);
      if (!vals.length && a.getAttribute('from') != null && a.getAttribute('to') != null) vals = [a.getAttribute('from'), a.getAttribute('to')];
      if (vals.length < 2) return null;
      const kt = a.getAttribute('keyTimes') ? a.getAttribute('keyTimes').split(';').map(parseFloat) : vals.map((_, i) => i / (vals.length - 1));
      if (kt.length !== vals.length || kt.some(isNaN)) return null;
      const e = a.getAttribute('calcMode') === 'discrete' ? 'hold' : 'linear';
      const mk = (f) => vals.map((v, i) => ({ t: R3(kt[i] * du), v: f(v, i), e }));
      if (a.localName === 'animateTransform') {
        const ty = a.getAttribute('type'), P = vals.map(nums);
        if (ty === 'translate') { if (tl.tx || P.some((q) => q.some(isNaN))) return null; tl.tx = mk((v, i) => P[i][0]); tl.ty = mk((v, i) => P[i][1] || 0); }
        else if (ty === 'rotate') { if (tl.rot || P.some((q) => q.length !== 1 || isNaN(q[0]))) return null; tl.rot = mk((v, i) => P[i][0]); }
        else if (ty === 'scale') { if (tl.sc || P.some((q) => isNaN(q[0]) || (q.length > 1 && Math.abs(q[1] - q[0]) > 1e-9))) return null; tl.sc = mk((v, i) => P[i][0]); }
        else return null;
      } else {
        const map = { opacity: ['op', 'n'], 'stroke-width': ['sw', 'n'], fill: ['fill', 'c'], stroke: ['stroke', 'c'] }[a.getAttribute('attributeName')];
        if (!map || tl[map[0]]) return null;
        if (map[1] === 'n') { const P = vals.map(parseFloat); if (P.some(isNaN)) return null; tl[map[0]] = mk((v, i) => P[i]); } else tl[map[0]] = mk((v) => v);
      }
    }
    if (delay) tl.delay = delay;
    if (doc._ds && Math.abs(doc.dur - dur) > 1e-6) return null;
    return { tl, dur, loop };
  };
  const parseSvg = (text) => {
    const dom = new DOMParser().parseFromString(String(text || ''), 'image/svg+xml');
    const svg = dom.documentElement;
    if (!svg || svg.localName !== 'svg' || dom.querySelector('parsererror')) throw new Error('This is not a valid SVG.');
    sanitize(svg);
    const doc = { w: 100, h: 100, x0: 0, y0: 0, bg: '', defs: '', shapes: [], dur: 2, loop: true };
    const vb = String(svg.getAttribute('viewBox') || '').trim().split(/[\s,]+/).map(parseFloat);
    if (vb.length === 4 && vb.every((x) => !isNaN(x)) && vb[2] > 0 && vb[3] > 0) { doc.x0 = vb[0]; doc.y0 = vb[1]; doc.w = vb[2]; doc.h = vb[3]; }
    else { doc.w = parseFloat(svg.getAttribute('width')) || 100; doc.h = parseFloat(svg.getAttribute('height')) || 100; }
    const ser = (el) => new XMLSerializer().serializeToString(el).replace(/ xmlns="http:\/\/www\.w3\.org\/2000\/svg"/g, '');
    const notes = [];
    const wrapInh = (inh, xml) => (Object.keys(inh).length ? `<g ${Object.keys(inh).map((k) => `${k}="${esc(inh[k])}"`).join(' ')}>${xml}</g>` : xml);
    const walk = (el, inh) => {
      [...el.children].forEach((c) => {
        const tag = c.localName;
        if (/^(defs|style|linearGradient|radialGradient|filter|clipPath|mask|pattern|symbol|marker)$/.test(tag)) { doc.defs += ser(c); return; }
        if (/^(title|desc|metadata|namedview)$/i.test(tag) || ANIM_TAGS.test(tag)) return;
        const st = Object.assign({}, inh);
        const sty = parseStyleAttr(c.getAttribute('style'));
        PRES.forEach((n) => { const v = c.getAttribute(n) != null ? c.getAttribute(n) : sty[n]; if (v != null && v !== '') st[n] = v; });
        const tr = c.getAttribute('transform') || '';
        if (tag === 'g') {
          const ga = [...c.children].filter((x) => ANIM_TAGS.test(x.localName));
          if (ga.length && !tr && !c.getAttribute('opacity') && !sty.opacity && !c.getAttribute('filter') && !c.getAttribute('clip-path') && !c.getAttribute('mask')) {
            const tlr = smilToTl(ga, doc);
            if (tlr) {
              const n0 = doc.shapes.length, keep = Object.assign({}, st); delete keep.opacity; walk(c, keep);
              if (doc.shapes.length === n0 + 1) {
                const ns = doc.shapes[n0]; ns.tl = tlr.tl; doc.dur = tlr.dur; doc.loop = tlr.loop; doc._ds = 1;
                if (ns.t === 'raw') ['fill', 'stroke', 'sw', 'draw', 'morph'].forEach((q) => delete ns.tl[q]);
                else ['fill', 'stroke', 'sw', 'op'].forEach((q) => { if (ns.tl[q] && ns.tl[q].length) ns[q] = ns.tl[q][0].v; });
                return;
              }
              doc.shapes.length = n0;
            }
          }
          const plain = !tr && !c.getAttribute('opacity') && !sty.opacity && !c.getAttribute('filter') && !c.getAttribute('clip-path') && !c.getAttribute('mask') && !sty.filter && !c.querySelector(':scope > animate, :scope > animateTransform, :scope > set');
          if (plain) { const keep = Object.assign({}, st); delete keep.opacity; walk(c, keep); return; }
          doc.shapes.push(newShape('raw', { raw: wrapInh(inh, ser(c)), name: c.getAttribute('id') || 'Group' })); return;
        }
        const base = {}; const has = (n) => st[n] !== undefined;
        const common = { fill: has('fill') ? st.fill : (tag === 'line' || tag === 'polyline' ? 'none' : ''), stroke: has('stroke') ? st.stroke : 'none', sw: has('stroke-width') ? parseFloat(st['stroke-width']) || 1 : 1, op: has('opacity') ? parseFloat(st.opacity) : 1, cap: st['stroke-linecap'] || '', join: st['stroke-linejoin'] || '', dash: st['stroke-dasharray'] || '', tr };
        if (common.fill === '' && !/^(line)$/.test(tag)) common.fill = ''; /* default fill (black) is kept by emitting nothing */
        const x0 = {}; [...c.attributes].forEach((at) => { const n = at.name; if (['id', 'class', 'fill-rule', 'clip-rule', 'fill-opacity', 'stroke-opacity', 'stroke-miterlimit', 'stroke-dashoffset', 'vector-effect', 'clip-path', 'filter', 'mask', 'style'].includes(n)) x0[n] = at.value; });
        if (x0.style) { const o = parseStyleAttr(x0.style); PRES.forEach((n) => delete o[n]); x0.style = Object.keys(o).map((n) => n + ':' + o[n]).join(';'); if (!x0.style) delete x0.style; }
        const animRaw = [...c.children].filter((k) => ANIM_TAGS.test(k.localName)).map(ser).join('');
        const nm = c.getAttribute('id') || '';
        const f = (n, d) => { const v = parseFloat(c.getAttribute(n)); return isNaN(v) ? (d || 0) : v; };
        let sh = null;
        if (tag === 'rect') sh = newShape('rect', Object.assign({ x: f('x'), y: f('y'), w: f('width'), h: f('height'), rx: f('rx') || f('ry') }, common));
        else if (tag === 'circle') sh = newShape('ellipse', Object.assign({ cx: f('cx'), cy: f('cy'), rx: f('r'), ry: f('r') }, common));
        else if (tag === 'ellipse') sh = newShape('ellipse', Object.assign({ cx: f('cx'), cy: f('cy'), rx: f('rx'), ry: f('ry') }, common));
        else if (tag === 'line') sh = newShape('line', Object.assign({ x1: f('x1'), y1: f('y1'), x2: f('x2'), y2: f('y2') }, common));
        else if (tag === 'polyline' || tag === 'polygon') {
          const p = String(c.getAttribute('points') || '').trim().split(/[\s,]+/).map(parseFloat).filter((x) => !isNaN(x)); const nodes = [];
          for (let q = 0; q + 1 < p.length; q += 2) nodes.push({ x: p[q], y: p[q + 1], i: null, o: null, a: null });
          sh = newShape('path', Object.assign({ subs: [{ closed: tag === 'polygon', nodes }] }, common));
        } else if (tag === 'path') sh = newShape('path', Object.assign({ subs: parsePath(c.getAttribute('d')) }, common));
        if (sh && animRaw) sh = null; /* a shape with its own SMIL animation stays as it is (its animation refers to the original attributes) */
        if (sh) { sh.x0 = x0; sh.name = nm; if (sh.t === 'path' && !sh.subs.length) sh = null; }
        if (!sh) { doc.shapes.push(newShape('raw', { raw: wrapInh(inh, ser(c)), name: nm || tag })); notes.push(animRaw ? tag + ' (animated)' : tag); return; }
        if (sh.fill === '' && sh.t !== 'line') sh.fill = ''; doc.shapes.push(sh);
      });
    };
    walk(svg, {});
    delete doc._ds;
    doc.notes = notes;
    return doc;
  };

  /* ───── the window ───── */
  /* ───── boolean operations on two shapes (union / subtract / intersect) – the outlines are turned into polylines, cut at their crossings and the pieces are kept or dropped ───── */
  const flatSubs = (subs) => {
    const out = [];
    (subs || []).forEach((sub) => {
      const N = sub.nodes || []; if (N.length < 2) return; const pts = [[N[0].x, N[0].y]], cnt = sub.closed ? N.length : N.length - 1;
      for (let k = 0; k < cnt; k++) {
        const a = N[k], b = N[(k + 1) % N.length];
        if (!a.o && !b.i) { if (k < cnt - 1 || !sub.closed) pts.push([b.x, b.y]); continue; }
        const d = Math.hypot(b.x - a.x, b.y - a.y) + Math.hypot((a.o || [a.x, a.y])[0] - a.x, (a.o || [a.x, a.y])[1] - a.y) + Math.hypot((b.i || [b.x, b.y])[0] - b.x, (b.i || [b.x, b.y])[1] - b.y), steps = Math.max(8, Math.min(48, Math.round(d / 4)));
        for (let st = 1; st <= steps; st++) { if (st === steps && k === cnt - 1 && sub.closed) break; pts.push(segPoint(a, b, st / steps).pt); }
      }
      if (pts.length >= 3) out.push(pts);
    });
    return out;
  };
  const inRegion = (pt, cs) => { let ins = false; cs.forEach((c) => { for (let i = 0, j = c.length - 1; i < c.length; j = i++) { const a = c[i], b = c[j]; if ((a[1] > pt[1]) !== (b[1] > pt[1]) && pt[0] < (b[0] - a[0]) * (pt[1] - a[1]) / (b[1] - a[1]) + a[0]) ins = !ins; } }); return ins; };
  const splitEdges = (cs, others) => {
    const segs = [];
    cs.forEach((c) => {
      for (let i = 0; i < c.length; i++) {
        const p = c[i], q = c[(i + 1) % c.length], ts = [0, 1], rx = q[0] - p[0], ry = q[1] - p[1];
        others.forEach((o) => { for (let j = 0; j < o.length; j++) { const r = o[j], t2 = o[(j + 1) % o.length], sx = t2[0] - r[0], sy = t2[1] - r[1], den = rx * sy - ry * sx; if (Math.abs(den) < 1e-12) continue; const t = ((r[0] - p[0]) * sy - (r[1] - p[1]) * sx) / den, u = ((r[0] - p[0]) * ry - (r[1] - p[1]) * rx) / den; if (t > 1e-9 && t < 1 - 1e-9 && u >= -1e-9 && u <= 1 + 1e-9) ts.push(t); } });
        ts.sort((a, b) => a - b);
        for (let k = 0; k < ts.length - 1; k++) { if (ts[k + 1] - ts[k] < 1e-9) continue; segs.push([[p[0] + rx * ts[k], p[1] + ry * ts[k]], [p[0] + rx * ts[k + 1], p[1] + ry * ts[k + 1]]]); }
      }
    });
    return segs;
  };
  /* op: 'union' | 'subtract' (A minus B) | 'intersect'; returns polylines (to be filled even-odd) */
  const boolOp = (A, B, op) => {
    const sa = splitEdges(A, B), sb = splitEdges(B, A), keep = [];
    const mid = (g) => [(g[0][0] + g[1][0]) / 2, (g[0][1] + g[1][1]) / 2];
    sa.forEach((g) => { const ib = inRegion(mid(g), B); if (op === 'intersect' ? ib : !ib) keep.push(g); });
    sb.forEach((g) => { const ia = inRegion(mid(g), A); if (op === 'union' ? !ia : ia) keep.push(g); });
    const key = (pt) => Math.round(pt[0] * 50) + ',' + Math.round(pt[1] * 50), by = {};
    keep.forEach((g, i) => { [0, 1].forEach((e) => { const k = key(g[e]); (by[k] = by[k] || []).push(i); }); });
    const used = new Array(keep.length).fill(false), out = [];
    for (let i = 0; i < keep.length; i++) {
      if (used[i]) continue; used[i] = true; const c = [keep[i][0], keep[i][1]], k0 = key(keep[i][0]); let end = keep[i][1];
      for (let n = 0; n < keep.length + 2; n++) {
        const ke = key(end); if (ke === k0) break;
        const j = (by[ke] || []).find((x) => !used[x]); if (j === undefined) break;
        used[j] = true; const g = keep[j]; end = key(g[0]) === ke ? g[1] : g[0]; c.push(end);
      }
      if (c.length > 3) { c.pop(); out.push(c); }
    }
    /* remove points lying on a straight line */
    return out.map((c) => c.filter((pt, i) => { const a = c[(i + c.length - 1) % c.length], b = c[(i + 1) % c.length], cr = (pt[0] - a[0]) * (b[1] - pt[1]) - (pt[1] - a[1]) * (b[0] - pt[0]); return Math.abs(cr) > 1e-3 * (Math.hypot(b[0] - a[0], b[1] - a[1]) || 1); })).filter((c) => c.length >= 3);
  };
  const shapeD = (s) => {
    const f = R2; let d = '';
    if (s.t === 'rect') {
      const r = Math.min(s.rx || 0, s.w / 2, s.h / 2), k = r * 0.5523, x = s.x, y = s.y, w = s.w, hh = s.h;
      d += r > 0 ? `M${f(x + r)} ${f(y)}H${f(x + w - r)}C${f(x + w - r + k)} ${f(y)} ${f(x + w)} ${f(y + r - k)} ${f(x + w)} ${f(y + r)}V${f(y + hh - r)}C${f(x + w)} ${f(y + hh - r + k)} ${f(x + w - r + k)} ${f(y + hh)} ${f(x + w - r)} ${f(y + hh)}H${f(x + r)}C${f(x + r - k)} ${f(y + hh)} ${f(x)} ${f(y + hh - r + k)} ${f(x)} ${f(y + hh - r)}V${f(y + r)}C${f(x)} ${f(y + r - k)} ${f(x + r - k)} ${f(y)} ${f(x + r)} ${f(y)}Z` : `M${f(x)} ${f(y)}H${f(x + w)}V${f(y + hh)}H${f(x)}Z`;
    } else if (s.t === 'ellipse') {
      const kx = s.rx * 0.5523, ky = s.ry * 0.5523, cx = s.cx, cy = s.cy, rx = s.rx, ry = s.ry;
      d += `M${f(cx - rx)} ${f(cy)}C${f(cx - rx)} ${f(cy - ky)} ${f(cx - kx)} ${f(cy - ry)} ${f(cx)} ${f(cy - ry)}C${f(cx + kx)} ${f(cy - ry)} ${f(cx + rx)} ${f(cy - ky)} ${f(cx + rx)} ${f(cy)}C${f(cx + rx)} ${f(cy + ky)} ${f(cx + kx)} ${f(cy + ry)} ${f(cx)} ${f(cy + ry)}C${f(cx - kx)} ${f(cy + ry)} ${f(cx - rx)} ${f(cy + ky)} ${f(cx - rx)} ${f(cy)}Z`;
    } else if (s.t === 'line') d += `M${f(s.x1)} ${f(s.y1)}L${f(s.x2)} ${f(s.y2)}`;
    else if (s.t === 'path') d += toD(s.subs);
    else return null;
    return d;
  };
  const shapeSubsOf = (x) => { if (x.t === 'path') return x.subs; const d = shapeD(x); return d ? parsePath(d) : []; };
  const GEO = ['x', 'y', 'w', 'h', 'rx', 'ry', 'cx', 'cy', 'x1', 'y1', 'x2', 'y2'];
  /* live boolean layers: a layer with bool = { op, to } acts on the layer "to" (subtract / union / intersect); the layers stay separate in the editor */
  const boolCache = new Map();
  const effDoc = (doc, ghost) => {
    if (!doc.shapes.some((s) => s.bool)) return doc;
    const out = doc.shapes.map((s) => Object.assign({}, s)), byo = {}; out.forEach((s) => { byo[s.id] = s; });
    out.forEach((c) => {
      const bl = c.bool; if (!bl) return; const t = byo[bl.to];
      if (!t || t === c || t.t === 'raw' || c.t === 'raw' || hasTl(t) || hasTl(c)) return;
      const A = flatSubs(shapeSubsOf(t)), B = flatSubs(shapeSubsOf(c)), key = JSON.stringify([A, B, bl.op]);
      let res = boolCache.get(key); if (!res) { res = boolOp(A, B, bl.op); if (boolCache.size > 60) boolCache.clear(); boolCache.set(key, res); }
      if (!res.length) t.hidden = true;
      else { GEO.forEach((k) => delete t[k]); t.t = 'path'; t.subs = res.map((cn) => ({ closed: true, nodes: cn.map(([x, y]) => ({ x: R2(x), y: R2(y), i: null, o: null, a: null, sm: false })) })); if (t.fill === 'none') t.fill = '#4da3ff'; }
      c.__cut = true;
    });
    out.forEach((c) => { if (c.__cut) { delete c.__cut; if (ghost) Object.assign(c, { fill: 'rgba(229,57,53,.10)', stroke: '#e53935', sw: 1.2, dash: '4 3', op: 1 }); else c.hidden = true; } });
    return Object.assign({}, doc, { shapes: out });
  };
  /* the whole drawing as ONE path (for the Shape object): imported raw parts are skipped */
  const docToD = (doc0) => {
    const doc = effDoc(doc0, false); let d = '', skipped = 0;
    doc.shapes.forEach((s) => { if (s.hidden) return; const x = shapeD(s); if (x === null) skipped++; else d += x; });
    return { d, skipped };
  };
  const open = async (ed, H, opts) => {
    const { h } = H; opts = opts || {};
    const SH = opts.shape || null; SHAPE_MODE = !!SH; /* shape mode: draws the outline of a Shape object; opts.shape = { w, h, d, vw, vh, underlay(), onApply(d, vw, vh) } */
    const M = ed._modal(1260, { sticky: true }); M.show();
    const dlg = M.dlg;
    const blank = () => ({ w: SH ? SH.w : 200, h: SH ? SH.h : 200, x0: 0, y0: 0, bg: '', defs: '', shapes: [], dur: 2, loop: true });
    const msel = new Set(); /* several selected layers (sel = the main one); valid only while sel is in it and it has more than one id */
    const pset = new Set(); /* selected points: "si,ni" (pnode = the last one clicked, its curve handles are shown) */
    let doc = blank(), fname = opts.name || '', sel = null, tool = 'select', zoom = 1, snap = 0, play = true, hist = [], hpos = -1, dirty = false, pen = null, pnode = null, drag = null, msg = '', mcls = '', showGrid = false, animMode = false, ptime = 0, tplay = false, tkey = null, raf = 0, tlast = 0, phEl = null, tLab = null;
    let altDown = false; /* Alt held: the corners of the selection become rotation handles */
    const q$ = (e, k) => e.querySelector(k);
    const find = (id) => doc.shapes.find((s) => s.id === id);
    const cur = () => (sel ? find(sel) : null);
    const ids = () => (sel && msel.size > 1 && msel.has(sel) ? [...msel].filter((i) => find(i)) : sel ? [sel] : []);
    const hass = () => ed._hass;
    const EPS = 0.0005;
    const maxT = () => (+doc.dur > 0 ? +doc.dur : 2);
    const locT = (s) => tlTime(doc, s, ptime);
    const inAnim = (s) => !!s && animMode && locT(s) > EPS;
    const baseOf = (s, k) => (k === 'tx' || k === 'ty' || k === 'rot' ? 0 : k === 'sc' || k === 'draw' ? 1 : k === 'morph' ? clone(s.subs) : s[k]);
    const evT = (s, k, def) => (s && s.tl && s.tl[k] && s.tl[k].length ? evalTrack(s.tl[k], locT(s), 'num') : def);
    const valAt = (s, k) => { const ks = s.tl && s.tl[k]; if (ks && ks.length) { const v = evalTrack(ks, locT(s), kindOf(k)); return k === 'morph' ? clone(v) : v; } return baseOf(s, k); };
    const setKey = (s, k, t, v, e) => {
      s.tl = s.tl || {}; let ks = s.tl[k];
      if (!ks || !ks.length) { ks = s.tl[k] = []; if (t > EPS) ks.push({ t: 0, v: baseOf(s, k), e: 'ease-in-out' }); }
      const f = ks.find((x) => Math.abs(x.t - t) < EPS * 2);
      if (f) f.v = v; else { ks.push({ t: R3(t), v, e: e || 'ease-in-out' }); ks.sort((a, b) => a.t - b.t); }
    };
    const setProp = (s, k, v) => { if (inAnim(s)) setKey(s, k, locT(s), v); else { s[k] = v; if (s.tl && s.tl[k] && s.tl[k].length && s.tl[k][0].t <= EPS) s.tl[k][0].v = v; } };
    const moveBy = (s, dx, dy) => { if (inAnim(s)) { const t = locT(s); setKey(s, 'tx', t, evT(s, 'tx', 0) + dx); setKey(s, 'ty', t, evT(s, 'ty', 0) + dy); } else moveShape(s, dx, dy); };
    const subsView = (s) => (s.tl && s.tl.morph && s.tl.morph.length ? evalTrack(s.tl.morph, locT(s), 'morph') : s.subs);
    const subsEdit = (s) => {
      const lt = locT(s); if (!animMode || lt <= EPS) return s.subs;
      const ks = s.tl && s.tl.morph, f = ks && ks.find((x) => Math.abs(x.t - lt) < EPS * 2);
      if (f) return f.v;
      const v = ks && ks.length ? clone(evalTrack(ks, lt, 'morph')) : clone(s.subs);
      setKey(s, 'morph', lt, v); return s.tl.morph.find((x) => Math.abs(x.t - lt) < EPS * 2).v;
    };
    const tidyAll = () => doc.shapes.forEach((s) => {
      if (!s.tl) return;
      TF.forEach((k) => { const ks = s.tl[k]; if (ks && ks.length === 1 && Math.abs(ks[0].v - (k === 'sc' ? 1 : 0)) < 1e-9) delete s.tl[k]; });
      const m = s.tl.morph; if (m && m.length && s.subs && m[0].t <= EPS) m[0].v = clone(s.subs);
      ['fill', 'stroke', 'sw', 'op'].forEach((k) => { const ks = s.tl[k]; if (s.t !== 'raw' && ks && ks.length && ks[0].t <= EPS) ks[0].v = s[k]; });
      if (!TRACKS.some(([k]) => s.tl[k] && s.tl[k].length)) delete s.tl;
    });

    /* — history and draft — */
    const snapshot = () => JSON.stringify(doc);
    const commit = () => { tidyAll(); const s = snapshot(); if (hist[hpos] === s) return; hist = hist.slice(0, hpos + 1); hist.push(s); if (hist.length > 100) hist.shift(); hpos = hist.length - 1; dirty = true; if (!SH) { try { localStorage.setItem(DRAFT, JSON.stringify({ doc, name: fname, t: Date.now() })); } catch (e) { /* */ } } };
    const restore = (s) => { doc = JSON.parse(s); if (!(doc.dur > 0)) doc.dur = 2; if (sel && !find(sel)) sel = null; pen = null; tkey = null; ptime = Math.min(ptime, maxT()); drawAll(); };
    const undo = () => { if (hpos > 0) { hpos--; restore(hist[hpos]); } };
    const redo = () => { if (hpos < hist.length - 1) { hpos++; restore(hist[hpos]); } };

    /* — DOM skeleton — */
    const svgEl = document.createElementNS(NS, 'svg'); svgEl.setAttribute('style', 'display:block;position:relative;z-index:1;background:transparent;touch-action:none;user-select:none;overflow:visible');
    const gd = document.createElementNS(NS, 'g'), gov = document.createElementNS(NS, 'g'); gov.setAttribute('style', 'pointer-events:none'); svgEl.append(gd, gov);
    const stage = h('div', { style: 'position:relative;margin:auto;box-shadow:0 0 0 1px var(--divider-color,#bbb);background:repeating-conic-gradient(#e8e8e8 0 25%,#fff 0 50%) 0 0/16px 16px' }, svgEl);
    let underBox = null, underInner = null, underOn = true, underOp = 100;
    if (SH && SH.underlay) {
      try {
        const u = SH.underlay();
        if (u && u.el) { u.el.style.cssText = `display:block;width:${u.W}px;height:${u.H}px`; underInner = h('div', { style: `position:absolute;left:0;top:0;transform-origin:0 0;width:${u.W}px;height:${u.H}px` }, u.el); underInner._u = u; underBox = h('div', { style: 'position:absolute;inset:0;overflow:hidden;pointer-events:none' }, underInner); stage.insertBefore(underBox, svgEl); }
      } catch (e) { /* the shape can be drawn without the background */ }
    }
    const wrap = h('div', { style: 'flex:1;min-width:0;overflow:auto;background:var(--secondary-background-color,#f1f1f1);padding:24px;display:flex' }, stage);
    const side = h('div', { style: 'width:300px;flex:none;overflow:auto;border-left:1px solid var(--divider-color,#ddd);padding:10px;font-size:13px' });
    const tools = h('div', { style: 'width:46px;flex:none;display:flex;flex-direction:column;gap:6px;padding:8px 4px;border-right:1px solid var(--divider-color,#ddd);align-items:center' });
    const top = h('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:8px 12px;border-bottom:1px solid var(--divider-color,#ddd)' });
    const bar = h('div', { style: 'font-size:12px;padding:4px 12px;min-height:18px;border-top:1px solid var(--divider-color,#ddd)' });
    const tlWrap = h('div', { style: 'display:none;flex:none;height:216px;border-top:1px solid var(--divider-color,#ddd);flex-direction:column;font-size:12px;min-height:0' });
    const frame = h('div', { style: 'display:flex;flex-direction:column;height:min(90vh,860px)' }, top, h('div', { style: 'display:flex;flex:1;min-height:0' }, tools, wrap, side), tlWrap, bar);
    const Z = () => zoom;

    /* — rendering — */
    const applySize = () => {
      svgEl.setAttribute('viewBox', `${doc.x0 || 0} ${doc.y0 || 0} ${doc.w} ${doc.h}`); svgEl.setAttribute('width', R2(doc.w * zoom)); svgEl.setAttribute('height', R2(doc.h * zoom));
      stage.style.width = R2(doc.w * zoom) + 'px'; stage.style.height = R2(doc.h * zoom) + 'px';
      if (underInner) { const u = underInner._u; underInner.style.transform = `scale(${zoom}) translate(${-u.x}px,${-u.y}px)`; underBox.style.display = underOn ? 'block' : 'none'; underBox.style.opacity = String(underOp / 100); }
    };
    const renderShapes = () => {
      let s = toSvg(effDoc(doc, true), true, animMode ? ptime : 0); s = s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
      gd.innerHTML = `<style>.pz *{animation-play-state:paused!important}</style>` + s;
      svgEl.setAttribute('class', play ? '' : 'pz');
    };
    const ov = (tag, at) => { const e = document.createElementNS(NS, tag); Object.keys(at).forEach((k) => e.setAttribute(k, at[k])); if (at['data-hd'] || at['data-nh'] || at['data-nd'] || at['data-rot']) e.style.pointerEvents = 'all'; return e; };
    const toRoot = (el) => { const m = svgEl.getScreenCTM().inverse().multiply(el.getScreenCTM()); return m; };
    const bboxOf = (s) => {
      const el = gd.querySelector(`[data-id="${s.id}"]`); if (!el) return null;
      try { const b = el.getBBox(), m = toRoot(el), pts = [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]].map(([x, y]) => [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]); const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) }; } catch (e) { return null; }
    };
    const renderOverlay = () => {
      gov.replaceChildren(); const u = 1 / zoom;
      if (showGrid && snap) {
        const x1 = (doc.x0 || 0) + doc.w, y1 = (doc.y0 || 0) + doc.h;
        for (let x = Math.ceil((doc.x0 || 0) / snap) * snap; x <= x1; x += snap) gov.append(ov('line', { x1: x, y1: doc.y0 || 0, x2: x, y2: y1, stroke: 'rgba(0,120,255,.18)', 'stroke-width': u }));
        for (let y = Math.ceil((doc.y0 || 0) / snap) * snap; y <= y1; y += snap) gov.append(ov('line', { x1: doc.x0 || 0, y1: y, x2: x1, y2: y, stroke: 'rgba(0,120,255,.18)', 'stroke-width': u }));
      }
      const s = cur();
      if (pen) {
        const subs = [{ closed: false, nodes: pen.nodes }]; if (pen.nodes.length > 1) gov.append(ov('path', { d: toD(subs), fill: 'none', stroke: '#e91e63', 'stroke-width': 2 * u }));
        if (pen.cursor && pen.nodes.length) { const l = pen.nodes[pen.nodes.length - 1]; gov.append(ov('path', { d: `M${l.x} ${l.y}` + (l.o ? `C${l.o[0]} ${l.o[1]} ${pen.cursor[0]} ${pen.cursor[1]} ${pen.cursor[0]} ${pen.cursor[1]}` : `L${pen.cursor[0]} ${pen.cursor[1]}`), fill: 'none', stroke: '#e91e63', 'stroke-dasharray': `${4 * u} ${3 * u}`, 'stroke-width': u * 1.5 })); }
        pen.nodes.forEach((n, i) => { gov.append(ov('rect', { x: n.x - 4 * u, y: n.y - 4 * u, width: 8 * u, height: 8 * u, fill: i === 0 ? '#e91e63' : '#fff', stroke: '#e91e63', 'stroke-width': u })); });
        return;
      }
      if (!s || s.hidden) return;
      { const ms = ids(); if (ms.length > 1) { ms.forEach((i) => { const q = find(i), bb = q && !q.hidden && bboxOf(q); if (bb) gov.append(ov('rect', { x: bb.x, y: bb.y, width: bb.w, height: bb.h, fill: 'none', stroke: '#2196f3', 'stroke-width': u, 'stroke-dasharray': `${4 * u} ${3 * u}`, 'pointer-events': 'none' })); }); if (altDown && tool === 'select') rotHandles(rotBox(ms.map(find)), u); return; } }
      const b = bboxOf(s);
      if (b) {
        gov.append(ov('rect', { x: b.x, y: b.y, width: b.w, height: b.h, fill: 'none', stroke: '#2196f3', 'stroke-width': u, 'stroke-dasharray': `${4 * u} ${3 * u}`, 'pointer-events': 'none' }));
        if (altDown && canScale(s) && tool === 'select' && !(s.t === 'path' && s.nodeMode) && !inAnim(s)) rotHandles(b, u);
        else if (canScale(s) && tool === 'select' && !(s.t === 'path' && s.nodeMode) && !inAnim(s)) {
          [['nw', 0, 0], ['n', .5, 0], ['ne', 1, 0], ['e', 1, .5], ['se', 1, 1], ['s', .5, 1], ['sw', 0, 1], ['w', 0, .5]].forEach(([k, fx, fy]) => gov.append(ov('rect', { x: b.x + b.w * fx - 4 * u, y: b.y + b.h * fy - 4 * u, width: 8 * u, height: 8 * u, fill: '#fff', stroke: '#2196f3', 'stroke-width': u, 'data-hd': k, style: 'cursor:' + (k === 'n' || k === 's' ? 'ns' : k === 'e' || k === 'w' ? 'ew' : (k === 'nw' || k === 'se' ? 'nwse' : 'nesw')) + '-resize' })));
        }
      }
      if (s.t === 'path' && tool === 'select' && !s.tr) {
        subsView(s).forEach((sub, si) => sub.nodes.forEach((n, ni) => {
          const sn = pnode && pnode.si === si && pnode.ni === ni, sm0 = pset.has(si + ',' + ni);
          [['i', n.i], ['o', n.o]].forEach(([k, hp]) => { if (!hp || !sn) return; gov.append(ov('line', { x1: n.x, y1: n.y, x2: hp[0], y2: hp[1], stroke: '#9c27b0', 'stroke-width': u }), ov('circle', { cx: hp[0], cy: hp[1], r: 4 * u, fill: '#fff', stroke: '#9c27b0', 'stroke-width': u, 'data-nh': `${si},${ni},${k}`, style: 'cursor:move' })); });
          gov.append(ov(n.sm ? 'circle' : 'rect', n.sm ? { cx: n.x, cy: n.y, r: 4.5 * u, fill: sn || sm0 ? '#2196f3' : '#fff', stroke: '#2196f3', 'stroke-width': u, 'data-nd': `${si},${ni}`, style: 'cursor:move' } : { x: n.x - 4 * u, y: n.y - 4 * u, width: 8 * u, height: 8 * u, fill: sn || sm0 ? '#2196f3' : '#fff', stroke: '#2196f3', 'stroke-width': u, 'data-nd': `${si},${ni}`, style: 'cursor:move' }));
        }));
      }
    };
    const renderCanvas = () => { applySize(); renderShapes(); renderOverlay(); };

    /* — pointer — */
    const ptOf = (e) => { const p = svgEl.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const r = p.matrixTransform(svgEl.getScreenCTM().inverse()); return [r.x, r.y]; };
    const sn = (v) => (snap ? Math.round(v / snap) * snap : v);
    const snp = (p) => [sn(p[0]), sn(p[1])];
    const setSel = (id, keepNode) => { msel.clear(); sel = id; if (!keepNode) pnode = null; pset.clear(); renderCanvas(); drawSide(); };
    const finishPen = (closed) => {
      if (!pen) return; const nodes = pen.nodes; pen = null;
      if (nodes.length >= 2) { const s = newShape('path', { subs: [{ closed: !!closed, nodes }], fill: closed ? (SH ? 'rgba(77,163,255,.35)' : '#4da3ff') : 'none' }); doc.shapes.push(s); sel = s.id; commit(); tool = 'select'; drawAll(); }
      else { drawAll(); }
    };
    /* adds a point on the outline of a path at the place nearest to p; returns the new node or null */
    const addPointAt = (s, p) => {
      let best = null;
      s.subs.forEach((sub, si) => { const N = sub.nodes, cnt = sub.closed ? N.length : N.length - 1; for (let k = 0; k < cnt; k++) { const a = N[k], b = N[(k + 1) % N.length]; if (b.a) continue; for (let st = 1; st < 24; st++) { const tt = st / 24, r = segPoint(a, b, tt), d = Math.hypot(r.pt[0] - p[0], r.pt[1] - p[1]); if (!best || d < best.d) best = { d, si, k, tt, r, a, b }; } } });
      if (!best || best.d > 14 / zoom) return null;
      const { si, k, r, a, b } = best, N = s.subs[si].nodes; const straight = !a.o && !b.i;
      const nn = { x: r.pt[0], y: r.pt[1], i: straight ? null : r.r0, o: straight ? null : r.r1, a: null, sm: !straight };
      if (!straight) { a.o = r.q0; b.i = r.q2; }
      N.splice(k + 1, 0, nn); pnode = { si, ni: k + 1 }; pset.clear(); pset.add(si + ',' + (k + 1)); return nn;
    };
    /* a rectangle, an ellipse or a line becomes an ordinary path so that its points can be edited */
    /* common box of the shapes that can be rotated; rotation handles in its corners (shown while Alt is held) */
    const rotOk = (q) => q && !q.hidden && canScale(q) && !inAnim(q);
    const rotBox = (list) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, n = 0; list.forEach((q) => { const bb = rotOk(q) && bboxOf(q); if (!bb) return; n++; x0 = Math.min(x0, bb.x); y0 = Math.min(y0, bb.y); x1 = Math.max(x1, bb.x + bb.w); y1 = Math.max(y1, bb.y + bb.h); }); return n ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : null; };
    const rotHandles = (b, u) => {
      if (!b) return;
      gov.append(ov('rect', { x: b.x, y: b.y, width: b.w, height: b.h, fill: 'none', stroke: '#ff4081', 'stroke-width': u, 'stroke-dasharray': `${4 * u} ${3 * u}`, 'pointer-events': 'none' }));
      [['nw', 0, 0], ['ne', 1, 0], ['se', 1, 1], ['sw', 0, 1]].forEach(([k, fx, fy]) => {
        const cx = b.x + b.w * fx, cy = b.y + b.h * fy;
        gov.append(ov('circle', { cx, cy, r: 9 * u, fill: '#fff', stroke: '#ff4081', 'stroke-width': 1.5 * u, 'data-rot': k, style: 'cursor:grab' }),
          ov('path', { d: 'M12 6V2L7 7l5 5V8c3.3 0 6 2.7 6 6s-2.7 6-6 6-6-2.7-6-6H4c0 4.4 3.6 8 8 8s8-3.6 8-8-3.6-8-8-8z', fill: '#ff4081', transform: `translate(${cx - 6 * u} ${cy - 6.5 * u}) scale(${u * 0.5})`, 'pointer-events': 'none' }));
      });
    };
    const toPathShape = (s) => {
      if (!s || s.t === 'path' || s.t === 'raw') return !!s && s.t === 'path';
      const d = docToD({ shapes: [Object.assign({}, s, { hidden: false })] }).d; if (!d) return false;
      const subs = parsePath(d); if (!subs || !subs.length) return false;
      ['x', 'y', 'w', 'h', 'rx', 'ry', 'cx', 'cy', 'x1', 'y1', 'x2', 'y2'].forEach((k) => delete s[k]);
      s.t = 'path'; s.subs = subs; if (s.fill === 'none' && subs[0].closed) s.fill = SH ? 'rgba(77,163,255,.35)' : '#4da3ff'; return true;
    };
    const onDown = (e) => {
      if (e.button) return;
      if (tplay) { tplay = false; cancelAnimationFrame(raf); drawTl(); } const t = e.target, p = ptOf(e);
      if (tool === 'pen') {
        e.preventDefault(); const [x, y] = snp(p);
        if (!pen) pen = { nodes: [], cursor: null };
        if (pen.nodes.length >= 2 && Math.hypot(x - pen.nodes[0].x, y - pen.nodes[0].y) < 8 / zoom) { finishPen(true); return; }
        const n = { x, y, i: null, o: null, a: null, sm: false }; pen.nodes.push(n); drag = { k: 'pen', n, x, y }; svgEl.setPointerCapture(e.pointerId); renderOverlay(); drawSide(); return;
      }
      if (tool === 'rect' || tool === 'ellipse' || tool === 'line') { e.preventDefault(); const q = snp(p); drag = { k: 'new', t: tool, a: q, s: null }; svgEl.setPointerCapture(e.pointerId); return; }
      /* select tool */
      if (t.dataset && t.dataset.rot) {
        const list = ids().map(find).filter(rotOk), bb = rotBox(list); if (!bb) return;
        list.forEach((q) => { if (q.t !== 'path') toPathShape(q); });
        const c = [bb.x + bb.w / 2, bb.y + bb.h / 2];
        drag = { k: 'rot', c, a0: Math.atan2(p[1] - c[1], p[0] - c[0]), snaps: list.filter((q) => q.t === 'path').map((q) => ({ id: q.id, snap: clone(q) })) };
        svgEl.setPointerCapture(e.pointerId); e.preventDefault(); return;
      }
      if (t.dataset && t.dataset.hd) { const s = cur(), b = bboxOf(s); drag = { k: 'size', h: t.dataset.hd, b, a: p, snapshot: clone(s) }; svgEl.setPointerCapture(e.pointerId); e.preventDefault(); return; }
      if (t.dataset && t.dataset.nh) { const [si, ni, k] = t.dataset.nh.split(','); drag = { k: 'handle', si: +si, ni: +ni, h: k }; svgEl.setPointerCapture(e.pointerId); e.preventDefault(); return; }
      if (t.dataset && t.dataset.nd && e.altKey) { const [si, ni] = t.dataset.nd.split(',').map(Number); pnode = { si, ni }; pset.clear(); pset.add(si + ',' + ni); drag = { k: 'pull', si, ni, moved: false }; svgEl.setPointerCapture(e.pointerId); e.preventDefault(); renderOverlay(); drawSide(); return; }
      if (e.altKey && cur() && cur().t === 'path' && !(cur().tl && cur().tl.morph)) { const s0 = cur(), hit0 = t.closest && t.closest('[data-id]'); if (hit0 && hit0.getAttribute('data-id') === s0.id) { const nn = addPointAt(s0, p); if (nn) { const si = pnode.si, ni = pnode.ni; drag = { k: 'pull', si, ni, moved: false }; svgEl.setPointerCapture(e.pointerId); e.preventDefault(); renderCanvas(); drawSide(); return; } } }
      if (t.dataset && t.dataset.nd) { const [si, ni] = t.dataset.nd.split(',').map(Number), key0 = si + ',' + ni; if (e.shiftKey) { if (pset.has(key0)) { pset.delete(key0); if (pnode && pnode.si === si && pnode.ni === ni) pnode = null; } else { pset.add(key0); pnode = { si, ni }; } renderOverlay(); drawSide(); e.preventDefault(); return; } pnode = { si, ni }; if (!pset.has(key0)) { pset.clear(); pset.add(key0); } drag = { k: 'node', si, ni, moved: false }; svgEl.setPointerCapture(e.pointerId); e.preventDefault(); renderOverlay(); drawSide(); return; }
      const hit = t.closest ? t.closest('[data-id]') : null;
      if (hit && gd.contains(hit)) { const id = hit.getAttribute('data-id');
        if (e.shiftKey || e.ctrlKey || e.metaKey) { if (!msel.has(sel)) { msel.clear(); if (sel) msel.add(sel); } if (msel.has(id) && msel.size > 1) { msel.delete(id); if (sel === id) sel = [...msel][msel.size - 1]; } else { msel.add(id); sel = id; } pnode = null; pset.clear(); renderOverlay(); drawSide(); e.preventDefault(); return; }
        if (!(msel.size > 1 && msel.has(id))) { msel.clear(); msel.add(id); }
        if (sel !== id) { sel = id; pnode = null; pset.clear(); drawSide(); } drag = { k: 'move', a: snp(p), last: snp(p), moved: false }; { const ss = find(id); if (ss && inAnim(ss)) { drag.lt = locT(ss); drag.o0 = { tx: evT(ss, 'tx', 0), ty: evT(ss, 'ty', 0) }; } } svgEl.setPointerCapture(e.pointerId); e.preventDefault(); renderOverlay(); return; }
      { const sp = cur(); if (sp && sp.t === 'path' && !sp.tr && !(sp.tl && sp.tl.morph && animMode)) { drag = { k: 'marq', a: p, b: p, add: e.shiftKey }; svgEl.setPointerCapture(e.pointerId); e.preventDefault(); return; } }
      if (tool === 'select') { drag = { k: 'marqS', a: p, b: p, add: e.shiftKey || e.ctrlKey || e.metaKey }; svgEl.setPointerCapture(e.pointerId); e.preventDefault(); return; }
      sel = null; msel.clear(); pnode = null; pset.clear(); renderOverlay(); drawSide();
    };
    const onMove = (e) => {
      const p = ptOf(e);
      if (pen && !drag) { pen.cursor = snp(p); renderOverlay(); return; }
      if (!drag) return;
      if (drag.k === 'marq' || drag.k === 'marqS') { drag.b = p; renderOverlay(); const u = 1 / zoom; gov.append(ov('rect', { x: Math.min(drag.a[0], p[0]), y: Math.min(drag.a[1], p[1]), width: Math.abs(p[0] - drag.a[0]), height: Math.abs(p[1] - drag.a[1]), fill: 'rgba(33,150,243,.10)', stroke: '#2196f3', 'stroke-width': u, 'stroke-dasharray': `${3 * u} ${2 * u}`, 'pointer-events': 'none' })); return; }
      if (drag.k === 'pen') { const n = drag.n; const [x, y] = [p[0], p[1]]; if (Math.hypot(x - n.x, y - n.y) > 3 / zoom) { n.o = [x, y]; n.i = [2 * n.x - x, 2 * n.y - y]; n.sm = true; } renderOverlay(); return; }
      if (drag.k === 'new') {
        const q = snp(p), a = drag.a; let s = drag.s;
        if (!s) { if (Math.hypot(q[0] - a[0], q[1] - a[1]) < 2) return; s = drag.s = tool === 'rect' ? newShape('rect', { x: a[0], y: a[1], w: 1, h: 1, rx: 0 }) : tool === 'ellipse' ? newShape('ellipse', { cx: a[0], cy: a[1], rx: 1, ry: 1 }) : newShape('line', { x1: a[0], y1: a[1], x2: q[0], y2: q[1] }); doc.shapes.push(s); sel = s.id; }
        if (s.t === 'rect') { s.x = Math.min(a[0], q[0]); s.y = Math.min(a[1], q[1]); s.w = Math.abs(q[0] - a[0]); s.h = Math.abs(q[1] - a[1]); }
        else if (s.t === 'ellipse') { s.cx = (a[0] + q[0]) / 2; s.cy = (a[1] + q[1]) / 2; s.rx = Math.abs(q[0] - a[0]) / 2; s.ry = Math.abs(q[1] - a[1]) / 2; }
        else { s.x2 = q[0]; s.y2 = q[1]; }
        renderCanvas(); return;
      }
      if (drag.k === 'rot') {
        let a = (Math.atan2(p[1] - drag.c[1], p[0] - drag.c[0]) - drag.a0) * 180 / Math.PI; if (e.shiftKey) a = Math.round(a / 15) * 15;
        const r = a * Math.PI / 180, co = Math.cos(r), si = Math.sin(r), [cx, cy] = drag.c;
        drag.snaps.forEach(({ id, snap }) => { const q = find(id); if (!q) return; const o = clone(snap); Object.keys(q).forEach((k) => delete q[k]); Object.assign(q, o);
          mapShape(q, (x, y) => [R2(cx + (x - cx) * co - (y - cy) * si), R2(cy + (x - cx) * si + (y - cy) * co)], 1, 1);
          q.subs.forEach((sub) => sub.nodes.forEach((n) => { if (n.a) n.a.rot = R2(((n.a.rot || 0) + a) % 360); })); });
        drag.moved = true; renderCanvas(); return;
      }
      const s = cur(); if (!s) return;
      if (drag.k === 'move' && drag.o0) { const q = snp(p); setKey(s, 'tx', drag.lt, drag.o0.tx + q[0] - drag.a[0]); setKey(s, 'ty', drag.lt, drag.o0.ty + q[1] - drag.a[1]); drag.moved = true; renderCanvas(); return; }
      if (drag.k === 'move') { const q = snp(p), dx = q[0] - drag.last[0], dy = q[1] - drag.last[1]; if (dx || dy) { ids().forEach((i) => { const q2 = find(i); if (q2) moveShape(q2, dx, dy); }); drag.last = q; drag.moved = true; renderCanvas(); } return; }
      if (drag.k === 'size') {
        const b = drag.b, hd = drag.h; let x0 = b.x, y0 = b.y, x1 = b.x + b.w, y1 = b.y + b.h; const q = snp(p);
        if (hd.includes('w')) x0 = Math.min(q[0], x1 - 0.5); if (hd.includes('e')) x1 = Math.max(q[0], x0 + 0.5); if (hd.includes('n')) y0 = Math.min(q[1], y1 - 0.5); if (hd.includes('s')) y1 = Math.max(q[1], y0 + 0.5);
        const cen = e.ctrlKey || e.metaKey, ccx = b.x + b.w / 2, ccy = b.y + b.h / 2;
        if (cen) { /* Ctrl: from the center (both sides move) */
          if (hd.includes('w')) x1 = 2 * ccx - x0; else if (hd.includes('e')) x0 = 2 * ccx - x1;
          if (hd.includes('n')) y1 = 2 * ccy - y0; else if (hd.includes('s')) y0 = 2 * ccy - y1;
        }
        if (e.shiftKey && b.w > 0 && b.h > 0) { /* Shift: keep the proportions */
          const hz = hd.includes('w') || hd.includes('e'), vt = hd.includes('n') || hd.includes('s'), kx = (x1 - x0) / b.w, ky = (y1 - y0) / b.h, k = hz && vt ? (Math.abs(kx - 1) >= Math.abs(ky - 1) ? kx : ky) : hz ? kx : ky, nw = b.w * k, nh = b.h * k;
          if (cen) { x0 = ccx - nw / 2; x1 = ccx + nw / 2; y0 = ccy - nh / 2; y1 = ccy + nh / 2; }
          else { if (hd.includes('w')) x0 = b.x + b.w - nw; else x1 = b.x + nw; if (hd.includes('n')) y0 = b.y + b.h - nh; else y1 = b.y + nh; }
        }
        const sx = b.w ? (x1 - x0) / b.w : 1, sy = b.h ? (y1 - y0) / b.h : 1; const o = clone(drag.snapshot); Object.keys(s).forEach((k) => delete s[k]); Object.assign(s, o);
        mapShape(s, (x, y) => [x0 + (x - b.x) * sx, y0 + (y - b.y) * sy], sx, sy); renderCanvas(); return;
      }
      if (s.t !== 'path') return;
      if (drag.k === 'pull') { const n = subsEdit(s)[drag.si].nodes[drag.ni]; if (Math.hypot(p[0] - n.x, p[1] - n.y) > 3 / zoom) { n.o = [p[0], p[1]]; n.i = [2 * n.x - p[0], 2 * n.y - p[1]]; n.sm = true; n.a = null; drag.moved = true; renderCanvas(); } return; }
      if (drag.k === 'node') { const SU = subsEdit(s), n = SU[drag.si].nodes[drag.ni], q = snp(p), dx = q[0] - n.x, dy = q[1] - n.y; if (dx || dy) { const keys = pset.size ? [...pset] : [drag.si + ',' + drag.ni]; keys.forEach((kk) => { const [a, b] = kk.split(',').map(Number), m = SU[a] && SU[a].nodes[b]; if (!m) return; m.x += dx; m.y += dy; if (m.i) m.i = [m.i[0] + dx, m.i[1] + dy]; if (m.o) m.o = [m.o[0] + dx, m.o[1] + dy]; }); drag.moved = true; renderCanvas(); } return; }
      if (drag.k === 'handle') {
        const n = subsEdit(s)[drag.si].nodes[drag.ni], k = drag.h, o = k === 'i' ? 'o' : 'i'; n[k] = [p[0], p[1]];
        if (n.sm && n[o] && !e.altKey) { const len = Math.hypot(n[o][0] - n.x, n[o][1] - n.y), dx = n.x - p[0], dy = n.y - p[1], l = Math.hypot(dx, dy) || 1; n[o] = [n.x + dx / l * len, n.y + dy / l * len]; }
        renderCanvas();
      }
    };
    const onUp = (e) => {
      const d = drag; drag = null; try { svgEl.releasePointerCapture(e.pointerId); } catch (er) { /* */ }
      if (!d) return;
      if (d.k === 'marqS') {
        const x0 = Math.min(d.a[0], d.b[0]), x1 = Math.max(d.a[0], d.b[0]), y0 = Math.min(d.a[1], d.b[1]), y1 = Math.max(d.a[1], d.b[1]);
        if (Math.hypot(d.b[0] - d.a[0], d.b[1] - d.a[1]) < 4 / zoom) { sel = null; msel.clear(); pnode = null; pset.clear(); renderOverlay(); drawSide(); return; }
        const was = d.add ? ids() : [], hit = doc.shapes.filter((q) => { if (q.hidden) return false; const bb = bboxOf(q); return bb && bb.x <= x1 && bb.x + bb.w >= x0 && bb.y <= y1 && bb.y + bb.h >= y0; }).map((q) => q.id);
        msel.clear(); [...was, ...hit].forEach((i) => msel.add(i)); sel = msel.size ? [...msel][msel.size - 1] : null; pnode = null; pset.clear(); renderOverlay(); drawSide(); return;
      }
      if (d.k === 'marq') {
        const s = cur(), x0 = Math.min(d.a[0], d.b[0]), x1 = Math.max(d.a[0], d.b[0]), y0 = Math.min(d.a[1], d.b[1]), y1 = Math.max(d.a[1], d.b[1]);
        if (Math.hypot(d.b[0] - d.a[0], d.b[1] - d.a[1]) < 4 / zoom) { sel = null; pnode = null; pset.clear(); renderOverlay(); drawSide(); return; }
        if (!d.add) { pset.clear(); pnode = null; }
        if (s) subsView(s).forEach((sub, si) => sub.nodes.forEach((n, ni) => { if (n.x >= x0 && n.x <= x1 && n.y >= y0 && n.y <= y1) { pset.add(si + ',' + ni); pnode = { si, ni }; } }));
        renderOverlay(); drawSide(); return;
      }
      if (d.k === 'pen') { renderOverlay(); return; }
      if (d.k === 'new') { if (d.s) { commit(); tool = 'select'; drawAll(); } return; }
      if (d.k === 'move' && d.moved || d.k === 'rot' || d.k === 'size' || d.k === 'node' && d.moved || d.k === 'pull' || d.k === 'handle') { commit(); drawSide(); }
    };
    svgEl.addEventListener('pointerdown', onDown); svgEl.addEventListener('pointermove', onMove); svgEl.addEventListener('pointerup', onUp); svgEl.addEventListener('pointercancel', onUp);
    svgEl.addEventListener('dblclick', (e) => {
      if (pen) { e.preventDefault(); const N = pen.nodes; while (N.length > 1 && Math.hypot(N[N.length - 1].x - N[N.length - 2].x, N[N.length - 1].y - N[N.length - 2].y) < 1e-6) N.pop(); finishPen(false); return; }
      let s = cur(); if (s && (s.t === 'rect' || s.t === 'ellipse' || s.t === 'line') && !(s.tl && Object.keys(s.tl).length)) { const bb = bboxOf(s), pp = ptOf(e), m0 = 10 / zoom; if (bb && pp[0] >= bb.x - m0 && pp[0] <= bb.x + bb.w + m0 && pp[1] >= bb.y - m0 && pp[1] <= bb.y + bb.h + m0 && toPathShape(s)) { commit(); drawAll(); } }
      s = cur(); if (!s || s.t !== 'path') return; const t = e.target;
      if (s.tl && s.tl.morph) { say('Remove the shape animation (its Shape track) to add points or change corners.', true); return; }
      if (t.dataset && t.dataset.nd) { /* corner ⇄ smooth */
        const [si, ni] = t.dataset.nd.split(',').map(Number), N = s.subs[si].nodes, n = N[ni];
        if (n.sm || n.i || n.o) { n.sm = false; n.i = n.o = null; }
        else { const pv = N[ni - 1] || (s.subs[si].closed ? N[N.length - 1] : null) || n, nx = N[ni + 1] || (s.subs[si].closed ? N[0] : null) || n; let dx = nx.x - pv.x, dy = ny(nx, pv); const l = Math.hypot(dx, dy) || 1, k = Math.min(Math.hypot(nx.x - n.x, nx.y - n.y), Math.hypot(pv.x - n.x, pv.y - n.y)) / 3 || 10; dx = dx / l * k; dy = dy / l * k; n.sm = true; n.o = [n.x + dx, n.y + dy]; n.i = [n.x - dx, n.y - dy]; }
        commit(); renderCanvas(); return;
      }
      if (addPointAt(s, ptOf(e))) { commit(); renderCanvas(); drawSide(); }
    });
    const ny = (a, b) => a.y - b.y;
    /* Ctrl + wheel zooms around the mouse pointer: the point under it stays where it is */
    wrap.addEventListener('wheel', (e) => {
      if (!e.ctrlKey) return; e.preventDefault();
      const p = ptOf(e), z0 = zoom; setZoom(zoom * (e.deltaY < 0 ? 1.15 : 1 / 1.15)); if (zoom === z0) return;
      const m = svgEl.getScreenCTM(); if (!m) return; const q = svgEl.createSVGPoint(); q.x = p[0]; q.y = p[1]; const c = q.matrixTransform(m);
      wrap.scrollLeft += c.x - e.clientX; wrap.scrollTop += c.y - e.clientY;
    }, { passive: false });
    const setZoom = (z) => { zoom = Math.max(0.1, Math.min(32, z)); renderCanvas(); updBar(); };
    const fit = () => { const w = wrap.clientWidth - 56, hh = wrap.clientHeight - 56; if (w > 50 && hh > 50) zoom = Math.max(0.1, Math.min(32, Math.min(w / doc.w, hh / doc.h))); };

    /* — keyboard — */
    frame.addEventListener('keyup', (e) => { if (e.key === 'Alt' && altDown) { altDown = false; e.preventDefault(); renderOverlay(); } });
    frame.addEventListener('blur', () => { if (altDown) { altDown = false; renderOverlay(); } });
    frame.addEventListener('keydown', (e) => {
      if (e.key === 'Alt' && !altDown) { altDown = true; e.preventDefault(); renderOverlay(); }
      const tg = e.target; const typing = tg && /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName) && !(tg.type === 'color' || tg.type === 'checkbox');
      if (typing) { return; }
      const s = cur(); const k = e.key; let used = true;
      if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === 'z') { e.shiftKey ? redo() : undo(); }
      else if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === 'y') redo();
      else if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === 'd') dup();
      else if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === 'c' && s && !pen) copy();
      else if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === 'x' && s && !pen) { copy(); del(); }
      else if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === 'v' && !pen) paste();
      else if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === 'a' && !pen) { selectAll(doc.shapes.filter((q) => !q.hidden)); renderCanvas(); drawSide(); }
      else if (k === ' ' && animMode) playToggle();
      else if (k === 'Enter' && pen) finishPen(false);
      else if (k === 'Escape' && pen) { pen = null; drawAll(); }
      else if (k === 'Backspace' && pen) { pen.nodes.pop(); if (!pen.nodes.length) pen = null; renderOverlay(); }
      else if ((k === 'Delete' || k === 'Backspace') && s) { if (s.t === 'path' && pnode && s.tl && s.tl.morph) { say('Remove the shape animation (its Shape track) to delete points.', true); } else if (s.t === 'path' && pset.size) { const bySub = {}; pset.forEach((kk) => { const [a, b] = kk.split(',').map(Number); (bySub[a] = bySub[a] || []).push(b); }); let did = false; Object.keys(bySub).forEach((a) => { const N = s.subs[a] && s.subs[a].nodes; if (!N) return; bySub[a].sort((x, y) => y - x).forEach((b) => { if (N.length > 2) { N.splice(b, 1); did = true; } }); }); pnode = null; pset.clear(); if (did) { commit(); renderCanvas(); drawSide(); } else say('A path needs at least two points – press Delete again with the layer selected only.', true); } else del(); }
      else if (/^Arrow/.test(k) && s) { const st = e.shiftKey ? 10 : 1, dx = k === 'ArrowLeft' ? -st : k === 'ArrowRight' ? st : 0, dy = k === 'ArrowUp' ? -st : k === 'ArrowDown' ? st : 0; ids().forEach((i) => { const q = find(i); if (q) moveBy(q, dx, dy); }); commit(); renderCanvas(); drawSide(); }
      else if (!e.ctrlKey && !e.metaKey && { v: 1, r: 1, e: 1, l: 1, p: 1 }[k.toLowerCase()] && !pen) { tool = { v: 'select', r: 'rect', e: 'ellipse', l: 'line', p: 'pen' }[k.toLowerCase()]; drawTools(); renderOverlay(); }
      else used = false;
      if (used) { e.preventDefault(); e.stopPropagation(); }
    });
    frame.tabIndex = 0; frame.style.outline = 'none';

    /* — operations — */
    const del = () => { const s = cur(); if (!s) return; const gone = new Set(ids()); doc.shapes = doc.shapes.filter((x) => !gone.has(x.id)); sel = null; msel.clear(); pnode = null; pset.clear(); commit(); drawAll(); };
    /* copies of layers with new ids; a live boolean link (bool.to) is kept when its target is copied too, otherwise dropped */
    const makeCopies = (src, dx, dy, suffix) => {
      const map = {}, out = src.map((q) => { const c = clone(q); c.id = uid(); map[q.id] = c.id; if (suffix) c.name = q.name ? q.name + ' copy' : ''; moveShape(c, dx, dy); return c; });
      out.forEach((c) => { if (c.bool) { if (map[c.bool.to]) c.bool = Object.assign({}, c.bool, { to: map[c.bool.to] }); else delete c.bool; } });
      return out;
    };
    const selectAll = (arr) => { msel.clear(); arr.forEach((c) => msel.add(c.id)); sel = arr.length ? arr[arr.length - 1].id : null; pnode = null; pset.clear(); };
    const dup = () => {
      const src = ids().map(find).filter(Boolean); if (!src.length) return;
      const out = makeCopies(src, 8, 8, true); let at = Math.max(...src.map((q) => doc.shapes.indexOf(q))) + 1;
      out.forEach((c, i) => { doc.shapes.splice(at + i, 0, c); }); selectAll(out); commit(); drawAll();
    };
    const copy = () => { const src = ids().map(find).filter(Boolean); if (!src.length) { say('Select a layer to copy first.', true); return; } CLIP = JSON.parse(JSON.stringify(src)); CLIPN = 0; say(src.length + (src.length > 1 ? ' layers copied – paste with Ctrl+V (also in another drawing).' : ' layer copied – paste with Ctrl+V (also in another drawing).')); };
    const paste = () => {
      if (!CLIP || !CLIP.length) { say('Nothing copied yet – select a layer and press Ctrl+C.', true); return; }
      CLIPN++; const out = makeCopies(CLIP, 8 * CLIPN, 8 * CLIPN, false); out.forEach((c) => doc.shapes.push(c)); selectAll(out); commit(); drawAll();
    };
    const order = (dir) => { const s = cur(); if (!s) return; const a = doc.shapes, i = a.indexOf(s), j = dir === 'front' ? a.length - 1 : dir === 'back' ? 0 : Math.max(0, Math.min(a.length - 1, i + dir)); a.splice(i, 1); a.splice(j, 0, s); commit(); drawAll(); };
    const flip = (hz) => { const s = cur(), b = s && bboxOf(s); if (!s || !b || !canScale(s)) return; mapShape(s, (x, y) => (hz ? [2 * b.x + b.w - x, y] : [x, 2 * b.y + b.h - y]), hz ? -1 : 1, hz ? 1 : -1); commit(); renderCanvas(); };

    /* — toolbar, side panel — */
    const btn = (txt, title, fn, st) => h('button', { class: 'tb', title, style: 'padding:4px 10px;' + (st || ''), onclick: fn }, txt);
    const ibtn = (icon, title, fn, on) => h('button', { class: 'tb', title, style: 'padding:6px;display:flex;' + (on ? 'background:var(--primary-color,#03a9f4);color:#fff;border-color:var(--primary-color,#03a9f4)' : ''), onclick: fn }, h('ha-icon', { icon }));
    const drawTools = () => {
      tools.replaceChildren(...[['select', 'mdi:cursor-default-outline', 'Select / move (V)'], ['rect', 'mdi:rectangle-outline', 'Rectangle (R)'], ['ellipse', 'mdi:ellipse-outline', 'Ellipse (E)'], ['line', 'mdi:vector-line', 'Line (L)'], ['pen', 'mdi:vector-curve', 'Pen – click for a point, drag for a curve; double-click, Enter or the button below to finish; click the first point to close (P)']]
        .map(([k, ic, t]) => ibtn(ic, t, () => { if (pen && k !== 'pen') { finishPen(false); } tool = k; drawTools(); renderOverlay(); drawSide(); }, tool === k)));
    };
    const updBar = () => { bar.textContent = msg || `${doc.w} × ${doc.h} · zoom ${Math.round(zoom * 100)} % · ${doc.shapes.length} shape${doc.shapes.length === 1 ? '' : 's'}` + (pen ? ' · drawing a path – Enter or double-click finishes it' : ''); bar.style.color = mcls === 'err' ? 'var(--error-color,#c62828)' : 'inherit'; };
    const say = (t, err) => { msg = t; mcls = err ? 'err' : ''; updBar(); setTimeout(() => { if (msg === t) { msg = ''; mcls = ''; updBar(); } }, err ? 8000 : 3500); };
    const download = () => { const b = new Blob([toSvg(effDoc(doc, false))], { type: 'image/svg+xml' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = (fname || 'drawing.svg').replace(/(\.svg)?$/i, '.svg'); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
    const load = (d, name, keepHist) => { msel.clear(); doc = d; if (!(doc.dur > 0)) doc.dur = 2; if (doc.loop === undefined) doc.loop = true; tplay = false; tkey = null; ptime = 0; if (name != null) fname = name; sel = null; pnode = null; pset.clear(); pen = null; fit(); if (!keepHist) { hist = []; hpos = -1; } commit(); dirty = false; drawAll(); if (d.notes && d.notes.length) say('Some parts (' + [...new Set(d.notes)].join(', ') + ') were kept as they are – they can be moved, reordered and deleted, but not edited.'); };
    const importText = (txt, name) => { try { load(parseSvg(txt), name); } catch (e) { say(e.message || 'Could not read the SVG.', true); } };
    const fromLibrary = () => {
      ed._assetsDlg({ kind: 'icons', shapes: true, title: 'Pick an SVG or a shape to edit', onPick: async (url, it) => {
        if (it && it.kind === 'shapes') { /* a stored Shape: its layers (or the outline) open as a drawing */
          try {
            const r = await fetch(url + (url.includes('?') ? '&' : '?') + 't=' + Date.now()), j = await r.json(), g = j && j.shp; if (!r.ok || !g || typeof g.d !== 'string') throw new Error('This file is not a Magic Cards shape.');
            const vw = +g.vw > 0 ? +g.vw : 100, vh = +g.vh > 0 ? +g.vh : 100, L = j.look || {}, d0 = { w: vw, h: vh, x0: 0, y0: 0, bg: '', defs: '', shapes: [], dur: 2, loop: true };
            if (g.src && Array.isArray(g.src.shapes) && g.src.shapes.length) g.src.shapes.forEach((q) => d0.shapes.push(JSON.parse(JSON.stringify(q))));
            else d0.shapes.push(newShape('path', { subs: parsePath(g.d), fill: typeof L.color === 'string' && !/[<>;{}]/.test(L.color) ? L.color : '#4da3ff', stroke: '#1c3d5a', sw: 1.5, name: String(it.name).replace(/\.json$/i, '') }));
            load(d0, String(it.name).replace(/\.json$/i, ''));
          } catch (e) { say(e.message, true); }
          return;
        }
        try { const r = await fetch(url + (url.includes('?') ? '&' : '?') + 't=' + Date.now()); if (!r.ok) throw new Error('The file could not be loaded.'); const t = await r.text(); importText(t, decodeURIComponent(String(url).split('?')[0].split('/').pop())); } catch (e) { say(e.message, true); }
      } });
    };
    const fromFile = () => { const fi = h('input', { type: 'file', accept: '.svg,image/svg+xml', style: 'display:none', onchange: async () => { const f = fi.files[0]; if (f) importText(await f.text(), f.name); } }); fi.click(); };
    const pasteCode = () => {
      const ta = h('textarea', { style: 'width:100%;height:200px;font-family:monospace;font-size:12px;box-sizing:border-box', placeholder: '<svg …> … </svg>' });
      const box = h('div', { style: 'position:absolute;inset:0;z-index:5;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center' }, h('div', { style: 'width:min(640px,90%);background:var(--card-background-color,#fff);border-radius:12px;padding:14px' }, h('b', {}, 'Paste SVG code'), ta,
        h('div', { style: 'margin-top:8px;text-align:right;display:flex;gap:8px;justify-content:flex-end' }, btn('Cancel', '', () => box.remove()), btn('Import', '', () => { importText(ta.value); box.remove(); }, 'background:var(--primary-color,#03a9f4);color:#fff;border-color:transparent'))));
      frame.style.position = 'relative'; frame.append(box); ta.focus();
    };
    const copyCode = async () => { try { await navigator.clipboard.writeText(toSvg(effDoc(doc, false))); say('The SVG code was copied.'); } catch (e) { say('Copying is not allowed here – use Download instead.', true); } };
    const saveDlg = async () => {
      if (!window.MagicCardsAssets && window.__mcdAssetsLoad) await window.__mcdAssetsLoad();
      const A = window.MagicCardsAssets; if (!A || !A.upload) { say('The Assets Library is not available – use Download.', true); return; }
      const info = await A.available(hass()); if (!info) { say('The Assets Library integration is not set up – use Download.', true); return; }
      const nameIn = h('input', { type: 'text', value: A.cleanName((fname || 'drawing.svg').replace(/(\.svg)?$/i, '.svg')), style: 'width:100%;box-sizing:border-box' }), over = h('input', { type: 'checkbox', checked: !!fname }), em = h('div', { style: 'color:var(--error-color,#c62828);min-height:16px;margin-top:6px;font-size:12px' });
      const box = h('div', { style: 'position:absolute;inset:0;z-index:5;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center' }, h('div', { style: 'width:min(460px,90%);background:var(--card-background-color,#fff);border-radius:12px;padding:14px' }, h('b', {}, 'Save to the Assets Library'),
        h('div', { style: 'margin:10px 0 4px' }, 'File name'), nameIn, h('label', { style: 'display:flex;gap:6px;align-items:center;margin-top:8px' }, over, 'Overwrite a file with the same name'), em,
        h('div', { style: 'margin-top:8px;text-align:right;display:flex;gap:8px;justify-content:flex-end' }, btn('Cancel', '', () => box.remove()), btn('Save', '', async () => {
          em.textContent = ''; let n = A.cleanName(nameIn.value.trim()); if (!/\.svg$/i.test(n)) n += '.svg';
          try { const it = await A.upload(hass(), 'icons', n, new Blob([toSvg(effDoc(doc, false))], { type: 'image/svg+xml' }), over.checked); fname = it ? it.name : n; dirty = false; box.remove(); say('Saved as ' + fname); window.dispatchEvent(new Event('mcd-assets-changed')); if (opts.onSaved) opts.onSaved(it && it.url, it); }
          catch (e) { em.textContent = e.code === 'exists' ? 'A file with this name exists – tick Overwrite or change the name.' : e.message; }
        }, 'background:var(--primary-color,#03a9f4);color:#fff;border-color:transparent'))));
      frame.style.position = 'relative'; frame.append(box); nameIn.focus();
    };
    const drawTop = () => {
      const sel1 = (val, o, fn) => { const x = h('select', { style: 'padding:3px 4px;width:70px' }, o.map(([v, l]) => h('option', { value: v, selected: String(v) === String(val) }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
      const dimIn = (k) => { const i = h('input', { type: 'number', min: '1', max: '4096', value: doc[k], style: 'width:64px' }); i.addEventListener('change', () => { const v = Math.max(1, Math.min(4096, parseFloat(i.value) || doc[k])); doc[k] = v; commit(); fit(); renderCanvas(); updBar(); }); return i; };
      if (SH) {
        const sep = () => h('span', { style: 'width:1px;height:20px;background:var(--divider-color,#ccc);margin:0 4px' });
        top.replaceChildren(
          btn('Clear', 'Delete the whole drawing', () => { if (doc.shapes.length && !confirmNew) { confirmNew = true; say('Press Clear again to delete everything.', true); setTimeout(() => { confirmNew = false; }, 4000); return; } confirmNew = false; doc.shapes = []; sel = null; pen = null; commit(); drawAll(); }),
          sep(), ibtn('mdi:undo', 'Undo (Ctrl+Z)', undo), ibtn('mdi:redo', 'Redo (Ctrl+Y)', redo), sep(),
          ibtn('mdi:magnify-minus-outline', 'Zoom out', () => setZoom(zoom / 1.25)), ibtn('mdi:magnify-plus-outline', 'Zoom in (Ctrl + mouse wheel)', () => setZoom(zoom * 1.25)), btn('Fit', 'Fit to the window', () => { fit(); renderCanvas(); updBar(); }), sep(),
          btn('Merge layers', 'Merge all the layers (with Subtract / Union / Intersect) into one plain outline – you cannot edit the separate layers afterwards (Ctrl+Z takes it back)', mergeLayers),
          h('span', { style: 'font-size:12px;margin-left:6px' }, 'Snap'), sel1(snap, [[0, 'off'], [1, '1'], [2, '2'], [5, '5'], [10, '10']], (v) => { snap = +v; renderOverlay(); }),
          h('label', { style: 'display:flex;gap:4px;align-items:center;font-size:12px' }, h('input', { type: 'checkbox', checked: showGrid, onchange: (e) => { showGrid = e.target.checked; renderOverlay(); } }), 'grid'),
          underBox ? h('label', { style: 'display:flex;gap:4px;align-items:center;font-size:12px', title: 'The part of the card under the object – to trace it' }, h('input', { type: 'checkbox', checked: underOn, onchange: (e) => { underOn = e.target.checked; applySize(); } }), 'card below') : null,
          underBox ? h('input', { type: 'range', min: '5', max: '100', value: underOp, style: 'width:90px', title: 'Opacity of the card below', oninput: (e) => { underOp = +e.target.value; applySize(); } }) : null,
          h('label', { style: 'display:flex;gap:4px;align-items:center;font-size:12px', title: 'Thickness of the outline of the drawing – only in the editor (a thin line is more precise). It does not change the shape.' }, 'outline', (() => {
            const cur0 = DEF_SW != null ? DEF_SW : (doc.shapes[0] ? doc.shapes[0].sw : 2), i = h('input', { type: 'number', min: '0', step: '0.1', value: String(R2(cur0 == null ? 2 : cur0)), style: 'width:58px' });
            i.addEventListener('change', () => { const v = Math.max(0, parseFloat(i.value) || 0); DEF_SW = v; try { localStorage.setItem('mcd-shape-sw', String(v)); } catch (e) { /* */ } doc.shapes.forEach((q) => { if (q.t !== 'raw') q.sw = v; }); commit(); renderCanvas(); });
            return i; })()),
          h('span', { style: 'flex:1' }),
          btn('Apply to the shape', 'Use this drawing as the outline of the Shape object', applyShape, 'background:var(--primary-color,#03a9f4);color:#fff;border-color:transparent'),
          h('button', { class: 'tb', title: 'Close without applying', style: 'padding:4px 10px', onclick: () => closeAsk() }, '✕'));
        return;
      }
      top.replaceChildren(
        btn('New', 'Start a new drawing', () => { if (dirty && !confirmNew) { confirmNew = true; say('There are unsaved changes – press New again to discard them.', true); setTimeout(() => { confirmNew = false; }, 4000); return; } confirmNew = false; load(blank(), ''); }),
        btn('Import ▾', 'Edit an existing SVG', (e) => { const m = h('div', { style: 'position:absolute;z-index:4;background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#ccc);border-radius:8px;box-shadow:0 4px 16px rgba(0,0,0,.25);padding:4px;display:flex;flex-direction:column;min-width:190px' }, btn('From the library…', '', () => { m.remove(); fromLibrary(); }, 'border:0;text-align:left'), btn('From a file…', '', () => { m.remove(); fromFile(); }, 'border:0;text-align:left'), btn('Paste SVG code…', '', () => { m.remove(); pasteCode(); }, 'border:0;text-align:left')); const r = e.target.getBoundingClientRect(), fr = frame.getBoundingClientRect(); frame.style.position = 'relative'; m.style.left = (r.left - fr.left) + 'px'; m.style.top = (r.bottom - fr.top + 2) + 'px'; frame.append(m); const away = (ev) => { if (!m.contains(ev.target)) { m.remove(); frame.removeEventListener('pointerdown', away, true); } }; setTimeout(() => frame.addEventListener('pointerdown', away, true), 0); }),
        h('span', { style: 'width:1px;height:20px;background:var(--divider-color,#ccc);margin:0 4px' }),
        ibtn('mdi:undo', 'Undo (Ctrl+Z)', undo), ibtn('mdi:redo', 'Redo (Ctrl+Y)', redo),
        h('span', { style: 'width:1px;height:20px;background:var(--divider-color,#ccc);margin:0 4px' }),
        ibtn('mdi:magnify-minus-outline', 'Zoom out', () => setZoom(zoom / 1.25)), ibtn('mdi:magnify-plus-outline', 'Zoom in (Ctrl + mouse wheel)', () => setZoom(zoom * 1.25)), btn('Fit', 'Fit to the window', () => { fit(); renderCanvas(); updBar(); }),
        h('span', { style: 'font-size:12px;margin-left:6px' }, 'Size'), dimIn('w'), '×', dimIn('h'),
        h('span', { style: 'font-size:12px;margin-left:6px' }, 'Snap'), sel1(snap, [[0, 'off'], [1, '1'], [2, '2'], [5, '5'], [10, '10']], (v) => { snap = +v; renderOverlay(); }),
        h('label', { style: 'display:flex;gap:4px;align-items:center;font-size:12px' }, h('input', { type: 'checkbox', checked: showGrid, onchange: (e) => { showGrid = e.target.checked; renderOverlay(); } }), 'grid'),
        h('label', { style: 'display:flex;gap:4px;align-items:center;font-size:12px', title: 'Preview the ready-made effects' }, h('input', { type: 'checkbox', checked: play, onchange: (e) => { play = e.target.checked; renderShapes(); } }), 'play'),
        btn('Timeline', 'Keyframe animation: move things at different times and the editor remembers it', toggleTl, animMode ? 'background:var(--primary-color,#03a9f4);color:#fff;border-color:transparent' : ''),
        h('span', { style: 'flex:1' }),
        btn('Copy code', 'Copy the SVG code', copyCode), btn('Download', 'Download as an .svg file', download), btn('Save to library…', 'Save into the Assets Library', saveDlg, 'background:var(--primary-color,#03a9f4);color:#fff;border-color:transparent'),
        h('button', { class: 'tb', title: 'Close', style: 'padding:4px 10px', onclick: () => closeAsk() }, '✕'));
    };
    let confirmNew = false, confirmClose = false;
    /* merges all the layers (including the live Subtract / Union / Intersect) into one plain outline */
    const mergeLayers = () => {
      const r = docToD(doc);
      if (!r.d || !doc.shapes.length) { say('There is nothing to merge.', true); return; }
      if (doc.shapes.length === 1 && doc.shapes[0].t === 'path' && !doc.shapes[0].bool) { say('There is only one layer already.', true); return; }
      const sh = newShape('path', { subs: parsePath(r.d), fill: 'rgba(77,163,255,.7)', stroke: '#1c3d5a', sw: 1.5, name: 'Shape' });
      doc.shapes = [sh]; sel = sh.id; msel.clear(); pnode = null; pset.clear(); commit(); drawAll(); say('The layers were merged into one outline (Ctrl+Z takes it back).');
    };
    const applyShape = () => {
      const r = docToD(doc);
      if (!r.d) { say('Draw the shape first.', true); return; }
      SH.onApply(r.d, R2(doc.w), R2(doc.h), { shapes: JSON.parse(JSON.stringify(doc.shapes)) }); dirty = false; tplay = false; M.close();
    };
    const closeAsk = () => { if (dirty && !confirmClose) { confirmClose = true; say('There are unsaved changes – press ✕ again to close without saving.', true); setTimeout(() => { confirmClose = false; }, 4000); return; } M.close(); };
    const colorHex = (c) => { try { const cv = document.createElement('canvas').getContext('2d'); cv.fillStyle = '#000'; cv.fillStyle = c; const v = cv.fillStyle; return /^#[0-9a-f]{6}$/i.test(v) ? v : '#000000'; } catch (e) { return '#000000'; } };
    const drawSide0 = () => {
      const s = cur(); const sv = s && animMode && hasTl(s) ? evalAt(doc, s, ptime).s2 : s; const rows = []; if (ids().length > 1) rows.push(h('div', { style: 'font-size:12px;margin:4px 0 8px;padding:6px 8px;border-radius:6px;background:color-mix(in srgb,var(--primary-color,#03a9f4) 12%,transparent)' }, ids().length + ' layers selected – drag one to move them all (or use the arrow keys), Delete removes them. Shift / Ctrl + click adds or removes a layer, dragging a rectangle on the empty canvas selects the layers it touches. The settings below belong to the last selected layer.'));
      const sec = (t) => h('div', { style: 'font-weight:600;margin:12px 0 6px;color:var(--secondary-text-color,#666);text-transform:uppercase;font-size:11px;letter-spacing:.5px' }, t);
      const field = (lab, el) => h('label', { style: 'display:flex;flex-direction:column;gap:2px;margin:4px 0;font-size:12px' }, lab, el);
      const numIn = (v, fn, o) => { const i = h('input', Object.assign({ type: 'number', value: v === undefined || v === '' ? '' : R2(+v), style: 'width:100%;box-sizing:border-box' }, o || {})); i.addEventListener('change', () => fn(i.value === '' ? '' : parseFloat(i.value))); return i; };
      const txtIn = (v, fn, ph) => { const i = h('input', { type: 'text', value: v == null ? '' : v, placeholder: ph || '', style: 'width:100%;box-sizing:border-box' }); i.addEventListener('change', () => fn(i.value.trim())); return i; };
      const colorRow = (lab, key) => {
        const v = sv[key], none = v === 'none';
        const cp = h('input', { type: 'color', value: colorHex(v === 'none' || !v ? '#000000' : v), style: 'width:38px;height:28px;padding:0;border:1px solid var(--divider-color,#ccc);background:none' });
        const tx = h('input', { type: 'text', value: v == null ? '' : v, placeholder: 'none', style: 'flex:1;min-width:0' });
        cp.addEventListener('input', () => { setProp(s, key, cp.value); tx.value = cp.value; renderShapes(); renderOverlay(); }); cp.addEventListener('change', () => { commit(); });
        tx.addEventListener('change', () => { setProp(s, key, tx.value.trim()); commit(); drawAll(); });
        return field(lab, h('div', { style: 'display:flex;gap:6px;align-items:center' }, cp, tx, h('button', { class: 'tb', style: 'padding:2px 6px' + (none ? ';background:var(--primary-color,#03a9f4);color:#fff' : ''), title: 'No ' + lab.toLowerCase(), onclick: () => { setProp(s, key, none ? (key === 'fill' ? '#4da3ff' : '#1c3d5a') : 'none'); commit(); drawAll(); } }, 'none')));
      };
      /* layers */
      rows.push(sec('Layers'));
      const L = h('div', { style: 'border:1px solid var(--divider-color,#ddd);border-radius:8px;max-height:150px;overflow:auto' });
      if (!doc.shapes.length) L.append(h('div', { style: 'padding:8px;opacity:.6' }, 'Empty – pick a tool on the left and draw.'));
      doc.shapes.slice().reverse().forEach((x) => L.append(h('div', { style: 'display:flex;align-items:center;gap:4px;padding:3px 6px;cursor:pointer;' + (x.id === sel ? 'background:color-mix(in srgb,var(--primary-color,#03a9f4) 20%,transparent)' : ids().includes(x.id) ? 'background:color-mix(in srgb,var(--primary-color,#03a9f4) 10%,transparent)' : '') + (x.hidden ? ';opacity:.5' : ''), onclick: (e) => { if (pen) finishPen(false); tool = 'select'; drawTools(); if (e && (e.shiftKey || e.ctrlKey || e.metaKey)) { if (!msel.has(sel)) { msel.clear(); if (sel) msel.add(sel); } if (msel.has(x.id) && msel.size > 1) { msel.delete(x.id); if (sel === x.id) sel = [...msel][msel.size - 1]; } else { msel.add(x.id); sel = x.id; } pnode = null; pset.clear(); renderCanvas(); drawSide(); } else setSel(x.id); } },
        h('ha-icon', { icon: x.t === 'rect' ? 'mdi:rectangle-outline' : x.t === 'ellipse' ? 'mdi:ellipse-outline' : x.t === 'line' ? 'mdi:vector-line' : x.t === 'path' ? 'mdi:vector-curve' : 'mdi:shape-outline', style: '--mdc-icon-size:16px' }),
        h('span', { style: 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap' }, label(x) + (x.bool ? ' ' + ({ subtract: '−', union: '+', intersect: '∩' })[x.bool.op] : '') + (x.anim && x.anim.k || hasTl(x) ? ' ▶' : '')),
        h('ha-icon', { icon: x.hidden ? 'mdi:eye-off-outline' : 'mdi:eye-outline', style: '--mdc-icon-size:16px', title: 'Show / hide', onclick: (e) => { e.stopPropagation(); x.hidden = !x.hidden; commit(); drawAll(); } }))));
      rows.push(L);
      if (pen) rows.push(h('div', { style: 'margin:8px 0' }, btn('Finish the path', '', () => finishPen(false), 'background:var(--primary-color,#03a9f4);color:#fff;border-color:transparent'), ' ', btn('Close it', '', () => finishPen(true)), ' ', btn('Cancel', '', () => { pen = null; drawAll(); })));
      if (!s) { rows.push(sec('Page'), field('Background (empty = transparent)', txtIn(doc.bg, (v) => { doc.bg = v; commit(); renderShapes(); }, 'e.g. #ffffff')), h('div', { style: 'margin-top:10px;opacity:.7;font-size:12px;line-height:1.5' }, 'Tools: V select · R rectangle · E ellipse · L line · P pen. Drag a point for a curve, double-click a point to make it round or sharp, double-click a line of a path to add a point, Delete removes the selected point or shape. Arrow keys move the shape (Shift = 10).')); side.replaceChildren(...rows); return; }
      rows.push(sec('Shape'), field('Name', txtIn(s.name, (v) => { s.name = v; commit(); drawSide(); }, typeName[s.t])));
      if ((canScale(s) || animMode) && !s.hidden) {
        const b = bboxOf(s) || { x: 0, y: 0, w: 0, h: 0 }, szOk = canScale(s) && !inAnim(s);
        const gi = (lab, k, fn) => field(lab, numIn(b[k], (v) => { if (v === '' || isNaN(v)) return; fn(v); commit(); renderCanvas(); drawSide(); }, { step: 'any' }));
        rows.push(h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:0 8px' }, ...[gi('X', 'x', (v) => moveBy(s, v - b.x, 0)), gi('Y', 'y', (v) => moveBy(s, 0, v - b.y)),
          szOk ? gi('Width', 'w', (v) => { if (v > 0 && b.w) mapShape(s, (x, y) => [b.x + (x - b.x) * v / b.w, y], v / b.w, 1); }) : null,
          szOk ? gi('Height', 'h', (v) => { if (v > 0 && b.h) mapShape(s, (x, y) => [x, b.y + (y - b.y) * v / b.h], 1, v / b.h); }) : null].filter(Boolean)));
      } else if (s.t === 'raw' || s.tr) rows.push(h('div', { style: 'opacity:.7;font-size:12px;margin:4px 0' }, 'This part has its own transform or was imported as it is: it can be moved with the mouse or arrow keys, but not resized.'));
      if (animMode) {
        rows.push(h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:0 8px' },
          field('Rotate (°)', numIn(evT(s, 'rot', 0), (v) => { if (isNaN(v)) return; setKey(s, 'rot', locT(s), v); commit(); renderCanvas(); drawSide(); }, { step: 'any' })),
          field('Scale', numIn(evT(s, 'sc', 1), (v) => { if (isNaN(v) || v <= 0) return; setKey(s, 'sc', locT(s), v); commit(); renderCanvas(); drawSide(); }, { step: 0.05, min: 0.01 }))));
      }
      if (s.t === 'rect') rows.push(field('Corner radius', numIn(s.rx || 0, (v) => { s.rx = Math.max(0, v || 0); commit(); renderCanvas(); }, { min: 0, step: 'any' })));
      if (s.t !== 'raw' && !SH) {
        rows.push(sec('Look'), colorRow('Fill', 'fill'), colorRow('Stroke', 'stroke'));
        rows.push(h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:0 8px' }, field('Stroke width', numIn(sv.sw, (v) => { setProp(s, 'sw', Math.max(0, v || 0)); commit(); renderCanvas(); }, { min: 0, step: 'any' })), field('Opacity (0–1)', numIn(sv.op, (v) => { setProp(s, 'op', Math.max(0, Math.min(1, isNaN(v) ? 1 : v))); commit(); renderCanvas(); }, { min: 0, max: 1, step: 0.1 }))));
        const so = (val, o, fn) => { const x = h('select', { style: 'width:100%' }, o.map(([v, l]) => h('option', { value: v, selected: val === v }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
        rows.push(h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:0 8px' }, field('Line ends', so(s.cap, [['', 'default'], ['butt', 'flat'], ['round', 'round'], ['square', 'square']], (v) => { s.cap = v; commit(); renderCanvas(); })), field('Corners', so(s.join, [['', 'default'], ['miter', 'sharp'], ['round', 'round'], ['bevel', 'bevel']], (v) => { s.join = v; commit(); renderCanvas(); }))), field('Dashes (e.g. 6 4)', txtIn(s.dash, (v) => { s.dash = v; commit(); renderCanvas(); }, 'solid')));
      }
      if ((s.t === 'rect' || s.t === 'ellipse' || s.t === 'line') && !(s.tl && Object.keys(s.tl).length)) rows.push(h('div', { style: 'margin:6px 0' }, btn('Convert to a path (edit points)', 'Then the points can be moved, added (double-click the outline) and bent', () => { if (toPathShape(s)) { commit(); drawAll(); } }), h('div', { style: 'font-size:12px;opacity:.75;margin-top:4px' }, 'Double-click the outline also converts it.')));
      if (s.t !== 'raw' && !hasTl(s)) {
        const others = doc.shapes.filter((x) => x.id !== s.id && x.t !== 'raw' && !hasTl(x) && !x.bool), bl = s.bool && find(s.bool.to) ? s.bool : null;
        if (others.length || bl) {
          const setBool = (op, to) => { if (!to) delete s.bool; else s.bool = { op: op || 'subtract', to }; commit(); drawAll(); };
          const selT = h('select', { style: 'width:100%' }, h('option', { value: '' }, '— none (an ordinary layer) —'), ...others.map((x) => h('option', { value: x.id, selected: !!bl && x.id === bl.to }, label(x)))); selT.addEventListener('change', () => setBool(bl ? bl.op : 'subtract', selT.value));
          const selO = h('select', { style: 'width:100%' }, [['subtract', 'Subtract (cut this out of it)'], ['union', 'Union (add this to it)'], ['intersect', 'Intersect (keep the common part)']].map(([v, l]) => h('option', { value: v, selected: !!bl && bl.op === v }, l))); selO.addEventListener('change', () => setBool(selO.value, bl && bl.to));
          rows.push(sec('Combine with a layer (live)'), field('This layer acts on', selT), bl ? field('Operation', selO) : null,
            h('div', { style: 'font-size:12px;opacity:.75;margin:2px 0' }, bl ? 'This layer stays here (red dashed outline) and you can still move or edit it – the result is shown on the layer it acts on.' : 'Pick a layer to subtract this one from it (or add / intersect) without deleting anything.'),
            bl ? h('div', { style: 'margin:4px 0' }, btn('Merge permanently', 'Make the result one ordinary path and remove this layer', () => {
              const E = effDoc(doc, false), et = E.shapes.find((x) => x.id === bl.to), t = find(bl.to); if (!et || !t) return;
              if (et.hidden) { say('Nothing is left after this operation.', true); return; }
              GEO.forEach((k) => delete t[k]); t.t = 'path'; t.subs = et.subs; if (t.fill === 'none') t.fill = et.fill; doc.shapes = doc.shapes.filter((x) => x.id !== s.id); sel = t.id; pnode = null; pset.clear(); pset.clear(); commit(); drawAll(); say('Merged into one path.');
            })) : null);
        }
      }
      if (s.t === 'path') {
        const sub = s.subs[0]; rows.push(h('div', { style: 'margin:6px 0' }, btn(sub && sub.closed ? 'Open the path' : 'Close the path', '', () => { if (s.tl && s.tl.morph) { say('Remove the shape animation (its Shape track) first.', true); return; } s.subs.forEach((q) => { q.closed = !(sub && sub.closed); }); commit(); drawAll(); })));
        if (pset.size > 1) rows.push(h('div', { style: 'font-size:12px;opacity:.75' }, pset.size + ' points selected – drag one to move them all, Delete removes them. Shift + click adds / removes a point, dragging a rectangle on the empty canvas selects the points inside it (Shift keeps the previous selection).'));
        else if (pnode && s.subs[pnode.si]) rows.push(h('div', { style: 'font-size:12px;opacity:.75' }, 'Point selected – drag its purple handles to bend the curve (Alt = move one handle only), Delete removes it. Alt + drag on a point pulls out the curve handles; double-click the outline adds a point (Alt + drag on the outline adds one and bends it); double-click a point toggles corner / smooth.'));
      }
      /* animation */
      if (SH) { /* no animation in the shape mode */ } else if (hasTl(s)) {
        rows.push(sec('Animation'), h('div', { style: 'font-size:12px;opacity:.75;line-height:1.5;margin-bottom:6px' }, 'This shape is animated by the timeline (keyframes).'), btn('Remove timeline animation', '', () => { delete s.tl; tkey = null; commit(); drawAll(); }));
      } else if (s.t !== 'raw') {
        rows.push(sec('Animation'));
        const a = s.anim || { k: '' };
        const set = (k, v) => { s.anim = Object.assign({}, s.anim || { k: '' }); if (v === '' || v === undefined) delete s.anim[k]; else s.anim[k] = v; if (!s.anim.k) s.anim = null; commit(); renderShapes(); renderOverlay(); drawSide(); };
        rows.push(field('Effect', h('select', { style: 'width:100%', onchange: (e) => { const k = e.target.value; s.anim = k ? Object.assign({}, s.anim || {}, { k }) : null; if (s.anim) { delete s.anim.amt; if (k === 'color') s.anim.c1 = s.fill; } commit(); renderShapes(); renderOverlay(); drawSide(); } }, ANIMS.map(([v, l]) => h('option', { value: v, selected: (a.k || '') === v }, l)))));
        if (a.k) {
          const def = ANIM_DEF[a.k];
          rows.push(h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:0 8px' }, field('Duration (s)', numIn(a.dur || 2, (v) => set('dur', v > 0 ? v : 2), { min: 0.1, step: 0.1 })), field('Delay (s)', numIn(a.delay || 0, (v) => set('delay', v || ''), { min: 0, step: 0.1 }))));
          if (def[1]) rows.push(field(def[1], a.k === 'color' ? h('input', { type: 'color', value: colorHex(a.amt === undefined ? def[0] : a.amt), style: 'width:100%;height:28px', onchange: (e) => set('amt', e.target.value) }) : a.k === 'flow' ? txtIn(a.amt === undefined ? def[0] : a.amt, (v) => set('amt', v), '6 4') : numIn(a.amt === undefined ? def[0] : a.amt, (v) => set('amt', v), { step: 'any' })));
          rows.push(h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:0 8px' }, field('Speed curve', h('select', { style: 'width:100%', onchange: (e) => set('ease', e.target.value === 'linear' ? '' : e.target.value) }, [['linear', 'constant'], ['ease-in-out', 'smooth'], ['ease-in', 'slow start'], ['ease-out', 'slow end'], ['steps(6)', 'in steps']].map(([v, l]) => h('option', { value: v, selected: (a.ease || 'linear') === v }, l)))), field('Repeat (0 = forever)', numIn(a.rep || 0, (v) => set('rep', v > 0 ? v : ''), { min: 0, step: 1 }))));
          rows.push(h('label', { style: 'display:flex;gap:6px;align-items:center;margin:4px 0' }, h('input', { type: 'checkbox', checked: !!a.alt, onchange: (e) => set('alt', e.target.checked ? true : '') }), 'Go back and forth'));
          if (a.k === 'draw' || a.k === 'flow') rows.push(h('div', { style: 'font-size:12px;opacity:.7' }, 'Needs a stroke – set a stroke color and width above.'));
        }
        if (s.animRaw) rows.push(h('div', { style: 'font-size:12px;opacity:.7;margin-top:4px' }, 'This shape also has animations from the imported file (kept as they are).'));
      }
      rows.push(sec('Arrange'), h('div', { style: 'display:flex;flex-wrap:wrap;gap:6px' }, btn('To front', '', () => order('front')), btn('Up', '', () => order(1)), btn('Down', '', () => order(-1)), btn('To back', '', () => order('back')), canScale(s) ? btn('Flip ↔', '', () => flip(true)) : null, canScale(s) ? btn('Flip ↕', '', () => flip(false)) : null, btn('Duplicate', 'Ctrl+D', dup), btn('Copy', 'Ctrl+C – the layers can be pasted into another drawing or Shape', copy), btn('Paste', 'Ctrl+V', paste), btn('Delete', 'Delete', del, 'color:var(--error-color,#c62828)')));
      side.replaceChildren(...rows);
    };
    const setT = (t, redraw) => { ptime = Math.max(0, Math.min(maxT(), R3(t))); if (phEl) phEl.style.left = (ptime / maxT() * 100) + '%'; if (tLab) tLab.textContent = ptime.toFixed(2) + ' / ' + maxT().toFixed(2) + ' s'; renderShapes(); renderOverlay(); if (redraw) drawSide(); };
    const tick = (ts) => {
      if (!tplay) return;
      if (!dlg.isConnected || dlg.getClientRects().length === 0) { tplay = false; return; }
      const dt = Math.min(0.1, (ts - tlast) / 1000); tlast = ts; let t = ptime + dt; const d = maxT();
      if (t >= d) { if (doc.loop !== false) t = t % d; else { t = d; tplay = false; } }
      setT(t);
      if (tplay) raf = requestAnimationFrame(tick); else { drawSide(); }
    };
    const playToggle = () => {
      if (tplay) { tplay = false; cancelAnimationFrame(raf); drawSide(); return; }
      if (ptime >= maxT() - EPS) ptime = 0;
      tplay = true; tlast = performance.now(); raf = requestAnimationFrame(tick); drawTl();
    };
    const jump = (dir) => {
      const s = cur(), set = new Set();
      (s ? [s] : doc.shapes).forEach((x) => { if (x.tl) TRACKS.forEach(([k]) => (x.tl[k] || []).forEach((q) => set.add(R3(q.t + (x.tl.delay || 0))))); });
      const ts = [...set].sort((a, b) => a - b), n = dir > 0 ? ts.find((x) => x > ptime + EPS) : ts.slice().reverse().find((x) => x < ptime - EPS);
      if (n !== undefined) setT(n, true);
    };
    const toggleTl = () => { animMode = !animMode; if (!animMode) { tplay = false; cancelAnimationFrame(raf); ptime = 0; } drawAll(); setTimeout(() => { fit(); renderCanvas(); updBar(); }, 40); };
    const drawTl = () => {
      tlWrap.style.display = animMode ? 'flex' : 'none';
      if (!animMode) { phEl = tLab = null; return; }
      const s = cur(), d = maxT();
      if (tkey && !(s && s.tl && s.tl[tkey.k] && s.tl[tkey.k].includes(tkey.key))) tkey = null;
      const selB = (val, o, fn) => { const x = h('select', { style: 'padding:2px;width:auto;max-width:190px' }, o.map(([v, l]) => h('option', { value: v, selected: String(v) === String(val) }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
      const numB = (v, fn, o, w) => { const i = h('input', Object.assign({ type: 'number', value: v, style: `width:${w || 56}px` }, o || {})); i.addEventListener('change', () => fn(parseFloat(i.value))); return i; };
      tLab = h('span', { style: 'min-width:96px;font-variant-numeric:tabular-nums' }, ptime.toFixed(2) + ' / ' + d.toFixed(2) + ' s');
      const avail = s ? TRACKS.map((x) => x[0]).filter((k) => (s.t === 'raw' ? TF.includes(k) : (k !== 'morph' || s.t === 'path')) && !(s.tl && s.tl[k] && s.tl[k].length)) : [];
      const head = h('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:4px 10px;border-bottom:1px solid var(--divider-color,#ddd)' },
        ibtn('mdi:skip-previous', 'To the start', () => { tplay = false; cancelAnimationFrame(raf); setT(0, true); }),
        ibtn('mdi:chevron-left', 'Previous keyframe', () => jump(-1)),
        ibtn(tplay ? 'mdi:pause' : 'mdi:play', 'Play / pause (Space)', playToggle, tplay),
        ibtn('mdi:chevron-right', 'Next keyframe', () => jump(1)), tLab,
        h('span', {}, 'Length'), numB(d, (v) => { if (v > 0) { doc.dur = Math.min(60, Math.max(0.1, v)); ptime = Math.min(ptime, doc.dur); commit(); drawAll(); } }, { min: '0.1', max: '60', step: '0.1' }), 's',
        h('label', { style: 'display:flex;gap:4px;align-items:center' }, h('input', { type: 'checkbox', checked: doc.loop !== false, onchange: (e) => { doc.loop = e.target.checked; commit(); } }), 'loop'),
        s ? h('span', { style: 'margin-left:6px' }, 'Start offset') : null, s ? numB((s.tl && s.tl.delay) || 0, (v) => { if (isNaN(v)) return; s.tl = s.tl || {}; s.tl.delay = v; if (!v) delete s.tl.delay; commit(); renderCanvas(); drawSide(); }, { step: '0.05' }) : null,
        s && avail.length ? selB('', [['', '+ Add track…']].concat(avail.map((k) => [k, (TRACKS.find((x) => x[0] === k) || [])[1]])), (v) => { if (!v) return; if (locT(s) <= EPS) { say('Move the playhead to a later time first, then add the track.', true); drawTl(); return; } setKey(s, v, locT(s), baseOf(s, v)); commit(); drawAll(); }) : null,
        tkey ? h('span', { style: 'margin-left:6px' }, 'Key ' + R2(tkey.key.t) + ' s – easing after it:') : null,
        tkey ? selB(tkey.key.e || 'linear', EASES, (v) => { tkey.key.e = v; commit(); renderCanvas(); }) : null,
        tkey ? btn('Delete key', 'Remove this keyframe', () => { const ks = s.tl[tkey.k]; ks.splice(ks.indexOf(tkey.key), 1); if (!ks.length) delete s.tl[tkey.k]; tkey = null; commit(); drawAll(); }, 'color:var(--error-color,#c62828)') : null);
      const rowsT = s ? TRACKS.filter(([k]) => s.tl && s.tl[k] && s.tl[k].length) : [];
      const ruler = h('div', { style: 'height:22px;position:relative;border-bottom:1px solid var(--divider-color,#ddd);background:var(--secondary-background-color,#f5f5f5);box-sizing:border-box' });
      const step = d <= 1 ? 0.1 : d <= 3 ? 0.25 : d <= 10 ? 0.5 : 1, every = Math.max(1, Math.round(d / step / 10));
      for (let i = 0, t = 0; t <= d + 1e-9; i++, t = i * step) {
        ruler.append(h('div', { style: `position:absolute;left:${t / d * 100}%;bottom:0;height:${i % every ? 5 : 9}px;border-left:1px solid #888` }));
        if (i % every === 0) ruler.append(h('span', { style: `position:absolute;left:calc(${t / d * 100}% + 3px);top:1px;font-size:10px;opacity:.7;white-space:nowrap` }, Math.round(t * 100) / 100 + 's'));
      }
      const area = h('div', { style: 'position:relative;flex:1;min-width:0;cursor:ew-resize' }, ruler);
      const labels = h('div', { style: 'width:170px;flex:none;border-right:1px solid var(--divider-color,#ddd)' }, h('div', { style: 'height:22px;border-bottom:1px solid var(--divider-color,#ddd);box-sizing:border-box;padding:3px 6px;opacity:.6' }, s ? label(s) : ''));
      rowsT.forEach(([k, name]) => {
        const ks = s.tl[k];
        labels.append(h('div', { style: 'height:24px;display:flex;align-items:center;gap:4px;padding:0 6px;box-sizing:border-box;border-bottom:1px solid var(--divider-color,#eee)' },
          h('span', { style: 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap' }, name),
          h('button', { class: 'tb', title: 'Add a keyframe at the playhead', style: 'padding:0 5px', onclick: () => { const lt = locT(s); if (!ks.some((x) => Math.abs(x.t - lt) < EPS * 2)) { setKey(s, k, lt, valAt(s, k)); commit(); drawSide(); } } }, '◆+'),
          h('button', { class: 'tb', title: 'Remove this track', style: 'padding:0 5px', onclick: () => { delete s.tl[k]; commit(); drawAll(); } }, '✕')));
        const cell = h('div', { style: 'height:24px;position:relative;box-sizing:border-box;border-bottom:1px solid var(--divider-color,#eee)' });
        ks.forEach((key) => {
          const on = tkey && tkey.key === key;
          const dm = h('div', { title: R2(key.t) + ' s', style: `position:absolute;top:6px;left:calc(${key.t / d * 100}% - 6px);width:10px;height:10px;transform:rotate(45deg);background:${on ? '#e91e63' : '#ffb300'};border:1px solid #6d4c00;cursor:ew-resize;z-index:1` });
          dm.addEventListener('pointerdown', (e) => {
            e.stopPropagation(); e.preventDefault(); tplay = false; cancelAnimationFrame(raf); tkey = { k, key };
            const r = area.getBoundingClientRect(); let moved = false;
            const mv = (ev) => { const t = R2(Math.max(0, Math.min(d, (ev.clientX - r.left) / r.width * d))); if (ks.some((x) => x !== key && Math.abs(x.t - t) < EPS)) return; if (Math.abs(t - key.t) > EPS / 2) { key.t = t; moved = true; dm.style.left = `calc(${t / d * 100}% - 6px)`; } };
            const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); if (moved) { ks.sort((a, b) => a.t - b.t); commit(); } setT(key.t, true); };
            window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
          });
          cell.append(dm);
        });
        area.append(cell);
      });
      if (!rowsT.length) area.append(h('div', { style: 'padding:8px 10px;opacity:.7;line-height:1.5;cursor:default' }, s ? 'No keyframes yet. Move the playhead to a later time and move, rotate, scale or recolour the shape – a keyframe is recorded automatically. You can also use “+ Add track…”.' : 'Select a shape to see its keyframes.'));
      phEl = h('div', { style: `position:absolute;top:0;bottom:0;left:${ptime / d * 100}%;width:0;border-left:2px solid #e91e63;pointer-events:none;z-index:2` });
      area.append(phEl);
      area.addEventListener('pointerdown', (e) => {
        if (e.button) return; tplay = false; cancelAnimationFrame(raf);
        const r = area.getBoundingClientRect(), mv = (ev) => setT(R2(Math.max(0, Math.min(d, (ev.clientX - r.left) / r.width * d))));
        mv(e);
        const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); drawSide(); };
        window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up);
      });
      tlWrap.replaceChildren(head, h('div', { style: 'display:flex;flex:1;min-height:0;overflow-y:auto' }, labels, area));
    };
    const drawSide = () => { drawSide0(); drawTl(); };
    const drawAll = () => { drawTop(); drawTools(); renderCanvas(); drawSide(); updBar(); };

    dlg.replaceChildren(h('div', { style: 'display:flex;align-items:center;gap:8px;padding:10px 16px;border-bottom:1px solid var(--divider-color,#ddd)' }, h('ha-icon', { icon: 'mdi:vector-curve' }), h('b', { style: 'font-size:16px' }, SH ? 'Shape editor' : 'SVG editor'), h('span', { style: 'opacity:.6;font-size:12px' }, SH ? 'draw the outline with lines and curves – the color, gradient, stroke and shadow are set on the object' : 'draw, animate, import from and save to the library')), frame);
    dlg.addEventListener('keydown', (e) => e.stopPropagation());
    /* start: a file to edit, a saved draft, or a blank page */
    drawAll();
    if (SH) {
      const d0 = blank();
      if (SH.src && Array.isArray(SH.src.shapes) && SH.src.shapes.length) {
        const vw = +SH.vw > 0 ? +SH.vw : SH.w, vh = +SH.vh > 0 ? +SH.vh : SH.h;
        SH.src.shapes.forEach((q) => { const sh = JSON.parse(JSON.stringify(q)); if (vw !== SH.w || vh !== SH.h) mapShape(sh, (x, y) => [x * SH.w / vw, y * SH.h / vh], SH.w / vw, SH.h / vh); d0.shapes.push(sh); });
      } else if (SH.d) { const sh = newShape('path', { subs: parsePath(SH.d), fill: 'rgba(77,163,255,.7)', stroke: '#1c3d5a', sw: 1.5, name: 'Shape' }); const vw = +SH.vw > 0 ? +SH.vw : SH.w, vh = +SH.vh > 0 ? +SH.vh : SH.h; if (vw !== SH.w || vh !== SH.h) mapShape(sh, (x, y) => [x * SH.w / vw, y * SH.h / vh], SH.w / vw, SH.h / vh); d0.shapes.push(sh); }
      if (DEF_SW != null) d0.shapes.forEach((q) => { if (q.t !== 'raw') q.sw = DEF_SW; });
      load(d0, ''); if (d0.shapes.length) sel = d0.shapes[0].id; drawAll();
    } else if (opts.src) {
      try { const r = await fetch(opts.src + (opts.src.includes('?') ? '&' : '?') + 't=' + Date.now()); if (!r.ok) throw new Error('The file could not be loaded.'); load(parseSvg(await r.text()), opts.name || decodeURIComponent(String(opts.src).split('?')[0].split('/').pop())); } catch (e) { say(e.message, true); load(blank(), ''); }
    } else {
      let dr = null; try { dr = JSON.parse(localStorage.getItem(DRAFT) || 'null'); } catch (e) { /* */ }
      if (dr && dr.doc && Array.isArray(dr.doc.shapes) && dr.doc.shapes.length) {
        const bx = h('div', { style: 'position:absolute;left:50%;top:70px;transform:translateX(-50%);z-index:3;background:var(--card-background-color,#fff);border:1px solid var(--divider-color,#ccc);border-radius:10px;padding:10px 14px;box-shadow:0 4px 16px rgba(0,0,0,.25);display:flex;gap:10px;align-items:center' }, 'An unsaved drawing from last time was found.', btn('Restore it', '', () => { bx.remove(); load(dr.doc, dr.name || ''); dirty = true; }, 'background:var(--primary-color,#03a9f4);color:#fff;border-color:transparent'), btn('Start new', '', () => { bx.remove(); try { localStorage.removeItem(DRAFT); } catch (e) { /* */ } }));
        frame.style.position = 'relative'; frame.append(bx); load(blank(), '');
      } else load(blank(), '');
    }
    setTimeout(() => { fit(); renderCanvas(); updBar(); frame.focus(); }, 80);
  };

  /* crops a Shape to its outline: returns the outline and the layers moved so that the outline starts at (pad, pad), plus the old position of its bounding box */
  const fitShape = (shp, pad) => {
    pad = +pad || 0; const subs = parsePath(shp.d), cs = flatSubs(subs); if (!cs.length) return null;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; cs.forEach((c) => c.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }));
    const dx = pad - x0, dy = pad - y0, mv = (sh) => mapShape(sh, (x, y) => [x + dx, y + dy], 1, 1);
    const tmp = { t: 'path', subs }; mv(tmp);
    let src = null; if (shp.src && Array.isArray(shp.src.shapes)) { src = { shapes: JSON.parse(JSON.stringify(shp.src.shapes)) }; src.shapes.forEach(mv); }
    return { d: toD(tmp.subs), vw: R2(x1 - x0 + 2 * pad), vh: R2(y1 - y0 + 2 * pad), src, bx: x0, by: y0, bw: x1 - x0, bh: y1 - y0 };
  };
  window.MagicCardsSvg = { version: VERSION, open, toSvg, parseSvg, parsePath, toD, fitShape };
})();
