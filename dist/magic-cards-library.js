/* magic-cards-library (v2026.12.0) – library of object and card templates for Magic Cards
 * The card editor loads it only when the Library is opened (it does not slow down the dashboard).
 *
 * Template format (a .json file):
 * {
 *   magic_cards_template: 1,
 *   type: 'object' | 'card',
 *   meta: { id, name, description, author, version, tags[], license, min_version, created },
 *   slots: [{ id, domain, label, demo? }],     – placeholder entities; in the data they appear as @slot:ID@
 *   assets: [{ url, bytes, mime }],            – images embedded directly in the data (data URI)
 *   requires: { custom_cards: [] },
 *   payload: { objects[], state_defs? }  (object)   |   { config }  (card)
 * }
 * The "Community" tab loads the catalog (index.json) from a public GitHub repo (COMMUNITY.repo) and the templates from it.
 * "My templates" are stored for the user in HA (frontend/set_user_data), each under its own key + an index.
 */
(() => {
  if (window.MagicCardsLibrary) return;
  const VERSION = '2026.12.359', FORMAT = 1;
  /* community (the catalog on GitHub, sharing) is turned off; turn on = true */
  const COMMUNITY_ENABLED = false;
  /* the Examples tab is turned off; turn on = true */
  const EXAMPLES_ENABLED = false;
  const KEY_IDX = 'magic_cards_lib_index', KEY_PRE = 'magic_cards_lib_';
  /* community catalog (GitHub): primarily raw.githubusercontent.com, jsDelivr as a backup; both allow CORS */
  const COMMUNITY = { repo: 'filipjurik/magic-cards-library', branch: 'main', ttl: 60 * 60 * 1000, cacheKey: 'mc-lib-community-index' };
  const COMM_BASES = ['https://raw.githubusercontent.com/' + COMMUNITY.repo + '/' + COMMUNITY.branch + '/', 'https://cdn.jsdelivr.net/gh/' + COMMUNITY.repo + '@' + COMMUNITY.branch + '/'];
  /* sharing to the community: the rules must match the check in the repo (scripts/validate.py) */
  const GH_RE = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/;
  const LICENSES = [['MIT', 'MIT – anyone may use it freely'], ['CC-BY-4.0', 'CC BY 4.0 – use with attribution'], ['CC-BY-SA-4.0', 'CC BY-SA 4.0 – with attribution, modifications under the same license'], ['CC0-1.0', 'CC0 – no restrictions']];
  const PUB_MAX = 3000000, PUB_URL_MAX = 6500;
  const SECRET_CHECKS = [['access token (JWT)', /eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\./], ['Bearer-type token', /Bearer\s+[A-Za-z0-9._-]{20,}/i], ['password or key', /(?:token|api[_-]?key|password|secret)"?\s*[:=]\s*"?[A-Za-z0-9+/_-]{16,}/i], ['private IP address', /\b(?:192\.168|10\.\d{1,3}|172\.(?:1[6-9]|2\d|3[01]))\.\d{1,3}\.\d{1,3}\b/]];
  const COMM_PATH = /^templates\/[A-Za-z0-9-]+\/[a-z0-9-]+\/(template\.json|preview\.png)$/;
  const MAX_IMG = 400 * 1024, MAX_IMG_TOTAL = 2 * 1024 * 1024, MAX_SAVE = 3.5 * 1024 * 1024, MAX_IMPORT = 8 * 1024 * 1024;
  const VIEW_BG = ['background', 'background-color', 'background-image', 'background-size', 'background-position', 'background-repeat'];
  const STATIC_DOMAINS = ['air_quality', 'alarm_control_panel', 'automation', 'binary_sensor', 'button', 'calendar', 'camera', 'climate', 'counter', 'cover', 'date', 'datetime', 'device_tracker', 'event', 'fan', 'group', 'humidifier', 'image', 'input_boolean', 'input_button', 'input_datetime', 'input_number', 'input_select', 'input_text', 'lawn_mower', 'light', 'lock', 'media_player', 'number', 'person', 'remote', 'scene', 'schedule', 'script', 'select', 'sensor', 'siren', 'sun', 'switch', 'text', 'time', 'timer', 'todo', 'update', 'vacuum', 'valve', 'water_heater', 'weather', 'zone'];
  const BAD_ATTR = /^(entity_picture|entity_picture_local|access_token|latitude|longitude|gps_accuracy|ip_address|mac|ssid|bssid|password|token|url)/i;
  const RISKY_SVC = /^(lock|alarm_control_panel|shell_command|homeassistant|hassio|script|automation|rest_command|python_script|siren)\./;
  const IMG_RE = /(?:https?:\/\/[^\/"'\\\s)]+)?(?:\/local\/|\/api\/image\/serve\/|\/media\/local\/)[^"'\\\s)]+/g;
  const IMG_EXT = /\.(png|jpe?g|gif|webp|svg|avif|bmp|ico)(\?[^"]*)?$/i;
  const DATA_OK = /^data:image\/(png|jpe?g|gif|webp|svg\+xml|avif|bmp|x-icon|vnd\.microsoft\.icon)[;,]/i;
  const DATA_STRICT = /^data:image\/(png|jpe?g|gif|webp|svg\+xml|avif|bmp|x-icon|vnd\.microsoft\.icon);base64,[A-Za-z0-9+/=]*$/i;
  const slug = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'sablona';
  const kb = (n) => (n < 1024 ? n + ' B' : n < 1048576 ? Math.round(n / 1024) + ' kB' : (n / 1048576).toFixed(1).replace('.', ',') + ' MB');
  const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
  const clone = (o) => JSON.parse(JSON.stringify(o === undefined ? null : o));
  const verCmp = (a, b) => { const x = String(a || '0').split('.').map(Number), y = String(b || '0').split('.').map(Number); for (let i = 0; i < 3; i++) { const d = (x[i] || 0) - (y[i] || 0); if (d) return d; } return 0; };

  /* ═════════════ pure logic (no UI) ═════════════ */
  const deepWalk = (v, fn, key, parent) => {
    fn(v, key, parent);
    if (Array.isArray(v)) v.forEach((x, i) => deepWalk(x, fn, i, v));
    else if (isObj(v)) Object.keys(v).forEach((k) => deepWalk(v[k], fn, k, v));
  };
  const entityRe = (hass) => {
    const ds = new Set(STATIC_DOMAINS);
    Object.keys((hass && hass.states) || {}).forEach((e) => ds.add(e.split('.')[0]));
    return new RegExp('\\b(?:' + [...ds].sort((a, b) => b.length - a.length).join('|') + ')\\.[a-z0-9_]+\\b', 'g');
  };
  /* finds entities in the JSON text: those existing in HA + those that are the value of an "entity…" field. Other "similar" ones are returned as unresolved. */
  function detectEntities(text, payload, hass) {
    const states = (hass && hass.states) || {}, svc = (hass && hass.services) || {};
    const keyed = new Set(), found = [], seen = new Set(), unres = new Set();
    deepWalk(payload, (v, k) => {
      if (typeof k === 'string' && /entit/i.test(k)) {
        (Array.isArray(v) ? v : [v]).forEach((s) => { if (typeof s === 'string' && /^[a-z_]+\.[a-z0-9_]+$/.test(s)) keyed.add(s); });
      }
    });
    const re = entityRe(hass); let m;
    while ((m = re.exec(text))) {
      const e = m[0]; if (seen.has(e)) continue;
      const [d, n] = e.split('.');
      if (states[e] || keyed.has(e)) { seen.add(e); found.push(e); }
      else if (!(svc[d] && svc[d][n])) { seen.add(e); unres.add(e); }
    }
    keyed.forEach((e) => { if (!seen.has(e)) { seen.add(e); found.push(e); } });
    return { found, unresolved: [...unres] };
  }
  function demoOf(st) {
    if (!st) return undefined;
    const out = {};
    Object.keys(st.attributes || {}).forEach((k) => {
      if (BAD_ATTR.test(k)) return;
      const v = st.attributes[k];
      if (typeof v === 'string' && v.length > 200) return;
      if (v && typeof v === 'object' && JSON.stringify(v).length > 300) return;
      out[k] = v;
    });
    return { state: String(st.state), attributes: out };
  }
  const replaceEntities = (text, hass, map) => {
    const keys = Object.keys(map).sort((a, b) => b.length - a.length);
    if (!keys.length) return text;
    return text.replace(new RegExp('\\b(?:' + keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\b', 'g'), (e) => map[e]);
  };
  const TOKEN_RE = /@slot:([a-z0-9_]+)@/g;
  const applyMap = (text, map) => text.replace(TOKEN_RE, (m, id) => (map[id] === undefined ? m : map[id]));
  /* drops empty entities from the values (an unfilled slot) */
  function cleanEmpty(p) {
    deepWalk(p, (v, k, par) => {
      if (isObj(v)) { Object.keys(v).forEach((kk) => { if (/^entity(_id)?$/.test(kk) && v[kk] === '') delete v[kk]; }); }
      else if (Array.isArray(v) && typeof k === 'string' && /entit/i.test(k)) { for (let i = v.length - 1; i >= 0; i--) if (v[i] === '') v.splice(i, 1); }
    });
    return p;
  }
  /* images in the data may only be safe data URI images */
  function scrub(p) {
    deepWalk(p, (v, k, par) => {
      if (typeof v === 'string' && v.indexOf('data:') >= 0 && par !== undefined) {
        if (/^data:/i.test(v.trim()) && !DATA_OK.test(v.trim())) par[k] = '';
        else if (!/^data:/i.test(v.trim())) par[k] = v.replace(/url\(\s*(['"]?)(data:[^)'"]*)\1\s*\)/gi, (m, q, u) => (DATA_OK.test(u.trim()) ? m : 'none'));
      }
    });
    return p;
  }
  /* removes JS templates [[[ … ]]] and actions */
  function stripCode(p) {
    deepWalk(p, (v) => {
      /* strings and action objects that are directly items of a list (e.g. a card's entities: [ '[[[ ... ]]]' ]) */
      if (Array.isArray(v)) { for (let i = v.length - 1; i >= 0; i--) { const x = v[i]; if ((typeof x === 'string' && x.indexOf('[[[') >= 0) || (isObj(x) && typeof x.action === 'string' && x.action !== 'none')) v.splice(i, 1); } return; }
      if (!isObj(v)) return;
      Object.keys(v).forEach((k) => {
        const x = v[k];
        if (typeof x === 'string' && x.indexOf('[[[') >= 0) delete v[k];
        else if (isObj(x) && typeof x.action === 'string' && x.action !== 'none' && k !== 'cond') delete v[k];
      });
    });
    return p;
  }
  function analyze(tpl, core, hass) {
    const R = { templates: [], actions: [], urls: [], customCards: [], unknownKinds: [], images: 0, imageBytes: 0, minVersion: false, needsConsent: false };
    const text = JSON.stringify(tpl.payload);
    const top = tpl.type === 'card' ? (tpl.payload.config && tpl.payload.config.objects) : tpl.payload.objects;
    const kw = (list) => (Array.isArray(list) ? list : []).forEach((o) => { if (isObj(o)) { if (typeof o.kind === 'string' && core.KIND_LABEL && !core.KIND_LABEL[o.kind]) R.unknownKinds.push(o.kind); kw(o.children); } });
    kw(top);
    const seenA = new Set();
    deepWalk(tpl.payload, (v, k) => {
      if (typeof v === 'string') {
        if (v.indexOf('[[[') >= 0) R.templates.push(v.length > 170 ? v.slice(0, 170) + '…' : v);
        if (/^data:image\//i.test(v.trim())) { R.images++; R.imageBytes += v.length; }
      } else if (isObj(v)) {
        if (typeof v.action === 'string' && v.action !== 'none') {
          const svc = v.perform_action || v.service || '';
          const lab = v.action + (svc ? ': ' + svc : '') + (v.url_path ? ': ' + v.url_path : '') + (v.navigation_path ? ': ' + v.navigation_path : '') + (v.popup ? ': ' + v.popup : '');
          if (!seenA.has(lab)) { seenA.add(lab); R.actions.push({ label: lab, risky: RISKY_SVC.test(svc) || v.action === 'url' }); }
        }
      }
    });
    const noData = text.replace(/data:[^"]*/g, '');
    const hosts = new Set(); let m; const ure = /https?:\/\/([^\/"'\\\s)]+)/g;
    while ((m = ure.exec(noData))) { if (!/\.(w3|xmlns)\./.test(m[1]) && m[1] !== 'www.w3.org') hosts.add(m[1]); }
    R.urls = [...hosts];
    const cre = /"type":"custom:([a-z0-9_-]+)"/g, cs = new Set();
    while ((m = cre.exec(text))) cs.add(m[1]);
    cs.forEach((n) => { if (/^(magic-cards|mcd2-)/.test(n)) return; R.customCards.push({ type: 'custom:' + n, present: !!customElements.get(n) }); });
    R.unknownKinds = [...new Set(R.unknownKinds)];
    R.minVersion = !!(tpl.meta && tpl.meta.min_version && verCmp(tpl.meta.min_version, core.VERSION) > 0);
    R.needsConsent = R.templates.length > 0 || R.actions.some((a) => a.risky);
    return R;
  }
  function validate(tpl) {
    if (!isObj(tpl) || typeof tpl.magic_cards_template !== 'number') throw new Error('This is not a Magic Cards template (“magic_cards_template” is missing).');
    if (tpl.magic_cards_template > FORMAT) throw new Error('The template is in a higher format version (' + tpl.magic_cards_template + '). Update Magic Cards.');
    if (tpl.type !== 'object' && tpl.type !== 'card') throw new Error('Unknown template type: ' + tpl.type);
    if (!isObj(tpl.payload)) throw new Error('The template has no content (“payload”).');
    if (tpl.type === 'object' && !(Array.isArray(tpl.payload.objects) && tpl.payload.objects.length && tpl.payload.objects.every(isObj))) throw new Error('The object template contains no object.');
    if (tpl.type === 'card' && !isObj(tpl.payload.config)) throw new Error('The card template contains no configuration.');
    tpl.meta = isObj(tpl.meta) ? tpl.meta : {};
    if (!tpl.meta.name) tpl.meta.name = tpl.type === 'card' ? 'Card' : 'Object';
    if (!tpl.meta.id) tpl.meta.id = 'local/' + slug(tpl.meta.name);
    tpl.slots = Array.isArray(tpl.slots) ? tpl.slots.filter((s) => isObj(s) && /^[a-z0-9_]+$/.test(s.id || '')) : [];
    if (!Array.isArray(tpl.meta.tags)) tpl.meta.tags = [];
    return tpl;
  }
  /* examples from the helper (a config with placeholder entities domena.priklad) → template */
  function exampleToTpl(ex) {
    const text = JSON.stringify(ex.config), hold = [...new Set(text.match(/\b[a-z_]+\.priklad\b/g) || [])];
    const slots = hold.map((e, i) => ({ id: 's' + (i + 1), domain: e.split('.')[0], label: 'Entity (' + e.split('.')[0] + ')' }));
    let t = text; hold.forEach((e, i) => { t = t.split(e).join('@slot:s' + (i + 1) + '@'); });
    return { magic_cards_template: FORMAT, type: 'card', meta: { id: 'priklady/' + ex.id, name: ex.name, description: ex.desc || '', author: 'Magic Cards', icon: ex.icon, version: '1.0.0', tags: [] }, slots, assets: [], payload: { config: JSON.parse(t) } };
  }

  /* ═════════════ My templates (user_data in HA) ═════════════ */
  const ws = (hass, msg) => { if (!hass || !hass.callWS) return Promise.reject(new Error('Home Assistant is not connected.')); return hass.callWS(msg); };
  async function listMine(hass) { const r = await ws(hass, { type: 'frontend/get_user_data', key: KEY_IDX }); return Array.isArray(r && r.value) ? r.value : []; }
  async function getMine(hass, key) { const r = await ws(hass, { type: 'frontend/get_user_data', key }); return r && r.value; }
  async function saveMine(hass, tpl, mode) {
    const text = JSON.stringify(tpl);
    if (text.length > MAX_SAVE) throw new Error('The template is too large (' + kb(text.length) + '). The limit for storing in HA is about ' + kb(MAX_SAVE) + ' – export it to a file or create it without embedded images.');
    let idx = await listMine(hass);
    let ent = idx.find((e) => e.id === tpl.meta.id);
    if (ent && mode === 'new') { let n = 2; const base = tpl.meta.id; while (idx.some((e) => e.id === base + '-' + n)) n++; tpl.meta.id = base + '-' + n; ent = null; }
    const key = ent ? ent.key : KEY_PRE + Math.random().toString(36).slice(2, 10);
    await ws(hass, { type: 'frontend/set_user_data', key, value: tpl });
    const entry = { key, id: tpl.meta.id, name: tpl.meta.name, type: tpl.type, description: tpl.meta.description || '', tags: tpl.meta.tags || [], version: tpl.meta.version || '', author: tpl.meta.author || '', updated: new Date().toISOString(), size: text.length };
    idx = idx.filter((e) => e.key !== key); idx.unshift(entry);
    await ws(hass, { type: 'frontend/set_user_data', key: KEY_IDX, value: idx });
    return entry;
  }
  async function deleteMine(hass, key) {
    let idx = await listMine(hass);
    idx = idx.filter((e) => e.key !== key);
    await ws(hass, { type: 'frontend/set_user_data', key: KEY_IDX, value: idx });
    await ws(hass, { type: 'frontend/set_user_data', key, value: null });
  }
  const findMine = async (hass, id) => (await listMine(hass)).find((e) => e.id === id);

  /* ═════════════ Community (catalog on GitHub) ═════════════ */
  async function commFetch(path) {
    let last;
    for (const base of COMM_BASES) {
      try {
        const r = await fetch(base + path, { cache: 'no-store' });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const t = await r.text();
        if (t.length > MAX_IMPORT) throw new Error('The file is too large.');
        return t;
      } catch (e) { last = e; }
    }
    throw last || new Error('Download failed.');
  }
  const commEntryOk = (e) => isObj(e) && typeof e.id === 'string' && typeof e.author === 'string' && typeof e.name === 'string' && (e.type === 'object' || e.type === 'card') && typeof e.path === 'string' && COMM_PATH.test(e.path) && (e.preview == null || (typeof e.preview === 'string' && COMM_PATH.test(e.preview)));
  async function loadCommunity(force) {
    let cached = null;
    try { cached = JSON.parse(localStorage.getItem(COMMUNITY.cacheKey) || 'null'); } catch (e) { /* */ }
    if (!force && cached && Array.isArray(cached.list) && Date.now() - cached.ts < COMMUNITY.ttl) return { list: cached.list, ts: cached.ts, stale: false };
    try {
      const idx = JSON.parse(await commFetch('index.json'));
      if (!isObj(idx) || !Array.isArray(idx.templates)) throw new Error('The catalog has an invalid format.');
      const list = idx.templates.filter(commEntryOk);
      const ts = Date.now();
      try { localStorage.setItem(COMMUNITY.cacheKey, JSON.stringify({ ts, list })); } catch (e) { /* */ }
      return { list, ts, stale: false };
    } catch (e) {
      if (cached && Array.isArray(cached.list)) return { list: cached.list, ts: cached.ts, stale: true, error: e };
      throw e;
    }
  }
  const COMM_TPL = new Map();
  async function sha256Hex(text) {
    if (!(window.crypto && crypto.subtle)) return null; /* HA over http: not available, the check is skipped */
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  /* downloads a template from the catalog; verifies the checksum and format; sets the ID to author/id so that templates of different authors do not mix */
  async function getCommunityTpl(e) {
    const ck = e.path + '|' + (e.sha256 || '');
    if (!COMM_TPL.has(ck)) {
      const text = await commFetch(e.path);
      if (e.sha256) { const got = await sha256Hex(text); if (got && got !== e.sha256) throw new Error('The file does not match the catalog (it may be updating right now). Try refreshing the catalog.'); }
      let j; try { j = JSON.parse(text); } catch (er) { throw new Error('The template file is not valid JSON.'); }
      COMM_TPL.set(ck, j);
    }
    const t = JSON.parse(JSON.stringify(COMM_TPL.get(ck)));
    validate(t);
    t.meta.id = e.author + '/' + e.id; t.meta.author = e.author;
    return t;
  }

  /* the template ID in the catalog is created from the name; the catalog entry is looked up by author (case-insensitive) and ID */
  const commId = (name) => (slug(name).slice(0, 64).replace(/-+$/, '')) || 'template';
  const commFind = (list, author, id) => (Array.isArray(list) ? list : []).find((e) => String(e.author).toLowerCase() === String(author).toLowerCase() && e.id === id);
  const nextPatch = (v) => { const x = String(v || '1.0.0').split('.').map((n) => parseInt(n, 10) || 0); while (x.length < 3) x.push(0); return x[0] + '.' + x[1] + '.' + (x[2] + 1); };
  /* adjusts the template into a shape that passes the catalog check, and checks it (the same as CI in the repo); `version` overrides the version (on update) */
  function communityPrepare(tpl, author, license, core, hass, version) {
    const errors = [], notes = [];
    const m = tpl.meta || {};
    const id = commId(m.name);
    const tags = [...new Set((Array.isArray(m.tags) ? m.tags : []).filter(Boolean).map(slug))].slice(0, 10);
    const semver = (v) => /^\d+\.\d+\.\d+$/.test(String(v || ''));
    const meta = { id, name: String(m.name || '').trim(), description: String(m.description || '').trim(), author, version: semver(version) ? version : (semver(m.version) ? m.version : '1.0.0'), tags, license, min_version: semver(m.min_version) ? m.min_version : (semver(core.VERSION) ? core.VERSION : '1.0.0'), created: /^\d{4}-\d{2}-\d{2}$/.test(String(m.created || '')) ? m.created : new Date().toISOString().slice(0, 10) };
    const t = { magic_cards_template: FORMAT, type: tpl.type, meta, slots: tpl.slots || [], assets: tpl.assets || [], requires: tpl.requires || { custom_cards: [] }, payload: tpl.payload };
    if (!GH_RE.test(author)) errors.push('Enter your GitHub username (letters, digits and hyphens, no spaces).');
    if (!license) errors.push('Pick a license.');
    if (!meta.name) errors.push('The template has no name.');
    if (meta.name.length > 80) errors.push('The name is longer than 80 characters.');
    if (meta.description.length > 500) errors.push('The description is longer than 500 characters (it is ' + meta.description.length + ').');
    const text = JSON.stringify(t, null, 2) + '\n';
    if (text.length > PUB_MAX) errors.push('The file has ' + kb(text.length) + ', the catalog limit is ' + kb(PUB_MAX) + '. Turn off embedding images or make the template smaller.');
    const plain = JSON.stringify(t.payload).replace(/data:[^"]*/g, '');
    SECRET_CHECKS.forEach(([lab, rx]) => { if (rx.test(plain)) errors.push('The template looks like it contains ' + lab + '. Remove it and repeat the export.'); });
    let R = null; try { R = analyze(t, core, hass); } catch (e) { /* */ }
    if (R) {
      if (R.templates.length) notes.push('Contains JS templates [[[ ]]] (' + R.templates.length + '). The maintainer reviews them before approval and people see a warning when inserting.');
      const risky = R.actions.filter((a) => a.risky); if (risky.length) notes.push('Contains risky actions: ' + risky.slice(0, 5).map((a) => a.label).join(', ') + '.');
      if (R.urls.length) notes.push('Contains external addresses: ' + R.urls.slice(0, 5).join(', ') + '.');
    }
    try { const left = detectEntities(JSON.stringify(t.payload), t.payload, hass).found; if (left.length) notes.push('Your real entities remained in the template (' + left.slice(0, 5).join(', ') + (left.length > 5 ? ' …' : '') + '). If you don’t want to publish their names, go back and let them be replaced with placeholders.'); } catch (e) { /* */ }
    return { t, text, id, path: 'templates/' + author + '/' + id + '/template.json', errors, notes };
  }

  /* replaceChildren and append insert the text "null" when given an empty value; this wrapper leaves it out */
  const clean = (el) => { const ok = (k) => k.flat().filter((x) => x != null && x !== false); const rc = el.replaceChildren.bind(el), ap = el.append.bind(el); el.replaceChildren = (...k) => rc(...ok(k)); el.append = (...k) => ap(...ok(k)); return el; };

  /* ═════════════ images ═════════════ */
  async function embedImages(text, report) {
    const urls = new Set(); let m; IMG_RE.lastIndex = 0;
    while ((m = IMG_RE.exec(text))) {
      const u = m[0];
      if (/^https?:/.test(u) && !u.startsWith(location.origin)) continue;
      if (!/\/api\/image\/serve\//.test(u) && !IMG_EXT.test(u)) continue;
      urls.add(u);
    }
    let total = 0; const done = [];
    for (const u of urls) {
      try {
        const r = await fetch(u, { credentials: 'same-origin' });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const b = await r.blob();
        if (!/^image\//.test(b.type)) throw new Error('not an image');
        if (b.size > MAX_IMG) { report.push({ url: u, skipped: 'too large (' + kb(b.size) + ', limit ' + kb(MAX_IMG) + ')' }); continue; }
        if (total + b.size > MAX_IMG_TOTAL) { report.push({ url: u, skipped: 'total image limit exceeded (' + kb(MAX_IMG_TOTAL) + ')' }); continue; }
        const data = await new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = () => rej(fr.error); fr.readAsDataURL(b); });
        if (!DATA_STRICT.test(data)) throw new Error('unsupported format ' + b.type);
        total += b.size; done.push({ url: u, bytes: b.size, mime: b.type, data });
      } catch (e) { report.push({ url: u, skipped: 'could not be loaded (' + (e && e.message ? e.message : e) + ')' }); }
    }
    let out = text;
    done.sort((a, b) => b.url.length - a.url.length).forEach((d) => { out = out.split(d.url).join(d.data); });
    return { text: out, assets: done.map((d) => ({ url: d.url.replace(location.origin, ''), bytes: d.bytes, mime: d.mime })) };
  }

  /* ═════════════ UI ═════════════ */
  function ui(ed, core, startTab, startArg, target) {
    const { h, clone: cl, walk, normalize, mergeView, hasViews, gridOn } = core;
    const hass = () => ed._hass;
    const states = () => (ed._hass && ed._hass.states) || {};
    const M = ed._modal(1000); M.show();
    const TABS = [['mine', 'My templates'], ['community', 'Komunita'], ['examples', 'Examples'], ['import', 'Import'], ['export', 'Export']].filter(([k]) => (COMMUNITY_ENABLED || k !== 'community') && (EXAMPLES_ENABLED || k !== 'examples'));
    let tab = ((!COMMUNITY_ENABLED && startTab === 'community') || (!EXAMPLES_ENABLED && startTab === 'examples') ? '' : startTab) || 'mine', stage = null, drawId = 0, communityForce = false;
    const tabsBar = h('div', { class: 'otabs', style: 'padding:0 8px' });
    const body = clean(h('div', { style: 'overflow:auto;max-height:calc(90vh - 170px);padding:16px' }));
    const note = (t, bad) => h('div', { class: 'hint', style: 'margin:6px 0;' + (bad ? 'color:var(--error-color,#db4437);opacity:1' : '') }, t);
    const sec = (t) => h('div', { class: 'sec', style: 'font-weight:600;margin:14px 0 6px' }, t);
    const checkbox = (label, val, fn, title) => { const i = h('input', { type: 'checkbox', checked: !!val }); i.addEventListener('change', () => fn(i.checked)); return h('label', { style: 'display:flex;align-items:center;gap:6px;font-size:13px;margin:4px 0', title: title || '' }, i, label); };
    const field = (label, val, fn, ph, multi) => { const i = h(multi ? 'textarea' : 'input', multi ? { placeholder: ph || '', style: 'min-height:56px;font-family:inherit;font-size:14px' } : { type: 'text', placeholder: ph || '' }); i.value = val || ''; i.addEventListener('input', () => fn(i.value)); return h('div', { class: 'f' }, h('label', {}, label), i); };
    const download = (name, text) => { const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'application/json' })), download: name }); document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); };
    const copyText = async (text) => { try { await navigator.clipboard.writeText(text); return true; } catch (e) { const t = h('textarea', { style: 'position:fixed;left:-999px' }); t.value = text; document.body.append(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e2) { /* */ } t.remove(); return ok; } };
    const fname = (tpl) => 'magic-cards_' + slug(tpl.meta.name) + '.json';
    const guess = (d) => { const st = states(); const ids = Object.keys(st).filter((e) => e.startsWith(d + '.')).sort(); return ids.find((e) => st[e].state !== 'unavailable') || ids[0] || ''; };
    const demoState = (s, e) => {
      const d = s.demo || {}; const dom = s.domain || 'sensor';
      const def = { sensor: '21', binary_sensor: 'on', cover: 'open', climate: 'heat', lock: 'locked', media_player: 'playing', input_number: '50', number: '50', weather: 'sunny' }[dom] || 'on';
      const now = new Date().toISOString();
      return { entity_id: e, state: d.state !== undefined ? d.state : def, attributes: Object.assign({ friendly_name: s.label || e }, d.attributes || {}), last_changed: now, last_updated: now, context: { id: '', parent_id: null, user_id: null } };
    };

    /* template preview (with sample values where no real entity is selected) */
    const preview1 = (tpl, userMap, W, Hh, bg, theme) => {
      const map = {}, extra = {};
      (tpl.slots || []).forEach((s) => { if (userMap && userMap[s.id]) map[s.id] = userMap[s.id]; else { const e = (s.domain || 'sensor') + '.mc_demo_' + s.id; map[s.id] = e; extra[e] = demoState(s, e); } });
      let cfg;
      try {
        const p = JSON.parse(applyMap(JSON.stringify(tpl.payload), map));
        if (tpl.type === 'card') cfg = cl(p.config);
        else {
          const objs = p.objects.map((o) => { const c = cl(o); delete c.view; return c; });
          /* the outline of all objects; we shift it into a corner with a margin so that nothing is clipped and nothing is outside */
          const PAD = 16; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, ok = objs.length > 0;
          objs.forEach((o) => {
            const c = o.css || {}; const L = parseFloat(c.left), T = parseFloat(c.top), Wd = parseFloat(c.width), Ht = parseFloat(c.height);
            if (c.left == null || c.top == null || c.width == null || c.height == null || /%|calc|var\(/.test(String(c.left) + c.top + c.width + c.height) || [L, T, Wd, Ht].some(isNaN)) ok = false;
            else { x0 = Math.min(x0, L); y0 = Math.min(y0, T); x1 = Math.max(x1, L + Wd); y1 = Math.max(y1, T + Ht); }
          });
          if (ok) objs.forEach((o) => { o.css = Object.assign({}, o.css, { left: (parseFloat(o.css.left) - x0 + PAD) + 'px', top: (parseFloat(o.css.top) - y0 + PAD) + 'px' }); });
          cfg = { type: 'custom:magic-cards', width: ok ? Math.ceil(x1 - x0 + 2 * PAD) : 320, height: ok ? Math.ceil(y1 - y0 + 2 * PAD) : 160, objects: objs };
          if (p.state_defs) cfg.state_defs = cl(p.state_defs);
        }
        if (cfg.theme_base && core.thEff) cfg = core.thEff(cfg, theme === 'dark' ? 'dark' : 'light'); /* a card with themes: the chosen theme is rendered */
        /* the preview NEVER runs code from a template: it is shown before the user has reviewed / agreed to anything (an imported file, a pasted text, a link, the community catalog). JS templates [[[ ]]] and actions are removed from the copy that is drawn; the real import (doImport) still has its own warning, consent and the "without code" option. */
        cfg = normalize(cfg); delete cfg.popup; scrub(cfg); stripCode(cfg);
        /* a card without a fixed width (it takes the width of the dashboard column) gets the width it was edited at, otherwise its content overflows the preview box */
        if (tpl.type === 'card' && !(parseFloat(cfg.width) > 0)) { const pw = parseFloat(cfg.preview_width); cfg.width = (pw > 0 ? pw : 360) + 'px'; }
      } catch (e) { return h('div', { class: 'hint' }, 'The preview failed.'); }
      const el = document.createElement('magic-cards'); el._noPopupHide = true;
      try { el.setConfig(cfg); } catch (e) { return h('div', { class: 'hint' }, 'The preview failed.'); }
      if (ed._hass) el.hass = Object.assign({}, ed._hass, { states: Object.assign({}, ed._hass.states, extra) });
      const num = (v, d) => { const n = parseFloat(v); return isNaN(n) ? d : n; };
      /* the whole object / card in the center, scaled down (or up) so that it fits the area with a margin; nothing is clipped */
      const cw = num(cfg.width, 320), ch = num(cfg.height, 160), k0 = Math.min(2, (W - 16) / cw, (Hh - 16) / ch);
      const inner = h('div', { style: 'position:absolute;left:50%;top:50%;width:' + cw + 'px;height:' + ch + 'px;margin:' + (-ch / 2) + 'px 0 0 ' + (-cw / 2) + 'px;transform:scale(' + k0 + ');transform-origin:50% 50%;pointer-events:none;visibility:hidden' }, el);
      const stage = h('div', { style: 'position:relative;width:100%;height:' + Hh + 'px;overflow:hidden;background:' + (bg || '#fff') }, inner);
      /* the card box (ha-card) is in the shadow of the nested mcd2-card element */
      const topCard = () => { try { return el.shadowRoot.querySelector('mcd2-card'); } catch (e) { return null; } };
      const stripChrome = () => {
        if (tpl.type === 'card') return;
        const tc = topCard(); if (!tc || !tc.shadowRoot || tc.__mcStripped) return;
        const st = document.createElement('style'); st.textContent = 'ha-card{overflow:visible !important;background:transparent !important;box-shadow:none !important;border:none !important;border-radius:0 !important}';
        tc.shadowRoot.append(st); tc.__mcStripped = true;
      };
      stripChrome();
      /* no transitions, so that the preview does not move after loading and the outline can be measured right away */
      const noTrans = (root) => {
        if (!root.__mcNT) { const st = document.createElement('style'); st.textContent = '*{transition:none !important}'; root.append(st); root.__mcNT = true; }
        root.querySelectorAll('*').forEach((n) => { if (n.shadowRoot) noTrans(n.shadowRoot); });
      };
      /* after rendering we measure the real outline of the content (even when it extends beyond the canvas) and set the scale and center by it */
      let kc = k0, tx = 0, ty = 0;
      const fit = () => {
        if (!stage.isConnected || !el.shadowRoot) return;
        stripChrome();
        try { noTrans(el.shadowRoot); } catch (e) { /* */ }
        const tcr = topCard() && topCard().shadowRoot;
        const ir = inner.getBoundingClientRect(); if (!ir.width) return;
        const ox = ir.left + ir.width / 2, oy = ir.top + ir.height / 2; /* canvas center after the shift (the shift is already in it) */
        let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
        const walkR = (root) => {
          root.querySelectorAll('*').forEach((n) => {
            if (!(root === tcr && (n.id === 'card' || n.id === 'container')) && !(root === el.shadowRoot && (n.parentNode === root || n.tagName === 'MCD2-CARD')) && n.tagName !== 'STYLE') {
              const r = n.getBoundingClientRect();
              if (r.width > 0.5 && r.height > 0.5) {
                const cs = getComputedStyle(n);
                if (cs.display !== 'none' && parseFloat(cs.opacity) > 0.01) { x0 = Math.min(x0, (r.left - ox) / kc); x1 = Math.max(x1, (r.right - ox) / kc); y0 = Math.min(y0, (r.top - oy) / kc); y1 = Math.max(y1, (r.bottom - oy) / kc); }
              }
            }
            if (n.shadowRoot) walkR(n.shadowRoot);
          });
        };
        if (tpl.type === 'card') {
          /* card: the outline is its own box (the whole card must be visible) */
          const cd = tcr && tcr.querySelector('#card'); if (!cd) return;
          /* a card without a fixed height (automatic grid rows) is as tall as its content: the preview box grows with it */
          if (!(/^\s*\d+(\.\d+)?(px)?\s*$/.test(String(cfg.height == null ? '' : cfg.height))) && cd.scrollHeight > cd.clientHeight + 2) {
            const nh = cd.scrollHeight; inner.style.height = nh + 'px'; inner.style.marginTop = (-nh / 2) + 'px'; setTimeout(fit, 60); return;
          }
          const r = cd.getBoundingClientRect(); if (!r.width || !r.height) return;
          x0 = (r.left - ox) / kc; x1 = (r.right - ox) / kc; y0 = (r.top - oy) / kc; y1 = (r.bottom - oy) / kc;
          /* content that sticks out of the box (a grid with automatic rows is taller than the preview box) – the box grows to include it */
          const bx0 = x0, bx1 = x1, by0 = y0; let cy1 = y1; y1 = -1e9; x0 = 1e9; x1 = -1e9; y0 = 1e9;
          try { walkR(el.shadowRoot); } catch (e) { /* */ }
          if (x1 < x0 || y1 < y0) { x0 = bx0; x1 = bx1; y0 = by0; y1 = cy1; } else { x0 = Math.min(x0, bx0); x1 = Math.max(x1, bx1); y0 = Math.min(y0, by0); y1 = Math.max(y1, cy1); }
        } else { try { walkR(el.shadowRoot); } catch (e) { return; } }
        if (x1 < x0 || y1 < y0) return;
        const M = tpl.type === 'card' ? 0 : 10, uw = x1 - x0 + 2 * M, uh = y1 - y0 + 2 * M;
        const k2 = Math.min(2, (W - 16) / uw, (Hh - 16) / uh);
        if (!isFinite(k2) || k2 <= 0) return;
        const ntx = -k2 * (x0 + x1) / 2, nty = -k2 * (y0 + y1) / 2;
        if (inner.style.visibility === 'hidden' || Math.abs(k2 - kc) > 0.03 || Math.abs(ntx - tx) > 3 || Math.abs(nty - ty) > 3) {
          kc = k2; tx = ntx; ty = nty;
          inner.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + k2 + ')';
        }
        inner.style.visibility = 'visible';
      };
      [120, 400, 900, 1800].forEach((t) => setTimeout(fit, t));
      setTimeout(() => { inner.style.visibility = 'visible'; }, 2200);
      return stage;
    };
    /* a card with both themes: light and dark side by side (light on a white, dark on a dark background) */
    const preview = (tpl, userMap, W, Hh) => {
      const c = tpl && tpl.type === 'card' && tpl.payload && tpl.payload.config;
      const two = !!(c && c.theme_base && c.themes && Object.keys(c.themes).length);
      if (!two) return preview1(tpl, userMap, W, Hh);
      const half = Math.floor(W / 2);
      return h('div', { style: 'display:flex;width:100%' },
        h('div', { style: 'flex:1;min-width:0' }, preview1(tpl, userMap, half, Hh, '#fff', 'light')),
        h('div', { style: 'flex:1;min-width:0' }, preview1(tpl, userMap, half, Hh, '#1c1c1e', 'dark')));
    };
    const tile = (info, tplOrLoader, onOpen, extra) => {
      const pv = h('div', { style: 'height:150px;display:flex;align-items:center;justify-content:center;border-radius:8px;overflow:hidden;background:#fff' }, h('span', { class: 'hint', style: 'color:#888' }, '…'));
      const isCard = info.type === 'card';
      const t = h('div', { style: 'border:1px solid var(--divider-color,#ddd);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:8px;background:var(--secondary-background-color,rgba(127,127,127,.06))' },
        h('div', { style: 'cursor:pointer;display:flex;flex-direction:column;gap:8px', onclick: onOpen }, pv,
          h('div', { style: 'display:flex;align-items:center;gap:6px;font-weight:600' }, h('ha-icon', { icon: info.icon || (isCard ? 'mdi:card-outline' : 'mdi:shape-outline') }), h('span', { style: 'flex:1' }, info.name),
            h('span', { class: 'hint', style: 'margin:0;border:1px solid var(--divider-color,#ccc);border-radius:10px;padding:0 7px;font-weight:400' }, isCard ? 'card' : 'object')),
          h('div', { class: 'hint', style: 'margin:0' }, info.description || '')),
        extra || null);
      Promise.resolve(typeof tplOrLoader === 'function' ? tplOrLoader() : tplOrLoader).then((tpl) => { if (tpl) pv.replaceChildren(preview(validate(tpl), null, 226, 150)); else pv.replaceChildren(h('span', { class: 'hint' }, 'The preview is not available.')); }).catch(() => pv.replaceChildren(h('span', { class: 'hint' }, 'The preview is not available.')));
      return t;
    };
    const grid = (...kids) => h('div', { style: 'display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px' }, ...kids);
    const openStage = (tpl, from, meta) => { stage = { tpl, from, meta: meta || {} }; draw(); };

    /* ───── My tab ───── */
    const viewMine = async () => {
      const my = drawId;
      body.replaceChildren(note('Loading your templates…'));
      let idx;
      try { idx = await listMine(hass()); } catch (e) { if (my === drawId) body.replaceChildren(note('Could not load My templates: ' + (e && e.message ? e.message : e), true)); return; }
      if (my !== drawId) return;
      if (!idx.length) { body.replaceChildren(h('div', { style: 'padding:24px;text-align:center' }, h('div', { style: 'font-size:15px;margin-bottom:8px' }, 'You have no saved templates yet.'), note('Select objects in the editor and use “Export selection”, or on the Export tab pick “Whole card” and save it to My. You load a template from a foreign file on the Import tab.'),
        h('div', { style: 'display:flex;gap:8px;justify-content:center;margin-top:10px' }, COMMUNITY_ENABLED ? h('button', { class: 'tb', onclick: () => { tab = 'community'; draw(); } }, h('ha-icon', { icon: 'mdi:earth' }), 'Komunita') : null, h('button', { class: 'tb', onclick: () => { tab = 'export'; draw(); } }, h('ha-icon', { icon: 'mdi:tray-arrow-up' }), 'Export'), h('button', { class: 'tb', onclick: () => { tab = 'import'; draw(); } }, h('ha-icon', { icon: 'mdi:tray-arrow-down' }), 'Import')))); return; }
      let q = '';
      const list = h('div', {});
      const search = h('input', { type: 'text', placeholder: 'Search names, descriptions and tags…', style: 'margin-bottom:12px' });
      const render = () => {
        const f = idx.filter((e) => !q || (e.name + ' ' + (e.description || '') + ' ' + (e.tags || []).join(' ')).toLowerCase().includes(q));
        list.replaceChildren(f.length ? grid(...f.map((e) => {
          const load = () => getMine(hass(), e.key);
          const del = h('button', { class: 'tb danger', title: 'Remove the template from My', onclick: async () => { if (!confirm('Remove the template “' + e.name + '” from My templates?')) return; try { await deleteMine(hass(), e.key); idx = idx.filter((x) => x.key !== e.key); render(); } catch (er) { alert('Could not remove: ' + (er && er.message ? er.message : er)); } } }, h('ha-icon', { icon: 'mdi:delete' }));
          const exp = h('button', { class: 'tb', title: 'Download as a .json file', onclick: async () => { const t = await load(); if (t) download(fname(t), JSON.stringify(t, null, 2)); } }, h('ha-icon', { icon: 'mdi:download' }), 'File');
          const use = h('button', { class: 'tb', style: 'background:var(--primary-color,#03a9f4);color:#fff', onclick: async () => { const t = await load(); if (t) openStage(validate(t), 'mine', { key: e.key }); } }, h('ha-icon', { icon: 'mdi:plus-box-multiple-outline' }), 'Use');
          return tile(e, load, async () => { const t = await load(); if (t) openStage(validate(t), 'mine', { key: e.key }); },
            h('div', { style: 'display:flex;gap:6px;align-items:center' }, use, exp, h('span', { style: 'flex:1' }), h('span', { class: 'hint', style: 'margin:0' }, kb(e.size || 0)), del));
        })) : note('Nothing matches the search.'));
      };
      search.addEventListener('input', () => { q = search.value.trim().toLowerCase(); render(); });
      body.replaceChildren(search, list); render();
    };

    /* ───── Examples tab ───── */
    const viewEx = async () => {
      const my = drawId;
      body.replaceChildren(note('Loading examples…'));
      if (!window.MagicCardsHelp && window.__mcdHelpLoad) await window.__mcdHelpLoad();
      if (my !== drawId) return;
      const EX = (window.MagicCardsHelp && window.MagicCardsHelp.examples) || [];
      if (!EX.length) { body.replaceChildren(note('Could not load the examples. Check that magic-cards-help.js is in the same folder as magic-cards.js.', true)); return; }
      body.replaceChildren(grid(...EX.map((ex) => { const tpl = exampleToTpl(ex); return tile({ name: ex.name, description: ex.desc, icon: ex.icon, type: 'card' }, tpl, () => openStage(tpl, 'examples')); })),
        note('Examples are templates of the same format as your exports. You replace the placeholder entities with your own on insert.'));
    };

    /* ───── Community tab ───── */
    const viewCommunity = async () => {
      const my = drawId;
      body.replaceChildren(note('Loading the community catalog…'));
      const reload = (force) => { tab = 'community'; stage = null; communityForce = !!force; draw(); };
      let C;
      try { C = await loadCommunity(communityForce); } catch (e) {
        if (my !== drawId) return;
        body.replaceChildren(note('Could not load the community catalog (' + (e && e.message ? e.message : e) + '). Check your internet connection. You can find ready-made samples on the Examples tab.', true),
          h('button', { class: 'tb', onclick: () => reload(true) }, h('ha-icon', { icon: 'mdi:refresh' }), 'Try again'));
        return;
      }
      communityForce = false;
      if (my !== drawId) return;
      let mine = []; try { mine = await listMine(hass()); } catch (e) { /* no label */ }
      if (my !== drawId) return;
      const mineBy = new Map(mine.map((e) => [e.id, e]));
      const when = new Date(C.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const repoUrl = 'https://github.com/' + COMMUNITY.repo;
      const link = (href, t) => h('a', { href, target: '_blank', rel: 'noopener noreferrer', style: 'color:var(--primary-color,#03a9f4)' }, t);
      let q = '', ty = '', tg = '';
      const tags = [...new Set(C.list.flatMap((e) => Array.isArray(e.tags) ? e.tags : []))].sort();
      const list = h('div', {});
      const search = h('input', { type: 'text', placeholder: 'Search names, descriptions, tags and authors…', style: 'margin-bottom:8px' });
      const chip = (label, on, fn) => h('button', { class: 'tb', style: on ? 'background:var(--primary-color,#03a9f4);color:#fff' : '', onclick: fn }, label);
      const chips = h('div', { style: 'display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px' });
      const drawChips = () => chips.replaceChildren(chip('All', !ty, () => { ty = ''; drawChips(); render(); }), chip('Cards', ty === 'card', () => { ty = ty === 'card' ? '' : 'card'; drawChips(); render(); }), chip('Objects', ty === 'object', () => { ty = ty === 'object' ? '' : 'object'; drawChips(); render(); }),
        ...tags.slice(0, 20).map((t) => chip('#' + t, tg === t, () => { tg = tg === t ? '' : t; drawChips(); render(); })));
      const render = () => {
        const f = C.list.filter((e) => (!ty || e.type === ty) && (!tg || (e.tags || []).includes(tg)) && (!q || (e.name + ' ' + (e.description || '') + ' ' + (e.tags || []).join(' ') + ' ' + e.author).toLowerCase().includes(q)));
        if (!C.list.length) { list.replaceChildren(h('div', { style: 'padding:24px;text-align:center' }, h('div', { style: 'font-size:15px;margin-bottom:8px' }, 'The catalog is empty so far.'), note('Be the first: on the Export tab create a template and use “Share with the community”.'))); return; }
        list.replaceChildren(f.length ? grid(...f.map((e) => {
          const id = e.author + '/' + e.id, have = mineBy.get(id);
          const open = async () => { try { const t = await getCommunityTpl(e); openStage(t, 'community', { id }); } catch (er) { alert('Could not download the template: ' + (er && er.message ? er.message : er)); } };
          const state = !have ? null : (have.version && e.version && have.version !== e.version ? 'New version (you have ' + have.version + ')' : 'Saved in My');
          const newer = e.min_version && verCmp(e.min_version, core.VERSION) > 0;
          const use = h('button', { class: 'tb', style: 'background:var(--primary-color,#03a9f4);color:#fff', onclick: open }, h('ha-icon', { icon: 'mdi:plus-box-multiple-outline' }), 'Use');
          return tile({ name: e.name, description: e.description, type: e.type }, () => getCommunityTpl(e), open,
            h('div', {},
              h('div', { class: 'hint', style: 'margin:0 0 6px' }, e.author + ' · v' + e.version + (e.license ? ' · ' + e.license : '') + (e.requires && e.requires.length ? ' · requires ' + e.requires.join(', ') : '') + (newer ? ' · requires Magic Cards ' + e.min_version + '+' : '')),
              h('div', { style: 'display:flex;gap:6px;align-items:center' }, use, h('span', { style: 'flex:1' }), state ? h('span', { class: 'hint', style: 'margin:0' + (have && have.version && e.version && have.version !== e.version ? ';color:#ffa726;font-weight:600' : '') }, state) : null, h('span', { class: 'hint', style: 'margin:0' }, kb(e.size || 0)))));
        })) : note('Nothing matches the search.'));
      };
      search.addEventListener('input', () => { q = search.value.trim().toLowerCase(); render(); });
      const top = h('div', { style: 'display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px' },
        h('span', { class: 'hint', style: 'margin:0;flex:1' }, C.list.length + ' templates · catalog from ' + when, C.stale ? h('span', { style: 'color:#ffa726' }, ' · offline, showing a saved copy') : null),
        h('button', { class: 'tb', title: 'Reload the catalog from GitHub', onclick: () => reload(true) }, h('ha-icon', { icon: 'mdi:refresh' }), 'Refresh'));
      drawChips();
      body.replaceChildren(top, search, chips, list,
        h('div', { class: 'hint', style: 'margin-top:12px' }, 'Templates come from people in the community. Before inserting you always see a preview, the entity selection and warnings about code and actions. Want to add your own or update yours? On the Export tab create a template and use “Share with the community” (or “Update”). You find the rules in the ', link(repoUrl + '/blob/' + COMMUNITY.branch + '/CONTRIBUTING.md', 'CONTRIBUTING'), ' · ', link(repoUrl, 'GitHub repository'), '.'));
      render();
    };

    /* ───── Import tab ───── */
    const viewImport = () => {
      const msg = h('div', {});
      const ta = h('textarea', { placeholder: 'Paste the content of the template file (JSON) here …', style: 'min-height:150px' });
      const parse = (text, src) => {
        try {
          if (text.length > MAX_IMPORT) throw new Error('The file is too large (' + kb(text.length) + ', limit ' + kb(MAX_IMPORT) + ').');
          let j; try { j = JSON.parse(text); } catch (e) { throw new Error('The content is not valid JSON.'); }
          openStage(validate(j), 'import');
        } catch (e) { msg.replaceChildren(note((src ? src + ': ' : '') + (e && e.message ? e.message : e), true)); }
      };
      const file = h('input', { type: 'file', accept: '.json,application/json', style: 'display:none' });
      file.addEventListener('change', async () => { const f = file.files && file.files[0]; if (f) parse(await f.text(), f.name); });
      const drop = h('div', { style: 'border:2px dashed var(--divider-color,#bbb);border-radius:12px;padding:22px;text-align:center;cursor:pointer;margin-bottom:12px', onclick: () => file.click() },
        h('ha-icon', { icon: 'mdi:file-upload-outline' }), h('div', { style: 'font-weight:600' }, 'Pick a template file (.json) or drag it here'));
      ['dragover', 'dragenter'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.style.borderColor = 'var(--primary-color,#03a9f4)'; }));
      drop.addEventListener('dragleave', () => { drop.style.borderColor = ''; });
      drop.addEventListener('drop', async (e) => { e.preventDefault(); drop.style.borderColor = ''; const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]; if (f) parse(await f.text(), f.name); });
      const urlIn = h('input', { type: 'text', placeholder: 'https://… link to a template file (e.g. raw.githubusercontent.com)' });
      const urlBtn = h('button', { class: 'tb', onclick: async () => {
        const u = urlIn.value.trim(); if (!u) return;
        if (!/^https:\/\//i.test(u)) { msg.replaceChildren(note('Only https:// addresses are allowed', true)); return; }
        msg.replaceChildren(note('Downloading…'));
        try { const r = await fetch(u); if (!r.ok) throw new Error('HTTP ' + r.status); parse(await r.text(), 'URL'); } catch (e) { msg.replaceChildren(note('Could not download (' + (e && e.message ? e.message : e) + '). The server must allow CORS; otherwise download the file and upload it from a file.', true)); }
      } }, h('ha-icon', { icon: 'mdi:cloud-download-outline' }), 'Download');
      const pasteBtn = h('button', { class: 'tb', style: 'background:var(--primary-color,#03a9f4);color:#fff', onclick: () => { if (!ta.value.trim()) { msg.replaceChildren(note('Paste the template content.', true)); return; } parse(ta.value); } }, h('ha-icon', { icon: 'mdi:check' }), 'Load the pasted text');
      body.replaceChildren(drop, file, sec('Or paste text'), ta, h('div', { style: 'margin-top:6px' }, pasteBtn), sec('Or from a link'), h('div', { class: 'inl' }, urlIn, urlBtn), msg,
        note('Before inserting into the card you see a preview, the entity selection and warnings (JS templates, actions, external links).'));
    };

    /* ───── sharing and update in the community (from the export) ───── */
    const pubPanel = async (tpl, box) => {
      const P = { author: '', license: 'MIT', ok: false, version: '', touched: false };
      try { P.author = localStorage.getItem('mc-lib-gh') || ''; } catch (e) { /* */ }
      if (!P.author && GH_RE.test(String((tpl.meta && tpl.meta.author) || '').trim())) P.author = tpl.meta.author.trim();
      box.replaceChildren(note('Checking the community catalog…'));
      let list = [];
      try { list = (await loadCommunity(true)).list; } catch (e) { list = []; }
      const kind = tpl.type === 'card' ? 'card' : 'object';
      const find = () => commFind(list, P.author.trim(), commId(tpl.meta && tpl.meta.name));
      const title = h('div', { style: 'font-weight:600' }, 'Share with the community');
      const intro = h('div', { class: 'hint', style: 'margin:6px 0' });
      const res = clean(h('div', {})), info = h('div', {});
      const goTxt = h('span', {}, 'Open GitHub and submit');
      const go = h('button', { class: 'tb', style: 'background:var(--primary-color,#03a9f4);color:#fff', onclick: () => send() }, h('ha-icon', { icon: 'mdi:github' }), goTxt);
      const verField = field('New version', P.version, (v) => { P.version = v.trim(); P.touched = true; update(); }, '1.0.1');
      const verNote = h('div', { class: 'hint' });
      const verWrap = h('div', {}, verField, verNote);
      const state = () => {
        const ex = find();
        if (ex && !P.touched) P.version = nextPatch(ex.version);
        const C = communityPrepare(tpl, P.author.trim(), P.license, core, hass(), ex ? P.version : '');
        const errors = C.errors.slice();
        if (ex && ex.type !== tpl.type) errors.push('In the catalog under this name there is ' + (ex.type === 'card' ? 'card' : 'object') + ', you are sharing ' + (tpl.type === 'card' ? 'card' : 'object') + '. Choose another name.');
        if (ex) {
          if (!/^\d+\.\d+\.\d+$/.test(P.version)) errors.push('The version must have the form 1.0.1.');
          else if (verCmp(P.version, ex.version) <= 0) errors.push('The new version must be higher than the current one in the catalog (' + ex.version + ').');
        }
        return { ex, C, errors };
      };
      const update = () => {
        const { ex, C, errors } = state();
        title.textContent = ex ? 'Update ' + kind + ' in the community' : 'Share with the community';
        intro.textContent = ex ? 'This ' + (tpl.type === 'card' ? 'card' : 'object template') + ' is already in the catalog (version ' + ex.version + '). The new content will replace it; the maintainer first checks and approves the change.' : 'You send the template as a proposal to the public catalog on GitHub. The maintainer checks it and only after approval is it shown to others in the Community tab.';
        goTxt.textContent = ex ? 'Open GitHub and update' : 'Open GitHub and submit';
        verWrap.style.display = ex ? '' : 'none';
        if (ex) { const vi = verWrap.querySelector('input'); if (vi && vi !== document.activeElement && vi.value !== P.version) vi.value = P.version; verNote.textContent = 'In the catalog there is version ' + ex.version + '. According to the higher version, others will see “New version”.'; }
        res.replaceChildren(...errors.map((e) => note('✗ ' + e, true)), ...C.notes.map((n) => note('• ' + n)), errors.length ? null : note('✓ The check passed. The file will go to the address ' + C.path));
        const on = !errors.length && P.ok; go.disabled = !on; go.style.opacity = on ? '' : '.5';
      };
      const lic = h('select', {}, ...LICENSES.map(([v, l]) => h('option', { value: v }, l)));
      lic.value = P.license; lic.addEventListener('change', () => { P.license = lic.value; update(); });
      const send = async () => {
        const { ex, C, errors } = state(); if (errors.length || !P.ok) return;
        try { localStorage.setItem('mc-lib-gh', P.author.trim()); } catch (e) { /* */ }
        const base = 'https://github.com/' + COMMUNITY.repo;
        let msg;
        if (ex) {
          /* editing an existing file: GitHub does not know content prefill, so via the clipboard */
          const ok = await copyText(C.text);
          if (!ok) download('template.json', C.text);
          window.open(base + '/edit/' + COMMUNITY.branch + '/' + C.path, '_blank', 'noopener');
          msg = 'GitHub opened with the original file. ' + (ok ? 'The new content is in your clipboard: click into the big field, select all (Ctrl+A) and paste (Ctrl+V).' : 'The file was downloaded: open it in a text editor, copy all the content, select all in the field on GitHub (Ctrl+A) and paste it.') + ' If GitHub offers “Fork this repository”, confirm it. Then click “Commit changes…”, choose “Create a new branch… and start a pull request”, “Propose changes” and “Create pull request”. The version changes from ' + ex.version + ' to ' + P.version + '.';
        } else {
          const q = '?filename=' + encodeURIComponent(C.path) + '&message=' + encodeURIComponent('Add template ' + P.author.trim() + '/' + C.id);
          const full = q + '&value=' + encodeURIComponent(C.text);
          if (full.length <= PUB_URL_MAX) {
            window.open(base + '/new/' + COMMUNITY.branch + full, '_blank', 'noopener');
            msg = 'GitHub opened with the finished file. At the bottom click “Commit changes…”, choose “Create a new branch… and start a pull request”, then “Propose changes” and “Create pull request”. If you don’t have a GitHub account yet, create one (it is free).';
          } else {
            const ok = await copyText(C.text);
            if (!ok) download('template.json', C.text);
            window.open(base + '/new/' + COMMUNITY.branch + q, '_blank', 'noopener');
            msg = 'The template is too large for a link. GitHub opened with a prepared file name. ' + (ok ? 'The content is in your clipboard: click into the big field and paste it (Ctrl+V).' : 'The file was downloaded: open it in a text editor, copy all the content and paste it into the big field.') + ' Then click “Commit changes…”, choose “Create a new branch… and start a pull request”, “Propose changes” and “Create pull request”.';
          }
        }
        info.replaceChildren(note(msg + ' The maintainer checks the change and after approval it is shown to everyone in the Community tab.'));
      };
      box.replaceChildren(h('div', { style: 'border:1px solid var(--divider-color,#ccc);border-radius:10px;padding:12px;margin:8px 0' },
        title, intro,
        field('Your GitHub username', P.author, (v) => { P.author = v; P.touched = false; update(); }, 'e.g. filipjurik'),
        verWrap,
        h('div', { class: 'f' }, h('label', {}, 'Licencia'), lic),
        res,
        checkbox('I confirm that I may share the template under this license and that it contains no private data (addresses, tokens, personal images). After publishing it cannot be fully withdrawn.', false, (v) => { P.ok = v; update(); }),
        h('div', { style: 'margin-top:8px' }, go), info));
      update();
    };

    /* ───── Export tab ───── */
    const viewExport = () => {
      const sel = ed._ms && ed._ms.size > 1 ? [...ed._ms] : (ed._sel ? [ed._sel] : []);
      const X = { scope: startArg === 'card' || !sel.length ? 'card' : 'selection', name: '', desc: '', author: '', tags: '', demo: true, images: true, use: {}, labels: {}, result: null };
      try { X.author = localStorage.getItem('mc-lib-author') || ''; } catch (e) { /* */ }
      let nameTouched = false;
      const gather = () => {
        let payload, type, defName;
        if (X.scope === 'selection') {
          const set = new Set(sel); const top = sel.filter((id) => !ed._hasSelAncestor(id, set));
          const objs = top.map((id) => { const f = ed._find(id); if (!f) return null; const c = cl(f.o); walk([c], (x) => { delete x.locked; }); delete c.view; return c; }).filter(Boolean);
          const defs = []; const used = new Set(); walk(objs, (o) => Object.keys(o.states || {}).forEach((k) => used.add(k)));
          (ed._cfg.state_defs || []).forEach((d) => { if (used.has(d.id)) defs.push(cl(d)); });
          payload = { objects: objs }; if (defs.length) payload.state_defs = defs;
          type = 'object'; defName = objs.length === 1 ? (objs[0].name || objs[0].id) : objs.length + ' objects';
        } else {
          const full = cl(ed._mergedFull ? ed._mergedFull() : normalize(mergeView(ed._full || ed._cfg, ed._cfg, ed._view))); delete full.__view;
          payload = { config: full }; type = 'card'; defName = full.title || full.popup_name || 'My card';
        }
        const text = JSON.stringify(payload);
        const det = detectEntities(text, payload, hass());
        const imgs = []; let m; IMG_RE.lastIndex = 0; const seen = new Set();
        while ((m = IMG_RE.exec(text))) { const u = m[0]; if (seen.has(u)) continue; seen.add(u); if (/^https?:/.test(u) && !u.startsWith(location.origin)) continue; if (/\/api\/image\/serve\//.test(u) || IMG_EXT.test(u)) imgs.push(u); }
        return { payload, type, defName, text, det, imgs };
      };
      let G = gather();
      const draw2 = () => {
        if (!nameTouched) X.name = G.defName;
        const out = clean(h('div', {}));
        const scopeRow = h('div', { style: 'display:flex;gap:16px;flex-wrap:wrap;margin-bottom:6px' },
          ...[['selection', 'Selected objects (' + sel.length + ')', !sel.length], ['card', 'Whole card (all views, settings, popup)', false]].map(([k, l, dis]) => {
            const r = h('input', { type: 'radio', name: 'mc-ex-scope', checked: X.scope === k, disabled: dis }); r.addEventListener('change', () => { X.scope = k; G = gather(); X.use = {}; X.result = null; draw2(); });
            return h('label', { style: 'display:flex;align-items:center;gap:6px;font-size:14px' + (dis ? ';opacity:.5' : '') }, r, l);
          }));
        out.append(scopeRow);
        if (!sel.length) out.append(note('If you want to export only some objects, first select them in the design (Shift/Ctrl + click adds more).'));
        out.append(sec('Template details'),
          field('Name', X.name, (v) => { X.name = v; nameTouched = true; }),
          field('Description (what the template does, how to use it)', X.desc, (v) => { X.desc = v; }, '', true),
          h('div', { class: 'g2' }, field('Author (optional)', X.author, (v) => { X.author = v; }), field('Tags (separated by a comma)', X.tags, (v) => { X.tags = v; }, 'e.g. blind, heating')));
        out.append(sec('Entity'));
        if (!G.det.found.length) out.append(note('The template contains no entities.'));
        else {
          out.append(note('Entities are replaced with placeholders – the recipient picks their own on insert. For each you can edit the name they will see, or leave it as it is.'));
          G.det.found.forEach((e) => {
            if (X.use[e] === undefined) X.use[e] = true;
            if (X.labels[e] === undefined) X.labels[e] = (states()[e] && states()[e].attributes && states()[e].attributes.friendly_name) || e;
            const lab = h('input', { type: 'text', value: X.labels[e], style: 'flex:1;min-width:0' }); lab.addEventListener('input', () => { X.labels[e] = lab.value; });
            out.append(h('div', { style: 'display:flex;align-items:center;gap:8px;margin:4px 0' }, h('input', { type: 'checkbox', checked: X.use[e], onchange: (ev) => { X.use[e] = ev.target.checked; lab.disabled = !X.use[e]; } }), h('code', { style: 'font-size:12px;flex:0 0 38%;overflow:hidden;text-overflow:ellipsis' }, e), lab));
          });
        }
        if (G.det.unresolved.length) out.append(note('I found texts that look like entities but are not in your HA (and will not be replaced): ' + G.det.unresolved.slice(0, 8).join(', ') + (G.det.unresolved.length > 8 ? ' …' : '') + '. If they are entities, check them in the template after export.'));
        out.append(sec('Options'),
          checkbox('Add sample entity values (state, attributes) – the template preview will look right even without the recipient’s entities', X.demo, (v) => { X.demo = v; }),
          G.imgs.length ? checkbox('Embed images directly into the file (' + G.imgs.length + ' pcs; each max ' + kb(MAX_IMG) + ', total ' + kb(MAX_IMG_TOTAL) + ')', X.images, (v) => { X.images = v; }) : null);
        const btn = h('button', { class: 'tb', style: 'background:var(--primary-color,#03a9f4);color:#fff;margin-top:12px', onclick: build }, h('ha-icon', { icon: 'mdi:package-variant-closed' }), 'Create the template');
        out.append(btn);
        const res = h('div', {}); out.append(res);
        if (X.result) renderResult(res, X.result);
        body.replaceChildren(out);
        function renderResult(box, R) {
          const { tpl, mineTpl, text, report } = R;
          const shareLbl = h('span', {}, 'Share with the community');
          const buttons = h('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;margin:10px 0' },
            h('button', { class: 'tb', onclick: () => download(fname(tpl), text) }, h('ha-icon', { icon: 'mdi:download' }), 'Download the file (.json)'),
            h('button', { class: 'tb', onclick: async (ev) => { const ok = await copyText(text); ev.target.closest('button').lastChild.textContent = ok ? 'Copied' : 'Copying failed'; } }, h('ha-icon', { icon: 'mdi:content-copy' }), h('span', {}, 'Copy to clipboard')),
            h('button', { class: 'tb', title: 'Saves the template to My templates with placeholder entities – on insert you pick the entities for each use', onclick: async (ev) => {
              const b = ev.target.closest('button'); const lab = b.lastChild;
              try {
                let mode = '';
                const ex = await findMine(hass(), tpl.meta.id);
                if (ex) mode = confirm('The template “' + ex.name + '” already exists in My.\nOK = overwrite, Cancel = save as new.') ? 'over' : 'new';
                await saveMine(hass(), tpl, mode); lab.textContent = 'Saved to My';
              } catch (e) { lab.textContent = 'Saving failed'; msgBox.replaceChildren(note(e && e.message ? e.message : String(e), true)); }
            } }, h('ha-icon', { icon: 'mdi:folder-plus-outline' }), h('span', {}, 'Save to My')),
            COMMUNITY_ENABLED ? h('button', { class: 'tb', title: 'Sends the template as a proposal to the public community catalog on GitHub', onclick: () => pubPanel(tpl, pubBox) }, h('ha-icon', { icon: 'mdi:share-variant' }), shareLbl) : null);
          const msgBox = h('div', {}), pubBox = h('div', {});
          (async () => { /* if the template is already in the catalog (by the name stored on GitHub), the button offers an update */
            if (!COMMUNITY_ENABLED) return;
            let a = ''; try { a = localStorage.getItem('mc-lib-gh') || ''; } catch (e) { /* */ }
            if (!GH_RE.test(a)) a = String((tpl.meta && tpl.meta.author) || '').trim();
            if (!GH_RE.test(a)) return;
            const C = await loadCommunity(false);
            const ex0 = commFind(C.list, a, commId(tpl.meta && tpl.meta.name)); if (ex0 && ex0.type === tpl.type) shareLbl.textContent = 'Update ' + (tpl.type === 'card' ? 'card' : 'object');
          })().catch(() => { /* without the catalog Share stays */ });
          box.replaceChildren(sec('Hotovo'), note('The template “' + tpl.meta.name + '“ · ' + kb(text.length) + ' · entity: ' + tpl.slots.length + (tpl.assets.length ? ' · embedded images: ' + tpl.assets.length : '')),
            ...report.map((r) => note('Image ' + r.url + ' stayed as a link – ' + r.skipped)), buttons, pubBox, msgBox,
            h('details', {}, h('summary', { style: 'cursor:pointer;font-size:13px' }, 'Show JSON'), h('textarea', { readonly: true, style: 'min-height:200px;margin-top:6px' }, '')));
          box.querySelector('textarea').value = text.length > 200000 ? text.slice(0, 200000) + '\n… (only a part is shown, the file is complete)' : text;
          if (text.length > 1048576) box.append(note('The file is larger than 1 MB – when sharing, consider turning off embedding images.'));
        }
      };
      const build = async () => {
        try {
          try { localStorage.setItem('mc-lib-author', X.author.trim()); } catch (e) { /* */ }
          let text = G.text; const slots = []; const map = {};
          G.det.found.forEach((e) => { if (!X.use[e]) return; const id = 's' + (slots.length + 1); map[e] = '@slot:' + id + '@'; slots.push({ id, domain: e.split('.')[0], label: (X.labels[e] || e).trim() || e, demo: X.demo ? demoOf(states()[e]) : undefined }); });
          text = replaceEntities(text, hass(), map);
          const report = []; let assets = [];
          if (X.images && G.imgs.length) { const r = await embedImages(text, report); text = r.text; assets = r.assets; }
          const payload = JSON.parse(text);
          const tags = X.tags.split(',').map((t) => t.trim()).filter(Boolean);
          const name = X.name.trim() || G.defName;
          const meta = { id: slug(X.author || 'local') + '/' + slug(name), name, description: X.desc.trim(), author: X.author.trim(), version: '1.0.0', tags, license: '', min_version: core.VERSION, created: new Date().toISOString().slice(0, 10) };
          const cc = []; let m; const cre = /"type":"custom:([a-z0-9_-]+)"/g; while ((m = cre.exec(text))) { if (!/^(magic-cards|mcd2-)/.test(m[1]) && !cc.includes('custom:' + m[1])) cc.push('custom:' + m[1]); }
          const tpl = { magic_cards_template: FORMAT, type: G.type, meta, slots, assets, requires: { custom_cards: cc }, payload };
          X.result = { tpl, mineTpl: tpl, text: JSON.stringify(tpl, null, 2), report };
        } catch (e) { X.result = null; alert('Creating the template failed: ' + (e && e.message ? e.message : e)); }
        draw2();
      };
      draw2();
    };

    /* ───── template detail: preview, entities, warnings, insertion ───── */
    const stageView = () => {
      const { tpl, from } = stage;
      const slots = tpl.slots || [];
      const map = {}; slots.forEach((s) => { map[s.id] = guess(s.domain); });
      const R = analyze(tpl, core, hass());
      const S = { strip: false, consent: false, mode: 'replace', inGroup: false };
      const isCard = tpl.type === 'card';
      const hasObjs = (ed._cfg.objects || []).length > 0;
      S.mode = isCard ? (hasObjs ? 'views' : 'replace') : 'objects';
      const m = tpl.meta || {};
      const prev = h('div', { style: 'border-radius:10px;overflow:hidden;background:#fff' });
      const redraw = () => prev.replaceChildren(preview(tpl, map, 460, 300));
      const head = h('div', {}, h('div', { style: 'font-size:17px;font-weight:700;display:flex;gap:8px;align-items:center' }, h('ha-icon', { icon: m.icon || (isCard ? 'mdi:card-outline' : 'mdi:shape-outline') }), m.name),
        h('div', { class: 'hint', style: 'margin:2px 0 0' }, (isCard ? 'Whole card' : 'Objects (' + tpl.payload.objects.length + ')') + (m.author ? ' · author: ' + m.author : '') + (m.version ? ' · v' + m.version : '') + (m.license ? ' · license: ' + m.license : '') + (m.tags && m.tags.length ? ' · ' + m.tags.join(', ') : '')),
        m.description ? h('div', { style: 'margin:6px 0;font-size:14px;white-space:pre-wrap' }, m.description) : null);
      const slotRows = slots.map((s) => {
        const d = s.domain || '';
        const dl = h('datalist', { id: 'mc-lib-' + d + '-' + s.id }, Object.keys(states()).filter((e) => !d || e.startsWith(d + '.')).sort().map((e) => h('option', { value: e }, (states()[e].attributes && states()[e].attributes.friendly_name) || '')));
        const i = h('input', { type: 'text', value: map[s.id], list: 'mc-lib-' + d + '-' + s.id, placeholder: (d || 'entity') + '.…' });
        i.addEventListener('change', () => { map[s.id] = i.value.trim(); redraw(); });
        return h('div', { class: 'f' }, h('label', {}, s.label || ('Entity (' + d + ')')), dl, i, map[s.id] ? null : h('div', { class: 'hint' }, 'I did not find an entity of the domain ' + d + ' in your HA – leave it empty and set it later in the card.'));
      });
      /* upozornenia */
      const warn = [];
      if (R.minVersion) warn.push(h('div', { style: 'color:var(--error-color,#db4437)' }, 'The template requires Magic Cards ' + m.min_version + ' or newer (you have ' + core.VERSION + '). Some things may not work.'));
      if (R.unknownKinds.length) warn.push(h('div', { style: 'color:var(--error-color,#db4437)' }, 'Unknown object kinds (they become a rectangle): ' + R.unknownKinds.join(', ')));
      R.customCards.forEach((c) => warn.push(h('div', { style: c.present ? '' : 'color:var(--error-color,#db4437)' }, 'Embedded card ' + c.type + (c.present ? ' – is installed.' : ' – is NOT installed, install it (e.g. via HACS).'))));
      if (R.urls.length) warn.push(h('div', {}, 'External addresses (images, links): ' + R.urls.join(', ')));
      if (R.images) warn.push(h('div', {}, 'Contains embedded images (' + R.images + ' pcs, total ' + kb(R.imageBytes) + '). They are stored directly in the card configuration.'));
      const risk = h('div', {});
      if (R.needsConsent || R.actions.length || R.templates.length) {
        risk.append(h('div', { style: 'border:1px solid ' + (R.needsConsent ? '#ffa726' : 'var(--divider-color,#ccc)') + ';border-radius:10px;padding:10px 12px;background:' + (R.needsConsent ? 'rgba(255,167,38,.10)' : 'transparent') },
          h('div', { style: 'font-weight:600;display:flex;gap:6px;align-items:center' }, h('ha-icon', { icon: R.needsConsent ? 'mdi:alert-outline' : 'mdi:information-outline' }), 'What the template contains'),
          R.templates.length ? h('div', { style: 'margin-top:6px;font-size:13px' }, 'JS templates [[[ … ]]] (' + R.templates.length + '): these are small programs that run in your browser with access to your Home Assistant. Review them:') : null,
          R.templates.length ? h('details', {}, h('summary', { style: 'cursor:pointer;font-size:13px' }, 'Show templates'), h('pre', { style: 'white-space:pre-wrap;font-size:11.5px;max-height:180px;overflow:auto;margin:6px 0' }, R.templates.slice(0, 30).join('\n──\n'))) : null,
          R.actions.length ? h('div', { style: 'margin-top:6px;font-size:13px' }, 'Actions on click: ', ...R.actions.slice(0, 20).map((a, i) => h('span', { style: a.risky ? 'color:var(--error-color,#db4437);font-weight:600' : '' }, (i ? ' · ' : '') + a.label))) : null));
      }
      const stripCb = R.needsConsent || R.actions.length || R.templates.length ? checkbox('Import without JS templates and actions (safer, objects will have no dynamic content and control)', false, (v) => { S.strip = v; refresh(); }) : null;
      const consentRow = h('div', { style: 'max-width:320px;font-size:13px' });
      const importBtn = h('button', { class: 'tb', style: 'background:var(--primary-color,#03a9f4);color:#fff', onclick: () => doImport() }, h('ha-icon', { icon: 'mdi:plus-box-multiple-outline' }), target ? (target.kind === 'group' ? 'Import into the group' : 'Import into Tabs') : isCard ? 'Use the card' : 'Insert objects');
      const refresh = () => {
        consentRow.replaceChildren();
        const need = R.needsConsent && !S.strip;
        if (need) consentRow.append(checkbox('I have reviewed the content and understand that the template contains code / actions', S.consent, (v) => { S.consent = v; importBtn.disabled = !v; importBtn.style.opacity = v ? '' : '.5'; }));
        importBtn.disabled = need && !S.consent; importBtn.style.opacity = importBtn.disabled ? '.5' : '';
      };
      /* where to insert it */
      const dest = h('div', {});
      if (target) { /* import into a Group / Tabs object: the card becomes a group with its own layout (grid or X / Y) */
        const to = target.o;
        if (target.kind === 'group') {
          const nk = (to.children || []).length;
          dest.append(sec('Where to insert'), h('div', { class: 'hint' }, 'The card is inserted into the group “' + (to.name || to.id) + '” – the group takes over its layout (' + 'grid or X / Y), size and background.'),
            nk ? h('div', { style: 'color:var(--error-color,#db4437);font-size:13px;margin-top:6px' }, 'The group already contains ' + nk + ' object(s). They will be replaced (can be undone with Undo).') : null);
        } else {
          const pages = (to.children || []).filter((c) => c && c.kind === 'group' && !c.hidden);
          S.tabDest = 'new';
          const rNew = h('input', { type: 'radio', name: 'mc-lib-tab', checked: true }), rOld = h('input', { type: 'radio', name: 'mc-lib-tab', disabled: !pages.length });
          const pick = h('select', { disabled: true }, pages.map((c) => h('option', { value: c.id }, (c.tab && c.tab.name) || c.name || c.id)));
          rNew.addEventListener('change', () => { S.tabDest = 'new'; pick.disabled = true; });
          rOld.addEventListener('change', () => { S.tabDest = 'old'; pick.disabled = false; });
          S.tabPick = () => pick.value;
          dest.append(sec('Where to insert'),
            h('label', { style: 'display:flex;align-items:center;gap:6px;font-size:14px;margin:4px 0' }, rNew, 'As a new tab'),
            h('label', { style: 'display:flex;align-items:center;gap:6px;font-size:14px;margin:4px 0' }, rOld, 'Into an existing tab:', pick),
            h('div', { class: 'hint' }, 'The card is always wrapped into its own group (grid or X / Y, as it was created) placed at X 0 / Y 0 and keeps the size it has in the library.'));
        }
      } else if (isCard) {
        const opts = [['views', 'Add as a new view / views (the current card stays)'], ['objects', 'Insert only the objects of the main view into the current view'], ['replace', 'Replace the whole current card (can be undone with Undo)']];
        dest.append(sec('Where to insert'), ...opts.map(([k, l]) => { const r = h('input', { type: 'radio', name: 'mc-lib-dest', checked: S.mode === k }); r.addEventListener('change', () => { S.mode = k; }); return h('label', { style: 'display:flex;align-items:center;gap:6px;font-size:14px;margin:4px 0' }, r, l); }));
      } else if (!target && ed._o && ed._o.kind === 'group') {
        dest.append(sec('Where to insert'), checkbox('Insert inside the selected group “' + (ed._o.name || ed._o.id) + '“', false, (v) => { S.inGroup = v; }));
      }
      const doImport = () => {
        try {
          let text = applyMap(JSON.stringify(tpl.payload), map);
          let p = JSON.parse(text); cleanEmpty(p); scrub(p); if (S.strip) stripCode(p);
          const notes = [];
          if (target) {
            const cfgIn = isCard ? p.config : { objects: p.objects, state_defs: p.state_defs };
            if (target.kind === 'group' && (target.o.children || []).length && !confirm('The group already contains ' + target.o.children.length + ' object(s). They will be replaced by the imported card.\nContinue?')) return;
            importIntoTarget(cfgIn, (m && m.name) || 'Imported', notes, S);
          } else if (isCard) importCard(p.config, S.mode, tpl, notes); else importObjects(p.objects, p.state_defs, '', S.inGroup ? ed._o : null, notes);
          ed._note = ['The template “' + m.name + '” inserted.'].concat(notes);
          if (S.strip && (R.templates.length || R.actions.length)) ed._note.push('Imported without JS templates and actions.');
          M.close(); ed._mode = 'design'; ed._build();
        } catch (e) { alert('Insert failed: ' + (e && e.message ? e.message : e)); }
      };
      const bottom = h('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:14px' },
        h('button', { class: 'tb', onclick: () => { stage = null; draw(); } }, h('ha-icon', { icon: 'mdi:arrow-left' }), 'Back'),
        h('span', { style: 'flex:1' }),
        from !== 'mine' ? h('button', { class: 'tb', title: 'Saves the template to My templates without inserting it into the card', onclick: async (ev) => {
          const b = ev.target.closest('button');
          try { let mode = ''; const ex = await findMine(hass(), tpl.meta.id); if (ex) mode = confirm('The template “' + ex.name + '” already exists in My.\nOK = overwrite, Cancel = save as new.') ? 'over' : 'new'; await saveMine(hass(), cl(tpl), mode); b.lastChild.textContent = 'Saved'; } catch (e) { alert(e && e.message ? e.message : String(e)); }
        } }, h('ha-icon', { icon: 'mdi:folder-plus-outline' }), h('span', {}, 'Save to My')) : null,
        consentRow,
        h('button', { class: 'tb', onclick: () => download(fname(tpl), JSON.stringify(tpl, null, 2)) }, h('ha-icon', { icon: 'mdi:download' }), 'File'),
        importBtn);
      body.replaceChildren(head, h('div', { style: 'height:10px' }), prev, R.templates.length || R.actions.length ? h('div', { class: 'hint', style: 'margin-top:4px' }, 'The preview is drawn without the JS templates and actions – no code of the template runs until you insert it.') : null, slots.length ? sec('Replace the entities with your own') : null, ...slotRows, warn.length ? sec('Upozornenia') : null, warn.length ? h('div', { style: 'font-size:13px;line-height:1.55' }, ...warn) : null, h('div', { style: 'height:8px' }), risk, stripCb, dest, bottom);
      refresh(); redraw();
    };
    /* ───── insertion into the card ───── */
    /* card states (state_defs): merging with the existing ones, on a collision a new ID; returns a map of old IDs to new ones */
    const mergeDefs = (holder, objs, defs) => {
      const remap = {};
      if (!defs || !defs.length) return remap;
      holder.state_defs = Array.isArray(holder.state_defs) ? holder.state_defs : [];
      defs.forEach((d) => {
        const ex = holder.state_defs.find((x) => x.id === d.id);
        if (ex && JSON.stringify(ex.cond) === JSON.stringify(d.cond)) return;
        const nd = cl(d);
        if (ex || holder.state_defs.some((x) => x.id === d.id)) { let n = 1; while (holder.state_defs.some((x) => x.id === 'st_' + n) || defs.some((x) => x !== d && x.id === 'st_' + n)) n++; nd.id = 'st_' + n; remap[d.id] = nd.id; }
        holder.state_defs.push(nd);
      });
      if (Object.keys(remap).length) walk(objs, (o) => { if (!isObj(o.states)) return; const ns = {}; Object.keys(o.states).forEach((k) => { ns[remap[k] || k] = o.states[k]; }); o.states = ns; });
      return remap;
    };
    const importObjects = (objs, defs, cardEnt, parent, notes) => {
      const list0 = objs.map((o) => { const x = cl(o); walk([x], (y) => { delete y.locked; }); return x; });
      mergeDefs(ed._cfg, list0, defs);
      const multiView = hasViews(ed._cfg);
      const vids = new Set((ed._cfg.views || []).map((v) => v.id)); let lostPage = 0;
      const added = [];
      list0.forEach((x) => {
        deepWalk(x, (a) => { if (isObj(a) && a.action === 'magic-page' && a.page && !vids.has(a.page)) { delete a.page; lostPage++; } });
        if (x.view !== '*' || !multiView) delete x.view;
        if (cardEnt && !x.entity && x.kind !== 'pager') x.entity = cardEnt;
        ed._reid(x);
        let list = ed._cfg.objects;
        if (parent) { parent.children = parent.children || []; list = parent.children; if (parent.kind === 'group' && (parent.group || {}).dir !== 'free' && x.css) { delete x.css.left; delete x.css.top; } }
        list.push(x);
        if (!parent && gridOn(ed._cfg)) ed._absNew(x);
        added.push(x.id);
      });
      ed._sel = added[0] || null; ed._ms.clear(); if (added.length > 1) added.forEach((id) => ed._ms.add(id));
      notes.push('Added objects: ' + added.length + '.');
      if (lostPage) notes.push('The “switch view” actions referred to views that are not in this card – the view reference was removed (' + lostPage + ').');
      ed._changed();
    };
    /* ───── import of a card into a Group / Tabs object: the card becomes a group with the layout it was created with (grid or X / Y) ───── */
    const pxs = (v) => (typeof v === 'number' && isFinite(v) ? v + 'px' : (typeof v === 'string' && /^\d+(\.\d+)?(px)?$/.test(v.trim()) ? parseFloat(v) + 'px' : ''));
    const cardParts = (config, name, notes) => {
      const imp = normalize(cl(config));
      const multi = hasViews(imp), V = multi && imp.views[0].id !== 'main' ? imp.views[0] : imp, mainId = multi ? imp.views[0].id : 'main';
      if (multi && imp.views.length > 1) notes.push('The card has more views – only the first one (“' + (imp.views[0].name || imp.views[0].id) + '”) was taken.');
      const objs = (imp.objects || []).filter((o) => !o.view || o.view === mainId || o.view === '*').map((o) => { const x = cl(o); walk([x], (y) => { delete y.locked; delete y.view; }); return x; });
      mergeDefs(ed._cfg, objs, imp.state_defs);
      /* unique IDs (the areas of the grid and the references are renamed too) */
      const used = new Set(ed._cfg.__xids || []); walk(ed._cfg.objects, (o) => used.add(o.id));
      const lm = {};
      const rename = (o) => { if (used.has(o.id)) { let k = 1; while (used.has(o.kind + '_' + k)) k++; lm[o.id] = o.kind + '_' + k; o.id = lm[o.id]; } used.add(o.id); (o.children || []).forEach(rename); };
      objs.forEach(rename);
      let grid = gridOn(V) ? cl(V.grid) : null;
      const hasLm = Object.keys(lm).length > 0;
      if (hasLm) {
        const fix = (v) => (typeof v === 'string' ? (lm[v] !== undefined ? lm[v] : v.replace(/"oid":"([^"]+)"/g, (mm, i) => (lm[i] ? '"oid":"' + lm[i] + '"' : mm))) : Array.isArray(v) ? v.map(fix) : isObj(v) ? Object.keys(v).reduce((a, k) => { a[k] = k === 'id' ? v[k] : fix(v[k]); return a; }, {}) : v);
        objs.forEach((o, i) => { const f = fix(o); Object.keys(o).forEach((k) => delete o[k]); Object.assign(o, f); });
        if (grid && Array.isArray(grid.areas)) grid.areas = grid.areas.map((row) => String(row).split(/(\s+)/).map((t) => (lm[t] !== undefined ? lm[t] : t)).join(''));
      }
      const vids = new Set((ed._cfg.views || []).map((v) => v.id)); let lost = 0;
      objs.forEach((x) => deepWalk(x, (a) => { if (isObj(a) && a.action === 'magic-page' && a.page && !vids.has(a.page)) { delete a.page; lost++; } }));
      if (lost) notes.push('The “switch view” actions referred to views that are not in this card – the view reference was removed (' + lost + ').');
      /* size: the same as the card has in the library */
      let w = pxs(V.width !== undefined ? V.width : imp.width), hh = pxs(V.height !== undefined ? V.height : imp.height);
      if (!w || !hh) {
        let mx = 0, my = 0;
        objs.forEach((o) => { const c = o.css || {}; const n = (k) => parseFloat(c[k]) || 0; mx = Math.max(mx, n('left') + n('width')); my = Math.max(my, n('top') + n('height')); });
        if (!w) w = (mx ? Math.ceil(mx + 16) : 320) + 'px'; if (!hh) hh = (my ? Math.ceil(my + 16) : 160) + 'px';
      }
      const css = { width: w, height: hh };
      VIEW_BG.forEach((k) => { const c = Object.assign({}, imp.css || {}, V.css || {}); if (c[k] !== undefined) css[k] = c[k]; });
      if (imp.bg_image || V.bg_image) notes.push('The background image of the card was not carried over.');
      const group = grid ? { dir: 'grid', grid } : { dir: 'free' };
      return { objs, group, css, entity: imp.entity, used, name };
    };
    const importIntoTarget = (config, name, notes, S0) => {
      const to = target.o, P = cardParts(config, name, notes);
      if (target.kind === 'group') {
        to.group = P.group; to.children = P.objs;
        to.css = Object.assign(to.css || {}, P.css); delete to.fill;
        if (P.entity && !to.entity) to.entity = P.entity;
        if (to.group.dir === 'free') (to.children || []).forEach((k) => { k.css = k.css || {}; if (k.css.left == null && k.css.right == null) k.css.left = '0px'; if (k.css.top == null && k.css.bottom == null) k.css.top = '0px'; });
        ed._sel = to.id; notes.push('The group was filled with the card (' + (P.group.dir === 'grid' ? 'grid' : 'X / Y') + ' layout, ' + P.css.width + ' × ' + P.css.height + ').');
      } else {
        let n = 1; while (P.used.has('group_' + n)) n++;
        const cg = { id: 'group_' + n, kind: 'group', name: P.name, group: P.group, css: Object.assign({ left: '0px', top: '0px' }, P.css), children: P.objs };
        P.used.add(cg.id);
        if (P.entity) cg.entity = P.entity;
        if (P.group.dir === 'free') cg.children.forEach((k) => { k.css = k.css || {}; if (k.css.left == null && k.css.right == null) k.css.left = '0px'; if (k.css.top == null && k.css.bottom == null) k.css.top = '0px'; });
        let page = null;
        if (S0.tabDest === 'old' && S0.tabPick) page = (to.children || []).find((c) => c.id === S0.tabPick());
        if (page) { page.children = page.children || []; page.children.push(cg); notes.push('Added to the tab “' + ((page.tab && page.tab.name) || page.name || page.id) + '”.'); }
        else {
          let m2 = 1; while (P.used.has('group_' + (n + m2))) m2++;
          page = { id: 'group_' + (n + m2), kind: 'group', name: P.name, group: { dir: 'free' }, css: { width: '100%', height: '100%' }, children: [cg] };
          to.children = to.children || []; to.children.push(page); notes.push('Added as a new tab “' + P.name + '”.');
        }
        ed._sel = cg.id; ed._coll = ed._coll || new Set(); ed._coll.add(cg.id); /* the imported card starts collapsed in the layers list */
      }
      ed._ms.clear(); ed._changed();
    };
    const importCard = (config, mode, tpl, notes) => {
      const imp = normalize(cl(config));
      if (mode === 'replace') {
        const c = normalize(cl(imp)); c.type = 'custom:magic-cards';
        if (c.popup && c.popup_name && window.MagicCardsPopup && window.MagicCardsPopup.names && ed._cfg.popup_name !== c.popup_name && window.MagicCardsPopup.names().includes(c.popup_name)) { c.popup_name = c.popup_name + ' 2'; notes.push('The popup name was already in use, renamed to “' + c.popup_name + '“.'); }
        ed._full = c; ed._view = 'main'; ed._lay = ''; ed._sel = null; ed._ms.clear(); ed._st = ''; if (ed._thSet) ed._thSet(c.theme_base || '');
        ed._project(); ed._geoSnap(); ed._emit();
        return;
      }
      if (mode === 'objects') {
        const objs = (imp.objects || []).filter((o) => !o.view || o.view === 'main' || (o.view === '*' && hasViews(ed._cfg)));
        importObjects(objs, imp.state_defs, imp.entity, null, notes);
        return;
      }
      /* new views */
      const full = cl(ed._mergedFull ? ed._mergedFull() : normalize(mergeView(ed._full || ed._cfg, ed._cfg, ed._view)));
      if (!hasViews(full)) full.views = [{ id: 'main', name: 'Main' }];
      const impViews = hasViews(imp) ? imp.views : [{ id: 'main', name: (tpl.meta && tpl.meta.name) || 'Imported' }];
      const vmap = {}, taken = new Set(full.views.map((v) => v.id)); let n = 2;
      impViews.forEach((v) => { while (taken.has('v' + n)) n++; vmap[v.id] = 'v' + n; taken.add('v' + n); });
      const used = new Set(); walk(full.objects, (o) => used.add(o.id));
      const newObjs = [], newViews = [];
      impViews.forEach((v) => {
        const nid = vmap[v.id], lm = {};
        const tn = (tpl.meta && tpl.meta.name) || 'Imported';
        const nv = v.id === 'main' ? { id: nid } : Object.assign(cl(v), { id: nid });
        nv.name = hasViews(imp) ? tn + ': ' + (v.name || v.id) : tn;
        if (v.id === 'main') {
          VIEW_BG.forEach((k) => { if (imp.css && imp.css[k] !== undefined) { nv.css = nv.css || {}; nv.css[k] = imp.css[k]; } });
          if (isObj(imp.grid)) nv.grid = cl(imp.grid);
          if (imp.bg_image) nv.bg_image = cl(imp.bg_image);
          if (imp.width !== undefined || imp.height !== undefined) { nv.size = true; if (imp.width !== undefined) nv.width = imp.width; if (imp.height !== undefined) nv.height = imp.height; }
        }
        const rename = (o) => { if (used.has(o.id)) { let k = 1; while (used.has(o.kind + '_' + k)) k++; lm[o.id] = o.kind + '_' + k; o.id = lm[o.id]; } used.add(o.id); (o.children || []).forEach(rename); };
        (imp.objects || []).filter((o) => o.view === '*' || (o.view || 'main') === v.id).forEach((o) => {
          const c = cl(o); walk([c], (y) => { delete y.locked; });
          rename(c); c.view = nid;
          if (imp.entity && !c.entity && c.kind !== 'pager') c.entity = imp.entity;
          deepWalk(c, (x) => { if (isObj(x) && x.action === 'magic-page' && x.page) { if (vmap[x.page]) x.page = vmap[x.page]; else delete x.page; } });
          newObjs.push(c);
        });
        if (nv.grid && Array.isArray(nv.grid.areas) && Object.keys(lm).length) nv.grid.areas = nv.grid.areas.map((row) => String(row).split(/(\s+)/).map((t) => lm[t] || t).join(''));
        newViews.push(nv);
      });
      mergeDefs(full, newObjs, imp.state_defs);
      full.views.push(...newViews); full.objects.push(...newObjs);
      ed._full = normalize(full); ed._view = vmap[impViews[0].id]; ed._sel = null; ed._ms.clear(); ed._st = '';
      ed._project(); ed._geoSnap(); ed._emit();
      notes.push('Added views: ' + newViews.length + '.');
    };

    /* ───── kreslenie ───── */
    const draw = () => {
      drawId++;
      tabsBar.replaceChildren(...TABS.map(([k, l]) => h('button', { class: !stage && tab === k ? 'on' : '', onclick: () => { tab = k; stage = null; startArg = ''; draw(); } }, l)));
      const foot = h('div', { style: 'display:flex;justify-content:flex-end;padding:8px 16px;border-top:1px solid var(--divider-color,#ddd)' }, h('button', { class: 'mode', onclick: () => M.close() }, 'Close'));
      M.dlg.replaceChildren(M.head('Template library', 'mdi:storefront-outline'), tabsBar, body, foot);
      body.scrollTop = 0;
      if (stage) return stageView();
      ({ mine: viewMine, community: viewCommunity, examples: viewEx, import: viewImport, export: viewExport })[tab]();
    };
    draw();
  }

  window.MagicCardsLibrary = { version: VERSION, format: FORMAT, open: ui, detectEntities, analyze, validate, applyMap, scrub, stripCode, cleanEmpty, exampleToTpl, listMine, saveMine, getMine, deleteMine };
  window.dispatchEvent(new Event('mc-library-ready'));
  console.info('%c MAGIC-CARDS-LIBRARY %c ' + VERSION + ' ', 'color:#fff;background:#26a69a;font-weight:700', 'color:#26a69a;background:#fff;font-weight:700');
})();
