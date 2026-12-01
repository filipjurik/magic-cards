/* magic-cards-help (v1.3.0) – návod a príklady pre Magic Cards
 * Načíta ho editor karty magic-cards až pri otvorení pomoci alebo príkladov (nespomaľuje dashboard).
 * Ten istý obsah slúži ako zdroj pre webový manuál.
 *
 * window.MagicCardsHelp = {
 *   version,
 *   topics:   [{ id, title, group, html, kinds? }]   – kapitoly pomoci (html je jednoduché HTML)
 *   examples: [{ id, name, desc, icon, config }]      – hotové karty; entity sú zástupné (napr. light.priklad)
 * }
 * Zástupné entity končia „.priklad“ – editor pri vložení ponúkne ich výmenu za skutočné entity rovnakej domény.
 */
(() => {
  const VERSION = '1.3.0';

  /* ───────────── pomocné skratky pre príklady ───────────── */
  const flexC = { display: 'flex', 'align-items': 'center', 'justify-content': 'center' };
  const flexL = { display: 'flex', 'align-items': 'center', 'justify-content': 'flex-start' };
  const txt = (id, name, text, css) => ({ id, name, kind: 'text', text, css: Object.assign({ color: 'rgba(255, 255, 255, 1)', 'font-size': '16px', 'font-weight': '600' }, flexL, css) });
  const ico = (id, name, icon, css, extra) => Object.assign({ id, name, kind: 'icon', icon, css: Object.assign({ color: 'rgba(255, 255, 255, 1)' }, flexC, css) }, extra || {});
  const box = (id, name, css, extra) => Object.assign({ id, name, kind: 'box', css }, extra || {});
  const pa = (svc, data) => Object.assign({ action: 'perform-action', perform_action: svc }, data ? { data } : {});

  const EXAMPLES = [
    /* ═════ 1. svetlo ═════ */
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
    /* ═════ 2. prehrávač ═════ */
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
    /* ═════ 3. termostat ═════ */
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
    /* ═════ 4. senzor s grafom ═════ */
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
          { id: 'graf', name: 'Graf', kind: 'graph', css: { left: '0px', top: '96px', width: '320px', height: '74px', background: 'transparent' },
            graph: { hours: '24', line: 'rgba(77, 208, 225, 1)', fill: 'rgba(77, 208, 225, 0.18)', lw: '2', hover: true } },
        ],
      },
    },
    /* ═════ 5. karta s pohľadmi ═════ */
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
    /* ═════ 6. popup karta ═════ */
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
<li><b>Card</b> – settings of the whole card: entity, size, background, card states, actions.</li>
<li><b>Design</b> – the canvas with objects. Add objects with the buttons <i>+ Rectangle, + Text…</i>, move them by dragging, resize them with the handles.</li>
<li>On the right (or below the canvas) are the settings of the selected object, split into blocks.</li>
</ul>
<p>The quickest start: the <b>Examples</b> button – pick a ready-made card and swap the entities for your own.</p>`),
    T('card', 'Getting started', 'Card settings', `
<p>In the <b>Card</b> tab you set:</p>
<ul>
<li><b>Card entity</b> – objects without their own entity inherit it (also the Tap / Hold actions).</li>
<li><b>Size</b> – fixed in px, or empty / in % (the card adapts to the dashboard column). With a % width set the <i>preview width</i> so the canvas matches reality.</li>
<li><b>Background, corners, shadow, border</b> – the look of the card itself.</li>
<li><b>Overflow</b> – <code>visible</code> lets objects extend beyond the card (e.g. album art over the edge).</li>
</ul>`),
    T('objects', 'Objects', 'Working with objects', `
<ul>
<li><b>Selection</b>: click an object on the canvas or in the list. Shift/Ctrl + click or dragging a rectangle selects multiple objects.</li>
<li><b>Move</b>: arrows (1 px), Shift + arrows (10 px), Alt + arrows (0.5 px).</li>
<li><b>Ctrl+D</b> duplicates, <b>Ctrl+C / Ctrl+V</b> copies and pastes, <b>Delete</b> deletes, <b>Ctrl+Z / Ctrl+Y</b> undo / redo.</li>
<li><b>Group</b> groups objects – they move together and can be arranged in a row or column.</li>
<li>In the object list: eye = hide in the editor, lock = lock against moving, arrows = order (what is higher is drawn on top).</li>
</ul>`),
    T('templates', 'Objects', 'Templates – dynamic content', `
