/* magic-cards-help (v2026.12.384) – guide for Magic Cards
 * Loaded by the magic-cards editor only when the help is opened (it does not slow the dashboard down).
 * The same content is the source of the web manual (docs/).
 *
 * window.MagicCardsHelp = {
 *   version,
 *   topics:   [{ id, title, group, html, kinds? }]   – help chapters (html is simple HTML)
 *   examples: [{ id, name, desc, icon, config }]      – ready-made cards; entities are placeholders (e.g. light.example)
 * }
 * Placeholder entities end with ".example" – the editor offers to swap them for real entities of the same domain.
 * Note: the Examples tab of the library is switched off in this version (EXAMPLES_ENABLED in magic-cards-library.js);
 * the examples stay here so that it can be turned on again.
 */
(() => {
  const VERSION = '2026.12.384';

  /* ───────────── helpers for the examples ───────────── */
  const flexC = { display: 'flex', 'align-items': 'center', 'justify-content': 'center' };
  const flexL = { display: 'flex', 'align-items': 'center', 'justify-content': 'flex-start' };
  const txt = (id, name, text, css) => ({ id, name, kind: 'text', text, css: Object.assign({ color: 'rgba(255, 255, 255, 1)', 'font-size': '16px', 'font-weight': '600' }, flexL, css) });
  const ico = (id, name, icon, css, extra) => Object.assign({ id, name, kind: 'icon', icon, css: Object.assign({ color: 'rgba(255, 255, 255, 1)' }, flexC, css) }, extra || {});
  const box = (id, name, css, extra) => Object.assign({ id, name, kind: 'box', css }, extra || {});
  const pa = (svc, data) => Object.assign({ action: 'perform-action', perform_action: svc }, data ? { data } : {});

  const EXAMPLES = [
    /* ═════ 1. light ═════ */
    {
      id: 'light', name: 'Light with brightness', icon: 'mdi:lightbulb',
      desc: 'The icon toggles the light, the slider changes the brightness. The icon and background color change according to the state.',
      config: {
        type: 'custom:magic-cards', entity: 'light.example', width: 320, height: 150,
        css: { background: 'linear-gradient(135deg, rgba(40, 40, 60, 1), rgba(25, 25, 38, 1))', 'border-radius': '24px', 'box-shadow': '0px 8px 24px 0px rgba(0,0,0,0.35)' },
        objects: [
          box('bulbbg', 'Icon circle', { left: '18px', top: '18px', width: '56px', height: '56px', 'border-radius': '50%',
            background: "[[[ return entity && entity.state === 'on' ? 'rgba(255, 193, 7, 0.25)' : 'rgba(255, 255, 255, 0.08)' ]]]" }),
          ico('bulb', 'Icon', 'mdi:lightbulb', { left: '18px', top: '18px', width: '56px', height: '56px', '--mdc-icon-size': '30px',
            color: "[[[ return entity && entity.state === 'on' ? 'rgba(255, 193, 7, 1)' : 'rgba(255, 255, 255, 0.5)' ]]]" }, { tap_action: { action: 'toggle' } }),
          txt('name', 'Name', '[[[ return entity ? (entity.attributes.friendly_name || entity.entity_id) : "Light" ]]]', { left: '90px', top: '20px', width: '210px', height: '26px', 'font-size': '18px' }),
          txt('state', 'Stav', "[[[ if (!entity) return ''; return entity.state === 'on' ? 'On · ' + Math.round((entity.attributes.brightness || 0) / 2.55) + ' %' : 'Off' ]]]",
            { left: '90px', top: '46px', width: '210px', height: '22px', 'font-size': '13px', 'font-weight': '400', color: 'rgba(255, 255, 255, 0.6)' }),
          { id: 'brightness', name: 'Brightness', kind: 'slider', css: { left: '18px', top: '92px', width: '284px', height: '40px' },
            slider: { mode: 'brightness', track: 'rgba(255, 255, 255, 0.1)', progress: 'linear-gradient(90deg, rgba(255, 160, 0, 1), rgba(255, 213, 79, 1))', radius: '20px', thumbW: '0px',
              texts: [{ text: '{value}', size: '14px', weight: '600', color: '#ffffff' }] } },
        ],
      },
    },
    /* ═════ 2. player ═════ */
    {
      id: 'player', name: 'Media player', icon: 'mdi:music',
      desc: 'Album art, track and artist, control buttons and volume.',
      config: {
        type: 'custom:magic-cards', entity: 'media_player.example', width: 340, height: 190,
        css: { background: 'rgba(28, 28, 40, 1)', 'border-radius': '24px', overflow: 'hidden' },
        objects: [
          { id: 'cover', name: 'Obal', kind: 'image', src: "[[[ return (entity && entity.attributes.entity_picture) || '' ]]]", fit: 'cover',
            css: { left: '16px', top: '16px', width: '96px', height: '96px', 'border-radius': '16px', background: 'rgba(255, 255, 255, 0.08)' } },
          txt('title', 'Skladba', "[[[ return (entity && entity.attributes.media_title) || 'Nothing playing' ]]]",
            { left: '126px', top: '22px', width: '200px', height: '26px', 'font-size': '17px', 'white-space': 'nowrap', overflow: 'hidden', 'text-overflow': 'ellipsis', display: 'block', 'line-height': '26px', 'text-align': 'left' }),
          txt('artist', 'Interpret', "[[[ return (entity && entity.attributes.media_artist) || '' ]]]",
            { left: '126px', top: '48px', width: '200px', height: '22px', 'font-size': '13px', 'font-weight': '400', color: 'rgba(255, 255, 255, 0.6)' }),
          { id: 'ctrl', name: 'Control', kind: 'buttons', css: { left: '126px', top: '74px', width: '200px', height: '40px' },
            buttons: { gap: '6px', fill: true, items: [
              { id: 'b1', icon: 'mdi:skip-previous', icon_color: 'rgba(255, 255, 255, 0.9)', css: { background: 'rgba(255, 255, 255, 0.08)', 'border-radius': '12px' }, tap_action: pa('media_player.media_previous_track') },
              { id: 'b2', icon: 'mdi:play-pause', icon_color: 'rgba(28, 28, 40, 1)', css: { background: 'rgba(255, 255, 255, 0.9)', 'border-radius': '12px' }, tap_action: pa('media_player.media_play_pause') },
              { id: 'b3', icon: 'mdi:skip-next', icon_color: 'rgba(255, 255, 255, 0.9)', css: { background: 'rgba(255, 255, 255, 0.08)', 'border-radius': '12px' }, tap_action: pa('media_player.media_next_track') },
            ] } },
          ico('vol_i', 'Volume icon', 'mdi:volume-high', { left: '16px', top: '134px', width: '32px', height: '36px', '--mdc-icon-size': '22px', color: 'rgba(255, 255, 255, 0.7)' }),
          { id: 'vol', name: 'Volume', kind: 'slider', css: { left: '54px', top: '138px', width: '270px', height: '28px' },
            slider: { mode: 'volume', track: 'rgba(255, 255, 255, 0.12)', progress: 'rgba(255, 255, 255, 0.85)', radius: '14px' } },
        ],
      },
    },
    /* ═════ 3. thermostat ═════ */
    {
      id: 'thermostat', name: 'Termostat', icon: 'mdi:thermostat',
      desc: 'Gauge of the current temperature with color bands, target temperature and − / + buttons.',
      config: {
        type: 'custom:magic-cards', entity: 'climate.example', width: 300, height: 260,
        css: { background: 'linear-gradient(160deg, rgba(38, 50, 72, 1), rgba(22, 28, 40, 1))', 'border-radius': '28px' },
        objects: [
          txt('name', 'Name', '[[[ return entity ? (entity.attributes.friendly_name || entity.entity_id) : "Termostat" ]]]',
            { left: '20px', top: '14px', width: '260px', height: '26px', 'justify-content': 'center' }),
          { id: 'gauge', name: 'Temperature', kind: 'gauge', css: { left: '40px', top: '44px', width: '220px', height: '150px', color: 'rgba(255, 255, 255, 1)' },
            gauge: { attr: 'current_temperature', min: '10', max: '30', unit: ' °C', dec: '1', width: '14',
              bands: [{ to: '19', color: 'rgba(66, 165, 245, 1)' }, { from: '19', to: '24', color: 'rgba(102, 187, 106, 1)' }, { from: '24', color: 'rgba(239, 83, 80, 1)' }] } },
          { id: 'minus', name: 'Minus', kind: 'buttons', css: { left: '24px', top: '200px', width: '64px', height: '44px' },
            buttons: { fill: true, items: [{ id: 'm', icon: 'mdi:minus', icon_color: 'rgba(255, 255, 255, 1)', css: { background: 'rgba(255, 255, 255, 0.1)', 'border-radius': '14px' },
              tap_action: pa('climate.set_temperature', { temperature: '[[[ return (Number(entity.attributes.temperature) || 20) - 0.5 ]]]' }) }] } },
          txt('target', 'Target temperature', "[[[ return entity && entity.attributes.temperature != null ? entity.attributes.temperature + ' °C' : '–' ]]]",
            { left: '96px', top: '200px', width: '108px', height: '44px', 'font-size': '20px', 'justify-content': 'center' }),
          { id: 'plus', name: 'Plus', kind: 'buttons', css: { left: '212px', top: '200px', width: '64px', height: '44px' },
            buttons: { fill: true, items: [{ id: 'p', icon: 'mdi:plus', icon_color: 'rgba(255, 255, 255, 1)', css: { background: 'rgba(255, 255, 255, 0.1)', 'border-radius': '14px' },
              tap_action: pa('climate.set_temperature', { temperature: '[[[ return (Number(entity.attributes.temperature) || 20) + 0.5 ]]]' }) }] } },
        ],
      },
    },
    /* ═════ 4. sensor with a graph ═════ */
    {
      id: 'sensor', name: 'Sensor with a graph', icon: 'mdi:chart-areaspline',
      desc: 'A large sensor value and a graph of its history for the last 24 hours.',
      config: {
        type: 'custom:magic-cards', entity: 'sensor.example', width: 320, height: 170,
        css: { background: 'rgba(24, 30, 36, 1)', 'border-radius': '22px', overflow: 'hidden' },
        objects: [
          ico('ic', 'Icon', 'mdi:thermometer', { left: '16px', top: '16px', width: '32px', height: '32px', color: 'rgba(77, 208, 225, 1)' }),
          txt('name', 'Name', '[[[ return entity ? (entity.attributes.friendly_name || entity.entity_id) : "Sensor" ]]]',
            { left: '54px', top: '18px', width: '250px', height: '28px', 'font-size': '15px', 'font-weight': '500', color: 'rgba(255, 255, 255, 0.75)' }),
          txt('val', 'Hodnota', "[[[ return entity ? entity.state + ' ' + (entity.attributes.unit_of_measurement || '') : '–' ]]]",
            { left: '16px', top: '50px', width: '290px', height: '40px', 'font-size': '30px', 'font-weight': '700' }),
          { id: 'graf', name: 'Graph', kind: 'graph', css: { left: '0px', top: '96px', width: '320px', height: '74px', background: 'transparent' },
            graph: { hours: '24', line: 'rgba(77, 208, 225, 1)', fill: 'rgba(77, 208, 225, 0.18)', lw: '2', hover: true } },
        ],
      },
    },
    /* ═════ 5. card with views ═════ */
    {
      id: 'views', name: 'Card with views', icon: 'mdi:view-carousel',
      desc: 'Two views in one card – switched with the dots at the bottom or by swiping. The second view has its own background.',
      config: {
        type: 'custom:magic-cards', width: 320, height: 160, view_anim: 'slide',
        css: { background: 'linear-gradient(135deg, rgba(94, 53, 177, 1), rgba(57, 73, 171, 1))', 'border-radius': '24px' },
        views: [{ id: 'main', name: 'Overview', icon: 'mdi:home' }, { id: 'v2', name: 'Detail', icon: 'mdi:information', css: { background: 'linear-gradient(135deg, rgba(0, 121, 107, 1), rgba(0, 151, 167, 1))' } }],
        objects: [
          txt('t1', 'Heading 1', 'First view', { left: '20px', top: '20px', width: '280px', height: '30px', 'font-size': '20px' }),
          txt('d1', 'Label 1', 'Swipe left or click the dot →', { left: '20px', top: '56px', width: '280px', height: '24px', 'font-size': '13px', 'font-weight': '400', color: 'rgba(255, 255, 255, 0.75)' }),
          Object.assign(txt('t2', 'Heading 2', 'Second view', { left: '20px', top: '20px', width: '280px', height: '30px', 'font-size': '20px' }), { view: 'v2' }),
          Object.assign(ico('back', 'Back', 'mdi:arrow-left', { left: '268px', top: '16px', width: '36px', height: '36px', 'border-radius': '50%', background: 'rgba(255, 255, 255, 0.15)' },
            { tap_action: { action: 'magic-page', page: 'main' } }), { view: 'v2' }),
          { id: 'pager', name: 'View switcher', kind: 'pager', view: '*', pager: { style: 'dots' }, css: { left: '100px', top: '128px', width: '120px', height: '20px' } },
        ],
      },
    },
    /* ═════ 6. popup card ═════ */
    {
      id: 'popup', name: 'Popup card', icon: 'mdi:card-multiple-outline',
      desc: 'A card marked as a popup: it is hidden on the dashboard and opened by the “Open popup” action. The window settings are directly in the card.',
      config: {
        type: 'custom:magic-cards', popup: true, popup_name: 'Popup example', entity: 'light.example', width: 300, height: 180,
        css: { background: 'rgba(30, 30, 46, 1)', 'border-radius': '24px' },
        objects: [
          txt('name', 'Name', '[[[ return entity ? (entity.attributes.friendly_name || entity.entity_id) : "Detail" ]]]', { left: '20px', top: '18px', width: '260px', height: '28px', 'font-size': '18px' }),
          ico('big', 'Large icon', 'mdi:lightbulb-on', { left: '110px', top: '56px', width: '80px', height: '80px', '--mdc-icon-size': '56px',
            color: "[[[ return entity && entity.state === 'on' ? 'rgba(255, 193, 7, 1)' : 'rgba(255, 255, 255, 0.35)' ]]]" }, { tap_action: { action: 'toggle' } }),
          txt('hint', 'Help', 'Click the icon', { left: '20px', top: '144px', width: '260px', height: '20px', 'font-size': '12px', 'font-weight': '400', color: 'rgba(255, 255, 255, 0.5)', 'justify-content': 'center' }),
        ],
      },
    },
  ];

  /* ───────────── kapitoly pomoci ───────────── */
  const T = (id, group, title, html, kinds) => ({ id, group, title, html, kinds });
  const TOPICS = [
    T('start', 'Getting started', 'How Magic Cards works', `
<p><b>Magic Cards</b> is a card you build from objects – rectangles, texts, icons, sliders, graphs… You can place each object freely, set its look, its state by entity and its actions on click.</p>
<ul>
<li><b>Card</b> – settings of the whole card: entity, size, background, card states, actions, and also <b>This card is a popup</b> and <b>Views</b> (several screens in one card; add, remove, name and set the transitions here). In <b>Design</b> there is only a small switch with the view you are editing.</li>
<li><b>Card states</b> – in a card state you select an object and set anything in it, with the same sections as in the base (<i>+ Add setting…</i>). Only the difference from the base is stored. The object can also be hidden in the base and shown only in a state (<i>Visibility</i>).</li>
<li><b>Design</b> – the canvas with objects. Add objects with the <b>+ Object</b> button (a menu of all object kinds with icons: Rectangle, Text, Image…), move them by dragging, resize them with the handles.</li>
<li>On the right (or below the canvas) are the settings of the selected object, split into blocks.</li>
</ul>
<p>The quickest start: add a few objects, give the card an entity and click the object. Everything you build can be saved as a template with the <b>Library</b> button and reused in other cards. A card made with <code>custom:button-card</code> can be imported from its YAML (Card tab → <i>Import from button-card</i>).</p>`),
    T('work', 'Getting started', 'Working in the editor', `
<ul>
<li><b>The canvas stays in view</b>: the toolbar and the canvas window are pinned at the top while you scroll the settings below. Drag the lower right corner of the canvas to change its height. A zoomed canvas keeps its position when you change layers.</li>
<li><b>+ Add setting…</b>: a newly added setting is placed at the top of the list (next to the canvas), the older ones follow below. The basic blocks keep their place. <i>Show all settings</i> uses the fixed order.</li>
<li><b>Copy / Paste of one setting</b>: every setting (block) has a <b>Copy</b> and a <b>Paste</b> icon in its header. Copy the Glass of a Rectangle, select a Circle, add Glass with <i>+ Add setting…</i> and press Paste: the values are replaced. Paste only works in the same kind of setting, and a setting an object does not have cannot be pasted into it. Size and position are copied as well, if you copy that block.</li>
<li><b>X (center) / Y (middle)</b> in <i>Size and position</i>: the position of the MIDDLE of the object (needs a width and height in px). <code>0</code> puts the middle on the left / top edge of the parent, <code>50%</code> in the middle of the parent. It is the same position as X (left) / Y (top), only measured from the middle.</li>
<li><b>Numbers and texts in the fields</b> are applied when you press <b>Enter</b> or leave the field (the arrows apply at once); a click anywhere else first applies what you typed. Color palettes and sliders update the canvas while you drag; the Home Assistant preview follows when you pause.</li>
<li><b>Quick updates</b>: a change that moves or resizes nothing (color, opacity, glass, text…) is shown in the preview without rebuilding the whole card, so animations such as a ticker keep running. Moving, resizing, adding or deleting objects update the preview as before. Home Assistant receives the latest card when you click outside the editor (Save, Cancel).</li>
<li><b>Copy, duplicate and paste</b> keep everything as it is, including the <b>locks</b> of the objects inside a group, and the settings that were shown for the original.</li>
<li><b>Actions</b> are listed alphabetically everywhere.</li>
<li><b>Mask</b>: when a single shape cuts something out of an object at full strength, the soft edge of the object's blur is kept. A mask that is a group, an icon or a text, or has an opacity below 100 %, still cuts at the edge of the object box.</li>
</ul>`),
    T('card', 'Getting started', 'Card settings', `
<p>In the <b>Card</b> tab you set:</p>
<ul>
<li><b>Card entity</b> – objects without their own entity inherit it (also the Tap / Hold actions).</li>
<li><b>Size</b> – fixed in px, or empty / in % (the card adapts to the dashboard column). With a % width set the <i>preview width</i> so the canvas matches reality. <b>Sections view:</b> set the height to <code>100%</code> – the card then fills the rows you give it (drag the card edge, or <code>grid_options: rows</code>; one row is about 56 px) and follows when you resize it. A fixed height in px keeps the card that tall whatever the rows.</li>
<li><b>Background, corners, shadow, border</b> – the look of the card itself.</li>
<li><b>Overflow</b> – <code>visible</code> lets objects extend beyond the card (e.g. album art over the edge).</li>
<li><b>Light and dark theme</b> – under the card states you can add a <i>Dark theme</i>: you design the card once and the other theme stores only what differs. <i>Always dark</i> draws the card in the dark theme even when Home Assistant is light; <i>Keep the dark theme unchanged</i> stops edits of the light theme from leaking into it.</li>
</ul>
<p>The tabs under the card settings: <b>Entity</b>, <b>Design</b> (card look and animation), <b>Keypad</b> (the “Keypad key” action), <b>Card lock</b> and <b>Import from button-card (YAML)</b> – paste the YAML of a <code>custom:button-card</code> and click <i>Import</i>; the card is broken down into objects (texts, icons, shapes, nested cards, states), the current design is replaced (<i>Undo the last import</i> brings it back) and whatever could not be recognized is listed.</p>
<p><b>Background image</b> (Card tab → Design): the <i>Library…</i> button (only when the Assets Library integration is installed) picks an image stored on the server. <i>Template helper</i> builds the address from an entity (e.g. album art). <i>Schedule helper (by date / time)</i> changes the image by <b>date</b> (every year – e.g. spring, summer, autumn, winter), <b>time of day</b> or <b>day of the week</b>: add rules (from – to + an image, picked from the Library or typed), the first matching rule wins, otherwise the default image is used. <i>+ 4 seasons</i>, <i>+ Day / night</i> and <i>+ Weekdays / weekend</i> add ready rules; <i>Try another date / time</i> shows which image would be used. The rules are evaluated when the dashboard loads.</p>
<p><b>Full screen</b> (top bar of the editor): works in two steps, the same on <code>http://</code> and <code>https://</code> – <i>Half full screen</i> (a large window above the dashboard), then <i>Full screen</i> (the whole browser window). <b>Esc</b> closes an open library / helper window first, otherwise it goes one step back.</p>`),
    T('objects', 'Objects', 'Working with objects', `
<ul>
<li><b>Selection</b>: click an object on the canvas or in the list. Shift/Ctrl + click or dragging a rectangle selects multiple objects.</li>
<li><b>Move</b>: arrows (1 px), Shift + arrows (10 px), Alt + arrows (0.5 px).</li>
<li><b>Ctrl+D</b> duplicates, <b>Ctrl+C / Ctrl+V</b> copies and pastes, <b>Delete</b> deletes, <b>Ctrl+Z / Ctrl+Y</b> undo / redo.</li>
<li><b>In a grid</b> (Card tab → Layout), an object in an <code>auto</code> or <code>1fr</code> row can be given <i>Min. width</i>, <i>Min. height</i> and an <i>Aspect ratio</i> (e.g. <code>1 / 1</code> = square). A minimum height keeps a <code>1fr</code> row (e.g. a slider with height 100%) from shrinking – the card grows instead of squeezing the object.</li>
<li><b>Group</b> groups objects – they move together and can be arranged in a row or column (a new Group is <i>Free</i> X / Y). A new object appears in the middle of the card; a pasted object keeps its place on the card, also when you paste it into or out of a group.</li>
<li><b>Several objects selected</b>: <b>Scale together</b> in the side panel (slider, -10 % / +10 %; the option <i>Also scale the rounding, shadows, blur, borders and font</i>) scales all of them in proportion, also locked ones, which have no frame on the canvas.</li>
<li><b>Typed Width / Height</b> resize the object around its center (dragging a handle resizes from the side you drag).</li>
</ul>
<p><b>The object list (layers)</b> – the top of the list is drawn on top of the canvas. Each row has:</p>
<ul>
<li><b>Eye</b> – three states on each click: visible → hidden everywhere → hidden only in the editor (shown on the dashboard) → visible again.</li>
<li><b>Lock</b> – the layer cannot be moved or resized with the mouse (a locked layer also cannot be deleted until you unlock it). With several layers selected, the lock locks or unlocks all of them.</li>
<li><b>Duplicate</b>, <b>Copy</b> and <b>Paste</b> – a copied layer can be pasted inside another layer (a group, a rectangle…), to the top level or into another card; Ctrl+V pastes next to the selected layer.</li>
<li><b>Arrows</b> – one layer up (forward) or down (backward).</li>
<li><b>Layers icon</b> (only on cards with views) – shows the object on all views.</li>
<li><b>Expand / collapse</b> – a group or an object with children opens in the list; children are indented with a guide line. <b>Collapse all</b> and <b>Expand all</b> are above the list. Selecting an object on the canvas expands the path to it.</li>
<li><b>Select everything in the group</b> (icon, or double-click the row) – selects the group and all objects in it.</li>
<li><b>Remove</b> – deletes the object (undo: Ctrl+Z).</li>
</ul>
<p><b>Floating layers window</b> – the button above the list detaches the list into a window that you can drag next to the preview and resize; it stays above the editor while you work on the canvas. Its position and size are remembered; <i>Dock back</i> returns it under the canvas.</p>
<p><b>Align</b> (several objects selected) works with objects positioned by X / Y. Objects in a grid cell or in a row / column group are positioned by their group – use the alignment in their <i>Size and position</i> instead.</p>
<p><b>Children for every object</b>: any object (not only a Group) can contain other objects. Drop a layer on the <i>middle</i> of another row in the list to put it inside; tick <i>add to selected</i> next to <b>+ Object</b> to add a new object as a child of the selected one. Positions are converted when you move an object in or out.</p>`),
    T('templates', 'Objects', 'Templates – dynamic content', `
<p>Almost every field (text, color, icon, image, CSS) can be a <b>JS template</b> of the form <code>[[[ return … ]]]</code>. It is evaluated on every state change.</p>
<ul>
<li><code>[[[ return entity.state ]]]</code> – the state of the object’s (or card’s) entity.</li>
<li><code>[[[ return entity.attributes.friendly_name ]]]</code> – an attribute.</li>
<li><code>[[[ return states['sensor.temperature'].state + ' °C' ]]]</code> – another entity.</li>
<li><code>[[[ return entity.state === 'on' ? 'orange' : 'gray' ]]]</code> – a color by state.</li>
<li><code>[[[ return slider.slider_1.value ?? entity.attributes.temperature ]]]</code> – the live value of a slider while it is being dragged (see the Slider object).</li>
</ul>
<p>You don’t have to write a template by hand – the <b>Template helper</b> button builds it by clicking (also a Jinja card for testing). Every row of an <b>and / or</b> condition can read its own <i>state</i> or <i>attribute</i>. For numbers there is <i>round</i> (also for a slider value) and <i>seconds → time</i> (e.g. <code>hh:mm:ss</code>). The helper does not fill in the entity by itself – empty means the inherited one.</p>
<p><b>Slider value in the Template helper.</b> In step 1 (“I want to find out”) choose <i>slider value (live, changes while dragging)</i> and fill in:</p>
<ul>
<li><b>the slider object id</b> (e.g. <code>slider_1</code>); empty = the slider that was moved last.</li>
<li><b>Until the slider has been moved, show</b> – nothing, the state of an entity, or an attribute of an entity (e.g. <code>climate.living_room</code> + <code>temperature</code>). Without it the template is empty until the first drag.</li>
<li>Then add the usual steps – round, add a unit (<i>Slider value while dragging (22.5 °C)</i> is in the examples), conditions, ranges.</li>
</ul>
<p>The helper’s preview cannot move a slider, so it shows only the value set for “until the slider has been moved”; the live value appears in the card on the dashboard.</p>
<p><b>More steps in the Template helper</b>: <i>contains text (e.g. yes / no)</i> (ignores upper / lower case by default; <i>then show</i> / <i>otherwise show</i>), and <i>image by rule (state / attribute → image)</i>: each rule looks at <b>the value</b> (the result of the steps above), the <b>state</b> or an <b>attribute</b> of an entity, compares it (equals, does not equal, contains, is empty / not empty) and picks an image (<i>Library…</i> button). The first matching rule wins; if none matches the value stays, and the “if no rule matches, show” image is used when it is empty (with the <i>active tab</i> source it is used whenever no rule matches).</p>
<p><b>Image by the active tab</b>: in the Template helper choose <i>I want to find out → active tab (of a Tabs object)</i> and take the tab’s <i>name</i>, <i>value</i> or <i>id</i> (the field for the Tabs object appears only when the card has more than one; the line below lists the tabs). Add the step <i>image by rule</i>, rule <i>the value equals</i> the tab name / value / id → an image (Library…). The image changes as soon as the tab is switched; the preview in the helper stays empty because the active tab exists only in the card on the dashboard.</p>
<p><b>One text from several entities</b> (e.g. which rooms are heating): in the Template helper choose <i>I want to find out → several entities – join texts of those that match</i>. Add a row for every entity (optionally an attribute, e.g. <i>hvac_action</i>), the comparison (<i>is</i>, <i>is not</i>, <i>contains</i>, number <i>&gt;</i> / <i>&lt;</i>; several values: <i>on, heat</i>) and the text to add (empty = the entity name). Then set the text before, the separator (e.g. <i> • </i>) and the text shown when nothing matches (e.g. “Heating is off”). The result is one text – use it in a Ticker item, a text object, …; it redraws when any of the entities changes.</p>
<p><b>Background animation in a state</b> (Box, Circle, Text, Icon – solid background colors only): in the <i>Background color</i> block of a state choose <i>Breathing</i>, <i>Pulse (heartbeat)</i> or <i>Blink</i>, a <i>second color</i> and the length of one cycle. The background then changes between the color of the state (or the object color when the state sets none) and the second color while the state is active; a gradient or an image cannot be animated.</p>
<p>The <b>Buttons</b> object accepts templates in each button’s text, with its own <i>Template helper</i> button.</p>`),
    T('states', 'Objects', 'States of objects and the card', `
<p><b>States</b> change the look according to an entity without writing templates: you add a state (e.g. <code>on</code>, <code>&gt; 25</code>, <code>playing</code>) and in it only what should change – color, icon, visibility…</p>
<ul>
<li>States can be combined with the conditions <b>and / or</b>.</li>
<li>“Hide” in a state hides the object completely. <b>Show the object only in this state</b> is the opposite: the object is hidden whenever the condition is not met.</li>
<li>The <b>State preview</b> switch above the canvas shows how the card will look in the given state.</li>
<li>Object states also have <b>While hovered</b>, <b>While pressed</b> (as long as the pointer is down) and <b>After a click / tap (flash)</b> (about 0.4 s after a tap, with an optional <b>Tap animation</b>: jelly, bounce, pulse, its strength and duration). The first matching state from the top wins, so put these above the entity states. A state can change Glass, Edge light, Filters and Scale too.</li>
</ul>`),
    T('actions', 'Objects', 'Actions (Tap, Double-tap, Hold)', `
<ul>
<li><b>Toggle</b> – turns the entity on / off.</li>
<li><b>More info</b> – opens the entity dialog.</li>
<li><b>Navigate / Open URL</b> – goes to another dashboard or website.</li>
<li><b>Show Camera live in…</b> – (Camera object only) shows this camera live in a Camera object marked <i>This camera is a live target</i>; see Camera.</li>
<li><b>Call service</b> – any HA action; the domain and service are picked from a list, fields depend on the service, the TEST button tries it right away. Data can contain templates (evaluated on click).</li>
<li><b>Switch card view</b> – next / previous / a specific view.</li>
<li><b>Switch theme</b> – switches the theme of the Magic Cards on THIS device only (remembered in the browser; other devices stay as they are): <i>Toggle light / dark</i>, <i>Next theme</i> (all themes in turn), <i>Automatic</i> (follows the Home Assistant light / dark mode again), <i>Light</i>, <i>Dark</i> or one of your own themes. Own themes are added with <b>+ Theme</b> above the canvas (you give the name; it starts as a copy of the base theme and only the changes are stored; every theme has a <b>Duplicate</b> button (a copy under a new name, e.g. Dark → Dark Christmas), your own themes also <b>Rename</b> (actions that point to the old name follow) and the trash icon removes them).</li>
<li><b>Switch card state</b> – shows a chosen <i>card state</i> (its grid, card size and object settings) until it is switched off: toggle / on / off. Use it for a card that expands, e.g. a button that opens a taller card with a Media browser in an added grid row. The choice is not remembered after a reload.</li>
<li><b>Open popup</b> – you pick a popup from the list (a card that has “This card is a popup” turned on), optionally the view it opens on.</li>
<li><b>Call service</b> data can switch by a state: in the <b>Action helper</b> choose <i>switch by entity state (toggle)</i> for a field – e.g. <code>climate.set_hvac_mode</code> → <i>HVAC mode</i>: if the state is <code>off</code> send <code>heat</code>, otherwise send <code>off</code>. A power button then toggles heating on and off with one action.</li>
</ul>`),
    T('grid', 'Layout', 'Grid', `
<p>Instead of free placement (left / top) you can arrange objects in a <b>grid</b>: you set columns, rows and named areas, and assign an area to an object. The card then adapts to the width – good for mobile.</p>
<p>You open the grid in the Card tab → Layout (grid designer). Objects with the <i>absolute</i> position stay freely placed above the grid.</p>
<p><b>Generate grid from the current layout</b>: when the card (or a <i>Free</i> group) is laid out by X / Y, the button <i>Generate grid from the current layout</i> (Card tab → Object layout, or in the group’s settings) opens a window with a <i>Before</i> and an <i>After</i> preview. <i>Tolerance</i> merges edges that are closer than the given number of pixels; columns and rows can be fixed (px) or proportional (fr). Objects that hold other objects (e.g. a background) or overlap another one stay outside the grid as absolute objects; objects moved by the merging are highlighted with the difference in px. Nothing is written until you press <i>Apply</i>; <i>Cancel</i> leaves the card as it was.</p>`),
    T('lock', 'Layout', 'Card lock and keypad key', `<p><b>Card lock</b> (Card tab, section “Card lock”) locks the whole card after some seconds without touch. The card is blurred and / or darkened (or brightened) and a lock icon appears in the middle; a tap opens a numeric keypad and the right PIN unlocks the card. Set the PIN with “Set PIN…” (it is stored only as a salted hash), turn on “Lock enabled” and choose the time. Options: lock on page load, tint, icon, a wrong-tries pause, and the “Lock card” action (tap / hold on any object) that locks at once.</p>
<p>You can design the lock yourself with ordinary objects, like a mask: open an object's (or a Group's) settings, section <b>Card lock role</b>, and choose <i>Lock screen</i> (shown on top of the blurred card instead of the built-in icon – tapping it opens the PIN part) or <i>PIN keypad</i> (shown after the tap; put a whole <b>Keypad</b> object or your own keys into a Group and mark the group). Marked objects are hidden while the card is unlocked (in the designer they are always visible), and it works also on cards with views. While the card is locked, the Enter key (and the Keypad object's confirm) checks the PIN. Instead, the PIN can be entered in a <b>popup</b>: make a popup card (“This card is a popup”) with a Keypad object, and pick it in “Enter the PIN in a popup”; a tap on the locked card opens it and it closes after unlocking. Without marked objects or a popup, the built-in icon and keypad are used; the keypad look is set in “Built-in keypad design”.</p>
<p>It protects against accidental or childish touches, not against someone with access to Home Assistant (the same entities can be controlled elsewhere). It does not run in the editor preview, only through the “Lock card” action.</p>
<p><b>Keypad key action</b> – build a keypad of your own shape from ordinary objects: give each object the “Keypad key” action (a digit, backspace, clear or enter). Show the entered code in any text object with the template <code>[[[ return keypad.dots ]]]</code> (also <code>keypad.value</code>, <code>keypad.length</code>, <code>keypad.state</code> = state of the keypad entity, <code>keypad.fb</code> = “ok” / “bad” after a confirmation, <code>keypad.locked</code>). What “Enter” does is set in the Card tab, section “Keypad”, with the same options as the Keypad object (alarm panel such as Alarmo, a service, an entity).</p>
<p><b>Your own display</b> – add a <b>Text</b> object (optionally on a Rectangle that looks like a display) and write the template into its text field. It updates after every key press:</p>
<ul>
<li><code>[[[ return keypad.dots ]]]</code> – one dot (●) per entered digit.</li>
<li><code>[[[ return keypad.dots || 'Enter PIN' ]]]</code> – a hint while nothing is typed.</li>
<li><code>[[[ return keypad.fb === 'bad' ? '✕' : keypad.dots ]]]</code> – a cross for a moment after a wrong code.</li>
<li><code>[[[ return '*'.repeat(keypad.length) ]]]</code> – your own character instead of the dot.</li>
<li><code>[[[ return keypad.value ]]]</code> – the digits themselves instead of dots.</li>
</ul>
<p>Style the display like any text: font size, color, <code>letter-spacing</code> (e.g. 8px spreads the dots), centered alignment. The template must start with <code>[[[</code> and end with <code>]]]</code>.</p>
<p><b>Automatic confirmation</b> – in the Card tab, section “Keypad”, set “Confirm automatically after (digits)” (e.g. 4); the code is sent as soon as the 4th digit is entered, without the Enter key. Empty = only the Enter key confirms (up to “Maximum length”, default 8). “Clear the code after (seconds)” works too; random key positions and vibration are only available in the Keypad object. While the card is locked, the “PIN length (auto-confirm)” of the card lock is used instead. When the PIN is entered in a <b>popup</b>, set the length in the popup card's own “Keypad” section, and do not turn on a lock on the popup card itself.</p>`, []),
    T('views', 'Layout', 'Views (multiple screens in a card)', `
<ul>
<li><b>+ View</b> above the Card / Design buttons adds a new view with an empty canvas. What you already have is the <i>Main</i> view.</li>
<li>Each view has its own objects, grid and background; the size is the same as the main card unless you tick <i>Custom size</i>.</li>
<li>Object on all views: the layers icon in the object list.</li>
<li>Switching: the <b>View switcher</b> object, the <b>Switch card view</b> action or swiping.</li>
<li>Transition: slide / fade / no animation, duration in ms and blur.</li>
<li>A popup can open the card on a specific view: <code>magic_cards_popup: { id: media, page: v2 }</code>.</li>
</ul>`),
    T('layouts', 'Layout', 'Responsive layouts (narrow / wide card)', `
<p>One card can have a different <b>grid or positions</b> at different widths – e.g. wide on a desktop and stacked in a column on a phone.</p>
<ul>
<li>In the left column, group <b>CARD LAYOUT</b>: <b>Default</b> is the base card. <b>Add layout</b> creates a layout for cards up to a given width (<i>max width</i>, px); it starts as a copy of the default one.</li>
<li>While a layout is selected the canvas and the preview show the card at that width and <b>everything you change is saved only in this layout</b>: the mode (grid / X–Y), the grid (open it with <i>Open the grid designer</i> – the window shows a live preview of the card at the top left), the card height (e.g. a taller card in X/Y mode on a phone), positions and sizes, and the look of objects – colors, fonts, thickness, icons, padding… Only the changes are stored; what you do not change follows the default layout (so a later change of the default shows in the layout too).</li>

<li>Shared by all layouts: entities, actions, names and the list / order of objects (adding or deleting an object).</li>
<li>On the dashboard the card uses the layout with the smallest <i>max width</i> that is at least as wide as the card (it follows the real card width, so it also reacts to the dashboard column and to rotating the phone). Wider than all layouts = the default.</li>
<li>Tip: an object without a grid area in a layout is placed automatically; add it to the grid areas where you want it.</li>
</ul>`),
    T('devices', 'Layout', 'Preview on devices', `
<p>Picking a device in the bar above the canvas (Phone, Tablet, Computer) sets the preview width to the approximate width of the place for the card. The dashed frame shows this place; if the card has a larger fixed width, the overflowing part is hatched.</p>
<p>You find the exact width with the <b>size from dashboard</b> button directly on that device.</p>`),
    T('popup', 'Popup', 'Popup card', `
<ul>
<li>Tick <b>This card is a popup</b> and enter a name. The card is hidden on the dashboard (you can turn that off with the <i>Hide card on dashboard</i> option).</li>
<li>In the <b>Popup settings</b> part set the window: size, position, animation, background, closing and who may see it. The content of the window is always this card. If you don’t enter a width and height, they are taken from the card.</li>
<li>Opening: in another card set the object’s action to <b>Open popup</b> and pick the name. You can also use <code>fire-dom-event</code> with <code>magic_cards_popup: { id: name }</code> or the service <code>magic_cards_popup.open</code> with <code>id: name</code> (also from an automation).</li>
<li>By a URL hash: the hash is the popup name, so a link, bookmark, NFC tag or a <b>Navigate</b> action to <code>/dashboard/view#popup-name</code> opens the popup (no setting needed; <code>#popup-name</code> works too). You can set a different one in <b>Own URL hash</b>. Back (or closing it) removes the hash.</li>
<li>The separate <b>magic-cards-popup</b> card remains for a popup with a whole dashboard or any other card.</li>
</ul>`),
    T('library', 'Library', 'Template library – export, import, My templates', `
<p>The <b>Library</b> button opens a window with the tabs <b>My templates</b>, <b>Import</b> and <b>Export</b>. A template is a plain <code>.json</code> file – you can send it on or keep it as a backup. (The Community and Examples tabs are switched off in this version.)</p>
<ul>
<li><b>Export</b>: in the design select object(s) (Shift/Ctrl + click adds more) and press <b>Export</b>, or on the Export tab pick <i>Whole card</i> (all views, states, settings, popup). Name the template, write a description and tags. Then download it as a file, copy it to the clipboard or save it to <b>My</b>.</li>
<li><b>Save to My</b> saves the template with the same placeholder entities as the export, so you can insert it many times and pick different entities each time. Entities you untick in the export window stay as they are in the template.</li>
<li><b>Download / Copy</b> replace the entities with placeholders so the template can be shared. The recipient picks their own on import; you can edit the name they will see for each one. Sample values (state, attributes) help the preview look right even without their entities. Private attributes (location, entity picture, etc.) are not carried over.</li>
<li><b>Images</b> from <code>/local/…</code> are embedded directly into the file (each max 400 kB, 2 MB in total). Larger ones stay as a link.</li>
<li><b>Import</b>: drag a file into the window, paste text or an https address. Before inserting you see a preview, the entity selection and warnings. The card can be added as a <b>new view</b>, inserted as <b>objects</b> into the current view (or into the selected group) or <b>replace</b> the whole card.</li>
<li><b>Security</b>: <code>[[[ … ]]]</code> templates are JavaScript that runs in your browser with access to your Home Assistant. So review a foreign template first – the window shows templates, actions (e.g. <code>lock.unlock</code>), external addresses and missing embedded cards. Import of a template with templates, actions that call a service or open a link, controls of locks, alarms, scripts or covers, extra configuration, or embedded cards requires your consent. The option <i>Import without JS templates, actions, links and embedded cards</i> removes them.</li>
<li><b>Import from library…</b> is also in the settings of a <b>Group</b> (the card fills the group) and of a <b>Tabs</b> object (the card becomes a new tab or is added into an existing tab). The card keeps its layout (grid or X / Y), size and background; clashing object IDs are renamed.</li>
<li><b>My templates</b> are stored per your user in Home Assistant, so you see them on all your devices. One template can be at most about 3.5 MB.</li>
</ul>
<p>The window has two buttons in the left column: <b>Card Library</b> (templates, described above) and <b>Assets Library</b> (shown only when the integration <code>magic_cards_assets</code> is installed): images and SVG files stored in <code>www/magic-cards/images</code> and <code>…/icons</code> on the Home Assistant server (the library shows only two kinds: <i>Images</i> and <i>SVG</i>) – import (several files at once; a file whose name already exists stays in the list with a hint so you can rename it or tick <i>Overwrite</i>), search, rename, export, delete. The same library opens from the <b>Library…</b> button beside every image field (Image object, card background, Camera image URL, helpers) with a <i>Use</i> button. Note: files in <code>www/</code> are reachable without a login by anyone who knows the address.</p>`),
    /* ── object kinds ── */
    T('k-box', 'Object kinds', 'Rectangle', `<p>The basic shape – background (color, gradient, image), corners, border, shadow. Circle = equal width and height + 50 % rounding. Often serves as a base for other objects.</p>
<p><b>Glass</b> (+ Add setting… – Rectangle, Circle, Image, Icon and SVG): the object becomes a piece of glass. <b>Blur</b>, <b>Brightness</b>, <b>Contrast</b>, <b>Saturation</b>, <b>Hue shift</b>, <b>Tint</b> + strength, <b>Light direction</b>, <b>Shine</b> and <b>Lens flare</b> work right away and act on everything under the glass. <b>Glass on (magnification and bulge)</b> adds <b>Magnification</b> and <b>Bulge</b> (a negative value makes a dent); <b>Magnify everything under the glass</b> also magnifies objects and text (Chrome and other Chromium browsers only – without it only pictures are magnified); with it, <b>Edge refraction</b> (px, plus = the rim shows what lies outside, minus = what lies inside) and <b>Edge reach</b> bend the picture only near the rim, like the thick edge of a lens. Give the object a transparent background and a large corner radius for a pill or a circle. An <b>Icon</b> with a transparent background gets the glass in the shape of its symbol, an <b>SVG</b> in the shape of its outline (tick <i>Show only the glass</i> to hide the drawn SVG – its shadow stays). The glass can also change in an object state. With a tab animation that fades (Slide + fade, Fade, Zoom + fade) it is not seen during the transition: use Slide (no fade) or Zoom (no fade).</p>
<p><b>Edge light</b> (+ Add setting… – Rectangle, Circle, Icon, Image, SVG): one or more rings inside the object – distance from the edge, thickness, color, opacity, blur and an arc (<i>From</i> / <i>To</i> angle with soft ends). Several rings stack like shadows. Also available in an object state.</p>
<p><b>Filters (CSS filter)</b> (+ Add setting… – Rectangle, Circle, Text, Icon, SVG, Group, also in states): sliders for blur, brightness, contrast, grayscale, hue rotate, invert, opacity, saturate, sepia and a drop shadow. Note: an object with a filter is its own layer, so Glass or Blending of objects inside it no longer see what is below it.</p>
<p><b>Blending with the backdrop</b> (blend mode in the shape settings) works for every object, also inside a Group, a Rectangle or Circle holding objects, and inside Tabs, and then blends with everything below the group. A container with its own background, border, shadow, opacity, transform or filter is an isolated layer: its objects blend only with the container.</p>`, ['box', 'circle']),
    T('k-text', 'Object kinds', 'Text', `<p>Plain text, HTML or a <code>[[[ … ]]]</code> template. Set the alignment in the Layout (flex) block, the font in the Text block. Long text: <code>white-space: nowrap</code> + <code>text-overflow: ellipsis</code> shortens it with “…”.</p>`, ['text']),
    T('k-icon', 'Object kinds', 'Icon', `<p>An <code>mdi:…</code> icon (or a template). Size: <code>--mdc-icon-size</code>, color: <code>color</code>. With the Tap action it works as a button.</p>`, ['icon']),
    T('k-image', 'Object kinds', 'Image', `<p>An image from a URL, <code>/local/…</code> or a template (e.g. <code>entity.attributes.entity_picture</code> for album art). <i>Fill</i> cover / contain decides the cropping. <b>Aspect ratio</b> (in <i>Size and position</i>) keeps the proportions: set the width or the height and the other follows (e.g. 16 / 9).</p>
<p><b>Library…</b> (only when the Assets Library integration is installed) picks a picture stored on the server (an SVG is not offered here – use the <b>SVG</b> object for it). <b>Schedule helper (by date / time)</b> changes the image by date, time of day or day of the week (see Card settings → Background image). <b>Template helper</b>: the step <i>image by rule (state / attribute → image)</i> picks an image by what an entity reports – e.g. an <code>entity_picture</code> of a player, with your own image for <code>media_content_type</code> = <code>channel</code> and a default image when there is no picture (every image field has a <i>Library…</i> button).</p>
<p><b>Filters</b> (<i>+ Add setting…</i> → Filters): hue, saturation, brightness, contrast, invert, sepia, and <b>Recolor</b> – <i>Mask</i> (the image shape filled with a color) or <i>Silhouette</i> (keeps an SVG animation). Not available while editing a state.</p>`, ['image']),
    T('k-card', 'Object kinds', 'Embedded card', `<p>Any other HA card (also custom) inside Magic Cards – e.g. mini-graph-card. You enter the configuration in YAML. Display cards (graphs) pass clicks through by default; <b>Pass clicks through</b> turns it on or off for any card. The embedded card takes clicks also inside a Group or a Tabs page.</p>
<ul><li>A custom card whose code is loaded later than Magic Cards (e.g. through its own loader) is created again once its code is there, so it gets the data of Home Assistant normally.</li>
<li><b>The card looks different in the editor than on the dashboard?</b> The canvas and the narrow preview show the card scaled down. Some cards measure the space they have and change their layout by it (they hide or show a side panel, for example) – scaled down they measure less. Switch the preview to <b>Preview: regular</b> to see the card 1:1 as on the dashboard.</li>
<li>Clicks into objects do not work on the editor canvas (it is for selecting and moving objects) – try the embedded card in the preview or on the dashboard.</li>
<li><b>Maxi Media Player</b> remembers the chosen player in the page address (<code>#media_player…</code>); in the edit mode of a dashboard Home Assistant rewrites the address and the choice jumps back. Set <code>storePlayerInSessionStorage: true</code> in its YAML.</li></ul>`, ['card']),
    T('k-buttons', 'Object kinds', 'Buttons', `<p>A row of buttons with an icon and / or text. Each button has its own action, entity and colors by state (e.g. highlighted when active). Without an action a button does nothing.</p>`, ['buttons']),
    T('k-slider', 'Object kinds', 'Slider', `
<ul>
<li>Mode by domain: brightness, white temperature, color (light), position (cover), volume / track position (player), value (input_number, number).</li>
<li>Shape: straight (horizontal / vertical) or arc. Sensor = display only. In <b>Slider shape</b> you can round or square the ends of the track and of the fill for the straight shapes too (like the arc).</li>
<li><b>Seek bar</b> (position in a song): the bar moves live and smoothly between the player’s updates; a text or the Template helper using the slider takes the slider’s own entity.</li>
<li><b>Ticks</b> (scale) are only drawn over the slider: their length, gap, position and color never change the size of the arc or of the object. <i>Hide at the start</i> / <i>Hide at the end</i> leave out that many ticks at the ends of the scale (large and small ticks count together, e.g. 1 hides the first large tick; 2 hides the first large and the small one after it) – handy when the end ticks would stick out past the arc. The gauge has the same options.</li>
<li>Added texts with <code>{value}</code>, <code>{name}</code>… (see <i>Added texts</i> below), ticks, thumb, fill with a gradient.</li>
<li><b>Note:</b> <i>reverse direction</i> also changes the value (left = max).</li>
</ul>
<p><b>Live value in another object.</b> In a template of any other object (e.g. a Text) you can read the slider value while it is being dragged: <code>slider.value</code> (the slider moved last) or <code>slider.&lt;object id&gt;.value</code> (a particular slider, e.g. <code>slider.slider_1.value</code>). Also available: <code>slider.dragging</code> (<code>true</code> while the finger is down), <code>slider.min</code>, <code>slider.max</code>. Example: <code>[[[ return 'Set: ' + (slider.value ?? states['climate.x'].attributes.temperature) + ' °C'; ]]]</code>. Before the slider has been shown the value is <code>undefined</code>, so use a fallback as in the example.</p>
<p><b>Added texts</b> (block <i>Texts</i>, slider and gauge) – any number of extra texts. Each has: the text or template (<code>{value}</code>, <code>{num}</code>, <code>{unit}</code>, <code>{name}</code>, <code>{min}</code>, <code>{max}</code> or <code>[[[ … ]]]</code>), an X / Y offset, font, size, weight, rotation, text color, text background and its rounding, <b>Padding X / Padding Y</b> (bare numbers mean px), <b>Text shadow</b> and <b>Box shadow</b> (the shadow of the text background box).</p>`, ['slider']),
    T('k-select', 'Object kinds', 'Select', `<p>A dropdown list: either for an <code>input_select / select</code> entity, or custom options stored in the browser (“Select on this card”) – such a select can determine the entity of other objects (entity by selection).</p>
<p><b>Reading the selected value.</b> In a template of any other object (e.g. a Text) use <code>select.&lt;object id&gt;.value</code> (the value, e.g. <code>media_player.kitchen</code>) and <code>select.&lt;object id&gt;.label</code> (the name shown in the list), e.g. <code>[[[ return select.player.label ]]]</code>. <code>select.value</code> / <code>select.label</code> is the Select that changed last. It works for a Select with an entity and for one without. The object is redrawn when the selection changes. If the object ID does not exist, the value is empty (<code>undefined</code>).</p>
<p><b>Options.</b> In the block <i>Options</i> choose <b>Manual list</b> (one option per line, <code>Name=value</code>) or <b>Automatically from Home Assistant</b>. The automatic list is built when the card runs from all entities of a <i>domain</i> (e.g. <code>media_player</code>), an <i>area</i>, a <i>label</i> or a <i>device class</i> (e.g. <code>battery</code>); several values can be separated by commas. You can hide unavailable entities, keep only active ones (playing / on / open…), exclude entities you do not want (a comma separated list of entity IDs or names, <code>*</code> works as a wildcard, e.g. <code>media_player.tv_*</code>), sort by name or ID, show the entity name or ID and choose whether the first entity is selected by default. A new entity appears in the list by itself. The manual list has the same <i>Default</i> setting (first option or nothing) for a Select without an entity. The automatic Select works like “Select on this card” (its own entity is ignored) and the value is the entity ID, so use it in the “Entity by selection” helper with the method <i>The state is the entity ID itself</i>.</p>`, ['select']),
    T('k-group', 'Object kinds', 'Group', `<p>A container for other objects. Without dimensions it adapts to its content. You move the whole group at once.</p>
<ul><li><b>Layout</b>: <i>Row</i>, <i>Column</i> (objects line up with a gap), <i>Free</i> (X / Y positions), <i>Tabs</i> (see Tabs) or <i>Grid</i>. With <b>Grid</b> the <b>Grid designer</b> appears below the choice – the same designer as for the whole card (areas by object ID, columns, rows, gaps). Objects added to a Grid group are placed absolutely (X / Y) until you put them into an area. The grid lines are drawn on the canvas also inside a Grid group.</li>
<li><b>Import from library…</b> fills the group with a card from the library. The group takes over the card’s layout (grid or X / Y), its size and background. If the group is not empty you are warned that its content will be replaced.</li>
<li><b>Overflow</b> (what happens with content that sticks out of the group) and <b>Corner radius</b> of the group; <b>Fit the group to its objects</b> also measures objects sized in %, auto or other non-pixel units, and a group inside it counts with everything that lies in it (even when that group has no size of its own). When you move layers into a Free group in the layer list, the group wraps them at once and the objects stay where they were on the card.</li>
<li><b>Select everything in the group</b>: the icon next to a group in the object list (or a double-click on its row) selects the group and all objects in it – handy for moving, locking or copying everything at once.</li>
<li><b>Resizing a Free group</b> (dragging a handle or typing Width / Height) scales everything inside it, locked objects too. A <b>lock</b> on an object inside a group only stops moving it against the others – an unlocked group still moves with everything in it. Scale and rotation of a group pivot on its content.</li>
<li>A Group also has the <b>Action (tap / hold)</b> and <b>Ripple effect</b> settings.</li></ul>`, ['group']),
    T('k-tabs', 'Object kinds', 'Tabs', `<p>A Group with the layout <b>Tabs</b> (<b>+ Object</b> → <b>Tabs</b>). Every object inside it is one <b>page</b>; only one page is shown at a time.</p>
<ul><li>An object you add into a Tabs object is wrapped into its own free Group that fills the whole tab, so you can use X / Y positions, or switch that group to Grid. Select a page to set its <b>Tab name</b>, <b>Tab icon</b>, <b>Value</b> and <b>Hide the button</b> (the tab still works, only its button is not shown).</li>
<li><b>Import from library…</b> (in the list of tabs): imports a card as a <b>new tab</b>, or into an <b>existing tab</b>. The card is always wrapped into its own group (grid or X / Y, as it was created) placed at X 0 / Y 0 with the size it has in the library. A new tab gets a group that fills the tab and the card group inside it. The imported card starts collapsed in the object list.</li>
<li><b>Tab layout</b>: size and position of the Tabs object itself (e.g. 100 % of the card) and where the strip is (top, bottom, left, right), its alignment and gap.</li>
<li><b>Buttons</b>: alignment of the buttons, icon position (left, right, above), gap, radius, padding, icon size. <b>Color</b> (text and background of the normal and the active button), <b>Border</b> and <b>Shadow</b> (each with a separate setting for the normal and the active button). <b>Font</b> and <b>Animation</b> have their own sections.</li>
<li><b>Return to tab</b> + <b>… after (seconds)</b> (in the list of tabs): after the last click into the Tabs object the strip returns to the tab you choose once the seconds pass; every click restarts the countdown. It works on the dashboard, not in the editor.</li>
<li><b>Scrolling strip</b>: when the buttons do not fit, the strip scrolls with the mouse wheel, by dragging with the mouse, or with one finger; arrows appear at the ends. It can be switched off in the settings.</li>
<li>Any object with an action can use <b>Switch tab</b> (tap / hold / double tap, also the buttons of a Buttons object): a named tab, the next or the previous one. With several Tabs objects choose which one; otherwise it is the Tabs object the button is inside.</li>
<li>The last tab is remembered in this browser. With an <b>Entity</b> (<code>input_select</code> or <code>select</code>) the tab follows the entity: each tab’s <i>Value</i> (default: its name) must match an option, and switching a tab selects that option.</li>
<li><b>Animation</b>: <i>Slide</i>, <i>Fade</i>, <i>Zoom</i>, <i>Blur</i>, <i>Flip Y</i>, <i>Flip X</i> or <i>None</i>, with its duration. Selecting a tab in the object list shows it on the canvas and in the preview without animation.</li>
<li><b>Animation of a single tab</b> (select the tab → section <b>Animation</b>): the tab that is being <i>opened</i> chooses the transition and its duration; empty = the animation of the Tabs group. <b>Use this animation also when leaving this tab</b> makes the transition away from this tab use its own animation and duration. <b>Invert when leaving this tab</b> reverses the movement when you switch away from it (zoom goes in instead of out, slide and flip go the other way; fade and blur stay the same). Handy for a hidden tab with a live camera: zoom out to it, zoom in back.</li></ul>
<p><b>Lock this tab</b> (select the tab → section <b>Lock this tab</b>): the tab can still be opened, but its content is covered and a keypad appears on top until the right PIN is entered. Settings: <b>PIN</b> (own for this tab, or the PIN of the card lock), <b>Keypad</b> (built-in – its look is set in Card tab → Card lock → Built-in keypad design – or your own: objects with the <i>PIN keypad</i> role), <b>Blur / darken</b> (<i>Tab content only</i> keeps the card background sharp, or the whole area), <b>Tab before it is unlocked</b> (normal, blurred, darkened, both – with blur, brightness and tint), keypad position (vertical, horizontal, shift X / Y), <b>Lock again</b> (when the tab is left, after some seconds without touch, or only after a page reload), PIN length for automatic confirmation, wrong tries and pause. When you switch to a locked tab, it is blurred / darkened from the start of the tab animation and the keypad appears when the animation ends; leaving the tab hides the keypad at once. The lock does not run in the editor (the tab is always visible there) and only protects against accidental touches.</p>`, ['group']),
    T('k-resolution', 'Object kinds', 'Check resolution', `<p>A framed readout without any settings (<b>+ Object</b> → <b>Check resolution</b>). It shows the <b>usable area</b> of the dashboard (e.g. 1920 × 1080), the screen and window size and the <b>pixel ratio</b> with the physical pixels. Put it into a card on the device you design for (a wall tablet, say) to learn its real resolution before designing, then delete it.</p>
<ul><li>The buttons <b>Hide sidebar</b> and <b>Hide header</b> hide the sidebar and the header of the dashboard so you can read the resolution of the full screen. Press them again to bring the panels back (the sidebar change can stay remembered by the browser until you toggle it back; the header comes back after a reload too).</li>
<li>The numbers update live when the window or the panels change. In the editor it shows the computer you are editing on – open the card on the tablet to see its values.</li>
<li>Size and position by dragging on the canvas only; there are no other settings.</li></ul>`, ['resolution']),
    T('k-lyrics', 'Object kinds', 'Song lyrics', `<p>The text of the currently playing track from LRCLIB according to <code>media_player</code>. Timed text highlights the current line; after manual scrolling it returns to the current place after a while.</p>`, ['lyrics']),
    T('k-media', 'Object kinds', 'Media browser', `<p>A list for choosing what to play on a <code>media_player</code>: tabs <b>Playlists, Albums, Artists, Tracks, Radio</b> from the <b>Music Assistant</b> library and the <b>Browse</b> tab, which shows the media browser of the player (Music Assistant, Spotify, Chromecast, local Media…).</p>
<ul><li><b>Player</b>: the object’s own entity or the card entity. It can also be chosen by a Select (“Entity by selection”).</li>
<li>A playlist, album or artist <b>opens</b> with a tap and shows its tracks; the arrow at the top returns. A track plays with a tap (or is added to the queue – setting <i>Tap on a track</i>).</li>
<li>Each row has the buttons <b>Play</b> (replaces the queue) and <b>Add to queue</b>; you can show only Play, or none.</li>
<li><b>View</b>: the button next to the search field switches between <b>rows</b>, <b>small icons with text</b> (several columns) and <b>large icons with the text below</b>. The choice is remembered in the browser; the default view, the icon sizes, the maximum width of the search field (it fills the row by default) and the button itself are set in the object (<i>Library and playback</i> and <i>Look</i>).</li>
<li>The search field searches the Music Assistant library and the providers (Music Assistant tabs) or filters the list (Browse tab).</li>
<li>The Music Assistant config entry is found automatically (it needs a user with admin rights); if it fails, fill in <i>Music Assistant config entry ID</i>.</li>
<li>Tabs, sorting, number of items, row height, pictures, colors and texts are configurable. Text color and font are set like on other objects.</li></ul>
<p>For a bigger player put the object into a popup card (the <i>Open popup</i> action) or into another view of the card and switch to it with a button.</p>`, ['media']),
    T('k-graph', 'Object kinds', 'Graph', `<p>A history graph of a numeric entity (or attribute) for a chosen number of hours – line, fill, points, a bubble with the value on mouse-over.</p>`, ['graph']),
    T('k-gauge', 'Object kinds', 'Gauge', `<p>An arc with color bands and a needle. Bands have a from / to range and a color; “only up to the value” colors the bands only up to the current value. The value can come from an attribute (e.g. <code>current_temperature</code>).</p>
<p>The <b>Texts</b> block works as on the slider (text, position, font, color, background, padding X / Y, text shadow and box shadow), e.g. <code>{value}</code> in the middle of the dial.</p>`, ['gauge']),
    T('k-ticker', 'Object kinds', 'Ticker (Crawl / Roll / Activity)', `<p>An item whose text is a template can be hidden completely, icon included, while the template returns an empty text – tick “Hide the whole item (icon too) while its text is empty” in the item.</p><p>A status line with several short messages – for example heating errors, the state of the septic tank, the weather. The object has a width, height, background color and rounding like other objects; the messages are its <b>items</b>.</p>
      <p><b>Item</b>: an icon (<code>mdi:…</code> or an image from the Library), a text (also the Template helper) with its own size, font and color, an optional entity, an optional condition <i>Show the item only when…</i> (the entity or its attribute is / is not / contains / is above / is below…) and an optional action (tap, hold, double tap).</p>
      <p><b>Modes</b>:</p>
      <ul><li><b>Crawl</b> – the items move in an endless loop, by default from left to right (direction, speed, gap, pause under the mouse and fading edges can be set).</li>
      <li><b>Roll</b> – the items change one by one from the bottom up (how long each one is shown, how long the change takes, alignment).</li>
      <li><b>Activity</b> – a log: when the text of an item changes (and the item is shown), a new record is added (optionally with the time). By default all records are listed under each other, the newest on the top, and a new record pushes the others down (make the object tall enough for the rows you want to see); the log can also be shown as Crawl or Roll. With <i>Show the time of the change</i> for a trend arrow after the text (rising / falling / unchanged number, with your own icons and colors) tick <i>Show a trend arrow</i> in the item – it compares the first number in the text with its previous value (Activity: with the previous record; Crawl / Roll: with the last value seen since the page was loaded); for a number that jitters (e.g. a pressure ±0.1) set <i>Activity: record only a change of at least</i> in the item – a smaller change than that (against the last recorded value) is not recorded; with <i>Show the time of the change</i> a <i>Look of the time</i> block appears: position (right of the text, left before the icon, above or below the text), alignment above / below, distance, font size, weight, font, style, letter case, spacing and color. It lives in the browser, a reload starts it again; the current values can be added at the start.</li></ul>
      <p>An item whose condition is not met is not shown at all, so the line contains only what matters now. “Text when nothing is shown” appears when no item is shown.</p>`, ['ticker', 'crawl', 'roll', 'activity']),
    T('k-shape', 'Object kinds', 'SVG (drawing, outline, shape)', `<p>The <b>SVG</b> object shows any SVG: one picked from the <b>library</b>, one you import from a file, or one you draw yourself with lines and curves (a blob, a cut-out, an outline traced from a picture). There is only one kind of SVG – whether it has one layer or many does not matter. (The object used to be called <i>Shape</i>; older Shape objects and saved shapes work as before.)</p>
<ul><li><b>Colors</b> (the choice in the SVG section): <i>Own colors of the SVG</i> draws the file as it is – its colors, gradients and groups (an icon, a logo, a multi-color drawing); <i>One color or gradient</i> fills the whole drawing with the color of the object (or a gradient) – a silhouette or a mask. The shadow and the animation work in both. Drawing it yourself starts in <i>One color</i>; an SVG picked from the library starts in <i>Own colors</i>.</li>
<li><b>Use an SVG</b>: <b>From library…</b> picks an SVG from the Assets Library (a new object takes the proportions of the drawing, an existing one keeps its size). <b>Draw SVG…</b> (<b>Edit SVG…</b>) opens the SVG editor: set the size and position of the object first; the part of the card (or the picture) under the object is shown as a background (<i>card below</i>, with an opacity slider) so you can trace it. Every line and curve of an SVG is an editable layer.</li>
<li>When the SVG is there, the other settings appear: <b>Colors</b>, <b>Gradient fill</b> (2–3 colors and an angle), <b>Stroke</b> (these three in <i>One color</i>), <b>Shadow</b> (outer and inner, follows the curve), <b>Animation</b>, blend and mask. Card and object states can change them like for other objects.</li>
<li><b>Library</b> (needs the integration Assets Library): <b>Save to library…</b> stores the drawing as an <b>SVG file</b> (the layers stay separate paths, so it can be edited again; an SVG with own colors is stored as it is). The library knows only <i>Images</i> and <i>SVG</i> – an SVG is an SVG, however it was made. The look of the object (color, gradient, shadow, animation) is not part of the file; it stays in the object. Older saved <i>shapes</i> (<code>.json</code>) are listed as SVG too and still load with their look (<i>Also apply the look</i>).</li>
<li><b>Outline thickness</b> (the <i>outline</i> field in the top bar of the shape editor): sets how thick the line of the drawing is, so a thin line can be used for precise drawing. It is only a help in the editor and does not change the shape. In the Assets Library the pencil-curve icon of a shape opens it in this editor and <i>Apply to the shape</i> saves it back into the same file.</li>
<li><b>Merge layers</b> (button in the shape editor): keeps only the resulting outline – Subtract / Union / Intersect are calculated and the separate layers disappear, so the editor opens with a single layer next time. Ctrl+Z takes it back until you press Apply.</li>
<li><b>Import ▾ / Export ▾</b> (top bar of the Shape editor): <i>Import</i> adds the lines, curves and shapes of an SVG – <i>From the library…</i> (an SVG or an older saved shape), <i>From a file…</i> (e.g. from Inkscape, Illustrator, Figma) or <i>Paste SVG code…</i> – as <b>new layers</b>, each line or curve one editable path. The whole import is scaled to fit the object (the proportions are kept) and centered; transforms of the file (groups, Inkscape layers, rotation, scale) are baked into the points. Texts, pictures and <code>use</code> elements are skipped with a note. <i>Export</i> saves the drawing as an SVG: <i>Save to the library…</i>, <i>Download .svg</i> or <i>Copy SVG code</i>. In an object with <i>Own colors</i> an import keeps the colors of the file; otherwise the layers get the editor look for tracing. Ctrl+Z takes an import back.</li>
<li><b>Outline</b> (side panel of a selected path, rectangle or ellipse): <b>Simplify</b> fits the outline with a few smooth curves again – handy after Subtract / Union / Merge, whose results are made of many short pieces; <i>precision</i> (px) is the largest allowed difference from the original (smaller = closer, more points), sharp corners stay sharp. <b>Offset</b> adds a new layer with the outline grown by the given px everywhere (a negative number shrinks it), with round or sharp corners. For an outline made of straight edges the result is exact: straight edges stay straight, corners stay corners and the rounded corners are true circular arcs (every point is the given distance from the original, within 0.001 px). An outline with curves is followed to 0.05 px. Only closed outlines can be offset.</li>
<li><b>Continue the path</b>: an open path (a line or curve that was finished without closing) can be extended – <i>Continue from the end</i> / <i>Continue from the start</i> in the side panel, or with the pen click its end point. Add points as usual, double-click to finish, click its first point to close it; Esc / Cancel keeps the path as it was.</li>
<li><b>Merge selected</b> (appears in the side panel when two or more layers are selected): merges only the selected layers into one path and leaves the others as they are. Subtract / Union / Intersect between the selected layers are applied; the merged layer keeps the look of the last selected one and takes the place of the topmost selected layer. Ctrl+Z takes it back.</li>
<li><b>Resizing and rotating on the canvas</b>: drag a handle with <b>Shift</b> to keep the proportions, with <b>Ctrl</b> to resize from the center, or with <b>Ctrl+Shift</b> for both. The same works on the layer handles inside the shape editor, and holding <b>Alt</b> there turns the corners of the selected layer(s) into rotation handles too (rectangles and ellipses become editable paths when rotated). Hold <b>Alt</b> and the corners turn into a rotation icon – drag it to rotate the whole object around its center (Alt+Shift = steps of 15°).</li>
<li><b>More room to draw</b>: dragging the edge of the object on the canvas stretches the drawing with it. To make the area bigger <b>without touching the drawing</b>, open <b>Edit SVG…</b> and press <b>Area…</b>: enter how many px to add on the left, top, right and bottom (a negative number takes some away). The drawing keeps its size and its place on the card; when you press <b>Apply to the shape</b> the box of the object grows (and moves) accordingly. The card below stays under the drawing, so you can go on tracing.</li>
<li><b>Edit SVG…</b> opens the editor again with all layers as you left them. In <i>Own colors</i> the editor keeps the color of every layer; texts, filters and gradients of a file are not kept as layers (a gradient layer gets a plain color) – an SVG that is only displayed and never edited stays exactly as it is. <b>Fit to the drawing</b> crops the object box to the outline (the drawing stays in place, only X / Y / width / height change; the stroke is included). <b>Keep proportions</b> does not stretch the drawing when the object is resized; <b>Even-odd fill</b> (One color) makes overlapping parts holes.</li>
<li>An SVG object can also be used as a <b>mask</b> for another object (<i>Use this object as a mask</i>; it uses the outline). The object and the mask need a width and a height in px and an absolute position; the mask may reach outside the object.</li>
<li>The <b>Image</b> object shows pictures only (PNG, JPEG, WebP, GIF, AVIF). For an SVG use this object.</li></ul>
<p>How to draw: see <b>SVG editor</b>.</p>`, ['shape', 'svg', 'draw', 'outline', 'mask', 'blob', 'icon']),
    T('k-svg', 'Object kinds', 'SVG editor', `<p>The same editor is used for a free drawing (<b>SVG editor</b> in the left column – draw, import from or save to the Assets Library, animate) and for the drawing of an SVG object (<b>Edit SVG…</b> – the size is the box of the object; <b>Apply to the shape</b> confirms).</p>
<ul><li><b>Tools</b>: rectangle, ellipse, line and pen. With the pen click points, drag to pull out a curve, click the first point (or double-click) to finish. Several layers are allowed; layers can be hidden, reordered, duplicated, flipped.</li>
<li><b>Points</b>: select a path to see its points. Drag a point or its purple handles (<b>Alt</b> moves one handle only). <b>Double-click the outline</b> adds a point (a rectangle, ellipse or line is converted to a path first – or use <i>Convert to a path</i>); double-click a point switches corner ⇄ smooth. <b>Alt + drag on a point</b> pulls out curve handles; <b>Alt + drag on the outline</b> adds a point and bends it. <b>Delete</b> removes the point.</li>
<li><b>Copying layers</b>: Ctrl + D (or <i>Duplicate</i>) copies the selected layers next to the originals; Ctrl + C and Ctrl + V (or <i>Copy</i> / <i>Paste</i>) copy them also into another drawing or another Shape – the editor remembers what you copied. Ctrl + X cuts, Ctrl + A selects all layers. A live Subtract / Union / Intersect link is kept when both layers are copied together.</li>
<li><b>Several layers</b>: Shift / Ctrl + click adds or removes a layer (in the canvas or in the list), dragging a rectangle on the empty canvas selects every layer it touches. Drag one to move them all, the arrow keys move them, Delete removes them. <b>Rotating</b>: hold <b>Alt</b> and the corners of the selection turn into rotation handles – drag one to rotate the layer(s) around the center of the selection (Alt+Shift = steps of 15°); rectangles and ellipses become editable paths. <b>Ctrl</b> while dragging a size handle resizes from the center (Ctrl+Shift keeps the proportions).</li>
<li><b>Several points</b>: Shift + click adds or removes a point, dragging a rectangle on the empty canvas selects the points inside it. Dragging one moves all, Delete removes all.</li>
<li><b>Combine with a layer (live)</b>: a layer can act on another one – <b>Subtract</b> (cuts this one out of it), <b>Union</b>, <b>Intersect</b>. Both layers stay (the acting one is drawn red dashed and marked − + ∩ in the list) and you can keep editing them; <i>Merge permanently</i> turns the result into one ordinary path. The result is made of short straight pieces. A layer with a timeline animation or an imported part cannot take part. The layers are saved with the Shape, so the operation can be changed later.</li>
<li><b>Timeline</b> (icons): keys for move, rotate, scale, opacity, fill, stroke, drawing and morph; exported as CSS animation (morph as SMIL).</li>
<li><b>Snap</b> and <b>grid</b> help with precise drawing; Ctrl + mouse wheel zooms.</li></ul>`, ['svg', 'editor', 'path', 'points', 'subtract', 'union', 'intersect', 'timeline', 'curve']),
    T('k-camera', 'Object kinds', 'Camera', `<p>An image from <code>camera.*</code> (refreshed picture or live stream), <code>image.*</code> or from a URL with a refresh interval. Refreshing is flicker-free. <b>Aspect ratio</b> (in <i>Size and position</i>) keeps the proportions: set the width or the height and the other follows.</p>
      <p><b>Snapshot source</b>: <i>Home Assistant</i> uses the entity picture (for a Frigate camera this is the small detect-stream frame, e.g. 640 × 360). <i>go2rtc frame</i> takes a frame of the main stream, which is sharper: fill in the <b>go2rtc address</b> (e.g. <code>http://192.168.0.20:1984</code>) and the <b>Stream name</b>; <b>Load streams from go2rtc</b> reads the names (needs <code>api: origin: "*"</code> in the go2rtc config). A dashboard opened over <b>https</b> cannot load an <code>http://</code> address (the browser blocks it) – there the picture of the camera entity from Home Assistant is shown instead, automatically; use an https address of go2rtc to keep the sharper frame also there.</p>
      <p><b>Show by default</b> (a <code>camera.*</code> entity is needed) chooses whether the picture starts as a refreshed <i>Snapshot</i> or as the <i>Live stream</i>. <b>Live / Snapshot button on the picture</b> adds a button (corner of your choice) that switches between the two on the dashboard; the mode is not stored and the button is not clickable in the editor.</p>
      <p><b>Loading…</b> – while a live stream starts, the Camera object shows a spinner and a text (<i>Show “Loading…” until the live stream is stable</i>, on by default; the text can be changed). The stream appears as soon as it runs smoothly, at the latest after 5 seconds.</p>
      <p><b>Digital zoom.</b> Turn on <b>Digital zoom</b> in the Camera section and the picture (a snapshot or the live stream) can be enlarged: the mouse wheel zooms around the pointer, dragging moves the picture, zooming out fully returns the normal view. On a touch screen two fingers zoom and move the picture, one finger moves it only while it is zoomed (otherwise the page scrolls as usual), pinching back to 1× returns the normal view. <b>Maximum zoom</b> limits the enlargement (6× by default). The picture is only enlarged – a stream is not sharper than the camera sends it. While the wheel is over a camera with zoom on, the page does not scroll with it. While a finger moves or pinches the zoomed picture, the page does not “pull to refresh” in the browser. A kiosk app (Kiosk Satellite, Fully Kiosk, the Home Assistant app) may have its own <i>Pull to refresh</i> – switch it off in the app settings, a card cannot block it. The zoom returns to the normal view when the tab is changed.</p>
      <p><b>Show a camera live in another Camera object.</b> Add a Camera object (best in its own, e.g. hidden, tab) and turn on <b>This camera is a live target</b> (section <i>Entity</i>). On the small camera windows choose the action <b>Show Camera live in…</b> and pick the target (only live targets are listed). A tap opens the tab with the target, which shows the tapped camera live; a click anywhere (or Esc) stops it and returns to the previous tab. Combine it with the tab animations (e.g. Zoom + <i>Invert when leaving this tab</i>).</p>`, ['camera']),
    T('k-vacuum', 'Object kinds', 'Vacuum map', `<p>Shows where a robot vacuum is and where it has driven – drawn over <b>your own picture</b> (a floor plan, a drawing, a photo) instead of the colored map of the integration.</p>
<p><b>Map data.</b> The object reads the map data that some vacuum integrations embed in a camera picture (the Valetudo format), for example <code>camera.dreame_d9_map_data</code> of the Dreame integration (also Xiaomi / Roborock integrations with a “map data” camera). This entity is usually <b>disabled</b>: Settings → Devices &amp; services → Entities → search for <code>map_data</code> → ⚙ → <i>Enabled</i>. Its own picture only says “Please install the Valetudo Map Card” – that is fine, the data are hidden inside. You can also enter the <code>vacuum.*</code> entity; its <code>camera.&lt;name&gt;_map_data</code> is used.</p>
<p><b>Background picture</b>: any picture with the same layout as your home (from the Library or a <code>/local/…</code> path). Without a picture only the background color of the object is shown.</p>
<p><b>Align the map…</b> opens a window where the walls of the vacuum are shown in a bright color over your picture. Drag moves them, the buttons change the size (also only the width or only the height; the mouse wheel does <b>not</b> change the size), <b>Ctrl + wheel</b> zooms the view (the picture and the map together, for fine details; <b>Space + drag</b> or the middle mouse button moves the zoomed view, the zoom buttons next to the zoom value do the same) (for a floor plan that is not to scale), <b>Alt + drag</b> or a right-button drag rotates them (Shift = 15° steps), the arrow keys move by 1 px (Shift = 10 px). Buttons rotate by 90° or 1°, mirror the map, make it narrower / wider / lower / taller, or fit the whole map again. <b>By rooms</b> (the choice <b>Align: Whole map / By rooms</b> above the picture) lets you align every room separately, which helps with a damaged or distorted map: first align the whole map roughly, then choose <i>By rooms</i>, click a room in the picture (or its name in the row above) and move, resize, rotate it or add numbered points only for that room; <i>All rooms</i> works on the whole map again, and <b>Fit</b> with a room chosen resets only that room. In this mode the walls are drawn as the outlines of the rooms, so each room keeps its own walls. It needs the rooms (segments) in the map data. <b>Card below</b> (with an opacity slider) shows the part of the card that lies under the object – e.g. a floor plan in the card background – so you can align the map to it directly; the own background of the object is left out while it is on.</p>
<p><b>Corners (perspective).</b> For a 3D picture (seen at an angle, the far side smaller) press <b>Corners</b>: four round handles appear in the corners of the map. Drag each one onto the same corner of the <b>floor</b> in your picture – the map bends to the perspective, and the path, the robot and the charger follow it. Moving, sizing and rotating still work afterwards. <i>Remove the perspective</i> returns the corners.</p>
<p><b>Points (the most exact fit).</b> First align the map roughly, then press <b>Points</b>. Click a corner of the colored vacuum walls – the nearest wall corner is picked and gets an orange number. Then click the same corner in your picture – the number turns green and the map bends so that this place fits exactly. Add more points the same way (4 points in the corners of the home are a good start, then 2–3 per room where it still does not fit). Between the points the map stretches smoothly, so it fits also a drawing that is not to scale or a 3D picture. A green point can be dragged to a better place, a right click deletes it (or the ✕ buttons under the picture). A drag on an empty place still moves the whole map; Esc cancels a picked point. With points the map is pinned to them – moving or sizing the whole map then changes little. <b>Save</b> stores the alignment. Without an alignment the whole map is fitted into the object, turned like the map of the integration. Keep the proportions of the object after aligning (Shift while dragging a corner).</p>
<p><b>Walls, floor and rooms</b>: the walls of the vacuum map can be shown in any color or turned off (when your picture already has walls); the floor and the rooms can be shown as colored areas (rooms being cleaned in their own color). The map data contain only the rooms of the current cleaning.</p>
<p><b>Path</b>: the route of the current (or the last) cleaning, color and width. <b>Robot and charger</b>: an <code>mdi:</code> icon (or <code>dot</code>), color and size; the robot icon turns with the robot – if it points the wrong way, use <i>Icon direction correction</i>.</p>
<p>The map is downloaded when the integration updates it (at most every 1.5 s). The object is display only and does not take clicks.</p>`, ['vacuum']),
    T('k-keypad', 'Object kinds', 'Keypad', `<p>A numeric keypad with a display. It is fully stylable (key and display color, rounding, border, shadow, fonts, pressed look, function key icons and texts) and has its own states, so e.g. the keys can change color with the state of an alarm.</p>
<p><b>Code and action</b> decides what happens when the code is confirmed (the ✓ key, or automatically after a set number of digits):</p>
<ul>
<li><b>Alarm panel</b> – calls <code>alarm_control_panel.alarm_disarm</code> / <code>alarm_arm_*</code> on the object entity (for example <code>alarm_control_panel.alarmo</code> from the Alarmo integration) with the entered code. “Automatic” arms the alarm when it is disarmed and disarms it otherwise. Turn on “Show the entity state” in the Display block to see “Armed away” etc. when nothing is typed.</li>
<li><b>Call a service</b> – any <code>domain.service</code> with JSON data; write <code>{{code}}</code> where the code should go.</li>
<li><b>Write the code into an entity</b> – <code>input_text</code>, <code>text</code> or <code>input_number</code> via <code>set_value</code>.</li>
<li><b>Only fire an event</b> – the card fires <code>mcd2-keypad</code> with <code>detail.code</code> and nothing else happens.</li>
</ul>
<p>A wrong code (the service fails) shakes the display; a correct one flashes it. Other options: random key positions, a code length for automatic confirmation, clearing a half-entered code after some seconds, vibration, digit labels and which keys are in the bottom corners.</p>`, ['keypad']),
    T('k-switch', 'Object kinds', 'Switch', `<p>A sliding on / off switch. Clicking toggles the entity (<code>switch</code>, <code>light</code>, <code>input_boolean</code>, <code>fan</code>…; a <code>lock</code> locks / unlocks, a <code>cover</code> toggles position), the state is displayed accordingly. Without an entity it only changes the look. It has track and thumb colors for both states, size and rounding, shadow, vertical orientation, texts in the track (ON / OFF), icons in the thumb and a configurable animation. Inverted state is handy when the entity “off” = on.</p>`, ['switch']),
    T('k-pager', 'Object kinds', 'View switcher', `<p>Dots or tabs (with names, icons, both) for the card’s views. The active view is highlighted, a click switches. By default it is on all views. You set the view icon in the views bar.</p>`, ['pager']),
  ];

  window.MagicCardsHelp = { version: VERSION, topics: TOPICS, examples: EXAMPLES };
  window.dispatchEvent(new Event('mc-help-ready'));
  console.info('%c MAGIC-CARDS-HELP %c ' + VERSION + ' ', 'color:#fff;background:#7e57c2;font-weight:700', 'color:#7e57c2;background:#fff;font-weight:700');
})();
