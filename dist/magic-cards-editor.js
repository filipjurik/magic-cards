/* magic-cards-editor (v2026.12.382) - the card editor (the magic-cards-editor element) of Magic Cards
 * Loaded by magic-cards.js only when a card is edited (not on a dashboard): it is about half of all the code.
 * NOT a standalone script: magic-cards.js runs it with a direct eval (loadEditor), so that it sees everything defined there
 * (h, walk, clone, normalize, newObj, KIND_LABEL, McdCard, ...). Keep it in the same folder as magic-cards.js. */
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
      'white-space': H('Text', 'wrapping', 'The Text object wraps long text onto the next line by default; “nowrap” keeps it on a single line (it is clipped at the edge).', 'nowrap', ['normal', 'nowrap', 'pre-line', 'pre-wrap']),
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
  const ACTIONS = ['', 'toggle', 'more-info', 'navigate', 'url', 'perform-action', 'magic-page', 'magic-tab', 'magic-live', 'magic-popup', 'magic-keypad', 'magic-lock', 'magic-state', 'magic-theme', 'none'];
    const ACTION_LBL = { '': '(none)', none: 'No action (click off)', toggle: 'Toggle', 'more-info': 'More info', navigate: 'Navigate', url: 'Open URL', 'perform-action': 'Call service', 'magic-page': 'Switch card view', 'magic-tab': 'Switch tab', 'magic-live': 'Show Camera live in…', 'magic-popup': 'Open popup', 'magic-state': 'Switch card state', 'magic-theme': 'Switch theme', 'magic-keypad': 'Keypad key', 'magic-lock': 'Lock card', none: 'None' };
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
    /* keys whose change moves / resizes something or changes the structure: such a change is sent to Home Assistant at once (see _emitOut); everything else (color, opacity, glass, text ...) is a quiet in-place update of the preview */
    const QUIET_LOUD = /^(left|top|right|bottom|width|height|transform|transform-origin|aspect-ratio|margin|padding|z-index|position|display|flex|gap|order|children|objects|kind|id|type|dir|group|tab|views|layouts|grid|columns|rows)$/;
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
      .fsprev.fsd{display:flex;flex-direction:column;height:calc(100vh - 24px)}.fsprev.fsd>*{flex:0 0 auto}.fsprev.fsd>.fslay{flex:1 1 auto;min-height:160px}
      .fslay .tree{max-height:none;overflow:visible;border:0;margin-bottom:6px}
      .fpwin{overflow:auto;border:1px solid var(--divider-color);border-radius:8px;background:repeating-conic-gradient(rgba(127,127,127,.12) 0 25%,transparent 0 50%) 0 0/16px 16px;position:relative}.fpzw{position:relative;min-width:100%}.fpstage{position:absolute;left:12px;top:12px;transform-origin:0 0}.fpcard{position:relative}
      .fslay{overflow:auto;border:1px solid var(--divider-color);border-radius:8px;padding:6px}.fsprev .canvaswrap{margin-bottom:6px}
      .fsprev{flex:0 0 46%;max-width:46%;position:sticky;top:8px;align-self:flex-start;max-height:calc(100vh - 24px);overflow:auto;border:1px solid var(--divider-color);border-radius:12px;padding:10px;background:var(--primary-background-color,#fafafa)}
      .shellmain{min-width:0}
      :host(:fullscreen){background:var(--card-background-color,#fff);overflow:auto;padding:12px;width:100%;height:100%}
      *{box-sizing:border-box}
      .modes,.tabs,.bar{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px}
      .objmenu{position:fixed;margin:0;inset:auto;padding:4px;border:1px solid var(--divider-color);border-radius:10px;background:var(--card-background-color);color:var(--primary-text-color);box-shadow:0 6px 24px rgba(0,0,0,.28);overflow:auto;min-width:200px}.objmenu:popover-open{display:flex;flex-direction:column}
      .om{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:10px;padding:7px 12px;border-radius:7px;cursor:pointer;font-size:14px;white-space:nowrap}.om:hover,.om:focus-visible{background:var(--secondary-background-color,rgba(127,127,127,.18))}.om ha-icon{--mdc-icon-size:20px;width:20px;height:20px;color:var(--secondary-text-color)}
      .addobj{display:inline-flex;align-items:center;gap:4px;font-weight:600}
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
      .pinned{position:sticky;top:0;z-index:4;background:var(--card-background-color,#fff);padding:4px 0 2px;margin-bottom:6px} /* the toolbar and the canvas stay in view while the settings below scroll */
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
      .msbox{position:absolute;outline:2px dashed #ffa726;pointer-events:none;z-index:8}.msbox .hd{pointer-events:auto;border-color:#ffa726;z-index:9}
      .hd{position:absolute;width:var(--hs,10px);height:var(--hs,10px);background:#fff;border:2px solid #42a5f5;border-radius:2px;touch-action:none}
      .canvaswrap.rotm .bx .hd.nw,.canvaswrap.rotm .bx .hd.ne,.canvaswrap.rotm .bx .hd.se,.canvaswrap.rotm .bx .hd.sw{--hs:20px;border-radius:50%;border-color:#ff4081;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='%23ff4081' d='M12 6V2L7 7l5 5V8c3.3 0 6 2.7 6 6s-2.7 6-6 6-6-2.7-6-6H4c0 4.4 3.6 8 8 8s8-3.6 8-8-3.6-8-8-8z'/%3E%3C/svg%3E") center/14px no-repeat;cursor:grab;z-index:6}
      .hd.nw{left:calc(var(--hs,10px)/-2);top:calc(var(--hs,10px)/-2);cursor:nwse-resize}.hd.n{left:calc(50% - var(--hs,10px)/2);top:calc(var(--hs,10px)/-2);cursor:ns-resize}
      .hd.ne{right:calc(var(--hs,10px)/-2);top:calc(var(--hs,10px)/-2);cursor:nesw-resize}.hd.e{right:calc(var(--hs,10px)/-2);top:calc(50% - var(--hs,10px)/2);cursor:ew-resize}
      .hd.se{right:calc(var(--hs,10px)/-2);bottom:calc(var(--hs,10px)/-2);cursor:nwse-resize}.hd.s{left:calc(50% - var(--hs,10px)/2);bottom:calc(var(--hs,10px)/-2);cursor:ns-resize}
      .hd.card{background:#ffa726;border-color:#fff;z-index:5}.hd.card.e{right:calc(var(--hs,10px)/-2 - 3px)}.hd.card.s{bottom:calc(var(--hs,10px)/-2 - 3px)}.hd.card.se{right:calc(var(--hs,10px)/-2 - 3px);bottom:calc(var(--hs,10px)/-2 - 3px)}
      .hd.sw{left:calc(var(--hs,10px)/-2);bottom:calc(var(--hs,10px)/-2);cursor:nesw-resize}.hd.w{left:calc(var(--hs,10px)/-2);top:calc(50% - var(--hs,10px)/2);cursor:ew-resize}
      .tree{border:1px solid var(--divider-color);border-radius:8px;margin-bottom:10px;max-height:200px;overflow:auto}
      .tr{display:flex;align-items:center;gap:6px;padding:5px 8px;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:pan-y;font-size:13px;--mdc-icon-size:16px;border-bottom:1px solid var(--divider-color)}
      .tr:last-child{border-bottom:0}.tr.sel,.tr.msel{background:color-mix(in srgb,var(--primary-color) 20%,transparent)}.tr.msel{box-shadow:inset 3px 0 #ffa726}.tr .nm{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .tr .eye.edh{color:var(--error-color,#db4437)}.tr .chs{width:16px;flex:none;margin-right:-2px}.tr .chv{cursor:pointer;opacity:.7;margin-right:-2px}.tr .cnt{opacity:.55;font-size:12px}.tr.dragging{opacity:.4}.tr.dropa{box-shadow:inset 0 3px 0 var(--primary-color)}.tr.dropb{box-shadow:inset 0 -3px 0 var(--primary-color)}.tr.dropi{outline:2px dashed var(--primary-color);outline-offset:-2px}
      .tr .ib{margin-left:4px;opacity:.3;--mdc-icon-size:18px;cursor:pointer}.tr:hover .ib{opacity:.7}.tr .ib.off{opacity:.12!important;cursor:default}.tr .ib.dng:hover:not(.off){color:var(--error-color,#db4437);opacity:1}.tr .eye{opacity:.7}.tr.hid{opacity:.5}.tr .cp{margin-left:auto;opacity:.3;--mdc-icon-size:18px;cursor:pointer}.tr:hover .cp{opacity:.7}.tr .lck{margin-left:4px;opacity:.3;--mdc-icon-size:18px}.tr .lck.on{opacity:.9;color:var(--warning-color,#f9a825)}.tr:hover .lck{opacity:.7}.bx.lk{pointer-events:none;cursor:default;outline-color:rgba(249,168,37,.9)}.bx.lk.lkg{pointer-events:auto}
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
        const d = this._hostDlg(); if (d) this._pvDlg = d; if (this._pvBtn) this._pvBtn.style.display = d && !this._isFs() ? '' : 'none'; if (!d || !d.shadowRoot) return false;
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
        const t0 = this._th || F.theme_base, t = (t0 === 'dark' || t0 === 'light') ? t0 : F.theme_base, hs = this._hass, th = hs && hs.themes; /* a named theme looks like its base */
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
      connectedCallback() { if (!this._actH) { this._actH = () => { window.__mcdEdT = performance.now(); }; ['keydown', 'input', 'pointerdown', 'wheel'].forEach((ev) => this.shadowRoot.addEventListener(ev, this._actH, true)); } /* animations (the liquid waves) stand still while the settings are being edited: typing stays fast */ if (!this._fsH) { this._fsH = () => { try { const fs = this._isFs(); if (fs === !!this._wasFs) return; this._wasFs = fs; this._escKeys(fs); if (fs) { this._zoomPre = this._zb(); this._iz = 1; this._zoom = this._zoomPre; this._fpI = 1; } else if (this._zoomPre != null) { this._iz = 1; this._zoom = this._zoomPre; this._zoomPre = null; } this._zoomDone = !fs; this._build(); } catch (e) { /* */ } }; } document.addEventListener('fullscreenchange', this._fsH); this._spKeys(true); this._applyPrev();
        /* open in the size the editor had last time (half / full screen) – only in the card edit window of Home Assistant */
        if (!this._pfs && !this._fsRestT) { const lv = this._fsMem(); if (lv) this._fsRestT = setTimeout(() => { this._fsRestT = 0; if (this.isConnected && !this._pfs && this._hostDlg()) this._pseudoFs(lv, true); }, 350); } if (!this._pvT) this._pvT = setTimeout(() => { this._pvT = 0; this._thPaint(); }, 400); if (!this._pvI) this._pvI = setInterval(() => { try { this._fitPrev(); this._flSync(); } catch (e) { /* */ } }, 700); }
      disconnectedCallback() { if (this._fsH) document.removeEventListener('fullscreenchange', this._fsH); clearTimeout(this._fsRestT); this._fsRestT = 0; this._pfs = false; this._escKeys(false); this._spKeys(false); if (this._fl) { try { this._fl.ro.disconnect(); this._fl.host.remove(); } catch (e) { /* */ } this._fl = null; window.removeEventListener('resize', this._flWin); } if (window.__mcEditLayOn) { window.__mcEditLayOn = false; window.__mcEditLayW = 0; window.dispatchEvent(new CustomEvent('mc-edit-lay', { detail: 0 })); } if (window.__mcEditTheme) { window.__mcEditTheme = ''; window.dispatchEvent(new CustomEvent('mc-edit-theme', { detail: '' })); } if (window.__mcEditState) { window.__mcEditState = ''; window.dispatchEvent(new CustomEvent('mc-edit-state', { detail: '' })); } if (this._pvT) { clearTimeout(this._pvT); this._pvT = 0; } if (this._pvI) { clearInterval(this._pvI); this._pvI = 0; } { const d0 = this._pvDlg, pv0 = d0 && d0.shadowRoot && d0.shadowRoot.querySelector('.content > .element-preview'); if (pv0 && pv0.firstElementChild) pv0.firstElementChild.style.removeProperty('zoom'); } const d = this._pvDlg || this._hostDlg(); const st = d && d.shadowRoot && d.shadowRoot.getElementById('mc-prev-style'); if (st) st.remove(); }
      constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this._cfg = normalize({}); this._sel = null; this._ms = new Set(); this._mode = 'card'; this._tab = 'layout';
        this._zoom = 1; this._grid = 1; this._asChild = false; this._pos = {}; this._st = '';
        this._hist = null; this._view = 'main'; this._lay = ''; this._full = null;
        try { this._dev = localStorage.getItem('mcd-dev') || ''; } catch (e) { this._dev = ''; }
        this.shadowRoot.addEventListener('keydown', numKey);
        /* speed: a drag in a color palette / on a slider updates the editor canvas live, but the heavy update of the Home Assistant preview waits until the drag pauses (300 ms) or ends (_soft, see _emitOut) */
        this.shadowRoot.addEventListener('input', (e) => { const t = e.target; if (t && (t.type === 'range' || t.type === 'color')) { this._soft = true; clearTimeout(this._softT); this._softT = setTimeout(() => { this._soft = false; }, 0); } }, true);
        this.shadowRoot.addEventListener('change', (e) => { const t = e.target; if (t && (t.type === 'range' || t.type === 'color')) setTimeout(() => { if (this._eoD || this._eoT) this._emitOut(true); }, 0); }, true);
        /* a number / text typed into a field is applied when it is committed (Enter or leaving the field): a click anywhere else first commits the field that is being edited, so nothing typed is lost */
        this._dirtyFlush = (e) => {
          if (!this.isConnected) { document.removeEventListener('pointerdown', this._dirtyFlush, true); return; }
          let a = this.shadowRoot.activeElement; while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement;
          if (a && a.__dirty && !(e.composedPath && e.composedPath().includes(a))) { a.__dirty = false; a.dispatchEvent(new Event('change', { bubbles: true })); this._emitOut(true); }
        };
        document.addEventListener('pointerdown', this._dirtyFlush, true);
        /* quiet updates (see _emitOut): a click / key OUTSIDE the editor (Save, Cancel, the Home Assistant window ...) first sends the latest config to Home Assistant */
        this._pendFlush = (e) => {
          if (!this.isConnected) { document.removeEventListener('pointerdown', this._pendFlush, true); document.removeEventListener('keydown', this._pendFlush, true); return; }
          if (this._pend && !(e.composedPath && e.composedPath().includes(this))) this._emitOut(true);
        };
        document.addEventListener('pointerdown', this._pendFlush, true); document.addEventListener('keydown', this._pendFlush, true);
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
        if (!this._normDone) { this._normDone = true; try { this._normGroups(n.objects); } catch (er) { /* a group that cannot be recomputed stays as it is */ } } /* only when the card is opened: normalizing the echo of every edit would change a group while the user types its size (the panel is redrawn, the cursor jumps out of the field) */
        if (!this._cfg0) this._cfg0 = clone(n);
        if (this._built && this._full && JSON.stringify(n) === JSON.stringify(this._full)) return;
        this._full = n;
        if (!hasViews(n) || !n.views.some((v) => v.id === this._view)) this._view = 'main';
        this._project(); this._geoSnap();
        if (this._sel && !this._find(this._sel)) this._sel = null;
        this._rec(true);
        this._build();
      }
      /* Every Free group is recomputed from its content when the card is opened in the editor: the box of the group is made to surround its objects (the objects stay exactly where they are on the card). A group whose objects lie (partly) outside its box
         - e.g. X = -316 with the objects at X = 737 - gets its origin at the content. Only plain groups: no background / border / shadow / filter, no mask, no anchors (right / bottom), no manual transform-origin, no geometry in the states of the objects, all objects in px. The saved config is not touched until the next change. */
      _normGroups(list) {
        const px = (v) => v != null && /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim()), nv = (v) => parseFloat(v);
        const VIS = /^(background|border(?!-radius)|box-shadow|backdrop-filter|-webkit-backdrop-filter|filter|mask|-webkit-mask|clip-path|outline|right|bottom|transform-origin|overflow)/;
        (list || []).forEach((g) => {
          if (!g || typeof g !== 'object') return;
          if (g.children) this._normGroups(g.children); /* the inner groups first: their boxes decide the content of this one */
          if (g.kind !== 'group' || g.hidden || (g.tab && Object.keys(g.tab).length) || (g.mask && (g.mask.use || g.mask.is)) || (g.group || {}).dir !== 'free' || !g.children || !g.children.length) return;
          const gc = g.css || {}; if (!px(gc.left) || !px(gc.top)) return;
          if (Object.keys(gc).some((k) => VIS.test(k) && String(gc[k]).trim() !== '' && !/^(none|visible|0|0px|transparent|rgba\(0, 0, 0, 0\))$/.test(String(gc[k]).trim()))) return;
          if (/"(left|top|width|height|right|bottom)"/.test(JSON.stringify(g.ostates || []))) return;
          const K = g.children.filter((c) => c && !c.hidden), A = g.children.filter(Boolean);
          if (!K.length || A.some((c) => !px((c.css || {}).left) || !px((c.css || {}).top) || (c.css || {}).right !== undefined || (c.css || {}).bottom !== undefined)) return;
          if (K.some((c) => !px((c.css || {}).width) || !px((c.css || {}).height))) return;
          /* a state of an object may set its position: left / top in px are shifted together with the object (e.g. a pressed glass: top -158px); right / bottom or a position that is not in px cannot be shifted - then the group stays as it is */
          const stGeo = (c) => [...(Array.isArray(c.ostates) ? c.ostates : []), ...Object.values(isObj(c.states) ? c.states : {})].filter((x) => x && isObj(x.css));
          if (A.some((c) => /"(left|top|right|bottom)"/.test(JSON.stringify(c.states || {})) || stGeo(c).some((x) => ['right', 'bottom'].some((k) => x.css[k] !== undefined) || ['left', 'top'].some((k) => x.css[k] !== undefined && !px(x.css[k]))))) return;
          const L = Math.min(...K.map((c) => nv(c.css.left))), T = Math.min(...K.map((c) => nv(c.css.top))), R = Math.max(...K.map((c) => nv(c.css.left) + nv(c.css.width))), B = Math.max(...K.map((c) => nv(c.css.top) + nv(c.css.height)));
          const gw = px(gc.width) ? nv(gc.width) : NaN, gh = px(gc.height) ? nv(gc.height) : NaN;
          const outside = isNaN(gw) || isNaN(gh) || L < -1 || T < -1 || R > gw + 1 || B > gh + 1;
          if (!outside || (L === 0 && T === 0 && gw === R - L && gh === B - T)) return;
          g.css.left = (nv(gc.left) + L) + 'px'; g.css.top = (nv(gc.top) + T) + 'px'; g.css.width = (R - L) + 'px'; g.css.height = (B - T) + 'px';
          A.forEach((c) => { c.css.left = (nv(c.css.left) - L) + 'px'; c.css.top = (nv(c.css.top) - T) + 'px'; stGeo(c).forEach((x) => { if (x.css.left !== undefined) x.css.left = (nv(x.css.left) - L) + 'px'; if (x.css.top !== undefined) x.css.top = (nv(x.css.top) - T) + 'px'; }); });
        });
      }      set hass(hs) {
        const first = !this._hass; this._hass = hs;
        if (this._fsCard) this._fsCard.hass = hs;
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
      _measureReal(auto) {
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
        const w = Math.round(best.r.width), hh = Math.round(best.r.height), out = [], pw0 = this._cfg.preview_width, ph0 = this._cfg.preview_height;
        if (!this._cfg.width || isRelDim(this._cfg.width)) { this._cfg.preview_width = w; out.push('width ' + w + ' px'); }
        if (isRelDim(this._cfg.height)) { this._cfg.preview_height = hh; out.push('height ' + hh + ' px'); }
        if (this._pwIn) this._pwIn.value = this._cfg.preview_width || '';
        if (this._phIn) this._phIn.value = this._cfg.preview_height || '';
        if (!auto || pw0 !== this._cfg.preview_width || ph0 !== this._cfg.preview_height) { this._changed(); this._updateStage(); }
        return 'The real card has ' + w + ' × ' + hh + ' px';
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
      /* every object put into Tabs is wrapped into its own group (a free group that fills the page): the group is the page, the object lies inside it with X / Y */
      _tabNorm() {
        let ch = false;
        const w = (list) => (list || []).forEach((o) => {
          if (o.kind === 'group' && (o.group || {}).dir === 'tabs') {
            (o.children || []).forEach((c, i) => {
              if (c.kind === 'group') return;
              const g = newObj(this._cfg, 'group');
              g.name = c.name || g.name; g.group = { dir: 'free' }; g.css = { width: '100%', height: '100%' };
              if (c.tab) { g.tab = c.tab; delete c.tab; }
              if (c.hidden) { g.hidden = true; delete c.hidden; }
              c.css = c.css || {};
              if (c.css.left == null && c.css.right == null) c.css.left = '0px';
              if (c.css.top == null && c.css.bottom == null) c.css.top = '0px';
              g.children = [c]; o.children[i] = g; ch = true;
            });
          }
          w(o.children);
        });
        w(this._cfg.objects);
        return ch;
      }
      /* document.fullscreenElement is retargeted to the outer shadow host inside Home Assistant, so ask the element itself */
      /* full screen hides the buttons of the Home Assistant window: leave the full screen and press the real button there */
      _fsDlg(kind) {
        if (this._pend) this._emitOut(true); /* HA gets the latest config (quiet updates) before Save / Cancel */
        const find = () => {
          const d = this._hostDlg(); if (!d || !d.shadowRoot) return null;
          const q = (sel, root) => [...(root || d.shadowRoot).querySelectorAll(sel)];
          const BT = 'ha-button,mwc-button,ha-progress-button,button';
          const pa = q('[slot="primaryAction"]')[0];
          const inner = pa ? (pa.matches(BT) ? [pa] : q(BT, pa)) : [];
          /* newer HA (2026): the buttons sit in <ha-dialog-footer slot="footer"> with their own slots – secondaryAction = "Show code editor" (gui-mode-button), a <ha-tooltip> and Cancel; primaryAction = Save. Only real buttons count (the tooltip has the slot too) */
          const btns = q(BT).filter((b) => !b.classList.contains('gui-mode-button') && !/gui-mode|toggle/i.test(b.className || ''));
          const bySlot = (s) => btns.filter((b) => b.getAttribute('slot') === s);
          if (kind === 'save') { const p = bySlot('primaryAction'); return p.length ? { b: p[p.length - 1], own: true } : (pa ? { b: pa, own: true } : null); }
          const s = bySlot('secondaryAction'); if (s.length) return { b: s[s.length - 1], own: true };
          /* older HA: the primary action holds both buttons (Cancel first, Save last) */
          if (inner.length > 1) return { b: inner[0], own: false };
          return null;
        };
        const press = (b) => { b.dispatchEvent(new MouseEvent('click', { bubbles: false, composed: false, cancelable: true })); }; /* not bubbling: a click handler of the wrapper (Save) must not run for Cancel */
        const off = (b) => !!(b && (b.disabled || b.hasAttribute('disabled')));
        const closeIt = () => { const c = (() => { const k0 = kind; kind = 'cancel'; const r = find(); kind = k0; return r; })(); if (c) { if (c.own) c.b.click(); else press(c.b); return; } const d = this._hostDlg(); if (d && d.closeDialog) d.closeDialog(); };
        const go = (n) => {
          const f = find();
          if (kind === 'save' && f && off(f.b)) {
            /* newer HA keeps Save disabled while there is nothing to save; a change sent just now enables it after a moment – wait a little, then just close the window (nothing is lost) */
            if ((n || 0) < 6) { setTimeout(() => go((n || 0) + 1), 150); return; }
            closeIt(); return;
          }
          if (f) { if (f.own) f.b.click(); else press(f.b); return; }
          if (kind === 'cancel') closeIt();
        };
        try { if (this._isFs()) { this._exitFs(true, true).then(() => setTimeout(go, 250), () => go()); return; } } catch (e) { /* */ }
        go();
      }
      /* Esc in the full screen: with Keyboard Lock (Chromium, secure context = https / localhost) Esc is passed to the page; without it the editor uses its own “window full screen” (_pseudoFs), where Esc never leaves the browser's full screen. Either way Esc closes an open library / helper window first, and with nothing open it leaves the full screen itself (holding Esc also works in the native one) */
      _kbOk() { return false; } /* the same two-step window full screen (Half → Full) on http and https; the browser's own full screen is not used (Esc would leave it) */
      _escKeys(on) {
        try {
          if (on) {
            if (this._kbOk() && !this._pfs) navigator.keyboard.lock(['Escape']).catch(() => {});
            if (!this._escH) { this._escH = (e) => { if (e.key !== 'Escape') return; try { if (this._isFs() && !this.shadowRoot.querySelector('dialog[open]')) { e.preventDefault(); e.stopPropagation(); this._exitFs(); } } catch (x) { /* */ } }; document.addEventListener('keydown', this._escH, true); }
          } else {
            if (navigator.keyboard && navigator.keyboard.unlock) navigator.keyboard.unlock();
            if (this._escH) { document.removeEventListener('keydown', this._escH, true); this._escH = null; }
          }
        } catch (e) { /* the browser does not support it – Esc leaves the full screen as usual */ }
      }
      /* levels without native full screen (no Keyboard Lock): 0 = normal, 1 = “half full screen” (fills the Home Assistant window), 2 = full screen (the whole browser window, in the top layer); Esc steps back one level */
      /* the last size of the editor window (0 normal, 1 half, 2 full) is remembered in this browser; the editor opens in it next time */
      _fsMem(v) { try { if (v === undefined) { const n = parseInt(localStorage.getItem('mcd-fs') || '0', 10); return n === 1 || n === 2 ? n : 0; } localStorage.setItem('mcd-fs', String(v)); } catch (e) { /* */ } return 0; }
      _pseudoFs(lv, keep) {
        lv = lv === true ? 2 : (+lv || 0); const prev = this._pfs || 0; if (lv === prev) return;
        this._pfs = lv;
        if (!keep) this._fsMem(lv); /* a change by the user is remembered; closing through Save / Cancel keeps the remembered size */
        const top = (on) => { try { if (on) { if (this.showPopover) { this.popover = 'manual'; this.showPopover(); } } else if (this.matches(':popover-open')) { this.hidePopover(); this.removeAttribute('popover'); } else this.removeAttribute('popover'); } catch (e) { /* position: fixed only */ } };
        if (!prev) this._pfsSt = this.getAttribute('style');
        if (lv === 0) { top(false); if (this._pfsSt == null) this.removeAttribute('style'); else this.setAttribute('style', this._pfsSt); }
        else {
          /* both levels are in the top layer, so the size does not depend on the Home Assistant window (which is narrow until its title is clicked) */
          const base = ';position:fixed;z-index:2147483000;max-width:none;max-height:none;margin:0;border:0;box-sizing:border-box;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);overflow:auto;padding:12px;';
          const sz = lv === 1 ? 'inset:4vh 3vw;width:auto;height:auto;border-radius:14px;box-shadow:0 0 0 100vmax rgba(0,0,0,.5);' : 'inset:0;width:100vw;height:100vh;';
          this.setAttribute('style', (this._pfsSt || '') + base + sz);
          top(true);
        }
        if (!prev !== !lv) { if (this._fsH) this._fsH(); this._escKeys(!!lv); } else this._build();
      }
      _enterFs() { if (this._kbOk()) this.requestFullscreen(); else this._pseudoFs(1); }
      _exitFs(all, keep) { if (this._pfs) { this._pseudoFs(all ? 0 : this._pfs - 1, keep); return Promise.resolve(); } return Promise.resolve(document.exitFullscreen()); }
      /* the full screen buttons of the top bar */
      _fsButtons() {
        const mk = (label, icon, title, fn) => { const b = h('button', { class: 'mode', style: 'flex:0 0 auto', title }, h('ha-icon', { icon }), label); b.addEventListener('click', () => { try { fn(); } catch (e) { /* the browser refused */ } }); return b; };
        if (this._kbOk() && !this._pfs) { const on = !!document.fullscreenElement && this._isFs();
          if (!on) return [mk('Half full screen', 'mdi:arrow-expand', 'Enlarge the editor to most of the screen (Esc steps back)', () => this._pseudoFs(1)), mk('Full screen', 'mdi:fullscreen', 'Enlarge the editor to the whole screen (Esc closes an open window first; with nothing open it leaves the full screen)', () => this._enterFs())];
          return [mk('Exit full screen', 'mdi:fullscreen-exit', 'Leave the full screen', () => this._exitFs())]; }
        if (false) { const on = this._isFs(); return [mk(on ? 'Exit full screen' : 'Full screen', on ? 'mdi:fullscreen-exit' : 'mdi:fullscreen', 'Enlarge the editor to the whole screen (Esc closes an open window first; with nothing open it leaves the full screen)', () => { if (on) this._exitFs(); else this._enterFs(); })]; }
        const lv = this._pfs || 0;
        if (lv === 0) return [mk('Half full screen', 'mdi:arrow-expand', 'Enlarge the editor to most of the screen (click again for the whole browser window)', () => this._pseudoFs(1))];
        if (lv === 1) return [mk('Full screen', 'mdi:fullscreen', 'Enlarge the editor to the whole browser window (Esc steps back)', () => this._pseudoFs(2)), mk('Normal size', 'mdi:fullscreen-exit', 'Back to the normal size', () => this._pseudoFs(0))];
        return [mk('Exit full screen', 'mdi:fullscreen-exit', 'Back to the half full screen (Esc does the same)', () => this._pseudoFs(1))];
      }
      _isFs() { if (this._pfs) return true; try { return this.matches(':fullscreen'); } catch (e) { return document.fullscreenElement === this; } }
      /* full screen: the Home Assistant preview is hidden, so the editor shows its own live preview of the card in the right column */
      /* ── full screen: functional preview window (the real card) ── */
      _fpBuild() {
        this._fpI = this._fpI || 1;
        const card = document.createElement('magic-cards');
        try { card.setConfig(clone(this._full || this._cfg)); } catch (e) { /* */ }
        if (this._hass) card.hass = this._hass;
        this._fsCard = card;
        const host = h('div', { class: 'fpcard' }, card), stage = h('div', { class: 'fpstage' }, host), zw = h('div', { class: 'fpzw' }, stage), win = h('div', { class: 'fpwin' }, zw);
        const lab = h('span', { style: 'font-weight:400;opacity:.7;margin-left:8px' }, '');
        const fit = h('button', { class: 'tb', style: 'padding:1px 8px;margin-left:8px', title: 'Fit the card to the window (reset zoom)', onclick: () => { this._fpI = 1; this._fpApply(); win.scrollLeft = 0; win.scrollTop = 0; } }, 'Fit');
        /* Live preview: off = this preview (and the preview of Home Assistant behind it) is refreshed only when the changes stop (a drag in a color palette, a slider) - for big cards; the canvas of the editor is always live */
        let live = true; try { live = localStorage.getItem('mcd-livepv') !== '0'; } catch (e) { /* */ } this._livePv = live;
        const lv = h('label', { class: 'hint', style: 'margin:0 0 0 auto;font-weight:400;display:flex;gap:4px;align-items:center;cursor:pointer', title: 'On: this preview follows every change while you drag. Off: it is refreshed only when you stop (about 0.4 s after the last change) - faster for big cards (e.g. with a vacuum map). The canvas of the editor is not affected.' },
          h('input', { type: 'checkbox', checked: live, onchange: (e) => { this._livePv = e.target.checked; try { localStorage.setItem('mcd-livepv', this._livePv ? '1' : '0'); } catch (er) { /* */ } if (this._livePv && this._eoD) this._emitOut(true); } }), 'Live preview');
        const head = h('div', { class: 'hint', style: 'margin:0 0 6px;font-weight:600;display:flex;align-items:center' }, 'Preview', lab, lv, fit);
        Object.assign(this, { _fpWin: win, _fpZw: zw, _fpStage: stage, _fpHost: host, _fpCard: card, _fpLab: lab });
        win.addEventListener('pointerenter', () => { this._fpOver = true; }); win.addEventListener('pointerleave', () => { this._fpOver = false; });
        win.addEventListener('wheel', (e) => this._fpWheel(e), { passive: false });
        win.addEventListener('pointerdown', (e) => { if (e.button === 1 || (e.button === 0 && this._fpSp)) this._fpPan(e); }, true);
        if (!this._fpKeys) {
          const typing = (e) => { const t = (e.composedPath && e.composedPath()[0]) || e.target; return !!t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable); };
          this._fpKeys = {
            d: (e) => { if (e.code !== 'Space' || !this._fpOver || !this._fpWin || typing(e)) return; e.preventDefault(); if (!this._fpSp) { this._fpSp = true; this._fpWin.style.cursor = 'grab'; } },
            u: (e) => { if (e.code !== 'Space' && e.type !== 'blur') return; this._fpSp = false; if (this._fpWin) this._fpWin.style.cursor = ''; },
          };
          document.addEventListener('keydown', this._fpKeys.d, true); document.addEventListener('keyup', this._fpKeys.u, true); window.addEventListener('blur', this._fpKeys.u);
        }
        requestAnimationFrame(() => this._fpApply());
        setTimeout(() => this._fpApply(), 250);
        return { head, win };
      }
      /* the base zoom fits the card to the width of the window (never above 100 %), the window height follows the card; Ctrl + wheel changes only the content (this._fpI) */
      _fpApply() {
        const win = this._fpWin; if (!win || !win.isConnected || !this._isFs()) return;
        const dv = DEVICES.find((x) => x[0] === this._dev && x[2]);
        const W = Math.max(this._cw0(), dv ? dv[2] : 0) || 1, H = this._autoH || this._ch0() || 1;
        const cw = win.offsetWidth - 2; if (cw < 40) return;
        const zb = Math.min(1, (cw - 24) / W), iz = this._fpI || 1, z = Math.max(0.1, Math.min(8, zb * iz));
        this._fpZ = z; this._fpZb = zb;
        this._fpZw.style.width = W * z + 24 + 'px'; this._fpZw.style.height = H * z + 24 + 'px';
        this._fpStage.style.width = W + 'px'; this._fpStage.style.height = H + 'px'; this._fpStage.style.transform = `scale(${z})`;
        this._fpHost.style.width = W + 'px'; this._fpHost.style.height = H + 'px';
        this._fpCard.style.height = isRelDim(this._cfg.height) ? '100%' : ''; this._fpCard.style.width = isRelDim(this._cfg.width) ? '100%' : '';
        win.style.height = Math.round(Math.min(H * zb + 26, Math.max(160, window.innerHeight * 0.55))) + 'px';
        if (this._fpLab) this._fpLab.textContent = Math.round(z * 100) + ' %';
      }
      _fpWheel(e) {
        if (!(e.ctrlKey || e.metaKey) || !this._fpStage) return;
        e.preventDefault();
        const win = this._fpWin, z0 = this._fpZ || 1, zb = this._fpZb || 1, sr = this._fpStage.getBoundingClientRect();
        const sx = (e.clientX - sr.left) / z0, sy = (e.clientY - sr.top) / z0;
        let iz = (this._fpI || 1) * (e.deltaY < 0 ? 1.12 : 1 / 1.12);
        iz = Math.max(0.25 / zb, Math.min(6 / zb, iz)); if (Math.abs(iz - 1) < 0.03) iz = 1;
        if (Math.abs(zb * iz - z0) < 0.0005) return;
        this._fpI = iz; this._fpApply();
        const nr = this._fpStage.getBoundingClientRect(), z1 = this._fpZ;
        win.scrollLeft += nr.left + sx * z1 - e.clientX; win.scrollTop += nr.top + sy * z1 - e.clientY;
      }
      _fpPan(e) {
        e.preventDefault(); e.stopPropagation();
        const w = this._fpWin, x0 = e.clientX, y0 = e.clientY, sl = w.scrollLeft, st = w.scrollTop;
        w.style.cursor = 'grabbing';
        const mv = (ev) => { w.scrollLeft = sl - (ev.clientX - x0); w.scrollTop = st - (ev.clientY - y0); };
        const up = () => { window.removeEventListener('pointermove', mv, true); window.removeEventListener('pointerup', up, true); window.removeEventListener('pointercancel', up, true); w.style.cursor = this._fpSp ? 'grab' : ''; };
        window.addEventListener('pointermove', mv, true); window.addEventListener('pointerup', up, true); window.addEventListener('pointercancel', up, true);
      }
      _fsPrev() {
        this._fsCard = null; this._fsLay = null;
        if (!this._isFs()) return null;
        /* the design mode: the right column holds the working preview window (the real card: hover / click work; it adapts to the card, Ctrl + wheel zooms, Space + drag moves) and under it the layers */
        if (this._mode === 'design' && this._cw) {
          this._fsLay = h('div', { class: 'fslay' });
          const pw = this._fpBuild();
          return h('div', { class: 'fsprev fsd' }, pw.head, pw.win, h('div', { class: 'hint', style: 'margin:4px 0;font-weight:600' }, 'Layers'), this._fsLay);
        }
        const card = document.createElement('magic-cards');
        try { card.setConfig(clone(this._full || this._cfg)); } catch (e) { /* */ }
        if (this._hass) card.hass = this._hass;
        this._fsCard = card;
        return h('div', { class: 'fsprev' }, h('div', { class: 'hint', style: 'margin:0 0 6px;font-weight:600' }, 'Preview'), card);
      }
      _emit() {
        this._tabNorm();
        if (this._sdSyncs) this._sdSyncs.forEach((f) => { try { f(); } catch (e) { /* */ } }); this._geoSync();
        this._full = this._mergedFull();
        this._rec();
        this._emitOut();
      }
      /* the config goes to Home Assistant (its preview re-renders the whole card) at most every 200 ms – dragging a color / slider fires dozens of changes per second; the last change is always sent */
      /* QUIET updates (2026.12.380): Home Assistant re-creates the whole preview card on every config-changed (350 - 500 ms, a ticker blinks). A change that does not move or resize anything (color, opacity, glass, text ...) is therefore NOT sent to HA: the card inside HA's preview gets the config directly (setConfig, nothing is re-created) and HA receives the latest config only when it needs it - a position / size / structure change (sent as before), a click or key outside the editor (Save, Cancel ...), the editor's own Save button (_fsDlg). The first change of a session is always sent (it enables HA's Save button). */
      _pvCard() {
        const d = this._pvDlg || this._hostDlg(); const pv = d && d.shadowRoot && d.shadowRoot.querySelector('.content > .element-preview'); if (!pv || !pv.firstElementChild) return null;
        const deep = (n, k) => { if (!n || k > 7) return null; if (n.localName === 'magic-cards') return n; const kids = [...(n.shadowRoot ? n.shadowRoot.children : []), ...n.children]; for (const c of kids) { const r = deep(c, k + 1); if (r) return r; } return null; };
        return deep(pv.firstElementChild, 0);
      }
      /* true when the change between two configs moves / resizes something or changes the structure (objects added / removed / reordered, kind, groups ...) */
      _loudDiff(a, b, key) {
        if (a === b) return false;
        if (a && b && typeof a === 'object' && typeof b === 'object') {
          if (Array.isArray(a) !== Array.isArray(b)) return true;
          if (Array.isArray(a)) { if (a.length !== b.length) return true; for (let i = 0; i < a.length; i++) if (this._loudDiff(a[i], b[i], key)) return true; return false; }
          for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
            if (a[k] === b[k]) continue;
            if (!(k in a) || !(k in b)) { if (QUIET_LOUD.test(k)) return true; continue; }
            if (this._loudDiff(a[k], b[k], k)) return true;
          }
          return false;
        }
        return QUIET_LOUD.test(key || '');
      }
      _pvQuiet() {
        const c = this._pvCard(); if (!c || !this._full) return false;
        try { c.setConfig(clone(this._full), true); } catch (e) { return false; }
        if (this._fsCard) { try { this._fsCard.setConfig(clone(this._full), true); } catch (e) { /* */ } if (this._fpWin) this._fpApply(); }
        return true;
      }
      _emitOut(now) {
        if (!now && this._sent && this._full && !(this._livePv === false && this._isFs()) && !this._loudDiff(this._sent, this._full) && this._pvCard()) {
          this._pend = true; /* HA is behind: it gets the config at the next clicks outside / Save */
          /* after the next paint (rAF + a task), not before it: the click / drag shows its result on the editor canvas first, the heavy rebuild of the preview card (~70 ms on a big card) must not delay that frame */
          if (!this._qRaf) this._qRaf = requestAnimationFrame(() => setTimeout(() => { this._qRaf = 0; if (!this._pvQuiet()) this._emitOut(true); }, 0));
          return;
        }
        const go = () => {
          this._pend = false; this._sent = clone(this._full);
          clearTimeout(this._eoT); this._eoT = 0; clearTimeout(this._eoD); this._eoD = 0; const t0 = this._eoLast = performance.now();
          /* the real cost of an update (Home Assistant re-creates the whole preview card, a big card with a vacuum map costs hundreds of ms): the next one is sent no sooner than twice that time later, so a drag in a color palette never queues updates behind each other (they used to pile up and redraw many times after the mouse stopped) */
          requestAnimationFrame(() => requestAnimationFrame(() => { const cost = performance.now() - t0; this._eoGap = Math.max(200, Math.min(900, Math.round(((this._eoGap || 200) + cost * 2) / 2))); }));
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: clone(this._full) }, bubbles: true, composed: true }));
          if (this._fsCard) { try { this._fsCard.setConfig(clone(this._full)); } catch (e) { /* */ } if (this._fpWin) this._fpApply(); }
        };
        if (now) { go(); return; }
        /* Live preview off (full screen only): wait until the changes stop */
        if ((this._livePv === false && this._isFs()) || this._soft) {
          clearTimeout(this._eoD); this._eoD = setTimeout(() => { this._eoD = 0; this._emitOut(true); }, this._soft ? 300 : 400);
          if (!this._eoFlush) this._eoFlush = () => { if (this._eoT || this._eoD) this._emitOut(true); };
          document.addEventListener('pointerdown', this._eoFlush, { capture: true, once: true }); document.addEventListener('keydown', this._eoFlush, { capture: true, once: true });
          return;
        }
        if (this._eoT) return;
        const gap = performance.now() - (this._eoLast || 0);
        if (performance.now() - (this._eoLast || 0) > 3000) this._eoGap = 200; /* a pause: the next change goes out at once again */
        const GAP = this._eoGap || 200;
        if (gap >= GAP) go(); else {
          this._eoT = setTimeout(go, GAP - gap);
          /* a click / key right after the change (e.g. Save of the Home Assistant window) first sends the waiting change */
          if (!this._eoFlush) this._eoFlush = () => { if (this._eoT || this._eoD) this._emitOut(true); };
          document.addEventListener('pointerdown', this._eoFlush, { capture: true, once: true });
          document.addEventListener('keydown', this._eoFlush, { capture: true, once: true });
        }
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
          const out = Object.assign(merged, { theme_base: b, themes: clone(F.themes || {}) });
          if (this._thIndep() && !thSame(thStrip(F), thStrip(merged))) Object.keys(out.themes).forEach((ot) => { if (ot === b || !isObj(out.themes[ot])) return; /* every other theme (light / dark / named) keeps its look */
            const newO = thFreeze(thStrip(F), thStrip(merged), thEff(F, ot)), d = thDiff(thStrip(merged), newO);
            out.themes[ot] = d === undefined ? {} : d;
          });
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
      /* asks for a theme name; null when cancelled or not usable */
      _askThemeName(msg, def, F, except) {
        let n = prompt(msg, def || ''); n = String(n || '').trim().slice(0, 30); if (!n) return null;
        if (/^(light|dark|auto|toggle|next)$/i.test(n) || (F.themes && n in F.themes && n !== except)) { alert('This name is not available. Choose another name.'); return null; }
        return n;
      }
      _dupTheme(t) {
        const F = this._mergedFull(); if (!F.theme_base) return;
        const n = this._askThemeName('Name of the copy of the theme "' + t + '":', (t === 'dark' ? 'Dark' : t === 'light' ? 'Light' : t) + ' 2', F); if (!n) return;
        const d = thDiff(thStrip(F), thStrip(thEff(F, t)));
        F.themes = F.themes || {}; F.themes[n] = d === undefined ? {} : d;
        this._full = F; this._thSet(n);
        this._project(); this._geoSnap(); this._emit(); this._build();
      }
      _renameTheme(old) {
        const F = this._mergedFull(); if (!F.themes || !isObj(F.themes[old])) return;
        const n = this._askThemeName('New name of the theme "' + old + '":', old, F, old); if (!n || n === old) return;
        const th = {}; Object.keys(F.themes).forEach((k) => { th[k === old ? n : k] = F.themes[k]; }); F.themes = th;
        let cnt = 0; /* actions "Switch theme" that pointed to the old name follow the new one */
        const fix = (o) => { if (Array.isArray(o)) o.forEach(fix); else if (isObj(o)) { if (o.action === 'magic-theme' && o.theme === old) { o.theme = n; cnt++; } Object.keys(o).forEach((k) => fix(o[k])); } };
        fix(F); if (this._full) fix(this._full);
        try { if (localStorage.getItem('mcd-theme') === old) localStorage.setItem('mcd-theme', n); } catch (e) { /* */ }
        this._full = F; if (this._th === old) this._thSet(n);
        this._project(); this._geoSnap(); this._emit(); this._build();
      }
      _addNamedTheme() {
        let n = prompt('Name of the new theme (it starts as a copy of the base theme; use the name in the "Switch theme" action):', '');
        n = String(n || '').trim().slice(0, 30); if (!n) return;
        const F = this._mergedFull();
        if (/^(light|dark|auto|toggle|next)$/i.test(n) || (F.themes && n in F.themes)) { alert('This name is not available. Choose another name.'); return; }
        if (!F.theme_base) { F.theme_base = 'light'; F.themes = {}; }
        F.themes = F.themes || {}; F.themes[n] = {};
        this._full = F; this._thSet(n);
        this._project(); this._geoSnap(); this._emit(); this._build();
      }
      _delNamedTheme(t) {
        if (!confirm('Remove the theme "' + t + '"?')) return;
        const F = this._mergedFull(); if (F.themes) delete F.themes[t];
        this._full = F; if (this._th === t) this._thSet(F.theme_base || '');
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
        const customs = Object.keys(F.themes || {}).filter((k) => k !== 'light' && k !== 'dark' && isObj(F.themes[k]));
        const dup = (n) => h('button', { class: 'tb', title: 'Duplicate the theme "' + n + '" under a new name', style: 'padding:2px 6px', onclick: () => this._dupTheme(n) }, h('ha-icon', { icon: 'mdi:content-copy' }));
        const light = h('div', { style: 'display:flex;gap:4px;align-items:center' }, (darkMade || customs.length) ? tab('light', 'Light theme') : h('button', { class: 'mode ind on', style: 'flex:1', title: 'The light theme is the base of the card' }, h('ha-icon', { icon: 'mdi:white-balance-sunny' }), 'Light theme'), dup('light'));
        const dark = darkMade
          ? h('div', { style: 'display:flex;gap:4px;align-items:center' }, tab('dark', 'Dark theme'), dup('dark'), h('button', { class: 'tb danger', title: 'Remove the dark theme', style: 'padding:2px 6px', onclick: () => this._delTheme('dark') }, h('ha-icon', { icon: 'mdi:delete' })))
          : h('button', { class: 'mode ind', title: 'Adds a dark theme to the card. If the canvas is empty, you start building the card directly in the dark theme; otherwise it starts as a copy of the light one and only the changes are stored.', onclick: () => this._addTheme('dark') }, h('ha-icon', { icon: 'mdi:plus' }), 'Dark theme');
        const alw = darkMade ? this._chk('Always dark', () => !!F.always_dark, (v) => {
          [this._full, this._cfg].forEach((x) => { if (x) { if (v) x.always_dark = true; else delete x.always_dark; } });
          this._emit();
        }) : null;
        const ind = (darkMade || customs.length) && cur === b ? this._chk('Keep the other themes unchanged', () => this._thIndep(), (v) => { try { localStorage.setItem('mcThIndep', v ? '1' : '0'); } catch (e) { /* */ } }) : null;
        if (ind) { ind.title = 'While you edit this theme, the look of the other theme stays as it is. New, deleted and reordered objects, entities and actions are still shared. Turn it off to let the other theme follow your changes wherever it has no changes of its own.'; ind.style.margin = '4px 0 0'; }
        if (alw) { alw.title = 'The card is always drawn in the dark theme, even when Home Assistant uses a light theme'; alw.style.margin = '4px 0 0'; }
        const named = customs.map((n) => h('div', { style: 'display:flex;gap:4px;align-items:center' },
          h('button', { class: 'mode ind' + (cur === n ? ' on' : ''), style: 'flex:1', title: 'Edit and show the theme "' + n + '"' + (chg(n) ? ' (has its own changes)' : ''), onclick: () => this._setTheme(n) }, h('ha-icon', { icon: 'mdi:palette' }), n, chg(n) ? h('span', { style: 'margin-left:4px' }, '•') : null),
          dup(n), h('button', { class: 'tb', title: 'Rename the theme "' + n + '"', style: 'padding:2px 6px', onclick: () => this._renameTheme(n) }, h('ha-icon', { icon: 'mdi:pencil' })),
          h('button', { class: 'tb danger', title: 'Remove the theme "' + n + '"', style: 'padding:2px 6px', onclick: () => this._delNamedTheme(n) }, h('ha-icon', { icon: 'mdi:delete' }))));
        const addN = h('button', { class: 'mode ind', title: 'Adds one more theme with your own name (a copy of the base theme, only the changes are stored). Switch between themes with the "Switch theme" action (only on the device where it is pressed).', onclick: () => this._addNamedTheme() }, h('ha-icon', { icon: 'mdi:plus' }), 'Theme');
        return h('div', { class: 'modes' }, h('span', { class: 'hint ind' }, 'CARD THEME'), light, dark, ...named, addN, ind, alw);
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
      /* Design mode: only the switch between the views that are being edited (the popup setting and the views settings - adding, removing, names, transitions - are in the Card tab) */
      _viewSwitch() {
        const C = this._cfg; if (!hasViews(C)) return null;
        const V = C.views.find((v) => v.id === this._view) || C.views[0];
        return h('div', { class: 'item vbar', style: 'margin-bottom:8px;padding:6px 12px;display:flex;flex-wrap:wrap;gap:4px;align-items:center' },
          h('ha-icon', { icon: 'mdi:view-carousel-outline', style: 'color:var(--primary-color,#03a9f4);flex:none;margin-right:4px', title: 'Views are set up in the Card tab' }),
          ...C.views.map((v) => h('button', { class: 'mode' + (v.id === V.id ? ' on' : ''), style: 'flex:0 1 auto;padding:4px 10px', onclick: () => this._setView(v.id) }, v.icon ? h('ha-icon', { icon: v.icon }) : null, v.name || v.id)));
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
        /* one preview update per frame at most – and when an update is slow (a big card, a vacuum map) the next one waits 1.5x as long as the last one took, so the editor stays responsive while dragging */
        const run = () => {
          this._raf = 0; const t0 = performance.now();
          if (this._fitAll()) { this._emit(); this._renderOverlay && this._renderOverlay(); }
          this._updateStage();
          this._usLast = performance.now(); this._usGap = Math.min(700, (this._usLast - t0) * 1.5);
        };
        const wait = (this._usGap || 0) - (performance.now() - (this._usLast || 0));
        this._raf = wait > 8 ? setTimeout(() => { this._raf = requestAnimationFrame(run); }, wait) : requestAnimationFrame(run);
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
        if (parent) { parent.children = parent.children || []; parent.children.push(o); if (parent.kind === 'group' && (parent.group || {}).dir === 'grid') this._absNew(o); else if (parent.kind === 'group' && (parent.group || {}).dir !== 'free') { delete o.css.left; delete o.css.top; } } else {
          this._cfg.objects.push(o);
          /* in a grid a new object is not placed into the grid (no row is added) – it lies freely above the grid at an absolute position; you assign it to a cell in its settings */
          if (gridOn(this._cfg)) { o.abs = true; if (o.css.left == null && o.css.right == null) o.css.left = '10px'; if (o.css.top == null && o.css.bottom == null) o.css.top = '10px'; }
        }
        /* a new object is centered: on the canvas (the card width, the height shown in the editor) or in the group it is added into: in its box when it has a size in px, otherwise in the bounding box of the objects already in it
           (the size of a Free group is computed from its content); X / Y = the top left corner computed from the size of the object. An empty group without a size: the object goes to 0, 0 and the group takes its size. */
        { const pxn = (v) => (v != null && /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim()) ? parseFloat(v) : NaN);
          const ow = o.kind === 'group' && isNaN(pxn(o.css.width)) ? 100 : pxn(o.css.width), oh = o.kind === 'group' && isNaN(pxn(o.css.height)) ? 100 : pxn(o.css.height);
          let pw = NaN, ph = NaN, gl = 0, gt = 0, fitG = false;
          if (parent) {
            if (parent.kind === 'group' && (parent.group || {}).dir === 'free') {
              const pc = parent.css || {}; pw = pxn(pc.width); ph = pxn(pc.height);
              if (isNaN(pw) || isNaN(ph)) {
                const K = (parent.children || []).filter((c) => c && c !== o && !c.hidden);
                if (K.length && K.every((c) => ['left', 'top', 'width', 'height'].every((k) => !isNaN(pxn((c.css || {})[k]))))) { gl = Math.min(...K.map((c) => pxn(c.css.left))); gt = Math.min(...K.map((c) => pxn(c.css.top))); pw = Math.max(...K.map((c) => pxn(c.css.left) + pxn(c.css.width))) - gl; ph = Math.max(...K.map((c) => pxn(c.css.top) + pxn(c.css.height))) - gt; }
                else if (!K.length) { pw = ow; ph = oh; } /* empty group: the object sits at 0, 0 and gives the group its size */
                fitG = !isNaN(pw);
              }
            }
          } else { pw = this._cw0(); const zh = this._zw && this._zoom ? parseFloat(this._zw.style.height) / this._zoom : NaN; ph = zh > 0 ? zh : this._ch0(); }
          if (o.css.left !== undefined && !isNaN(pw) && !isNaN(ow)) o.css.left = Math.round(gl + (pw - ow) / 2) + 'px';
          if (o.css.top !== undefined && !isNaN(ph) && !isNaN(oh)) o.css.top = Math.round(gt + (ph - oh) / 2) + 'px';
          /* a group computes its size from the objects in it */
          if (parent && parent.kind === 'group' && (parent.group || {}).dir === 'free') { if (fitG) { try { this._fitGroup(parent, false); } catch (er) { /* */ } } else this._autoFit([o.id]); } }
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
        /* several layers selected and the lock of one of them clicked: all the selected ones get the same state */
        const T = this._ms.size > 1 && this._ms.has(o.id) ? [...this._ms].map((id) => (this._find(id) || {}).o).filter(Boolean) : [o];
        walk(T, (x) => { if (on) x.locked = true; else delete x.locked; });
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
        /* ids of the other themes too: an object that exists only in another theme must not get the id of a new copy here (the themes share objects by id) */
        const F = this._full; if (F && F.theme_base) [F.theme_base, ...Object.keys(F.themes || {})].forEach((t) => { try { walk(thEff(F, t).objects || [], (o) => ids.add(o.id)); } catch (e) { /* */ } });
        /* the settings shown in the panel are remembered per object id (this._pk): a copy shows the same settings (and order) as its original; a stale entry of an older object that had the same id is dropped, otherwise the copy would show only the basic blocks although its values are set */
        const re = (o) => { const old = o.id; let n = 1; while (ids.has(o.kind + '_' + n)) n++; o.id = o.kind + '_' + n; ids.add(o.id); if (this._pk) { const s0 = this._pk[old]; if (s0 instanceof Set) { const s = new Set(s0); if (s0._new) s._new = [...s0._new]; this._pk[o.id] = s; } else delete this._pk[o.id]; } (o.children || []).forEach(re); };
        re(c);
      }
      _dup(id) {
        if (this._st) return;
        const f = (id || this._sel) && this._find(id || this._sel); if (!f) return;
        const c = clone(f.o); /* locks are copied as they are (also the ones of the objects inside) */
        this._reid(c); c.name = (c.name || '') + ' (copy)';
        f.list.splice(f.i + 1, 0, c); this._sel = c.id;
        if (gridOn(this._cfg) && !f.parent) this._absNew(c);
        this._emit(); this._build();
      }
      /* layer clipboard: a copy of an object (with all children and states) can be pasted into another layer, to the top level and into another card */
      /* the origin (top left corner of the area of the children) of a parent, in card px: the sum of left / top of it and of all its parents; null when a level is not a Free group or has no X / Y in px (the position cannot be converted) */
      _originOf(par) {
        const px = (v) => (v == null || v === '' ? 0 : /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim()) ? parseFloat(v) : null);
        let x = 0, y = 0;
        for (let p = par; p;) { if (p.kind === 'group' && (p.group || {}).dir !== 'free') return null; const l = px(p.css && p.css.left), t = px(p.css && p.css.top); if (l == null || t == null) return null; x += l; y += t; const q = this._find(p.id); p = q && q.parent; }
        return { x, y };
      }
      /* Mask needs px (2026.12.380): converts the width / height / X / Y that are in % (calc, auto ...) of the object, of its mask object and of the groups around them to px, measured on the canvas (a mask object that is not drawn: computed from the size of its parent). Returns '' when done, otherwise a message; nothing is changed on a failure. */
      _maskToPx(o) {
        const mo = this._find(o.mask && o.mask.use), fo = this._find(o.id); if (!fo || !mo) return 'The mask object was not found.';
        const PXR = /^-?\d+(\.\d+)?(px)?$/, isPx = (v) => v != null && v !== '' && PXR.test(String(v).trim()), R = (n) => (Math.round(n * 100) / 100) + 'px';
        const chain = (id) => { const a = []; for (let f = this._find(id); f; f = f.parent && this._find(f.parent.id)) a.unshift(f.o); return a; };
        const seen = new Set(), list = []; [...chain(o.id), ...chain(mo.o.id)].forEach((q) => { if (!seen.has(q.id)) { seen.add(q.id); list.push(q); } });
        list.sort((a, b) => chain(a.id).length - chain(b.id).length); /* the outer groups first: the origin of a child depends on the converted position of its parent */
        const meas = {}; list.forEach((q) => { const m = this._measId(q.id); meas[q.id] = m && m.w > 0 && m.h > 0 ? m : null; });
        const card = { w: this._cw0(), h: this._ch0() }, undo = [], bad = [];
        const parSize = (q) => { const p = (this._find(q.id) || {}).parent; if (!p) return card; const pm = meas[p.id]; if (pm) return { w: pm.w, h: pm.h }; const c = p.css || {}; return { w: isPx(c.width) ? parseFloat(c.width) : card.w, h: isPx(c.height) ? parseFloat(c.height) : card.h }; };
        const pct = (v) => { const m = /^(-?\d+(?:\.\d+)?)%$/.exec(String(v == null ? '' : v).trim()); return m ? parseFloat(m[1]) / 100 : null; };
        list.forEach((q) => {
          const css = q.css || {}, m = meas[q.id], ps = parSize(q), f = this._find(q.id), org = this._originOf(f.parent), grp = q.kind === 'group';
          const put = (k, val) => { if (val == null || isNaN(val)) { bad.push(q.name || q.id); return; } if (!q.css) q.css = css; undo.push([q.css, k, q.css[k]]); q.css[k] = R(val); }; /* applied at once: a child is measured against the already converted origin of its parent */
          ['width', 'height'].forEach((k) => { if (grp && q !== o) return; if (isPx(css[k])) return; const W = k === 'width', p = pct(css[k]); put(k, m ? (W ? m.w : m.h) : (p != null ? (W ? ps.w : ps.h) * p : NaN)); });
          ['left', 'top'].forEach((k) => { if (css[k] == null || css[k] === '' || isPx(css[k])) return; const X = k === 'left', p = pct(css[k]), og = this._originOf(f.parent) || org; put(k, m && og ? (X ? m.x - og.x - m.ml : m.y - og.y - m.mt) : (p != null ? (X ? ps.w : ps.h) * p : NaN)); });
        });
        if (bad.length) { undo.reverse().forEach(([c, k, v]) => { if (v === undefined) delete c[k]; else c[k] = v; }); return 'Could not measure: ' + [...new Set(bad)].join(', ') + '. Select the object, wait until the canvas is drawn and try again.'; }
        if (!undo.length) return 'There is nothing in % to convert – the reason is a different one.';
        return '';
      }
      _copy(id) {
        const set = this._ms, ids = !id && set.size > 1 ? [...set].filter((x) => this._find(x) && !this._hasSelAncestor(x, set)) : [id || this._sel];
        const items = ids.map((x) => x && this._find(x)).filter(Boolean).map((f) => { const c = clone(f.o); return { o: c, parent: f.parent ? f.parent.id : null, id: f.o.id, off: this._originOf(f.parent) }; });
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
          else if (it.off && c.css && c.css.left !== undefined && c.css.top !== undefined) { /* into another parent (out of a group, into a group, onto the card): the same place on the card - X / Y are recomputed from the origin of the new parent */
            const dn = this._originOf(parent), l = /^-?\d+(\.\d+)?(px)?$/.test(String(c.css.left).trim()) ? parseFloat(c.css.left) : null, tp = /^-?\d+(\.\d+)?(px)?$/.test(String(c.css.top).trim()) ? parseFloat(c.css.top) : null;
            if (dn && l != null && tp != null) { c.css.left = (l + it.off.x - dn.x) + 'px'; c.css.top = (tp + it.off.y - dn.y) + 'px'; }
          }
          if (parent && parent.kind === 'group' && (parent.group || {}).dir === 'grid') this._absNew(c);
          else if (parent && parent.kind === 'group' && (parent.group || {}).dir !== 'free' && c.css) { delete c.css.left; delete c.css.top; }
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
            return { tid, r, z: f.o.kind === 'group' ? (y < 0.28 ? 'above' : y > 0.72 ? 'below' : 'inside') : f.o.kind === 'resolution' ? (y < 0.5 ? 'above' : 'below') : (y < 0.35 ? 'above' : y > 0.65 ? 'below' : 'inside') }; /* any object can have children: the middle of its row drops inside */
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
          if (!hit || (this._ms.size > 1 && this._ms.has(id) && this._ms.has(hit.tid))) return;
          const tf = this._find(hit.tid);
          if (hit.ctrl && tf && tf.o.kind !== 'group') { /* Ctrl + drop onto an ordinary object: both are wrapped in a new group */
            this._moveObj(id, hit.tid, 'above'); const f1 = this._find(id), f2 = this._find(hit.tid);
            if (f1 && f2 && f1.list === f2.list) { this._setMulti([id, hit.tid]); this._groupMulti(); }
          } else if (this._ms.size > 1 && this._ms.has(id) && !this._ms.has(hit.tid) && !this._st) {
            /* several selected layers: they move together and keep their mutual order (a selected layer inside another selected one just travels with it) */
            const vis = rows().map((r) => r.dataset.id).filter((x) => this._ms.has(x) && !this._hasSelAncestor(x, this._ms));
            const seq = hit.z === 'above' ? vis : vis.slice().reverse();
            seq.forEach((x) => this._moveObj(x, hit.tid, hit.z));
            this._setMulti(vis.filter((x) => this._find(x)));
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
        if (destParent && (this._isLocked(destParent.id) || (where === 'inside' && destParent.kind === 'resolution'))) return;
        if (where !== 'inside' && t.parent && this._isLocked(t.parent.id)) return;
        const o = f.o, c = (o.css = o.css || {});
        const px = (v) => (v == null || v === '' ? 0 : /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim()) ? num(v) : null);
        const offs = (par) => { let x = 0, y = 0; for (let p = par; p;) { if (p.kind === 'group' && (p.group || {}).dir !== 'free') return null; const l = px(p.css && p.css.left), tp = px(p.css && p.css.top); if (l == null || tp == null) return null; x += l; y += tp; const q = this._find(p.id); p = q && q.parent; } return { x, y }; };
        const same = f.parent === destParent || (f.parent && destParent && f.parent.id === destParent.id);
        if (!same) {
          const od = offs(f.parent), nd = offs(destParent), l = px(c.left), tp = px(c.top);
          const destFlow = destParent && destParent.kind === 'group' && (destParent.group || {}).dir !== 'free';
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
        /* a free group that got an object follows its objects (it wraps them: X / Y / width / height = their bounding box, the objects stay where they are on the card); the group it came out of shrinks too */
        if (!same) {
          const free = (g) => g && g.kind === 'group' && (g.group || {}).dir === 'free';
          if (free(destParent)) { try { this._fitGroup(destParent, false); } catch (er) { /* */ } }
          if (free(f.parent) && f.parent.children && f.parent.children.length) { try { this._fitGroup(f.parent, true); } catch (er) { /* */ } }
        }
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
        /* the canvas window (this._cw) and the preview window (this._fpWin) are re-created by every redraw: their scroll (a zoomed card scrolled to a place) is restored on the new ones, while the zoom is the same (otherwise the old offsets mean nothing) */
        const sv = (el) => (el && el.isConnected ? [el.scrollLeft, el.scrollTop] : null), cw0 = sv(this._cw), fp0 = sv(this._fpWin), z0 = this._zoom, i0 = this._fpI;
        const trQ = () => (this._side && this._side.querySelector && this._side.querySelector('.tree')) || (this._fl && this._fl.body.querySelector('.tree')) || null; const tr = trQ(); const tt = tr ? tr.scrollTop : 0;
        return () => {
          const go = () => {
            els.forEach(([e, t]) => { if (e.scrollTop !== t) e.scrollTop = t; });
            if (window.scrollY !== wy) window.scrollTo(wx, wy);
            const nt = trQ(); if (nt && nt.scrollTop !== tt) nt.scrollTop = tt;
            const put = (el, s) => { if (el && s && (el.scrollLeft !== s[0] || el.scrollTop !== s[1])) { el.scrollLeft = s[0]; el.scrollTop = s[1]; } };
            if (this._zoom === z0) put(this._cw, cw0);
            if (this._fpI === i0) put(this._fpWin, fp0);
          };
          go(); requestAnimationFrame(go); setTimeout(go, 150);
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
        let expd = false;
        if (id && this._cvSel) { /* accordion: collapse all groups, expand only the path to the clicked object */
          const a = new Set(); walk(this._cfg.objects, (x) => { if ((x.children || []).length) a.add(x.id); });
          const was = this._coll ? [...this._coll].sort().join('|') : ''; this._coll = a; this._expandTo(id);
          expd = was !== [...this._coll].sort().join('|');
        } else expd = id ? this._expandTo(id) : false;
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
      /* selects the group and everything inside it (its direct children – each one carries its own content) */
      _selChildren(o) {
        const ids = (o.children || []).filter((c) => c && !c.hidden && !this._isLocked(c.id)).map((c) => c.id);
        if (!ids.length) return;
        if (!this._isLocked(o.id)) ids.unshift(o.id); /* the group itself too (the parent), so that it moves together with its content */
        this._setMulti(ids, ids[ids.length - 1]);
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
      /* applies a typed value only when it is committed (Enter / leaving the field / spin arrows), not on every typed character (1, 15, 150 redrew everything three times) */
      _commitOn(i, fn, live) {
        i.addEventListener('input', () => { i.__dirty = true; if (live) live(); });
        i.addEventListener('change', () => { i.__dirty = false; fn(); });
      }
      _txt(label, get, set, o = {}) {
        const i = h('input', { type: 'text', value: get() == null ? '' : get(), placeholder: o.ph || '', list: o.list });
        if (!o.list && !o.nospin && (o.spin || (NUM_RE.test(i.value) && i.value !== '') || (i.value === '' && NUM_RE.test(i.placeholder)))) this._commitOn(i, () => set(i.value)); else if (o.commit) this._commitOn(i, () => set(i.value)); else i.addEventListener('input', () => set(i.value));
        if (o.list) {
          allOpts(i);
          const x = h('button', { class: 'tb danger', title: 'Clear', onclick: () => i._clear() }, '✕');
          const fx = o.list === 'bcd-ent' ? h('button', { class: 'tb', title: 'Helper: entity chosen by a selection (e.g. by input_select)', onclick: () => this._dynEntDlg(i.value, (v) => { i.value = v; set(v); this._updateStage(); this._renderSide2(); }) }, h('ha-icon', { icon: 'mdi:swap-horizontal-circle-outline' })) : null;
          const dn = o.list === 'bcd-ent' && DYN_RE.test(i.value) ? h('div', { class: 'hint', style: 'color:var(--primary-color,#03a9f4)' }, 'Entity by selection – now: ' + (dynEval(i.value, this._hass) || '(none)')) : null;
          return this._row(label, h('div', { class: 'inl' }, i, fx, x), dn, o.hint ? h('div', { class: 'hint' }, o.hint) : null);
        }
        const numeric = !o.nospin && (o.spin || (NUM_RE.test(i.value) && i.value !== '') || (i.value === '' && NUM_RE.test(i.placeholder)));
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
        if (i) i.addEventListener('change', () => { if (i.value.trim() !== '' && obj.css[opp] !== undefined && obj.css[opp] !== '') { this._setCss(obj, opp, ''); if (this._pos[opp]) this._pos[opp].value = ''; } });
        return row;
      }
      /* X / Y of the CENTER of the object (2026.12.380). Stored as left / top = center - size / 2 (px), so nothing else changes: typed "0" puts the center on the left / top edge of the parent, "50%" in the middle of the parent (stored as calc(50% - size / 2)). Needs a width / height in px. */
      _cenGet(o, ax) {
        const P = ax === 'x' ? 'left' : 'top', S = ax === 'x' ? 'width' : 'height', c = o.css || {};
        const px = (v) => (v != null && /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim()) ? parseFloat(v) : null);
        const w = px(c[S]); if (w == null) return '';
        const l = px(c[P]); if (l != null) return String(Math.round((l + w / 2) * 100) / 100);
        const m = /^calc\(\s*(-?\d+(?:\.\d+)?)%\s*-\s*(\d+(?:\.\d+)?)px\s*\)$/.exec(String(c[P] == null ? '' : c[P]).trim());
        return m && Math.abs(parseFloat(m[2]) - w / 2) < 0.01 ? m[1] + '%' : '';
      }
      _cenSet(o, ax, v) {
        const P = ax === 'x' ? 'left' : 'top', S = ax === 'x' ? 'width' : 'height', c = o.css || (o.css = {});
        const t = String(v == null ? '' : v).trim(); if (t === '') return;
        const ws = c[S], w = ws != null && /^-?\d+(\.\d+)?(px)?$/.test(String(ws).trim()) ? parseFloat(ws) : null; if (w == null) return;
        const mn = /^(-?\d+(?:\.\d+)?)(px)?$/.exec(t), mp = /^(-?\d+(?:\.\d+)?)%$/.exec(t);
        let val; if (mn) val = (Math.round((parseFloat(mn[1]) - w / 2) * 100) / 100) + 'px'; else if (mp) val = 'calc(' + mp[1] + '% - ' + (Math.round(w * 50) / 100) + 'px)'; else return;
        const opp = ax === 'x' ? 'right' : 'bottom'; if (c[opp] !== undefined && c[opp] !== '') delete c[opp]; /* anchored to the other edge: the center position replaces it */
        c[P] = val; this._changed(); this._syncPos();
      }
      _cenTxt(label, o, ax) {
        const row = this._txt(label, () => this._cenGet(o, ax), (v) => this._cenSet(o, ax, v), { ph: 'px or %', spin: true, unit: 'px' });
        const i = row.querySelector('input'); if (i) { this._pos['c' + ax] = i; i.addEventListener('focus', () => { i.value = this._cenGet(o, ax); }); }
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
        const onTxt = () => {
          /* a typed Width / Height changes the size around the CENTER of the object: X / Y move by half of the change (100 x 100 at 100, 100 -> 90 x 90 at 105, 105) */
          let adj = null;
          /* a Free group: a typed Width / Height resizes the group TOGETHER WITH ITS CONTENT (like dragging a handle), around the center; the content is computed from a snapshot taken when typing starts, so 1 -> 15 -> 150 ends exactly at 150 */
          if (o.pos && (prop === 'width' || prop === 'height') && obj.kind === 'group' && !this._st && (obj.group || {}).dir === 'free' && Array.isArray(obj.children) && obj.children.length && (this._find(obj.id) || {}).o === obj) {
            const nv = /^-?\d+(\.\d+)?(px)?$/.test(String(i.value).trim()) ? parseFloat(i.value) : NaN;
            if (!isNaN(nv) && nv > 0) {
              const GS = i.__gs || (i.__gs = this._grpScaler(obj));
              if (GS) {
                const W = prop === 'width', sx = W ? nv / GS.W0 : 1, sy = W ? 1 : nv / GS.H0;
                GS.apply(sx, sy, (sx + sy) / 2);
                obj.css[prop] = i.value;
                if (W) obj.css.left = (Math.round((GS.L0 - (nv - GS.W0) / 2) * 2) / 2) + 'px'; else obj.css.top = (Math.round((GS.T0 - (nv - GS.H0) / 2) * 2) / 2) + 'px';
                this._changed();
                const cp = W ? 'left' : 'top'; if (this._pos && this._pos[cp] && this._pos[cp].isConnected) this._pos[cp].value = obj.css[cp];
                return;
              }
            }
          }
          if (o.pos && (prop === 'width' || prop === 'height') && obj.css) {
            const pxn = (v) => (v != null && /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim()) ? parseFloat(v) : NaN), c = prop === 'width' ? 'left' : 'top', anch = prop === 'width' ? 'right' : 'bottom';
            const oldV = pxn(obj.css[prop]), old = isNaN(oldV) ? i.__lw : oldV, nw = pxn(i.value), cur = pxn(obj.css[c]);
            if (!isNaN(old) && !isNaN(nw) && !isNaN(cur) && obj.css[anch] === undefined && !(obj.css['aspect-ratio'])) adj = [c, cur - (nw - old) / 2];
            if (!isNaN(oldV) && isNaN(nw)) i.__lw = oldV; else if (!isNaN(nw)) i.__lw = nw;
          }
          if (adj) { /* the size and the shifted X / Y are written TOGETHER with one change: two changes in a row sent HA a half-done config, its echo then did not match and the editor redrew the panel (the cursor jumped out of the field) */
            obj.css[prop] = i.value; obj.css[adj[0]] = (Math.round(adj[1] * 2) / 2) + 'px';
            if (prop === 'width' && imgAutoH(obj)) this._syncPos();
            this._changed();
            if (this._pos && this._pos[adj[0]] && this._pos[adj[0]].isConnected) this._pos[adj[0]].value = obj.css[adj[0]];
          } else this._setCss(obj, prop, i.value);
        };
        this._commitOn(i, onTxt); /* Enter / leaving the field / spin arrows */
        ['blur', 'change'].forEach((ev) => i.addEventListener(ev, () => { i.__gs = null; })); /* the snapshot of a group content lives only while typing in this field */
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
        txt.addEventListener('input', () => { txt.__dirty = true; const c = parseColor(txt.value); if (c) { Object.assign(st, c); sync(); } });
        txt.addEventListener('change', () => { txt.__dirty = false; onChange(txt.value); });
        paint();
        return h('div', { class: 'cb' }, h('div', { class: 'inl' }, h('div', { class: 'swp' }, inner), pick, al, pct), txt);
      }
      /* Filters of an Image object: recolor (mask / silhouette) and color filters */
      _imgFilters(o) {
        const setK = (k, v) => { if (v === '' || v == null) delete o[k]; else o[k] = v; this._changed(); };
        const sel = (opts, cur, fn) => { const x = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: (cur || '') === v }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
        const sld = (label, key, min, max, dflt, unit, hint) => {
          const has = () => o[key] != null && o[key] !== '', cur = has() ? +o[key] : dflt;
          const rg = h('input', { type: 'range', min, max, step: 1, value: cur, style: 'flex:1;min-width:0' });
          const lab = h('span', { class: 'hint', style: 'min-width:54px;text-align:right' }, has() ? cur + ' ' + unit : 'off');
          rg.addEventListener('input', () => { lab.textContent = rg.value + ' ' + unit; setK(key, +rg.value === dflt ? '' : +rg.value); });
          const rs = h('button', { class: 'tb danger', title: 'Restore default', onclick: () => { setK(key, ''); rg.value = dflt; lab.textContent = 'off'; } }, '✕');
          return this._row(label, h('div', { class: 'inl' }, rg, lab, rs), hint ? h('div', { class: 'hint' }, hint) : null);
        };
        const mode = o.frc || '';
        return h('div', {},
          this._row('Recolor', sel([['', 'Off'], ['mask', 'Mask – one color shape'], ['shadow', 'Silhouette – keeps animation']], mode, (v) => { setK('frc', v); this._renderSide(); }),
            h('div', { class: 'hint' }, mode === 'mask' ? 'The picture is used as a shape and filled with the color (one-color icons, e.g. SVG). Animations inside an SVG do not move in this mode. Transparent parts stay transparent.'
              : mode === 'shadow' ? 'The picture is replaced by a silhouette of the chosen color (one-color icons). An animated SVG keeps moving. The picture must have a transparent background.'
              : 'Fills a one-color picture with a color of your choice. For a multi-color picture use only the color filters below.')),
          mode ? this._row('Color', this._colorBox(o.frcc || '', (v) => setK('frcc', v)), h('div', { class: 'hint' }, 'Empty = the text color of the object.')) : null,
          h('div', { class: 'sec' }, 'Color filters'),
          sld('Hue rotate', 'fhue', 0, 360, 0, '°', 'Shifts all colors around the color wheel.'),
          sld('Saturation', 'fsat', 0, 300, 100, '%', '0 % = gray, 100 % = unchanged.'),
          sld('Brightness', 'fbri', 0, 300, 100, '%', '0 % = black. Together with Invert 100 % you get white.'),
          sld('Contrast', 'fcon', 0, 300, 100, '%'),
          sld('Invert', 'finv', 0, 100, 0, '%', '100 % = negative (black becomes white).'),
          sld('Sepia', 'fsep', 0, 100, 0, '%', 'Warm brownish tone; with Hue rotate and Saturation it gives approximate colors.'));
      }
      _cssColor(label, obj, prop) {
        return this._row(label, this._colorBox(obj.css[prop] || '', (v) => this._setCss(obj, prop, v)), helpHint(prop));
      }
      /* animation of the solid background in an object state: the state color ↔ the second color */
      _bgaForm(sd, o) {
        const b = sd.bga || {}, v = String((sd.css && (sd.css.background || sd.css['background-color'])) || (o.css && (o.css.background || o.css['background-color'])) || '');
        const set = (k, val) => { sd.bga = Object.assign({}, sd.bga || {}, { [k]: val }); if (!sd.bga.type) delete sd.bga; this._changed(); };
        const sel = h('select', {}, h('option', { value: '' }, 'No animation'), Object.keys(BGA).map((k) => h('option', { value: k, selected: b.type === k }, BGA[k].label)));
        sel.addEventListener('change', () => { if (!sel.value) delete sd.bga; else set('type', sel.value); this._changed(); this._renderSide2(); });
        const box = h('div', { style: 'margin-top:8px;padding-top:8px;border-top:1px solid var(--divider-color,#ddd)' }, this._row('Background animation', sel));
        if (/gradient\(|url\(/i.test(v)) { box.append(h('div', { class: 'hint' }, 'The animation works only with a solid background color.')); return box; }
        if (b.type) {
          const du = h('input', { type: 'number', min: '0.2', step: '0.1', value: b.dur || '', placeholder: String(BGA[b.type].dur) }); du.addEventListener('input', () => set('dur', du.value === '' ? '' : +du.value));
          box.append(this._row('Second color', this._colorBox(b.c2 || '', (c) => set('c2', c))), this._row('One cycle (seconds)', du),
            h('div', { class: 'hint' }, 'The background changes between the color of this state (or the object color when the state sets none) and the second color. Without the second color there is no animation.'));
        }
        return box;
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
      /* aspect ratio of a Picture / Camera: the side that is left empty (height or width) is calculated from the other one */
      /* the frames are measured again a little later (the preview draws a new size / the picture loads after the change) */
      _ovLate() { clearTimeout(this._ovLT); const ts = [120, 400, 900]; const go = () => { const d = ts.shift(); if (d === undefined) return; this._ovLT = setTimeout(() => { try { this._renderOverlay(); } catch (e) { /* */ } go(); }, d); }; go(); }
      _aspectRow(o) {
        return this._txt('Aspect ratio', () => (o.css || {})['aspect-ratio'] || '', (v) => {
          v = v.trim().replace(/\s*[:/]\s*/, ' / '); o.css = o.css || {};
          if (!v) delete o.css['aspect-ratio'];
          else { o.css['aspect-ratio'] = v; if (o.css.width && o.css.height) delete o.css.height; /* by default the height follows the width; to follow the height instead, clear the width and fill in the height */ }
          this._changed(); this._syncPos(); this._ovLate();
        }, { ph: '16 / 9', hint: 'E.g. 16 / 9 or 4:3. The side you leave empty is calculated: with only the width set the height follows it, with only the height set the width follows it. When both are set the ratio is ignored.' });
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
      /* a renamed Select object: "Entity by selection" templates that point at it follow the new ID, and its remembered choice moves with it */
      _dynRename(oldId, newId) {
        const sw = (v) => {
          if (typeof v === 'string') return v.indexOf('/*dyn:') < 0 ? v : v.split('"oid":' + JSON.stringify(oldId)).join('"oid":' + JSON.stringify(newId)).split('{})[' + JSON.stringify(oldId) + ']').join('{})[' + JSON.stringify(newId) + ']');
          if (Array.isArray(v)) { for (let i = 0; i < v.length; i++) v[i] = sw(v[i]); return v; }
          if (v && typeof v === 'object') { Object.keys(v).forEach((k) => { v[k] = sw(v[k]); }); return v; }
          return v;
        };
        try {
          sw(this._cfg.objects); if (this._cfg.entity) this._cfg.entity = sw(this._cfg.entity);
          if (SEL_STORE[oldId] !== undefined && SEL_STORE[newId] === undefined) selSet(newId, SEL_STORE[oldId]);
        } catch (e) { /* */ }
      }
      _applyId(real, id) {
        if (!id || id === real.id) return;
        this._gridRename(real.id, id);
        this._dynRename(real.id, id);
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
          let w = k in ov ? (ov[k] === null ? undefined : ov[k]) : base[k];
          if (K === 'buttons' && k === 'items' && Array.isArray(ov.items)) w = btMerge(base, ov).items; /* the buttons of a state are stored as changes; the form works with the whole list */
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
          if (K === 'buttons' && k === 'items') { const pi = btPartial(base.items, d.items); if (pi.length) ov.items = pi; else delete ov.items; return; }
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
        if (o.kind === 'slider' || o.kind === 'switch' || o.kind === 'keypad' || o.kind === 'gauge' || o.kind === 'camera' || o.kind === 'buttons') { dr = this._sdDraft(o, sd); (this._sdSyncs = this._sdSyncs || []).push(() => this._sdSync(o, sd, dr)); }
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
        const opts = [...new Set([...(BY[dom] || ['on', 'off']), '@hover', '@press', '@tap', 'unavailable', 'unknown', ...(live ? [live] : [])])];
        const wrap = h('div', {}, h('div', { class: 'sec' }, 'Object states (by entity state)'),
          h('div', { class: 'hint', style: 'margin-bottom:6px' }, 'Add a state and change in it what should change in this state (the sections are the same as in the object). Only the difference from the base is stored; return a value to the base by clearing the field. The FIRST state from the top whose condition holds is used – put more specific states (e.g. time-based) above general ones (e.g. active); change the order with the arrows.' + (ent ? '' : ' The object has no entity (not even an inherited one); states are used once one is set.')));
        this._sdOpen = this._sdOpen || new WeakSet();
        const rr = () => this._renderSide();
        list.forEach((sd, j) => {
          const isTap = (s) => /^@tap(:\d+)?$/.test(String(s || ''));
          const known = opts.includes(sd.state) || isTap(sd.state);
          const label = () => 'State: ' + stateLabel(sd);
          const sum = h('span', { style: 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap' }, label());
          const sel = h('select', {}, [...opts.map((v) => h('option', { value: v, selected: sd.state === v || (v === '@tap' && isTap(sd.state)) }, v === '@hover' ? 'Mouse over object (hover)' : v === '@press' ? 'While pressed (click / tap held)' : v === '@tap' ? 'After a click / tap (flash)' : v)), h('option', { value: '__custom', selected: !known }, 'Custom state / template…')]);
          const txt = h('textarea', { spellcheck: 'false', rows: 2, value: known ? '' : (sd.state || ''), placeholder: 'text (e.g. heat) or a template [[[ return entity.attributes.current_temperature > 22 ]]]', style: known ? 'display:none' : 'width:100%;margin:6px 0;font-family:monospace;min-height:48px' });
          const hovHint = h('div', { class: 'hint', style: sd.state === '@hover' ? '' : 'display:none' }, 'Applies while the mouse cursor is over this object (mouse only, not touch). The first satisfied state from the top applies, so put it above entity states if it should take precedence. Set a smooth transition in the object with the “Transition” field.');
          sel.addEventListener('change', () => { hovHint.style.display = sel.value === '@hover' ? '' : 'none'; });
          /* pressed / tapped states: a hint, and for the flash its duration (the state value is @tap or @tap:<ms>) */
          const prHint = h('div', { class: 'hint', style: sd.state === '@press' ? '' : 'display:none' }, 'Applies while the mouse button or the finger is held down on this object. Put it above the entity states so that it takes precedence. Set a smooth transition in the object with the Transition field.');
          const tpHint = h('div', { style: isTap(sd.state) ? '' : 'display:none' }, h('div', { class: 'hint' }, 'Applies for a moment (about 0.4 s) after a click / tap on this object, then the object returns. Put it above the entity states so that it takes precedence.'),
            this._row('Tap animation', (() => { const x = h('select', {}, [['', 'None'], ['jelly', 'Jelly (wobbles like water, then settles)'], ['bounce', 'Bounce (a jump and a landing)'], ['pulse', 'Pulse (grows and returns)']].map(([v, l]) => h('option', { value: v, selected: (sd.tapAnim || '') === v }, l))); x.addEventListener('change', () => { if (x.value) sd.tapAnim = x.value; else delete sd.tapAnim; this._changed(); }); return x; })(), h('div', { class: 'hint' }, 'Plays when the finger / mouse is released after a tap - it only scales / moves the object, so Glass and Edge light stay as they are. It also works without changing anything else in this state. Combine with a state While pressed (Scale 94 %) for a button that is pressed in and wobbles back.')),
            this._slider('Animation strength', () => sd.tapAmt, (v) => { if (v === '' || v == null) delete sd.tapAmt; else sd.tapAmt = v; this._changed(); }, { min: 0, max: 200, step: 5, dflt: 100, unit: '%' }),
            this._slider('Animation duration', () => sd.tapDur, (v) => { if (v === '' || v == null) delete sd.tapDur; else sd.tapDur = v; this._changed(); }, { min: 100, max: 3000, step: 50, dflt: 700, unit: 'ms', hint: 'Default: Jelly 700 ms, Bounce 520 ms, Pulse 380 ms.' }));
          sel.addEventListener('change', () => { prHint.style.display = sel.value === '@press' ? '' : 'none'; tpHint.style.display = sel.value === '@tap' ? '' : 'none'; });
          const tip = h('div', { class: 'hint', style: known ? 'display:none' : '' }, 'The template must return true for the state to be applied. Available: entity, states, hass, state.');
          sel.addEventListener('change', () => { tip.style.display = sel.value === '__custom' ? '' : 'none'; if (sel.value === '__custom') { txt.style.cssText = 'width:100%;margin:6px 0;font-family:monospace;min-height:48px'; txt.focus(); sd.state = txt.value.trim(); } else { txt.style.display = 'none'; sd.state = sel.value; } sum.textContent = label(); this._changed(); });
          txt.addEventListener('input', () => { sd.state = txt.value.trim(); sum.textContent = label(); this._changed(); });
          const thRow = this._thCond(ent, () => { const TH = window.McdTemplateHelper; return sd.thSpec && sd.state && TH.generate(sd.thSpec, 'bool') === sd.state ? sd.thSpec : undefined; }, false,
            (js, sp) => { sd.state = js; sd.thSpec = sp; sel.value = '__custom'; txt.style.cssText = 'width:100%;margin:6px 0;font-family:monospace;min-height:48px'; txt.value = js; tip.style.display = ''; sum.textContent = label(); this._changed(); });
          const del = h('button', { class: 'tb danger', title: 'Remove state', style: 'padding:2px 6px', onclick: (ev) => { ev.preventDefault(); ev.stopPropagation(); list.splice(j, 1); if (!list.length) delete o.ostates; this._changed(); rr(); } }, h('ha-icon', { icon: 'mdi:delete' }));
          const cpS = h('button', { class: 'tb', title: 'Copy this whole state (condition, actions, look)', style: 'padding:2px 6px', onclick: (ev) => { ev.preventDefault(); ev.stopPropagation(); clip.set('ost', clone(sd)); rr(); } }, h('ha-icon', { icon: 'mdi:content-copy' }));
          const psS = h('button', { class: 'tb', title: 'Paste the copied state INTO this one (its condition stays, the rest is replaced)', style: 'padding:2px 6px', disabled: !clip.get('ost'), onclick: (ev) => {
            ev.preventDefault(); ev.stopPropagation(); const src = clip.get('ost'); if (!src) return;
            Object.keys(sd).forEach((k) => { if (k !== 'state' && k !== 'thSpec') delete sd[k]; });
            Object.keys(src).forEach((k) => { if (k !== 'state' && k !== 'thSpec') sd[k] = src[k]; });
            this._sdOpen.add(sd); this._changed(); this._updateStage(); rr();
          } }, h('ha-icon', { icon: 'mdi:content-paste' }));
          const mvS = (dir, ic, ttl) => h('button', { class: 'tb', title: ttl, style: 'padding:2px 6px', disabled: j + dir < 0 || j + dir >= list.length, onclick: (ev) => { ev.preventDefault(); ev.stopPropagation(); const n = j + dir; if (n < 0 || n >= list.length) return; [list[j], list[n]] = [list[n], list[j]]; this._sdOpen.add(list[n]); this._changed(); rr(); } }, h('ha-icon', { icon: ic }));
          const saved = Object.assign({}, this._pos), savedMsg = this._imgMsg;
          const U = (k, v) => { if (v === '' || v == null) delete sd[k]; else sd[k] = v; this._changed(); };
          const sub = this._props(this._ostLayer(o, sd), { state: true, pfx: 's' + j + '_', sd });
          this._pos = saved; this._imgMsg = savedMsg;
          const det = h('details', { class: 'item stt', open: this._sdOpen.has(sd) },
            h('summary', { style: 'display:flex;align-items:center;gap:6px;cursor:pointer' }, sum, cpS, psS, mvS(-1, 'mdi:arrow-up', 'Move up (higher states take precedence)'), mvS(1, 'mdi:arrow-down', 'Move down'), del),
            h('div', { class: 'f' }, h('label', {}, 'Entity state'), sel), txt, tip, hovHint, prHint, tpHint, thRow,
            /* hide the object in this state: its space stays (the layout does not move), it cannot be clicked */
            this._chk('Hide the object in this state', () => !!(sd.css && sd.css.visibility === 'hidden'), (v) => { sd.css = sd.css || {}; if (v) { delete sd.showOnly; sd.css.visibility = 'hidden'; sd.css['pointer-events'] = 'none'; } else { delete sd.css.visibility; delete sd.css['pointer-events']; if (!Object.keys(sd.css).length) delete sd.css; } this._changed(); this._updateStage(); this._renderSide(); }),
            this._chk('Show the object only in this state (otherwise it is hidden)', () => !!sd.showOnly, (v) => { if (v) { sd.showOnly = true; if (sd.css) { delete sd.css.visibility; delete sd.css['pointer-events']; if (!Object.keys(sd.css).length) delete sd.css; } } else delete sd.showOnly; this._changed(); this._updateStage(); this._renderSide(); }),
            sd.css && sd.css.visibility === 'hidden' ? null : sub);
          det.addEventListener('toggle', (ev) => { if (ev.target !== det) return; if (det.open) this._sdOpen.add(sd); else this._sdOpen.delete(sd); });
          wrap.append(det);
        });
        wrap.append(h('button', { class: 'tb', onclick: () => {
          const used = new Set(list.map((x) => x.state));
          const nsd = { state: opts.find((v) => !used.has(v)) || 'on' }; list.push(nsd); this._sdOpen.add(nsd);
          this._changed(); rr();
        } }, h('ha-icon', { icon: 'mdi:plus' }), 'Add state'));
        const cs = clip.get('ost');
        wrap.append(h('button', { class: 'tb', style: 'margin-left:6px', disabled: !cs, title: cs ? 'Add the copied state as a new state at the end of the list' : 'Copy a state first (copy icon in the state header)', onclick: () => {
          const nsd = clone(clip.get('ost')); if (!nsd) return; list.push(nsd); this._sdOpen.add(nsd); this._changed(); this._updateStage(); rr();
        } }, h('ha-icon', { icon: 'mdi:content-paste' }), 'Paste state'));
        return wrap;
      }
      _buttonsForm(o) {
        const SD = !!o.__sd; /* editing an object state: the list of buttons, the entity and the click pass-through stay in the base */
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
        if (!SD) wrap.append(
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
            h('ha-icon', { icon: b.icon || 'mdi:help' }), h('span', { style: 'flex:1' }, (b.text ? tplResult(b.text, b.thSpec, this._hass, b.entity || this._cfg.entity) : '') || 'Button ' + (i + 1)),
            ...(SD ? [] : [mini('mdi:content-copy', 'Duplicate button', () => { const cp = clone(b); cp.id = 'b' + (items.length + 1); if (cp.text) cp.text = cp.text + ' (copy)'; items.splice(i + 1, 0, cp); this._btnOpen = i + 1; this._changed(); this._renderSide(); }),
            mini('mdi:arrow-up', 'Move up', () => move(-1)), mini('mdi:arrow-down', 'Move down', () => move(1)),
            mini('mdi:delete', 'Remove button', () => { items.splice(i, 1); this._btnOpen = -1; this._changed(); this._renderSide(); })])));
          const prev = h('ha-icon', { icon: b.icon || 'mdi:help', style: '--mdc-icon-size:28px' });
          const ii = h('input', { type: 'text', value: b.icon || '', placeholder: 'mdi:lightbulb' });
          ii.addEventListener('input', () => { setB(b, 'icon', ii.value.trim()); prev.setAttribute('icon', ii.value || 'mdi:help'); });
          d.append(h('div', { class: 'grp' }, this._chk('Pass the click through (the button does not react, the click goes to the card below it)', () => b.pass, (v) => { if (v) b.pass = true; else delete b.pass; this._changed(); }),
            this._row('Icon (mdi:…)', h('div', { class: 'inl' }, ii, prev)),
            this._txt('Text', () => b.text, (v) => { setB(b, 'text', v); if (b.thSpec && !/^\s*\[\[\[/.test(String(v))) delete b.thSpec; }, { ph: 'empty = no text, or a template [[[ … ]]]', nospin: true }),
            window.McdTemplateHelper ? h('div', { style: 'margin:-2px 0 8px' }, h('button', { class: 'tb', title: 'Build the text by clicking – entity state or attribute, rounding, unit, value translation…', onclick: () => {
              const TH = window.McdTemplateHelper;
              const nz = (t) => String(t).replace(/let v = (?:st;|s\.state;(?: \/\* [^*]*\*\/)?)/, 'let v = V;');
              const spec = b.thSpec && b.text && nz(TH.generate(b.thSpec)) === nz(b.text) ? b.thSpec : undefined;
              this._thDlg = TH.open({ parent: this.shadowRoot, hass: this._hass, ...this._thE(b.entity || this._effEnt(o, true)), spec, applyLabel: 'Insert into text',
                onApply: (js, sp) => { this._thDlg = null; b.text = js; b.thSpec = sp; this._btnOpen = i; this._changed(); this._renderSide(); }, onCancel: () => { this._thDlg = null; } });
            } }, h('ha-icon', { icon: 'mdi:auto-fix' }), 'Template helper')) : null,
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
        if (!SD) wrap.append(add);
        wrap._parts = { ent: entRow, lay };
        return wrap;
      }
      /* ───── ticker (Crawl / Roll / Activity): settings and the list of items ───── */
      _tickerForm(o) {
        const B = (o.ticker = o.ticker || { mode: 'crawl', items: [] });
        const items = (B.items = Array.isArray(B.items) ? B.items : []);
        const set = (k, v, redraw) => { if (v === '' || v == null || v === false) delete B[k]; else B[k] = v; this._changed(); if (redraw) this._renderSide(); };
        const e = this._effEnt(o), mode = B.mode || 'crawl';
        const sel = (label, opts, cur, fn) => { const s = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: cur === v }, l))); s.addEventListener('change', () => fn(s.value)); return this._row(label, s); };
        const ent = [this._txt('Default entity of the items (empty = card / parent object entity)', () => o.entity, (v) => { if (v) o.entity = v; else delete o.entity; this._changed(); }, { list: 'bcd-ent', hint: e ? 'An item without its own entity uses: ' + e : '' })];
        const main = h('div', {},
          sel('Mode', [['crawl', 'Crawl – the items move in an endless loop'], ['roll', 'Roll – the items change one by one (from the bottom up)'], ['activity', 'Activity – a log of changes of the items']], mode, (v) => { B.mode = v; this._changed(); this._renderSide(); }),
          mode === 'activity' ? sel('Show the log as', [['list', 'List – all records, the newest on the top'], ['crawl', 'Crawl'], ['roll', 'Roll']], ['roll', 'crawl'].includes(B.display) ? B.display : 'list', (v) => { set('display', v === 'list' ? '' : v, true); }) : null);
        const disp = mode === 'activity' ? (['roll', 'crawl'].includes(B.display) ? B.display : 'list') : mode;
        if (disp === 'crawl') main.append(h('div', { class: 'g2' }, sel('Direction', [['', 'Left → right'], ['rtl', 'Right → left']], B.dir || '', (v) => set('dir', v)),
          this._txt('Speed (px per second)', () => B.speed, (v) => set('speed', v.trim()), { ph: '60', spin: true })),
          h('div', { class: 'g2' }, this._txt('Gap between the items', () => B.gap, (v) => set('gap', v.trim()), { ph: '40px' }), this._txt('Fade the edges (px)', () => B.fade, (v) => set('fade', v.trim()), { ph: '0', spin: true, hint: '0 = sharp edges' })),
          this._chk('Pause while the mouse is over the object (the object then takes the clicks)', () => !!B.pause, (v) => set('pause', v ? true : '')));
        else if (disp === 'list') main.append(h('div', { class: 'g2' }, this._txt('Gap between the records', () => B.gap, (v) => set('gap', v.trim()), { ph: '4px' }), this._txt('Side padding', () => B.pad, (v) => set('pad', v.trim()), { ph: '12px' })),
          sel('Alignment', [['', 'Center'], ['start', 'Left'], ['end', 'Right']], B.justify || '', (v) => set('justify', v)),
          h('div', { class: 'hint' }, 'The records are listed under each other, the newest on the top. Make the object tall enough for the number of rows you want to see – what does not fit is cut off.'));
        else main.append(h('div', { class: 'g2' }, this._txt('Show each item for (seconds)', () => B.hold, (v) => set('hold', v.trim()), { ph: '3', spin: true }), this._txt('Change takes (seconds)', () => B.trans, (v) => set('trans', v.trim()), { ph: '0.5', spin: true })),
          h('div', { class: 'g2' }, sel('Alignment', [['', 'Center'], ['start', 'Left'], ['end', 'Right']], B.justify || '', (v) => set('justify', v)), this._txt('Side padding', () => B.pad, (v) => set('pad', v.trim()), { ph: '12px' })));
        if (mode === 'activity') main.append(h('div', { class: 'sec' }, 'Activity log'),
          h('div', { class: 'g2' }, this._txt('Records kept', () => B.max, (v) => set('max', v.trim()), { ph: '10', spin: true }), this._chk('Show the time of the change', () => !!B.time, (v) => set('time', v ? true : '', true))),
          B.time ? (() => {
            const T = (B.tmSt = B.tmSt || {}); T.css = T.css || {};
            return h('div', null, h('div', { class: 'sec' }, 'Look of the time'),
              h('div', { class: 'g2' }, sel('Position', [['', 'Right of the text'], ['left', 'Left (before the icon)'], ['above', 'Above the text'], ['below', 'Below the text']], T.pos || '', (v) => { if (v) T.pos = v; else delete T.pos; this._changed(); }),
                sel('Alignment (above / below)', [['', 'Center'], ['start', 'Left'], ['end', 'Right']], T.align || '', (v) => { if (v) T.align = v; else delete T.align; this._changed(); })),
              h('div', { class: 'g3' }, this._cssTxt('Font size', T, 'font-size', { px: true, nohint: true, ph: '12px' }), this._txt('Distance from the text', () => T.gap, (v) => { if (v.trim()) T.gap = v.trim(); else delete T.gap; this._changed(); }, { ph: '6px' }),
                this._cssSel('Weight', T, 'font-weight', [['', '(default)'], ['300', 'thin'], ['400', 'normal'], ['600', 'semi-bold'], ['700', 'bold'], ['900', 'extra bold']])),
              h('div', { class: 'g2' }, this._cssTxt('Font', T, 'font-family', { ph: 'Roboto, sans-serif' }), this._cssSel('Style', T, 'font-style', [['', '(default)'], ['normal', 'normal'], ['italic', 'italic']])),
              h('div', { class: 'g2' }, this._cssSel('Letter case', T, 'text-transform', [['', '(default)'], ['none', 'no change'], ['uppercase', 'UPPERCASE'], ['lowercase', 'lowercase'], ['capitalize', 'Capitalized']]), this._cssTxt('Letter spacing', T, 'letter-spacing', { px: true, ph: '1px' })),
              this._cssColor('Time color', T, 'color'));
          })() : null,
          this._chk('Add the current values of the items at the start', () => B.seed !== false, (v) => { if (v) delete B.seed; else B.seed = false; this._changed(); }),
          disp === 'list' ? null : this._chk('The newest record last (otherwise first)', () => !!B.newLast, (v) => set('newLast', v ? true : '')),
          h('div', { class: 'hint' }, 'A record is added whenever the text of an item changes (and the item is shown). The log lives in the browser – a reload starts it again.'));
        main.append(this._txt('Text when nothing is shown', () => B.empty, (v) => set('empty', v), { ph: 'empty = nothing', nospin: true }));
        const wrap = h('div', {});
        const setB = (b, k, v) => { if (v === '' || v == null) delete b[k]; else b[k] = v; this._changed(); };
        items.forEach((b, i) => {
          b.css = b.css || {};
          const d = h('details', { class: 'item bt', open: this._tkOpen === i });
          d.addEventListener('toggle', () => { if (d.open) this._tkOpen = i; else if (this._tkOpen === i) this._tkOpen = -1; });
          const mini = (ic, title, fn) => { const x = h('button', { class: 'tb', title, style: 'padding:2px 6px' }, h('ha-icon', { icon: ic })); x.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); fn(); }); return x; };
          const move = (dir) => { const j = i + dir; if (j < 0 || j >= items.length) return; [items[i], items[j]] = [items[j], items[i]]; this._tkOpen = j; this._changed(); this._renderSide(); };
          d.append(h('summary', { style: 'display:flex;align-items:center;gap:6px;cursor:pointer' },
            h('ha-icon', { icon: /^(\/|https?:|data:)/.test(b.icon || '') ? 'mdi:image' : (b.icon || 'mdi:help') }), h('span', { style: 'flex:1' }, (b.text ? tplResult(b.text, b.thSpec, this._hass, b.entity || this._cfg.entity) : '') || 'Item ' + (i + 1)),
            mini('mdi:content-copy', 'Duplicate item', () => { const cp = clone(b); cp.id = 'i' + (items.length + 1); items.splice(i + 1, 0, cp); this._tkOpen = i + 1; this._changed(); this._renderSide(); }),
            mini('mdi:arrow-up', 'Move up', () => move(-1)), mini('mdi:arrow-down', 'Move down', () => move(1)),
            mini('mdi:delete', 'Remove item', () => { items.splice(i, 1); this._tkOpen = -1; this._changed(); this._renderSide(); })));
          const isImg = /^(\/|https?:|data:)/.test(b.icon || '');
          const prev = isImg ? h('img', { src: b.icon, style: 'height:28px' }) : h('ha-icon', { icon: b.icon || 'mdi:help', style: '--mdc-icon-size:28px' });
          const ii = h('input', { type: 'text', value: b.icon || '', placeholder: 'mdi:alert  or  /local/icon.png' });
          ii.addEventListener('input', () => setB(b, 'icon', ii.value.trim()));
          ii.addEventListener('change', () => { this._tkOpen = i; this._renderSide(); });
          const lib = this._assetsOn && this._assetsOn() ? this._assetsBtn({ kind: 'all', title: 'Images and icons', onPick: (u) => { b.icon = u; this._tkOpen = i; this._changed(); this._renderSide(); } }) : null;
          const cond = b.cond || {}, OPS = [['', 'always'], ['eq', 'is'], ['ne', 'is not'], ['has', 'contains'], ['gt', 'is above'], ['lt', 'is below'], ['notempty', 'is not empty'], ['empty', 'is empty'], ['avail', 'is available (not unavailable / unknown)'], ['unavail', 'is unavailable / unknown'], ['combo', 'a combination of several entities (all / any)']];
          const setC = (k, v) => { b.cond = Object.assign({}, b.cond || {}); if (v === '' || v == null) delete b.cond[k]; else b.cond[k] = v; if (!b.cond.op) delete b.cond; this._changed(); };
          const opS = h('select', {}, OPS.map(([v, l]) => h('option', { value: v, selected: (cond.op || '') === v }, l))); opS.addEventListener('change', () => { setC('op', opS.value); this._tkOpen = i; this._renderSide(); });
          d.append(h('div', { class: 'grp' },
            this._row('Icon (mdi:… or an image)', h('div', { class: 'inl' }, ii, prev, lib)),
            this._txt('Text', () => b.text, (v) => { setB(b, 'text', v); if (b.thSpec && !/^\s*\[\[\[/.test(String(v))) delete b.thSpec; }, { ph: 'empty = no text, or a template [[[ … ]]]', nospin: true }),
            window.McdTemplateHelper ? h('div', { style: 'margin:-2px 0 8px' }, h('button', { class: 'tb', title: 'Build the text by clicking – entity state or attribute, rounding, unit, value translation…', onclick: () => {
              const TH = window.McdTemplateHelper;
              const nz = (t) => String(t).replace(/let v = (?:st;|s\.state;(?: \/\* [^*]*\*\/)?)/, 'let v = V;');
              const spec = b.thSpec && b.text && nz(TH.generate(b.thSpec)) === nz(b.text) ? b.thSpec : undefined;
              this._thDlg = TH.open({ parent: this.shadowRoot, hass: this._hass, ...this._thE(b.entity || this._effEnt(o, true)), spec, applyLabel: 'Insert into text',
                onApply: (js, sp) => { this._thDlg = null; b.text = js; b.thSpec = sp; this._tkOpen = i; this._changed(); this._renderSide(); }, onCancel: () => { this._thDlg = null; } });
            } }, h('ha-icon', { icon: 'mdi:auto-fix' }), 'Template helper')) : null,
            this._txt('Item entity (empty = default)', () => b.entity, (v) => setB(b, 'entity', v.trim()), { list: 'bcd-ent' }),
            (() => {
              const T = (b.trendSt = b.trendSt || {});
              const sv = (k, v) => { if (v === '' || v == null) delete T[k]; else T[k] = v; this._changed(); };
              const row = (d, lab, ic0, col0) => h('div', { class: 'g2' }, this._txt(lab + ' – icon', () => T[d + 'Icon'] === undefined ? ic0 : T[d + 'Icon'], (v) => { T[d + 'Icon'] = v.trim(); this._changed(); }, { ph: ic0 || 'mdi:… (empty = none)', nospin: true }), this._row(lab + ' – color', this._colorBox(T[d + 'Color'] || col0, (v) => sv(d + 'Color', v))));
              return h('div', null, this._chk('Show a trend arrow after the text (rising / falling number)', () => !!b.trend, (v) => { if (v) b.trend = true; else delete b.trend; this._tkOpen = i; this._changed(); this._renderSide(); }),
                b.trend ? h('div', null, row('up', 'Rising', 'mdi:arrow-up', '#4caf50'), row('down', 'Falling', 'mdi:arrow-down', '#f44336'), row('same', 'Unchanged', '', ''),
                  h('div', { class: 'g2' }, this._txt('Icon size', () => T.size, (v) => sv('size', v.trim()), { ph: '18px' }), this._txt('A change of at least', () => T.thr, (v) => sv('thr', v.trim()), { ph: 'empty = as “record only a change of at least”', spin: true })),
                  h('div', { class: 'hint' }, 'Compares the first number in the text with its previous value (Activity: with the previous record of the item; Crawl / Roll: with the last value seen since the page was loaded). “Unchanged” is used by Activity records only.')) : null);
            })(),
            mode === 'activity' ? this._txt('Activity: record only a change of at least', () => b.minChg, (v) => setB(b, 'minChg', v.trim()), { ph: '0 = every change', spin: true, hint: 'For a number in the text (e.g. a pressure that jitters ±0.1): a smaller change than this is not recorded. It is compared with the last recorded value.' }) : null,
            this._chk('Hide the whole item (icon too) while its text is empty', () => !!b.hideEmpty, (v) => { if (v) b.hideEmpty = true; else delete b.hideEmpty; this._tkOpen = i; this._changed(); this._renderSide(); }),
            h('div', { class: 'sec' }, 'Show the item only when…'),
            cond.op === 'combo' ? h('div', null, this._row('Condition', opS),
              this._row('The item is shown when', (() => { const j = h('select', {}, [['and', 'ALL of these hold'], ['or', 'ANY of these holds']].map(([v, l]) => h('option', { value: v, selected: (cond.join || 'and') === v }, l))); j.addEventListener('change', () => { setC('join', j.value === 'and' ? '' : j.value); }); return j; })()),
              ...(Array.isArray(cond.conds) && cond.conds.length ? cond.conds : [{ e: '', op: 'eq', v: 'on' }]).map((q, qi, arr) => { const sq = (k, v) => { const L = (Array.isArray(cond.conds) && cond.conds.length ? cond.conds : arr).map((x) => Object.assign({}, x)); L[qi][k] = v; cond.conds = L; setC('conds', L); };
                return h('div', { class: 'g3' }, this._txt('Entity', () => q.e, (v) => sq('e', v.trim()), { list: 'bcd-ent', nospin: true }),
                  this._row('State', (() => { const o = h('select', {}, [['eq', 'is'], ['ne', 'is not'], ['gt', 'is above'], ['lt', 'is below']].map(([v, l]) => h('option', { value: v, selected: (q.op || 'eq') === v }, l))); o.addEventListener('change', () => sq('op', o.value)); return o; })()),
                  h('div', { class: 'inl', style: 'gap:6px;align-items:flex-end' }, this._txt('Value', () => q.v, (v) => sq('v', v.trim()), { nospin: true, ph: 'on' }), h('button', { class: 'tb danger', title: 'Remove', onclick: () => { const L = arr.filter((_, k) => k !== qi); setC('conds', L.length ? L : ''); this._tkOpen = i; this._renderSide(); } }, '✕'))); }),
              h('button', { class: 'tb', onclick: () => { const L = (Array.isArray(cond.conds) && cond.conds.length ? cond.conds : [{ e: '', op: 'eq', v: 'on' }]).concat([{ e: '', op: 'eq', v: 'on' }]); setC('conds', L); this._tkOpen = i; this._renderSide(); } }, h('ha-icon', { icon: 'mdi:plus' }), 'Add entity'),
              h('div', { class: 'hint' }, 'The value can be a list separated by commas (is “on, heat” = either). The item is hidden when the condition does not hold.')) : h('div', null,
            h('div', { class: 'g2' }, this._row('The entity (or attribute)', opS), cond.op && !['notempty', 'empty', 'avail', 'unavail'].includes(cond.op) ? this._txt('Value', () => cond.val, (v) => setC('val', v), { nospin: true }) : null),
            cond.op ? h('div', { class: 'g2' }, this._txt('Entity (empty = the item entity)', () => cond.entity, (v) => setC('entity', v.trim()), { list: 'bcd-ent' }), this._txt('Attribute (empty = the state)', () => cond.attr, (v) => setC('attr', v.trim()), { nospin: true })) : null),
            this._cardActions(b, () => { this._tkOpen = i; this._renderSide(); }),
            h('div', { class: 'hint' }, 'Without an added action the item does nothing.')),
            h('div', { class: 'grp' }, h('div', { class: 'sec' }, 'Text and icon'),
              h('div', { class: 'g3' }, this._cssTxt('Font size', b, 'font-size', { px: true, nohint: true }), this._txt('Icon size', () => b.icon_size, (v) => setB(b, 'icon_size', v.trim()), { ph: '18px' }),
                this._cssSel('Weight', b, 'font-weight', [['', '(default)'], ['300', 'thin'], ['400', 'normal'], ['600', 'semi-bold'], ['700', 'bold'], ['900', 'extra bold']])),
              h('div', { class: 'g2' }, this._cssTxt('Font', b, 'font-family', { ph: 'Roboto, sans-serif' }), this._cssSel('Style', b, 'font-style', [['', '(default)'], ['normal', 'normal'], ['italic', 'italic']])),
              h('div', { class: 'g2' }, this._cssSel('Letter case', b, 'text-transform', [['', '(default)'], ['none', 'no change'], ['uppercase', 'UPPERCASE'], ['lowercase', 'lowercase'], ['capitalize', 'Capitalized']]), this._cssTxt('Letter spacing', b, 'letter-spacing', { px: true, ph: '1px' })),
              this._cssColor('Text color', b, 'color'), this._row('Icon color', this._colorBox(b.icon_color || '', (v) => setB(b, 'icon_color', v)))));
          wrap.append(d);
        });
        wrap.append(h('button', { class: 'tb', onclick: () => { const n = items.length + 1; items.push(newTick(n)); this._tkOpen = items.length - 1; this._changed(); this._renderSide(); } }, h('ha-icon', { icon: 'mdi:plus' }), 'Add item'));
        return { ent, main, items: wrap };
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
            s.cd ? null : this._row('Thumb placement at the end of the fill', (() => { const x = h('select', {}, [['', 'end – leading edge of the thumb at the value'], ['center', 'center – in the middle of the rounded end'], ['start', 'start – at the start of the rounding']].map(([v, l]) => h('option', { value: v, selected: (s.thumbPos || '') === v }, l))); x.addEventListener('change', () => set('thumbPos', x.value)); return x; })()),
            SD ? null : h('button', { class: 'tb', title: 'Turns the object box into a square matching the arc (the box center stays in place)', onclick: () => { this._boxForArc(o); this._changed(); this._renderSide(); } }, h('ha-icon', { icon: 'mdi:fit-to-page-outline' }), 'Fit the box to the arc'));
        } else {
          layP.push(this._row('Orientation', orient, h('div', { class: 'hint' }, 'When the orientation changes, width and height are swapped.')));
          /* ends of a straight slider – the same switches as at the arc; until one is touched they follow the "Rounding" value */
          const by = (k) => (s[k] ? s[k] === 'round' : parseFloat(s.radius) > 0);
          layP.push(
            this._chk('Rounded track ends (background)', () => by('capTrack'), (v) => set('capTrack', v ? 'round' : 'butt')),
            this._chk('Rounded progress ends (fill)', () => by('capProg'), (v) => set('capProg', v ? 'round' : 'butt')));
        }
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
              this._thDlg = TH.open({ parent: this.shadowRoot, hass: this._hass, cardEntity: this._effEnt(o) || '', dynEnt: true, spec, applyLabel: 'Insert into text',
                onApply: (js, sp) => { this._thDlg = null; it.text = js; it.thSpec = sp; this._changed(); this._renderSide(); }, onCancel: () => { this._thDlg = null; } });
            } }, h('ha-icon', { icon: 'mdi:auto-fix' }), 'Template helper'), h('div', { class: 'hint' }, 'A template without a selected entity uses the entity of this slider' + (this._effEnt(o) ? ' (' + this._effEnt(o) + ')' : '') + ' – own or inherited from the group, also an entity chosen by a Select.')) : null,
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
          const selects = []; walk(this._cfg.objects, (q) => { if (q.kind === 'select') selects.push({ id: q.id, name: q.name || q.id, entity: q.entity || '', pairs: selPairs(q, this._hass) }); });
          AH.open({ parent: this.shadowRoot, hass: this._hass, service: svc, data: data0, selects, entity: this._effEnt(this._o || this._cfg), target: tgt0, onApply: apply });
        };
        if (window.McdActionHelper) go(); else window.__mcdAhLoad().then(go);
      }
      /* "entity by selection" helper: returns a template [[[ … ]]] with an entity ID by the state of another entity (input_select, select, input_text…) */
      /* ───── shared modal window ───── */
      _modal(maxW, opts) {
        const sticky = !!(opts && opts.sticky); /* sticky: closes only by its own buttons (a click outside or Esc does nothing) */
        const dlg = h('dialog', { style: `padding:0;border:0;border-radius:14px;max-width:min(${maxW || 760}px,96vw);width:100%;max-height:90vh;overflow:hidden;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);box-shadow:0 10px 40px rgba(0,0,0,.4)` });
        const close = () => { try { dlg.close(); } catch (e) { /* */ } dlg.remove(); };
        dlg.addEventListener('cancel', (e) => { e.stopPropagation(); if (sticky) { e.preventDefault(); return; } close(); });
        dlg.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); if (!sticky) close(); } });
        /* a click outside the window closes it only when both the mouse press and release happened on the backdrop (selecting text and releasing the mouse outside the window does not close it) */
        let downOnBg = false;
        dlg.addEventListener('pointerdown', (e) => { downOnBg = e.target === dlg; });
        dlg.addEventListener('click', (e) => { if (!sticky && e.target === dlg && downOnBg) close(); downOnBg = false; });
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
        /* full-text search: case and accents do not matter (“tlacidlo” finds “tlačidlo”); every word must be found in the chapter */
        const fold = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
        const tmp = document.createElement('div');
        const IDX = T.map((t) => { tmp.innerHTML = t.html; return { t, title: fold(t.title), text: fold(t.title + ' ' + tmp.textContent + ' ' + (t.kinds || []).join(' ')) }; });
        let q = '', words = []; /* words = [{ w, ex }] – ex: whole word only (the checkbox, or the word / phrase written in quotes) */
        let exAll = false; try { exAll = localStorage.getItem('mcd-help-exact') === '1'; } catch (e) { /* */ }
        const qIn = h('input', { type: 'search', placeholder: 'Search the help…', autocomplete: 'off', spellcheck: 'false', style: 'width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid var(--divider-color,#ccc);border-radius:8px;background:var(--card-background-color,#fff);color:inherit;font:inherit;font-size:13px' });
        const exChk = h('input', { type: 'checkbox', checked: exAll });
        const list = h('div', {});
        const side = h('div', { style: 'width:230px;flex:none;display:flex;flex-direction:column;border-right:1px solid var(--divider-color,#ddd);min-height:0' },
          h('div', { style: 'padding:8px 10px;border-bottom:1px solid var(--divider-color,#ddd)' }, qIn,
            h('label', { title: 'Find only whole words: “lock” finds lock, not block. A word or phrase in quotes ("lock") is always searched as a whole word.', style: 'display:flex;align-items:center;gap:6px;margin-top:6px;font-size:12px;cursor:pointer' }, exChk, 'Whole words')),
          h('div', { style: 'flex:1;overflow:auto;padding:4px 0 8px' }, list));
        const body = h('div', { class: 'mc-help', style: 'flex:1;overflow:auto;padding:4px 20px 20px;line-height:1.5;font-size:14px' });
        /* positions [from, to] of one search word in a folded text; a whole word must not touch a letter or digit on either side */
        const isW = (c) => !!c && /[a-z0-9]/.test(c);
        const occ = (s, wd) => { const out = []; let i = 0; while ((i = s.indexOf(wd.w, i)) >= 0) { const j = i + wd.w.length; if (!wd.ex || (!isW(s[i - 1]) && !isW(s[j]))) out.push([i, j]); i = j; } return out; };
        const parse = (v) => { const out = []; String(v || '').replace(/"([^"]*)"|(\S+)/g, (m, qq, ww) => { const w = fold(qq != null ? qq : ww).trim(); if (w.length > 1) out.push({ w, ex: qq != null || exAll }); return m; }); return out; };
        const count = (x) => words.reduce((n, wd) => n + occ(x.text, wd).length, 0);
        /* marks every found word in the shown chapter (text nodes only, the HTML stays intact) */
        const mark = () => {
          if (!words.length) return null;
          const walker = document.createTreeWalker(body, NodeFilter.SHOW_TEXT), nodes = []; let n;
          while ((n = walker.nextNode())) nodes.push(n);
          nodes.forEach((tn) => {
            const s = tn.nodeValue, chars = [...s], f = chars.map((c) => { const x = fold(c); return x.length === 1 ? x : c.toLowerCase(); }).join('');
            if (f.length !== s.length) return; /* rare characters that change length – not marked */
            const hits = []; words.forEach((wd) => hits.push(...occ(f, wd)));
            if (!hits.length) return;
            hits.sort((a, b) => a[0] - b[0]); const fr = document.createDocumentFragment(); let p = 0;
            hits.forEach(([a, b]) => { if (a < p) return; if (a > p) fr.append(s.slice(p, a)); const m = document.createElement('mark'); m.textContent = s.slice(a, b); fr.append(m); p = b; });
            if (p < s.length) fr.append(s.slice(p)); tn.replaceWith(fr);
          });
          return body.querySelector('mark');
        };
        const item = (t, extra) => h('div', { style: `padding:6px 14px;cursor:pointer;font-size:13px;${t === cur ? 'background:rgba(3,169,244,.14);color:var(--primary-color,#03a9f4);font-weight:600' : ''}`, onclick: () => { cur = t; draw(); } }, t.title, extra ? h('span', { style: 'opacity:.55;font-weight:400' }, ' · ' + extra) : null);
        const draw = () => {
          list.replaceChildren();
          if (words.length) {
            const res = IDX.filter((x) => words.every((wd) => occ(x.text, wd).length)).map((x) => ({ x, n: count(x), tt: words.some((wd) => occ(x.title, wd).length) })).sort((a, b) => (b.tt - a.tt) || (b.n - a.n));
            list.append(h('div', { style: 'padding:8px 14px 4px;font-size:11px;text-transform:uppercase;letter-spacing:.06em;opacity:.6' }, res.length ? 'Found in ' + res.length + (res.length === 1 ? ' chapter' : ' chapters') : 'Nothing found'));
            res.forEach((r) => list.append(item(r.x.t, r.n + '×')));
            if (res.length && !res.some((r) => r.x.t === cur)) cur = res[0].x.t;
          } else {
            let g = '';
            T.forEach((t) => {
              if (t.group !== g) { g = t.group; list.append(h('div', { style: 'padding:10px 14px 4px;font-size:11px;text-transform:uppercase;letter-spacing:.06em;opacity:.6' }, g)); }
              list.append(item(t));
            });
          }
          body.innerHTML = `<h2 style="margin:14px 0 8px;font-size:19px">${cur.title}</h2>` + cur.html;
          body.scrollTop = 0;
          const first = mark(); if (first) first.scrollIntoView({ block: 'center' });
        };
        let qt = 0;
        qIn.addEventListener('input', () => { clearTimeout(qt); qt = setTimeout(() => { q = qIn.value; words = parse(q); draw(); }, 150); });
        exChk.addEventListener('change', () => { exAll = exChk.checked; try { localStorage.setItem('mcd-help-exact', exAll ? '1' : '0'); } catch (e) { /* */ } words = parse(q); draw(); qIn.focus(); });
        qIn.addEventListener('keydown', (e) => { if (e.key === 'Escape' && qIn.value) { e.preventDefault(); e.stopPropagation(); qIn.value = ''; q = ''; words = []; draw(); } });
        const st = h('style', {}, '.mc-help code{background:rgba(127,127,127,.15);padding:1px 5px;border-radius:4px;font-size:12.5px}.mc-help li{margin:4px 0}.mc-help ul{padding-left:20px}.mc-help mark{background:rgba(255,193,7,.55);color:inherit;border-radius:3px;padding:0 1px}');
        M.dlg.replaceChildren(st, M.head('Help – Magic Cards', 'mdi:help-circle-outline'),
          h('div', { style: 'display:flex;height:min(70vh,620px)' }, side, body),
          h('div', { style: 'padding:8px 16px;border-top:1px solid var(--divider-color,#ddd);display:flex;gap:8px;align-items:center' },
            h('span', { class: 'hint', style: 'flex:1;margin:0' }, 'Help v' + H.version + ' · the same content is also in the web manual (docs on GitHub).'),
            h('button', { class: 'tb', onclick: () => { M.close(); this._libDlg('mine'); } }, h('ha-icon', { icon: 'mdi:storefront-outline' }), 'Card Library')));
        draw();
        setTimeout(() => { try { qIn.focus(); } catch (e) { /* */ } }, 50);
      }
      /* ───── template library: My / Import / Export (magic-cards-library.js) ───── */
      async _libDlg(tab, arg, target) {
        if (!window.MagicCardsLibrary) {
          const M = this._modal(520); M.show();
          M.dlg.replaceChildren(M.head('Template library', 'mdi:storefront-outline'), h('div', { style: 'padding:16px' }, 'Loading library…'));
          const ok = window.__mcdLibLoad ? await window.__mcdLibLoad() : false;
          if (!ok) { M.dlg.replaceChildren(M.head('Template library', 'mdi:storefront-outline'), h('div', { style: 'padding:16px' }, 'The file magic-cards-library.js could not be loaded. Check that it is in the same folder as magic-cards.js.')); return; }
          M.close();
        }
        window.MagicCardsLibrary.open(this, { h, clone, walk, isObj, normalize, mergeView, hasViews, gridOn, KIND_LABEL, thEff, cleanSvg, VERSION: '2026.12.382' }, tab || 'mine', arg || '', target || null);
      }
      _exDlg() { return this._libDlg('examples'); }
      /* library of images and icons stored on the server (integration magic_cards_assets); opts = { kind, title, onPick(url) } */
      /* the integration is installed when HA lists its domain among the loaded components */
      _assetsOn() { const c = this._hass && this._hass.config && this._hass.config.components; return !!(c && c.indexOf('magic_cards_assets') >= 0); }
      /* "Library…" button under an image field; nothing at all when the integration is not installed */
      _assetsBtn(opts) {
        if (!this._assetsOn()) return null;
        return h('div', { style: 'margin:-2px 0 8px' }, h('button', { class: 'tb', title: opts && opts.kind === 'images' ? 'Pick an image stored on the server, or import a new one' : 'Pick an image or an SVG stored on the server, or import a new one', onclick: () => this._assetsDlg(opts) }, 'Library…'));
      }
      /* Shape object: crops the object box to the outline (the picture stays in place; X / Y / width / height change) */
      async _shapeFit(o) {
        const S = isObj(o.shp) ? o.shp : null, css = o.css || {}; if (!S || !S.d) return;
        const px = (v) => { const m = /^\s*(-?\d+(?:\.\d+)?)(?:px)?\s*$/.exec(String(v == null ? '' : v)); return m ? parseFloat(m[1]) : null; };
        const W = px(css.width), H = px(css.height), L = css.left === undefined || css.left === '' ? 0 : px(css.left), T = css.top === undefined || css.top === '' ? 0 : px(css.top);
        const say = (t) => { try { this._toast ? this._toast(t) : alert(t); } catch (e) { /* */ } };
        if (W == null || H == null || L == null || T == null) { say('The object needs a width, height, X and Y in px to be fitted (not %, auto or a grid cell).'); return; }
        if (!window.MagicCardsSvg && window.__mcdSvgLoad) await window.__mcdSvgLoad();
        if (!window.MagicCardsSvg || !window.MagicCardsSvg.fitShape) return;
        const vw = +S.vw > 0 ? +S.vw : W, vh = +S.vh > 0 ? +S.vh : H, pad = Math.ceil((parseFloat(S.sw) || 0) / 2) + (S.sc && parseFloat(S.sw) > 0 ? 1 : 0);
        const kx = S.keep ? Math.min(W / vw, H / vh) : W / vw, ky = S.keep ? kx : H / vh, ox = S.keep ? (W - vw * kx) / 2 : 0, oy = S.keep ? (H - vh * ky) / 2 : 0;
        const r = window.MagicCardsSvg.fitShape(S, pad / (kx || 1)); if (!r) return;
        const f = (n) => Math.round(n * 100) / 100;
        o.css = Object.assign({}, css, { left: f(L + ox + (r.bx - pad / (kx || 1)) * kx) + 'px', top: f(T + oy + (r.by - pad / (ky || 1)) * ky) + 'px', width: f(r.vw * kx) + 'px', height: f(r.vh * ky) + 'px' });
        o.shp = Object.assign({}, S, { d: r.d, vw: r.vw, vh: r.vh }); if (r.src) o.shp.src = r.src;
        this._changed(); this._renderSide(); this._updateStage();
      }
      /* the card without the object o, with the place of o in it (card px) – the background for tracing a shape / aligning the vacuum map */
      _underlay(o) {
        const m = this._measId(o.id), z = this._zoom || 1, sr = this._stage && this._stage.isConnected ? this._stage.getBoundingClientRect() : null;
        /* the Liquid block of an Image traces its shape over the picture of the same object: the picture stays, only its liquid / glass layers are left out */
        const cfg = this._pcfg(), hide = (l) => (l || []).forEach((k) => { if (k && k.id === o.id) { if (o.__liq) { delete k.liq; delete k.lens; delete k.rims; } else k.hidden = true; } if (k && k.children) hide(k.children); }); hide(cfg.objects);
        const el = document.createElement('magic-cards'); el._noPopupHide = true; el.setConfig(cfg); if (this._hass) el.hass = this._hass;
        return { el, W: Math.round(sr ? sr.width / z : this._cw0()), H: Math.round(sr ? sr.height / z : 300), x: m ? m.x : 0, y: m ? m.y : 0 };
      }
      /* Shape object: opens the SVG editor in the shape mode over the part of the card under the object */
      async _shapeDlg(o) {
        if (!o) return;
        if (!this._stage || !this._stage.isConnected || this._mode !== 'design') { this._mode = 'design'; this._build(); await new Promise((r) => setTimeout(r, 900)); }
        const m = this._measId(o.id), css = o.css || {}, z = this._zoom || 1;
        const w = Math.max(8, Math.round(m ? m.w : num(css.width, 120))), hh = Math.max(8, Math.round(m ? m.h : num(css.height, 120)));
        const underlay = () => this._underlay(o);
        if (!window.MagicCardsSvg && window.__mcdSvgLoad) await window.__mcdSvgLoad();
        if (!window.MagicCardsSvg) { const M = this._modal(520); M.show(); M.dlg.replaceChildren(M.head('Shape', 'mdi:vector-curve'), h('div', { style: 'padding:16px' }, 'The file magic-cards-svg.js could not be loaded. Check that it is in the same folder as magic-cards.js.')); return; }
        const S = isObj(o.shp) ? o.shp : {};
        window.MagicCardsSvg.open(this, { h }, { shape: { w, h: hh, d: S.d, vw: S.vw, vh: S.vh, src: S.src, underlay, own: S.mode === 'own', onApply: (d, vw, vh, src, mk, area) => {
          /* the drawing area was changed in the editor (Area…): the box of the object grows with it, and moves so that the drawing stays where it was on the card */
          if (area && (area.l || area.t || area.r || area.b)) {
            const cs = o.css = o.css || {}, L0 = /^-?[\d.]+(px)?$/.test(String(cs.left == null ? '' : cs.left)) ? num(cs.left) : null, T0 = /^-?[\d.]+(px)?$/.test(String(cs.top == null ? '' : cs.top)) ? num(cs.top) : null;
            cs.width = vw + 'px'; cs.height = vh + 'px';
            if (L0 !== null && area.l) cs.left = Math.round((L0 - area.l) * 100) / 100 + 'px'; if (T0 !== null && area.t) cs.top = Math.round((T0 - area.t) * 100) / 100 + 'px';
          }
          o.shp = Object.assign({}, o.shp || {}, { d, vw, vh }); if (src) o.shp.src = src; else delete o.shp.src; if (o.shp.mode === 'own') { if (mk && mk.length < 300000) o.shp.mk = mk; else { delete o.shp.mode; delete o.shp.mk; } } this._changed(); this._renderSide(); } } });
      }
      /* ───── Image block *Liquid*: the level of a liquid under the picture (glass) that follows a sensor; the shape is drawn in the same SVG editor as the SVG object (stored in o.liq.shp) ───── */
      _liqForm(o) {
        if (o.liq && !Array.isArray(o.liq.cols) && (o.liq.color2 || o.liq.color3)) { o.liq.cols = [o.liq.color3, o.liq.color2].filter(Boolean); delete o.liq.color2; delete o.liq.color3; } /* the older middle / bottom colors become the list of colors */
        const V = o.liq || {}, cols = Array.isArray(V.cols) ? V.cols : [];
        const set = (k, v, redraw) => { const L = (o.liq = o.liq || {}); if (v === '' || v == null || v === false) delete L[k]; else L[k] = v; this._changed(); if (redraw) this._renderSide(); };
        const sl = (label, k, min, max, dflt, unit, hint, step) => this._slider(label, () => (o.liq || {})[k], (v) => set(k, v === '' ? '' : +v), { min, max, step: step || 1, dflt, unit, hint });
        const e = o.liq && o.liq.entity || this._effEnt(o), has = !!(V.shp && V.shp.d);
        const px = this;
        return h('div', {},
          h('div', { class: 'hint' }, 'A liquid under the picture (put a transparent glass picture here). It fills the drawn shape up to a level that follows a sensor. Without a sensor a level of 60 % is shown.'),
          this._txt('Sensor (the level)', () => (o.liq || {}).entity || '', (v) => set('entity', v.trim()), { list: 'bcd-ent', commit: true, hint: e ? 'Using: ' + e : 'Empty = the entity of this object / card.' }),
          this._txt('Attribute (empty = the state)', () => (o.liq || {}).attr || '', (v) => set('attr', v.trim()), { ph: 'e.g. level', commit: true }),
          h('div', { class: 'g2' }, this._txt('Value at empty (min)', () => (o.liq || {}).min, (v) => set('min', v.trim()), { ph: '0', spin: true }), this._txt('Value at full (max)', () => (o.liq || {}).max, (v) => set('max', v.trim()), { ph: '100', spin: true })),
          this._chk('Animate in the editor (slows the editing down)', () => !!(o.liq || {}).animEd, (v) => set('animEd', v ? true : '')),
          h('div', { class: 'hint' }, 'Off: the editor shows a still picture of the liquid (the level is correct), the animation runs on the dashboard.'),
          h('div', { class: 'sec' }, 'Shape'),
          h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;margin:4px 0' },
            h('button', { class: 'tb', style: 'background:var(--primary-color);color:#fff;border-color:var(--primary-color)', onclick: () => this._liqShape(o) }, h('ha-icon', { icon: 'mdi:vector-curve', style: '--mdc-icon-size:16px' }), has ? ' Edit shape…' : ' Draw shape…'),
            has ? h('button', { class: 'tb', onclick: () => { const L = o.liq; if (L) delete L.shp; this._changed(); this._renderSide(); } }, 'Remove shape') : null),
          h('div', { class: 'hint' }, has ? 'The liquid is cut to the drawn shape. Draw it over the picture of the glass.' : 'No shape: the liquid fills the whole object. Draw a shape that follows the inside of the glass (the picture is shown under the editor to trace).'),
          has ? sl('Edge softness', 'soft', 0, 40, 0, 'px', 'Blurs the edge of the shape (the liquid fades out at the glass).') : null,
          h('div', { class: 'sec' }, 'Liquid'),
          this._row(cols.length ? 'Liquid color (top)' : 'Liquid color', this._colorBox(V.color || '', (v) => set('color', v))),
          ...cols.map((cv, i) => h('div', { style: 'display:flex;gap:6px;align-items:flex-end' }, h('div', { style: 'flex:1;min-width:0' }, this._row('Color ' + (i + 2) + (i === cols.length - 1 ? ' (bottom)' : ''), this._colorBox(cv || '', (v) => { const L = (o.liq = o.liq || {}); if (Array.isArray(L.cols)) { L.cols[i] = v; this._changed(); } }))),
            h('button', { class: 'tb', title: 'Remove this color', style: 'margin-bottom:8px', onclick: () => { const L = o.liq; if (!L || !Array.isArray(L.cols)) return; L.cols.splice(i, 1); if (!L.cols.length) { delete L.cols; delete L.gradFixed; } this._changed(); this._renderSide(); } }, h('ha-icon', { icon: 'mdi:close', style: '--mdc-icon-size:16px' })))),
          h('div', { style: 'margin:2px 0 6px' }, h('button', { class: 'tb', onclick: () => { const L = (o.liq = o.liq || {}); L.cols = (L.cols || []).concat([(L.cols && L.cols[L.cols.length - 1]) || L.color || 'rgba(33, 150, 243, 1)']); this._changed(); this._renderSide(); } }, h('ha-icon', { icon: 'mdi:plus', style: '--mdc-icon-size:16px' }), ' Color')),
          cols.length ? this._chk('Gradient fixed to the shape (the level only reveals it)', () => !!(o.liq || {}).gradFixed, (v) => set('gradFixed', v ? true : '')) : null,
          cols.length ? h('div', { class: 'hint' }, 'The colors go from the surface down. Off: the gradient lies on the liquid itself (the first color at the surface, the last at the bottom). On: it lies on the whole shape, so a low level shows only the bottom colors.') : null,
          sl('Liquid opacity', 'opacity', 0, 100, 70, '%', '100 % = solid, lower = see-through liquid.'),
          sl('Depth shading', 'shade', 0, 100, 35, '%', 'The liquid gets darker towards the bottom.'),
          h('div', { class: 'sec' }, 'Surface (camera view)'),
          sl('Surface lightness', 'surfLight', 0, 100, 25, '%', 'How much lighter the visible surface of the liquid is than the liquid below it.'),
          sl('Surface height when empty', 'surfD0', -60, 60, 12, 'px', 'How much of the surface you see at the lowest level (like a camera looking from above: bigger = more). Below 0 = looking from below.'),
          sl('Surface height when full', 'surfD1', -60, 60, 0, 'px', 'The same at the highest level. 0 = the surface is seen edge-on (not visible); below 0 = the camera is below the surface, you see it from underneath. The surface changes smoothly between the two values as the sensor moves.'),
          h('div', { class: 'sec' }, 'Level'),
          sl('Fill speed', 'fill', 0, 5, 0.8, 's', 'How long the level takes to follow a change of the sensor.', 0.1),
          h('div', { class: 'sec' }, 'Waves'),
          sl('Wave height', 'waveAmp', 0, 20, 3, 'px', '0 = a still surface.', 0.5), sl('Wave length', 'waveLen', 20, 300, 80, 'px'), sl('Wave speed', 'waveSpeed', 0, 1.5, 0.35, 'x', 'Waves per second. 0 = still.', 0.05));
      }
      async _liqShape(o) {
        const L = (o.liq = o.liq || {}), self = o;
        const proxy = { __liq: true, kind: 'shape', get id() { return self.id; }, get css() { return self.css; }, set css(v) { self.css = v; }, get shp() { return L.shp; }, set shp(v) { L.shp = v; } };
        return this._shapeDlg(proxy);
      }
      async _svgDlg(opts) {
        if (!window.MagicCardsSvg) {
          const M = this._modal(520); M.show();
          M.dlg.replaceChildren(M.head('SVG editor', 'mdi:vector-curve'), h('div', { style: 'padding:16px' }, 'Loading…'));
          const ok = window.__mcdSvgLoad ? await window.__mcdSvgLoad() : false;
          if (!ok) { M.dlg.replaceChildren(M.head('SVG editor', 'mdi:vector-curve'), h('div', { style: 'padding:16px' }, 'The file magic-cards-svg.js could not be loaded. Check that it is in the same folder as magic-cards.js.')); return; }
          M.close();
        }
        window.MagicCardsSvg.open(this, { h }, opts || {});
      }
      async _assetsDlg(opts) {
        if (!window.MagicCardsAssets) {
          const M = this._modal(520); M.show();
          M.dlg.replaceChildren(M.head('Images, icons and shapes', 'mdi:image-multiple-outline'), h('div', { style: 'padding:16px' }, 'Loading…'));
          const ok = window.__mcdAssetsLoad ? await window.__mcdAssetsLoad() : false;
          if (!ok) { M.dlg.replaceChildren(M.head('Images and icons', 'mdi:image-multiple-outline'), h('div', { style: 'padding:16px' }, 'The file magic-cards-assets.js could not be loaded. Check that it is in the same folder as magic-cards.js.')); return; }
          M.close();
        }
        window.MagicCardsAssets.open(this, { h }, opts || {});
      }
      /* ───── Shape ↔ library of the integration Magic Cards Assets Library (www/magic-cards/shapes/*.json) ───── */
      async _shapeToLib(o) {
        const S = isObj(o.shp) ? o.shp : null; if (!S || !S.d) return;
        if (!window.MagicCardsSvg && window.__mcdSvgLoad) await window.__mcdSvgLoad();
        if (!window.MagicCardsSvg || !window.MagicCardsSvg.saveToLibrary) { this._assetsDlg({}); return; }
        /* one kind of file: an SVG (the layers stay as separate paths, so it can be edited again) */
        const css = o.css || {}, nm = o.name && !/^(Shape|SVG)( \d+)?$/i.test(o.name) ? o.name : 'My SVG';
        window.MagicCardsSvg.saveToLibrary(this, { h }, window.MagicCardsSvg.svgOfShape(S, { color: css.color }), nm);
      }
      _shapeFromLib(o) {
        this._assetsDlg({ kind: 'shapes', title: 'SVG', onPick: async (url, it, opt) => {
          if (it && it.kind === 'icons') { /* an SVG icon: its lines and curves become the outline of the shape (editable layers) */
            try {
              if (!window.MagicCardsSvg && window.__mcdSvgLoad) await window.__mcdSvgLoad();
              if (!window.MagicCardsSvg || !window.MagicCardsSvg.shapeFromSvg) throw new Error('The file magic-cards-svg.js could not be loaded.');
              const r = await fetch(url + '?t=' + Math.round(it.mtime || 0)); if (!r.ok) throw new Error('The file could not be loaded.');
              const had0 = !!(isObj(o.shp) && o.shp.d), px = (v) => (/^[\d.]+(px)?$/.test(String(v == null ? '' : v)) ? num(v) : 0); o.css = o.css || {};
              const W = px(o.css.width) || 120, H0 = had0 ? px(o.css.height) : 0, sh = window.MagicCardsSvg.shapeFromSvg(await r.text(), W, H0), old0 = o.shp || {}, ns0 = { d: sh.d, vw: sh.vw, vh: sh.vh, src: sh.src };
              if (sh.mk) { ns0.mk = sh.mk; ns0.mode = 'own'; ns0.keep = true; } /* the colors of the file; the drawing keeps its proportions – “Colors” in the object switches to one color / gradient */
              ['grad', 'sc', 'sw'].forEach((k) => { if (old0[k] !== undefined) ns0[k] = old0[k]; });
              if (!had0 || !H0) { o.css.width = W + 'px'; o.css.height = Math.max(1, Math.round(sh.vh)) + 'px'; } /* a new object takes the proportions of the drawing */
              o.shp = ns0; this._changed(); this._renderSide(); this._renderOverlay && this._renderOverlay(); this._updateStage && this._updateStage();
            } catch (e) { const M = this._modal(460); M.show(); M.dlg.replaceChildren(M.head('SVG', 'mdi:vector-curve'), h('div', { style: 'padding:16px' }, String(e.message || e))); }
            return;
          }
          let doc; try { const r = await fetch(url + '?t=' + Math.round(it.mtime || 0)); doc = await r.json(); } catch (e) { doc = null; }
          if (!doc || !doc.magic_cards_shape || !isObj(doc.shp) || typeof doc.shp.d !== 'string') { const M = this._modal(420); M.show(); M.dlg.replaceChildren(M.head('Shape', 'mdi:vector-curve'), h('div', { style: 'padding:16px' }, 'This file is not a Magic Cards shape.')); return; }
          const had = !!(isObj(o.shp) && o.shp.d), old = o.shp || {}, g = doc.shp, L = isObj(doc.look) ? doc.look : {}, ns = { d: g.d, vw: g.vw, vh: g.vh };
          /* a shape file is only a drawing: a text that the card would run as a template is refused */
          const hasTpl = (x) => (typeof x === 'string' ? x.replace(/["'<>;{}\\]/g, '').indexOf('[[[') >= 0 : !!x && typeof x === 'object' && Object.values(x).some(hasTpl));
          if (hasTpl(doc)) { const M = this._modal(420); M.show(); M.dlg.replaceChildren(M.head('Shape', 'mdi:vector-curve'), h('div', { style: 'padding:16px' }, 'The shape file contains code, it was not loaded.')); return; }
          if (g.keep) ns.keep = true; if (g.eo === false) ns.eo = false; if (g.src && Array.isArray(g.src.shapes)) ns.src = g.src;
          o.css = o.css || {};
          if (opt && opt.look) {
            ['grad', 'sc', 'sw'].forEach((k) => { if (L[k] !== undefined) ns[k] = L[k]; });
            if (L.color) o.css.color = L.color; else delete o.css.color;
            ['icon_shadow', 'anim', 'anim_dur', 'anim_when'].forEach((k) => { if (L[k] !== undefined) o[k] = L[k]; else delete o[k]; });
          } else ['grad', 'sc', 'sw'].forEach((k) => { if (old[k] !== undefined) ns[k] = old[k]; });
          /* a new object: the box gets the proportions of the loaded shape (the width stays) */
          if (!had && +g.vw > 0 && +g.vh > 0 && /^[\d.]+(px)?$/.test(String(o.css.width || '')) ) o.css.height = Math.max(1, Math.round(num(o.css.width) * g.vh / g.vw)) + 'px';
          o.shp = ns; this._changed(); this._renderSide(); this._renderOverlay && this._renderOverlay();
        } });
      }
      /* ───── schedule helper: an image address by date / time of day / weekday (a template [[[ … ]]] with the rules inside) ───── */
      _schedBody(sp) {
        const J = JSON.stringify, R = (sp.rules || []).filter((r) => r && r.src);
        let c = 'let r = null; ';
        if (sp.mode === 'time') c += 'const v = d.getHours() * 60 + d.getMinutes(); ';
        else if (sp.mode === 'day') c += 'const v = d.getDay(); ';
        else c += 'const v = (d.getMonth() + 1) * 100 + d.getDate(); ';
        c += 'const R = ' + J(R.map((r) => sp.mode === 'day' ? [r.days || [], r.src] : [+r.from || 0, +r.to || 0, r.src])) + '; ';
        if (sp.mode === 'day') c += 'for (const x of R) { if (x[0].includes(v)) { r = x[1]; break; } } ';
        else c += 'for (const x of R) { if (x[0] <= x[1] ? (v >= x[0] && v <= x[1]) : (v >= x[0] || v <= x[1])) { r = x[2]; break; } } ';
        return c + 'return r || ' + J(sp.def || '') + ';';
      }
      _schedGen(sp) { return '[[[ /*sch:' + JSON.stringify(sp).replace(/\*\//g, '* /') + '*/ const d = new Date(); ' + this._schedBody(sp) + ' ]]]'; }
      _schedParse(src) { const m = /\/\*sch:([\s\S]*?)\*\//.exec(String(src || '')); if (!m) return null; try { const v = JSON.parse(m[1]); return v && Array.isArray(v.rules) ? v : null; } catch (e) { return null; } }
      _schedDlg(cur, apply, title) {
        const sp = Object.assign({ mode: 'date', rules: [], def: '' }, this._schedParse(cur) || {});
        sp.rules = (sp.rules || []).map((r) => Object.assign({}, r));
        const M = this._modal(780);
        const MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], DAYN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        const pad = (n) => (n < 10 ? '0' : '') + n;
        const sel = (opts, v, fn) => { const x = h('select', {}, opts.map(([a, l]) => h('option', { value: a, selected: String(a) === String(v) }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
        const md = (v, fn) => { /* date (month + day) coded as month*100+day */
          const mo = Math.floor((+v || 101) / 100) || 1, da = (+v || 101) % 100 || 1;
          return h('span', { style: 'display:inline-flex;gap:4px' }, sel(MON.map((n, i) => [i + 1, n]), mo, (x) => fn((+x) * 100 + da)), sel(Array.from({ length: 31 }, (_, i) => [i + 1, String(i + 1)]), da, (x) => fn(mo * 100 + (+x))));
        };
        const tm = (v, fn) => { const t = +v || 0, x = h('input', { type: 'time', value: pad(Math.floor(t / 60)) + ':' + pad(t % 60) }); x.addEventListener('change', () => { const q = /^(\d+):(\d+)/.exec(x.value); if (q) fn(+q[1] * 60 + +q[2]); }); return x; };
        const body = h('div', { style: 'padding:12px 16px;overflow:auto;max-height:72vh' }), pre = h('div', { class: 'hint', style: 'margin:8px 0' });
        const nowD = () => new Date();
        let simStr = '';
        const simDate = () => { if (!simStr) return nowD(); const q = /^(\d+)-(\d+)-(\d+)(?:T(\d+):(\d+))?/.exec(simStr); return q ? new Date(+q[1], +q[2] - 1, +q[3], +(q[4] || 12), +(q[5] || 0)) : nowD(); };
        const evalNow = () => { try { return new Function('d', this._schedBody(sp))(simDate()) || ''; } catch (e) { return ''; } };
        const upd = () => { const v = evalNow(); pre.textContent = 'On ' + (simStr ? simStr.replace('T', ' ') : 'now') + ' this gives: ' + (v || '(nothing – set a default image)'); };
        const imgRow = (get, set, label) => {
          const inp = h('input', { type: 'text', value: get() || '', placeholder: '/local/image.jpg', style: 'flex:1;min-width:0' });
          inp.addEventListener('input', () => { set(inp.value.trim()); upd(); });
          const lib = this._assetsOn() ? h('button', { class: 'tb', title: 'Pick from the Assets Library', onclick: () => this._assetsDlg({ kind: 'images', title: 'Images', onPick: (u) => { inp.value = u; set(u); upd(); } }) }, 'Library…') : null;
          return h('div', { style: 'display:flex;gap:6px;align-items:center;flex:1;min-width:200px' }, inp, lib);
        };
        const draw = () => {
          const rows = sp.rules.map((r, i) => {
            let when;
            if (sp.mode === 'time') when = h('span', { style: 'display:inline-flex;gap:6px;align-items:center' }, 'from', tm(r.from, (v) => { r.from = v; upd(); }), 'to', tm(r.to, (v) => { r.to = v; upd(); }));
            else if (sp.mode === 'day') when = h('span', { style: 'display:inline-flex;gap:8px;flex-wrap:wrap' }, DAYN.map((n, k) => { const c = h('input', { type: 'checkbox', checked: (r.days || []).includes(k) }); c.addEventListener('change', () => { const a = new Set(r.days || []); if (c.checked) a.add(k); else a.delete(k); r.days = [...a].sort(); upd(); }); return h('label', { style: 'display:inline-flex;gap:3px;align-items:center;font-size:12px' }, c, n.slice(0, 3)); }));
            else when = h('span', { style: 'display:inline-flex;gap:6px;align-items:center;flex-wrap:wrap' }, 'from', md(r.from, (v) => { r.from = v; upd(); }), 'to', md(r.to, (v) => { r.to = v; upd(); }));
            return h('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:6px 0;border-bottom:1px solid var(--divider-color,#ddd)' },
              r.name !== undefined ? h('input', { type: 'text', value: r.name, placeholder: 'name', style: 'width:80px', oninput: (e) => { r.name = e.target.value; } }) : null,
              when, imgRow(() => r.src, (v) => { r.src = v; }), h('button', { class: 'tb danger', title: 'Remove rule', onclick: () => { sp.rules.splice(i, 1); draw(); } }, '✕'));
          });
          const addR = () => sp.rules.push(sp.mode === 'time' ? { from: 360, to: 1080, src: '' } : sp.mode === 'day' ? { days: [6, 0], src: '' } : { from: 101, to: 101, src: '' });
          const seasons = [['Spring', 320, 620], ['Summer', 621, 922], ['Autumn', 923, 1220], ['Winter', 1221, 319]];
          body.replaceChildren(
            h('div', { class: 'hint' }, 'The image changes by date or time. The first rule that matches is used; if none matches, the default image is used. It is evaluated when the dashboard loads (reload the page to see the change at the turn of a period).'),
            h('div', { style: 'margin:10px 0' }, h('b', {}, 'Change by: '), sel([['date', 'Date (every year)'], ['time', 'Time of day'], ['day', 'Day of the week']], sp.mode, (v) => { sp.mode = v; sp.rules = []; draw(); })),
            ...rows,
            h('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;margin:10px 0' },
              h('button', { class: 'tb', onclick: () => { addR(); draw(); } }, '+ Add rule'),
              sp.mode === 'date' ? h('button', { class: 'tb', title: 'Four rules for the northern hemisphere (spring 20 Mar – 20 Jun …)', onclick: () => { seasons.forEach(([n, f, t]) => sp.rules.push({ name: n, from: f, to: t, src: '' })); draw(); } }, '+ 4 seasons') : null,
              sp.mode === 'time' ? h('button', { class: 'tb', title: 'Day 06:00–18:00 and night', onclick: () => { sp.rules.push({ name: 'Day', from: 360, to: 1079, src: '' }, { name: 'Night', from: 1080, to: 359, src: '' }); draw(); } }, '+ Day / night') : null,
              sp.mode === 'day' ? h('button', { class: 'tb', title: 'Weekdays and weekend', onclick: () => { sp.rules.push({ name: 'Weekdays', days: [1, 2, 3, 4, 5], src: '' }, { name: 'Weekend', days: [6, 0], src: '' }); draw(); } }, '+ Weekdays / weekend') : null),
            h('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap' }, h('b', {}, 'Default image:'), imgRow(() => sp.def, (v) => { sp.def = v; })),
            h('div', { style: 'margin-top:10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap' }, h('b', {}, 'Try another date / time:'), (() => { const x = h('input', { type: 'datetime-local', value: simStr }); x.addEventListener('change', () => { simStr = x.value; upd(); }); return x; })(), h('button', { class: 'tb', onclick: () => { simStr = ''; draw(); } }, 'Now')),
            pre,
            h('div', { style: 'display:flex;justify-content:flex-end;gap:8px;margin-top:8px' }, h('button', { class: 'tb', onclick: M.close }, 'Cancel'),
              h('button', { class: 'tb pri', onclick: () => { if (!sp.rules.some((r) => r.src) && !sp.def) { pre.textContent = 'Add at least one image.'; return; } M.close(); apply(this._schedGen(sp)); } }, 'Use')));
          upd();
        };
        M.dlg.replaceChildren(M.head(title || 'Image by date / time', 'mdi:calendar-clock'), body);
        draw(); M.show();
      }
      _dynEntDlg(cur, apply) {
        let sp = null; const mm = /\/\*dyn:([\s\S]*?)\*\//.exec(String(cur || '')); if (mm) { try { sp = JSON.parse(mm[1]); } catch (e) { sp = null; } }
        const ids = Object.keys((this._hass && this._hass.states) || {}).sort();
        const sel0 = ids.find((x) => /^input_select\./.test(x)) || '';
        /* a new dynamic entity starts empty; a saved one is loaded from the template */
        sp = Object.assign({ kind: 'ent', src: '', oid: '', mode: 'map', map: [], pfx: 'media_player.', def: '' }, sp || {});
        /* Select objects without an entity on this card */
        const sels = []; walk(this._cfg.objects, (q) => { if (q.kind === 'select' && !q.entity) sels.push(q); });
        const selObj = () => sels.find((q) => q.id === sp.oid);
        const opts = () => { if (sp.kind === 'sel') { const q = selObj(); return q ? selPairs(q, this._hass).map((p) => p[0]) : []; } const st = this._hass && this._hass.states && this._hass.states[sp.src]; return st && st.attributes && Array.isArray(st.attributes.options) ? st.attributes.options.map(String) : []; };
        const gen = () => {
          const J = (v) => JSON.stringify(v), meta = '/*dyn:' + JSON.stringify(sp).replace(/\*\//g, '* /') + '*/';
          const head = sp.kind === 'sel' ? `const s = String((window.__mcdSel || {})[${J(sp.oid)}] ?? '').trim();` : `const s = String(states[${J(sp.src)}]?.state ?? '').trim();`;
          let ret;
          if (sp.mode === 'direct') ret = `return s.includes('.') && states[s] ? s : ${J(sp.def || '')};`;
          else if (sp.mode === 'prefix') ret = `return s && !['unknown', 'unavailable'].includes(s) ? ${J(sp.pfx || '')} + s : ${J(sp.def || '')};`;
          else {
            const M = {}; (sp.map || []).forEach(([a, b]) => { if (String(a).trim() !== '' && String(b).trim() !== '') M[String(a).trim()] = String(b).trim(); });
            /* for a Select object the value can also be written by its displayed name */
            const q = sp.kind === 'sel' ? selObj() : null, N = {}; if (q) selPairs(q, this._hass).forEach(([v, n]) => { if (n !== v) N[v] = n; });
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
      /* the Tabs objects of the card (for the Template helper: the active tab as a source) */
      _tabsInfo() { const L = []; walk(this._cfg.objects, (q) => { if (q && q.kind === 'group' && q.group && q.group.dir === 'tabs') L.push({ id: q.id, name: q.name || q.id, tabs: (q.children || []).filter((c) => c && !c.hidden).reverse().map((c) => ({ id: c.id, name: String((c.tab && c.tab.name) || c.name || c.id), value: String((c.tab && c.tab.value) || '') })) }); }); return L; }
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
      _actionEd(label, o, key, st) {
        const a = o[key] || {};
        const wrap = h('div', { class: 'item' }, h('div', { class: 'sec' }, label));
        const sel = h('select', {}, ACTIONS.filter((x) => x !== 'magic-live' || o.kind === 'camera' || a.action === 'magic-live').sort((p, q) => (p === '' ? -1 : q === '' ? 1 : ACTION_LBL[p].localeCompare(ACTION_LBL[q], 'en', { sensitivity: 'base' }))).map((x) => h('option', { value: x, selected: (a.action || '') === x }, ACTION_LBL[x]))); /* “Show Camera live in…” only for a Camera object */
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
        if (act === 'magic-state') {
          const defs = this._cfg.state_defs || [];
          const ss = h('select', {}, [h('option', { value: '', selected: !a.state }, '— pick a card state —'), ...defs.map((d) => h('option', { value: d.id, selected: a.state === d.id }, d.name || d.id))]);
          ss.addEventListener('change', () => { if (ss.value) o[key].state = ss.value; else delete o[key].state; this._changed(); });
          const ms = h('select', {}, [['toggle', 'Toggle (on / off)'], ['on', 'Switch on'], ['off', 'Switch off']].map(([v, l]) => h('option', { value: v, selected: (a.mode || 'toggle') === v }, l)));
          ms.addEventListener('change', () => { if (ms.value === 'toggle') delete o[key].mode; else o[key].mode = ms.value; this._changed(); });
          wrap.append(this._row('Card state', ss), this._row('Action', ms), h('div', { class: 'hint' }, defs.length
            ? 'Shows the chosen card state (its grid, card size and object settings) regardless of its condition, until it is switched off. Switching it off returns the card to the normal states. The choice is not remembered after a reload. Card states are defined in the Card tab, “Card states”.'
            : 'The card has no card states yet. Add one in the Card tab, section “Card states”, and set in it what should change (e.g. a taller card with one more grid row).'));
        }
        if (act === 'magic-theme') {
          const ths = Object.keys((this._full || this._cfg).themes || {}).filter((k) => k !== 'light' && k !== 'dark');
          const opts = [['toggle', 'Toggle light / dark'], ['next', 'Next theme (all themes in turn)'], ['auto', 'Automatic (as Home Assistant)'], ['light', 'Light theme'], ['dark', 'Dark theme'], ...ths.map((n) => [n, 'Theme: ' + n])];
          const ts = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: (a.theme || 'toggle') === v }, l)));
          ts.addEventListener('change', () => { if (ts.value === 'toggle') delete o[key].theme; else o[key].theme = ts.value; this._changed(); });
          wrap.append(this._row('Theme', ts), h('div', { class: 'hint' }, 'Switches the theme of the Magic Cards on THIS device only (it is remembered in this browser, other devices are not touched). "Automatic" follows the Home Assistant light / dark mode again. Themes are added with "+ Theme" above the canvas.'));
        }
        if (act === 'magic-lock') wrap.append(h('div', { class: 'hint' }, 'Locks the card at once (the card lock must be set up with a PIN in the Card tab, section “Card lock”).'));
        if (act === 'magic-page') {
          const vs = (this._full && hasViews(this._full) ? this._full.views : (hasViews(this._cfg) ? this._cfg.views : []));
          const ps = h('select', {}, [['next', 'Next view'], ['prev', 'Previous view'], ...vs.map((v) => [v.id, 'View: ' + (v.name || v.id)])].map(([v, l]) => h('option', { value: v, selected: (a.page || 'next') === v }, l)));
          ps.addEventListener('change', () => { if (ps.value === 'next') delete o[key].page; else o[key].page = ps.value; this._changed(); });
          wrap.append(this._row('Switch to', ps), vs.length ? null : h('div', { class: 'hint' }, 'The card has no other views yet – add them with the “+ View” button at the top of the editor.'));
        }
        if (act === 'magic-tab') {
          const tabsObjs = []; walk(this._cfg.objects, (x) => { if (x.kind === 'group' && (x.group || {}).dir === 'tabs') tabsObjs.push(x); });
          const pagesOf = (x) => (x.children || []).filter((c) => c && !c.hidden).reverse().map((c) => [c.id, 'Tab: ' + ((c.tab && c.tab.name) || c.name || c.id)]);
          const tgt = a.target && tabsObjs.find((x) => x.id === a.target);
          const pg = tgt ? pagesOf(tgt) : [].concat(...tabsObjs.map((x) => pagesOf(x).map(([v, l]) => [v, l + (tabsObjs.length > 1 ? ' (' + (x.name || x.id) + ')' : '')])));
          const ts = h('select', {}, [['', 'The Tabs object this object is in (or the first on the card)'], ...tabsObjs.map((x) => [x.id, x.name || x.id])].map(([v, l]) => h('option', { value: v, selected: (a.target || '') === v }, l)));
          ts.addEventListener('change', () => { if (ts.value) o[key].target = ts.value; else delete o[key].target; delete o[key].tab; this._changed(); this._renderSide2(); });
          const ps = h('select', {}, [['next', 'Next tab'], ['prev', 'Previous tab'], ...pg].map(([v, l]) => h('option', { value: v, selected: (a.tab || 'next') === v }, l)));
          ps.addEventListener('change', () => { if (ps.value === 'next') delete o[key].tab; else o[key].tab = ps.value; this._changed(); });
          wrap.append(this._row('Tabs object', ts), this._row('Switch to', ps),
            this._chk('After the last tab go to the first (and back)', () => a.wrap !== false, (v) => { if (v) delete o[key].wrap; else o[key].wrap = false; this._changed(); }),
            tabsObjs.length ? null : h('div', { class: 'hint' }, 'The card has no Tabs object yet – add one with the “+ Tabs” button.'));
        }
        if (act === 'magic-live') {
          const tg = []; walk(this._cfg.objects, (x) => { if (x.kind === 'camera' && x !== o && (x.camera || {}).liveTarget) tg.push(x); });
          const ls = h('select', {}, [h('option', { value: '', selected: !a.camera }, '— pick the live target camera —'), ...tg.map((x) => h('option', { value: x.id, selected: a.camera === x.id }, (x.name || x.id) + ' (' + x.id + ')'))]);
          if (a.camera && !tg.some((x) => x.id === a.camera)) ls.append(h('option', { value: a.camera, selected: true }, a.camera + ' (not a live target any more)'));
          ls.addEventListener('change', () => { if (ls.value) o[key].camera = ls.value; else delete o[key].camera; this._changed(); });
          wrap.append(this._row('Show live in', ls), h('div', { class: 'hint' }, tg.length ? 'Shows this camera live in the chosen Camera object. If that object is in another tab, the tab is opened; a click anywhere (or Esc) stops the live view and returns to the previous tab.' : 'No camera is marked as a live target yet. Add a Camera object (e.g. in a hidden tab) and turn on “This camera is a live target” in its settings.'));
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
        /* the canvas reads the real card size by itself when the editor opens (the card may not be rendered yet – a few retries) */
        if (!this._autoMeas) { this._autoMeas = true; const tryM = (n) => { let t = ''; try { t = this._measureReal(true); } catch (e) { /* */ } if (t.startsWith('The real card has')) { this._measTxt = t; if (this._measMsg) this._measMsg.textContent = t; } else if (n < 6) setTimeout(() => tryM(n + 1), 400); }; setTimeout(() => tryM(0), 200); }
        { const lw = this._layW() || 0; if (!window.__mcEditLayOn || window.__mcEditLayW !== lw) { window.__mcEditLayOn = true; window.__mcEditLayW = lw; window.dispatchEvent(new CustomEvent('mc-edit-lay', { detail: lw })); } }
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
          h('button', { class: 'mode', style: 'flex:0 0 auto', title: 'My templates, import and export of objects and cards (.json files)', onclick: () => this._libDlg('mine') }, h('ha-icon', { icon: 'mdi:storefront-outline' }), 'Card Library'),
          h('button', { class: 'mode', style: 'flex:0 0 auto', title: 'Draw an SVG icon or picture (with animations), edit one from the library, save it back', onclick: () => this._svgDlg({}) }, h('ha-icon', { icon: 'mdi:vector-curve' }), 'SVG editor'),
          ...(this._assetsOn() ? [h('button', { class: 'mode', style: 'flex:0 0 auto', title: 'Images and SVG files stored on the server – import, search, rename, export, delete', onclick: () => this._assetsDlg({ kind: 'all', title: 'Assets Library' }) }, h('ha-icon', { icon: 'mdi:image-multiple-outline' }), 'Assets Library')] : []),
          h('button', { class: 'mode', style: 'flex:0 0 auto', title: 'Guide to what you are currently editing', onclick: () => this._helpDlg() }, h('ha-icon', { icon: 'mdi:help-circle-outline' }), 'Help'),
          ...(this._isFs() ? [['Save', 'mdi:content-save', 'save'], ['Cancel', 'mdi:close', 'cancel']].map(([l, ic, k]) => h('button', { class: 'mode' + (k === 'save' ? ' on' : ''), style: 'flex:0 0 auto', title: k === 'save' ? 'Save the card (the same as the Save button of the Home Assistant window)' : 'Close the editor without saving (the same as Cancel in the Home Assistant window)', onclick: () => this._fsDlg(k) }, h('ha-icon', { icon: ic }), l)) : []),
          ...(this.requestFullscreen ? this._fsButtons() : []),
          ...([(() => { const L = { narrow: 'Preview: narrow', normal: 'Preview: regular' }; const b = h('button', { class: 'mode', style: 'flex:0 0 auto', title: 'Width of the card preview in the Home Assistant window: narrow (2/3 of the regular width, the editor is wider) or regular (half / half). The preview directly in the editor (canvas) is not affected.' }, h('ha-icon', { icon: 'mdi:page-layout-sidebar-right' }), L[this._prevMode()]); this._pvBtn = b; b.style.display = this._hostDlg() && !this._isFs() ? '' : 'none'; /* the width of the HA preview column means nothing in the half / full screen */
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
        root.replaceChildren(h('style', { textContent: ED_CSS }), this._dlEnt, this._dlTmr, ...dlVals, h('div', { class: 'shell' }, modes, h('div', { class: 'shellmain' }, ...(this._mode === 'card' ? (this._st ? [] : [pop, this._viewBar()]) : this._mode === 'design' && hasViews(this._cfg) ? [this._viewSwitch()] : []), ...[window.__mcdThFail && !window.McdTemplateHelper ? h('div', { class: 'hint', style: 'color:var(--error-color);margin-bottom:8px' }, 'The file magic-cards-template.js is missing in the card folder – the template helper is not available.') : null, noteBox].filter(Boolean), body), this._fsPrev()));
        this._fillEntities(); this._thPaint();
        if (this._mode === 'design') { this._applyStage(); this._renderOverlay(); this._renderSide(); this._zoomFit(); }
      }
      /* when the designer is opened the canvas zoom is chosen so that the whole card fits (once per opening; the zoom can be changed by hand afterwards) */
      _zoomFit(n) {
        if (this._zoomDone) return;
        n = n || 0;
        const cw = this._cw && this._cw.clientWidth;
        if (!cw || !this._stage || !this._stage.isConnected) { if (n < 10) setTimeout(() => this._zoomFit(n + 1), 150); return; }
        if (n < 2) { setTimeout(() => this._zoomFit(n + 1), 200); return; } /* the real height of a card without a fixed height is known only after the preview is drawn */
        this._zoomDone = true;
        const dv = DEVICES.find((x) => x[0] === this._dev && x[2]);
        const W = Math.max(this._cw0(), dv ? dv[2] : 0), H = this._autoH || this._ch0() || 1;
        const fs = false;
        const f = Math.min(1, (cw - 24) / Math.max(W, 1), fs ? 1 : (Math.round(window.innerHeight * 0.6) - 44) / Math.max(H, 1));
        if (!(f < 0.98) && !fs) return;
        const z = f < 0.98 ? Math.max(0.25, Math.floor(f * 20) / 20) : 1;
        if (z === this._zoom) return;
        this._iz = 1; this._zoom = z; this._build();
      }
      /* the zoom of the canvas window (set by the selection / by the fit); Ctrl + wheel zooms only the content inside the window (this._iz), this._zoom is the effective zoom */
      _zb() { return Math.round(this._zoom / (this._iz || 1) * 1000) / 1000; }
      /* Space + drag (or the middle button) moves the zoomed canvas content inside its window */
      _spKeys(on) {
        if (!this._spD) {
          const typing = (e) => { const t = (e.composedPath && e.composedPath()[0]) || e.target; return !!t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable); };
          this._spD = (e) => { if (e.key === 'Alt' && this._cw && this._cwOver) { this._cw.classList.add('rotm'); e.preventDefault(); } if (e.code !== 'Space' || !this._cwOver || typing(e)) return; e.preventDefault(); if (!this._space) { this._space = true; if (this._cw) this._cw.style.cursor = 'grab'; } };
          this._spU = (e) => { if ((e.key === 'Alt' || e.type === 'blur') && this._cw) { this._cw.classList.remove('rotm'); if (e.key === 'Alt') e.preventDefault(); } if (e.code !== 'Space' && e.type !== 'blur') return; this._space = false; if (this._cw) this._cw.style.cursor = ''; };
        }
        const f = on ? 'addEventListener' : 'removeEventListener';
        document[f]('keydown', this._spD, true); document[f]('keyup', this._spU, true); window[f]('blur', this._spU);
      }
      _panStart(e) {
        e.preventDefault(); e.stopPropagation();
        const cw = this._cw, x0 = e.clientX, y0 = e.clientY, sl = cw.scrollLeft, st = cw.scrollTop, cur = cw.style.cursor;
        cw.style.cursor = 'grabbing';
        const mv = (ev) => { cw.scrollLeft = sl - (ev.clientX - x0); cw.scrollTop = st - (ev.clientY - y0); };
        const up = () => { window.removeEventListener('pointermove', mv, true); window.removeEventListener('pointerup', up, true); window.removeEventListener('pointercancel', up, true); cw.style.cursor = this._space ? 'grab' : (cur === 'grabbing' ? '' : cur); };
        window.addEventListener('pointermove', mv, true); window.addEventListener('pointerup', up, true); window.addEventListener('pointercancel', up, true);
      }
      _wheelZoom(e) {
        if (!(e.ctrlKey || e.metaKey) || !this._stage || !this._cw) return;
        e.preventDefault();
        const z0 = this._zoom || 1, zb = this._zb(), sr = this._stage.getBoundingClientRect();
        const sx = (e.clientX - sr.left) / z0, sy = (e.clientY - sr.top) / z0; /* the point of the card under the cursor */
        let iz = (this._iz || 1) * (e.deltaY < 0 ? 1.12 : 1 / 1.12);
        iz = Math.max(0.25 / zb, Math.min(6 / zb, iz)); if (Math.abs(iz - 1) < 0.03) iz = 1;
        const z1 = zb * iz; if (Math.abs(z1 - z0) < 0.0005) return;
        this._iz = iz; this._zoom = z1;
        this._applyStage(); this._renderOverlay();
        const nr = this._stage.getBoundingClientRect(); /* keep the point under the cursor in place */
        this._cw.scrollLeft += nr.left + sx * z1 - e.clientX; this._cw.scrollTop += nr.top + sy * z1 - e.clientY;
      }

      _buildDesign(body) {
        this._selBtns = [];
        /* one "+ Object" button with a menu (icon + name), the list is alphabetical; a popover in the top layer so it also lies above the HA dialog */
        const kinds = [...Object.keys(KIND_LABEL).map((k) => [KIND_LABEL[k], KIND_ICON[k], () => this._add(k)]), ['Countdown', 'mdi:timer-sand', () => this._add('slider', 'countdown')], ['Tabs', 'mdi:tab', () => this._add('group', 'tabs')]].sort((a, b) => a[0].localeCompare(b[0]));
        const menu = h('div', { class: 'objmenu', popover: 'auto' }, kinds.map(([l, ic, fn]) => h('button', { type: 'button', class: 'om', onclick: () => { try { menu.hidePopover(); } catch (e) { /* */ } fn(); } }, h('ha-icon', { icon: ic }), l)));
        const addB = h('button', { class: 'tb addobj', title: 'Add an object', onclick: () => {
          const r = addB.getBoundingClientRect(); menu.style.left = Math.round(r.left) + 'px'; menu.style.top = Math.round(r.bottom + 4) + 'px';
          try { menu.togglePopover(); } catch (e) { /* */ }
          const mr = menu.getBoundingClientRect(); if (mr.bottom > window.innerHeight - 8) menu.style.maxHeight = Math.max(160, window.innerHeight - mr.top - 12) + 'px';
        } }, h('ha-icon', { icon: 'mdi:plus' }), 'Object', h('ha-icon', { icon: 'mdi:menu-down' }));
        const tb = h('div', { class: 'bar' }, addB, menu);
        this._undoB = h('button', { class: 'tb', title: 'Undo (Ctrl+Z)', onclick: () => this._undo() }, h('ha-icon', { icon: 'mdi:undo' }));
        this._redoB = h('button', { class: 'tb', title: 'Redo (Ctrl+Y)', onclick: () => this._redo() }, h('ha-icon', { icon: 'mdi:redo' }));
        this._rec(); this._histBtns();
        const tb2 = h('div', { class: 'bar' },
          this._undoB, this._redoB,
          h('button', { class: 'tb', title: 'Export the selected objects (or the whole card) as a .json template for sharing', onclick: () => this._libDlg('export', (this._ms && this._ms.size > 1) || this._sel ? 'selection' : 'card') }, h('ha-icon', { icon: 'mdi:export-variant' }), 'Export'),
          h('label', { class: 'hint', style: 'display:flex;align-items:center;gap:4px' }, h('input', { type: 'checkbox', checked: this._asChild, onchange: (e) => { this._asChild = e.target.checked; } }), 'add to selected'),
          (() => { const s = h('select', { style: 'width:auto', title: 'Zoom' }, [0.25, 0.5, 0.75, 1, 1.5, 2].concat([0.25, 0.5, 0.75, 1, 1.5, 2].includes(this._zb()) ? [] : [this._zb()]).sort((a, b) => a - b).map((z) => h('option', { value: z, selected: this._zb() === z }, Math.round(z * 100) + ' %')));
            s.addEventListener('change', () => { this._iz = 1; this._zoom = +s.value; this._applyStage(); this._renderOverlay(); }); return s; })(),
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
            const msg = h('span', { class: 'hint' }), b = h('button', { class: 'tb', title: 'Reads the actual size of this card on the dashboard (behind the editor window) and sets it as the preview size so the canvas matches the real card.', onclick: () => { msg.textContent = this._measTxt = this._measureReal(); } }, h('ha-icon', { icon: 'mdi:ruler' }), 'size from dashboard');
            msg.textContent = this._measTxt || ''; this._measMsg = msg;
            return h('span', { style: 'display:flex;align-items:center;gap:6px;flex-wrap:wrap' }, b, msg);
          })(),
          h('label', { class: 'hint', style: 'display:flex;align-items:center;gap:4px', title: 'Shows the cells of the card grid as dashed lines on the canvas (in grid mode)' }, h('input', { type: 'checkbox', checked: this._glOn(), onchange: (e) => { try { localStorage.setItem('mcd-gl', e.target.checked ? '1' : '0'); } catch (x) { /* */ } this._renderOverlay(); } }), 'grid lines'),
          (() => { const s = h('select', { style: 'width:auto', title: 'Grid' }, [1, 5, 10, 20].map((g) => h('option', { value: g, selected: this._grid === g }, 'grid ' + g + 'px')));
            s.addEventListener('change', () => { this._grid = +s.value; }); return s; })());
        /* the first row: + Object, Undo, Redo, Export, size from dashboard, grid lines + grid; the rest stays in the second row */
        { const kk = [...tb2.children]; if (kk.length === 11) [0, 1, 2, 8, 9, 10].forEach((n) => tb.append(kk[n])); }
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
        this._cw.addEventListener('wheel', (e) => this._wheelZoom(e), { passive: false });
        this._cw.addEventListener('pointerenter', () => { this._cwOver = true; });
        this._cw.addEventListener('pointerleave', () => { this._cwOver = false; });
        this._cw.addEventListener('pointerdown', (e) => { if (e.button === 1 || (e.button === 0 && this._space)) this._panStart(e); }, true); /* the capture phase: before the objects and the selection rectangle react */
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
        const nudge = h('div', { class: 'hint', style: 'margin:2px 0 6px' }, 'Fine nudge: select an object and use the arrows (1 px, Shift = 10 px, Alt = 0.5 px). Shift/Ctrl+click or dragging a rectangle over the empty canvas selects multiple objects (they move together). Ctrl+D duplicates, Ctrl+C / Ctrl+V copies and pastes a layer, Delete removes an object, locked layers do not move. Dragging a handle: Shift keeps the proportions, Ctrl resizes from the center (Ctrl+Shift = both). Hold Alt: the corners turn into rotation handles (Alt + Shift = 15° steps).');
        this._nudgeHint = nudge;
        body.append(h('div', { class: 'pinned' }, tb, tb2, this._cw), nudge, this._side);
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
          this._autoFit([...this._ms]);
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
        this._autoFit([o.id]);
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
          const f = this._find(id); const c = clone(f.o); /* locks are copied as they are */
          this._reid(c); c.name = (c.name || '') + ' (copy)';
          f.list.splice(f.i + 1, 0, c); created.push(c.id);
          if (gridOn(this._cfg) && !f.parent) this._absNew(c);
        });
        this._emit(); this._build(); if (created.length) this._setMulti(created); try { this._cw.focus({ preventScroll: true }); } catch (er) { /* */ }
      }
      /* alignment of the selected objects (only those with a position in px) */
      _alignMulti(mode) {
        /* only objects that really sit by X / Y: not the ones in a grid cell (area by ID) or in a row / column group – their left / top is ignored, so moving them only shifts the frame */
        const freeXY = (o) => { const f = this._find(o.id), par = f && f.parent; if (par) { const d = (par.group || {}).dir; return !(d === 'row' || d === 'column' || (d === 'grid' && !o.abs)); } return !(this._gon() && !o.abs); };
        const all = this._multiTargets(), skipped = all.filter((o) => !freeXY(o)).length;
        if (skipped && all.length - skipped < 2) { this._note = ['Aligning by X / Y works only for objects placed absolutely. The selected objects are positioned by the grid / the row or column layout of their group (set their alignment in “Size and position” – vertical / horizontal alignment).']; this._build(); return; }
        /* the size: from the settings when it is in px, otherwise the measured size on the canvas (e.g. a camera with only a width + aspect ratio, or a size in %) */
        const pxv = (v) => v != null && /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim());
        const sizeOf = (o) => { const m = (this._msR || {})[o.id]; const w = pxv(o.css.width) ? num(o.css.width) : m ? m.w : null, h = pxv(o.css.height) ? num(o.css.height) : m ? m.h : null; return w != null && h != null ? { w, h } : null; };
        const ob = all.filter(freeXY).filter((o) => pxv(o.css.left) && pxv(o.css.top) && sizeOf(o));
        if (ob.length < 2) { this._note = ['Objects placed by left / top in px can be aligned (not the ones anchored right / bottom or positioned in %).']; this._build(); return; }
        const R = ob.map((o) => ({ o, l: num(o.css.left), t: num(o.css.top), w: sizeOf(o).w, h: sizeOf(o).h }));
        const L = Math.min(...R.map((r) => r.l)), Rr = Math.max(...R.map((r) => r.l + r.w)), T = Math.min(...R.map((r) => r.t)), B = Math.max(...R.map((r) => r.t + r.h));
        R.forEach((r) => {
          if (mode === 'l') r.o.css.left = L + 'px'; else if (mode === 'r') r.o.css.left = Math.round(Rr - r.w) + 'px'; else if (mode === 'c') r.o.css.left = Math.round((L + Rr) / 2 - r.w / 2) + 'px';
          else if (mode === 't') r.o.css.top = T + 'px'; else if (mode === 'b') r.o.css.top = Math.round(B - r.h) + 'px'; else if (mode === 'm') r.o.css.top = Math.round((T + B) / 2 - r.h / 2) + 'px';
        });
        this._changed();
      }
      /* object in a card state: the same sections as in the base (the selection “+ Add setting…”), only the difference from the base is stored in the state (the same shape as an object state by entity) */
      _objStateFull(real) {
        const st = this._st;
        walk(this._cfg.objects, (x) => { if (x === real || !x.states) return; Object.keys(x.states).forEach((k) => { const v = x.states[k]; if (v && !Object.keys(v).length) delete x.states[k]; }); if (!Object.keys(x.states).length) delete x.states; });
        real.states = real.states || {};
        const sd = (real.states[st] = real.states[st] || {});
        this._sdSyncs = [];
        const saved = Object.assign({}, this._pos), savedMsg = this._imgMsg;
        const sub = this._props(this._ostLayer(real, sd), { state: true, pfx: 'cs_', sd, cs: true });
        this._pos = saved; this._imgMsg = savedMsg;
        return h('div', { class: 'props' }, h('div', { class: 'sec' }, 'Object “' + (real.name || real.id) + '“ in this state'),
          h('div', { class: 'hint', style: 'margin-bottom:8px' }, 'The sections are the same as in the base – add them with “+ Add setting…”. Only the difference from the base is stored in this state; the base and the other states stay as they are. The position and size can also be changed on the canvas.'),
          sub);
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
          h('div', { class: 'g2' }, this._anchorTxt('X (right)', o, 'right', 'left'), this._anchorTxt('Y (bottom)', o, 'bottom', 'top')),
          /* show / hide in this state (hidden in the base + visible here = an object only for this state) */
          this._cssSel('Visibility in this state', o, 'visibility', [['', '(as in the base)'], ['visible', 'visible'], ['hidden', 'hidden – not shown, not clickable']]),
          this._cssTxt('Opacity in this state', o, 'opacity', { ph: '1', hint: '0 = invisible, 1 = fully visible.' }));
      }
      /* Several objects selected: scale them together (position, size and, when ticked, the px values of rounding, shadows, blur, borders, font) - a slider (live, 100 % = as it is now; after the release it returns to 100 %) and +/- 10 % buttons.
         Works for any selection of objects set in px (also locked ones are skipped, as everywhere in the multi selection), the anchor is the top left corner of the selection. */
      _scaleMultiForm() {
        const fxOn = () => { try { return localStorage.getItem('mcd-msc-fx') !== '0'; } catch (er) { return true; } };
        const r1 = (v) => Math.round(v * 10) / 10, isPx = (v) => v != null && v !== '' && /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim());
        const sc = (s, k) => String(s).replace(/(-?\d*\.?\d+)px\b/g, (m, a) => r1(parseFloat(a) * k) + 'px');
        const FX = ['border-radius', 'box-shadow', 'text-shadow', 'filter', 'backdrop-filter', '-webkit-backdrop-filter', 'border-width', 'border', 'font-size', 'letter-spacing', 'padding'];
        let snap = null;
        const take = () => {
          const T = this._multiTargets(); if (!T.length) return null;
          const S = T.map((o) => ({ o, css: Object.assign({}, o.css || {}), icon_size: o.icon_size, icon_shadow: o.icon_shadow, lens: o.lens ? clone(o.lens) : undefined, rims: o.rims ? clone(o.rims) : undefined }));
          const Ls = S.filter((s) => isPx(s.css.left)).map((s) => num(s.css.left)), Ts = S.filter((s) => isPx(s.css.top)).map((s) => num(s.css.top));
          return { S, L0: Ls.length ? Math.min(...Ls) : 0, T0: Ts.length ? Math.min(...Ts) : 0 };
        };
        const apply = (k) => {
          if (!snap) return; const fx = fxOn();
          snap.S.forEach((s) => {
            const c = s.o.css = s.o.css || {};
            if (isPx(s.css.left)) c.left = r1(snap.L0 + (num(s.css.left) - snap.L0) * k) + 'px';
            if (isPx(s.css.top)) c.top = r1(snap.T0 + (num(s.css.top) - snap.T0) * k) + 'px';
            if (isPx(s.css.width) && s.css.width !== '') c.width = Math.max(1, r1(num(s.css.width) * k)) + 'px';
            if (isPx(s.css.height) && s.css.height !== '') c.height = Math.max(1, r1(num(s.css.height) * k)) + 'px';
            if (fx) {
              FX.forEach((p) => { if (typeof s.css[p] === 'string' && /px\b/.test(s.css[p])) c[p] = sc(s.css[p], k); });
              if (typeof s.icon_size === 'string' && /px\b/.test(s.icon_size)) s.o.icon_size = sc(s.icon_size, k);
              if (typeof s.icon_shadow === 'string' && /px\b/.test(s.icon_shadow)) s.o.icon_shadow = sc(s.icon_shadow, k);
              if (s.lens && s.lens.blur !== undefined && s.lens.blur !== '' && !isNaN(+s.lens.blur)) s.o.lens = Object.assign({}, s.lens, { blur: r1(+s.lens.blur * k) });
              if (Array.isArray(s.rims)) s.o.rims = s.rims.map((q) => Object.assign({}, q, { off: q.off !== undefined && q.off !== '' ? r1(+q.off * k) : q.off, w: q.w !== undefined && q.w !== '' ? r1(+q.w * k) : q.w, blur: q.blur !== undefined && q.blur !== '' ? r1(+q.blur * k) : q.blur }));
            }
          });
        };
        const done = () => { this._autoFit([...this._ms]); this._emit(); this._renderOverlay(); snap = null; };
        const val = h('span', { style: 'font-size:12px;min-width:44px;text-align:right' }, '100 %');
        const rg = h('input', { type: 'range', min: 25, max: 300, step: 1, value: 100, style: 'flex:1;min-width:0' });
        rg.addEventListener('pointerdown', () => { snap = take(); });
        rg.addEventListener('input', () => { if (!snap) snap = take(); val.textContent = rg.value + ' %'; apply(+rg.value / 100); this._schedule(); });
        rg.addEventListener('change', () => { if (snap) done(); rg.value = 100; val.textContent = '100 %'; });
        const step = (k) => () => { snap = take(); if (!snap) return; apply(k); done(); };
        const skipped = this._ms.size - this._multiTargets().length;
        return h('div', { class: 'f' },
          h('div', { class: 'hint' }, 'Scale together (keeps the proportions and the distances between the objects; the top left corner of the selection stays):'),
          h('div', { style: 'display:flex;align-items:center;gap:8px;margin:4px 0' }, rg, val, h('button', { class: 'tb', title: 'Smaller by 10 %', onclick: step(0.9) }, '?10 %'), h('button', { class: 'tb', title: 'Bigger by 10 %', onclick: step(1.1) }, '+10 %')),
          this._chk('Also scale the rounding, shadows, blur, borders and font (px values)', () => fxOn(), (v) => { try { localStorage.setItem('mcd-msc-fx', v ? '1' : '0'); } catch (er) { /* */ } }),
          skipped > 0 ? h('div', { class: 'hint', style: 'color:#e65100' }, skipped + ' of the selected objects are locked or inside a selected group and are not scaled - unlock them (the lock icon in the layers) to scale them too.') : null);
      }      _multiPanel() {
        const n = this._ms.size;
        const al = (icon, title, m) => h('button', { class: 'tb', title, onclick: () => this._alignMulti(m) }, h('ha-icon', { icon }));
        return h('div', { class: 'f' },
          h('div', { class: 'sec' }, 'Selected objects: ' + n),
          h('div', { class: 'hint', style: 'margin:4px 0 8px' }, 'Drag any of them and all move. The arrows move them by 1 px (Shift = 10 px). Shift/Ctrl+click adds or removes an object, Ctrl+G puts them into a group, Esc clears the selection. Properties are edited one at a time; the size of all of them together is set below (Scale together) or with the frame on the canvas.'),
          this._scaleMultiForm(),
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
        /* a height in % (the card fills its place on the dashboard) with a grid: the real card grows with the content (_fit), so the canvas does too – the content height is measured with the host collapsed */
        const relH = !pxv(so.height) && this._cfg.height != null && isRelDim(this._cfg.height) && this._gon() && !(this._cfg.grid_options && this._cfg.grid_options.rows);
        if (relH && this._prev && this._prev._cur && this._prev._cur.shadowRoot) {
          const g0 = this._prev._cur.shadowRoot.querySelector('ha-card > div');
          if (g0) {
            const ph = this._prevHost.style.height; this._prevHost.style.height = '0px';
            const need = Math.ceil(g0.scrollHeight); this._prevHost.style.height = ph;
            if (need > H) H = need;
          }
          if (Math.abs((this._autoH || 0) - H) > 0.5) { this._autoH = H; requestAnimationFrame(() => this._applyStage && this._applyStage()); }
          else if (!this._relT) this._relT = setTimeout(() => { this._relT = 0; if (this._applyStage && this._stage && this._stage.isConnected) this._applyStage(); }, 150); /* the preview is redrawn a moment after a change – measure once more */
        }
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
          const zb = this._zb(), hh = this._cwH || Math.min(H * zb + 44, Math.round(window.innerHeight * 0.6));
          this._cwAuto = hh; this._cw.style.height = Math.round(hh) + 'px';
        }
        if (this._fpWin) this._fpApply();
      }
      _updateStage() {
        if (!this._prev) return;
        /* a change that moves / resizes / adds nothing (color, opacity, glass, text ...) updates the card on the canvas IN PLACE (soft setConfig: only what changed is written, ~3x faster, animations keep running); anything else rebuilds it */
        const pc = this._pcfg(); let soft = false;
        try { soft = !!this._stPrev && !this._loudDiff(this._stPrev, pc); this._stPrev = clone(pc); } catch (e) { this._stPrev = null; }
        this._prev.setConfig(pc, soft); this._applyStage(); this._renderOverlay();
      }
      _syncPos() {
        const o = this._layer(this._o); if (!o) return;
        ['left', 'top', 'width', 'height'].forEach((p) => { if (this._pos[p] && this._pos[p].isConnected) this._pos[p].value = o.css[p] || ''; });
        ['x', 'y'].forEach((a) => { const e = this._pos['c' + a]; if (e && e.isConnected && document.activeElement !== e && (e.getRootNode().activeElement !== e)) e.value = this._cenGet(o, a); });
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
        const cfg = this._pcfg(), w0 = this._cw0(); /* the same width as on the canvas (a % width is taken from the preview width) */
        const el = document.createElement('magic-cards'); el._noPopupHide = true; el.style.cssText = 'display:block';
        el.setConfig(cfg); if (this._hass) el.hass = this._hass;
        const inner = h('div', { style: 'position:absolute;left:0;top:0;transform-origin:0 0;pointer-events:none;width:' + w0 + 'px' }, el);
        const wrap = h('div', { style: 'position:relative;overflow:hidden;border-radius:8px;border:1px solid var(--divider-color,#ddd);box-sizing:border-box;max-width:100%;'+(slot._pvs?'width:'+slot._pvs[0]+'px;height:'+slot._pvs[1]+'px;':'height:60px;')+'background:' + (this._thBgCss() || 'var(--card-background-color,#fff)') }, inner);
        slot.replaceChildren(h('div', { class: 'hint', style: 'margin:0 0 4px' }, 'Live preview (' + Math.round(w0) + ' px)'), wrap);
        const fit = () => {
          if (!wrap.isConnected) return; const w = inner.offsetWidth, hh = inner.offsetHeight; if (!w || !hh) return;
          const k = Math.min(1, 322 / w, 260 / hh); inner.style.transform = 'scale(' + k + ')'; wrap.style.width = Math.ceil(w * k + 2) + 'px'; wrap.style.height = Math.ceil(hh * k + 2) + 'px'; slot._pvs = [Math.ceil(w * k + 2), Math.ceil(hh * k + 2)]; /* the next redraw starts at this size, the panel does not jump */
        };
        [60, 300, 800, 1600].forEach((t) => setTimeout(fit, t));
      }
      /* the cells of the card grid as white dashed lines on the canvas (by the real, computed size of the tracks) */
      _glOn() { try { return localStorage.getItem('mcd-gl') !== '0'; } catch (e) { return true; } }
      /* the element of an object in the preview (searched through the nested cards) */
      _fieldEl(id) {
        const deep = (root) => { const el = root.getElementById ? root.getElementById(id) : null; if (el) return el; for (const n of root.querySelectorAll('*')) { if (n.shadowRoot) { const r = deep(n.shadowRoot); if (r) return r; } } return null; };
        try { return deep(this._prev._cur.shadowRoot); } catch (e) { return null; }
      }
      /* the grid cells as dashed lines: of the main card, or (with el = the element of a Grid group) of that group */
      _gridLines(el) {
        if (!this._glOn()) return true;
        try {
          const deep = (root) => { const el = root.getElementById ? root.getElementById('container') : null; if (el) return el; for (const n of root.querySelectorAll('*')) { if (n.shadowRoot) { const r = deep(n.shadowRoot); if (r) return r; } } return null; };
          const g = deep(el || this._prev._cur.shadowRoot); if (!g) return false;
          const cs = getComputedStyle(g); if (cs.display !== 'grid') return false;
          const cols = cs.gridTemplateColumns.split(/\s+/).map(parseFloat).filter((v) => !isNaN(v)), rows = cs.gridTemplateRows.split(/\s+/).map(parseFloat).filter((v) => !isNaN(v));
          if (!cols.length || !rows.length) return false;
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
          return true;
        } catch (e) { return false; }
      }
      /* an object that is not in any area of the grid of the shown state (it is placed by X / Y) */
      _unplaced(o) {
        const c = this._cfg, g = (this._st && c.states && c.states[this._st] && c.states[this._st].grid) || c.grid;
        if (!g || !Array.isArray(g.areas)) return false;
        return !new Set(g.areas.join(' ').split(/\s+/)).has(o.id);
      }
      _renderOverlay() {
        if (!this._ov) return;
        this._pruneMs();
        /* the old overlay stays until the new one is complete (a redraw of the card during a drag would otherwise blink the frames and the grid) */
        const prevKids = [...this._ov.childNodes]; let miss = false; this._msR = {};
        const gridMode = this._gon();
        let wantM = gridMode;
        /* the field of an object in a group lives in a nested card (its own shadow root) – searched in depth */
        const deepEl = (root, id) => {
          const el = root.getElementById ? root.getElementById(id) : null; if (el) return el;
          for (const n of root.querySelectorAll('*')) { if (n.shadowRoot) { const r = deepEl(n.shadowRoot, id); if (r) return r; } }
          return null;
        };
        const meas = (id) => this._measId(id);
        const fixedMap = {}; /* id -> the object cannot be moved on the canvas (grid / flow / locked); used by a locked object that passes the click to its group */
        const draw = (list, ox, oy, top, plk, flow, anc) => (list || []).forEach((o) => {
          if (o.hidden || o.edhide) return;
          const lk = !!(plk || o.locked);
          const oc = this._st ? Object.assign({}, o.css, (((o.states || {})[this._st]) || {}).css || {}) : o.css;
          const isPx = (v) => v == null || v === '' || /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim());
          const unpl = gridMode && top && this._unplaced(o);
          const fixedG = gridMode && top && !o.abs && !unpl;
          const hasMar = !!top && !gridMode && !flow && Object.keys(oc).some((k) => /^margin(-(top|left))?$/.test(k) && String(oc[k]).trim() !== '' && !/^0(px)?(\s+0(px)?)*$/.test(String(oc[k]).trim()));
          const posMissing = !!top && !gridMode && !flow && ((oc.left == null && oc.right == null) || (oc.top == null && oc.bottom == null));
          const needM = !!flow || top && (fixedG || posMissing || hasMar || !isPx(oc.width) || !isPx(oc.height) || !oc.width || !oc.height || oc.bottom != null || oc.right != null) || (!top && !gridMode && ((oc.bottom != null && oc.top == null) || (oc.right != null && oc.left == null) || !isPx(oc.width) || !isPx(oc.height) || !isPx(oc.left) || !isPx(oc.top))); /* an object in a group placed by Bottom / Right: its frame is measured, not computed from Top / Left */
          if (needM) wantM = true;
          const mr = needM ? meas(o.id) : null;
          if ((fixedG || flow) && !mr) { miss = true; return; }
          if (mr && flow && mr.w < 1 && mr.h < 1) return; /* a page of Tabs that is not shown (display: none) has no frame, nor do its objects */
          let x = mr ? mr.x : ox + num(oc.left), y = mr ? mr.y : oy + num(oc.top), w = mr ? mr.w : num(oc.width, 40), hh = mr ? mr.h : num(oc.height, 40);
          /* aspect-ratio with only one side set: the other side follows the ratio (the measured box can be shorter than the picture in a real HA) */
          { const am = /^\s*([\d.]+)\s*(?:\/\s*([\d.]+))?\s*$/.exec(String(oc['aspect-ratio'] || '')); const ar = am ? parseFloat(am[1]) / (am[2] ? parseFloat(am[2]) : 1) : 0;
            if (ar > 0 && isFinite(ar)) { const hasW = oc.width != null && oc.width !== '', hasH = oc.height != null && oc.height !== '';
              if (hasW && !hasH && w > 0) hh = w / ar; else if (hasH && !hasW && hh > 0) w = hh * ar; } }
          const b = h('div', { 'data-id': o.id, class: 'bx' + (this._ms.size > 1 ? (this._ms.has(o.id) ? ' msel' : '') : (o.id === this._sel ? ' sel' : '')) + (lk ? ' lk' : ''), title: (lk ? '🔒 ' : '') + (o.name || o.id),
            style: `left:${x}px;top:${y}px;width:${w}px;height:${hh}px;` + (oc.transform && !mr ? `transform:${oc.transform};transform-origin:${oc['transform-origin'] || '50% 50%'};` : '') });
          const fixed = (gridMode && top && !o.abs && !unpl) || lk || !!flow;
          fixedMap[o.id] = !!fixed;
          if (this._ms.size > 1 && this._ms.has(o.id) && !fixed) this._msR[o.id] = { x, y, w, h: hh }; /* for the common frame of the selection */
          /* a locked object inside an unlocked group: a click on it grabs the nearest unlocked group around it (the group moves together with everything in it; the locked objects cannot be moved against each other) */
          const lkA = lk ? (anc || []).slice().reverse().find((q) => q.kind === 'group' && !this._isLocked(q.id)) : null;
          if (lkA) b.classList.add('lkg'); /* clickable: the click goes to the group */
          if (lkA) b.addEventListener('pointerdown', (e) => {
            if (e.shiftKey || e.ctrlKey || e.metaKey) return;
            const A = lkA;
            e.stopPropagation(); e.preventDefault();
            if (!(this._ms.size > 1 && this._ms.has(A.id))) { this._cvSel = true; try { this._select(A.id); } finally { this._cvSel = false; } }
            if (!fixedMap[A.id]) this._startDrag(e, this._layer(A), 'move', this._ms.size > 1 && this._ms.has(A.id));
          });
          if (!lk) b.addEventListener('pointerdown', (e) => {
            e.stopPropagation(); e.preventDefault();
            if (e.shiftKey || e.ctrlKey || e.metaKey) { this._select(o.id, true); return; }
            const inMulti = this._ms.size > 1 && this._ms.has(o.id);
            /* Select: a click on an already selected object (without movement) expands / closes the list preview on the canvas */
            if (o.kind === 'select' && o.id === this._sel && !inMulti) {
              const x0 = e.clientX, y0 = e.clientY, up = (ev) => { window.removeEventListener('pointerup', up, true); if (Math.abs(ev.clientX - x0) < 4 && Math.abs(ev.clientY - y0) < 4) { this._selOpen = this._selOpen === o.id ? null : o.id; this._updateStage(); this._renderSide(); } };
              window.addEventListener('pointerup', up, true);
            }
            if (!inMulti) { this._cvSel = true; try { this._select(o.id); } finally { this._cvSel = false; } } /* a click on the canvas: only the layer with this object stays expanded */
            if (posMissing && mr) { const L = this._layer(o); L.css = L.css || {}; this._fillPos(o, L.css, mr); }
            if (!fixed || inMulti) this._startDrag(e, this._layer(o), 'move', inMulti);
          });
          if (o.id === this._sel || this._ms.has(o.id)) {
            const cc = ctrOf(o), cx = w / 2 + cc.x, cy = hh / 2 + cc.y;
            b.append(h('div', { class: 'ctr', title: 'Object center', style: `left:${cx}px;top:${cy}px` }));
          }
          if (o.id === this._sel && !this._ms.size && !fixed) ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'].forEach((d) => {
            const hd = h('div', { class: 'hd ' + d });
            hd.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); if (e.altKey && d.length === 2) this._startRotate(e, this._layer(o)); else if (o.kind === 'group' && (o.group || {}).dir === 'free' && (o.children || []).length && !this._st) this._startScaleGroup(e, d, o); else this._startDrag(e, this._layer(o), d); });
            b.append(hd);
          });
          /* object in a grid: the position is given by the cell, but the size (width / height) can be changed by dragging; an empty width / height = fills the cell */
          if ((fixedG || flow) && !lk && o.id === this._sel && !this._ms.size) ['e', 's', 'se'].forEach((d) => {
            const hd = h('div', { class: 'hd ' + d, title: d === 'e' ? 'Drag to change the object width in the cell' : d === 's' ? 'Drag to change the object height in the cell' : 'Drag to change the object width and height in the cell' });
            hd.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); this._startGridResize(e, this._layer(o), d, w, hh); });
            b.append(hd);
          });
          this._ov.append(b);
          if (o.kind === 'group' && (o.group || {}).dir === 'grid' && gridOn({ grid: o.group.grid })) { const fe = this._fieldEl(o.id); if (fe) this._gridLines(fe); } /* the grid of a Grid group is drawn like the card grid */
          draw(o.children, x, y, false, lk, o.kind === 'group' && (o.group || {}).dir !== 'free', (anc || []).concat(o));
        });
        if (gridMode && this._gridLines() === false) miss = true;
        draw(this._cfg.objects, 0, 0, true, false);
        /* several objects selected: one frame around all of them – drag the corners (proportionally) or the sides (X / Y) to resize them together */
        if (this._ms.size > 1) {
          const ids = new Set(this._multiTargets().map((q) => q.id)), R = Object.keys(this._msR).filter((k) => ids.has(k)).map((k) => this._msR[k]);
          if (R.length > 1) {
            const X0 = Math.min(...R.map((r) => r.x)), Y0 = Math.min(...R.map((r) => r.y)), X1 = Math.max(...R.map((r) => r.x + r.w)), Y1 = Math.max(...R.map((r) => r.y + r.h));
            const fr = h('div', { class: 'msbox', style: `left:${X0}px;top:${Y0}px;width:${X1 - X0}px;height:${Y1 - Y0}px` });
            ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'].forEach((d) => {
              const hd = h('div', { class: 'hd ' + d, title: d.length === 2 ? 'Drag to resize all the selected objects together, keeping the proportions' : (d === 'e' || d === 'w' ? 'Drag to change the width of all the selected objects together' : 'Drag to change the height of all the selected objects together') });
              hd.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); this._startScaleMulti(e, d, { x: X0, y: Y0, w: X1 - X0, h: Y1 - Y0 }); });
              fr.append(hd);
            });
            this._ov.append(fr);
          }
        }
        /* handles of the main card (width / height) at the canvas edge; in a state the card size changes in the state changes */
        if (!this._st) ['e', 's', 'se'].forEach((d) => {
          const hd = h('div', { class: 'hd card ' + d, title: d === 'e' ? 'Drag to change the card width' : d === 's' ? 'Drag to change the card height' : 'Drag to change the card width and height' });
          hd.addEventListener('pointerdown', (e) => { e.stopPropagation(); e.preventDefault(); this._startCardDrag(e, d); });
          this._ov.append(hd);
        });
        const newKids = [...this._ov.childNodes].filter((n) => !prevKids.includes(n));
        if (miss && prevKids.length && (this._ovTry = (this._ovTry || 0) + 1) <= 12) {
          newKids.forEach((n) => n.remove()); /* the card is not laid out yet – keep the old frames and try again on the next frame */
          requestAnimationFrame(() => this._renderOverlay && this._ov && this._ov.isConnected && this._renderOverlay());
          return;
        }
        this._ovTry = 0; prevKids.forEach((n) => n.remove());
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
      /* Dragging a handle of a Free group resizes the group TOGETHER WITH ITS CONTENT (also the locked objects and the groups inside): corners keep the proportions, the sides change only the width or only the height.
         The position, size and (when the "Also scale ..." option of Scale together is on) the px values of rounding, shadows, blur, borders and font of every object inside are multiplied. */
      /* the snapshot of a Free group and of everything inside it + apply(sx, sy, k): sets the content to the snapshot scaled by sx / sy (k = the factor for the px values of rounding, shadows, blur ...). Used by the handles (_startScaleGroup) and by the typed Width / Height. null when the box is not in px. */
      _grpScaler(o) {
        const px = (v) => v != null && v !== '' && /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim()), c = o.css || {};
        if (![c.left, c.top, c.width, c.height].every(px)) return null;
        const r1 = (v) => Math.round(v * 10) / 10, W0 = num(c.width), H0 = num(c.height), L0 = num(c.left), T0 = num(c.top);
        let fx = true; try { fx = localStorage.getItem('mcd-msc-fx') !== '0'; } catch (er) { /* */ }
        const FX = ['border-radius', 'box-shadow', 'text-shadow', 'filter', 'backdrop-filter', '-webkit-backdrop-filter', 'border-width', 'border', 'font-size', 'letter-spacing', 'padding'];
        const sc = (s, k) => String(s).replace(/(-?\d*\.?\d+)px\b/g, (m, a) => r1(parseFloat(a) * k) + 'px');
        const snap = (list) => (list || []).filter(Boolean).map((ch) => ({ ch, css: Object.assign({}, ch.css || {}), icon_size: ch.icon_size, icon_shadow: ch.icon_shadow, lens: ch.lens ? clone(ch.lens) : undefined, rims: ch.rims ? clone(ch.rims) : undefined, kids: snap(ch.children) }));
        const S = snap(o.children);
        const apply = (list, sx, sy, k) => list.forEach((s) => {
          const cc = s.ch.css = s.ch.css || {};
          if (px(s.css.left)) cc.left = r1(num(s.css.left) * sx) + 'px';
          if (px(s.css.top)) cc.top = r1(num(s.css.top) * sy) + 'px';
          if (px(s.css.width)) cc.width = Math.max(1, r1(num(s.css.width) * sx)) + 'px';
          if (px(s.css.height)) cc.height = Math.max(1, r1(num(s.css.height) * sy)) + 'px';
          if (fx) {
            FX.forEach((p) => { if (typeof s.css[p] === 'string' && /px\b/.test(s.css[p])) cc[p] = sc(s.css[p], k); });
            if (typeof s.icon_size === 'string' && /px\b/.test(s.icon_size)) s.ch.icon_size = sc(s.icon_size, k);
            if (typeof s.icon_shadow === 'string' && /px\b/.test(s.icon_shadow)) s.ch.icon_shadow = sc(s.icon_shadow, k);
            if (s.lens && s.lens.blur !== undefined && s.lens.blur !== '' && !isNaN(+s.lens.blur)) s.ch.lens = Object.assign({}, s.lens, { blur: r1(+s.lens.blur * k) });
            if (Array.isArray(s.rims)) s.ch.rims = s.rims.map((q) => Object.assign({}, q, { off: q.off !== undefined && q.off !== '' ? r1(+q.off * k) : q.off, w: q.w !== undefined && q.w !== '' ? r1(+q.w * k) : q.w, blur: q.blur !== undefined && q.blur !== '' ? r1(+q.blur * k) : q.blur }));
          }
          apply(s.kids, sx, sy, k);
        });
        return { W0, H0, L0, T0, apply: (sx, sy, k) => apply(S, sx, sy, k) };
      }
      _startScaleGroup(e, mode, o) {
        try { this._cw.focus({ preventScroll: true }); } catch (er) { /* */ }
        const GS = this._grpScaler(o), c = o.css || {};
        if (!GS) return this._startDrag(e, this._layer(o), mode);
        const z = this._zoom, r1 = (v) => Math.round(v * 10) / 10, { W0, H0, L0, T0 } = GS;        const e0 = mode.includes('e'), w0 = mode.includes('w'), n0 = mode.includes('n'), s0 = mode.includes('s'), corner = mode.length === 2;
        let moved = false;
        const mv = (ev) => {
          const dx = (ev.clientX - e.clientX) / z, dy = (ev.clientY - e.clientY) / z; moved = true;
          let sx = e0 ? (W0 + dx) / W0 : w0 ? (W0 - dx) / W0 : 1, sy = s0 ? (H0 + dy) / H0 : n0 ? (H0 - dy) / H0 : 1;
          if (corner) { const k0 = Math.abs(sx - 1) >= Math.abs(sy - 1) ? sx : sy; sx = sy = k0; }
          sx = Math.max(0.05, sx); sy = Math.max(0.05, sy);
          c.width = r1(W0 * sx) + 'px'; c.height = r1(H0 * sy) + 'px';
          c.left = r1(w0 ? L0 + W0 - W0 * sx : L0) + 'px'; c.top = r1(n0 ? T0 + H0 - H0 * sy : T0) + 'px';
          GS.apply(sx, sy, corner ? sx : (sx + sy) / 2);
          this._schedule();
        };
        const up = () => {
          window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          if (moved) { this._emit(); this._renderOverlay(); this._renderSide2 && this._renderSide2(); }
        };
        window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      }      /* resizing all the selected objects together by the common frame: corners keep the proportions, the sides change only X or Y */
      _startScaleMulti(e, mode, box) {
        try { this._cw.focus({ preventScroll: true }); } catch (er) { /* */ }
        const z = this._zoom, g = this._grid || 1, sn = (v) => Math.round(v / g) * g, isPx = (v) => v == null || v === '' || /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim());
        const T = this._multiTargets().filter((q) => this._msR[q.id]).map((q) => {
          const c = q.css, r = this._msR[q.id], am = /^\s*([\d.]+)\s*(?:\/\s*([\d.]+))?\s*$/.exec(String(c['aspect-ratio'] || '')), hasAR = !!am && parseFloat(am[1]) > 0;
          const hasW = c.width != null && c.width !== '', hasH = c.height != null && c.height !== '';
          return { q, c, r, l: num(c.left), t: num(c.top), rt: num(c.right), b: num(c.bottom), uR: c.left == null && c.right != null, uB: c.top == null && c.bottom != null,
            byW: hasAR && hasW && !hasH, byH: hasAR && hasH && !hasW, wOk: !(hasW && !isPx(c.width)), hOk: !(hasH && !isPx(c.height)), pxL: isPx(c.left) && isPx(c.right), pxT: isPx(c.top) && isPx(c.bottom) };
        });
        if (!T.length) return;
        const e0 = mode.includes('e'), w0 = mode.includes('w'), n0 = mode.includes('n'), s0 = mode.includes('s'), corner = mode.length === 2;
        const ax = e0 ? box.x : w0 ? box.x + box.w : box.x, ay = s0 ? box.y : n0 ? box.y + box.h : box.y;
        let moved = false;
        const mv = (ev) => {
          const dx = (ev.clientX - e.clientX) / z, dy = (ev.clientY - e.clientY) / z; moved = true;
          let sx = e0 ? (box.w + dx) / box.w : w0 ? (box.w - dx) / box.w : 1, sy = s0 ? (box.h + dy) / box.h : n0 ? (box.h - dy) / box.h : 1;
          if (corner) { const k = Math.abs(sx - 1) >= Math.abs(sy - 1) ? sx : sy; sx = sy = k; }
          sx = Math.max(0.05, sx); sy = Math.max(0.05, sy);
          T.forEach((o) => {
            const { c, r } = o, nx = ax + (r.x - ax) * sx, ny = ay + (r.y - ay) * sy;
            let nw = r.w * sx, nh = r.h * sy;
            if (o.byW) { nw = r.w * (e0 || w0 ? sx : sy); nh = r.h * (e0 || w0 ? sx : sy); } else if (o.byH) { nh = r.h * (n0 || s0 ? sy : sx); nw = r.w * (n0 || s0 ? sy : sx); }
            if (o.pxL) { if (o.uR) c.right = sn(o.rt - ((nx - r.x) + (nw - r.w))) + 'px'; else c.left = sn(o.l + (nx - r.x)) + 'px'; }
            if (o.pxT) { if (o.uB) c.bottom = sn(o.b - ((ny - r.y) + (nh - r.h))) + 'px'; else c.top = sn(o.t + (ny - r.y)) + 'px'; }
            if (o.wOk && !o.byH) c.width = Math.max(1, sn(nw)) + 'px';
            if (o.hOk && !o.byW) c.height = Math.max(1, sn(nh)) + 'px';
          });
          this._schedule();
        };
        const up = () => {
          window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          if (moved) { this._autoFit([...this._ms]); this._emit(); this._renderOverlay(); }
        };
        window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
      }
      /* Alt + a corner handle: rotates the whole object around its center (the cross); Shift = steps of 15° */
      _startRotate(e, o) {
        try { this._cw.focus({ preventScroll: true }); } catch (er) { /* */ }
        const css = o.css, bx = e.target && e.target.closest && e.target.closest('.bx'); if (!bx) return;
        const c = bx.querySelector('.ctr'), r = (c || bx).getBoundingClientRect(), px = r.left + r.width / 2, py = r.top + r.height / 2;
        const RX = /rotate\((-?[\d.]+)deg\)/, m0 = RX.exec(css.transform || ''), r0 = m0 ? parseFloat(m0[1]) : 0;
        const ang = (ev) => Math.atan2(ev.clientY - py, ev.clientX - px) * 180 / Math.PI, a0 = ang(e);
        let moved = false;
        const mv = (ev) => {
          let v = r0 + ang(ev) - a0; if (ev.shiftKey) v = Math.round(v / 15) * 15;
          v = Math.round((((v + 180) % 360 + 360) % 360 - 180) * 10) / 10; moved = true;
          let t = css.transform || '';
          if (RX.test(t)) t = t.replace(RX, v === 0 ? '' : `rotate(${v}deg)`); else if (v !== 0) t = `rotate(${v}deg) ` + t;
          t = t.trim(); if (t) css.transform = t; else delete css.transform;
          this._schedule(); this._renderOverlay();
        };
        const up = () => {
          window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          if (moved) { this._emit(); this._renderOverlay(); this._renderSide(); }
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
        const AR = (() => { const m = /^\s*([\d.]+)\s*(?:\/\s*([\d.]+))?\s*$/.exec(String(css['aspect-ratio'] || '')); if (!m || mode === 'move') return null; const r = parseFloat(m[1]) / (m[2] ? parseFloat(m[2]) : 1); if (!(r > 0)) return null; const hw = css.width != null && css.width !== '', hh0 = css.height != null && css.height !== ''; return { r, byW: hw && !hh0, byH: hh0 && !hw }; })();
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
            const cen = ev.ctrlKey || ev.metaKey, k2 = cen ? 2 : 1; /* Ctrl: the box grows / shrinks to both sides (from its center) */
            if (mode.includes('e')) w = Math.max(1, sn(s.w + k2 * dx));
            if (mode.includes('s')) hh = Math.max(1, sn(s.h + k2 * dy));
            if (mode.includes('w')) { w = Math.max(1, sn(s.w - k2 * dx)); l = s.l + (s.w - w); }
            if (mode.includes('n')) { hh = Math.max(1, sn(s.h - k2 * dy)); t = s.t + (s.h - hh); }
            if (ev.shiftKey && !(AR && (AR.byW || AR.byH)) && s.w > 0 && s.h > 0) { /* Shift: keep the proportions of the box (a corner follows the bigger change, a side scales the other dimension too) */
              const hz = mode.includes('e') || mode.includes('w'), vt = mode.includes('n') || mode.includes('s'), kx = w / s.w, ky = hh / s.h;
              const k = hz && vt ? (Math.abs(kx - 1) >= Math.abs(ky - 1) ? kx : ky) : hz ? kx : ky;
              w = Math.max(1, Math.round(s.w * k)); hh = Math.max(1, Math.round(s.h * k));
              l = mode.includes('w') ? s.l + (s.w - w) : s.l; t = mode.includes('n') ? s.t + (s.h - hh) : s.t;
            }
            if (cen) { l = Math.round(s.l + (s.w - w) / 2); t = Math.round(s.t + (s.h - hh) / 2); }
            if (AR && (AR.byW || AR.byH)) { /* aspect ratio set and only one dimension given: keep it that way – the other follows the ratio (writing both would make CSS ignore the ratio) */
              const horiz = mode.includes('e') || mode.includes('w'), vert = mode.includes('n') || mode.includes('s');
              if (AR.byW) { if (!horiz && vert) w = Math.max(1, Math.round(hh * AR.r)); const nh = w / AR.r; l = mode.includes('w') ? s.l + (s.w - w) : s.l; t = mode.includes('n') ? s.t + s.h - nh : s.t; css.left = l + 'px'; css.top = Math.round(t) + 'px'; css.width = w + 'px'; delete css.height; }
              else { if (!vert && horiz) hh = Math.max(1, Math.round(w / AR.r)); const nw = hh * AR.r; l = mode.includes('w') ? s.l + (s.w - nw) : s.l; t = mode.includes('n') ? s.t + (s.h - hh) : s.t; css.left = Math.round(l) + 'px'; css.top = t + 'px'; css.height = hh + 'px'; delete css.width; }
            } else {
            css.left = l + 'px'; css.top = t + 'px'; css.width = w + 'px'; css.height = hh + 'px';
            if (o.kind === 'image' && !o.manualH && o.ratio > 0 && !css['aspect-ratio']) { const nh = Math.max(1, Math.round(w * o.ratio)); if (mode.includes('n')) css.top = (s.t + s.h - nh) + 'px'; css.height = nh + 'px'; }
            }
          }
          this._syncPos(); this._schedule();
        };
        const up = () => {
          window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
          if (moved) { const fit = this._autoFit(this._ms.size > 1 ? [...this._ms] : [o.id]); this._emit(); if (T || fit) this._renderOverlay(); if (fit) { this._syncPos(); this._schedule(); } if (AR && (AR.byW || AR.byH)) this._ovLate(); }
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
      /* floating window with the layers: position, size and on / off are remembered in the browser */
      _flState(set) {
        let st = this._flS;
        if (!st) { try { st = JSON.parse(localStorage.getItem('mcd2-layers-float') || 'null'); } catch (e) { st = null; } st = this._flS = Object.assign({ on: false, x: null, y: 90, w: 340, h: 420 }, st || {}); }
        if (set) { Object.assign(st, set); try { localStorage.setItem('mcd2-layers-float', JSON.stringify(st)); } catch (e) { /* no storage */ } }
        return st;
      }
      _flHide() { if (this._fl) this._fl.host.style.display = 'none'; }
      _flClamp() {
        const F = this._fl; if (!F) return; const st = this._flState(), W = window.innerWidth, H = window.innerHeight;
        st.w = Math.max(260, Math.min(st.w, W - 8)); st.h = Math.max(140, Math.min(st.h, H - 8));
        if (st.x == null) st.x = Math.max(8, W - st.w - 16);
        st.x = Math.max(0, Math.min(st.x, W - Math.min(st.w, 120))); st.y = Math.max(0, Math.min(st.y, H - 40));
        const s = F.host.style; s.left = st.x + 'px'; s.top = st.y + 'px'; s.width = st.w + 'px'; s.height = st.h + 'px';
      }
      _flPanel(tree, tools) {
        let F = this._fl;
        if (!F) {
          const host = document.createElement('div'), sr = host.attachShadow({ mode: 'open' });
          host.setAttribute('popover', 'manual'); /* the top layer: above the modal dialog of Home Assistant, and (being inside the editor) it stays clickable */
          host.style.cssText = 'position:fixed;inset:auto;margin:0;padding:0;z-index:2147483000;box-sizing:border-box;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);border:1px solid var(--divider-color,#8884);border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.35);overflow:hidden;resize:both;min-width:260px;min-height:140px;font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif)';
          const st = document.createElement('style'), head = h('div', { class: 'flh' }, h('ha-icon', { icon: 'mdi:layers-outline' }), h('span', {}, 'Layers'), h('span', { style: 'flex:1' })), body = h('div', { class: 'flb' });
          head.append(h('ha-icon', { icon: 'mdi:drag', style: 'opacity:.5' }));
          sr.append(st, h('div', { class: 'flx' }, head, body));
          this.shadowRoot.append(host);
          F = this._fl = { host, sr, st, head, body };
          head.addEventListener('pointerdown', (e) => {
            if (e.button !== 0 || e.target.closest('button')) return;
            e.preventDefault(); const S = this._flState(), x0 = e.clientX, y0 = e.clientY, ox = S.x, oy = S.y;
            const mv = (ev) => { S.x = ox + ev.clientX - x0; S.y = oy + ev.clientY - y0; this._flClamp(); };
            const up = () => { document.removeEventListener('pointermove', mv, true); document.removeEventListener('pointerup', up, true); document.removeEventListener('pointercancel', up, true); this._flState({}); this._flState({ x: S.x, y: S.y }); };
            document.addEventListener('pointermove', mv, true); document.addEventListener('pointerup', up, true); document.addEventListener('pointercancel', up, true);
          });
          F.ro = new ResizeObserver(() => { if (host.style.display === 'none') return; const r = host.getBoundingClientRect(); if (r.width > 50 && (Math.abs(r.width - this._flS.w) > 2 || Math.abs(r.height - this._flS.h) > 2)) this._flState({ w: Math.round(r.width), h: Math.round(r.height) }); });
          F.ro.observe(host);
          this._flWin = () => this._flClamp(); window.addEventListener('resize', this._flWin);
        }
        if (!F.host.isConnected) { this.shadowRoot.append(F.host); } /* the editor rebuilds its shadow DOM (import, undo …) and drops the window – put it back */
        const css = [...this.shadowRoot.querySelectorAll('style')].map((x) => x.textContent).join('\n');
        F.st.textContent = css + '\n.flx{display:flex;flex-direction:column;height:100%}.flh{display:flex;align-items:center;gap:8px;padding:6px 10px;cursor:move;touch-action:none;user-select:none;-webkit-user-select:none;font-size:13px;font-weight:600;border-bottom:1px solid var(--divider-color,#8884);background:color-mix(in srgb,var(--primary-color,#03a9f4) 10%,transparent);--mdc-icon-size:18px}.flb{flex:1;min-height:0;overflow:auto;padding:8px}.flb .tree{max-height:none;border:0;margin:0}.flb .treetb{position:sticky;top:0}';
        F.body.replaceChildren(tools, tree);
        F.host.style.display = ''; this._flClamp();
        try { if (F.host.showPopover && !F.host.matches(':popover-open')) F.host.showPopover(); } catch (e) { /* older browser: stays a fixed layer */ }
      }
      _flSync() {
        const F = this._fl; if (!F) return;
        const ok = !!(this._side && this._side.isConnected) && !(this._isFs() && this._fsLay); /* full screen: the layers are in the right column – no floating copy */
        if (!ok) { if (F.host.style.display !== 'none') this._flHide(); return; }
        if (this._flState().on && this._side.children.length) {
          if (!F.host.isConnected) this.shadowRoot.append(F.host);
          if (F.host.style.display === 'none') { F.host.style.display = ''; this._flClamp(); }
          try { if (F.host.showPopover && !F.host.matches(':popover-open')) F.host.showPopover(); } catch (e) { /* */ }
        }
      }
      _renderSide0() {
        this._pos = {}; this._pruneMs();
        const tree = h('div', { class: 'tree' });
        /* after the editor opens all groups in the layers are collapsed (the layer you work with is expanded by clicking an object on the canvas) */
        if (!this._collInit) { this._collInit = true; const a = new Set(); walk(this._cfg.objects, (x) => { if ((x.children || []).length) a.add(x.id); }); this._coll = a; if (this._sel) this._expandTo(this._sel); }
        const draw = (list, d) => {
          for (let i = list.length - 1; i >= 0; i--) {
            const o = list[i];
            const eye = h('ha-icon', { class: 'eye' + (o.edhide ? ' edh' : ''), icon: o.hidden || o.edhide ? 'mdi:eye-off' : 'mdi:eye', title: o.edhide ? 'Hidden only in the editor (shown on the dashboard). Click to show it again.' : o.hidden ? 'Hidden everywhere. Click to hide it only in the editor.' : 'Visible. Click to hide it.' });
            eye.addEventListener('pointerdown', (e) => e.stopPropagation());
            eye.addEventListener('click', (e) => { e.stopPropagation(); if (o.edhide) { delete o.edhide; } else if (o.hidden) { delete o.hidden; o.edhide = true; } else o.hidden = true; this._emit(); this._build(); this._schedule(); this._renderSide(); });
            const cp = h('ha-icon', { class: 'cp', icon: 'mdi:content-duplicate', title: 'Duplicate the object with all its settings (Ctrl+D)' });
            cp.addEventListener('pointerdown', (e) => e.stopPropagation());
            cp.addEventListener('click', (e) => { e.stopPropagation(); this._dup(o.id); });
            const lck = h('ha-icon', { class: 'lck' + (o.locked ? ' on' : ''), icon: o.locked ? 'mdi:lock' : 'mdi:lock-open-variant-outline', title: o.locked ? 'Unlock the layer' : 'Lock the layer (it cannot be moved or resized with the mouse) – with several layers selected it locks all of them' });
            lck.addEventListener('pointerdown', (e) => e.stopPropagation());
            lck.addEventListener('click', (e) => { e.stopPropagation(); this._toggleLock(o); });
            const mkIb = (icon, title, fn, cls, off) => { const x = h('ha-icon', { class: 'ib ' + (cls || '') + (off ? ' off' : ''), icon, title }); x.addEventListener('pointerdown', (e) => e.stopPropagation()); x.addEventListener('click', (e) => { e.stopPropagation(); if (!off) fn(); }); return x; };
            const cc = mkIb('mdi:content-copy', 'Copy the layer to the clipboard (Ctrl+C) – it can be pasted into another layer, to the top level and into another card', () => this._copy(o.id));
            const cv = mkIb('mdi:content-paste', o.locked ? 'The layer is locked' : 'Paste the copied layer inside this layer', () => this._paste('child', o.id), '', !this._clip() || !!o.locked || !!this._st);
            const up = mkIb('mdi:arrow-up', 'One layer up (forward)', () => this._order(1, o.id), '', i >= list.length - 1);
            const sa = (o.children || []).length ? mkIb('mdi:select-group', 'Select everything in this group (also: double-click the row)', () => this._selChildren(o)) : null;
            const dn = mkIb('mdi:arrow-down', 'One layer down (backward)', () => this._order(-1, o.id), '', i <= 0);
            const vw = d === 0 && hasViews(this._cfg) ? mkIb(o.view === '*' ? 'mdi:layers-triple' : 'mdi:layers-outline', o.view === '*' ? 'The object is on all views – click to keep it only on this one' : 'Show the object on all views', () => { if (o.view === '*') { if (this._view === 'main') delete o.view; else o.view = this._view; } else o.view = '*'; this._emit(); this._renderSide(); }, o.view === '*' ? 'on' : '') : null;
            const dl = mkIb('mdi:delete', o.locked ? 'Unlock the layer so it can be removed' : 'Remove the object', () => this._del(o.id), 'dng', !!o.locked || !!this._st);
            this._coll = this._coll || new Set();
            const nk = (o.children || []).length, coll = nk > 0 && this._coll.has(o.id);
            const chv = nk ? h('ha-icon', { class: 'chv', icon: coll ? 'mdi:chevron-right' : 'mdi:chevron-down', title: coll ? 'Expand the group' : 'Collapse the group' }) : null;
            if (chv) { chv.addEventListener('pointerdown', (e) => e.stopPropagation()); chv.addEventListener('click', (e) => { e.stopPropagation(); if (coll) this._coll.delete(o.id); else this._coll.add(o.id); this._renderSide(); }); }
            const cnt = coll ? h('span', { class: 'cnt' }, ' (' + this._countDesc(o) + (this._countDesc(o) === 1 ? ' object)' : ' objects)')) : null;
            const gl = Array.from({ length: d }, (_, k) => `linear-gradient(var(--divider-color,#8886),var(--divider-color,#8886))`).join(','), gp = Array.from({ length: d }, (_, k) => `${16 + k * 26}px 0`).join(',');
            const r = h('div', { class: 'tr' + (this._ms.size > 1 ? (this._ms.has(o.id) ? ' msel' : '') : (o.id === this._sel ? ' sel' : '')) + (o.hidden || o.edhide ? ' hid' : ''), style: `padding-left:${8 + d * 26}px` + (d ? `;background-image:${gl};background-position:${gp};background-size:1px 100%;background-repeat:no-repeat` : '') },
              chv || h('span', { class: 'chs' }), eye, h('ha-icon', { icon: o.kind === 'slider' && o.slider && o.slider.cd ? 'mdi:timer-sand' : o.kind === 'group' && (o.group || {}).dir === 'tabs' ? 'mdi:tab' : KIND_ICON[o.kind] }), h('span', { class: 'nm' }, o.name || o.id, cnt), sa, vw, cp, cc, cv, lck, up, dn, dl);
            r.addEventListener('click', (ev) => {
              if (ev.shiftKey && !ev.ctrlKey && !ev.metaKey) { /* Shift + click: everything from the anchor (the last row clicked without Shift) to this row, as the rows are listed */
                const ids = [...tree.querySelectorAll('.tr[data-id]')].map((x) => x.dataset.id), a0 = ids.indexOf(this._lyAnchor || this._sel), b0 = ids.indexOf(o.id);
                if (a0 >= 0 && b0 >= 0) this._setMulti(ids.slice(Math.min(a0, b0), Math.max(a0, b0) + 1).filter((x) => !this._isLocked(x) || x === o.id), o.id);
                else { this._select(o.id); this._lyAnchor = o.id; }
              } else { this._select(o.id, ev.ctrlKey || ev.metaKey); this._lyAnchor = o.id; } /* Ctrl + click: one layer at a time */
              try { this._cw.focus({ preventScroll: true }); } catch (er) { /* */ }
            });
            /* moving layers with the mouse: drag a row above / below another (row edge) or into a group (middle of the group row) */
            r.dataset.id = o.id;
            if ((o.children || []).length) r.addEventListener('dblclick', (e) => { e.stopPropagation(); this._selChildren(o); }); /* double-click on a group row = select everything in it */
            if (!this._st && !this._isLocked(o.id)) r.addEventListener('pointerdown', (e) => this._treeDrag(e, o.id, tree));
            tree.append(r);
            if (o.children && !coll) draw(o.children, d + 1);
          }
        };
        if (!this._cfg.objects.length) tree.append(h('div', { class: 'tr hint', style: 'display:flex;align-items:center;gap:8px;flex-wrap:wrap' }, 'No objects yet. Add them with the buttons above, or',
          h('button', { class: 'tb', onclick: () => this._exDlg() }, h('ha-icon', { icon: 'mdi:lightbulb-on-outline' }), 'start with an example')));
        draw(this._cfg.objects, 0);
        const tbtn = (icon, title, fn) => { const b = h('button', { class: 'tb', title, style: 'padding:2px 8px' }, h('ha-icon', { icon })); b.addEventListener('click', fn); return b; };
        const grpIds = () => { const a = []; walk(this._cfg.objects, (x) => { if ((x.children || []).length) a.push(x.id); }); return a; };
        const flOn = this._flState().on;
        const tools = h('div', { class: 'treetb', style: 'display:flex;gap:6px;align-items:center;margin:0 0 4px' },
          tbtn('mdi:unfold-less-horizontal', 'Collapse all groups', () => { this._coll = new Set(grpIds()); this._renderSide(); }),
          tbtn('mdi:unfold-more-horizontal', 'Expand all groups', () => { this._coll = new Set(); this._renderSide(); }),
          h('span', { style: 'flex:1' }),
          tbtn(flOn ? 'mdi:dock-window' : 'mdi:window-restore', flOn ? 'Dock the layers back under the canvas' : 'Detach the layers into a floating window that you can move next to the preview', () => { this._flState({ on: !flOn }); this._renderSide(); }));
        const parts = [], lay = [], fsL = this._isFs() ? this._fsLay : null; /* full screen: the layers live in the right column under the canvas */
        if (flOn && !fsL) {
          this._flPanel(tree, tools);
          parts.push(h('div', { class: 'hint', style: 'margin:0 0 8px;display:flex;align-items:center;gap:8px' }, h('ha-icon', { icon: 'mdi:window-restore' }), 'The layers are in a floating window.', h('button', { class: 'tb', onclick: () => { this._flState({ on: false }); this._renderSide(); } }, 'Dock back')));
        } else { this._flHide(); (fsL ? lay : parts).push(tools, tree); }
        if (!this._st && this._clip()) {
          const pb = h('button', { class: 'tb', title: 'Paste the copied layer to the top level (outside other objects); Ctrl+V pastes next to the selected layer', style: 'margin:4px 0' }, h('ha-icon', { icon: 'mdi:content-paste' }), 'Paste the layer to the top level (' + (this._clip().o.name || this._clip().o.id) + ')');
          pb.addEventListener('click', () => this._paste('root'));
          (fsL ? lay : parts).push(pb);
        }
        const o = this._o, st = !!this._st;
        const cardForm = () => (st ? [h('div', { class: 'sec', style: 'margin:18px 0 4px;padding-top:10px;border-top:2px solid var(--divider-color,#8884)' }, 'The whole card in this state'), this._cardStateForm()] : []);
        if (this._ms.size > 1) parts.push(this._multiPanel(), ...cardForm());
        else if (o) parts.push(st ? (OST_KINDS.includes(o.kind) ? this._objStateFull(o) : this._objStatePos(o)) : this._props(this._layer(o)), ...cardForm());
        else if (st) parts.push(h('div', { class: 'hint', style: 'margin-bottom:6px' }, 'Select an object on the canvas or in the list and move it if it should have a different position or size in this state. Below are the settings of the card itself in this state.'), this._cardStateForm());
        else parts.push(h('div', { class: 'hint' }, 'Select an object on the canvas or in the list. The settings of the card itself are in the “Card” tab.'));
        if (fsL) fsL.replaceChildren(...lay);
        this._side.replaceChildren(...parts);
      }

      _props(o, opts) {
        const SO = !!(opts && opts.state); const PF = (opts && opts.pfx) || '';
        const isCd = o.kind === 'slider' && !!(o.slider && o.slider.cd) && !SO, isCdAny = o.kind === 'slider' && !!(o.slider && o.slider.cd); /* countdown: the same offer in states as in the base */
        const col = () => { const a = []; a.append = (...k) => { k.forEach((x) => { if (x) a.push(x); }); }; return a; };
        const dz = col(), ent = col(), cssL = col(), rest = col(), xtra = col();
        /* v2: below the canvas the rectangle has only the Entity and a settings selection; the individual blocks are marked and added as needed */
        const SDo = SO && opts && opts.sd; /* editing an object state: also a settings selection (only those the state changes are shown) */
        const PK = (!this._st || !!(opts && opts.cs)) && (!SO || !!SDo);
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
          const ovSel = tg('overflow', 'Overflow (clip content)', o.kind === 'image' || o.kind === 'card' || o.kind === 'slider' || o.kind === 'buttons' || o.kind === 'select' || o.kind === 'lyrics' || o.kind === 'media' || o.kind === 'graph' || o.kind === 'pager' || o.kind === 'switch' || o.kind === 'keypad' ? null : this._cssSel('Overflow', o, 'overflow', o.kind === 'group' ? (() => { const pf = this._find(o.id), pg = pf && pf.parent && pf.parent.kind === 'group' && (pf.parent.group || {}).dir === 'tabs'; return [['', '(default)'], ['visible', 'visible – the content may overflow the group'], ['hidden', pg ? 'hidden – clipped at the edge of the tab area (a tab page always fills the whole area – to clip at your own box, put the objects into an inner Group with its own size and set Overflow there)' : 'hidden – the content is clipped at the group edge (including shadows: for rounded content set the same Radius on the group, otherwise a square corner of the shadow shows)'], ['auto', 'auto – shows scrollbars when needed']]; })() : [['', '(default)'], ['visible', 'visible'], ['hidden', 'hidden'], ['auto', 'auto']]));
          const trEl = o.kind === 'pager' || o.kind === 'switch' || o.kind === 'keypad' || isCdAny ? null : o.kind === 'graph' ? tg('ganim', 'Graph drawing animation', this._graphAnimForm(o)) : tg('transition', 'Transition', this._cssTxt('Transition', o, 'transition', { ph: 'all 0.2s ease', hint: 'Smooth transition when the look changes (e.g. on a state or hover), written as a CSS transition: property, duration, easing – e.g. all 0.2s ease. It applies to the change into the given look: if you set it in a state, it applies on the transition into that state, if in the base, on the return.' }));
          if (isBox) body.append(...[ovSel, trEl].filter(Boolean));
          let geo = null, geoB = null;
          if (placeSel && !PK) body.append(placeSel);
          const gridParts = () => [
            h('div', { class: 'hint', style: 'margin-bottom:6px' }, `The object is placed in the grid in area “${o.id}” (by ID). Areas are defined in the Card tab.`),
            h('div', { class: 'g2' }, this._cssSel('Vertical alignment (align-self)', o, 'align-self', ALN), this._cssSel('Horizontal alignment (justify-self)', o, 'justify-self', ALN)),
            h('div', { class: 'g2' }, this._cssTxt('Width (empty = fills the cell)', o, 'width', { px: true }), this._cssTxt('Height (empty = fills the cell)', o, 'height', { px: true })),
            h('div', { class: 'g2' }, this._cssTxt('Min. width', o, 'min-width', { px: true, ph: '–' }), this._cssTxt('Min. height', o, 'min-height', { px: true, ph: '–' })),
            h('div', { class: 'g2' }, this._cssTxt('Max. width', o, 'max-width', { px: true, ph: '–' }), this._cssTxt('Max. height', o, 'max-height', { px: true, ph: '–' })),
            this._cssTxt('Aspect ratio', o, 'aspect-ratio', { ph: '1 / 1', hint: 'E.g. 1 / 1 keeps the object square – the width follows the height (or the other way round).' }),
            this._cssTxt('Outer margin (margin)', o, 'margin', { px: true, ph: '0 or 4px 8px' })];
          if (inGrid && !(real && real.abs)) {
            if (PK) { /* v2: the same blocks as outside the grid – Size and position (+ placement, alignment, margin) and Radius / rotation / opacity */
              const gp = gridParts();
              geo = h('div', {}, placeSel, h('div', { class: 'hint', style: 'margin-bottom:6px' }, `The object is in the grid in area “${o.id}” (by ID); areas are defined in the Card tab.`), ...gp.slice(1));
              geoB = h('div', {}); tg('geo', 'Size and position', geo, o.kind === 'resolution' || (o.kind === 'group' && (o.group || {}).dir === 'tabs')); tg('shape', o.kind === 'buttons' ? 'z-index, opacity' : o.kind === 'slider' || o.kind === 'switch' || o.kind === 'keypad' || o.kind === 'text' || o.kind === 'card' ? 'Rotation, z-index, opacity' : 'Rounding, rotation, opacity', geoB);
              body.append(geo, geoB);
            } else body.append(...gridParts());
          }
          else if (isBox) { /* size, position and center = one common block, without a hint */
            geo = h('div', {}, h('div', { class: 'g2' }, this._cssTxt('Width', o, 'width', { px: true, pos: true, nohint: true }), this._cssTxt('Height', o, 'height', { px: true, pos: true, nohint: true })),
              h('div', { class: 'g2' }, this._cssTxt('X (left)', o, 'left', { px: true, pos: true, nohint: true }), this._cssTxt('Y (top)', o, 'top', { px: true, pos: true, nohint: true })),
              h('div', { class: 'g2' }, this._cenTxt('X (center)', o, 'x'), this._cenTxt('Y (middle)', o, 'y')),
              h('div', { class: 'g2' }, this._anchorTxt('X (right)', o, 'right', 'left'), this._anchorTxt('Y (bottom)', o, 'bottom', 'top')),
              o.kind === 'image' || o.kind === 'camera' ? this._aspectRow(o) : null);
            geoB = h('div', {}); tg('geo', 'Size and position', geo, o.kind === 'resolution' || (o.kind === 'group' && (o.group || {}).dir === 'tabs')); tg('shape', o.kind === 'buttons' ? 'z-index, opacity' : o.kind === 'slider' || o.kind === 'switch' || o.kind === 'keypad' || o.kind === 'text' || o.kind === 'card' ? 'Rotation, z-index, opacity' : 'Rounding, rotation, opacity', geoB);
            if (placeSel) geo.prepend(placeSel);
            body.append(geo, geoB);
          }
          else body.append(h('div', { class: 'g2' },
            this._cssTxt('X (left)', o, 'left', { px: true, pos: true }), this._cssTxt('Y (top)', o, 'top', { px: true, pos: true }),
            this._cssTxt('Width', o, 'width', { px: true, pos: true }), this._cssTxt('Height', o, 'height', { px: true, pos: true }),
            this._cenTxt('X (center)', o, 'x'), this._cenTxt('Y (middle)', o, 'y'),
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
          const rot = /rotate\((-?[\d.]+)deg\)/.exec(o.css.transform || ''), scl = /scale\(([\d.]+)\)/.exec(o.css.transform || '');
          const ri = h('input', { type: 'number', value: rot ? rot[1] : '' });
          let curR = rot ? rot[1] : '', curS = scl ? Math.round(parseFloat(scl[1]) * 100) : '';
          const writeTf = () => { const ps = []; if (curR !== '' && curR != null && !isNaN(+curR)) ps.push('rotate(' + curR + 'deg)'); if (curS !== '' && curS != null && !isNaN(+curS) && +curS !== 100) ps.push('scale(' + (+curS / 100) + ')'); this._setCss(o, 'transform', ps.join(' ')); };
          ri.addEventListener('input', () => { curR = ri.value; writeTf(); });
          const scaleRow = this._slider('Scale', () => curS, (v) => { curS = v; writeTf(); }, { min: 30, max: 200, step: 1, dflt: 100, unit: '%', hint: 'Makes the object smaller or bigger around its center. In a state (e.g. While pressed) a smaller value makes a pressed button.' });
          const put = (...k) => (geoB || geo || body).append(...k.filter(Boolean));
          /* button row: radius and rotation are set on the individual buttons / make no sense */
          const BTN = o.kind === 'buttons';
          if (!BTN) (geo || geoB || body).append(scaleRow); /* Scale lives in Size and position (it is the size of the object) */
          put(h('div', { class: BTN ? '' : o.kind === 'slider' || o.kind === 'switch' || o.kind === 'keypad' || o.kind === 'text' || o.kind === 'card' || o.kind === 'group' ? 'g2' : 'g3' }, BTN || o.kind === 'slider' || o.kind === 'switch' || o.kind === 'keypad' || o.kind === 'text' || o.kind === 'card' ? null : this._cssTxt('Corner radius', o, 'border-radius', { px: true, ph: '12px | 50%', nohint: !!geo, hint: o.kind === 'group' ? 'Rounds the clipping edge of the group (with Overflow = hidden) – use the same radius as the rounded content.' : undefined }), BTN ? null : this._row('Rotation (°)', ri), this._cssTxt('z-index', o, 'z-index', { nohint: !!geo })),
            isBox ? null : ovSel,
            OST_KINDS.includes(o.kind) ? this._cssTxt('Opacity', o, 'opacity', { ph: '1', hint: '0 % = invisible, 100 % = fully visible.', nohint: !!geo }) : null);
          /* hidden in the base and “visible” in a card state = an object shown only in that state (a hidden object keeps its place and does not take clicks) */
          put(this._cssSel('Visibility', o, 'visibility', [['', '(visible)'], ['visible', 'visible'], ['hidden', 'hidden – not shown, not clickable']]), this.__visHint ? null : h('div', { class: 'hint' }, 'Hidden keeps the place of the object. To show it only in a card state: set “hidden” here and “visible” in that state.'));
          if (!isBox && trEl) body.append(trEl);
        }
        {
          const body = dz;
          /* the button row and the slider have no own text / icon – colors and ripple are set on the buttons, or in the slider */
          const own = o.kind === 'buttons' || o.kind === 'slider' || o.kind === 'select' || o.kind === 'lyrics' || o.kind === 'media' || o.kind === 'graph' || o.kind === 'gauge' || o.kind === 'camera' || o.kind === 'vacuum' || o.kind === 'ticker' || o.kind === 'pager' || o.kind === 'switch' || o.kind === 'keypad';
          /* the slider draws the track, fill and rounding itself (Slider section) – the object around it is only a transparent box without background, border, rounding and shadow */
          const inText = o.kind === 'box' || o.kind === 'circle' || o.kind === 'text';
          if (o.kind === 'group' && !SO) body.append(tg('ripple', 'Ripple effect', this._ripple(o))); /* a Group reacts to a click with the ripple too (it is a nested card with the action) */
          if (['box', 'circle', 'text', 'icon', 'shape', 'group'].includes(o.kind)) body.append(tg('flt', 'Filters (CSS filter)', this._fltForm(o)));
          if (o.kind === 'image') body.append(...[tg('border', 'Border', this._border(o)), tg('shadow', 'Object shadow (box-shadow)', this._shadow(o)), this._st ? null : tg('imgflt', 'Filters', this._imgFilters(o)), this._st ? null : tg('lens', 'Glass (blur, colors, magnify, highlights)', this._lensForm(o, SDo)), this._st ? null : tg('rim', 'Edge light (rings inside the object)', this._rimForm(o, SDo)), this._st || SO ? null : tg('liq', 'Liquid (level from a sensor)', this._liqForm(o))].filter(Boolean));
          /* a group is only a container – the look (colors, background, border, shadow, ripple, blending) belongs to the objects in it */
          if (o.kind !== 'slider' && o.kind !== 'text' && o.kind !== 'image' && o.kind !== 'card' && o.kind !== 'group' && o.kind !== 'switch' && o.kind !== 'keypad') body.append(...[own || inText ? null : tg('color', o.kind === 'icon' ? 'Icon color' : o.kind === 'shape' ? 'Fill color' : 'Text color', this._cssColor(o.kind === 'icon' ? 'Icon color' : o.kind === 'shape' ? 'Fill color' : 'Text color', o, 'color')), o.kind === 'buttons' ? null : tg('bg', 'Background color', SDo && ['box', 'circle', 'text', 'icon'].includes(o.kind) ? h('div', {}, this._background(o), this._bgaForm(opts.sd, o)) : this._background(o)),
            o.kind === 'buttons' ? null : tg('border', 'Border', this._border(o)), o.kind === 'buttons' ? null : tg('shadow', 'Object shadow (box-shadow)', this._shadow(o)), ['box', 'circle', 'icon', 'shape'].includes(o.kind) ? tg('lens', 'Glass (blur, colors, magnify, highlights)', this._lensForm(o, SDo)) : null, ['box', 'circle', 'icon', 'shape'].includes(o.kind) ? tg('rim', 'Edge light (rings inside the object)', this._rimForm(o, SDo)) : null, o.kind === 'buttons' || o.kind === 'camera' || o.kind === 'vacuum' || o.kind === 'box' || o.kind === 'circle' || o.kind === 'icon' || o.kind === 'shape' ? null : tg('glass', 'Background filter (glass)', this._glass(o, 'object')), ...(PK ? [own || SO ? null : tg('ripple', 'Ripple effect', this._ripple(o)), ...(o.kind === 'pager' ? [] : [tg('blend', 'Blending with the backdrop', this._blend(o))])] : [...(o.kind === 'pager' ? [] : [this._blend(o)]), own || SO ? null : this._ripple(o)])].filter(Boolean));
          if ((!SO || SDo) && o.kind !== 'buttons' && o.kind !== 'select' && o.kind !== 'lyrics' && o.kind !== 'media' && o.kind !== 'pager' && o.kind !== 'switch' && o.kind !== 'keypad' && !isCdAny) body.append(tg('mask', 'Mask', this._maskForm(o)));
          if (!SO && ['buttons', 'card', 'group', 'keypad'].includes(o.kind) && !((this._find(o.id) || {}).parent)) body.append(tg('lockrole', 'Card lock role', this._lockRoleForm(o)));
        }
        if (o.kind === 'shape') { /* only what makes sense for a shape (the look comes from the fill color, gradient, stroke and shadow); before the shape is drawn only the box */
          const KEEP = o.shp && o.shp.d ? ['geo', 'overflow', 'shape', 'color', 'act', 'blend', 'transition', 'mask', 'lens', 'rim', 'flt'] : ['geo', 'shape'];
          for (let i = dz.length - 1; i >= 0; i--) { const n = dz[i]; if (n.dataset && n.dataset.blk && !KEEP.includes(n.dataset.blk)) dz.splice(i, 1); }
        }
        {
          const body = rest;
        if (o.kind === 'buttons') {
          /* in a state the same settings as in the object (layout of the row and every button); the list of buttons itself is changed only in the base */
          const bf = this._buttonsForm(o);
          body.append(bf); if (!SO) ent.append(bf._parts.ent); if (PK) dz.unshift(tg('btnlay', 'Button layout', h('div', {}, ...bf._parts.lay), true)); else dz.unshift(...bf._parts.lay);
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
        } else if (o.kind === 'vacuum') {
          if (!SO) {
            const vf = this._vacForm(o);
            ent.append(...vf.ent);
            body.append(tg('vcmain', 'Map alignment and background picture', vf.main, true), tg('vclay', 'Walls, floor and rooms', vf.lay, true),
              tg('vcpath', 'Path', vf.path, true), tg('vcmark', 'Robot and charger', vf.mark, true),
              vf.fx && o.vac && o.vac.image ? tg('vcfx', 'Picture filter (blur, brightness, color .)', vf.fx) : null, vf.bd && o.vac && o.vac.image ? tg('vcbd', 'Blur behind the picture (glass, only where the picture is)', vf.bd) : null);
          }
        } else if (o.kind === 'ticker') {
          if (!SO) {
            const tf = this._tickerForm(o);
            ent.append(...tf.ent);
            body.append(tg('tkmain', 'Mode and movement', tf.main, true), tg('tkitems', 'Items (icon, text, condition, action)', tf.items, true));
          }
        } else if (o.kind === 'graph') {
          if (!SO) {
            const gf = this._graphForm(o);
            ent.append(...gf.ent);
            body.append(tg('grmain', 'Graph data (range, number of values)', gf.main, true), tg('grcol', 'Graph colors (fill, line)', gf.col),
              tg('grdots', 'Dots on the line', gf.dots), tg('grhover', 'Value bubble (mouse / touch)', gf.hover));
          }
        } else if (o.kind === 'media') {
          if (!SO) {
            const mf = this._mediaForm(o);
            ent.append(...mf.ent);
            body.append(tg('mdmain', 'Library and playback', mf.main, true), tg('mdlook', 'Look', mf.look), tg('mdmsg', 'Texts', mf.msg),
              tg('tcolor', 'Text color', this._cssColor('Text color', o, 'color')),
              tg('tfont', 'Font size and weight', h('div', { class: 'g2' }, this._cssTxt('Font size', o, 'font-size', { px: true }),
                this._cssSel('Weight', o, 'font-weight', [['', '(default)'], ['300', 'thin'], ['400', 'normal'], ['600', 'semi-bold'], ['700', 'bold']]))),
              tg('tfam', 'Font family', this._cssTxt('Font', o, 'font-family')));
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
              tg('seltext', 'Text in the select', sf.text), tg('selarrow', 'Arrow', sf.arrow), tg('sellist', 'List look', sf.list), tg('selopts', 'Options (manual list or automatic)', sf.opts));
          } else body.append(...this._stTextBlocks(o, tg));
        } else if (o.kind === 'group') {
          if (!SO) {
            const gf = this._groupForm(o), isT = (o.group || {}).dir === 'tabs';
            if (PK) { if (isT) dz.unshift(tg('grplay', 'Tab layout', gf, true), tg('tabbtn', 'Buttons', this._tabsStyle(o, 'btn'), true), tg('tabcol', 'Color', this._tabsStyle(o, 'colors'), true), tg('tabbord', 'Border', this._tabsStyle(o, 'border'), true), tg('tabshad', 'Shadow', this._tabsStyle(o, 'shadow'), true), tg('tabfont', 'Font', this._tabsStyle(o, 'font'), true), tg('tabanim', 'Animation', this._tabsStyle(o, 'anim'), true)); else dz.unshift(tg('grplay', 'Group layout', gf, true)); }
            else dz.unshift(...(isT ? [gf, this._tabsStyle(o, 'btn'), this._tabsStyle(o, 'colors'), this._tabsStyle(o, 'border'), this._tabsStyle(o, 'shadow'), this._tabsStyle(o, 'font'), this._tabsStyle(o, 'anim')] : [gf]));
          }
        } else if (o.kind === 'card') {
          body.append(...(SO ? [] : [this._chk('Pass clicks through (the card is display-only, the click goes to the card below it)', () => cardPass(o), (v) => { o.passClick = !!v; this._changed(); })]),
            this._cardYaml(o));
          /* look of the holder (2026.12.380): background, border, shadow, rounding and the glass blur behind the embedded card */
          const TR = ['--ha-card-background', '--card-background-color', '--ha-card-box-shadow'];
          body.append(...[
            tg('bg', 'Background color', this._background(o)), tg('border', 'Border', this._border(o)), tg('shadow', 'Object shadow (box-shadow)', this._shadow(o)),
            tg('cradius', 'Corner radius', this._txt('Corner radius', () => o.css['border-radius'], (v) => this._setCss(o, 'border-radius', v), { spin: true, unit: 'px', ph: '0px', hint: 'Rounds the holder and clips the embedded card to it.' })),
            tg('glass', 'Background filter (glass)', this._glass(o, 'object')),
            SO ? null : this._chk('Transparent card background (the embedded card gets no background of its own, so the blur and the background color of this object show through)', () => o.css['--ha-card-background'] === 'transparent', (v) => { TR.forEach((k) => { if (v) o.css[k] = k === '--ha-card-box-shadow' ? 'none' : 'transparent'; else delete o.css[k]; }); this._changed(); })].filter(Boolean));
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
              this._assetsBtn({ kind: 'images', title: 'Images', onPick: (u) => {
                o.src = u; delete o.ratio; this._changed(); this._updateStage(); this._renderSide();
                /* the object gets the real size of the picture (1:1), at most the width of the card (a bigger picture is scaled down to it, the proportions stay); X / Y do not change */
                const im = new Image();
                im.onload = () => {
                  if (o.src !== u || !im.naturalWidth) return;
                  let w = im.naturalWidth, hh = im.naturalHeight; const cw = this._cw0 ? this._cw0() : 0;
                  if (cw > 0 && w > cw) { hh = Math.round(hh * cw / w); w = Math.round(cw); }
                  o.css = o.css || {}; o.css.width = w + 'px'; o.css.height = Math.max(1, hh) + 'px'; delete o.manualH; o.ratio = im.naturalHeight / im.naturalWidth;
                  this._syncPos(); this._changed(); this._updateStage(); this._renderSide();
                };
                im.src = u;
              } }), /* an Image object takes pictures only – an SVG is an SVG object */
              this._imgMsg,
              window.McdTemplateHelper ? h('div', { style: 'margin:-2px 0 8px' }, h('button', { class: 'tb', title: 'Build the image address by clicking – e.g. the entity_picture attribute of a player', onclick: () => {
                const TH = window.McdTemplateHelper;
                const nz = (t) => String(t).replace(/let v = (?:st;|s\.state;(?: \/\* [^*]*\*\/)?)/, 'let v = V;');
                const spec = o.thSpec && o.src && nz(TH.generate(o.thSpec)) === nz(o.src) ? o.thSpec : undefined;
                this._thDlg = TH.open({ parent: this.shadowRoot, hass: this._hass, ...this._thE(this._effEnt(o, true)), spec, pickImage: this._assetsOn() ? (cb) => this._assetsDlg({ kind: 'images', title: 'Images', onPick: cb }) : null, tabs: this._tabsInfo(), applyLabel: 'Insert as the image URL',
                  onApply: (js, sp) => { this._thDlg = null; o.src = js; o.thSpec = sp; delete o.ratio; this._changed(); this._renderSide(); }, onCancel: () => { this._thDlg = null; } });
              } }, h('ha-icon', { icon: 'mdi:auto-fix' }), 'Template helper (URL from entity)')) : null,
              h('div', { style: 'margin:-2px 0 8px' }, h('button', { class: 'tb', title: 'Change the image by date (seasons), time of day or day of the week', onclick: () => this._schedDlg(o.src, (js) => { o.src = js; delete o.thSpec; delete o.ratio; this._changed(); this._renderSide(); }, 'Image by date / time') }, h('ha-icon', { icon: 'mdi:calendar-clock' }), 'Schedule helper (by date / time)')),
              this._chk('Manual height (otherwise calculated from the image size)', () => o.manualH, (v) => { if (v) o.manualH = true; else { delete o.manualH; if (imgAutoH(o)) this._syncPos(); } this._changed(); this._renderSide(); }),
              (() => {
                const sel = (opts, cur, fn) => { const x = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: (cur || '') === v }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
                const setK = (k, v) => { if (v === '' || v == null) delete o[k]; else o[k] = v; this._changed(); };
                const sld = (label, key, min, max, dflt, unit, hint) => {
                  const has = () => o[key] != null && o[key] !== '', cur = has() ? +o[key] : dflt;
                  const rg = h('input', { type: 'range', min, max, step: 1, value: cur, style: 'flex:1;min-width:0' });
                  const lab = h('span', { class: 'hint', style: 'min-width:54px;text-align:right' }, has() ? cur + ' ' + unit : 'auto');
                  rg.addEventListener('input', () => { lab.textContent = rg.value + ' ' + unit; setK(key, +rg.value); if (key === 'ix' || key === 'iy') delete o.pos; });
                  const rs = h('button', { class: 'tb danger', title: 'Restore defaults', onclick: () => { setK(key, ''); rg.value = dflt; lab.textContent = 'auto'; } }, '\u2715');
                  return this._row(label, h('div', { class: 'inl' }, rg, lab, rs), hint ? h('div', { class: 'hint' }, hint) : null);
                };
                return h('div', {},
                  h('div', { class: 'g2' },
                    this._row('Fit', sel([['cover', 'Fill (cover)'], ['contain', 'Whole image (contain)'], ['fill', 'Stretch (100 % \u00d7 100 %)'], ['none', 'Original size']], o.fit || 'cover', (v) => { o.fit = v; this._changed(); })),
                    this._row('Position', sel([['center', 'Center'], ['top', 'Top'], ['bottom', 'Bottom'], ['left', 'Left'], ['right', 'Right'], ['top left', 'Top left'], ['top right', 'Top right'], ['bottom left', 'Bottom left'], ['bottom right', 'Bottom right']], o.pos || 'center', (v) => { delete o.ix; delete o.iy; setK('pos', v === 'center' ? '' : v); this._renderSide2 ? this._renderSide2() : this._renderSide(); }))),
                  sld('Image opacity', 'iopacity', 0, 100, 100, '%', '100 % = fully visible.'),
                  sld('Image blur', 'blur', 0, 40, 0, 'px', '0 = sharp.'),
                  sld('Image size', 'zoom', 10, 400, 100, '%', 'In % of the object width, scales around the chosen position (center by default). Empty = by Fit.'),
                  sld('X offset (horizontal)', 'ix', 0, 100, 50, '%', '0 % = left edge of the image at the left edge of the object, 50 % = center, 100 % = right edge.'),
                  sld('Y offset (vertical)', 'iy', 0, 100, 50, '%', '0 % = top edge, 50 % = center, 100 % = bottom edge.'));
              })());
          } else if (o.kind === 'shape') {
            /* free shape: the outline is drawn in the SVG editor (o.shp = { d, vw, vh }); the look = color, gradient, stroke and shadow like the other objects */
            const S = isObj(o.shp) ? o.shp : {}, has = !!S.d;
            const setS = (k, v) => { o.shp = Object.assign({}, o.shp || {}); if (v === '' || v == null) delete o.shp[k]; else o.shp[k] = v; this._changed(); };
            const ownMode = S.mode === 'own' && !!S.mk;
            if (!SO) body.append(tg('shpmain', 'SVG', h('div', {},
              h('div', { class: 'hint' }, has ? 'Edit the drawing in the editor, or pick another SVG from the library. When the object is resized the drawing is stretched with it (or keeps its proportions).' : 'Pick an SVG from the library (or import a file in the editor), or draw one: first set the size and position of the object, then press Draw SVG. The part of the card under the object is shown as a background so you can trace it.'),
              h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;margin:6px 0' },
                h('button', { class: 'tb', style: 'background:var(--primary-color);color:#fff;border-color:var(--primary-color)', onclick: () => this._shapeDlg(o) }, h('ha-icon', { icon: 'mdi:vector-curve', style: '--mdc-icon-size:16px' }), has ? ' Edit SVG…' : ' Draw SVG…'),
                has ? h('button', { class: 'tb', title: 'Make the object box exactly as big as the drawing (it stays where it is)', onclick: () => this._shapeFit(o) }, 'Fit to the drawing') : null,
                this._assetsOn() ? h('button', { class: 'tb', title: 'Pick an SVG stored in the Assets Library', onclick: () => this._shapeFromLib(o) }, h('ha-icon', { icon: 'mdi:folder-open-outline', style: '--mdc-icon-size:16px' }), ' From library…') : null,
                has && this._assetsOn() ? h('button', { class: 'tb', title: 'Save this drawing as an SVG file in the Assets Library', onclick: () => this._shapeToLib(o) }, h('ha-icon', { icon: 'mdi:content-save-outline', style: '--mdc-icon-size:16px' }), ' Save to library…') : null,
                has ? h('button', { class: 'tb danger', onclick: () => { delete o.shp; this._changed(); this._renderSide(); } }, 'Remove the SVG') : null),
              has ? this._row('Colors', (() => { const sl = h('select', {}, h('option', { value: '', selected: !ownMode }, 'One color or gradient (like a shape)'), h('option', { value: 'own', selected: ownMode, disabled: !S.mk }, 'Own colors of the SVG' + (S.mk ? '' : ' (not available – pick the SVG from the library)'))); sl.addEventListener('change', () => { o.shp = Object.assign({}, o.shp); if (sl.value === 'own') o.shp.mode = 'own'; else delete o.shp.mode; this._changed(); this._renderSide(); }); return sl; })(), h('div', { class: 'hint' }, ownMode ? 'The SVG is drawn as it is in the file. Shadow and animation work too; color, gradient and stroke below apply to “One color”.' : 'The whole drawing is filled with the color of the object (or a gradient) – a mask or a silhouette.')) : null,
              has ? this._chk('Keep proportions (do not stretch with the object)', () => !!S.keep, (v) => setS('keep', v ? true : '')) : null,
              has && !ownMode ? this._chk('Even-odd fill (overlapping parts make holes)', () => S.eo !== false, (v) => { o.shp = Object.assign({}, o.shp); if (v) delete o.shp.eo; else o.shp.eo = false; this._changed(); }) : null), true));
            if (has) {
              if (!SO && !ownMode) {
                const setG = (k, v) => { o.shp = Object.assign({}, o.shp); o.shp.grad = Object.assign({}, o.shp.grad || {}, { [k]: v }); this._changed(); };
                body.append(
                  tg('shpgrad', 'Gradient fill', h('div', {},
                    this._chk('Use a gradient instead of the plain color', () => !!S.grad, (v) => { o.shp = Object.assign({}, o.shp); if (v) o.shp.grad = { c1: 'rgba(66, 165, 245, 1)', c2: 'rgba(233, 30, 99, 1)', a: 90 }; else delete o.shp.grad; this._changed(); this._renderSide(); }),
                    S.grad ? h('div', {}, h('div', { class: 'g2' }, this._row('Color 1', this._colorBox(S.grad.c1 || '', (v) => setG('c1', v))), this._row('Color 2', this._colorBox(S.grad.c2 || '', (v) => setG('c2', v)))),
                      h('div', { class: 'g2' }, this._row('Middle color (optional)', this._colorBox(S.grad.c3 || '', (v) => setG('c3', v))), this._txt('Angle (0 = left to right, 90 = top to bottom)', () => S.grad.a, (v) => setG('a', v), { ph: '90', spin: true, unit: '°' }))) : null)),
                  tg('shpstroke', 'Stroke (outline)', h('div', {}, this._txt('Stroke width', () => S.sw, (v) => setS('sw', v.trim()), { ph: '0 = no stroke', spin: true, unit: 'px' }), this._row('Stroke color', this._colorBox(S.sc || '', (v) => setS('sc', v))))));
              }
              body.append(
                tg('ishadow', 'Shape shadow (drop-shadow / SVG)', this._shadow(o, { text: true, inset: true, spread: true, label: 'Shape shadow', get: () => o.icon_shadow || '', set: (v) => { if (v) o.icon_shadow = v; else delete o.icon_shadow; this._changed(); } })),
                tg('ianim', 'Shape animation', h('div', {}, h('div', { class: 'g2' },
                this._row('Animation', (() => { const sl = h('select', {}, h('option', { value: '' }, SO ? '(as base)' : '(none)'), ...(SO ? [h('option', { value: 'none', selected: o.anim === 'none' }, 'No animation')] : []), ...Object.keys(ANIMS).map((k) => h('option', { value: k, selected: o.anim === k }, ANIMS[k].label))); sl.addEventListener('change', () => { if (sl.value) o.anim = sl.value; else { delete o.anim; delete o.anim_dur; delete o.anim_when; } this._changed(); this._renderSide(); }); return sl; })()),
                o.anim && ANIMS[o.anim] ? this._txt('Cycle duration (s)', () => o.anim_dur, (v) => { if (v === '' || isNaN(parseFloat(v))) delete o.anim_dur; else o.anim_dur = String(parseFloat(v)); this._changed(); }, { ph: String(ANIMS[o.anim].dur) + 's', spin: true, unit: 's' }) : null),
                o.anim && ANIMS[o.anim] ? this._chk('Animate only when the entity is active (on, open, playing…)', () => o.anim_when === 'active', (v) => { if (v) o.anim_when = 'active'; else delete o.anim_when; this._changed(); }) : null,
                o.anim && ANIMS[o.anim] ? h('div', { class: 'hint' }, 'Speed: smaller number = faster. With “only when active” the shape (or the card) must have an entity assigned.') : null)));
            }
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
          if (o.kind !== 'image' && o.kind !== 'shape') body.append(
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
        if (o.kind === 'image' && !o.manualH && !this._st && !(o.css && o.css['aspect-ratio'])) {
          const hi = this._pos && this._pos.height;
          if (hi && hi.isConnected !== false && hi.parentElement) hi.parentElement.querySelectorAll('input,button').forEach((x) => { x.disabled = true; });
          else if (hi) hi.disabled = true;
        }
        if (!this._st && !SO && !(o.kind === 'card' || o.kind === 'slider' || o.kind === 'buttons' || o.kind === 'select' || o.kind === 'lyrics' || o.kind === 'media' || o.kind === 'graph' || o.kind === 'gauge' || o.kind === 'camera' || o.kind === 'vacuum' || o.kind === 'ticker' || o.kind === 'pager' || o.kind === 'switch' || o.kind === 'keypad')) {
          ent.append(this._txt('Entity (optional, otherwise inherited)', () => o.entity, (v) => { if (v) o.entity = v; else delete o.entity; this._changed(); }, { list: 'bcd-ent', hint: 'An object with an entity or an action is rendered as a nested button-card. Without its own entity it inherits the entity and actions (Tap, Double-tap, Hold) from the parent object or card.' }),
            ...(PK ? [] : [this._cardActions(o, () => this._renderSide())]),
            this._chk('Pass clicks through (the object does not react, the click goes to the card or object below it)', () => o.passClick, (v) => { if (v) o.passClick = true; else delete o.passClick; this._changed(); }));
          if (PK) dz.append(tg('act', 'Action (tap / hold)', h('div', {}, this._cardActions(o, () => this._renderSide()), h('div', { class: 'hint' }, 'Without an added action the object does not react to clicks (it inherits the action from the parent object or card).'))));
        }
        /* in a state: its own Tap / Double-tap / Hold (they replace the base actions while the state is active; "No action" in a state turns the click off) */
        if (SDo && ['box', 'circle', 'text', 'image', 'icon', 'group', 'shape'].includes(o.kind)) dz.append(tg('act', 'Action (tap / hold / double tap)', h('div', {}, this._cardActions(opts.sd, () => this._renderSide(), true),
          h('div', { class: 'hint' }, 'Actions set here apply only while this state is active and replace the object’s base actions (e.g. Play → Pause). A state without an action keeps the base ones; choose “None” to switch the click off in this state.'))));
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
        if (!SO && !this._st) { const pf = this._find(o.id); if (pf && pf.parent && pf.parent.kind === 'group' && (pf.parent.group || {}).dir === 'tabs') body.append(sec('tabinfo', 'Tab', [this._tabInfo(o)], true), sec('tabanim', 'Animation', [this._tabAnimForm(o, pf.parent)], false), sec('tablock', 'Lock this tab', [this._tabLockForm(o)], false)); this._tabReveal(o); }
        if (ent.length && o.kind !== 'resolution' && !(o.kind === 'group' && (o.group || {}).dir === 'tabs')) body.append(sec('entita', 'Entity', ent, true)); /* Tabs has its own Entity field (input_select) in the Tab layout */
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
          if (o.kind === 'box' || o.kind === 'circle' || o.kind === 'text' || o.kind === 'select') {
            const TY = ['tfam', 'tfont', 'talign', 'tspace'], parts = TY.map((id) => PL.find((i) => i.dataset.blk === id)).filter(Boolean);
            if (parts.length) {
              const kids = (id) => [...(((parts.find((x) => x.dataset.blk === id)) || { children: [] }).children)];
              const [ta, fo] = kids('tfam'), [sz, wt] = kids('tfont'), [jh, av, rt] = kids('talign'), [ls, lh] = kids('tspace');
              /* order in the block: font (font, size, weight) / spacing and line height / alignment of text and content / rotation */
              const rows = [[fo, sz, wt], [ls, lh], [ta, jh, av], [rt]].filter((r) => r.some(Boolean)).map((r) => h('div', { class: r.length === 2 ? 'g2' : 'g3' }, ...r.filter(Boolean)));
              parts.forEach((x) => { delete x.dataset.blk; delete x.dataset.blkl; }); PL = PL.filter((i) => i.dataset.blk); PL.push(tg('typo', o.kind === 'select' ? 'Text settings' : 'Text – family, size, padding, alignment', h('div', {}, ...rows), parts.some((x) => x.dataset.core)));
            }
            const BO = ['geo', 'overflow', 'act', 'shape', 'tpad', 'bg', 'border', 'shadow', 'ripple', 'blend', 'flt', 'text', 'typo', 'tcolor', 'tshadow', 'transition', 'mask'], rk = (i) => { const k = BO.indexOf(i.dataset.blk); return k < 0 ? 99 : k; };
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
          if (o.kind === 'shape' || o.kind === 'icon' || o.kind === 'image' || o.kind === 'card' || o.kind === 'slider' || o.kind === 'buttons' || o.kind === 'group' || o.kind === 'select' || o.kind === 'lyrics' || o.kind === 'media' || o.kind === 'graph' || o.kind === 'gauge' || o.kind === 'camera' || o.kind === 'vacuum' || o.kind === 'ticker' || o.kind === 'keypad' || o.kind === 'resolution') {
            const IO = o.kind === 'vacuum' ? ['vcmain', 'vclay', 'vcpath', 'vcmark', 'geo', 'shape', 'bg', 'border', 'shadow', 'blend', 'mask'] : o.kind === 'shape' ? ['shpmain', 'act', 'geo', 'overflow', 'shape', 'color', 'shpgrad', 'shpstroke', 'ishadow', 'ianim', 'blend', 'transition', 'mask'] : o.kind === 'ticker' ? ['tkmain', 'tkitems', 'geo', 'shape', 'bg', 'border', 'shadow', 'transition', 'blend', 'mask'] : o.kind === 'keypad' ? ['kpact', 'kpdisp', 'kpkeys', 'kpfn', 'kplay', 'kpfb', 'geo', 'shape'] : o.kind === 'camera' ? ['camain', 'act', 'geo', 'shape', 'border', 'shadow', 'blend', 'mask'] : o.kind === 'gauge' ? ['gamain', 'overflow', 'gabands', 'geo', 'shape', 'bg', 'border', 'shadow', 'gatexts', 'ganeedle', 'gaticks', 'transition', 'blend', 'mask'] : o.kind === 'graph' ? ['grmain', 'grdots', 'grhover', 'geo', 'shape', 'bg', 'grcol', 'shadow', 'border', 'ganim', 'blend', 'mask'] : o.kind === 'media' ? ['mdmain', 'mdlook', 'mdmsg', 'geo', 'shape', 'bg', 'border', 'shadow', 'tcolor', 'tfont', 'tfam', 'blend', 'transition'] : o.kind === 'lyrics' ? ['lymain', 'lymsg', 'geo', 'shape', 'bg', 'border', 'shadow', 'tcolor', 'typo', 'blend', 'transition'] : o.kind === 'select' ? ['selmain', 'selopts', 'geo', 'shape', 'tpad', 'bg', 'border', 'shadow', 'seltext', 'typo', 'tcolor', 'selarrow', 'sellist', 'blend', 'transition', 'mask'] : o.kind === 'group' ? ['grplay', 'geo', 'overflow', 'shape', 'transition', 'mask'] : o.kind === 'buttons' ? ['geo', 'shape', 'btnlay', 'buttons', 'blend', 'transition'] : o.kind === 'slider' ? ['sllay', 'slbeh', 'slrange', 'geo', 'shape', 'slcol', 'slshadow', 'slticks', 'slprog', 'slthumb', 'sltexts', 'sltxtdef', 'transition', 'mask'] : o.kind === 'card' ? ['card', 'geo', 'shape', 'transition', 'mask'] : o.kind === 'image' ? ['image', 'act', 'geo', 'shape', 'border', 'shadow', 'imgflt', 'transition', 'mask'] : ['icon', 'act', 'geo', 'overflow', 'ripple', 'talign', 'tpad', 'shape', 'bg', 'shadow', 'border', 'color', 'ishadow', 'istroke', 'ianim', 'blend', 'transition', 'mask'], rk = (i) => { const k = IO.indexOf(i.dataset.blk); return k < 0 ? 99 : k; };
            if (o.kind === 'icon') PL.forEach((i) => { if (i.dataset.blk === 'border') i.dataset.blkl = 'Object border'; });
            if (o.kind === 'gauge') PL.forEach((i) => { if (i.dataset.blk === 'border') i.dataset.blkl = 'Object border'; if (i.dataset.blk === 'gamain') i.dataset.blkl = 'Range, shape, color, shadows'; });
            if (o.kind === 'buttons') PL.forEach((i) => { if (i.dataset.blk === 'shape') i.dataset.blkl = 'Z-index, opacity'; });
            PL = PL.map((x, n) => [x, n]).sort((a, b) => rk(a[0]) - rk(b[0]) || a[1] - b[1]).map((x) => x[0]);
            if (o.kind === 'camera') PL = PL.filter((i) => !['overflow', 'transition', 'bg'].includes(i.dataset.blk)); /* camera: without Overflow, Transition and Background color */
            if (o.kind === 'shape') PL.forEach((i) => { if (['shpmain', 'color', 'shpgrad', 'shpstroke', 'ishadow'].includes(i.dataset.blk)) i.dataset.core = '1'; });
          }
          if (o.kind === 'resolution') PL = []; /* Check resolution: nothing to edit (size and position by dragging on the canvas) */
          else if (o.kind === 'group' && (o.group || {}).dir === 'tabs') PL = PL.filter((i) => i.dataset.core); /* Tabs: no “+ Add setting…” (rotation, transition, mask, lock role make no sense here) */
          body.append(this._picker(o, PL, always, SDo || null));
        } else body.append(sec('dizajn', 'Design', dz, true));
        const restSec = rest.length && !CDM && !PK ? sec('rest', o.kind === 'buttons' ? 'Buttons' : o.kind === 'slider' ? (o.slider && o.slider.cd ? 'Countdown' : 'Slider') : o.kind === 'box' || o.kind === 'circle' || o.kind === 'text' ? 'Text' : o.kind === 'icon' ? 'Icon' : o.kind === 'image' ? 'Image' : o.kind === 'card' ? 'Card' : 'Uncategorized (we will sort it later)', rest, o.kind === 'slider' || o.kind === 'box' || o.kind === 'circle' || o.kind === 'text' || o.kind === 'icon' || o.kind === 'image' || o.kind === 'card') : null;
        if ((o.kind === 'buttons' || o.kind === 'slider') && restSec) body.append(restSec);
        if (xtra.length) body.append(sec('xtra', 'Uncategorized (we will sort it later)', xtra, true));
        if (o.kind !== 'buttons' && o.kind !== 'slider' && restSec) body.append(restSec);
        if (OST_KINDS.includes(o.kind) && !this._st && !SO && !(o.kind === 'group' && (o.group || {}).dir === 'tabs')) body.append(sec('ostav', 'States', [this._ostEditor(o)], false)); /* Tabs has no entity of its own to base states on */
        if (!this._st && !SO && !PK) this._tabify(body, head, o.id, restSec ? restSec.querySelector('summary').textContent : '');
        if (this._st) {
          body.append(h('button', { class: 'tb danger', style: 'margin-top:8px', onclick: () => {
            const real = this._o; if (real && real.states) { delete real.states[this._st]; if (!Object.keys(real.states).length) delete real.states; }
            this._changed(); this._renderSide();
          } }, 'Reset the object – return it to the Base state'));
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
          geo: () => sd ? (has('width', 'height', 'left', 'top') || /scale\(/.test(String(c.transform || ''))) : true,
          shape: () => has('border-radius', 'z-index', 'opacity', 'visibility') || /rotate\(/.test(String(c.transform || '')),
          overflow: () => has('overflow'),
          mask: () => !!(o.mask && (o.mask.is || o.mask.use)),
          lockrole: () => !!o.lockrole,
          transition: () => has('transition'),
          ganim: () => !!(o.graph && o.graph.anim),
          bg: () => has('background', 'background-color', 'background-image') || !!(sd && sd.bga),
          border: () => Object.keys(c).some((k) => /^border(?!-radius)/.test(k) && String(c[k]).trim() !== ''),
          shadow: () => has('box-shadow'),
          glass: () => has('backdrop-filter', '-webkit-backdrop-filter'),
          flt: () => has('filter'),
          imgbd: () => !!o.ibd,
          liq: () => !sd && !!(o.liq && Object.keys(o.liq).length),
          rim: () => (sd ? Array.isArray(sd.rims) : !!(o.rims && o.rims.length)),
          lens: () => !!(ov.lens && Object.keys(ov.lens).some((k) => k !== 'v' && ov.lens[k] !== '' && ov.lens[k] !== undefined && (sd || ov.lens[k] !== false))),
          vcfx: () => !!(o.vac && o.vac.imgFilter),
          vcbd: () => !!(o.vac && o.vac.imgBackdrop),
          cradius: () => has('border-radius'),
          imgflt: () => !sd && ['fhue', 'fsat', 'fbri', 'fcon', 'finv', 'fsep', 'frc', 'frcc'].some((k) => o[k] != null && o[k] !== ''),
          ripple: () => !!(ov.ripple || ov.ripple_color),
          blend: () => has('mix-blend-mode', 'background-blend-mode'),
          text: () => sd ? (sd.text !== undefined || sd.textRot !== undefined) : !!(o.text),
          icon: () => !!sd && ['icon', 'icon_size'].some((k) => sd[k] !== undefined),
          image: () => !!sd && ['src', 'fit', 'ratio', 'manualH'].some((k) => sd[k] !== undefined),
          act: () => ['tap_action', 'hold_action', 'double_tap_action'].some((k) => ov[k] && ov[k].action),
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
          btnlay: () => !!sd && !!sd.buttons && ['vertical', 'gap', 'wrap', 'justify', 'fill', 'content'].some((k) => k in sd.buttons),
          buttons: () => !!sd && !!sd.buttons && Array.isArray(sd.buttons.items) && sd.buttons.items.length > 0,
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
          gamain: () => !!sd && gaHas('min', 'max', 'start', 'end', 'width', 'gap', 'dia', 'track', 'trackGrad', 'shadow', 'shadowUnder', 'round', 'fill'), gabands: () => !!sd && ((gax.bands !== undefined && gax.bands !== null) || gaHas('upto', 'bandMode')),
          grcol: () => grHas('fill', 'line', 'lw'),
          grdots: () => !!gx.dots || grHas('dotColor', 'dotSize'),
          grhover: () => !!gx.hover || grHas('dec', 'unit', 'bubbleBg', 'bubbleColor'),
          mdmain: () => mdHas('tabs', 'start', 'entry', 'order', 'limit', 'tap', 'btns', 'search', 'tabsOff', 'view', 'viewBtn'), mdlook: () => mdHas('rowH', 'thumb', 'thumbR', 'gap', 'pad', 'acc', 'rbg', 'hov', 'tbg', 'sub', 'noThumb', 'tile', 'smallW', 'searchW'), mdmsg: () => mdHas('ph', 'ld', 'empty'),
          lyview: () => lyHas('active', 'dim', 'fade', 'lineH', 'gap', 'pad'),
          lymsg: () => lyHas('idle', 'ld', 'nf', 'instr'),
          seltext: () => selHas('ph', 'align', 'pad'),
          selarrow: () => selHas('arrow', 'icon', 'arrowSize', 'arrowColor', 'noRotate'),
          sellist: () => !!(sx.list && Object.keys(sx.list).length),
          selopts: () => !!(sx.options || sx.names || sx.auto || sx.def),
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
        const mx = (sd ? null : o.media) || {}, mdHas = (...ks) => ks.some((k) => mx[k] !== undefined && mx[k] !== '' && mx[k] !== false);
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
        let noDef = false; /* Copy / Paste of a block: reset WITHOUT putting the defaults of a new object back (the paste writes the copied values itself) */
        const resetSd = (blk) => {
          if (blk === 'typo') { ['tfont', 'talign', 'tfam', 'tspace', ...(o.kind === 'lyrics' ? ['lyview'] : [])].forEach(resetSd); return; }
          const T = sd || o;
          const cs = T.css || {}, dc = (re) => Object.keys(cs).forEach((k) => { if (re.test(k)) { delete cs[k]; if (!sd && !noDef && DEF[k] !== undefined) cs[k] = DEF[k]; } }), dp = (...ks) => ks.forEach((k) => { delete T[k]; });
          const sub = (obj, ks) => { const x = T[obj]; if (!x) return; ks.forEach((k) => { delete x[k]; }); if (!Object.keys(x).length) delete T[obj]; };
          if (blk === 'mask') delete T.mask;
          if (blk === 'lockrole') delete T.lockrole;
          /* Glass (the block *Glass* of Rectangle / Icon / SVG / Image, an older Blur behind the picture / Background filter) and the Vacuum map picture filters: removing the block clears every value it set */
          if (blk === 'rim') delete T.rims;
          if (blk === 'liq' && !sd) delete o.liq;
          if (blk === 'lens') { delete T.lens; if (!sd) { if (o.kind === 'image') { delete o.ibd; delete o.ibds; delete o.ibda; } if (o.css) { delete o.css['backdrop-filter']; delete o.css['-webkit-backdrop-filter']; } } }
          if (blk === 'vcfx') sub('vac', ['imgFilter']);
          if (blk === 'vcbd') sub('vac', ['imgBackdrop', 'imgBackdropS']);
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
          if (blk === 'mdlook') sub('media', ['rowH', 'thumb', 'thumbR', 'gap', 'pad', 'acc', 'rbg', 'hov', 'tbg', 'sub', 'noThumb', 'tile', 'smallW', 'searchW']);
          if (blk === 'mdmsg') sub('media', ['ph', 'ld', 'empty']);
          if (blk === 'lyview') sub('lyrics', ['active', 'dim', 'fade', 'lineH', 'gap', 'pad']);
          if (blk === 'lymsg') sub('lyrics', ['idle', 'ld', 'nf', 'instr']);
          if (blk === 'seltext') sub('select', ['ph', 'align', 'pad']);
          if (blk === 'selarrow') sub('select', ['arrow', 'icon', 'arrowSize', 'arrowColor', 'noRotate']);
          if (blk === 'sellist') sub('select', ['list']);
          if (blk === 'selopts') sub('select', ['options', 'names', 'labels', 'auto', 'def']);
          if (blk === 'cddir' && T.slider) { if (T.slider.cd) delete T.slider.cd.up; delete T.slider.flipped; }
          /* Size and position owns everything its block shows: size, X / Y from the left / top and from the right / bottom, aspect ratio, min / max size, margin, grid alignment and the center of rotation (Copy / Paste of the block copies all of it) */
          if (blk === 'geo' && !sd) { delete T.cx; delete T.cy; }
          const CS = { geo: /^(width|height|left|top|right|bottom|min-width|min-height|max-width|max-height|aspect-ratio|margin|align-self|justify-self|transform-origin)$/, shape: /^(border-radius|z-index|opacity|visibility)$/, overflow: /^overflow$/, transition: /^transition$/, bg: /^(background|background-color|background-image)$/,
            border: /^border(?!-radius)/, shadow: /^box-shadow$/, blend: /^(mix-blend-mode|background-blend-mode)$/, tcolor: /^color$/, color: /^color$/, color: /^color$/, tfont: /^(font-size|font-weight)$/, talign: /^(justify-content|align-items)$/,
            tpad: /^padding/, tfam: /^(text-align|font-family)$/, tspace: /^(letter-spacing|line-height)$/, tshadow: /^text-shadow$/, glass: /^(-webkit-)?backdrop-filter$/, flt: /^filter$/, cradius: /^border-radius$/ };
          if (CS[blk]) dc(CS[blk]);
          if ((blk === 'geo' || blk === 'shape') && T.css && T.css.transform !== undefined) { /* transform = rotate() (Rounding, rotation) + scale() (Size and position): each block removes its own part */ const rest = String(T.css.transform).replace(blk === 'geo' ? /\s*scale\([^)]*\)/g : /\s*rotate\([^)]*\)/g, '').trim(); if (rest) T.css.transform = rest; else delete T.css.transform; }
          const PR = { ripple: ['ripple', 'ripple_color'], text: ['text', 'textRot'], talign: ['textRot'], icon: ['icon', 'icon_size'], image: ['src', 'fit', 'ratio', 'manualH'], imgflt: ['fhue', 'fsat', 'fbri', 'fcon', 'finv', 'fsep', 'frc', 'frcc'], ishadow: ['icon_shadow'], istroke: ['icon_stroke'], card: ['card'], ianim: ['anim', 'anim_dur', 'anim_when'] };
          if (PR[blk]) dp(...PR[blk]);
          const SLR = { sllay: /^(shape|vertical|flipped|arc)/, slrange: /^(inverse|min|max|step)$/, slbeh: /^(colorFromEntity|showValue|intermediate|bubble|swipe|allowTapping)$/, slcol: /^(track|colorTrack)$/, slprog: /^(progress|zeroOp|opFrom|opTo|opVFrom|opVTo)$/, slshadow: /^shadow$/, slticks: /^(ticks|tick)/, slthumb: /^(thumb|iconColor|iconSize|radius$)/, sltxtdef: /^(valFont|valSize|valColor|valBg|valWeight|valRadius|valPad|valW|valH)$/ };
          if (SLR[blk] && T.slider) { Object.keys(T.slider).forEach((k) => { if (SLR[blk].test(k)) { delete T.slider[k]; if (!sd && !noDef && SDEF[k] !== undefined) T.slider[k] = clone(SDEF[k]); } }); if (sd && !Object.keys(T.slider).length) delete T.slider; }
          if (blk === 'ganim' && T.graph) { ['anim', 'animDur', 'animLoop', 'animNew', 'animTap'].forEach((k) => delete T.graph[k]); }
          if (blk === 'sltexts' && T.slider) { delete T.slider.texts; delete T.slider.label; delete T.slider.centerValue; if (!sd && !noDef && SDEF.texts) T.slider.texts = clone(SDEF.texts); if (sd && !Object.keys(T.slider).length) delete T.slider; }
        };
        /* COPY / PASTE of one setting (block) between objects: the data a block owns = what removing the block (resetSd) changes, taken from a copy of the object; pasting resets the block in the target and writes the copied values (clip 'blk') */
        const blkOwned = (blk) => {
          const T = sd || o, bak = clone(T);
          const inplace = (d, s) => { Object.keys(d).forEach((k) => { if (!(k in s)) delete d[k]; }); Object.keys(s).forEach((k) => { if (isObj(d[k]) && isObj(s[k])) inplace(d[k], s[k]); else if (JSON.stringify(d[k]) !== JSON.stringify(s[k])) d[k] = clone(s[k]); }); };
          noDef = true; try { resetSd(blk); } finally { noDef = false; } const aft = clone(T); inplace(T, bak); /* the object is restored in place (references to its sub-objects stay valid) */
          const out = [];
          const walk = (a, b, p) => { Object.keys(a).forEach((k) => { const q = p.concat(k); if (!(k in b)) out.push([q, clone(a[k])]); else if (isObj(a[k]) && isObj(b[k])) walk(a[k], b[k], q); else if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) out.push([q, clone(a[k])]); }); };
          walk(bak, aft, []);
          /* values the reset puts back (the defaults of a new object, e.g. left: 16px) that the copied object does NOT have: the paste must remove them again, otherwise the target keeps a default that the source never had (X (left) 16px next to X (right) 2 %) */
          const back = (a, b, p) => { Object.keys(b).forEach((k) => { const q = p.concat(k); if (!(k in a)) out.push([q, { $del: 1 }]); else if (isObj(a[k]) && isObj(b[k])) back(a[k], b[k], q); }); };
          back(bak, aft, []);
          return out;
        };
        /* a short message ('Copied' / 'Pasted') next to the icons of the block header; the panel is rebuilt right after the click, so the message is kept in this._cpMsg and drawn by the header, then removed after a moment */
        const flash = (blk, text) => { const m = this._cpMsg = { blk, text }; clearTimeout(this._cpT); this._cpT = setTimeout(() => { if (this._cpMsg === m) this._cpMsg = null; if (this._side) this._side.querySelectorAll('.cpmsg').forEach((e) => e.remove()); }, 1500); };
        const blkPaste = (blk) => {
          const c = clip.get('blk'); if (!c || c.blk !== blk || !Array.isArray(c.data)) return;
          noDef = true; try { resetSd(blk); } finally { noDef = false; } const T = sd || o;
          c.data.forEach(([p, v]) => { let x = T; for (let k = 0; k < p.length - 1; k++) { if (!isObj(x[p[k]])) { if (v && v.$del) return; x[p[k]] = {}; } x = x[p[k]]; } if (v && v.$del) delete x[p[p.length - 1]]; else x[p[p.length - 1]] = clone(v); });
          flash(blk, 'Pasted'); this._changed(); this._updateStage(); this._renderSide();
        };
        const cpBtn = (blk, label) => h('button', { class: 'tb', type: 'button', style: 'padding:2px 6px', title: 'Copy this setting (paste it into the same setting of another object)', onclick: (ev) => { ev.preventDefault(); ev.stopPropagation(); clip.set('blk', { blk, label, kind: o.kind, data: blkOwned(blk) }); flash(blk, 'Copied'); this._renderSide(); } }, h('ha-icon', { icon: 'mdi:content-copy' }));
        const psBtn = (blk) => { const c = clip.get('blk'), ok = !!c && c.blk === blk; return h('button', { class: 'tb', type: 'button', style: 'padding:2px 6px', disabled: !ok, title: ok ? 'Paste the copied setting "' + c.label + '" here (replaces the values of this setting)' : 'Nothing to paste: copy the same setting from another object first', onclick: (ev) => { ev.preventDefault(); ev.stopPropagation(); blkPaste(blk); } }, h('ha-icon', { icon: 'mdi:content-paste' })); };
        const all = !!this._pkAll;
        const wrap = h('div', { class: 'pk' });
        const SRCH = o.kind === 'gauge'; /* search in the settings: so far only for the gauge */
        const alwaysBoxes = [];
        always.forEach((k) => { const bx = h('div', { class: 'blk' }, k); alwaysBoxes.push(bx); wrap.append(bx); });
        /* accordion: after the editor opens all blocks are collapsed; at most one is open (opening another collapses the previous one) */
        const rows = [];
        /* settings ADDED in this session (st._new, the newest first) are on the top, next to the canvas; then the basic blocks and the rest in the fixed order. All settings shown (Show all / search) = the fixed order. */
        const vis0 = items.filter((i) => SRCH || all || i.dataset.core || st.has(i.dataset.blk));
        if (!SRCH && !all) { const ord = [...st], nw = st._new || [], rk = (i) => { const k = nw.indexOf(i.dataset.blk); return k >= 0 ? k : i.dataset.core ? 1000 : 2000 + ord.indexOf(i.dataset.blk); }; vis0.sort((a, b) => rk(a) - rk(b)); }
        vis0.forEach((i) => {
          const blk = i.dataset.blk, col = st.open !== blk, vis = all || !!i.dataset.core || st.has(blk);
          const arrow = h('span', { class: 'pka' }, col ? '▸' : '▾');
          const body = h('div', { class: 'blk' }, i); if (col) body.style.display = 'none';
          rows.push({ blk, arrow, body, item: i, vis });
          const hd = h('div', { class: 'pkh', title: 'Click to collapse / expand' }, h('span', { class: 'pkt' }, arrow, h('span', {}, i.dataset.blkl)), h('span', { style: 'display:inline-flex;gap:4px;align-items:center' }, this._cpMsg && this._cpMsg.blk === blk ? h('span', { class: 'cpmsg', style: 'font-size:12px;font-weight:600;color:var(--success-color,#2e7d32);margin-right:2px' }, this._cpMsg.text) : null, cpBtn(blk, i.dataset.blkl), psBtn(blk), all || i.dataset.core ? null : h('button', { class: 'tb danger pkdel', title: sd ? 'Remove the setting (the values in this state are cleared)' : 'Remove the setting (the values return to defaults)', onclick: (ev) => { ev.stopPropagation(); resetSd(blk); st.delete(blk); if (st._new) st._new = st._new.filter((k) => k !== blk); savePk(); if (st.open === blk) st.open = null; this._changed(); this._updateStage(); this._renderSide(); } }, h('ha-icon', { icon: 'mdi:delete' }))));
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
        sel.addEventListener('change', () => { if (sel.value) { st.add(sel.value); st._new = [sel.value].concat((st._new || []).filter((k) => k !== sel.value)); st.open = sel.value; savePk(); if (sd) this._changed(); this._renderSide(); } });
        const chk = h('input', { type: 'checkbox', checked: all, onchange: (e) => { this._pkAll = e.target.checked; this._renderSide(); } });
        const pkAddEl = h('div', { class: 'pkadd' }, left.length && !all ? sel : null, h('label', { style: 'display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:13px' }, chk, 'Show all settings'));
        if (o.kind !== 'resolution') wrap.append(pkAddEl); /* Check resolution: no settings at all */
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
        const vis0 = blocks.filter((b) => b.el && (all || S.set.has(b.id)));
        if (!all) { const ord = [...S.set], nw = S.nw || [], rk = (b) => { const k = nw.indexOf(b.id); return k >= 0 ? k : b.core ? 1000 : 2000 + ord.indexOf(b.id); }; vis0.sort((a, b) => rk(a) - rk(b)); } /* settings added in this session come first, the newest on top */
        vis0.forEach((b) => {
          const col = S.open !== b.id, arrow = h('span', { class: 'pka' }, col ? '▸' : '▾'), body = h('div', { class: 'blk' }, b.el);
          if (col) body.style.display = 'none';
          rows.push({ id: b.id, arrow, body });
          const hd = h('div', { class: 'pkh', title: 'Click to collapse / expand' }, h('span', { class: 'pkt' }, arrow, h('span', {}, b.label)),
            all || b.core ? null : h('button', { class: 'tb danger pkdel', title: 'Remove the setting (the values return to defaults)', onclick: (ev) => { ev.stopPropagation(); if (b.reset) b.reset(); S.set.delete(b.id); if (S.nw) S.nw = S.nw.filter((k) => k !== b.id); if (S.open === b.id) S.open = null; save(); this._changed(); this._updateStage(); this._renderSide2(); } }, h('ha-icon', { icon: 'mdi:delete' })));
          const pkb = h('div', { class: 'pkb' + (col ? '' : ' open') }, hd, body);
          rows[rows.length - 1].box = pkb;
          hd.addEventListener('click', () => { S.open = S.open === b.id ? null : b.id; rows.forEach((r) => { const c = S.open !== r.id; r.body.style.display = c ? 'none' : ''; r.arrow.textContent = c ? '▸' : '▾'; if (r.box) r.box.classList.toggle('open', !c); }); });
          wrap.append(pkb);
        });
        const left = blocks.filter((b) => b.el && !b.core && !S.set.has(b.id));
        const sel = h('select', {}, h('option', { value: '' }, '+ Add setting…'), ...left.map((b) => h('option', { value: b.id }, b.label)));
        sel.addEventListener('change', () => { if (sel.value) { S.set.add(sel.value); S.nw = [sel.value].concat((S.nw || []).filter((k) => k !== sel.value)); S.open = sel.value; save(); this._renderSide2(); } });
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
          this._cardPicker('__cardst:' + sid, blocks, { saved, save, reset: true }),
          h('button', { class: 'tb danger', style: 'margin-top:8px', title: 'Removes every change of the card itself in this state (the objects of the card keep their own states)', onclick: () => {
            if (c.states && c.states[sid]) { delete c.states[sid]; if (!Object.keys(c.states).length) delete c.states; }
            this._changed(); this._renderSide();
          } }, 'Reset the card – return it to the Base state'));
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
      _cardActions(c, rr, st) {
        const KEYS = [['tap_action', 'Tap'], ['double_tap_action', 'Double-tap'], ['hold_action', 'Hold']];
        const wrap = h('div', {});
        this._actOpen = this._actOpen || new WeakMap();
        const opened = () => { let st = this._actOpen.get(c); if (!st) { st = new Set(); this._actOpen.set(c, st); } return st; };
        const rerender = rr || (() => this._build());
        KEYS.filter(([k]) => c[k]).forEach(([k, l]) => {
          const rm = h('button', { class: 'tb danger', title: 'Remove action', style: 'padding:2px 6px', onclick: (ev) => { ev.preventDefault(); ev.stopPropagation(); delete c[k]; opened().delete(k); this._changed(); rerender(); } }, h('ha-icon', { icon: 'mdi:delete' }));
          const cp = h('button', { class: 'tb', title: 'Copy this action', style: 'padding:2px 6px', onclick: (ev) => { ev.preventDefault(); ev.stopPropagation(); clip.set('act', { k, v: clone(c[k]) }); rerender(); } }, h('ha-icon', { icon: 'mdi:content-copy' }));
          const det = h('details', { class: 'item act', open: opened().has(k) },
            h('summary', { style: 'display:flex;align-items:center;gap:6px;cursor:pointer' }, h('span', { style: 'flex:1' }, l + ' – ' + (ACTION_LBL[c[k].action] || c[k].action || '(none)')), cp, rm),
            this._actionEd(l, c, k, st));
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
        /* Copy / Paste: one action (Tap / Hold / Double-tap, pasted into its own slot) or all of them at once */
        const one = clip.get('act'), all = clip.get('acts'), has = KEYS.some(([k]) => c[k]);
        const lbl = Object.fromEntries(KEYS);
        const cb = (ic, txt, ttl, dis, fn) => h('button', { class: 'tb', title: ttl, disabled: !!dis, style: 'padding:2px 8px', onclick: (ev) => { ev.preventDefault(); ev.stopPropagation(); fn(); } }, h('ha-icon', { icon: ic }), txt);
        wrap.append(h('div', { style: 'display:flex;flex-wrap:wrap;gap:6px;margin-top:6px' },
          cb('mdi:content-copy', 'Copy all', 'Copy all actions of this place', !has, () => { const v = {}; KEYS.forEach(([k]) => { if (c[k]) v[k] = clone(c[k]); }); clip.set('acts', v); rerender(); }),
          cb('mdi:content-paste', one && lbl[one.k] ? 'Paste action (' + lbl[one.k] + ')' : 'Paste action', 'Paste the copied action into its own slot (replaces the same action here)', !(one && lbl[one.k]), () => { c[one.k] = clone(one.v); opened().add(one.k); this._changed(); rerender(); }),
          cb('mdi:content-paste', 'Paste all', 'Paste all copied actions (replaces the actions here)', !(all && Object.keys(all).some((k) => lbl[k])), () => { KEYS.forEach(([k]) => { delete c[k]; }); Object.keys(all).forEach((k) => { if (lbl[k]) { c[k] = clone(all[k]); opened().add(k); } }); this._changed(); rerender(); })));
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
      _glass(c, what) {
        const obj = what === 'object'; /* a card (default) or an object */
        const get = () => String((c.css && c.css['backdrop-filter']) || '');
        /* the filter functions of backdrop-filter, each with a slider: [name, label, min, max, step, default, unit] */
        const FN = [['blur', 'Blur', 0, 40, 1, 0, 'px'], ['saturate', 'Saturation', 0, 300, 5, 100, '%'], ['brightness', 'Brightness', 0, 200, 5, 100, '%'], ['contrast', 'Contrast', 0, 200, 5, 100, '%'],
          ['grayscale', 'Grayscale', 0, 100, 5, 0, '%'], ['sepia', 'Sepia', 0, 100, 5, 0, '%'], ['hue-rotate', 'Hue shift', 0, 360, 5, 0, 'deg'], ['invert', 'Invert', 0, 100, 5, 0, '%']];
        const rx = (n) => new RegExp(n.replace('-', '\\-') + '\\(\\s*(-?[\\d.]+)\\s*(?:px|%|deg)?\\s*\\)', 'i'); /* the unit is ignored when reading (an older value like saturate(300px) still reads as 300) */
        const parseF = () => { const s = get(); const o = {}; let rest = s; FN.forEach(([n, , , , , d]) => { const m = rx(n).exec(s); o[n] = m ? parseFloat(m[1]) : d; rest = rest.replace(rx(n), ''); }); o.rest = rest.replace(/\s+/g, ' ').trim(); return o; };
        const write = (o) => {
          const v = [...FN.filter(([n, , , , , d]) => o[n] !== d && !isNaN(o[n])).map(([n, , , , , , u]) => `${n}(${o[n]}${u})`), o.rest].filter(Boolean).join(' ');
          if (!c.css) c.css = {};
          if (v) c.css['-webkit-backdrop-filter'] = v; else delete c.css['-webkit-backdrop-filter'];
          this._setCss(c, 'backdrop-filter', v);
        };
        const rows = FN.map(([n, label, mn, mx, st, d, u]) => {
          const val = h('input', { type: 'number', min: mn, max: mx, step: st, style: 'width:64px;box-sizing:border-box;padding:3px 4px' });
          const rg = h('input', { type: 'range', min: mn, max: mx, step: st, style: 'flex:1;min-width:0' });
          const show = () => { const v = parseF()[n]; rg.value = v; val.value = v; };
          const set = (v) => { const o = parseF(); o[n] = isNaN(v) ? d : Math.max(mn, v); write(o); };
          rg.addEventListener('input', () => { val.value = rg.value; set(parseFloat(rg.value)); });
          val.addEventListener('change', () => { set(parseFloat(val.value)); show(); });
          show();
          return h('div', { style: 'display:grid;grid-template-columns:96px 1fr auto 28px;gap:8px;align-items:center;margin:2px 0' }, h('span', { style: 'font-size:13px' }, label), rg, h('span', { style: 'display:flex;align-items:center;gap:4px;font-size:12px;opacity:.9' }, val, u),
            h('button', { class: 'tb', title: 'Reset to ' + d + u, onclick: () => { const o = parseF(); o[n] = d; write(o); show(); } }, h('ha-icon', { icon: 'mdi:restore' })));
        });
        return h('div', {},
          h('div', { class: 'sec' }, 'Background filter (glass)'),
          ...rows,
          h('div', { class: 'hint' }, obj && c.kind === 'shape' ? 'Blurs what is behind the drawn shape only (the empty parts of the box are not blurred). The shape needs no background: the filter works under the shape, which may itself be semi-transparent (e.g. a fill color with some transparency). Empty or 0 = no blur.' : obj ? 'Blurs what is behind the object (the card background, the objects below it). It is visible only through a semi-transparent background of the object, e.g. rgba(255,255,255,0.15). Empty or 0 = no blur.' : 'Blurs what is behind the card (the dashboard background image, other cards). It is visible only through a semi-transparent card background, e.g. rgba(255,255,255,0.15). Empty or 0 = no blur.'));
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
        const srcRow = this._txt('Image URL (/local/… , http/https or a template [[[ … ]]])', () => (c.bg_image || {}).src, (v) => upd('src', v.trim()), { ph: '/local/background.jpg' });
        const out = [h('div', { class: 'sec' }, 'Card background image'),
          srcRow,
          this._assetsBtn({ kind: 'images', title: 'Images', onPick: (u) => { upd('src', u); const ip = srcRow.querySelector('input'); if (ip) ip.value = u; this._updateStage(); this._renderSide2(); } })].filter(Boolean);
        if (window.McdTemplateHelper) out.push(h('div', { style: 'margin:-2px 0 8px' }, h('button', { class: 'tb', title: 'Build the image address by clicking – e.g. the entity_picture attribute of a player', onclick: () => {
          const TH = window.McdTemplateHelper, cur = c.bg_image || {};
          const nz = (t) => String(t).replace(/let v = (?:st;|s\.state;(?: \/\* [^*]*\*\/)?)/, 'let v = V;');
          const spec = cur.thSpec && cur.src && nz(TH.generate(cur.thSpec)) === nz(cur.src) ? cur.thSpec : undefined;
          this._thDlg = TH.open({ parent: this.shadowRoot, hass: this._hass, ...this._thE(c.entity), spec, pickImage: this._assetsOn() ? (cb) => this._assetsDlg({ kind: 'images', title: 'Images', onPick: cb }) : null, tabs: this._tabsInfo(), applyLabel: 'Insert as the background URL',
            onApply: (js, sp) => { this._thDlg = null; c.bg_image = Object.assign({}, c.bg_image || {}, { src: js, thSpec: sp }); this._changed(); this._build(); }, onCancel: () => { this._thDlg = null; } });
        } }, h('ha-icon', { icon: 'mdi:auto-fix' }), 'Template helper (URL from entity)')));
        out.push(h('div', { style: 'margin:-2px 0 8px' }, h('button', { class: 'tb', title: 'Change the image by date (seasons), time of day or day of the week', onclick: () => this._schedDlg(bi.src, (js) => { c.bg_image = Object.assign({}, c.bg_image || {}, { src: js }); delete c.bg_image.thSpec; this._changed(); this._build(); }, 'Background image by date / time') }, h('ha-icon', { icon: 'mdi:calendar-clock' }), 'Schedule helper (by date / time)')));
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
          M.use && !ok ? (() => { const why = maskWhy(o, this._cfg); return h('div', { class: 'hint', style: 'color:#b3261e' }, 'The mask is not applied: ' + why + '. (Both objects need a width and height in px and an absolute position – a card without a grid or a group “Absolute position”.)',
            !stt && /\bpx\b/.test(why) ? h('div', { style: 'margin-top:6px' }, h('button', { class: 'tb', type: 'button', title: 'Measures the objects on the canvas and writes their width, height and X / Y in px (they stop following the size of the card)', onclick: () => { const r = this._maskToPx(o); if (r) { alert(r); return; } this._changed(); this._updateStage(); this._renderSide(); } }, h('ha-icon', { icon: 'mdi:ruler' }), 'Convert to px')) : null); })() : null);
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
          N('Arc diameter (px, outer edge)', 'dia', 'auto', 'Fixed size of the whole circle in pixels (the arc center stays in the middle of the object). Empty = automatic, the largest possible arc.'),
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
      _pinDialog(L, done, title) {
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
        M.dlg.append(M.head(title || 'Card lock PIN', 'mdi:lock'), h('div', { style: 'padding:16px' }, a, b, msg, h('div', { class: 'hint' }, 'The PIN is stored only as a salted hash and cannot be read back – if you forget it, set a new one.'), h('div', { style: 'margin-top:12px;display:flex;justify-content:flex-end' }, ok)));
        setTimeout(() => a.focus(), 50);
      }
      _cameraForm(o) {
        const C = o.camera = o.camera || {};
        const U = (k, v, redraw) => { if (v === '' || v == null || v === false) delete C[k]; else C[k] = v; this._changed(); this._updateStage(); if (redraw) this._renderSide(); }; /* the panel is redrawn only when the set of fields changes (typing in a field must keep the cursor) */
        const e = this._effEnt(o), cam = /^camera\./.test(e || ''); this._camDrawn = cam;
        const ent = [this._txt('Entity (camera.* or image.*)', () => o.entity, (v) => { if (v) o.entity = v; else delete o.entity; this._changed(); this._updateStage();
          /* camera.* shows more fields (Live stream, the Live / Snapshot button) – the panel is redrawn a moment after the typing stops */
          clearTimeout(this._camT); this._camT = setTimeout(() => { if (/^camera\./.test(this._effEnt(o) || '') !== this._camDrawn) this._renderSide(); }, 700); }, { list: 'bcd-ent', hint: 'Camera image or an entity picture (e.g. image.*, also media_player.* with album art). Or enter a URL below.' })];
        const g2 = C.source === 'go2rtc';
        const main = h('div', {},
          C.live && cam && !C.toggle ? null : this._row('Snapshot source', (() => { const x = h('select', {}, [['', 'Home Assistant (entity / URL)'], ['go2rtc', 'go2rtc frame (main stream, sharper)']].map(([v, l]) => h('option', { value: v, selected: (C.source || '') === v }, l))); x.addEventListener('change', () => U('source', x.value, true)); return x; })()),
          g2 && (!C.live || C.toggle) ? h('div', {}, this._txt('go2rtc address', () => C.go2rtc, (v) => U('go2rtc', v.trim().replace(/\/+$/, '')), { ph: 'http://192.168.0.20:1984', hint: 'Address of go2rtc (Frigate has it on port 1984). The browser that shows the dashboard must reach it. On a dashboard opened over https an http:// address is blocked by the browser – there the picture of the camera entity from Home Assistant is shown instead (use an https address of go2rtc to keep the sharper frame).' }),
            (() => { /* the list of streams is read from go2rtc (GET /api/streams) – needs CORS (api: origin: "*" in the go2rtc config) */
              const dl = h('datalist', { id: 'mcd-g2names' }), st = h('div', { class: 'hint' }, this._g2msg || '');
              (this._g2names || []).forEach((n) => dl.append(h('option', { value: n })));
              const bt = h('button', { class: 'tb', type: 'button', title: 'Read the stream names from go2rtc', onclick: async () => {
                const base = String(C.go2rtc || '').trim().replace(/\/+$/, ''); if (!base) { st.textContent = 'Fill in the go2rtc address first.'; return; }
                st.textContent = 'Loading…';
                try {
                  const r = await fetch(base + '/api/streams', { cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status);
                  const j = await r.json(); this._g2names = Object.keys(j || {}).sort(); this._g2msg = this._g2names.length + ' streams loaded – pick one in the Stream name field (click it, or start typing).';
                } catch (e) { this._g2names = []; this._g2msg = 'Could not read the streams (' + (e && e.message || e) + '). Add  api:  origin: "*"  to the go2rtc config (or enter the name by hand).'; }
                this._renderSide();
              } }, 'Load streams from go2rtc');
              return h('div', {}, bt, st, dl);
            })(),
            this._txt('Stream name', () => C.stream, (v) => U('stream', v.trim()), { list: 'mcd-g2names', ph: 'park1', hint: 'The stream name from the go2rtc settings (the src= value). The picture is a frame of the main stream, e.g. http://…:1984/api/frame.jpeg?src=park1' })) : null,
          g2 && (!C.live || C.toggle) ? null : this._txt('Image URL (optional)', () => C.url, (v) => U('url', v.trim()), { ph: 'https://… or /local/…', hint: 'If filled in, it is used instead of the entity (e.g. an image from the web that changes – radar, weather).' }),
          g2 && (!C.live || C.toggle) ? null : this._assetsBtn({ kind: 'images', title: 'Images', onPick: (u) => { U('url', u, true); } }),
          cam ? this._row('Show by default', (() => { const x = h('select', {}, [['', 'Snapshot (refreshed picture)'], ['live', 'Live stream']].map(([v, l]) => h('option', { value: v, selected: (C.live ? 'live' : '') === v }, l))); x.addEventListener('change', () => U('live', x.value === 'live' ? true : '', true)); return x; })()) : null,
          cam && C.live ? h('div', { class: 'hint' }, 'The live stream uses the Home Assistant player (works only in HA; the camera must support streaming). The editor may show only a still image.') : null,
          !cam ? h('div', { class: 'hint' }, 'Live stream and the Live / Snapshot button appear when the object has a camera.* entity – set it in the Entity field (the Entity section of this object).') : null,
          cam ? this._chk('Live / Snapshot button on the picture', () => !!C.toggle, (v) => U('toggle', v ? true : '', true)) : null,
          cam && C.toggle ? this._row('Button position', (() => { const x = h('select', {}, [['', 'bottom right'], ['bottom-left', 'bottom left'], ['top-right', 'top right'], ['top-left', 'top left']].map(([v, l]) => h('option', { value: v, selected: (C.togglePos || '') === v }, l))); x.addEventListener('change', () => U('togglePos', x.value)); return x; })()) : null,
          cam && C.toggle ? h('div', { class: 'hint' }, 'The button switches the picture between the live stream and the refreshed snapshot (“Show by default” sets which one is shown after the page loads). The mode is not stored. The button needs the object to take clicks – it is not clickable in the editor.') : null,
          C.live && cam && !C.toggle ? null : this._txt('Refresh the image every (seconds)', () => C.refresh, (v) => U('refresh', v.trim()), { spin: true, ph: cam ? '10' : (C.url ? '60' : 'do not refresh'), hint: '0 = do not refresh. The image is replaced smoothly only after the new one is loaded; it is not refreshed while off screen.' }),
          this._row('Image fit', (() => { const x = h('select', {}, [['', 'fill (crop) – cover'], ['contain', 'whole image – contain'], ['fill', 'stretch – fill']].map(([v, l]) => h('option', { value: v, selected: (C.fit || '') === v }, l))); x.addEventListener('change', () => U('fit', x.value)); return x; })()),
          this._txt('Crop position', () => C.pos, (v) => U('pos', v.trim()), { ph: 'center', hint: 'Which part stays visible when the picture is cropped (Image fit = fill / cover and a different aspect ratio than the object): e.g. top, bottom, left, 30% 50%. Works for the snapshot and the live stream.' }),
          this._chk('Digital zoom (mouse wheel, two fingers)', () => !!C.zoom, (v) => U('zoom', v ? true : '', true)),
          C.zoom ? this._txt('Maximum zoom', () => C.zoomMax, (v) => U('zoomMax', v.trim()), { spin: true, unit: '×', ph: '6', hint: 'The mouse wheel zooms in and out around the pointer, dragging moves the picture, zooming out fully returns the normal view. On a touch screen two fingers zoom and move the picture; one finger moves it only while it is zoomed in, otherwise the page scrolls as usual. It enlarges the picture (the stream is not sharper). It is not active in the editor canvas – open the preview to try it.' }) : null,
          this._txt('Blur', () => C.blur, (v) => U('blur', v.trim()), { spin: true, unit: 'px', ph: '0', hint: 'Softens the picture (e.g. 0.5 px smooths jagged edges of a downscaled stream, a larger value gives a blurred background). Applies to the snapshot and the live stream.' }));
        main.append(...(cam ? [this._chk('Show “Loading…” until the live stream is stable', () => !C.noLoad, (v) => U('noLoad', v ? '' : true, true)),
          !C.noLoad ? this._txt('Loading text', () => C.loadText, (v) => U('loadText', v.trim()), { ph: 'Loading…', hint: 'Shown with a spinner over the live stream until the picture runs smoothly (at most 5 seconds).' }) : null].filter(Boolean) : []));
        ent.push(this._chk('This camera is a live target', () => !!C.liveTarget, (v) => U('liveTarget', v ? true : '', true)),
          C.liveTarget ? h('div', { class: 'hint' }, 'Another Camera object with the action “Show Camera live in…” shows its picture live here. Put this object in its own (e.g. hidden) tab – the action opens that tab and a click anywhere returns to the previous one.') : null);
        return { ent, main };
      }
      /* ───── Vacuum map: the map data entity, the background picture, the alignment and what is drawn ───── */
      /* a numeric setting as a SLIDER (the owner's rule: whatever can be set by a slider gets a slider, not a text field): range + a number field with spin arrows + the unit + a reset button;
         get() returns the stored value ('' / undefined = default), set(v) gets a number or '' (= back to the default); opts: min, max, step, dflt, unit, hint */
      _slider(label, get, set, opts) {
        const { min = 0, max = 100, step = 1, dflt = 0, unit = '', hint } = opts || {};
        const raw = get(), has = raw !== undefined && raw !== null && raw !== '' && !isNaN(parseFloat(raw)), cur = has ? parseFloat(raw) : dflt;
        const rg = h('input', { type: 'range', min, max, step, value: Math.max(min, Math.min(max, cur)), style: 'flex:1;min-width:0' });
        const num = h('input', { type: 'number', min, max, step, value: has ? cur : '', placeholder: String(dflt), style: 'width:76px' });
        rg.addEventListener('input', () => { num.value = rg.value; set(+rg.value); });
        /* the number field applies on Enter / leaving the field / its arrows; the slider applies while dragging */
        num.addEventListener('input', () => { num.__dirty = true; const v = +num.value; if (num.value !== '' && !isNaN(v)) rg.value = Math.max(min, Math.min(max, v)); });
        num.addEventListener('change', () => { num.__dirty = false; if (num.value === '') { rg.value = dflt; set(''); return; } const v = +num.value; if (isNaN(v)) return; rg.value = Math.max(min, Math.min(max, v)); set(v); });
        const rs = h('button', { class: 'tb danger', title: 'Restore the default (' + dflt + (unit ? ' ' + unit : '') + ')', onclick: () => { set(''); rg.value = dflt; num.value = ''; } }, '\u2715');
        return this._row(label, h('div', { class: 'inl' }, rg, num, unit ? h('span', { class: 'hint', style: 'min-width:18px' }, unit) : null, rs), hint ? h('div', { class: 'hint' }, hint) : null);
      }
      /* a list of CSS filter functions (blur, saturate, brightness, contrast, grayscale, sepia, hue-rotate, invert) as sliders; get() / set(string) - the same functions as the Background filter (glass) of the objects */
      _fxForm(get, set, hint) {
        const FN = [['blur', 'Blur', 0, 40, 1, 0, 'px'], ['saturate', 'Saturation', 0, 300, 5, 100, '%'], ['brightness', 'Brightness', 0, 200, 5, 100, '%'], ['contrast', 'Contrast', 0, 200, 5, 100, '%'],
          ['grayscale', 'Grayscale', 0, 100, 5, 0, '%'], ['sepia', 'Sepia', 0, 100, 5, 0, '%'], ['hue-rotate', 'Hue shift', 0, 360, 5, 0, 'deg'], ['invert', 'Invert', 0, 100, 5, 0, '%']];
        const rx = (n) => new RegExp(n.replace('-', '\\-') + '\\(\\s*(-?[\\d.]+)\\s*(?:px|%|deg)?\\s*\\)', 'i');
        const parseF = () => { const s = String(get() || ''); const o = {}; let rest = s; FN.forEach(([n, , , , , d]) => { const m = rx(n).exec(s); o[n] = m ? parseFloat(m[1]) : d; rest = rest.replace(rx(n), ''); }); o.rest = rest.replace(/\s+/g, ' ').trim(); return o; };
        const write = (o) => set([...FN.filter(([n, , , , , d]) => o[n] !== d && !isNaN(o[n])).map(([n, , , , , , u]) => `${n}(${o[n]}${u})`), o.rest].filter(Boolean).join(' '));
        return h('div', {}, ...FN.map(([n, label, mn, mx, st, d, u]) => this._slider(label, () => { const v = parseF()[n]; return v === d ? '' : v; }, (v) => { const o = parseF(); o[n] = v === '' || isNaN(v) ? d : v; write(o); }, { min: mn, max: mx, step: st, dflt: d, unit: u })),
          hint ? h('div', { class: 'hint' }, hint) : null);
      }
      /* Filters (Rectangle, Circle, Icon, SVG, Group): every CSS filter function of the object as a slider -> css.filter (blur, brightness, contrast, grayscale, hue-rotate, invert, opacity, saturate, sepia, drop-shadow); unknown functions (e.g. url(#id)) are kept */
      _fltForm(o) {
        const get = () => String((o.css && o.css.filter) || '');
        const FN = [['blur', 'Blur', 0, 50, 1, 0, 'px'], ['brightness', 'Brightness', 0, 300, 5, 100, '%'], ['contrast', 'Contrast', 0, 300, 5, 100, '%'], ['grayscale', 'Grayscale', 0, 100, 5, 0, '%'], ['hue-rotate', 'Hue shift', 0, 360, 5, 0, 'deg'],
          ['invert', 'Invert', 0, 100, 5, 0, '%'], ['opacity', 'Opacity (filter)', 0, 100, 5, 100, '%'], ['saturate', 'Saturation', 0, 400, 5, 100, '%'], ['sepia', 'Sepia', 0, 100, 5, 0, '%']];
        const KN = FN.map((x) => x[0]).concat('drop-shadow');
        const parse = () => {
          const s = get(), o = {}, rest = []; let i = 0;
          while (i < s.length) {
            const m = /^\s*([a-zA-Z-]+)\(/.exec(s.slice(i));
            if (!m) { const q = /^\s*(\S+)/.exec(s.slice(i)); if (!q) break; rest.push(q[1]); i += q[0].length; continue; }
            let j = i + m[0].length, d = 1; while (j < s.length && d > 0) { if (s[j] === '(') d++; else if (s[j] === ')') d--; j++; }
            const name = m[1].toLowerCase(), args = s.slice(i + m[0].length, j - 1).trim();
            if (KN.includes(name)) o[name] = args; else rest.push(m[1] + '(' + args + ')');
            i = j;
          }
          const r = { rest: rest.join(' ') };
          FN.forEach(([n, , , , , d]) => { const v = parseFloat(o[n]); r[n] = isNaN(v) ? d : v; });
          const ds = o['drop-shadow'] ? /^(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?\s*([\d.]+)?(?:px)?\s*(.*)$/.exec(o['drop-shadow']) : null;
          r.dx = ds ? parseFloat(ds[1]) : 0; r.dy = ds ? parseFloat(ds[2]) : 0; r.db = ds && ds[3] ? parseFloat(ds[3]) : 0; r.dc = ds ? ds[4].trim() : '';
          return r;
        };
        const write = (r) => {
          const parts = FN.filter(([n, , , , , d]) => r[n] !== d && !isNaN(r[n])).map(([n, , , , , , u]) => `${n}(${r[n]}${u})`);
          if (r.dx || r.dy || r.db) parts.push(`drop-shadow(${r.dx || 0}px ${r.dy || 0}px ${r.db || 0}px ${r.dc || 'rgba(0, 0, 0, 0.5)'})`);
          if (r.rest) parts.push(r.rest);
          this._setCss(o, 'filter', parts.join(' '));
        };
        const num = (k, d) => (v) => { const r = parse(); r[k] = v === '' || isNaN(v) ? d : v; write(r); };
        return h('div', {},
          h('div', { class: 'hint' }, 'The CSS filter of the whole object (together with everything in it). Careful: a filter makes the object a separate layer, so a Glass (blur behind) or Blending of the objects INSIDE it no longer sees what lies below the object - use the Glass block of the object itself for that.'),
          ...FN.map(([n, label, mn, mx, st, d, u]) => this._slider(label, () => { const v = parse()[n]; return v === d ? '' : v; }, num(n, d), { min: mn, max: mx, step: st, dflt: d, unit: u })),
          h('div', { class: 'sec' }, 'Drop shadow (follows the shape, also of the transparent parts)'),
          this._slider('Shadow X', () => { const v = parse().dx; return v === 0 ? '' : v; }, num('dx', 0), { min: -60, max: 60, step: 1, dflt: 0, unit: 'px' }),
          this._slider('Shadow Y', () => { const v = parse().dy; return v === 0 ? '' : v; }, num('dy', 0), { min: -60, max: 60, step: 1, dflt: 0, unit: 'px' }),
          this._slider('Shadow blur', () => { const v = parse().db; return v === 0 ? '' : v; }, num('db', 0), { min: 0, max: 60, step: 1, dflt: 0, unit: 'px' }),
          this._row('Shadow color', this._colorBox(parse().dc || '', (v) => { const r = parse(); r.dc = v; write(r); })));
      }      /* Glass lens (Rectangle, Image): a magnified, bulged, blurred and colored copy of the picture that lies UNDER the object (found by itself) + highlights by the direction of the light - the element mcd2-lens (magic-cards.js) */
      /* Edge light: a list of rings inside the object (like the shadows): distance from the edge, thickness, color, opacity, blur and the arc (from - to degrees, clockwise from the top) with soft ends.
         In an object state (sd) the state may have its own list (sd.rims, [] = no rings in this state); without it the state uses the rings of the base object. */
      _rimForm(o, sd) {
        const own = () => (sd ? (Array.isArray(sd.rims) ? sd.rims : null) : (Array.isArray(o.rims) ? o.rims : []));
        const list = () => own() || [];
        const setList = (a) => { if (sd) sd.rims = a; else if (a.length) o.rims = a; else delete o.rims; };
        this._rimOpen = this._rimOpen || new WeakSet();
        const onc = () => { this._changed(); };
        const item = (r, i) => {
          const set = (k, v) => { if (v === '' || v == null) delete r[k]; else r[k] = v; onc(); };
          const sl = (label, key, min, max, dflt, unit, step, hint) => this._slider(label, () => r[key], (v) => set(key, v), { min, max, dflt, unit, step, hint });
          const d = h('details', { class: 'acc', open: this._rimOpen.has(r) },
            h('summary', { style: 'position:relative;padding-right:52px' }, 'Edge light ' + (i + 1),
              h('button', { class: 'tb danger', type: 'button', style: 'position:absolute;right:10px;top:50%;transform:translateY(-50%);padding:2px 8px;display:inline-flex;align-items:center', title: 'Remove this edge light', onclick: (ev) => { ev.preventDefault(); ev.stopPropagation(); setList(list().filter((x) => x !== r)); onc(); this._renderSide(); } }, h('ha-icon', { icon: 'mdi:delete' }))),
            h('div', { class: 'accb' },
              sl('Distance from the edge', 'off', 0, 60, 0, 'px', 1, 'How far inside the object the ring lies.'),
              sl('Thickness', 'w', 0.5, 30, 2, 'px', 0.5),
              this._row('Color', this._colorBox(r.color || 'rgba(255, 255, 255, 1)', (v) => set('color', v))),
              sl('Opacity', 'op', 0, 100, 80, '%', 1),
              sl('Blur', 'blur', 0, 20, 0, 'px', 0.5),
              sl('Arc from', 'from', 0, 360, 0, 'deg', 1, 'Where the ring starts, clockwise from the top (0 = top, 90 = right, 180 = bottom, 270 = left). From 0 to 360 = the whole ring.'),
              sl('Arc to', 'to', 0, 360, 360, 'deg', 1, 'Where the ring ends. If it is smaller than the start, the arc goes over the top (e.g. 300 to 60 = the top).'),
              sl('Soft ends of the arc', 'fade', 0, 90, 0, 'deg', 1, 'The arc fades out at both ends over this many degrees.')));
          d.addEventListener('toggle', () => { if (d.open) this._rimOpen.add(r); else this._rimOpen.delete(r); });
          return d;
        };
        const baseN = Array.isArray(o.rims) ? o.rims.length : 0;
        const hint = sd ? 'In this state the edge lights are changed as a whole: either the state uses the edge lights of the base object, or it has its own list (which may be empty = none in this state).'
          : 'Rings of light inside the object (like a border that can be moved inwards): thickness, color, opacity, blur and an arc - from where to where it is drawn. Add as many as you like, e.g. a thin bright arc on the top and a soft one at the bottom. They lie above the glass and below the text / icon.';
        if (sd && own() === null) {
          return h('div', {}, h('div', { class: 'hint' }, hint),
            h('div', { class: 'hint' }, 'This state uses the edge lights of the base object (' + baseN + ').'),
            h('button', { class: 'tb', type: 'button', onclick: () => { sd.rims = clone(o.rims || []); onc(); this._renderSide(); } }, 'Change them in this state'),
            h('button', { class: 'tb', type: 'button', onclick: () => { sd.rims = []; onc(); this._renderSide(); } }, 'No edge light in this state'));
        }
        return h('div', {},
          h('div', { class: 'hint' }, hint),
          sd && !list().length ? h('div', { class: 'hint' }, 'No edge light in this state.') : null,
          ...list().map(item),
          h('button', { class: 'tb', type: 'button', onclick: () => { const r = { off: 0, w: 2, color: 'rgba(255, 255, 255, 1)', op: 80 }; const a = list().slice(); a.push(r); setList(a); this._rimOpen.add(r); onc(); this._renderSide(); } }, '+ Add edge light'),
          sd ? h('button', { class: 'tb', type: 'button', title: 'Use the edge lights of the base object again', onclick: () => { delete sd.rims; onc(); this._renderSide(); } }, 'Use the base edge lights') : null);
      }
      /* Glass (lens v2): ONE block for Rectangle and Image. An object saved with the older separate settings (Blur behind the picture, Background filter (glass), a Glass lens without v) is converted when its panel is shown. */
      _glassMig(o) {
        if (this._st || !['box', 'circle', 'image', 'icon', 'shape'].includes(o.kind)) return;
        const css = o.css || {}, bf = String((o.kind === 'image' ? o.ibd : (css['backdrop-filter'] || css['-webkit-backdrop-filter'])) || '').trim();
        let ch = false;
        if (o.lens && o.lens.on && o.lens.v !== 2) { const L = o.lens; if (L.zoom === undefined) L.zoom = 150; if (L.bulge === undefined) L.bulge = 60; L.v = 2; ch = true; }
        if (bf) {
          const L = o.lens = o.lens || {};
          const pct = (re) => { const m = re.exec(bf); if (!m) return null; const v = parseFloat(m[1]); return m[2] === '%' ? v : v * 100; };
          const b1 = /blur\(\s*([\d.]+)/.exec(bf), hu = /hue-rotate\(\s*(-?[\d.]+)/.exec(bf), sa = pct(/saturate\(\s*([\d.]+)(%?)/), br = pct(/brightness\(\s*([\d.]+)(%?)/), ct = pct(/contrast\(\s*([\d.]+)(%?)/);
          L.v = 2; /* the blur and colors work without "Glass on" (that one is only for the magnification) */
          if (b1) L.blur = parseFloat(b1[1]); if (sa != null) L.sat = sa; if (br != null) L.bri = br; if (ct != null) L.con = ct; if (hu) L.hue = parseFloat(hu[1]);
          if (o.kind === 'image') { delete o.ibd; delete o.ibds; delete o.ibda; } else { delete css['backdrop-filter']; delete css['-webkit-backdrop-filter']; }
          ch = true;
        }
        if (ch) this._changed();
      }
      _lensForm(o, sd) {
        if (!sd) this._glassMig(o);
        /* in an object state (sd) only the values the state changes are stored in sd.lens (they override the base key by key); the sliders show the effective value (the state's, else the base's); a state turns a base switch off with an explicit false */
        const L = (sd ? sd.lens : o.lens) || {}, B = o.lens || {};
        const val = (k) => (L[k] !== undefined ? L[k] : (sd ? B[k] : undefined));
        const put = () => { L.v = 2; if (sd) sd.lens = L; else o.lens = L; };
        const set = (k, v) => { if (v === '' || v == null) delete L[k]; else L[k] = v; put(); this._changed(); };
        const sw = (k, v, extra) => { if (v) { L[k] = true; if (extra) extra(); } else if (sd) L[k] = false; else delete L[k]; put(); this._changed(); this._renderSide(); };
        const sl = (label, key, min, max, dflt, unit, hint) => this._slider(label, () => val(key), (v) => set(key, v), { min, max, dflt, unit, hint });
        /* an SVG, and an Icon with a completely transparent background, have the glass in the shape of the drawing: no highlights there (the same test as lensTag) */
        const cs0 = Object.assign({}, o.css || {}, (sd && sd.css) || {}), bgv = String(cs0.background !== undefined && cs0.background !== '' ? cs0.background : (cs0['background-color'] || '')).trim().toLowerCase(), bgi = String(cs0['background-image'] || '').trim().toLowerCase();
        const noHl = o.kind === 'shape' || (o.kind === 'icon' && (bgv === '' || bgv === 'transparent' || bgv === 'none' || /^rgba?\([^)]*[,\/]\s*0*(\.0*)?\s*\)$/.test(bgv)) && (bgi === '' || bgi === 'none'));
        const on = !!val('on'), fl = !!val('flare');
        return h('div', {},
          sd ? h('div', { class: 'hint' }, 'Only what you change here differs from the base object in this state (the sliders show the value in this state, the red X returns a value to the base). Turn Glass on off to switch the magnification off in this state.') : null,
          this._chk('Glass on (magnification and bulge)', () => on, (v) => sw('on', v, () => { if (val('zoom') === undefined) L.zoom = 150; if (val('bulge') === undefined) L.bulge = 60; })),
          o.kind === 'shape' ? this._chk('Show only the glass (hide the drawn SVG)', () => !!val('ho'), (v) => sw('ho', v)) : null,
          on ? h('div', {},
            this._chk('Magnify everything under the glass (objects and text too)', () => !!val('all'), (v) => sw('all', v)),
            h('div', { class: 'hint' }, val('all') ? 'Works only in Chrome / Chromium based browsers (Chrome, Edge, Android Companion app). Elsewhere (Safari, iOS app, Firefox) the glass does not magnify at all - switch it off to magnify the pictures only (works everywhere).' : 'Off: only the pictures under the glass are magnified (works in every browser) and a magnified picture covers the objects under it.'),
            sl('Magnification', 'zoom', 100, 300, 100, '%', '100 % = no magnification. Magnifies the pictures under the object (pictures only: other objects under the glass are not magnified and a magnified picture covers them).'),
            sl('Bulge', 'bulge', -90, 100, 0, '%', 'Above 0 the magnification is strongest in the middle and weaker towards the rim (like a drop of glass). 0 = even magnification. Below 0 the middle is magnified less than the rim (like a dent).'),
            val('all') ? h('div', {},
              sl('Edge refraction', 'edge', -60, 60, 0, 'px', 'Bends the picture only near the rim of the glass, like the thick edge of a lens. Above 0 the rim shows what lies outside (compressed rim), below 0 what lies inside. 0 = off. Works together with Magnification and Bulge.'),
              sl('Edge reach', 'edgeDist', 2, 60, 12, 'px', 'How far from the rim the bending reaches (it fades out smoothly).')) : null) : null,
          h('div', { class: 'hint' }, 'The settings below work always, without Glass on: they blur and color everything that lies under the object (text, buttons and pictures alike), evenly inside the shape of the object - for an Image inside the shape of its picture. Make the background of the object transparent.'),
          sl('Blur everything under', 'blur', 0, 40, 0, 'px', 'Blurs everything that lies under the object. 0 = no blur.'),
          sl('Brightness', 'bri', 50, 200, 100, '%'), sl('Contrast', 'con', 50, 200, 100, '%'), sl('Saturation', 'sat', 0, 300, 100, '%'), sl('Hue shift', 'hue', 0, 360, 0, 'deg'),
          this._row('Tint (colorize)', this._colorBox(val('tint') || '', (v) => set('tint', v))), sl('Tint strength', 'tintAmt', 0, 100, 0, '%'),
          noHl && !fl ? null : sl('Light direction', 'light', 0, 360, 135, 'deg', '135 = the light comes from the top left; 0 = from the right, 90 = from above. It turns the highlights and the lens flare.'),
          noHl ? null : sl('Shine', 'shine', 0, 100, on ? 80 : 0, '%', 'The strength of the highlights and of the light rim. (An Icon with a transparent background and an SVG have no highlights - use Edge light for a rim.)'),
          this._chk('Lens flare (sparkles)', () => fl, (v) => sw('flare', v)),
          fl ? sl('Flare strength', 'flareAmt', 0, 100, 80, '%') : null,
          fl ? sl('Flare size', 'flareSize', 30, 200, 100, '%', 'The size of the sparkles; the main one sits on the rim on the side of the light, a small one opposite.') : null);
      }
      _vacForm(o) {
        const V = o.vac = o.vac || {};
        const U = (k, v, redraw) => { if (v === '' || v == null) delete V[k]; else V[k] = v; this._changed(); /* _changed() schedules ONE preview update per frame (dragging in the color palette fires dozens of events) */ if (redraw) this._renderSide(); };
        const B = (k, def) => (V[k] === undefined ? def : !!V[k]);
        const sel = (opts, cur, fn) => { const x = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: (cur || '') === v }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
        const st = (this._hass && this._hass.states) || {};
        const dl = h('datalist', { id: 'mcd-vacmaps' }, ...Object.keys(st).filter((e) => /^camera\..*map/.test(e) || /^vacuum\./.test(e)).sort((a, b) => (/_map_data$/.test(b) ? 1 : 0) - (/_map_data$/.test(a) ? 1 : 0) || a.localeCompare(b)).map((e) => h('option', { value: e, label: (st[e].attributes || {}).friendly_name || '' })));
        const ent = [dl, this._txt('Map data (camera.*_map_data or vacuum.*)', () => o.entity, (v) => { if (v) o.entity = v.trim(); else delete o.entity; this._changed(); this._updateStage(); }, { list: 'mcd-vacmaps',
          hint: 'The “Current Map Data” camera of the vacuum integration (e.g. camera.dreame_d9_map_data). It is disabled by default: Settings → Devices & services → Entities → find “map_data” → ⚙ → Enabled. With a vacuum.* entity its camera.<name>_map_data is used.' })];
        const main = h('div', {},
          this._txt('Background picture (your floor plan)', () => V.image, (v) => U('image', v.trim()), { ph: '/local/… or https://…', hint: 'Any picture with the same layout as your home – a floor plan, a drawing, a photo. Empty = only the background color of the object.' }),
          this._assetsBtn({ kind: 'images', title: 'Images', onPick: (u) => U('image', u, true) }),
          V.image ? this._slider('Picture opacity', () => V.imageOp, (v) => U('imageOp', v), { min: 0, max: 100, dflt: 100, unit: '%', hint: '100 = fully visible, 0 = invisible. Only the background picture; the map is drawn over it.' }) : null,
          V.image ? this._row('Picture fit', sel([['', 'whole picture – contain'], ['cover', 'fill (crop) – cover'], ['fill', 'stretch – fill']], V.fit, (v) => U('fit', v))) : null,
          h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;margin:6px 0' },
            h('button', { class: 'tb', type: 'button', onclick: () => this._vacAlign(o) }, h('ha-icon', { icon: 'mdi:vector-square-edit' }), 'Align the map…'),
            V.al ? h('button', { class: 'tb', type: 'button', title: 'Forget the alignment – the whole map is fitted into the object again', onclick: () => U('al', '', true) }, 'Reset alignment') : null),
          h('div', { class: 'hint' }, V.al ? 'The map is aligned to the picture. If you change the size of the object, keep its proportions (Shift while dragging a corner).' : 'Now the whole map is fitted into the object. Use “Align the map…” to lay the walls of the vacuum over your picture – move, size, width / height, rotation and the 4 corners for a 3D (perspective) picture.'));
        /* filters of the background picture: on the picture itself, and a blur etc. of what lies BEHIND the picture - only where the picture is (its alpha channel is the mask) */
        const fx = this._fxForm(() => V.imgFilter, (v) => U('imgFilter', v), 'The filters change the picture itself (not the map). Empty = none.');
        const bd = this._fxForm(() => V.imgBackdrop, (v) => U('imgBackdrop', v), 'Blurs / changes what is behind the picture (the card below the object) - only where the picture is: a PNG with transparency is used as the mask, so the transparent parts stay sharp. Needs a picture from this server (/local/.) or one that allows it.');
        const lay = h('div', {},
          this._chk('Walls of the vacuum map', () => B('walls', true), (v) => U('walls', v ? '' : false, true)),
          B('walls', true) ? this._row('Wall color', this._colorBox(V.wallColor || '', (v) => U('wallColor', v))) : null,
          this._chk('Floor (the cleaned area)', () => B('floor', false), (v) => U('floor', v ? true : '', true)),
          B('floor', false) ? this._row('Floor color', this._colorBox(V.floorColor || '', (v) => U('floorColor', v))) : null,
          this._chk('Rooms', () => B('rooms', false), (v) => U('rooms', v ? true : '', true)),
          B('rooms', false) ? h('div', {}, this._row('Room color', this._colorBox(V.roomColor || '', (v) => U('roomColor', v))), this._row('Rooms being cleaned', this._colorBox(V.activeColor || '', (v) => U('activeColor', v)))) : null,
          this._slider('Opacity of walls, floor and rooms', () => (V.wallOp === undefined || V.wallOp === '' ? '' : Math.round(parseFloat(V.wallOp) * 100)), (v) => U('wallOp', v === '' ? '' : String(Math.round(v) / 100)), { min: 0, max: 100, dflt: 100, unit: '%', hint: '0 = invisible, 100 = fully visible.' }),
          h('div', { class: 'hint' }, 'Turn the walls off when your picture already shows them. The map data contain only the rooms the vacuum is cleaning now.'));
        const path = h('div', {},
          this._chk('Draw the path of the vacuum', () => B('path', true), (v) => U('path', v ? '' : false, true)),
          B('path', true) ? h('div', {}, this._row('Path color', this._colorBox(V.pathColor || '', (v) => U('pathColor', v))),
            this._slider('Path width', () => V.pathW, (v) => U('pathW', v === '' ? '' : String(v)), { min: 1, max: 40, dflt: 2, unit: 'px' })) : null,
          h('div', { class: 'hint' }, 'The path of the current (or the last) cleaning, as the integration sends it.'));
        const mark = h('div', {},
          this._chk('Robot', () => B('robot', true), (v) => U('robot', v ? '' : false, true)),
          B('robot', true) ? h('div', {},
            this._txt('Robot icon', () => V.robotIcon, (v) => U('robotIcon', v.trim()), { ph: 'mdi:robot-vacuum', hint: 'Any mdi: icon, or “dot” for a plain circle.' }),
            this._row('Robot color', this._colorBox(V.robotColor || '', (v) => U('robotColor', v))), this._slider('Robot size', () => V.robotSize, (v) => U('robotSize', v === '' ? '' : String(v)), { min: 10, max: 100, dflt: 26, unit: 'px' }),
            this._row('Icon direction correction', sel([['', '0°'], ['90', '90°'], ['180', '180°'], ['270', '270°']], V.robotRot == null ? '' : String(V.robotRot), (v) => U('robotRot', v === '' ? '' : +v))),
            h('div', { class: 'hint' }, 'The icon turns with the robot. If it points the wrong way, change the correction.')) : null,
          this._chk('Charger', () => B('charger', true), (v) => U('charger', v ? '' : false, true)),
          B('charger', true) ? h('div', {},
            this._txt('Charger icon', () => V.chargerIcon, (v) => U('chargerIcon', v.trim()), { ph: 'mdi:lightning-bolt-circle' }),
            this._row('Charger color', this._colorBox(V.chargerColor || '', (v) => U('chargerColor', v))), this._slider('Charger size', () => V.chargerSize, (v) => U('chargerSize', v === '' ? '' : String(v)), { min: 10, max: 80, dflt: 18, unit: 'px' })) : null);
        const bdS = this._slider('Strength of the effect', () => V.imgBackdropS, (v) => U('imgBackdropS', v), { min: 0, max: 1000, step: 10, dflt: 100, unit: '%', hint: 'How strongly the transparency (alpha channel) of the picture drives the effect. A glassy, see-through picture gives a weak effect: raise this above 100 % to strengthen it (the picture is stacked in the mask, so even a very glassy picture can give a full effect at about 600-1000 %), lower it to weaken it. 0 % = off, 100 % = as the picture is.' });
        return { ent, main, lay, path, mark, fx, bd: h('div', {}, bdS, bd) };
      }
      /* ───── Vacuum map: lay the walls of the vacuum over the picture – drag = move, wheel = size, Alt + drag = rotate ───── */
      async _vacAlign(o) {
        if (!this._stage || !this._stage.isConnected || this._mode !== 'design') { this._mode = 'design'; this._build(); await new Promise((r) => setTimeout(r, 900)); } /* the place of the object in the card is measured on the design canvas */
        const V = o.vac = o.vac || {};
        const mr = this._measId(o.id), px = (v) => { const m = /^\s*(\d+(?:\.\d+)?)(?:px)?\s*$/.exec(String(v == null ? '' : v)); return m ? parseFloat(m[1]) : 0; };
        const W0 = (mr && mr.w) || px(o.css && o.css.width) || 360, H0 = (mr && mr.h) || px(o.css && o.css.height) || 300;
        const sc = Math.min(Math.min(1320, (window.innerWidth || 1000) - 80) / W0, Math.max(240, Math.min(840, (window.innerHeight || 800) - 230)) / H0, 4.5), W = Math.round(W0 * sc), H = Math.round(H0 * sc); /* the window can be 50 % bigger than before (was 880 x 560, scale max 3) */
        /* the state in px of this window: Mp = the matrix (map → px), Q = the 4 moved corners (perspective) or null */
        /* P = control points [{ s: map point, d: place in the picture (px) }], pending = a picked map point still waiting for its place */
        let Mp = null, Q = null, corners = false, ghost = 'rgba(255, 64, 129, 0.9)', P = [], pending = null, pmode = false;
        if (isObj(V.al)) {
          Mp = VAC.mat(V.al, null, W, H); if (Mp && Array.isArray(V.al.q) && V.al.q.length === 4) { Q = V.al.q.map((p) => [+p[0] * W, +p[1] * H]); corners = true; }
          if (Array.isArray(V.al.pts)) P = V.al.pts.filter((p) => p && Array.isArray(p.s) && Array.isArray(p.d)).map((p) => ({ s: [+p.s[0], +p.s[1]], d: [+p.d[0] * W, +p.d[1] * H] }));
          if (P.length) pmode = true;
        }
        /* alignment by rooms: by = 'rooms' | '', sel = the room being aligned (null = all rooms together = the whole-map tools), R[id] = { C: the correction of the room in px (matrix), P: its points } */
        let zm = 1, zx = 0, zy = 0; /* the view zoom of this window (Ctrl + wheel): scale and shift of the stage (the picture, the map and the handles together) */
        const RG = isObj(V.al) && isObj(V.al.rg) ? JSON.parse(JSON.stringify(V.al.rg)) : {}; /* the rooms remembered with the alignment (pixels), so that a map with only some rooms still has all of them */
        const IDM = [1, 0, 0, 1, 0, 0], R = {}; let by = isObj(V.al) && V.al.by === 'rooms' ? 'rooms' : '', sel = null, gP = P;
        if (by && isObj(V.al.rooms)) Object.keys(V.al.rooms).forEach((id) => {
          const rc = V.al.rooms[id] || {}, r = { C: IDM.slice(), P: [] };
          if (Array.isArray(rc.m) && rc.m.length === 6) { const m = rc.m.map(Number); r.C = [m[0], m[1] * H / W, m[2] * W / H, m[3], m[4] * W, m[5] * H]; }
          if (Array.isArray(rc.pts)) r.P = rc.pts.filter((p) => p && Array.isArray(p.s) && Array.isArray(p.d)).map((p) => ({ s: [+p.s[0], +p.s[1]], d: [+p.d[0] * W, +p.d[1] * H] }));
          R[id] = r;
        });
        const rs = (id) => R[id] || (R[id] = { C: IDM.slice(), P: [] });
        const M = this._modal(Math.max(W + 40, 600), { sticky: true });
        const el = document.createElement('mcd2-vacuum');
        const toAl = (pr) => {
          if (by && !Mp && el._dat) Mp = VAC.mat(null, el._dat, W, H); /* the default fit (by rooms always stores the whole-map matrix) */
          if (!Mp) return null; const rd = (n) => (pr ? Number(n.toPrecision(8)) : n), rp = (L) => L.map((p) => ({ s: [Math.round(p.s[0] * 10) / 10, Math.round(p.s[1] * 10) / 10], d: [rd(p.d[0] / W), rd(p.d[1] / H)] }));
          if (sel == null) gP = P; else rs(sel).P = P;
          const rooms = {};
          if (by) Object.keys(R).forEach((id) => {
            const r = R[id], ident = r.C.every((v, i) => Math.abs(v - IDM[i]) < 1e-9); if (ident && !r.P.length) return;
            rooms[id] = Object.assign(ident ? {} : { m: [r.C[0], r.C[1] * W / H, r.C[2] * H / W, r.C[3], r.C[4] / W, r.C[5] / H].map(rd) }, r.P.length ? { pts: rp(r.P) } : {});
          });
          return Object.assign({ m: [Mp[0] / W, Mp[1] / H, Mp[2] / W, Mp[3] / H, Mp[4] / W, Mp[5] / H].map(rd) }, Q ? { q: Q.map((p) => [rd(p[0] / W), rd(p[1] / H)]) } : {},
            gP.length ? { pts: rp(gP) } : {}, by ? { by: 'rooms' } : {}, by && Object.keys(RG).length ? { rg: RG } : {}, Object.keys(rooms).length ? { rooms } : {}); };
        const cfg = () => Object.assign(vacCard(o, this._cfg && this._cfg.entity), { walls: true, wallColor: ghost, wallOp: 1, al: toAl() || undefined }, by ? { rooms: true, floor: false, roomColor: 'rgba(255, 255, 255, 0.14)', activeColor: 'rgba(255, 255, 255, 0.14)', _hl: sel == null ? '' : sel } : {});
        const box = h('div', { style: `position:relative;width:${W}px;height:${H}px;margin:0 auto;background:${(o.css && o.css.background) || 'rgba(30,30,46,1)'};border-radius:8px;overflow:hidden;touch-action:none;cursor:grab;user-select:none` });
        el.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
        const pad = h('div', { style: 'position:absolute;inset:0' });
        const NS = 'http://www.w3.org/2000/svg', hsv = document.createElementNS(NS, 'svg'), poly = document.createElementNS(NS, 'polygon');
        hsv.setAttribute('style', 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible'); hsv.setAttribute('viewBox', `0 0 ${W} ${H}`);
        poly.setAttribute('fill', 'none'); poly.setAttribute('stroke', 'rgba(255,255,255,.8)'); poly.setAttribute('stroke-dasharray', '6 4'); poly.setAttribute('stroke-width', '1.5'); poly.setAttribute('vector-effect', 'non-scaling-stroke'); hsv.append(poly);
        const hnd = [0, 1, 2, 3].map((i) => h('div', { title: ['top left', 'top right', 'bottom right', 'bottom left'][i] + ' corner of the map – drag it onto the same corner of the floor in your picture', style: 'position:absolute;left:0;top:0;width:calc(18px*var(--iz,1));height:calc(18px*var(--iz,1));margin:calc(-9px*var(--iz,1)) 0 0 calc(-9px*var(--iz,1));border-radius:50%;background:rgba(255,255,255,.95);border:calc(3px*var(--iz,1)) solid #ff4081;box-shadow:0 1px 4px rgba(0,0,0,.5);cursor:move;display:none;box-sizing:border-box' }));
        const pl = h('div', { style: 'position:absolute;inset:0;pointer-events:none' });
        /* the card below: the part of the card under the object (e.g. the floor plan in the card background), the object itself hidden – the map is laid over it */
        let ub = null, uOn = true, uOp = 100;
        try {
          const u = this._underlay(o);
          if (u && u.el) {
            u.el.style.cssText = `display:block;width:${u.W}px;height:${u.H}px`;
            const ui = h('div', { style: `position:absolute;left:0;top:0;transform-origin:0 0;width:${u.W}px;height:${u.H}px;transform:scale(${W / W0},${H / H0}) translate(${-u.x}px,${-u.y}px)` }, u.el);
            ub = h('div', { style: 'position:absolute;inset:0;overflow:hidden;pointer-events:none' }, ui);
            box.style.background = 'rgba(30,30,46,1)'; /* the own background of the object is left out, so that the card below is seen */
          }
        } catch (e) { /* the map can be aligned without the card below */ }
        const uApply = () => { if (ub) { ub.style.display = uOn ? '' : 'none'; ub.style.opacity = String(uOp / 100); box.style.background = uOn ? 'rgba(30,30,46,1)' : ((o.css && o.css.background) || 'rgba(30,30,46,1)'); } };
        /* the stage holds everything that is zoomed; the box is the window onto it */
        const stage = h('div', { style: `position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:0 0;--iz:1` });
        stage.append(...(ub ? [ub] : []), el, pad, hsv, ...hnd, pl);
        box.append(stage);
        let zT = 0;
        const zl = h('span', { class: 'hint', style: 'margin:0 4px;min-width:40px;text-align:center' }, '100 %');
        const applyZ = () => {
          zx = Math.min(0, Math.max(W - W * zm, zx)); zy = Math.min(0, Math.max(H - H * zm, zy)); /* the stage always covers the window */
          stage.style.transform = `translate(${zx}px, ${zy}px) scale(${zm})`; stage.style.setProperty('--iz', String(1 / zm));
          zl.textContent = Math.round(zm * 100) + ' %';
          clearTimeout(zT); zT = setTimeout(() => { el._zq = Math.min(4, zm); el._draw(); }, 160); /* the map pictures are redrawn sharper for the zoom */
        };
        const zoomAt = (vx, vy, nz) => { nz = Math.max(1, Math.min(8, nz)); const wx = (vx - zx) / zm, wy = (vy - zy) / zm; zm = nz; zx = vx - wx * nz; zy = vy - wy * nz; applyZ(); };
        const vpos = (e) => { const r = box.getBoundingClientRect(); return [(e.clientX - r.left) * W / (r.width || W), (e.clientY - r.top) * H / (r.height || H)]; };
        let spaceDown = false;
        const msg = h('div', { class: 'hint', style: 'text-align:center;min-height:18px' });
        const pmsg = h('div', { class: 'hint', style: 'text-align:center;min-height:18px;color:var(--primary-color,#03a9f4);font-weight:600' });
        const plist = h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;justify-content:center;align-items:center;margin:4px 0' });
        const cur = () => { if (!Mp) Mp = (el._effAl && el._effAl()) || null; return Mp; };
        const quad = () => Q || (el._dat && cur() ? VAC.quad(Mp, el._dat) : null);
        const tM = () => (sel == null ? cur() : rs(sel).C); /* the matrix the tools work on: the whole map, or the correction of the chosen room */
        const curMap = () => (sel == null ? (el._mapper && el._mapper()) : (el._rmap && el._rmap(sel)));
        const drawH = () => { const qd = corners && sel == null ? quad() : null; hnd.forEach((d, i) => { d.style.display = qd ? '' : 'none'; if (qd) d.style.transform = `translate(${qd[i][0]}px, ${qd[i][1]}px)`; }); poly.setAttribute('points', qd ? qd.map((p) => p.join(',')).join(' ') : ''); };
        const rotOf = (m) => Math.atan2(m[3], m[2]) * 180 / Math.PI - 90;
        const syncRG = () => { let ch = false; ((el._dat && el._dat.rooms) || []).forEach((rm) => { const g = RG[rm.id]; if (!g || g.r !== rm.r) { RG[rm.id] = { r: rm.r, nm: rm.name }; ch = true; } }); if (ch) el._rlc = null; };
        const roomName = (id) => { const rm = (el._rl || []).find((x) => String(x.id) === String(id)); return rm && rm.name ? rm.name : 'Room ' + id; };
        const info = () => { const m = sel == null ? (Mp || (el._effAl && el._effAl())) : rs(sel).C;
          if (!m) { msg.textContent = 'Waiting for the map data…'; return; }
          const sx = Math.hypot(m[0], m[1]), sy = Math.hypot(m[2], m[3]), r = ((rotOf(m) % 360 + 360) % 360).toFixed(1);
          msg.textContent = (sel != null ? `Room “${roomName(sel)}” (its own correction on top of the whole map) · ` : by ? 'All rooms together · ' : '') + `Rotation ${r}° · width : height ${Math.round(sx / sy * 1000) / 1000}${m[0] * m[3] - m[1] * m[2] < 0 ? ' · mirrored' : ''}${Q && sel == null ? ' · perspective (corners moved)' : ''}${P.length ? ' · ' + P.length + ' point' + (P.length === 1 ? '' : 's') : ''}`; };
        /* the numbered points: green = placed in the picture (drag to move, right click = delete), orange = picked on the map, waiting for its place */
        const mkP = (n, x, y, col, i) => {
          const d = h('div', { title: i == null ? 'Point ' + n + ' – now click where it belongs in your picture (Esc = cancel)' : 'Point ' + n + ' – drag to move it in the picture, right click = delete',
            style: `position:absolute;left:0;top:0;width:calc(22px*var(--iz,1));height:calc(22px*var(--iz,1));margin:calc(-11px*var(--iz,1)) 0 0 calc(-11px*var(--iz,1));border-radius:50%;background:${col};color:#fff;border:calc(2px*var(--iz,1)) solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.6);font:700 calc(11px*var(--iz,1))/calc(18px*var(--iz,1)) sans-serif;text-align:center;box-sizing:border-box;pointer-events:auto;cursor:${i == null ? 'default' : 'move'};transform:translate(${x}px,${y}px)` }, String(n));
          if (i != null) {
            d.addEventListener('pointerdown', (e) => { if (e.button === 2) return; e.preventDefault(); e.stopPropagation(); try { d.setPointerCapture(e.pointerId); } catch (er) { /* */ } drag = { k: 'pt', i, el: d }; });
            d.addEventListener('pointermove', (e) => { if (!drag || drag.k !== 'pt' || drag.el !== d) return; P[i].d = pos(e); d.style.transform = `translate(${P[i].d[0]}px,${P[i].d[1]}px)`; el._setAl(toAl()); });
            const up = () => { if (drag && drag.el === d) { drag = null; apply(); } }; d.addEventListener('pointerup', up); d.addEventListener('pointercancel', up);
            d.addEventListener('contextmenu', (e) => { e.preventDefault(); e.stopPropagation(); P.splice(i, 1); apply(); });
          }
          return d;
        };
        const drawP = () => {
          const mp = curMap(), ks = P.map((p, i) => mkP(i + 1, p.d[0], p.d[1], '#00a152', i));
          if (pending && mp) { const q = mp.f(pending.s[0], pending.s[1]); ks.push(mkP(P.length + 1, q[0], q[1], '#ff6d00', null)); }
          pl.replaceChildren(...ks);
          plist.replaceChildren(...(P.length ? [h('span', { class: 'hint', style: 'margin:0' }, 'Points:'), ...P.map((p, i) => h('button', { class: 'tb', type: 'button', title: 'Delete point ' + (i + 1), onclick: () => { P.splice(i, 1); apply(); } }, (i + 1) + ' ✕')),
            h('button', { class: 'tb danger', type: 'button', onclick: () => { P = []; pending = null; apply(); } }, 'Delete all points')] : []));
        };
        const apply = () => { el._setAl(toAl(), by ? (sel == null ? '' : sel) : undefined); drawH(); drawP(); info(); };
        /* Points mode, a click: 1st = pick a corner of the vacuum walls (the nearest wall corner, otherwise the nearest wall), 2nd = its place in the picture */
        const clickPt = (p) => {
          const mp = curMap(), d0 = el._dat; if (!mp || !d0 || !cur()) return;
          const d = sel == null ? d0 : mp.rm; /* a room: its own outline corners are the targets */
          if (pending) { P.push({ s: pending.s, d: p }); pending = null; apply(); pmsg.textContent = 'Point ' + P.length + ' placed. Click another corner of the vacuum walls for the next point.'; return; }
          let best = null, bd = 18;
          for (const c of d.wc || []) { const q = mp.f(c[0], c[1]), k = Math.hypot(q[0] - p[0], q[1] - p[1]); if (k < bd) { bd = k; best = c; } }
          if (!best) { bd = 12; for (const c of d.wp || []) { const q = mp.f(c[0], c[1]), k = Math.hypot(q[0] - p[0], q[1] - p[1]); if (k < bd) { bd = k; best = c; } } }
          if (!best) { pmsg.textContent = sel == null ? 'Click on a corner of the colored vacuum walls first.' : 'Click on a corner of the outline of the chosen room first.'; return; }
          pending = { s: best.slice() }; drawP();
          pmsg.textContent = 'Point ' + (P.length + 1) + ': now click where this corner is in your picture (Esc = cancel).';
        };
        /* screen transforms (px): applied to the matrix and to the moved corners alike */
        const about = (P, T) => [T[0], T[1], T[2], T[3], P[0] - (T[0] * P[0] + T[2] * P[1]), P[1] - (T[1] * P[0] + T[3] * P[1])];
        const appT = (T, m0, q0) => {
          if (sel != null) { const r = rs(sel); r.C = VAC.mul(T, m0 || r.C); apply(); return; } /* a room: only its correction changes */
          Mp = VAC.mul(T, m0 || Mp); const qq = q0 !== undefined ? q0 : Q; Q = qq ? qq.map((p) => VAC.ap(T, p[0], p[1])) : null; apply(); };
        const scl = (fx, fy) => [fx, 0, 0, fy, 0, 0], rotT = (deg) => { const a = deg * Math.PI / 180; return [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]; };
        const center = () => { if (sel != null) { const rp = el._roomPos && el._roomPos(sel); if (rp) return rp; } const qd = quad(); return qd ? [(qd[0][0] + qd[1][0] + qd[2][0] + qd[3][0]) / 4, (qd[0][1] + qd[1][1] + qd[2][1] + qd[3][1]) / 4] : [W / 2, H / 2]; };
        const ctr = (T) => { if (!cur()) return; appT(about(center(), T)); };
        let drag = null;
        const pos = (e) => { const r = box.getBoundingClientRect(); return [((e.clientX - r.left) * W / (r.width || W) - zx) / zm, ((e.clientY - r.top) * H / (r.height || H) - zy) / zm]; };
        hnd.forEach((d, i) => d.addEventListener('pointerdown', (e) => { if (!cur() || !el._dat) return; e.preventDefault(); e.stopPropagation(); try { d.setPointerCapture(e.pointerId); } catch (er) { /* */ } if (!Q) Q = VAC.quad(Mp, el._dat); drag = { k: 'corner', i, el: d }; }));
        hnd.forEach((d) => { d.addEventListener('pointermove', (e) => { if (!drag || drag.k !== 'corner' || drag.el !== d) return; Q[drag.i] = pos(e); apply(); }); d.addEventListener('pointerup', () => { drag = null; }); d.addEventListener('pointercancel', () => { drag = null; }); });
        pad.addEventListener('pointerdown', (e) => { if (!cur()) return; e.preventDefault(); try { pad.setPointerCapture(e.pointerId); } catch (er) { /* */ }
          if (e.button === 1 || spaceDown) { drag = { k: 'pan', x0: e.clientX, y0: e.clientY, zx0: zx, zy0: zy }; box.style.cursor = 'grabbing'; return; } /* Space + drag or the middle button moves the zoomed view */
          const p = pos(e);
          const C = center(), tm = tM();
          drag = { k: e.altKey || e.button === 2 ? 'rot' : pmode ? 'maybe' : 'move', p, m0: tm.slice(), q0: sel == null && Q ? Q.map((x) => x.slice()) : null, C, a0: Math.atan2(p[1] - C[1], p[0] - C[0]), r0: rotOf(tm) }; box.style.cursor = drag.k === 'rot' ? 'alias' : drag.k === 'maybe' ? 'crosshair' : 'grabbing'; });
        pad.addEventListener('pointermove', (e) => { if (!drag || drag.k === 'corner' || drag.k === 'pt') return;
          if (drag.k === 'pan') { const r = box.getBoundingClientRect(); zx = drag.zx0 + (e.clientX - drag.x0) * W / (r.width || W); zy = drag.zy0 + (e.clientY - drag.y0) * H / (r.height || H); applyZ(); return; }
          const p = pos(e); drag.mv = Math.max(drag.mv || 0, Math.hypot(p[0] - drag.p[0], p[1] - drag.p[1]));
          if (drag.k === 'maybe') { if (Math.hypot(p[0] - drag.p[0], p[1] - drag.p[1]) < 5) return; drag.k = 'move'; box.style.cursor = 'grabbing'; } /* Points mode: a click picks a point, a drag still moves the map */
          if (drag.k === 'rot') { let d = (Math.atan2(p[1] - drag.C[1], p[0] - drag.C[0]) - drag.a0) * 180 / Math.PI; if (e.shiftKey) d = Math.round((drag.r0 + d) / 15) * 15 - drag.r0; appT(about(drag.C, rotT(d)), drag.m0, drag.q0); }
          else appT([1, 0, 0, 1, p[0] - drag.p[0], p[1] - drag.p[1]], drag.m0, drag.q0); });
        const end = (e) => { const dr = drag; drag = null; box.style.cursor = pmode ? 'crosshair' : 'grab'; if (dr && dr.k === 'maybe' && e && e.type === 'pointerup') clickPt(dr.p);
          /* by rooms: a click (no drag) on a room chooses it; a click beside the rooms chooses "All rooms" */
          else if (dr && by && !pmode && dr.k === 'move' && e && e.type === 'pointerup' && !(dr.mv > 5) && el._roomAt) { const id = el._roomAt(dr.p[0], dr.p[1]); appT([1, 0, 0, 1, 0, 0], dr.m0, dr.q0); selectRoom(id); } };
        pad.addEventListener('pointerup', end); pad.addEventListener('pointercancel', end); pad.addEventListener('contextmenu', (e) => e.preventDefault());
        /* wheel = size; Ctrl + wheel = width only, Alt + wheel = height only; Shift = finer */
        /* Ctrl + wheel = zoom the view (picture and map together, around the pointer); wheel = size of the map (or of the chosen room), Alt = height only, Alt + Shift = width only, Shift = finer */
        /* since 2026.12.380 the wheel does NOT change the size of the map any more (the size is changed with the buttons); only Ctrl + wheel zooms the view, a plain wheel scrolls the window */
        pad.addEventListener('wheel', (e) => {
          if (!(e.ctrlKey || e.metaKey)) return;
          e.preventDefault();
          const dy = e.deltaY * (e.deltaMode === 1 ? 16 : 1), v = vpos(e); zoomAt(v[0], v[1], zm * Math.pow(1.0025, -dy)); }, { passive: false });
        const btn = (icon, title, fn, txt) => h('button', { class: 'tb', type: 'button', title, onclick: fn }, h('ha-icon', { icon }), txt || null);
        const grp = (...k) => h('div', { style: 'display:flex;gap:4px;padding:0 6px;border-right:1px solid var(--divider-color,#ddd)' }, ...k);
        const cbtn = btn('mdi:vector-square', 'Show the 4 corners – drag each onto the same corner of the floor in your picture (perspective, e.g. a 3D picture)', () => { corners = !corners; cbtn.style.background = corners ? 'rgba(3,169,244,.2)' : ''; drawH(); }, 'Corners');
        if (corners) cbtn.style.background = 'rgba(3,169,244,.2)';
        const setPm = (v) => { pmode = v; pbtn.style.background = pmode ? 'rgba(3,169,244,.2)' : ''; box.style.cursor = pmode ? 'crosshair' : 'grab'; if (!pmode) pending = null; drawP();
          pmsg.textContent = pmode ? (P.length ? 'Click a corner of the colored vacuum walls for a new point, or drag a green point.' : 'Click a corner of the colored vacuum walls (point 1), then the same corner in your picture.') : ''; };
        const pbtn = btn('mdi:map-marker-plus-outline', 'Numbered points: click a corner of the vacuum walls, then the same corner in your picture – the map bends so that every point fits', () => setPm(!pmode), 'Points');
        const tools = h('div', { style: 'display:flex;gap:6px 0;flex-wrap:wrap;justify-content:center;margin:10px 0 4px' },
          grp(btn('mdi:rotate-left-variant', 'Rotate 90° left', () => ctr(rotT(-90))), btn('mdi:rotate-right-variant', 'Rotate 90° right', () => ctr(rotT(90))),
            btn('mdi:rotate-left', 'Rotate 1° left', () => ctr(rotT(-1))), btn('mdi:rotate-right', 'Rotate 1° right', () => ctr(rotT(1))), btn('mdi:flip-horizontal', 'Mirror', () => ctr(scl(-1, 1)))),
          grp(btn('mdi:magnify-minus-outline', 'Smaller', () => ctr(scl(0.98, 0.98))), btn('mdi:magnify-plus-outline', 'Larger', () => ctr(scl(1.02, 1.02)))),
          grp(btn('mdi:arrow-collapse-horizontal', 'Narrower (width only)', () => ctr(scl(0.98, 1))), btn('mdi:arrow-expand-horizontal', 'Wider (width only)', () => ctr(scl(1.02, 1))),
            btn('mdi:arrow-collapse-vertical', 'Lower (height only)', () => ctr(scl(1, 0.98))), btn('mdi:arrow-expand-vertical', 'Taller (height only)', () => ctr(scl(1, 1.02)))),
          grp(cbtn, btn('mdi:vector-square-remove', 'Remove the perspective (the corners return)', () => { Q = null; apply(); })),
          grp(pbtn),
          grp(btn('mdi:minus', 'Zoom the view out (Ctrl + wheel) – picture and map together', () => zoomAt(W / 2, H / 2, zm / 1.25)), zl, btn('mdi:plus', 'Zoom the view in (Ctrl + wheel) – picture and map together. Move the view with Space + drag or the middle mouse button.', () => zoomAt(W / 2, H / 2, zm * 1.25)),
            btn('mdi:fit-to-screen', 'Whole view (zoom 100 %)', () => { zm = 1; zx = 0; zy = 0; applyZ(); })),
          h('div', { style: 'padding:0 6px' }, btn('mdi:fit-to-screen-outline', 'Fit the whole map again (forgets everything, also the points). With a room chosen it only resets that room.', () => {
            if (sel != null) { R[sel] = { C: IDM.slice(), P: [] }; P = R[sel].P; pending = null; apply(); return; }
            Mp = null; Q = null; P = []; gP = P; pending = null; apply(); }, 'Fit')));
        /* the choice: the whole map / by rooms, and the rooms (a click on a room in the picture also chooses it) */
        const rbar = h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:center;margin:0 0 8px' });
        const selectRoom = (id) => {
          if (sel == null) gP = P; else rs(sel).P = P;
          sel = id == null ? null : id; P = sel == null ? gP : rs(sel).P; pending = null; if (sel != null) corners = false;
          cbtn.style.background = corners ? 'rgba(3,169,244,.2)' : ''; apply(); drawBar();
          pmsg.textContent = pmode ? (sel == null ? '' : 'Points of the room “' + roomName(sel) + '”: click a corner of its outline, then the same corner in your picture.') : '';
        };
        let barKey = '';
        const drawBar = () => {
          const rooms = el._rl || [];
          barKey = by + '|' + sel + '|' + rooms.map((x) => x.id).join(',');
          const ms = h('select', { title: 'Whole map = one alignment for everything. By rooms = every room has its own alignment (move, size, rotation, points) on top of the whole-map one – for a damaged or distorted map.' },
            [['', 'Whole map'], ['rooms', 'By rooms']].map(([v, l]) => h('option', { value: v, selected: by === v }, l)));
          ms.addEventListener('change', () => { by = ms.value; if (!by && sel != null) selectRoom(null); el.setConfig(cfg()); apply(); drawBar(); });
          const chip = (id, label, on) => h('button', { class: 'tb', type: 'button', style: on ? 'background:rgba(3,169,244,.25);font-weight:600' : '', onclick: () => selectRoom(id) }, label);
          ms.style.width = 'auto';
          rbar.replaceChildren(...[h('span', { class: 'hint', style: 'margin:0' }, 'Align:'), ms,
            ...(by ? [chip(null, 'All rooms', sel == null), ...rooms.map((rm) => chip(rm.id, rm.name || 'Room ' + rm.id, String(sel) === String(rm.id))),
              rooms.length ? null : h('span', { class: 'hint', style: 'margin:0' }, 'The map data contain no rooms (segments) yet.')] : [])].filter(Boolean)); /* replaceChildren(null) would insert the text "null" */
        };
        const typing = (e) => /^(INPUT|SELECT|TEXTAREA)$/.test((e.composedPath()[0] || {}).tagName || '');
        M.dlg.addEventListener('keydown', (e) => { if (e.code === 'Space' && !typing(e)) { e.preventDefault(); if (!spaceDown) { spaceDown = true; box.style.cursor = 'grab'; } } });
        M.dlg.addEventListener('keyup', (e) => { if (e.code === 'Space') { spaceDown = false; box.style.cursor = pmode ? 'crosshair' : 'grab'; } });
        M.dlg.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pending) { pending = null; drawP(); pmsg.textContent = 'Cancelled.'; return; } });
        M.dlg.addEventListener('keydown', (e) => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!k || /^(INPUT|SELECT|TEXTAREA)$/.test((e.composedPath()[0] || {}).tagName || '')) return; e.preventDefault(); if (!cur()) return; const n = e.shiftKey ? 10 : 1; appT([1, 0, 0, 1, k[0] * n, k[1] * n]); });
        const gsel = h('select', {}, [['rgba(255, 64, 129, 0.9)', 'pink'], ['rgba(255, 235, 59, 0.95)', 'yellow'], ['rgba(0, 229, 255, 0.95)', 'cyan'], ['rgba(0, 0, 0, 0.85)', 'black'], ['rgba(255, 255, 255, 0.95)', 'white']].map(([v, l]) => h('option', { value: v }, l)));
        gsel.addEventListener('change', () => { ghost = gsel.value; el.setConfig(cfg()); drawH(); info(); });
        const save = h('button', { class: 'tb', type: 'button', style: 'font-weight:600', onclick: () => {
          syncRG(); const a = toAl(true); if (a) { V.al = a; if (V.al.rg) V.al.rg = JSON.parse(JSON.stringify(V.al.rg)); } else delete V.al;
          M.close(); this._changed(); this._updateStage(); this._renderSide();
        } }, 'Save');
        M.dlg.append(M.head('Align the vacuum map', 'mdi:robot-vacuum'),
          h('div', { style: 'padding:12px 16px;overflow:auto;max-height:calc(90vh - 60px)' },
            h('div', { class: 'hint', style: 'margin:0 0 8px' }, 'Lay the walls of the vacuum over the walls in your picture (in a 3D picture over the floor – the bottom edges of the walls). Drag = move · size with the buttons (the mouse wheel does not change the size) · Ctrl + wheel = zoom the view (picture and map together, for details; Space + drag or the middle button moves the view) · Alt + drag or right-button drag = rotate (Shift = 15° steps) · arrow keys = 1 px (Shift = 10 px) · Corners = drag the 4 corners for perspective · Points = numbered points for an exact fit (first roughly align the map, then add points). The walls are shown in color only here. By rooms: align the whole map roughly first, then choose “By rooms” – click a room in the picture (or its name above) and move, resize, rotate it or add points only for that room; “All rooms” works on the whole map again; Fit with a room chosen resets only that room. In this mode the walls are the outlines of the rooms.'),
            rbar, box, tools, pmsg, plist, msg,
            h('div', { style: 'display:flex;gap:8px;align-items:center;justify-content:flex-end;margin-top:8px;flex-wrap:wrap' },
              ub ? h('label', { style: 'display:flex;gap:4px;align-items:center;font-size:12px', title: 'The part of the card under the object (e.g. your floor plan) – the map is aligned over it' }, h('input', { type: 'checkbox', checked: uOn, onchange: (e) => { uOn = e.target.checked; uApply(); } }), 'Card below') : null,
              ub ? h('input', { type: 'range', min: '5', max: '100', value: uOp, style: 'width:90px', title: 'Opacity of the card below', oninput: (e) => { uOp = +e.target.value; uApply(); } }) : null,
              h('span', { class: 'hint', style: 'margin:0' }, 'Wall color while aligning'), gsel,
              h('span', { style: 'flex:1' }), h('button', { class: 'tb', type: 'button', onclick: () => M.close() }, 'Cancel'), save)));
        M.show();
        el.setConfig(cfg()); if (this._hass) el.hass = this._hass;
        const iv = setInterval(() => { if (!el.isConnected) { clearInterval(iv); return; } if (this._hass) el.hass = this._hass; if (!drag) { drawH(); if (pending || P.length) drawP(); } if (by) syncRG(); const rk = by + '|' + sel + '|' + (el._rl || []).map((x) => x.id).join(','); if (rk !== barKey) drawBar(); info(); }, 1000);
        if (pmode) setPm(true);
        drawBar();
        info();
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
      _mediaForm(o) {
        const S = o.media = o.media || {};
        const U = (k, v) => { if (v === '' || v == null || v === false && k !== 'search' && k !== 'viewBtn') delete S[k]; else S[k] = v; this._changed(); }; /* false is a real value for search / viewBtn (hidden) */
        const sel = (opts, cur, fn) => { const x = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: (cur || '') === v }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
        const ent = [this._txt('Player (media_player)', () => o.entity, (v) => { if (v) o.entity = v; else delete o.entity; this._changed(); }, { list: 'bcd-ent',
          hint: 'The player that plays the chosen item and whose library is browsed in the Browse tab. Without its own entity the card entity is used. Instead of a fixed entity you can use “Entity by selection” (e.g. by a Select with the players).' })];
        const ALL = [['playlist', 'Playlists'], ['album', 'Albums'], ['artist', 'Artists'], ['track', 'Tracks'], ['radio', 'Radio'], ['browse', 'Browse (media_player.browse_media)']];
        const on = () => { const w = String(S.tabs || '').split(',').map((x) => x.trim()).filter(Boolean); return w.length ? w : ALL.map((t) => t[0]); };
        const setTab = (id, v) => { const cur = new Set(on()); if (v) cur.add(id); else cur.delete(id); if (!cur.size) cur.add(id); const l = ALL.map((t) => t[0]).filter((k) => cur.has(k)); U('tabs', l.length === ALL.length ? '' : l.join(',')); this._updateStage(); this._renderSide(); };
        const main = h('div', {},
          h('div', { class: 'hint', style: 'margin-bottom:4px' }, 'Tabs shown in the object (Music Assistant library and the media browser of the player):'),
          ...ALL.map(([id, l]) => this._chk(l, () => on().includes(id), (v) => setTab(id, v))),
          h('div', { class: 'g2' },
            this._row('Start tab', sel(ALL.filter((t) => on().includes(t[0])), S.start || '', (v) => { U('start', v); this._updateStage(); })),
            this._row('Sort (library)', sel([['', 'Name'], ['random', 'Random'], ['last_played', 'Recently played'], ['play_count', 'Most played'], ['year', 'Year'], ['date_added', 'Recently added']], S.order || '', (v) => { U('order', v); this._updateStage(); }))),
          h('div', { class: 'g2' },
            this._txt('Items per load', () => S.limit, (v) => { U('limit', v.trim()); this._updateStage(); }, { spin: true, ph: '100' }),
            this._row('Tap on a track', sel([['', 'Play (replace the queue)'], ['add', 'Add to the queue']], S.tap || '', (v) => { U('tap', v); }))),
          this._row('Buttons on the row', sel([['', 'Play and Add to queue'], ['play', 'Play only'], ['none', 'None (tap only)']], S.btns || '', (v) => { U('btns', v); this._updateStage(); })),
          h('div', { class: 'g2' },
            this._row('Default view', sel([['', 'Rows'], ['small', 'Small icons with text'], ['large', 'Large icons with text below']], S.view || '', (v) => { U('view', v); this._updateStage(); })),
            h('div', {}, this._chk('Show the view button (next to the search)', () => S.viewBtn !== false, (v) => { U('viewBtn', v ? '' : false); this._updateStage(); }))),
          this._chk('Show the search field', () => S.search !== false, (v) => { U('search', v ? '' : false); this._updateStage(); }),
          this._chk('Show the tabs', () => !S.tabsOff, (v) => { U('tabsOff', v ? '' : true); this._updateStage(); }),
          this._txt('Music Assistant config entry ID', () => S.entry, (v) => { U('entry', v.trim()); this._updateStage(); }, { ph: 'automatic', hint: 'Found automatically. Fill it in only if the automatic detection does not work (Settings → Devices & services → Music Assistant → the ID is in the address of the entry, or see the Music Assistant actions in Developer tools).' }),
          h('div', { class: 'hint' }, 'A playlist, album or artist opens (tap) and shows its tracks; the back arrow returns. The play and the add buttons work on the whole item as well. Search in the Browse tab filters the shown list.'));
        const look = h('div', {},
          h('div', { class: 'g2' }, this._txt('Row height', () => S.rowH, (v) => { U('rowH', v.trim()); this._updateStage(); }, { spin: true, unit: 'px', ph: '48px' }),
            this._txt('Gap between rows and parts', () => S.gap, (v) => { U('gap', v.trim()); this._updateStage(); }, { spin: true, unit: 'px', ph: '6px' })),
          this._chk('Hide the pictures', () => !!S.noThumb, (v) => { U('noThumb', v ? true : ''); this._updateStage(); }),
          h('div', { class: 'g2' }, this._txt('Picture size', () => S.thumb, (v) => { U('thumb', v.trim()); this._updateStage(); }, { spin: true, unit: 'px', ph: '40px' }),
            this._txt('Picture corner radius', () => S.thumbR, (v) => { U('thumbR', v.trim()); this._updateStage(); }, { spin: true, unit: 'px', ph: '6px' })),
          h('div', { class: 'g2' }, this._txt('Large icon size', () => S.tile, (v) => { U('tile', v.trim()); this._updateStage(); }, { spin: true, unit: 'px', ph: '110px' }),
            this._txt('Small icons: min. item width', () => S.smallW, (v) => { U('smallW', v.trim()); this._updateStage(); }, { spin: true, unit: 'px', ph: '180px' })),
          this._txt('Search field max. width', () => S.searchW, (v) => { U('searchW', v.trim()); this._updateStage(); }, { spin: true, unit: 'px', ph: 'fills the row', hint: 'Empty = the search field takes all the free space up to the view button.' }),
          this._txt('Padding of the object', () => S.pad, (v) => { U('pad', v.trim()); this._updateStage(); }, { spin: true, unit: 'px', ph: '8px' }),
          h('div', { class: 'g2' }, this._row('Accent color (active tab, buttons)', this._colorBox(S.acc || '', (v) => { U('acc', v); this._updateStage(); })),
            this._row('Row color', this._colorBox(S.rbg || '', (v) => { U('rbg', v); this._updateStage(); }))),
          h('div', { class: 'g2' }, this._row('Color on mouse hover', this._colorBox(S.hov || '', (v) => { U('hov', v); this._updateStage(); })),
            this._row('Tab color', this._colorBox(S.tbg || '', (v) => { U('tbg', v); this._updateStage(); }))),
          this._txt('Opacity of the second line (%)', () => S.sub, (v) => { U('sub', v.trim()); this._updateStage(); }, { spin: true, ph: '65' }));
        const msg = h('div', {},
          this._txt('Search placeholder', () => S.ph, (v) => { U('ph', v); this._updateStage(); }, { ph: 'Search…' }),
          this._txt('While loading', () => S.ld, (v) => { U('ld', v); this._updateStage(); }, { ph: 'Loading…' }),
          this._txt('When nothing is found', () => S.empty, (v) => { U('empty', v); this._updateStage(); }, { ph: 'Nothing found' }));
        return { ent, main, look, msg };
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
          this._shadow(o, { label: 'List shadow (box-shadow)', get: () => L().shadow || '', set: (v) => UL('shadow', v.trim()) }),
          h('div', { class: 'g2' }, this._txt('List width', () => L().width, (v) => UL('width', v.trim()), { spin: true, unit: 'px', ph: 'as field (min.)' }),
            this._txt('Maximum height (then it scrolls)', () => L().maxH, (v) => UL('maxH', v.trim()), { spin: true, unit: 'px', ph: '260px' })),
          this._row('Text alignment', sel([['', 'left'], ['center', 'center'], ['right', 'right']], L().align || '', (v) => UL('align', v))),
          h('div', { class: 'g2' }, this._txt('Option row height', () => L().itemH, (v) => UL('itemH', v.trim()), { spin: true, unit: 'px', ph: '36px' }),
            this._txt('Option padding', () => L().itemPad, (v) => UL('itemPad', v.trim()), { ph: '8px 14px' })),
          h('div', { class: 'g2' }, this._row('Color on mouse hover', this._colorBox(L().hover || '', (v) => UL('hover', v))), this._row('Selected option background', this._colorBox(L().selBg || '', (v) => UL('selBg', v)))),
          this._row('Selected option text', this._colorBox(L().selColor || '', (v) => UL('selColor', v))));
        /* options source: manual list or automatic from Home Assistant (entities by domain / area / label / device class) */
        const UA = (k, v) => { const A = S.auto; if (!A) return; if (v === '' || v == null) delete A[k]; else A[k] = v; this._changed(); };
        const rad = (on, text) => { const i = h('input', { type: 'radio', name: 'selsrc-' + o.id, checked: !!S.auto === on, style: 'width:auto;margin:0 6px 0 0' });
          i.addEventListener('change', () => { if (!i.checked) return; if (on) S.auto = S.auto || Object.assign({}, SEL_AUTO_DEF); else delete S.auto; this._changed(); this._renderSide(); });
          return h('label', { style: 'display:inline-flex;align-items:center;margin-right:18px;cursor:pointer' }, i, text); };
        const cnt = h('div', { class: 'hint' });
        const upCnt = () => { if (!S.auto) return; const n = selAutoList(S.auto, this._hass).length; cnt.textContent = this._hass ? 'Found now: ' + n + (n === 1 ? ' entity.' : ' entities.') : ''; };
        const PH = { domain: 'media_player', area: 'living_room', label: 'kiosk', class: 'battery' };
        const A0 = S.auto || {};
        const autoBox = S.auto ? h('div', {},
          h('div', { class: 'g2' },
            this._row('Source', sel([['domain', 'Domain'], ['area', 'Area'], ['label', 'Label'], ['class', 'Device class']], A0.by || 'domain', (v) => { UA('by', v); this._renderSide(); })),
            this._txt('Value', () => S.auto && S.auto.value, (v) => { UA('value', v.trim()); upCnt(); }, { ph: PH[A0.by || 'domain'] })),
          h('div', { class: 'hint' }, 'Several values can be separated by commas (e.g. media_player, remote). For an area or a label use its ID or name as in Home Assistant.'),
          cnt,
          this._chk('Hide unavailable entities', () => S.auto && S.auto.hide !== false, (v) => { UA('hide', v ? '' : false); upCnt(); }),
          this._chk('Only active entities (playing / on / open…)', () => !!(S.auto && S.auto.active), (v) => { UA('active', v ? true : ''); upCnt(); }),
          h('div', { class: 'g2' },
            this._row('Sort', sel([['name', 'By name'], ['id', 'By entity ID'], ['none', 'As in Home Assistant']], A0.sort === '' ? 'none' : (A0.sort || 'name'), (v) => { if (S.auto) { S.auto.sort = v === 'none' ? '' : v; this._changed(); } })),
            this._row('Label', sel([['name', 'Entity name'], ['id', 'Entity ID']], A0.label || 'name', (v) => UA('label', v === 'name' ? '' : v)))),
          h('div', { class: 'g2' },
            this._row('Default', sel([['first', 'First in the list'], ['none', 'Nothing selected']], A0.def || 'first', (v) => UA('def', v === 'first' ? '' : v))),
            this._txt('Text when the list is empty', () => S.auto && S.auto.empty, (v) => UA('empty', v), { ph: 'No options' })),
          this._txt('Exclude entities (comma separated)', () => S.auto && S.auto.exclude, (v) => { UA('exclude', v.trim()); upCnt(); }, { ph: 'media_player.tv, media_player.old_speaker', hint: 'Entity IDs or names of entities that should not appear in the list. A * works as a wildcard, e.g. media_player.tv_*.' }),
          h('div', { class: 'hint' }, 'The list is built from Home Assistant when the card runs, so a new entity appears by itself. The object works like “Select on this card” (its own entity is ignored): the selected entity ID is stored in this browser / device and can be used by the “Entity by selection” helper (method: state is the entity ID) or in templates as select.<object id>.value.')) : null;
        const opts = h('div', {},
          h('div', { style: 'margin:2px 0 8px' }, rad(false, 'Manual list'), rad(true, 'Automatically from Home Assistant')),
          ...(S.auto ? [autoBox] : [this._area('Custom options – Name=value (one per line)', () => S.options, (v) => U('options', v), { hint: 'Without an entity the lines are taken as options. With an input_select / select entity: if you write only names (one per line), they are shown in order instead of the entity options and the values stay from the entity. The notation “Name=value” (e.g. Fun=http://…/fun128.mp3) creates a custom list – the name is shown and the value is sent, the entity is ignored.' }),
            this._row('Default', sel([['', 'Nothing selected'], ['first', 'First in the list']], S.def || '', (v) => U('def', v))),
            h('div', { class: 'hint' }, 'The default applies to a Select without an entity (“Select on this card”) until an option is picked.')]));
        upCnt();
        return { ent, main, text, arrow, list, opts };
      }
      /* Group object: multiple objects in one grid cell; the layout of the children (side by side / one below another / free X-Y) and size adaptation */
      _groupForm(o) {
        const g = o.group = o.group || { dir: 'free', gap: '8px', align: 'center' };
        const sel = (opts, cur, fn) => { const x = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: (cur || '') === v }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
        const set = (k, v) => { if (v === '' || v == null || v === false) delete g[k]; else g[k] = v; this._changed(); };
        const free = g.dir === 'free', col = g.dir === 'column', tabs = g.dir === 'tabs', grd = g.dir === 'grid';
        const kids = [h('div', { class: 'hint', style: 'margin-bottom:6px' }, grd ? 'Grid layout: the objects of the group sit in the areas of its own grid (the area name = the object ID), like in the card grid. Define the grid in the Grid designer below.' : tabs ? 'Every object inserted into this Tabs object is one tab (page); only one is shown at a time. Set the name and icon of each tab in the section Tabs. Insert objects with the “Insert into selected” button.' : free
          ? 'Free layout: each object in the group keeps its X / Y (from the top-left corner of the group) and can be dragged on the canvas. You add objects with the “Insert into selected” button.'
          : 'Objects inserted into the group (the “Insert into selected” button when adding) are arranged by this layout and the group adapts to their size. Their X / Y is ignored.'),
          tabs ? null : this._row('Layout', sel([['row', 'Side by side'], ['column', 'Stacked'], ['free', 'Free (absolute position X / Y)'], ['grid', 'Grid (grid-template-areas)']], g.dir || 'row', (v) => {
            const was = g.dir === 'free';
            set('dir', v === 'row' ? '' : v);
            if (v === 'grid') {
              /* a new grid: one column, a row for every object (the objects keep their order); they lose their X / Y, the grid places them */
              if (!g.grid || !Array.isArray(g.grid.areas) || !g.grid.areas.some((r) => String(r).trim())) {
                const kk = (o.children || []).filter((k) => k && !k.hidden);
                g.grid = { columns: '1fr', rows: kk.map((k) => (/^\d+(\.\d+)?px$/.test((k.css || {}).height || '') ? k.css.height : 'auto')).join(' ') || 'auto', areas: kk.length ? kk.map((k) => k.id) : ['.'] };
              } else delete g.grid.off;
              (o.children || []).forEach((k) => { if (k.css && !k.abs) { delete k.css.left; delete k.css.top; } });
            }
            if (v === 'tabs') { o.css = o.css || {}; if (!(this._cfg.grid && gridOn(this._cfg) && !o.abs)) { if (!o.css.width) o.css.width = '320px'; if (!o.css.height) o.css.height = '200px'; } (o.children || []).forEach((k) => { if (k.css) { delete k.css.left; delete k.css.top; } }); }
            if (v === 'free') {
              o.css = o.css || {};
              if (!(this._cfg.grid && gridOn(this._cfg) && !o.abs)) { if (!o.css.width) o.css.width = '160px'; if (!o.css.height) o.css.height = '80px'; }
              (o.children || []).forEach((k, i) => { k.css = k.css || {}; if (k.css.left == null || k.css.left === '') k.css.left = (8 + i * 12) + 'px'; if (k.css.top == null || k.css.top === '') k.css.top = (8 + i * 12) + 'px'; });
            } else if (was) (o.children || []).forEach((k) => { if (k.css) { delete k.css.left; delete k.css.top; } });
            this._changed(); this._renderSide();
          }))];
        if (!tabs) kids.push(h('button', { class: 'tb', style: 'margin:6px 0', title: 'Fills this group with a card from the library – the group takes over its layout (grid or X / Y), size and background', onclick: () => this._libDlg('mine', '', { kind: 'group', o }) }, h('ha-icon', { icon: 'mdi:storefront-outline' }), 'Import from library…'));
        if (grd && g.grid) kids.push(...this._gridBody({ objects: o.children = o.children || [], width: o.css && /^\d+(\.\d+)?(px)?$/.test(String(o.css.width || '')) ? o.css.width : undefined }, g.grid));
        if (free && (o.children || []).length) kids.push(h('button', { class: 'tb', style: 'margin:6px 0', title: 'Builds a grid from where the objects inside the group lie now – you see a before / after preview first', onclick: () => this._genGridDlg(o.children, o) }, h('ha-icon', { icon: 'mdi:table-large' }), 'Generate grid from the current layout'));
        if (free) kids.push(h('button', { class: 'tb', style: 'margin:6px 0', title: 'Resizes the group so that it exactly surrounds the objects inside it (the objects stay where they are on the canvas)', onclick: () => this._fitGroup(o) }, h('ha-icon', { icon: 'mdi:crop' }), 'Fit the group to its objects'));
        if (tabs) kids.unshift(this._tabsEntity(o), this._tabsList(o));
        if (!free && !tabs && !grd) kids.push(
          h('div', { class: 'g2' },
            this._txt('Gap between objects', () => g.gap, (v) => set('gap', v.trim()), { spin: true, unit: 'px', ph: '8px' }),
            this._row(col ? 'Horizontal alignment' : 'Vertical alignment', sel([['', 'default (center)'], ['flex-start', 'start'], ['center', 'center'], ['flex-end', 'end'], ['stretch', 'stretch']], g.align || '', (v) => set('align', v)))),
          this._row(col ? 'Vertical layout' : 'Horizontal layout', sel([['', 'from the start'], ['center', 'center'], ['flex-end', 'to the end'], ['space-between', 'space between'], ['space-around', 'space around']], g.justify || '', (v) => set('justify', v))),
          this._chk('Wrap objects to the next row / column', () => !!g.wrap, (v) => set('wrap', !!v)));
        kids.push(this._chk('Fill the whole cell / parent (off = adapts to the content)', () => (g.fill !== undefined ? !!g.fill : (gridOn(this._cfg) && !o.abs && !((this._find(o.id) || {}).parent))), (v) => { g.fill = !!v; this._changed(); }),
          h('div', { class: 'hint' }, 'With “Fill” on, the area alignment (align-self / justify-self) is ignored. An empty group width and height (Size) = adapts to the content or fills the cell; a set value fixes it.'));
        return h('div', {}, ...kids);
      }
      /* a free group: the box is resized to the bounding box of the objects inside (they stay in place) */
      /* after a move / resize / nudge of an object the groups around it follow its objects (the same as the button "Fit the group to its objects") */
      _autoFit(ids) {
        if (this._st) return false; /* in a state the geometry is not changed */
        const seen = new Set(); let any = false;
        (ids || []).forEach((id) => {
          const f0 = this._find(id); let par = f0 && f0.parent;
          while (par && !seen.has(par.id)) { seen.add(par.id); if (this._fitGroup(par, true)) any = true; const pf = this._find(par.id); par = pf && pf.parent; }
        });
        return any;
      }
      _fitGroup(o, quiet) {
        const px = (v) => v != null && /^-?\d+(\.\d+)?(px)?$/.test(String(v).trim());
        const kids = (o.children || []).filter((c) => c && !c.hidden);
        if (quiet) { /* silent: only a free group with its own position and size in px, inside the top level or another free group */
          const gc = o.css || {}, par0 = (this._find(o.id) || {}).parent;
          if (o.kind !== 'group' || (o.group || {}).dir !== 'free' || !px(gc.left) || !px(gc.top) || !px(gc.width) || !px(gc.height)) return false;
          if (par0 && (par0.group || {}).dir !== 'free') return false;
        }
        /* a Free group inside (a button made of several objects) often has no width / height of its own - its objects lie around its origin (e.g. at -67 / -146) - or its box does not contain them: its extent is the box together with everything inside it (recursively), in the frame of this group */
        const ext = (c) => {
          const cs = c.css || {}; if (!px(cs.left) || !px(cs.top)) return null;
          const l0 = num(cs.left), t0 = num(cs.top); let r = px(cs.width) && px(cs.height) ? { l: l0, t: t0, w: num(cs.width), h: num(cs.height) } : null;
          if (c.kind === 'group' && (c.group || {}).dir === 'free' && (c.children || []).length) {
            const sub = c.children.filter((k) => k && !k.hidden).map(ext); if (sub.some((s) => !s)) return r;
            sub.forEach((s) => { const q = { l: l0 + s.l, t: t0 + s.t, w: s.w, h: s.h }; if (!r) r = q; else { const L2 = Math.min(r.l, q.l), T2 = Math.min(r.t, q.t), R2 = Math.max(r.l + r.w, q.l + q.w), B2 = Math.max(r.t + r.h, q.t + q.h); r = { l: L2, t: T2, w: R2 - L2, h: B2 - T2 }; } });
          }
          return r;
        };
        const E = {}; kids.forEach((c) => { if (c.kind === 'group' && (c.children || []).length) { const e = ext(c); if (e) E[c.id] = e; } });
        const allPx = kids.length && kids.every((c) => E[c.id] || ['left', 'top', 'width', 'height'].every((k) => px((c.css || {})[k])));
        if (!kids.length || (quiet && !allPx)) { if (quiet) return false; this._note = ['The group has no objects to fit to.']; this._build(); return; }
        /* an object without a pixel size / position (auto height, %, centered…): its real size and place on the canvas are measured */
        const gm = allPx ? null : this._measId(o.id), R0 = {};
        if (!allPx) {
          const bad = kids.some((c) => { const css = c.css || {}, m = this._measId(c.id); if (!m || !gm) return true; R0[c.id] = { l: px(css.left) ? num(css.left) : Math.round(m.x - gm.x), t: px(css.top) ? num(css.top) : Math.round(m.y - gm.y), w: px(css.width) ? num(css.width) : Math.round(m.w), h: px(css.height) ? num(css.height) : Math.round(m.h) }; return false; });
          if (bad) { this._note = ['The real size of some objects could not be read (is the card shown on the canvas?). Give them a position and size in px.']; this._build(); return; }
        }
        const rc = (c) => E[c.id] || R0[c.id] || { l: num(c.css.left), t: num(c.css.top), w: num(c.css.width), h: num(c.css.height) };
        const L = Math.min(...kids.map((c) => rc(c).l)), T = Math.min(...kids.map((c) => rc(c).t));
        const R = Math.max(...kids.map((c) => rc(c).l + rc(c).w)), B = Math.max(...kids.map((c) => rc(c).t + rc(c).h));
        o.css = o.css || {};
        const par = (this._find(o.id) || {}).parent;
        if (par && (par.group || {}).dir !== 'free') { if (quiet) return false; this._note = ['A page of Tabs (or an object in a row / column group) has no free position – it fills its area, so it cannot be fitted. Put the objects into a Group of their own, or arrange them inside the page.']; this._build(); return; }
        if (px(o.css.left) && px(o.css.top)) { o.css.left = (num(o.css.left) + L) + 'px'; o.css.top = (num(o.css.top) + T) + 'px'; }
        else if (gm) { /* the group itself has no px position – it gets the measured one */ const pm = par ? this._measId(par.id) : { x: 0, y: 0 }; if (pm) { o.css.left = Math.round(gm.x - pm.x + L) + 'px'; o.css.top = Math.round(gm.y - pm.y + T) + 'px'; } }
        kids.forEach((c) => { const r = rc(c); if (E[c.id]) { c.css.left = (num(c.css.left) - L) + 'px'; c.css.top = (num(c.css.top) - T) + 'px'; return; } /* a group with its own extent keeps its origin, it only moves by the shift of the new group origin */ if (R0[c.id]) { delete c.css.right; delete c.css.bottom; } c.css.left = (r.l - L) + 'px'; c.css.top = (r.t - T) + 'px'; });
        const same = L === 0 && T === 0 && num(o.css.width) === R - L && num(o.css.height) === B - T;
        o.css.width = (R - L) + 'px'; o.css.height = (B - T) + 'px';
        if (quiet) return !same;
        this._changed(); this._renderSide(); this._renderOverlay();
      }
      /* tabs: settings of the group with the layout "Tabs" */
      _tabsEntity(o) {
        const g = o.group = o.group || {};
        const setG = (k, v) => { if (v === '' || v == null || v === false) delete g[k]; else g[k] = v; this._changed(); this._updateStage(); };
        return (
this._txt('Entity (optional – input_select or select)', () => g.entity, (v) => setG('entity', v.trim()), { list: 'bcd-ent', ph: 'empty = the last choice is remembered in this browser', hint: 'When set, the tab follows the entity: each tab’s “Entity value” (default: its name) must equal an option of the entity, and switching a tab selects that option.' }));
      }
      /* the subsection "Tabs": name, icon and entity value of each tab (in the order of the layers list) */
      _tabsList(o) {
        const pages = (o.children || []).filter((c) => c && !c.hidden).reverse();
        const g = o.group = o.group || {}, B = g.bar = g.bar || {};
        const sel = (opts, cur, fn) => { const x = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: String(cur === undefined ? '' : cur) === v }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
        const setG = (k, v) => { if (v === '' || v == null || v === false) delete g[k]; else g[k] = v; this._changed(); this._updateStage(); };
        const setB = (k, v) => { if (v === '' || v == null || v === false && k !== 'show') delete B[k]; else B[k] = v; this._changed(); this._updateStage(); };
        const tabRow = (c) => {
          const t = () => c.tab = c.tab || {};
          const st = (k, v) => { const x = t(); if (v === '' || v == null) delete x[k]; else x[k] = v; if (!Object.keys(x).length) delete c.tab; this._changed(); this._updateStage(); };
          return h('div', { style: 'margin:6px 0;padding:6px;border:1px solid var(--divider-color,#8884);border-radius:8px' },
            h('div', { class: 'hint', style: 'margin:0 0 4px' }, c.name || c.id),
            h('div', { class: 'g3' },
              this._txt('Name', () => (c.tab || {}).name, (v) => st('name', v.trim()), { ph: c.name || c.id }),
              this._txt('Icon', () => (c.tab || {}).icon, (v) => st('icon', v.trim()), { ph: 'mdi:home' }),
              this._txt('Entity value', () => (c.tab || {}).value, (v) => st('value', v.trim()), { ph: 'only with an entity', hint: 'Only used when the Tabs object has an Entity (input_select / select): the option that shows this tab. Tabs switched by your own buttons or the tab strip do not need it.' })),
            this._chk('Hide the button (the tab still works, it just has no button)', () => !!(c.tab || {}).hide, (v) => st('hide', v ? true : '')));
        };
        const d = h('details', { class: 'acc', open: this._acc.tabs_list === undefined ? true : !!this._acc.tabs_list }, h('summary', {}, 'Tabs'),
          h('div', { class: 'accb' },
            h('div', { style: 'display:flex;flex-wrap:wrap;align-items:center;gap:2px 18px' },
              this._chk('Show the tab strip', () => B.show !== false, (v) => setB('show', v ? '' : false)),
              this._chk('Equal width / height of the tabs', () => !!B.fill, (v) => setB('fill', v ? true : '')),
              this._chk('Icons only', () => !!B.iconsOnly, (v) => setB('iconsOnly', v ? true : '')),
              this._chk('Scroll the strip when the buttons do not fit (arrows, drag, wheel)', () => !B.noscroll, (v) => setB('noscroll', v ? '' : true))),
            h('div', { class: 'g2' },
              this._row('Position', sel([['', 'Top'], ['bottom', 'Bottom'], ['left', 'Left'], ['right', 'Right']], B.pos || '', (v) => setB('pos', v))),
              this._row('Align', sel([['', 'Start'], ['center', 'Center'], ['end', 'End'], ['between', 'Space between']], B.align || '', (v) => setB('align', v)))),
            h('div', { class: 'g2' },
              this._row('Return to tab', sel([['', '(do not return)'], ...pages.map((c) => [c.id, (c.tab && c.tab.name) || c.name || c.id])], g.retTab, (v) => setG('retTab', v))),
              this._txt('… after (seconds)', () => g.retSec, (v) => setG('retSec', v.trim()), { spin: true, ph: '30', hint: 'Seconds after the last click into this Tabs object. Works on the dashboard, not in the editor.' })),
            this._row('Default tab', sel([['', '(the first)'], ...pages.map((c) => [c.id, (c.tab && c.tab.name) || c.name || c.id])], g.def, (v) => setG('def', v))),
            pages.length ? h('div', { class: 'hint', style: 'margin:0 0 4px' }, 'In the order of the layers list – name, icon (mdi:…) and the entity value of each tab:') : h('div', { class: 'hint' }, 'No tabs yet – every object you insert into this Tabs object becomes a tab.'), ...pages.map(tabRow),
            h('button', { class: 'tb', style: 'margin:6px 0', title: 'Imports a card from the library as a new tab, or into an existing tab – wrapped into its own group (grid or X / Y)', onclick: () => this._libDlg('mine', '', { kind: 'tab', o }) }, h('ha-icon', { icon: 'mdi:storefront-outline' }), 'Import from library…')));
        d.addEventListener('toggle', () => { this._acc.tabs_list = d.open; });
        return d;
      }
      _tabsForm(o) {
        const g = o.group = o.group || {}, B = g.bar = g.bar || {};
        const sel = (opts, cur, fn) => { const x = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: String(cur === undefined ? '' : cur) === v }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
        const setG = (k, v) => { if (v === '' || v == null || v === false) delete g[k]; else g[k] = v; this._changed(); this._updateStage(); };
        const setB = (k, v) => { if (v === '' || v == null || v === false && k !== 'show') delete B[k]; else B[k] = v; this._changed(); this._updateStage(); };
        const T = (label, k, ph, extra) => this._txt(label, () => B[k], (v) => setB(k, v.trim()), Object.assign({ ph }, extra || {}));
        const pages = (o.children || []).filter((c) => c && !c.hidden).reverse();
        return h('div', {},
          T('Gap between the tabs (px)', 'gap', '6', { spin: true }),
          h('div', { class: 'g2' }, T('Tab radius (px)', 'radius', '999', { spin: true }), T('Tab padding', 'pad', '6 14')),
          T('Icon size (px)', 'iconSize', '18', { spin: true }));
      }
      /* the sections "Colors" and "Font" of the tab strip */
      _tabsStyle(o, what) {
        const g = o.group = o.group || {}, B = g.bar = g.bar || {};
        const setB = (k, v) => { if (v === '' || v == null) delete B[k]; else B[k] = v; this._changed(); this._updateStage(); };
        const T = (label, k, ph, extra) => this._txt(label, () => B[k], (v) => setB(k, v.trim()), Object.assign({ ph }, extra || {}));
        if (what === 'anim') {
          const setG = (k, v) => { if (v === '' || v == null) delete g[k]; else g[k] = v; this._changed(); this._updateStage(); };
          const ax = h('select', {}, [['', 'Slide + fade'], ['fade', 'Fade'], ['zoom', 'Zoom + fade'], ['slidenf', 'Slide (no fade)'], ['zoomnf', 'Zoom (no fade)'], ['blur', 'Blur'], ['flipy', 'Flip (vertical axis)'], ['flipx', 'Flip (horizontal axis)'], ['none', 'None']].map(([v, l]) => h('option', { value: v, selected: (g.anim === 'slide' ? '' : g.anim || '') === v }, l)));
          ax.addEventListener('change', () => setG('anim', ax.value));
          return h('div', { class: 'g2' }, this._row('Animation', ax), this._txt('Duration (ms)', () => g.ms, (v) => setG('ms', v.trim()), { ph: g.anim === 'flipy' || g.anim === 'flipx' ? '500' : g.anim === 'slidenf' || g.anim === 'zoomnf' ? '400' : '300', spin: true }));
        }
        if (what === 'btn') {
          const mk = (k, opts, def) => { const x = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: (B[k] || def) === v }, l))); x.addEventListener('change', () => setB(k, x.value === def ? '' : x.value)); return x; };
          return h('div', {}, h('div', { class: 'g2' }, this._row('Alignment of the buttons', mk('btnAlign', [['start', 'left / top'], ['center', 'center'], ['end', 'right / bottom']], 'center')), this._row('Icon position', mk('iconPos', [['left', 'left of the name'], ['right', 'right of the name'], ['top', 'above the name'], ['bottom', 'below the name']], 'left'))), this._tabsForm(o));
        }
        if (what === 'font') {
          const wx = h('select', {}, [['', '(default)'], ['300', 'thin'], ['400', 'normal'], ['600', 'semi-bold'], ['700', 'bold'], ['900', 'extra bold']].map(([v, l]) => h('option', { value: v, selected: String(B.weight || '') === v }, l)));
          wx.addEventListener('change', () => setB('weight', wx.value));
          return h('div', { class: 'g3' }, T('Font', 'font', 'inherit'), T('Font size (px)', 'fontSize', '14', { spin: true }), this._row('Weight', wx));
        }
        const pre = (P) => new Proxy({}, { get: (t, k) => (typeof k === 'string' ? B[P + k] : undefined), set: (t, k, v) => { B[P + k] = v; return true; }, deleteProperty: (t, k) => { delete B[P + k]; return true; } });
        if (what === 'border') return h('div', {},
          h('div', { class: 'sec', style: 'margin:0 0 4px' }, 'Button border'), this._border({ css: B }) /* the keys border-width / -style / -color live directly in the strip settings */,
          h('div', { style: 'margin-top:12px' }, h('div', { class: 'sec', style: 'margin:0 0 4px' }, 'Active button border (empty = as the other buttons)'), this._border({ css: pre('a-') })));
        if (what === 'shadow') return h('div', {},
          this._shadow(o, { label: 'Button shadow (box-shadow)', get: () => B.shadow || '', set: (v) => setB('shadow', v) }),
          this._shadow(o, { label: 'Active button shadow (box-shadow)', get: () => B.activeShadow || '', set: (v) => setB('activeShadow', v) }));
        return h('div', {},
          this._row('Tab text color', this._colorBox(B.color || '', (v) => setB('color', v))),
          this._row('Active tab text color', this._colorBox(B.activeColor || '', (v) => setB('activeColor', v))),
          this._row('Tab background', this._colorBox(B.bg || '', (v) => setB('bg', v))),
          this._row('Active tab background', this._colorBox(B.activeBg || '', (v) => setB('activeBg', v))));
      }
      /* an object inside a Tabs group: its tab name / icon / value */
      _tabInfo(o) {
        const t = o.tab = o.tab || {};
        const set = (k, v) => { if (v === '' || v == null) delete t[k]; else t[k] = v; if (!Object.keys(t).length) delete o.tab; this._changed(); this._updateStage(); };
        return h('div', {},
          this._txt('Tab name', () => t.name, (v) => set('name', v.trim()), { ph: o.name || o.id, hint: 'Shown on the tab strip; empty = the name of the object. Also used by the action “Switch tab”.' }),
          this._txt('Tab icon (mdi:…)', () => t.icon, (v) => set('icon', v.trim()), { ph: 'mdi:home' }),
          this._txt('Entity value', () => t.value, (v) => set('value', v.trim()), { ph: 'empty = the tab name', hint: 'Only used when the Tabs object has an Entity (input_select / select): the option that shows this tab. Switching with your own buttons or the tab strip does not need it.' }),
          this._chk('Hide the button (the tab still works, it just has no button)', () => !!t.hide, (v) => set('hide', v ? true : '')));
      }
      /* “Lock this tab”: the tab is covered (normal / blurred / dark) with a PIN keypad on top until the right PIN is entered */
      _tabLockForm(o) {
        const L = (o.tab && o.tab.lock) || {}, rr = () => this._renderSide();
        const U = (k, v) => {
          const t = o.tab = o.tab || {}, l = t.lock = t.lock || {};
          if (v === '' || v == null || v === false) delete l[k]; else l[k] = v;
          if (!Object.keys(l).length) { delete t.lock; if (!Object.keys(t).length) delete o.tab; }
          this._changed();
        };
        const sel = (opts, cur, fn) => { const x = h('select', {}, opts.map(([v, l]) => h('option', { value: v, selected: (cur || '') === v }, l))); x.addEventListener('change', () => fn(x.value)); return x; };
        const N = (label, k, ph, hint) => this._txt(label, () => L[k], (v) => U(k, v.trim()), { ph, hint, spin: true });
        const cardPin = L.pin === 'card', cl = this._cfg.lock, cardHas = !!(cl && cl.hash), has = cardPin ? cardHas : !!L.hash;
        const pinRow = cardPin
          ? h('div', { class: 'hint' }, cardHas ? 'The PIN of the card lock is used (Card tab, section “Card lock”).' : 'The card lock has no PIN yet – set it in the Card tab, section “Card lock”, or use an own PIN for this tab.')
          : h('div', { class: 'inl', style: 'gap:8px;align-items:center;flex-wrap:wrap' },
            h('ha-icon', { icon: has ? 'mdi:lock-check' : 'mdi:lock-open-outline' }), h('span', {}, has ? 'A PIN is set.' : 'No PIN set – the lock is inactive.'),
            h('button', { class: 'tb', onclick: () => { const tmp = {}; this._pinDialog(tmp, () => { U('salt', tmp.salt); U('hash', tmp.hash); rr(); }, 'Tab lock PIN'); } }, has ? 'Change PIN…' : 'Set PIN…'),
            has ? h('button', { class: 'tb danger', onclick: () => { U('hash', ''); U('salt', ''); rr(); } }, 'Remove PIN') : null);
        const view = L.view || 'blur', relock = L.relock || 'leave';
        return h('div', {},
          h('div', { class: 'hint' }, 'You can still switch to the tab, but its content is covered and a keypad appears on top in the middle; the right PIN uncovers it. It protects against accidental or childish touches – it is not real security (the same entities can be controlled elsewhere). It does not run in this designer (the tab is always visible here) – test it on the dashboard.'),
          this._chk('Lock this tab', () => !!L.on, (v) => { U('on', v ? true : ''); rr(); }),
          this._row('PIN', sel([['', 'Own PIN for this tab'], ['card', 'The PIN of the card lock']], L.pin || '', (v) => { U('pin', v); rr(); })),
          pinRow,
          this._row('Keypad', sel([['', 'Built-in keypad'], ['pin', 'My own keypad (objects with the “PIN keypad” role)']], L.kb || '', (v) => { U('kb', v); rr(); }),
            h('div', { class: 'hint' }, L.kb === 'pin' ? 'The same objects as for the card lock are used: open an object (or a Group with a whole keypad) – section “Card lock role” – “PIN keypad”. Without such objects the built-in keypad is shown.' : 'The look of the built-in keypad is set in the Card tab, section “Card lock” → “Built-in keypad design”.')),
          this._row('Blur / darken', sel([['', 'Tab content only (background stays sharp)'], ['all', 'Whole area under the keypad (incl. background)']], L.apply || '', (v) => { U('apply', v); rr(); })),
          this._row('Tab before it is unlocked', sel([['none', 'Normal (only the keypad on top)'], ['blur', 'Blurred'], ['dim', 'Darkened / brightened'], ['blurdim', 'Blurred and darkened']], view, (v) => { U('view', v === 'blur' ? '' : v); rr(); })),
          view === 'none' ? null : h('div', {},
            h('div', { class: 'g2' }, view === 'dim' ? null : N('Blur (px)', 'blur', '8', '0 = no blur.'), view === 'blur' ? null : N('Brightness (%)', 'bright', '60', 'Below 100 darkens, above 100 brightens. 100 = unchanged.')),
            this._row('Tint (optional)', this._colorBox(L.tint || '', (v) => U('tint', v.trim())))),
          h('div', { style: 'display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;align-items:end' },
            this._row('Vertical', sel([['top', 'Top'], ['middle', 'Middle'], ['bottom', 'Bottom']], L.vpos || 'top', (v) => { U('vpos', v === 'top' ? '' : v); })),
            this._row('Horizontal', sel([['left', 'Left'], ['center', 'Center'], ['right', 'Right']], L.hpos || 'center', (v) => { U('hpos', v === 'center' ? '' : v); })),
            N('Shift X (px)', 'ox', '0'), N('Shift Y (px)', 'oy', '0')),
          h('div', { class: 'hint' }, 'Keypad position. Shift X moves it to the right, Shift Y down (negative = left / up).'),
          this._row('Lock again', sel([['leave', 'When the tab is left'], ['time', 'After some seconds without touch'], ['never', 'Only after the page is reloaded']], relock, (v) => { U('relock', v === 'leave' ? '' : v); rr(); })),
          relock === 'time' ? N('Seconds without touch', 'secs', '60') : null,
          h('div', { class: 'g3' }, N('PIN length (auto-confirm)', 'length', 'with the ✓ key', 'E.g. 4 – checked as soon as the 4th digit is entered.'), N('Wrong tries before a pause', 'tries', '5', '0 = never pause.'), N('Pause (seconds)', 'pause', '30')));
      }
      /* the transition used when switching TO this tab (empty = the animation of the Tabs group) */
      _tabAnimForm(o, grp) {
        const t = o.tab = o.tab || {}, G = (grp && grp.group) || {};
        const set = (k, v) => { if (v === '' || v == null) delete t[k]; else t[k] = v; if (!Object.keys(t).length) delete o.tab; this._changed(); this._updateStage(); };
        const ax = h('select', {}, [['', '(as the Tabs group)'], ['slide', 'Slide + fade'], ['fade', 'Fade'], ['zoom', 'Zoom + fade'], ['slidenf', 'Slide (no fade)'], ['zoomnf', 'Zoom (no fade)'], ['blur', 'Blur'], ['flipy', 'Flip (vertical axis)'], ['flipx', 'Flip (horizontal axis)'], ['none', 'None']].map(([v, l]) => h('option', { value: v, selected: (t.anim || '') === v }, l)));
        ax.addEventListener('change', () => { set('anim', ax.value); this._renderSide(); });
        return h('div', {}, h('div', { class: 'g2' }, this._row('Animation when switching to this tab', ax), this._txt('Duration (ms)', () => t.ms, (v) => set('ms', v.trim() === '' ? '' : Number(v.trim())), { ph: ['flipy', 'flipx'].includes(t.anim || G.anim) ? '500' : ['slidenf', 'zoomnf'].includes(t.anim || G.anim) ? '400' : (G.ms !== undefined && !t.anim ? String(G.ms) : '300'), spin: true })),
          this._chk('Use this animation also when leaving this tab', () => !!t.leave, (v) => set('leave', v ? true : '')),
          this._chk('Invert when leaving this tab', () => !!t.inv, (v) => set('inv', v ? true : '')),
          h('div', { class: 'hint' }, 'The type of the transition is chosen by the tab that is being opened (empty = the animation set in the Tabs group); with “Use this animation also when leaving this tab” the tab that is left chooses it instead. “Invert” reverses the movement when you switch away from this tab: zoom goes in instead of out, slide and flip go the other way; fade and blur stay the same.'));
      }
      /* the selected object (or a parent of it) lies on a page that is not visible → show that page (not remembered) */
      _tabReveal(o) {
        let cur = o, f = this._find(o.id), g = 0, sw = false;
        while (f && f.parent && g++ < 20) { const p = f.parent; if (p.kind === 'group' && (p.group || {}).dir === 'tabs') { const st = tabLoad(p.id); if (st.id !== cur.id) { tabSet({ oid: p.id, ids: [], entity: '' }, cur.id, null, false); sw = true; } } cur = p; f = this._find(p.id); }
        /* the tab was switched: the canvas frames are measured again once the preview has drawn it (in the next frames) */
        if (sw) [0, 60, 250].forEach((d) => setTimeout(() => { try { this._renderOverlay(); } catch (e) { /* */ } }, d));
      }
      /* "Generate grid from the current layout": a window with the tolerance and a before / after preview; Apply writes the grid.
       * list = the objects (the card's or the children of a Free group), par = the group (null = the card) */
      /* the generator window: an error is shown in a plain overlay (so a silent failure never looks like “the button does nothing”) */
      _genGridDlg(list, par) {
        /* the positions are measured on the canvas of the Design view – from another view (e.g. Card) it is opened first */
        if ((!this._stage || !this._stage.isConnected || this._mode !== 'design') && !this._gdRetry) {
          this._gdRetry = true; this._mode = 'design'; this._build();
          setTimeout(() => { this._gdRetry = false; this._genGridDlg(list, par); }, 900); return;
        }
        try { this._genGridDlg0(list, par); } catch (e) { this._genGridErr(e); }
      }
      _genGridErr(e) {
        const ov = h('div', { style: 'position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center' },
          h('div', { style: 'max-width:min(640px,92vw);background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);border-radius:12px;padding:16px;box-shadow:0 10px 40px rgba(0,0,0,.45);font-size:13px' },
            h('b', {}, 'The grid generator failed'), h('div', { style: 'margin:8px 0;white-space:pre-wrap;word-break:break-word' }, String(e && e.message || e) + '\n' + String((e && e.stack) || '').split('\n').slice(1, 4).join('\n')),
            h('div', { style: 'text-align:right' }, h('button', { class: 'tb', onclick: () => ov.remove() }, 'Close'))));
        this.shadowRoot.append(ov);
      }
      _genGridDlg0(list, par) {
        const GD = window.McdGridDesigner;
        if (!GD || !GD.generate) {
          if (window.__mcdGdLoad && !window.__mcdGdFail && !this._gdTry) { this._gdTry = true; window.__mcdGdLoad().then(() => { this._gdTry = false; this._genGridDlg(list, par); }, () => { this._gdTry = false; try { throw new Error('The file magic-cards-grid.js could not be loaded (check that it is in the same folder as magic-cards.js).'); } catch (e) { this._genGridErr(e); } }); return; }
          throw new Error('The grid designer file (magic-cards-grid.js) is not loaded – open the Grid designer once (Card tab → Grid) and try again.');
        }
        let W = 0, H = 0, ox = 0, oy = 0;
        if (par) { const pm = this._measId(par.id); if (!pm) throw new Error('The group is not shown on the canvas, so its size could not be read. Open the tab / page the group is on.'); W = pm.w; H = pm.h; ox = pm.x; oy = pm.y; }
        else { const sr = this._stage && this._stage.getBoundingClientRect(), z = this._zoom || 1; if (!sr) throw new Error('The canvas is not available.'); W = sr.width / z; H = sr.height / z; }
        const items = [], pre = [];
        list.forEach((o) => {
          if (o.hidden) { pre.push({ id: o.id, why: 'hidden' }); return; }
          const m = this._measId(o.id); if (!m) { pre.push({ id: o.id, why: 'not shown on the canvas' }); return; }
          if (m.w < 1 || m.h < 1) { pre.push({ id: o.id, why: (o.children || []).length ? 'a container without a size of its own, e.g. a group of tabs – open a group inside it and use the button in that group\'s settings' : 'it has no size' }); return; }
          items.push({ id: o.id, x: m.x - ox, y: m.y - oy, w: m.w, h: m.h });
        });
        items.forEach((r) => { W = Math.max(W, r.x + r.w); H = Math.max(H, r.y + r.h); });
        let tol = 4, unit = 'px', res = null;
        const sc = Math.min(1, 420 / Math.max(60, W)), PW = Math.round(W * sc), PH = Math.round(H * sc);
        const box = (r, st) => h('div', { title: r.id, style: `position:absolute;left:${Math.round(r.x * sc)}px;top:${Math.round(r.y * sc)}px;width:${Math.max(2, Math.round(r.w * sc))}px;height:${Math.max(2, Math.round(r.h * sc))}px;box-sizing:border-box;overflow:hidden;font-size:10px;line-height:1.1;padding:1px 2px;border:1px ${st.dash ? 'dashed' : 'solid'} ${st.col};background:${st.bg};color:var(--primary-text-color,#212121)` }, r.id);
        const pane = (title, kids) => h('div', { style: 'flex:1;min-width:0' }, h('div', { style: 'font-size:12px;margin:0 0 4px;color:var(--secondary-text-color,#727272)' }, title), h('div', { style: `position:relative;width:${PW}px;height:${PH}px;border:1px solid var(--divider-color,#bbb);border-radius:6px;background:var(--secondary-background-color,#f5f5f5);overflow:hidden` }, ...kids));
        const info = h('div', { style: 'font-size:13px;line-height:1.5' });
        const view = h('div', { style: 'display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start' });
        const apply = h('button', { style: 'font:inherit;padding:8px 16px;border:0;border-radius:8px;cursor:pointer;background:var(--primary-color,#03a9f4);color:#fff' }, 'Apply');
        const draw = () => {
          res = GD.generate(items, { tol, unit, W, H });
          const fails = [...pre, ...res.failed], fset = new Set(fails.map((x) => x.id));
          const before = items.map((r) => box(r, fset.has(r.id) ? { col: '#db4437', bg: 'rgba(219,68,55,.12)', dash: true } : { col: '#03a9f4', bg: 'rgba(3,169,244,.15)' }));
          const lines = [...res.bx.map((x) => h('div', { style: `position:absolute;left:${Math.round(x * sc)}px;top:0;bottom:0;border-left:1px dotted rgba(120,120,120,.6)` })), ...res.by.map((y) => h('div', { style: `position:absolute;top:${Math.round(y * sc)}px;left:0;right:0;border-top:1px dotted rgba(120,120,120,.6)` }))];
          const after = res.placed.map((r) => box(r, (r.dx || r.dy || r.dw || r.dh) ? { col: '#ff9800', bg: 'rgba(255,152,0,.18)' } : { col: '#4caf50', bg: 'rgba(76,175,80,.16)' }));
          const keep = items.filter((r) => fset.has(r.id)).map((r) => box(r, { col: '#db4437', bg: 'rgba(219,68,55,.12)', dash: true }));
          view.replaceChildren(pane('Before (X / Y)', before), pane('After (grid)', [...lines, ...after, ...keep]));
          const moved = res.placed.filter((r) => r.dx || r.dy || r.dw || r.dh);
          info.replaceChildren(...[
            h('div', null, `${res.cols} columns × ${res.rowsN} rows, ${res.placed.length} object${res.placed.length === 1 ? '' : 's'} in the grid.` + (res.cols > 12 || res.rowsN > 12 ? ' That is a lot of tracks – increase the tolerance.' : '')),
            fails.length ? h('div', { style: 'color:var(--error-color,#db4437)' }, 'Stay outside the grid (absolute, above it): ' + fails.map((x) => x.id + ' (' + x.why + ')').join(', ') + '.') : null,
            moved.length ? h('div', { style: 'color:#b26a00' }, 'Moved or resized by the merging of the edges: ' + moved.map((r) => r.id + ' (' + [r.dx && 'x ' + (r.dx > 0 ? '+' : '') + r.dx, r.dy && 'y ' + (r.dy > 0 ? '+' : '') + r.dy, r.dw && 'w ' + (r.dw > 0 ? '+' : '') + r.dw, r.dh && 'h ' + (r.dh > 0 ? '+' : '') + r.dh].filter(Boolean).join(', ') + ' px)').join(', ') + '.') : null,
            !res.placed.length ? h('div', null, 'Nothing can be placed into a grid.') : null].filter(Boolean));
          apply.disabled = !res.placed.length; apply.style.opacity = res.placed.length ? '1' : '.5';
        };
        const dlg = document.createElement('dialog');
        dlg.setAttribute('style', 'padding:0;border:0;margin:auto;width:min(1000px,96vw);max-height:92vh;overflow:hidden;border-radius:14px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);box-shadow:0 10px 40px rgba(0,0,0,.45);font-family:var(--paper-font-body1_-_font-family,Roboto,sans-serif)');
        let ovl = null; /* in half / full screen the window is a plain overlay (a modal dialog inside the top-layer editor could stay hidden) */
        const close = () => { try { dlg.close(); } catch (e) { /* */ } dlg.remove(); if (ovl) { ovl.remove(); ovl = null; } };
        const tolIn = h('input', { type: 'number', min: '0', max: '60', step: '1', value: String(tol), style: 'width:70px;font:inherit;padding:6px 8px;border:1px solid var(--divider-color,#ccc);border-radius:8px;background:transparent;color:inherit', oninput: (e) => { tol = Math.max(0, Math.min(60, parseFloat(e.target.value) || 0)); draw(); } });
        const unSel = h('select', { style: 'font:inherit;padding:6px 8px;border:1px solid var(--divider-color,#ccc);border-radius:8px;background:transparent;color:inherit', onchange: (e) => { unit = e.target.value; draw(); } },
          h('option', { value: 'px' }, 'px – fixed size, the look does not change'), h('option', { value: 'fr' }, 'fr – proportional, the columns and rows share the space'));
        apply.addEventListener('click', () => {
          const px = (v) => /^-?\d+(\.\d+)?px$/.test(String(v || '').trim());
          const g = { columns: res.columns, rows: res.rows, areas: res.areas };
          const placed = new Map(res.placed.map((r) => [r.id, r]));
          list.forEach((o) => {
            o.css = o.css || {}; const r = placed.get(o.id);
            if (r) {
              ['left', 'top', 'right', 'bottom'].forEach((k) => { delete o.css[k]; }); delete o.abs;
              if (px(o.css.width)) o.css.width = r.w + 'px'; if (px(o.css.height)) o.css.height = r.h + 'px';
            } else {
              const it = items.find((x) => x.id === o.id); o.abs = true;
              if (it) { if (o.css.left == null && o.css.right == null) o.css.left = Math.round(it.x) + 'px'; if (o.css.top == null && o.css.bottom == null) o.css.top = Math.round(it.y) + 'px'; }
            }
          });
          if (par) { par.group = par.group || {}; par.group.dir = 'grid'; par.group.grid = g; } else this._cfg.grid = g;
          close(); this._changed(); this._build();
        });
        const hdr = h('div', { style: 'display:flex;align-items:center;gap:10px;padding:10px 16px;border-bottom:1px solid var(--divider-color,#e0e0e0)' }, h('ha-icon', { icon: 'mdi:table-large' }), h('b', { style: 'font-size:16px;font-weight:500;flex:1' }, 'Generate grid from the current layout'),
          h('button', { style: 'font:inherit;padding:8px 16px;border:1px solid var(--divider-color,#ccc);border-radius:8px;cursor:pointer;background:transparent;color:var(--primary-text-color,#212121)', onclick: close }, 'Cancel'), apply);
        const ctl = h('div', { style: 'display:flex;gap:16px;flex-wrap:wrap;align-items:flex-end;margin:0 0 12px' },
          h('label', { style: 'display:flex;flex-direction:column;font-size:12px;gap:2px' }, 'Tolerance – edges closer than this (px) are merged', tolIn),
          h('label', { style: 'display:flex;flex-direction:column;font-size:12px;gap:2px;flex:1;min-width:220px' }, 'Columns and rows in', unSel));
        dlg.append(h('div', { style: 'display:flex;flex-direction:column;max-height:92vh' }, hdr, h('div', { style: 'overflow:auto;padding:12px 16px' }, ctl, view, h('div', { style: 'margin-top:12px' }, info),
          h('div', { class: 'hint', style: 'margin-top:8px;font-size:12px;color:var(--secondary-text-color,#727272)' }, 'Blue = in the grid unchanged, orange = moved or resized by merging the edges, red dashed = stays outside the grid (an object that holds other objects, e.g. a background, or one that overlaps another). Nothing is changed until you press Apply.'))));
        dlg.addEventListener('cancel', (e) => { e.preventDefault(); e.stopPropagation(); close(); });
        dlg.addEventListener('keydown', (e) => e.stopPropagation());
        dlg.addEventListener('mousedown', (e) => { if (e.target === dlg) close(); });
        if (this._isFs()) {
          ovl = h('div', { style: 'position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:2vh 2vw;box-sizing:border-box' });
          dlg.setAttribute('open', ''); dlg.style.position = 'relative'; dlg.style.inset = 'auto'; dlg.style.margin = '0';
          ovl.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); close(); } });
          ovl.addEventListener('mousedown', (e) => { if (e.target === ovl) close(); });
          ovl.append(dlg); this.shadowRoot.append(ovl); draw(); try { dlg.focus(); } catch (e) { /* */ } return;
        }
        this.shadowRoot.append(dlg); draw();
        if (typeof dlg.showModal === 'function') dlg.showModal(); else { dlg.setAttribute('open', ''); dlg.style.position = 'fixed'; dlg.style.zIndex = '2147483647'; dlg.style.inset = '3vh 0 auto 0'; }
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
        if (!on && !stG && c.objects && c.objects.length) out.push(h('button', { class: 'tb', style: 'margin:6px 0', title: 'Builds the grid from where the objects lie now – you see a before / after preview first', onclick: () => this._genGridDlg(c.objects, null) }, h('ha-icon', { icon: 'mdi:table-large' }), 'Generate grid from the current layout'));
        if (on) out.push(...this._gridBody(c, stG || c.grid));
        return h('div', { class: 'sec2' }, ...out);
      }
      /* the grid editor part (areas text, columns, rows, the Grid designer button) shared by the card and a Grid group; c = { objects } (the list the areas refer to), g = the grid object */
      _gridBody(c, g) {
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
        return [h('div', { class: 'sec', style: 'margin-top:8px' }, 'Grid designer'), dbtn];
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
          const cpC = h('button', { class: 'tb', title: 'Copy this whole state (condition and card look)', style: 'padding:2px 6px', onclick: stop(() => { clip.set('cst', { def: clone({ name: d.name, cond: d.cond }), look: clone((c.states && c.states[d.id]) || null) }); this._build(); }) }, h('ha-icon', { icon: 'mdi:content-copy' }));
          const psC = h('button', { class: 'tb', title: 'Paste the copied card look INTO this state (its condition stays)', style: 'padding:2px 6px', disabled: !clip.get('cst'), onclick: stop(() => {
            const src = clip.get('cst'); if (!src) return;
            if (src.look) { c.states = c.states || {}; c.states[d.id] = clone(src.look); } else if (c.states) { delete c.states[d.id]; if (!Object.keys(c.states).length) delete c.states; }
            this._changed(); this._build();
          }) }, h('ha-icon', { icon: 'mdi:content-paste' }));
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
            h('summary', { style: 'display:flex;align-items:center;gap:6px;cursor:pointer' }, sum, cpC, psC, mv(-1, 'mdi:arrow-up', 'Move up (higher states take precedence)'), mv(1, 'mdi:arrow-down', 'Move down'), del), body);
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
        const cc = clip.get('cst');
        if (!only) box.append(h('button', { class: 'tb', style: 'margin-left:6px', disabled: !cc, title: cc ? 'Add the copied state as a new state at the end of the list' : 'Copy a state first (copy icon in the state header)', onclick: () => {
          const src = clip.get('cst'); if (!src) return;
          const ids = new Set(defs.map((x) => x.id)); let n = 1; while (ids.has('st_' + n)) n++;
          const id = 'st_' + n; (c.state_defs = c.state_defs || []).push(Object.assign({ id }, clone(src.def)));
          if (src.look) { c.states = c.states || {}; c.states[id] = clone(src.look); }
          this._cstOpen.add(id); this._cst = id; this._changed(); this._build();
        } }, h('ha-icon', { icon: 'mdi:content-paste' }), 'Paste state'));
        return box;
      }
    }
    if (!customElements.get('magic-cards-editor')) customElements.define('magic-cards-editor', ButtonCardDesignerEditor);