<p>Almost every field (text, color, icon, image, CSS) can be a <b>JS template</b> of the form <code>[[[ return … ]]]</code>. It is evaluated on every state change.</p>
<ul>
<li><code>[[[ return entity.state ]]]</code> – the state of the object’s (or card’s) entity.</li>
<li><code>[[[ return entity.attributes.friendly_name ]]]</code> – an attribute.</li>
<li><code>[[[ return states['sensor.temperature'].state + ' °C' ]]]</code> – another entity.</li>
<li><code>[[[ return entity.state === 'on' ? 'orange' : 'gray' ]]]</code> – a color by state.</li>
</ul>
<p>You don’t have to write a template by hand – the <b>Template helper</b> button builds it by clicking (also a Jinja card for testing).</p>`),
    T('states', 'Objects', 'States of objects and the card', `
<p><b>States</b> change the look according to an entity without writing templates: you add a state (e.g. <code>on</code>, <code>&gt; 25</code>, <code>playing</code>) and in it only what should change – color, icon, visibility…</p>
<ul>
<li>States can be combined with the conditions <b>and / or</b>.</li>
<li>“Hide” in a state hides the object completely.</li>
<li>The <b>State preview</b> switch above the canvas shows how the card will look in the given state.</li>
</ul>`),
    T('actions', 'Objects', 'Actions (Tap, Double-tap, Hold)', `
<ul>
<li><b>Toggle</b> – turns the entity on / off.</li>
<li><b>More info</b> – opens the entity dialog.</li>
<li><b>Navigate / Open URL</b> – goes to another dashboard or website.</li>
<li><b>Call service</b> – any HA action; the domain and service are picked from a list, fields depend on the service, the TEST button tries it right away. Data can contain templates (evaluated on click).</li>
<li><b>Switch card view</b> – next / previous / a specific view.</li>
<li><b>Open popup</b> – you pick a popup from the list (a card that has “This card is a popup” turned on), optionally the view it opens on.</li>
</ul>`),
    T('grid', 'Layout', 'Grid', `
<p>Instead of free placement (left / top) you can arrange objects in a <b>grid</b>: you set columns, rows and named areas, and assign an area to an object. The card then adapts to the width – good for mobile.</p>
<p>You open the grid in the Card tab → Layout (grid designer). Objects with the <i>absolute</i> position stay freely placed above the grid.</p>`),
    T('lock', 'Layout', 'Card lock and keypad key', `<p><b>Card lock</b> (Card tab, section “Card lock”) locks the whole card after some seconds without touch. The card is blurred and / or darkened (or brightened) and a lock icon appears in the middle; a tap opens a numeric keypad and the right PIN unlocks the card. Set the PIN with “Set PIN…” (it is stored only as a salted hash), turn on “Lock enabled” and choose the time. Options: lock on page load, tint, icon, a wrong-tries pause, and the “Lock card” action (tap / hold on any object) that locks at once.</p>
<p>You can design the lock yourself with ordinary objects, like a mask: open an object's (or a Group's) settings, section <b>Card lock role</b>, and choose <i>Lock screen</i> (shown on top of the blurred card instead of the built-in icon – tapping it opens the PIN part) or <i>PIN keypad</i> (shown after the tap; put a whole <b>Keypad</b> object or your own keys into a Group and mark the group). Marked objects are hidden while the card is unlocked (in the designer they are always visible), and it works also on cards with views. While the card is locked, the Enter key (and the Keypad object's confirm) checks the PIN. Instead, the PIN can be entered in a <b>popup</b>: make a popup card (“This card is a popup”) with a Keypad object, and pick it in “Enter the PIN in a popup”; a tap on the locked card opens it and it closes after unlocking. Without marked objects or a popup, the built-in icon and keypad are used; the keypad look is set in “Built-in keypad design”.</p>
<p>It protects against accidental or childish touches, not against someone with access to Home Assistant (the same entities can be controlled elsewhere). It does not run in the editor preview, only through the “Lock card” action.</p>
<p><b>Keypad key action</b> – build a keypad of your own shape from ordinary objects: give each object the “Keypad key” action (a digit, backspace, clear or enter). Show the entered code in any text object with the template <code>[[[ return keypad.dots ]]]</code> (also <code>keypad.value</code>, <code>keypad.length</code>, <code>keypad.state</code> = state of the keypad entity, <code>keypad.fb</code> = “ok” / “bad” after a confirmation, <code>keypad.locked</code>). What “Enter” does is set in the Card tab, section “Keypad”, with the same options as the Keypad object (alarm panel such as Alarmo, a service, an entity).</p>`, []),
    T('views', 'Layout', 'Views (multiple screens in a card)', `
<ul>
<li><b>+ View</b> above the Card / Design buttons adds a new view with an empty canvas. What you already have is the <i>Main</i> view.</li>
<li>Each view has its own objects, grid and background; the size is the same as the main card unless you tick <i>Custom size</i>.</li>
<li>Object on all views: the layers icon in the object list.</li>
<li>Switching: the <b>View switcher</b> object, the <b>Switch card view</b> action or swiping.</li>
<li>Transition: slide / fade / no animation, duration in ms and blur.</li>
<li>A popup can open the card on a specific view: <code>magic_cards_popup: { id: media, page: v2 }</code>.</li>
</ul>`),
    T('devices', 'Layout', 'Preview on devices', `
<p>Picking a device in the bar above the canvas (Phone, Tablet, Computer) sets the preview width to the approximate width of the place for the card. The dashed frame shows this place; if the card has a larger fixed width, the overflowing part is hatched.</p>
<p>You find the exact width with the <b>size from dashboard</b> button directly on that device.</p>`),
    T('popup', 'Popup', 'Popup card', `
<ul>
<li>Tick <b>This card is a popup</b> and enter a name. The card is hidden on the dashboard (you can turn that off with the <i>Hide card on dashboard</i> option).</li>
<li>In the <b>Popup settings</b> part set the window: size, position, animation, background, closing and who may see it. The content of the window is always this card. If you don’t enter a width and height, they are taken from the card.</li>
<li>Opening: in another card set the object’s action to <b>Open popup</b> and pick the name. You can also use <code>fire-dom-event</code> with <code>magic_cards_popup: { id: name }</code> or the service <code>magic_cards_popup.open</code> with <code>id: name</code> (also from an automation).</li>
<li>The separate <b>magic-cards-popup</b> card remains for a popup with a whole dashboard or any other card.</li>
</ul>`),
    T('library', 'Library', 'Template library – export, import, My templates', `
<p>The <b>Library</b> button opens a window with the tabs <b>My templates</b>, <b>Examples</b>, <b>Import</b> and <b>Export</b>. A template is a plain <code>.json</code> file – you can send it on, keep it as a backup or put it into Examples.</p>
<ul>
<li><b>Export</b>: in the design select object(s) (Shift/Ctrl + click adds more) and press <b>Export</b>, or on the Export tab pick <i>Whole card</i> (all views, states, settings, popup). Name the template, write a description and tags. Then download it as a file, copy it to the clipboard or save it to <b>My</b>.</li>
<li><b>Entities</b> are replaced with placeholders on export. The recipient picks their own on import. For each you can edit the name they will see. Sample values (state, attributes) help the preview look right even without their entities. Private attributes (location, entity picture, etc.) are not carried over.</li>
<li><b>Images</b> from <code>/local/…</code> are embedded directly into the file (each max 400 kB, 2 MB in total). Larger ones stay as a link.</li>
<li><b>Import</b>: drag a file into the window, paste text or an https address. Before inserting you see a preview, the entity selection and warnings. The card can be added as a <b>new view</b>, inserted as <b>objects</b> into the current view or <b>replace</b> the whole card. Objects are inserted into the current view (or into the selected group).</li>
<li><b>Security</b>: <code>[[[ … ]]]</code> templates are JavaScript that runs in your browser with access to your Home Assistant. So review a foreign template first – the window shows templates, actions (e.g. <code>lock.unlock</code>), external addresses and missing embedded cards. Import with templates requires your consent. The option <i>Import without JS templates and actions</i> removes them.</li>
<li><b>My templates</b> are stored per your user in Home Assistant, so you see them on all your devices. One template can be at most about 3.5 MB.</li>
<li><b>Examples</b> are templates of the same format – they can be saved to My or inserted into the card.</li>
</ul>`),
    /* ── objekty podľa druhu ── */
    T('k-box', 'Object kinds', 'Rectangle', `<p>The basic shape – background (color, gradient, image), corners, border, shadow. Circle = equal width and height + 50 % rounding. Often serves as a base for other objects.</p>`, ['box', 'circle']),
    T('k-text', 'Object kinds', 'Text', `<p>Plain text, HTML or a <code>[[[ … ]]]</code> template. Set the alignment in the Layout (flex) block, the font in the Text block. Long text: <code>white-space: nowrap</code> + <code>text-overflow: ellipsis</code> shortens it with “…”.</p>`, ['text']),
    T('k-icon', 'Object kinds', 'Icon', `<p>An <code>mdi:…</code> icon (or a template). Size: <code>--mdc-icon-size</code>, color: <code>color</code>. With the Tap action it works as a button.</p>`, ['icon']),
    T('k-image', 'Object kinds', 'Image', `<p>An image from a URL, <code>/local/…</code> or a template (e.g. <code>entity.attributes.entity_picture</code> for album art). <i>Fill</i> cover / contain decides the cropping.</p>`, ['image']),
    T('k-card', 'Object kinds', 'Embedded card', `<p>Any other HA card (also custom) inside Magic Cards – e.g. mini-graph-card. You enter the configuration in YAML. Display cards (graphs) pass clicks through by default.</p>`, ['card']),
    T('k-buttons', 'Object kinds', 'Buttons', `<p>A row of buttons with an icon and / or text. Each button has its own action, entity and colors by state (e.g. highlighted when active). Without an action a button does nothing.</p>`, ['buttons']),
    T('k-slider', 'Object kinds', 'Slider', `
<ul>
<li>Mode by domain: brightness, white temperature, color (light), position (cover), volume / track position (player), value (input_number, number).</li>
<li>Shape: straight (horizontal / vertical) or arc. Sensor = display only.</li>
<li>Slider texts with <code>{value}</code>, <code>{name}</code>…, ticks, thumb, fill with a gradient.</li>
<li><b>Note:</b> <i>reverse direction</i> also changes the value (left = max).</li>
</ul>`, ['slider']),
    T('k-select', 'Object kinds', 'Select', `<p>A dropdown list: either for an <code>input_select / select</code> entity, or custom options stored in the browser (“Select on this card”) – such a select can determine the entity of other objects (entity by selection).</p>`, ['select']),
    T('k-group', 'Object kinds', 'Skupina', `<p>A container for other objects. Without dimensions it adapts to its content; objects inside line up in a row / column with a gap. You move the whole group at once.</p>`, ['group']),
    T('k-lyrics', 'Object kinds', 'Song lyrics', `<p>The text of the currently playing track from LRCLIB according to <code>media_player</code>. Timed text highlights the current line; after manual scrolling it returns to the current place after a while.</p>`, ['lyrics']),
    T('k-graph', 'Object kinds', 'Graf', `<p>A history graph of a numeric entity (or attribute) for a chosen number of hours – line, fill, points, a bubble with the value on mouse-over.</p>`, ['graph']),
    T('k-gauge', 'Object kinds', 'Gauge', `<p>An arc with color bands and a needle. Bands have a from / to range and a color; “only up to the value” colors the bands only up to the current value. The value can come from an attribute (e.g. <code>current_temperature</code>).</p>`, ['gauge']),
    T('k-camera', 'Object kinds', 'Kamera', `<p>An image from <code>camera.*</code> (refreshed picture or live stream), <code>image.*</code> or from a URL with a refresh interval. Refreshing is flicker-free.</p>`, ['camera']),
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
