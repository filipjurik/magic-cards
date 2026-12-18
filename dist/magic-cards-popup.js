/*!
 * magic-cards-popup  v2026.12.0 – part of the Magic Cards bundle
 * Fully configurable popup for Home Assistant (Lovelace).
 *
 * Open it from any card via the `fire-dom-event` action:
 *
 *   tap_action:
 *     action: fire-dom-event
 *     magic_cards_popup:
 *       title: Kitchen
 *       width: 500px
 *       height: 70vh
 *       position: bottom
 *       animation: slide
 *       card:
 *         type: entities
 *         entities: [light.kitchen]
 *
 * Installation: /config/www/community/magic-cards/magic-cards-popup.js, dashboard resource
 *   URL: /local/community/magic-cards/magic-cards-popup.js   Type: JavaScript module

 */
(() => {
  if (window.__magicCardsPopupLoaded) return;
  window.__magicCardsPopupLoaded = true;

  const VERSION = "2026.12.0";

  // ---------------------------------------------------------------- defaults
  const DEFAULTS = {
    // --- content (use ONE of: card | dashboard | url) ---
    card: null, //            any Lovelace card config
    dashboard: "", //         dashboard path, e.g. /dashboard-tablet/home or /lovelace/0
    dashboard_mode: "iframe", // iframe = the real dashboard page (templates etc. work) | native = cards rendered directly
    hide_chrome: true, //      iframe mode: hide HA sidebar + top bar
    hide_scrollbar: true, //   hide scrollbars (scrolling still works)

    // --- loading ---
    wait_for_load: true, //    load the dashboard/url first, show + animate the popup when it is ready
    load_delay: 300, //        ms to wait after the dashboard rendered (lets cards paint)
    load_timeout: 8000, //     ms, open anyway after this long
    loading_spinner: true, //  small spinner while waiting (appears after 250 ms)
    spinner_style: "ring", //  ring | dual-ring | dots | pulse | bars | ripple | orbit
    spinner_size: 40, //       px
    spinner_color: "var(--primary-color, #03a9f4)",
    url: "", //               any URL (iframe)

    // --- header ---
    title: "",
    allowed_users: [], //     names or ids of HA users who may open this popup; empty = everyone
    allowed_devices: [], //   browser/device ids (or names) that may open this popup; empty = all devices
    when_open: "", //         what to do when another popup is open: "" (global default, else stack) | stack | replace | queue | ignore
    global_defaults: false, // true = this card holds default settings for all popups (not a popup itself)
    allow_remote: true, //     false = opens only while the dashboard that contains this card is shown
    show_header: true, //      false = no title bar (a floating close button is used instead)
    close_button: true,

    // --- size ---
    width: "500px", //        number = px, or any CSS value (80vw, 30rem, calc(...))
    height: "auto", //        "auto" or any CSS value
    min_width: "",
    max_width: "",
    min_height: "",
    max_height: "",

    // --- placement ---
    // center | top | bottom | left | right | top-left | top-right |
    // bottom-left | bottom-right | pointer (next to the tap/click)
    position: "center",
    offset_x: 0, //           px, shifts the popup from its position
    offset_y: 0,
    margin: 16, //            px, gap to the screen edge
    fullscreen_on_mobile: false,

    // --- content scaling (works for card / dashboard / url) ---
    // none  = content uses the popup size as it is
    // width = content is laid out at `scale_width` px and scaled to the popup width
    // fit   = like width, but also fits the popup height (needs a fixed height)
    scale: "none",
    scale_width: 1280, //      virtual width in px (the iframe/card "sees" this width)
    scale_height: 800, //      virtual height in px (used when height is auto, and for fit)

    // --- animation ---
    // none | fade | zoom | slide | slide-from-bottom | slide-from-top |
    // slide-from-left | slide-from-right | flip-x | flip-y | rotate | bounce | blur
    // "slide" picks the direction from `position`.
    animation: "zoom",
    animation_close: "", //   empty = same as `animation` (played in reverse)
    duration: 250, //         ms
    duration_close: 0, //     ms, 0 = same as `duration`
    easing: "cubic-bezier(.2,.8,.2,1)",

    // --- backdrop / dismissal ---
    backdrop: true,
    backdrop_color: "rgba(0,0,0,.5)",
    backdrop_blur: 0, //      px
    backdrop_brightness: 100, // %
    backdrop_saturate: 100, //   %
    backdrop_filter: "", //   full CSS backdrop-filter of the dimmed background, overrides the three above
    dismiss_on_backdrop: true, // click outside closes it
    dismiss_on_escape: true,
    close_on_navigate: true,
    auto_close: 0, //         seconds, 0 = never

    // --- look ---
    background: "var(--ha-card-background, var(--card-background-color, #fff))",
    radius: "var(--ha-card-border-radius, 12px)",
    padding: 0,
    border: "", //            raw CSS border, wins over the three border_* options
    border_width: 0, //       px
    border_style: "solid",
    border_color: "",
    shadow: "", //            raw CSS box-shadow, wins over the shadow_* options
    shadow_x: 0,
    shadow_y: 10,
    shadow_blur: 40,
    shadow_spread: 0,
    shadow_color: "rgba(0,0,0,.4)",
    panel_backdrop_filter: "", // backdrop-filter of the popup itself (glass effect; use a translucent `background`)
    flatten_card: true, //    legacy: false = same as card_corners "own"
    card_radius: "", //      corner radius of the inner card when card_corners = custom (e.g. 16px)
    card_corners: "", //      inner card: "" = match (default) | flat = square, clipped by the window | match = same rounding as the window | own = keep the card's own corners
    z_index: 100,
    css_overrides: {}, //     CSS text edited by hand for a preset: { "pulse-glow": "..." } (replaces the preset's own CSS)
    css_colors: {}, //        colours chosen for the presets: { neon: { color: "#ff00aa" } }
    css_presets: [], //       ids of ready-made style snippets (see CSS_PRESETS), applied before `css`
    css: "", //               extra CSS injected into the popup (shadow root)
  };

  // ------------------------------------------------------------------ helpers
  const getHass = () => document.querySelector("home-assistant")?.hass;
  const px = (v) => (typeof v === "number" ? `${v}px` : String(v));
  const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r()));
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

  const registry = new Map(); // id -> config (from custom:magic-cards-popup instances)
  const cardEls = new Map(); // id -> the rendered <magic-cards-popup> card element
  const stack = []; // open popups, last = top
  /* the topmost popup that is not closing – every click / Esc closes only one (the topmost), not all at once */
  const topActive = () => { for (let i = stack.length - 1; i >= 0; i--) if (!stack[i].closing) return stack[i]; return null; };
  let lastPointer = null;
  let lastOutsideClose = { key: null, t: 0 };

  window.addEventListener(
    "pointerdown",
    (e) => {
      lastPointer = { x: e.clientX, y: e.clientY };
    },
    true
  );

  const ALIGN = {
    center: ["center", "center"],
    top: ["center", "flex-start"],
    bottom: ["center", "flex-end"],
    left: ["flex-start", "center"],
    right: ["flex-end", "center"],
    "top-left": ["flex-start", "flex-start"],
    "top-right": ["flex-end", "flex-start"],
    "bottom-left": ["flex-start", "flex-end"],
    "bottom-right": ["flex-end", "flex-end"],
  };

  const STYLE = `
    .layer { position:absolute; inset:0; display:flex; box-sizing:border-box; pointer-events:none; }
    .backdrop { position:absolute; inset:0; pointer-events:auto; }
    .panel {
      position:relative; display:flex; flex-direction:column; box-sizing:border-box;
      overflow:hidden; pointer-events:auto; max-width:100%; max-height:100%;
      color:var(--primary-text-color);
      font-family:var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, sans-serif));
      outline:none;
    }
    .header { display:flex; align-items:center; gap:8px; padding:8px 8px 8px 16px; flex:none;
      border-bottom:1px solid var(--divider-color, rgba(127,127,127,.3)); }
    .title { flex:1; font-size:1.15em; font-weight:500; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .close { background:none; border:0; color:var(--secondary-text-color); cursor:pointer; width:40px; height:40px;
      border-radius:50%; display:flex; align-items:center; justify-content:center; padding:0; flex:none; }
    .close:hover { background:var(--secondary-background-color, rgba(127,127,127,.2)); }
    .close.float { position:absolute; top:8px; right:8px; z-index:2; background:rgba(0,0,0,.4); color:#fff; }
    .close svg { width:22px; height:22px; fill:currentColor; }
    .body { flex:1 1 auto; min-height:0; overflow:auto; box-sizing:border-box; }
    .body.noscroll { scrollbar-width:none; }
    .body.noscroll::-webkit-scrollbar { display:none; width:0; height:0; }
    .body.flat { --ha-card-box-shadow:none; --ha-card-border-width:0px; --ha-card-border-radius:0px; }
    iframe { display:block; width:100%; height:100%; border:0; }
    .error { padding:16px; color:var(--error-color, #db4437); white-space:pre-wrap; }
  `;
  const CLOSE_SVG =
    '<svg viewBox="0 0 24 24"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>';

  // --------------------------------------------------------------- animations
  function autoSlide(position) {
    if (position.startsWith("top")) return "slide-from-top";
    if (position.startsWith("bottom")) return "slide-from-bottom";
    if (position === "left") return "slide-from-left";
    if (position === "right") return "slide-from-right";
    return "slide-from-bottom";
  }

  function buildFrames(type, rect, position, vw = window.innerWidth, vh = window.innerHeight) {
    if (type === "slide") {
      const edge = ["center", "pointer"].includes(position) ? null : autoSlide(position);
      if (!edge) {
        return [
          { opacity: 0, transform: "translateY(48px)" },
          { opacity: 1, transform: "translateY(0)" },
        ];
      }
      type = edge;
    }
    switch (type) {
      case "none":
        return null;
      case "fade":
        return [{ opacity: 0 }, { opacity: 1 }];
      case "zoom":
        return [
          { opacity: 0, transform: "scale(.85)" },
          { opacity: 1, transform: "scale(1)" },
        ];
      case "rotate":
        return [
          { opacity: 0, transform: "rotate(-8deg) scale(.8)" },
          { opacity: 1, transform: "rotate(0) scale(1)" },
        ];
      case "blur":
        return [
          { opacity: 0, filter: "blur(14px)", transform: "scale(1.04)" },
          { opacity: 1, filter: "blur(0)", transform: "scale(1)" },
        ];
      case "flip-x":
        return [
          { opacity: 0, transform: "perspective(900px) rotateX(-80deg)" },
          { opacity: 1, transform: "perspective(900px) rotateX(0)" },
        ];
      case "flip-y":
        return [
          { opacity: 0, transform: "perspective(900px) rotateY(-80deg)" },
          { opacity: 1, transform: "perspective(900px) rotateY(0)" },
        ];
      case "bounce":
        return [
          { opacity: 0, transform: "scale(.3)", offset: 0 },
          { opacity: 1, transform: "scale(1.06)", offset: 0.55 },
          { opacity: 1, transform: "scale(.96)", offset: 0.78 },
          { opacity: 1, transform: "scale(1)", offset: 1 },
        ];
      case "slide-from-bottom":
        return [{ transform: `translateY(${vh - rect.top}px)` }, { transform: "translateY(0)" }];
      case "slide-from-top":
        return [{ transform: `translateY(${-rect.bottom}px)` }, { transform: "translateY(0)" }];
      case "slide-from-left":
        return [{ transform: `translateX(${-rect.right}px)` }, { transform: "translateX(0)" }];
      case "slide-from-right":
        return [{ transform: `translateX(${vw - rect.left}px)` }, { transform: "translateX(0)" }];
      default:
        return [
          { opacity: 0, transform: "scale(.85)" },
          { opacity: 1, transform: "scale(1)" },
        ];
    }
  }

  function play(el, frames, duration, easing, reverse) {
    if (!el || !frames || duration <= 0) return Promise.resolve();
    const anim = el.animate(frames, {
      duration,
      easing,
      fill: "both",
      direction: reverse ? "reverse" : "normal",
    });
    anim.id = "pd"; // lets us cancel our own animations without touching the user's CSS animations
    return anim.finished.catch(() => {});
  }

  // ------------------------------------------------------------------ spinners
  const SPINNER_CSS = `
    :host { display:block; }
    .w { width:var(--sz); height:var(--sz); position:relative; display:flex; align-items:center; justify-content:center;
      filter:drop-shadow(0 1px 3px rgba(0,0,0,.45)); }
    i { display:block; box-sizing:border-box; }
    @keyframes spin { to { transform:rotate(360deg); } }
    .ring i { width:100%; height:100%; border-radius:50%; border:calc(var(--sz)*.11) solid currentColor; border-top-color:transparent; animation:spin .8s linear infinite; }
    .dual-ring i { width:100%; height:100%; border-radius:50%; border:calc(var(--sz)*.11) solid transparent;
      border-top-color:currentColor; border-bottom-color:currentColor; animation:spin 1s linear infinite; }
    .dots { gap:calc(var(--sz)*.1); }
    .dots i { width:calc(var(--sz)*.24); height:calc(var(--sz)*.24); border-radius:50%; background:currentColor; animation:dots 1s infinite ease-in-out; }
    .dots i:nth-child(2) { animation-delay:.15s; } .dots i:nth-child(3) { animation-delay:.3s; }
    @keyframes dots { 0%,80%,100% { transform:scale(.4); opacity:.4; } 40% { transform:scale(1); opacity:1; } }
    .pulse i { width:100%; height:100%; border-radius:50%; background:currentColor; animation:pulse 1.1s ease-in-out infinite; }
    @keyframes pulse { 0% { transform:scale(.3); opacity:1; } 100% { transform:scale(1); opacity:0; } }
    .bars { gap:calc(var(--sz)*.08); }
    .bars i { width:calc(var(--sz)*.12); height:100%; background:currentColor; border-radius:2px; animation:bars 1s infinite ease-in-out; }
    .bars i:nth-child(2) { animation-delay:.1s; } .bars i:nth-child(3) { animation-delay:.2s; }
    .bars i:nth-child(4) { animation-delay:.3s; } .bars i:nth-child(5) { animation-delay:.4s; }
    @keyframes bars { 0%,40%,100% { transform:scaleY(.35); } 20% { transform:scaleY(1); } }
    .ripple i { position:absolute; inset:0; border-radius:50%; border:calc(var(--sz)*.07) solid currentColor; animation:ripple 1.4s ease-out infinite; }
    .ripple i:nth-child(2) { animation-delay:-.7s; }
    @keyframes ripple { 0% { transform:scale(.1); opacity:1; } 100% { transform:scale(1); opacity:0; } }
    .orbit i { position:absolute; left:50%; top:0; width:calc(var(--sz)*.14); height:calc(var(--sz)*.14); margin-left:calc(var(--sz)*-.07);
      border-radius:50%; background:currentColor; transform-origin:50% calc(var(--sz)/2); animation:orbit 1s linear infinite; }
    @keyframes orbit { 0% { opacity:1; } 100% { opacity:.12; } }
  `;
  const SPINNERS = {
    ring: "<i></i>",
    "dual-ring": "<i></i>",
    dots: "<i></i><i></i><i></i>",
    pulse: "<i></i>",
    bars: "<i></i><i></i><i></i><i></i><i></i>",
    ripple: "<i></i><i></i>",
    orbit: Array.from({ length: 8 }, (_, n) => `<i style="transform:rotate(${n * 45}deg);animation-delay:${(n * 0.125 - 1).toFixed(3)}s"></i>`).join(""),
  };
  const SPINNER_LABELS = [
    ["ring", "Ring"], ["dual-ring", "Dual ring"], ["dots", "Dots"], ["pulse", "Pulse"], ["bars", "Bars"], ["ripple", "Ripple"], ["orbit", "Orbit"],
  ];
  function buildSpinner(c, fixed) {
    const kind = SPINNERS[c.spinner_style] ? c.spinner_style : "ring";
    const size = Number(c.spinner_size) || 40;
    const host = document.createElement("div");
    host.style.cssText =
      `--sz:${size}px;color:${c.spinner_color || "var(--primary-color,#03a9f4)"};width:${size}px;height:${size}px;` +
      (fixed
        ? `position:fixed;left:50%;top:50%;margin:${-size / 2}px 0 0 ${-size / 2}px;z-index:2147483647;pointer-events:none;opacity:0;transition:opacity .2s .25s;`
        : "");
    host.attachShadow({ mode: "open" }).innerHTML = `<style>${SPINNER_CSS}</style><div class="w ${kind}">${SPINNERS[kind]}</div>`;
    return host;
  }

  // ------------------------------------------------------------- CSS presets
  // Ready-made snippets for people who do not write CSS. Presets of the same `group` exclude each other.
  const CSS_PRESETS = [
    {
      id: "glass", group: "surface", name: "Frosted glass", desc: "Translucent, blurred window.",
      colors: [["bg", "Tint", "rgba(30,30,30,0.55)"]],
      css: ".panel {\n  background: $bg$ !important;\n  backdrop-filter: blur(14px) saturate(1.2);\n  -webkit-backdrop-filter: blur(14px) saturate(1.2);\n}",
    },
    {
      id: "dark", group: "surface", name: "Dark window", desc: "Dark background with light text, whatever the theme.",
      colors: [["bg", "Background", "#1c1c1e"], ["text", "Text", "#ffffff"]],
      css: ".panel {\n  background: $bg$ !important;\n  --primary-text-color: $text$;\n  --secondary-text-color: #b0b0b0;\n  --divider-color: rgba(255, 255, 255, 0.15);\n}",
    },
    {
      id: "light", group: "surface", name: "Light window", desc: "Light background with dark text, whatever the theme.",
      colors: [["bg", "Background", "#fafafa"], ["text", "Text", "#111111"]],
      css: ".panel {\n  background: $bg$ !important;\n  --primary-text-color: $text$;\n  --secondary-text-color: #555555;\n  --divider-color: rgba(0, 0, 0, 0.12);\n}",
    },
    {
      id: "flat", group: "edge", name: "Flat", desc: "No shadow and no border.",
      css: ".panel {\n  box-shadow: none !important;\n  border: none !important;\n}",
    },
    {
      id: "deep-shadow", group: "edge", name: "Deep shadow", desc: "Big soft shadow, the window looks lifted.",
      colors: [["color", "Shadow colour", "rgba(0,0,0,0.6)"]],
      css: ".panel {\n  box-shadow: 0 24px 80px $color$ !important;\n}",
    },
    {
      id: "neon", group: "edge", name: "Neon glow", desc: "Glowing edge in the theme's accent colour.",
      colors: [["color", "Glow colour", "var(--primary-color)"]],
      css: ".panel {\n  border: 1px solid $color$ !important;\n  box-shadow: 0 0 10px $color$, 0 0 36px $color$ !important;\n}",
    },
    {
      id: "pulse-glow", name: "Pulsing glow", desc: "The edge gently pulses – good for alerts.",
      colors: [["color", "Glow colour", "var(--primary-color)"]],
      css: "@keyframes pd-glow {\n  0%, 100% { box-shadow: 0 0 6px $color$; }\n  50% { box-shadow: 0 0 28px $color$; }\n}\n.panel { animation: pd-glow 2s ease-in-out infinite; }",
    },
    {
      id: "accent-header", group: "header", name: "Accent-colour title bar", desc: "Title bar in the theme's accent colour.",
      colors: [["bg", "Bar colour", "var(--primary-color)"], ["text", "Text colour", "var(--text-primary-color, #fff)"]],
      css: ".header {\n  background: $bg$;\n  color: $text$;\n  border-bottom: none;\n}\n.close { color: inherit; }",
    },
    {
      id: "gradient-header", group: "header", name: "Gradient title bar", desc: "Accent colour fading out to the right.",
      colors: [["color", "Colour", "var(--primary-color)"]],
      css: ".header {\n  background: linear-gradient(90deg, $color$, transparent);\n  border-bottom: none;\n}",
    },
    {
      id: "big-title", name: "Large bold title", desc: "Bigger, bolder title text.",
      css: ".title {\n  font-size: 1.5em;\n  font-weight: 700;\n}",
    },
    {
      id: "center-title", name: "Centered title", desc: "Title in the middle of the bar.",
      css: ".title {\n  text-align: center;\n}",
    },
    {
      id: "red-close", name: "Red close button", desc: "Round red ✕ button.",
      colors: [["bg", "Button colour", "#e53935"], ["icon", "✕ colour", "#ffffff"]],
      css: ".close, .close.float {\n  background: $bg$;\n  color: $icon$;\n}\n.close:hover { filter: brightness(0.85); }",
    },
    {
      id: "big-close", name: "Large close button", desc: "Easier to hit on a touch screen.",
      css: ".close {\n  width: 56px;\n  height: 56px;\n}\n.close svg {\n  width: 30px;\n  height: 30px;\n}",
    },
    {
      id: "edge-to-edge", name: "Edge-to-edge content", desc: "Remove the padding around the content.",
      css: ".body {\n  padding: 0 !important;\n}",
    },
    {
      id: "dim-more", name: "Darker, blurred background", desc: "Stronger dimming and blur behind the popup.",
      colors: [["color", "Dimming colour", "rgba(0,0,0,0.75)"]],
      css: ".backdrop {\n  background: $color$ !important;\n  backdrop-filter: blur(10px) !important;\n  -webkit-backdrop-filter: blur(10px) !important;\n}",
    },
  ];
  // fills the colour slots ($name$) of a preset with the user's colours (or the preset's own defaults)
  const presetBuild = (p, vals) => {
    let css = p?.css || "";
    for (const [k, , d] of p?.colors || []) css = css.split(`$${k}$`).join(vals && vals[k] ? vals[k] : d);
    return css;
  };
  const presetCss = (ids, colors, overrides) =>
    (Array.isArray(ids) ? ids : [])
      .map((id) => {
        const pr = CSS_PRESETS.find((p) => p.id === id);
        if (!pr) return "";
        return typeof overrides?.[id] === "string" && overrides[id].trim() ? overrides[id] : presetBuild(pr, colors?.[id]);
      })
      .filter(Boolean)
      .join("\n");

  const borderCss = (c) => {
    if (c.border) return c.border;
    const w = Number(c.border_width) || 0;
    if (!w && !c.border_color) return "";
    return `${w || 1}px ${c.border_style || "solid"} ${c.border_color || "var(--divider-color)"}`;
  };
  const shadowCss = (c) =>
    c.shadow || `${px(c.shadow_x)} ${px(c.shadow_y)} ${px(c.shadow_blur)} ${px(c.shadow_spread)} ${c.shadow_color}`;

  // Hides HA's sidebar / top bar and/or scrollbars inside a same-origin iframe by injecting
  // CSS into the (nested) shadow roots of the frontend. Retries while the page renders.
  function hideChrome(iframe, opt, onReady) {
    // The panel is pulled out of the drawer layout and pinned over the whole iframe viewport,
    // and the drawer ignores the pointer, so no leftover column can swallow clicks.
    const SIDEBAR =
      "ha-sidebar,aside,.mdc-drawer-scrim{display:none!important}" +
      "ha-drawer{--mdc-drawer-width:0px!important;--drawer-width:0px!important;pointer-events:none!important}" +
      "partial-panel-resolver{position:fixed!important;top:0!important;left:0!important;right:0!important;bottom:0!important;" +
      "width:auto!important;height:auto!important;margin:0!important;padding:0!important;overflow:auto!important;" +
      "z-index:2147483000!important;pointer-events:auto!important;background:var(--primary-background-color)!important}";
    const DRAWER = ".mdc-drawer,.mdc-drawer-scrim{display:none!important}.mdc-drawer-app-content{margin-left:0!important;margin-inline-start:0!important}";
    const HEADER = ".header{display:none!important}#view{min-height:100vh!important;padding-top:0!important;margin-top:0!important}:host{--header-height:0px!important}";
    const SCROLL = ":host,*{scrollbar-width:none!important}*::-webkit-scrollbar{display:none!important;width:0!important;height:0!important}";
    const ensure = (root, id, css) => {
      if (!root || root.querySelector(`style[data-pd="${id}"]`)) return;
      const st = root.ownerDocument.createElement("style");
      st.dataset.pd = id;
      st.textContent = css;
      root.appendChild(st);
    };
    let n = 0;
    let fired = false;
    const fire = () => {
      if (fired || !onReady) return;
      fired = true;
      setTimeout(onReady, opt.delay || 0);
    };
    const timer = setInterval(() => {
      if (!iframe.isConnected || n++ > 150) return clearInterval(timer);
      try {
        const doc = iframe.contentDocument;
        if (!doc?.documentElement) return;
        if (opt.scrollbar) ensure(doc.head || doc.documentElement, "sb-doc", SCROLL);
        const main = doc.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot;
        if (!main) return;
        const drawer = main.querySelector("ha-drawer");
        const panel = main.querySelector("partial-panel-resolver ha-panel-lovelace");
        const hui = panel?.shadowRoot?.querySelector("hui-root")?.shadowRoot;
        if (opt.chrome) {
          ensure(main, "side", SIDEBAR);
          ensure(drawer?.shadowRoot, "drawer", DRAWER);
          ensure(hui, "head", HEADER);
        }
        if (opt.scrollbar) {
          ensure(main, "sb-main", SCROLL);
          ensure(panel?.shadowRoot, "sb-panel", SCROLL);
          ensure(hui, "sb-hui", SCROLL);
        }
        // the dashboard view is rendered -> ready to be shown
        const view = hui?.querySelector("#view");
        if (view && view.children.length) fire();
      } catch (_) {
        /* page not ready yet */
      }
    }, 200);
  }

  // -------------------------------------------------------------------- Popup
  class Popup {
    constructor(raw, cfg, opts = {}) {
      this.opts = opts;
      this.key = raw.id || JSON.stringify(raw).slice(0, 300);
      this.cfg = cfg;
      this.closing = false;
      this.t0 = Date.now();
    }

    async open() {
      const c = this.cfg;
      const mobileFull = c.fullscreen_on_mobile && window.matchMedia("(max-width: 600px)").matches;
      const margin = mobileFull ? 0 : Number(c.margin) || 0;
      const position = ALIGN[c.position] || c.position === "pointer" ? c.position : "center";
      const usePointer = position === "pointer" && lastPointer && !this.opts.noPointer;
      this.position = usePointer ? "pointer" : position === "pointer" ? "center" : position;

      // --- host + shadow root
      const host = document.createElement("div");
      const baseZ = Number(c.z_index) || 100;
      host.style.cssText = `position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:transparent;overflow:visible;color:inherit;z-index:${baseZ + stack.length * 2};pointer-events:none;`;
      host.className = "magic-cards-popup-host";
      const root = host.attachShadow({ mode: "open" });
      const style = document.createElement("style");
      style.textContent = STYLE + presetCss(c.css_presets, c.css_colors, c.css_overrides) + "\n" + (c.css || "");
      root.appendChild(style);

      const layer = document.createElement("div");
      layer.className = "layer";
      layer.style.padding = `${margin}px`;
      if (this.position !== "pointer") {
        const [jc, ai] = ALIGN[this.position];
        layer.style.justifyContent = jc;
        layer.style.alignItems = ai;
      }
      root.appendChild(layer);

      if (c.backdrop) {
        const bd = document.createElement("div");
        bd.className = "backdrop";
        bd.style.background = c.backdrop_color;
        const fparts = [];
        if (Number(c.backdrop_blur)) fparts.push(`blur(${px(c.backdrop_blur)})`);
        if (Number(c.backdrop_brightness) !== 100) fparts.push(`brightness(${Number(c.backdrop_brightness)}%)`);
        if (Number(c.backdrop_saturate) !== 100) fparts.push(`saturate(${Number(c.backdrop_saturate)}%)`);
        const bf = c.backdrop_filter || fparts.join(" ");
        if (bf) bd.style.backdropFilter = bd.style.webkitBackdropFilter = bf;
        if (c.dismiss_on_backdrop)
          bd.addEventListener("click", () => {
            if (topActive() !== this) return; // the click belongs to the top popup
            /* touch devices (iPhone, tablet): after lifting the finger that opened the popup a "ghost" click still arrives
               at the touch point – that is already the backdrop of the new popup and would close it immediately. So the click is ignored for a short time after opening. */
            if (Date.now() < Math.max(this.t0, this.shownAt || 0) + 600) return;
            if (Date.now() - lastOutsideClose.t < 400) return; // the same click already closed the top popup (without a backdrop) – do not close this one too
            this.close();
          });
        layer.appendChild(bd);
        this.backdropEl = bd;
      }

      // --- panel
      const panel = document.createElement("div");
      panel.className = "panel";
      panel.tabIndex = -1;
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", c.backdrop ? "true" : "false");
      if (c.title) panel.setAttribute("aria-label", c.title);
      const s = panel.style;
      this.cardEls = [];
      this.autoHeight = c.height === "auto" && !mobileFull;
      s.width = mobileFull ? "100%" : px(c.width);
      s.height = mobileFull ? "100%" : px(c.height);
      if (c.min_width) s.minWidth = px(c.min_width);
      if (c.min_height) s.minHeight = px(c.min_height);
      if (c.max_width) s.maxWidth = `min(100%, ${px(c.max_width)})`;
      if (c.max_height) s.maxHeight = `min(100%, ${px(c.max_height)})`;
      s.background = c.background;
      s.borderRadius = mobileFull ? "0" : px(c.radius);
      const bcss = borderCss(c);
      if (bcss) s.border = bcss;
      s.boxShadow = shadowCss(c);
      if (c.panel_backdrop_filter) s.backdropFilter = s.webkitBackdropFilter = c.panel_backdrop_filter;
      if (this.position !== "pointer" && (c.offset_x || c.offset_y)) {
        s.translate = `${px(c.offset_x || 0)} ${px(c.offset_y || 0)}`;
      }
      if (this.position === "pointer") {
        s.position = "absolute";
        s.maxWidth = `calc(100% - ${margin * 2}px)`;
        s.maxHeight = `calc(100% - ${margin * 2}px)`;
        s.left = s.top = "0px";
      }

      // header / close button
      if (c.title && c.show_header !== false) {
        const header = document.createElement("div");
        header.className = "header";
        const t = document.createElement("div");
        t.className = "title";
        t.textContent = c.title;
        header.appendChild(t);
        if (c.close_button) header.appendChild(this._closeBtn(false));
        panel.appendChild(header);
      } else if (c.close_button) {
        panel.appendChild(this._closeBtn(true));
      }

      // body
      const body = document.createElement("div");
      const cornerMode = c.card_corners || (c.flatten_card === false ? "own" : "match");
      let innerClip = ""; // clip applied straight to the content so even cards that ignore the theme radius get rounded
      body.className = "body" + (cornerMode !== "own" ? " flat" : "") + (c.hide_scrollbar ? " noscroll" : "");
      if (cornerMode === "match") {
        // concentric with the window: window radius minus border and padding; only the lower corners when a title bar sits above
        let r = mobileFull ? "0px" : String(px(c.radius));
        if (/var\(/.test(r)) r = getComputedStyle(document.documentElement).getPropertyValue("--ha-card-border-radius").trim() || "12px";
        const inset = (parseFloat(c.padding) || 0) + (Number(c.border_width) || 0);
        const inner = inset ? `max(0px, calc(${r} - ${inset}px))` : r;
        const hasHeader = !!(c.title && c.show_header !== false);
        const corners = hasHeader ? `0 0 ${inner} ${inner}` : inner;
        body.style.setProperty("--ha-card-border-radius", corners);
        innerClip = corners;
      } else if (cornerMode === "custom" && c.card_radius !== "" && c.card_radius !== undefined) {
        const cr = String(px(c.card_radius));
        body.style.setProperty("--ha-card-border-radius", cr);
        innerClip = cr;
      }
      body.style.padding = px(c.padding);
      // Round whatever is inside (iframe, scaled content, custom cards without ha-card ...):
      // plain overflow:hidden + border-radius does not clip composited content reliably.
      if (c._overflow && !mobileFull) {
        s.overflow = "visible";
        body.style.overflow = "visible";
        innerClip = null;
      } else if (!mobileFull && String(c.radius) !== "0" && String(c.radius) !== "0px") {
        const rr = String(px(c.radius));
        const top = c.title && c.show_header !== false ? "0" : rr; // a title bar sits above the content
        body.style.clipPath = `inset(0 round ${top} ${top} ${rr} ${rr})`;
        s.isolation = "isolate";
      }
      panel.appendChild(body);
      layer.appendChild(panel);

      this.host = host;
      this.panel = panel;
      this.layer = layer;

      // content
      try {
        const content = await this._buildContent();
        if (content) {
          const el = c.scale && c.scale !== "none" ? this._scaleWrap(content, body) : content;
          if (innerClip && el && el.style) {
            el.style.borderRadius = innerClip;
            el.style.overflow = el.style.overflow || "hidden";
            el.style.clipPath = `inset(0 round ${innerClip})`;
          }
          body.appendChild(el);
          if (c._follow && !mobileFull && content.localName === "magic-cards" && !(c.scale && c.scale !== "none")) this._followCard(content);
        }
        if (this._isFrame && this.autoHeight && !(c.scale && c.scale !== "none")) s.height = "70vh"; // an iframe has no natural height
      } catch (err) {
        const e = document.createElement("div");
        e.className = "error";
        e.textContent = `magic-cards-popup: ${err.message || err}`;
        body.appendChild(e);
        console.error("magic-cards-popup:", err);
      }

      const waiting = !!this._ready && c.wait_for_load !== false;
      if (waiting) host.style.visibility = "hidden"; // laid out and loading, but not shown yet
      /* inside Home Assistant's own element (its shadow root), not in <body>: the newer HA elements (ha-camera-stream ...) get their data through a context from <home-assistant>, which only reaches its descendants – in <body> a live camera stream showed nothing */
      const haRoot = document.querySelector("home-assistant");
      (this.opts.parent || (haRoot && haRoot.shadowRoot) || document.body).appendChild(host);
      // Popover API puts the popup in the top layer, so it stays above HA's own dialogs
      if (typeof host.showPopover === "function") {
        try {
          host.setAttribute("popover", "manual");
          host.showPopover();
        } catch (_) {
          /* fall back to z-index */
        }
      }
      stack.push(this);
      this._previousFocus = document.activeElement;

      // layout first, then place + animate
      await nextFrame();
      if (this.closing) return this._cleanup();
      if (this._sc) {
        this._applyScale();
        this._scaleRO = new ResizeObserver(() => this._applyScale());
        this._scaleRO.observe(body);
        await nextFrame();
      }
      if (waiting) {
        const spin = c.loading_spinner !== false ? this._spinner() : null;
        await Promise.race([this._ready, new Promise((r) => setTimeout(r, Number(c.load_timeout) || 8000))]);
        spin?.remove();
        if (this.closing) return this._cleanup();
        host.style.visibility = "";
        await nextFrame();
      }
      if (this.position === "pointer") {
        this._placePointer();
        this._ro = new ResizeObserver(() => this._placePointer());
        this._ro.observe(panel);
      }
      const rect = panel.getBoundingClientRect();
      if (this.position === "pointer") {
        const ox = clamp(lastPointer.x - rect.left, 0, rect.width);
        const oy = clamp(lastPointer.y - rect.top, 0, rect.height);
        s.transformOrigin = `${ox}px ${oy}px`;
      }
      this.shownAt = Date.now();
      const frames = buildFrames(c.animation, rect, this.position);
      const dur = Number(c.duration) || 0;
      play(this.backdropEl, [{ opacity: 0 }, { opacity: 1 }], dur, "linear", false);
      await play(panel, frames, dur, c.easing, false);
      if (!this.closing) {
        // drop the fill so the panel is not stuck in a stale animated state
        panel.getAnimations().filter((a) => a.id === "pd").forEach((a) => a.cancel());
        this.backdropEl?.getAnimations().filter((a) => a.id === "pd").forEach((a) => a.cancel());
      }
      panel.focus({ preventScroll: true });

      // --- listeners
      this._hassTimer = setInterval(() => {
        const h = getHass();
        if (h && h !== this._hass) {
          this._hass = h;
          (this.cardEls || []).forEach((el) => (el.hass = h));
        }
      }, 300);

      if (c.dismiss_on_escape) {
        this._onKey = (e) => {
          if (e.key === "Escape" && topActive() === this) this.close();
        };
        window.addEventListener("keydown", this._onKey);
      }
      if (!c.backdrop && c.dismiss_on_backdrop) {
        this._onOutside = (e) => {
          if (topActive() !== this) return;
          if (Date.now() < Math.max(this.t0, this.shownAt || 0) + 300) return; // the touch that opened the popup
          if (e.composedPath().includes(this.host)) return;
          lastOutsideClose = { key: this.key, t: Date.now() };
          this.close();
        };
        // defer so the pointerdown that opened us is not seen
        setTimeout(() => window.addEventListener("pointerdown", this._onOutside, true), 0);
      }
      if (c.close_on_navigate) {
        this._onNav = () => this.close();
        window.addEventListener("location-changed", this._onNav);
      }
      if (Number(c.auto_close) > 0) {
        this._autoTimer = setTimeout(() => this.close(), Number(c.auto_close) * 1000);
      }
    }

    /* the window height follows the height of the Magic Cards card (a card state may change it): measured on the card's ha-card for a short time after the card reports a change */
    _followCard(el) {
      const panel = this.panel, c = this.cfg;
      const pad = (parseFloat(c.padding) || 0) * 2 + (Number(c.border_width) || 0) * 2, header = c.title && c.show_header !== false ? 48 : 0;
      let until = 0, raf = 0, last = -1;
      const tick = () => {
        raf = 0;
        if (!el.isConnected || this.panel !== panel) return;
        const ha = el._cur && el._cur.shadowRoot && el._cur.shadowRoot.querySelector("ha-card");
        const hh = ha ? ha.getBoundingClientRect().height : 0;
        if (hh > 0 && Math.abs(hh - last) >= 1) { last = hh; panel.style.height = `${Math.ceil(hh + pad + header)}px`; }
        if (Date.now() < until) raf = requestAnimationFrame(tick);
      };
      el.addEventListener("mc-size", () => { until = Date.now() + 2500; if (!raf) raf = requestAnimationFrame(tick); });
    }

    _closeBtn(floating) {
      const b = document.createElement("button");
      b.className = "close" + (floating ? " float" : "");
      b.setAttribute("aria-label", "Close");
      b.innerHTML = CLOSE_SVG;
      b.addEventListener("click", () => this.close());
      return b;
    }

    async _buildContent() {
      const c = this.cfg;
      if (c.card) {
        const helpers = await window.loadCardHelpers();
        const el = helpers.createCardElement(c.card);
        this._hass = getHass();
        el.hass = this._hass;
        this.cardEls.push(el);
        return el;
      }
      const dpath0 = c.dashboard ? String(c.dashboard).replace(/^\//, "").split("/")[0] : "";
      const panel0 = dpath0 ? getHass()?.panels?.[dpath0] : null;
      // a Lovelace dashboard, as opposed to another HA page (add-on, history, logbook, ...)
      const isLovelaceDash = !!(c.dashboard && !c.url && (!panel0 || panel0.component_name === "lovelace"));
      if (isLovelaceDash && c.dashboard_mode !== "iframe") {
        try {
          return await this._buildDashboardView(String(c.dashboard));
        } catch (err) {
          console.warn("magic-cards-popup: native dashboard render failed, falling back to iframe:", err);
        }
      }
      const target = c.dashboard || c.url;
      if (target) {
        this._isFrame = true;
        const iframe = document.createElement("iframe");
        let src = String(target);
        if (!/^(https?:)?\/\//i.test(src) && !src.startsWith("/")) src = "/" + src;
        iframe.src = src;
        iframe.setAttribute("allow", "fullscreen");
        const isDash = isLovelaceDash;
        const wantChrome = !!(c.dashboard && !c.url && c.hide_chrome);
        let fin;
        this._ready = new Promise((r) => (fin = r));
        iframe.addEventListener("load", () => {
          if (!isDash) setTimeout(fin, Number(c.load_delay) || 0); // Lovelace dashboards report readiness from the poller below
        });
        if (isDash || wantChrome || c.hide_scrollbar) {
          hideChrome(iframe, { chrome: wantChrome, scrollbar: !!c.hide_scrollbar, delay: Number(c.load_delay) || 0 }, isDash ? fin : undefined);
        }
        return iframe;
      }
      throw new Error("no content: set `card`, `dashboard` or `url`");
    }

    // Renders a dashboard view with its own cards (no sidebar, no top bar).
    async _buildDashboardView(path) {
      const parts = path.replace(/^\//, "").split("/");
      const dpath = parts[0];
      const viewKey = parts.slice(1).join("/");
      const hass = getHass();
      const helpers = await window.loadCardHelpers();
      const cfg = await hass.callWS({ type: "lovelace/config", url_path: dpath === "lovelace" ? null : dpath });
      const views = cfg?.views || [];
      if (!views.length) throw new Error("dashboard has no views");
      const view = viewKey ? views.find((v, i) => v.path === viewKey || String(i) === viewKey) : views[0];
      if (!view) throw new Error(`view "${viewKey}" not found`);

      const mk = (conf) => {
        let el;
        if (customElements.get("hui-card")) {
          el = document.createElement("hui-card"); // honours visibility conditions + error handling
          el.config = conf;
        } else el = helpers.createCardElement(conf);
        el.hass = hass;
        this.cardEls.push(el);
        return el;
      };
      const div = (css) => {
        const d = document.createElement("div");
        d.style.cssText = css;
        return d;
      };

      if (view.type === "sections") {
        const grid = div("display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:16px;padding:8px;");
        for (const sec of view.sections || []) {
          const col = div("display:flex;flex-direction:column;gap:8px;min-width:0;");
          (sec.cards || []).forEach((cc) => col.appendChild(mk(cc)));
          grid.appendChild(col);
        }
        return grid;
      }
      if (view.type === "panel") {
        const w = div("display:block;");
        if (view.cards?.[0]) w.appendChild(mk(view.cards[0]));
        return w;
      }
      const wrap = div("column-width:300px;column-gap:8px;padding:8px;");
      (view.cards || []).forEach((cc) => {
        const d = div("break-inside:avoid;margin-bottom:8px;display:block;");
        d.appendChild(mk(cc));
        wrap.appendChild(d);
      });
      return wrap;
    }

    _spinner() {
      const el = buildSpinner(this.cfg, true);
      document.body.appendChild(el);
      requestAnimationFrame(() => (el.style.opacity = "1"));
      return el;
    }

    // Lays the content out at a virtual size and scales it to the popup (CSS transform).
    _scaleWrap(content, body) {
      const box = document.createElement("div");
      box.style.cssText = "position:relative;overflow:hidden;";
      const inner = document.createElement("div");
      inner.appendChild(content);
      box.appendChild(inner);
      this._sc = { box, inner, body };
      return box;
    }

    _applyScale() {
      const sc = this._sc;
      if (!sc) return;
      const c = this.cfg;
      const { box, inner, body } = sc;
      const cs = getComputedStyle(body);
      const iw = body.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0);
      const ih = body.clientHeight - (parseFloat(cs.paddingTop) || 0) - (parseFloat(cs.paddingBottom) || 0);
      if (iw <= 0) return;
      const vw = Number(c.scale_width) || 1280;
      const vh = Number(c.scale_height) || 800;
      let scale = iw / vw;
      let left = 0;
      let top = 0;
      let H = vh;
      let boxH;
      if (this.autoHeight) {
        boxH = vh * scale; // popup height follows the aspect ratio
      } else if (c.scale === "fit") {
        scale = Math.min(iw / vw, ih / vh);
        left = (iw - vw * scale) / 2;
        top = (ih - vh * scale) / 2;
        boxH = ih;
      } else {
        H = ih / scale; // fill the popup height, width stays virtual
        boxH = ih;
      }
      box.style.width = `${iw}px`;
      box.style.height = `${boxH}px`;
      inner.style.cssText = `position:absolute;left:${left}px;top:${top}px;width:${vw}px;height:${H}px;transform-origin:0 0;transform:scale(${scale});`;
    }

    _placePointer() {
      const p = this.panel;
      const c = this.cfg;
      const m = Number(c.margin) || 0;
      const w = p.offsetWidth;
      const h = p.offsetHeight;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const gap = 8;
      let left = lastPointer.x + (Number(c.offset_x) || 0);
      let top = lastPointer.y + gap + (Number(c.offset_y) || 0);
      if (left + w > vw - m) left = vw - m - w;
      if (top + h > vh - m) top = lastPointer.y - h - gap + (Number(c.offset_y) || 0);
      p.style.left = `${Math.max(m, left)}px`;
      p.style.top = `${Math.max(m, top)}px`;
    }

    _cleanup() {
      this.host?.remove();
      const i = stack.indexOf(this);
      if (i >= 0) stack.splice(i, 1);
    }

    async close(opts = {}) {
      if (this.closing) return;
      this.closing = true;
      clearInterval(this._hassTimer);
      clearTimeout(this._autoTimer);
      if (this._onKey) window.removeEventListener("keydown", this._onKey);
      if (this._onOutside) window.removeEventListener("pointerdown", this._onOutside, true);
      if (this._onNav) window.removeEventListener("location-changed", this._onNav);
      this._ro?.disconnect();
      this._scaleRO?.disconnect();

      /* opened by a #hash: closing it takes the hash out of the address (no new history entry) */
      if (this.opts._hash) {
        if (hashPopup === this) hashPopup = null;
        if (hashNow() === this.opts._hash) { try { history.replaceState(history.state, "", location.pathname + location.search); hashSeen = ""; } catch (_) { /* ignore */ } }
      }
      const c = this.cfg;
      if (this.panel && this.host?.isConnected) {
        const type = c.animation_close || c.animation;
        const dur = Number(c.duration_close) || Number(c.duration) || 0;
        const rect = this.panel.getBoundingClientRect();
        const frames = buildFrames(type, rect, this.position);
        play(this.backdropEl, [{ opacity: 0 }, { opacity: 1 }], dur, "linear", true);
        await play(this.panel, frames, dur, c.easing, true);
      }
      this.host?.remove();
      const i = stack.indexOf(this);
      if (i >= 0) stack.splice(i, 1);
      try {
        this._previousFocus?.focus?.({ preventScroll: true });
      } catch (_) {
        /* ignore */
      }
      if (!opts.skipQueue) processQueue();
    }
  }

  // ------------------------------------------------------------------ public
  // popups waiting for the current one to be closed (when_open: queue)
  const queue = [];
  function processQueue() {
    if (!queue.length || stack.some((p) => !p.closing)) return;
    const next = queue.shift();
    open(next.raw, next.opts);
  }
  const GLOBAL_ID = "__defaults__";
  /* Magic Cards cards marked as a popup (popup: true, popup_name): name -> card configuration.
     Filled by the magic-cards card itself (when it renders) and by scanning the dashboards. */
  /* MC_CARDS = live instances (the current version, also unsaved changes); MC_SAVED = cards from saved dashboards (the list in the editor) */
  const MC_CARDS = (window.__mcPopupCards = window.__mcPopupCards || new Map());
  const MC_SAVED = new Map();
  /* Magic Cards card in a popup: if you did not enter a width / height (corners, background) in the popup, they are taken from the card,
     so the window has exactly its size and always follows its current version. explicit = what is really entered in the popup. */
  const unset = (v) => v === undefined || v === null || v === "" || v === "auto";
  const pxNum = (v) => (typeof v === "number" ? v : /^\s*\d+(\.\d+)?\s*(px)?\s*$/.test(String(v ?? "")) ? parseFloat(v) : null);
  function magicSize(c, mc, explicit) {
    const out = {};
    const pad = (parseFloat(c.padding) || 0) * 2 + (Number(c.border_width) || 0) * 2;
    const header = c.title && c.show_header !== false ? 48 : 0;
    const rel = (v) => /%|vh|vw|em|calc\(/i.test(String(v ?? ""));
    let w = pxNum(mc.width);
    if (w == null) w = pxNum(mc.preview_width) ?? 360; /* width in % / empty: the width from the designer preview */
    let h = pxNum(mc.height);
    if (h == null) h = unset(mc.height) ? 200 : rel(mc.height) ? pxNum(mc.preview_height) : null;
    /* a card with views that have their own size: the window adapts to the content (changes when the view is switched) */
    const flex = Array.isArray(mc.views) && mc.views.some((v) => v && v.size);
    if (unset(explicit.width)) out.width = flex ? "fit-content" : `${Math.ceil(w + pad)}px`;
    if (unset(explicit.height) && (h != null || flex)) out.height = flex ? "auto" : `${Math.ceil(h + pad + header)}px`;
    /* the window height was taken from the card, so it follows the card when a card state changes its height (e.g. an expanding media browser) */
    if (unset(explicit.height) && !flex && h != null) out._follow = true;
    const r = mc.css && mc.css["border-radius"];
    if (unset(explicit.radius) && r && !/\s/.test(String(r).trim())) out.radius = typeof r === "number" ? `${r}px` : String(r);
    if (unset(explicit.background) && !header && !pad) out.background = "transparent";
    /* the card allows overflow (overflow: visible) – the popup does not clip it */
    if (mc.css && String(mc.css.overflow || "").trim() === "visible") out._overflow = true;
    return out;
  }
  function withMagic(c, explicit) {
    if (!c || !c.magic_card || c.card) return c;
    const mc = MC_CARDS.get(c.magic_card) || MC_SAVED.get(c.magic_card);
    /* page / view = the card view the popup opens on */
    const pg = c.page || c.view;
    return mc ? { ...c, ...magicSize(c, mc, explicit || c), card: { ...mc, _in_popup: true, ...(pg ? { start_view: String(pg) } : {}) } } : c;
  }
  const mcLookup = (n) => (n ? MC_CARDS.get(String(n)) || MC_SAVED.get(String(n)) : null);
  function resolve(raw) {
    /* built-in popup: id = the name of the Magic Cards card marked as a popup (it does not need the magic-cards-popup card) */
    if (raw.id && !raw.card && !raw.dashboard && !raw.url && !raw.magic_card && !registry.has(raw.id) && mcLookup(raw.id)) raw = { ...raw, magic_card: String(raw.id) };
    const base = raw.id && registry.has(raw.id) ? registry.get(raw.id) : {};
    const g = { ...(registry.get(GLOBAL_ID) || {}) };
    for (const k of ["type", "id", "global_defaults", "card", "dashboard", "url", "title", "allowed_users", "allowed_devices", "allow_remote", "hash"]) delete g[k];
    /* window settings stored directly in the card (popup_cfg); the popup card and the request override them */
    const mc = mcLookup(raw.magic_card || base.magic_card);
    const pc = mc && mc.popup_cfg && typeof mc.popup_cfg === "object" ? mc.popup_cfg : {};
    return withMagic({ ...DEFAULTS, ...g, ...pc, ...base, ...raw }, { ...g, ...pc, ...base, ...raw });
  }

  // Popup definitions normally register when their dashboard is rendered. For popups that were
  // never rendered in this browser, look the id up in the stored dashboards (admin only).
  let scanning = null;
  let defaultsScanned = false;
  let lastScan = 0;
  const origins = new Map(); // id -> dashboards (url path) where the card was actually rendered
  const currentDash = () => location.pathname.split("/")[1] || "";
  function collectPopups(node, out) {
    if (Array.isArray(node)) node.forEach((n) => collectPopups(n, out));
    else if (node && typeof node === "object") {
      if (node.type === "custom:magic-cards-popup" && (node.id || node.global_defaults)) out.push(node);
      if (node.type === "custom:magic-cards" && node.popup && (node.popup_name || node.title)) MC_SAVED.set(String(node.popup_name || node.title), node);
      for (const v of Object.values(node)) if (v && typeof v === "object") collectPopups(v, out);
    }
  }
  function scanDashboards() {
    if (scanning) return scanning;
    scanning = (async () => {
      const hass = getHass();
      if (!hass) return;
      MC_SAVED.clear();
      const panels = Object.values(hass.panels || {}).filter((p) => p.component_name === "lovelace");
      await Promise.all(
        panels.map(async (p) => {
          try {
            const cfg = await hass.callWS({ type: "lovelace/config", url_path: p.url_path === "lovelace" ? null : p.url_path });
            const found = [];
            collectPopups(cfg, found);
            found.forEach((f) => {
              const id = f.global_defaults ? GLOBAL_ID : f.id;
              if (!registry.has(id) && f.allow_remote !== false) registry.set(id, f);
            });
          } catch (_) {
            /* auto-generated or inaccessible dashboard */
          }
        })
      );
      lastScan = Date.now();
    })().finally(() => {
      scanning = null;
    });
    return scanning;
  }

  // Inside a popup's iframe (dashboard shown in a popup) this script runs a second time with its own,
  // empty stack. Hand the request to the top-most instance so stack / replace / queue work across them.
  function topInstance() {
    try {
      let w = window;
      let found = null;
      while (w.parent && w.parent !== w) {
        w = w.parent;
        if (w.MagicCardsPopup && w.MagicCardsPopup.open) found = w.MagicCardsPopup;
      }
      return found && found !== window.MagicCardsPopup ? found : null;
    } catch (_) {
      return null;
    }
  }

  /* a popup that does not open leaves the reason in the browser console only (no visible message) */
  const whyNot = (msg) => console.info("magic-cards-popup: " + msg);

  function open(raw, opts = {}) {
    if (typeof raw === "string") raw = { id: raw };
    const top = topInstance();
    if (top && !opts._delegated) {
      const full = resolve(raw);
      if (full.card || full.dashboard || full.url || !raw.id) return top.open(full, { ...opts, _delegated: true });
      return top.open(raw, { ...opts, _delegated: true });
    }
    if (raw.id && !registry.has(raw.id) && !mcLookup(raw.id) && !raw.card && !raw.dashboard && !raw.url && !opts._scanned && Date.now() - lastScan > 10000) {
      scanDashboards().then(() => open(raw, { ...opts, _scanned: true }));
      return null;
    }
    if (!registry.has(GLOBAL_ID) && !defaultsScanned && !opts._scanned && !(raw.id && mcLookup(raw.id))) {
      defaultsScanned = true; // look once for a "global defaults" card on dashboards that are not displayed
      scanDashboards().then(() => open(raw, { ...opts, _scanned: true }));
      return null;
    }
    const cfg = resolve(raw);
    if (cfg.magic_card && !cfg.card && !opts._mcScanned) { lastScan = 0; scanDashboards().then(() => open(raw, { ...opts, _mcScanned: true })); return null; }
    if (!cfg.card && !cfg.dashboard && !cfg.url) {
      whyNot(`nothing to show for "${raw.id || ""}" (no Magic Cards popup with this name was found in the saved dashboards)`);
      return null;
    }
    if (raw.id && cfg.allow_remote === false && !raw.card && !raw.dashboard && !raw.url) {
      // popup is restricted to the dashboard(s) that contain its card
      if (!origins.get(raw.id)?.has(currentDash())) {
        whyNot(`"${raw.id}" is not allowed to open on this dashboard (allow_remote: false)`);
        return null;
      }
    }
    if (Array.isArray(cfg.allowed_users) && cfg.allowed_users.length) {
      const hass = getHass();
      const me = [hass?.user?.id, hass?.user?.name].filter(Boolean).map((x) => String(x).toLowerCase());
      if (!cfg.allowed_users.some((u) => me.includes(String(u).toLowerCase()))) {
        whyNot(`"${raw.id || "popup"}" is not allowed for the current user (allowed users: ${cfg.allowed_users.join(", ")}; you are: ${[hass?.user?.name, hass?.user?.id].filter(Boolean).join(" / ") || "unknown"})`);
        return null;
      }
    }
    if (Array.isArray(cfg.allowed_devices) && cfg.allowed_devices.length) {
      const myId = getBrowserId().toLowerCase();
      const myName = (getDeviceName() || "").toLowerCase();
      const ok = cfg.allowed_devices.some((d) => {
        const v = String(d).toLowerCase();
        return v === myId || (myName && v === myName);
      });
      if (!ok) {
        whyNot(`"${raw.id || "popup"}" is not allowed on this device (allowed devices: ${cfg.allowed_devices.join(", ")}; this one: ${getBrowserId()})`);
        return null;
      }
    }
    const key = raw.id || JSON.stringify(raw).slice(0, 300);
    // tap on the trigger again to dismiss a popup without backdrop: do not re-open instantly
    if (lastOutsideClose.key === key && Date.now() - lastOutsideClose.t < 400) return null;
    /* the same popup can also be opened on top of itself (e.g. from a button in it); only a double click is blocked (within 600 ms) */
    if (stack.some((p) => p.key === key && !p.closing && Date.now() - p.t0 < 600)) return null;
    const active = stack.filter((p) => !p.closing);
    if (active.length && !opts._queued) {
      const mode = cfg.when_open || "stack";
      if (mode === "ignore") return null;
      if (mode === "queue") {
        if (!queue.some((q) => q.key === key)) queue.push({ key, raw, opts: { ...opts, _queued: true } });
        return null;
      }
      if (mode === "replace") {
        Promise.all(active.map((p) => p.close({ skipQueue: true }))).then(() => open(raw, { ...opts, _queued: true }));
        return null;
      }
    }
    const popup = new Popup(raw, cfg, opts);
    popup.open();
    return popup;
  }

  const closeTop = () => topActive()?.close();
  const closeAll = () => {
    queue.length = 0; // "close all" also drops popups that were waiting
    [...stack].reverse().forEach((p) => p.close());
  };

  window.MagicCardsPopup = {
    version: VERSION, open, close: closeTop, closeAll, registry,
    /* names of Magic Cards cards marked as a popup (live and saved) – the list for the "Open popup" action */
    names: () => [...new Set([...MC_CARDS.keys(), ...MC_SAVED.keys()])].filter((n) => !String(n).startsWith("__emb:")).sort((a, b) => a.localeCompare(b)),
    scan: () => { lastScan = 0; return scanDashboards(); },
  };

  // fire-dom-event  ->  "ll-custom" event with the whole action config as detail
  window.addEventListener("ll-custom", (ev) => {
    const d = ev.detail;
    const raw = d && (d.magic_cards_popup ?? d["magic-cards-popup"]); /* both notations: magic_cards_popup and magic-cards-popup */
    if (raw === undefined) return;
    if (raw === "close" || raw?.action === "close") return closeTop();
    if (raw === "close_all" || raw?.action === "close_all") return closeAll();
    open(raw);
  });

  // ------------------------------------------------------------ open by URL #hash
  // A popup opens when the address ends with its hash: `#kitchen` (the "Open by URL hash" setting of the popup)
  // or `#popup-<name>` (always works, <name> = the popup name / id). Works for a link, a bookmark, an NFC tag,
  // a `navigate` action (/dashboard/view#kitchen) and when the page loads with the hash. Going back (or
  // removing the hash) closes it, closing the popup removes the hash from the address.
  const hashNow = () => {
    let h = location.hash.replace(/^#/, "");
    try { h = decodeURIComponent(h); } catch (_) { /* keep as is */ }
    return h;
  };
  function idByHash(h) {
    if (!h) return null;
    const lc = h.toLowerCase();
    const hit = (name, cfg) => {
      const own = cfg && cfg.hash ? String(cfg.hash).replace(/^#/, "").toLowerCase() : "";
      /* the hash field (if filled), else / also the popup name itself, and #popup-<name> */
      const nm = String(name).toLowerCase();
      return (own && own === lc) || nm === lc || ("popup-" + nm) === lc;
    };
    for (const [id, c] of registry) if (id !== GLOBAL_ID && hit(id, c)) return id;
    for (const [n, c] of MC_CARDS) if (!String(n).startsWith("__emb:") && hit(n, c.popup_cfg)) return n;
    for (const [n, c] of MC_SAVED) if (hit(n, c.popup_cfg)) return n;
    return null;
  }
  let hashPopup = null; // the popup that the hash opened
  let hashTries = 0;
  let hashSeen = null;
  function handleHash(force) {
    if (topInstance()) return; // inside a popup iframe: the top window decides
    const h = hashNow();
    if (!force && h === hashSeen) return;
    if (!getHass()) { if (hashTries++ < 60) setTimeout(() => handleHash(force), 500); return; }
    hashSeen = h;
    if (!h) {
      if (hashPopup && !hashPopup.closing) { const p = hashPopup; hashPopup = null; p.close(); }
      return;
    }
    const id = idByHash(h);
    if (!id) {
      if (Date.now() - lastScan > 10000) { hashSeen = null; scanDashboards().then(() => { if (idByHash(h)) handleHash(true); else hashSeen = h; }); }
      return;
    }
    if (hashPopup && !hashPopup.closing) return;
    const p = open({ id }, { noPointer: true, _hash: h });
    if (p) hashPopup = p;
  }
  window.addEventListener("hashchange", () => handleHash());
  window.addEventListener("popstate", () => handleHash());
  window.addEventListener("location-changed", () => setTimeout(handleHash, 0));
  setTimeout(() => handleHash(true), 300);

  // ----------------------------------------------------- HA service / event bridge
  // Backend side fires the events `magic_cards_popup_open` / `magic_cards_popup_close`
  // (service magic_cards_popup.open / .close from the custom integration, or a script
  // with an `event:` action). Event data = the same options as `magic_cards_popup:` in an
  // action, plus optional filters:
  //   users:      [names or ids]  - only these HA users open it
  //   browser_id: "kitchen-tablet" - only this browser (see MagicCardsPopup.browserId)
  const BID_KEY = "magic-cards-popup-browser-id";
  function getBrowserId() {
    try {
      let id = localStorage.getItem(BID_KEY);
      if (!id) {
        id = Math.random().toString(36).slice(2, 10);
        localStorage.setItem(BID_KEY, id);
      }
      return id;
    } catch (_) {
      return "unknown";
    }
  }
  const NAME_KEY = "magic-cards-popup-device-name";
  function getDeviceName() {
    try {
      return localStorage.getItem(NAME_KEY) || "";
    } catch (_) {
      return "";
    }
  }
  function autoDeviceName() {
    const ua = navigator.userAgent || "";
    const os = /Android/.test(ua) ? "Android" : /iPhone|iPad|iPod/.test(ua) ? "iOS" : /Windows/.test(ua) ? "Windows" : /Mac OS X/.test(ua) ? "macOS" : /Linux/.test(ua) ? "Linux" : "Device";
    const br = /HomeAssistant/.test(ua) ? "HA app" : /Edg\//.test(ua) ? "Edge" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "Browser";
    return `${os} · ${br}`;
  }
  let registeredFor = null;
  // Tells the magic_cards_popup integration (if installed) that this browser exists, so the
  // card editor can list it under "Allowed devices".
  function registerDevice() {
    const hass = getHass();
    if (!hass?.callWS || registeredFor === hass.connection) return;
    registeredFor = hass.connection;
    hass
      .callWS({ type: "magic_cards_popup/register_device", browser_id: getBrowserId(), name: autoDeviceName(), user_agent: navigator.userAgent })
      .then((r) => {
        try {
          if (r?.name) localStorage.setItem(NAME_KEY, r.name);
        } catch (_) {
          /* ignore */
        }
      })
      .catch(() => {});
  }

  function setBrowserId(id) {
    try {
      localStorage.setItem(BID_KEY, String(id));
    } catch (_) {
      /* ignore */
    }
  }

  function targeted(data) {
    const hass = getHass();
    if (data.browser_id && String(data.browser_id).toLowerCase() !== getBrowserId().toLowerCase()) return false;
    if (data.users !== undefined) {
      const list = (Array.isArray(data.users) ? data.users : [data.users]).map((u) => String(u).toLowerCase());
      const me = [hass?.user?.id, hass?.user?.name].filter(Boolean).map((u) => String(u).toLowerCase());
      if (list.length && !me.some((m) => list.includes(m))) return false;
    }
    return true;
  }

  function onServiceOpen(ev) {
    const data = { ...(ev.data || {}) };
    if (!targeted(data)) return;
    delete data.users;
    delete data.browser_id;
    // no tap happened on this device -> a "pointer" position makes no sense
    open(data, { noPointer: true });
  }
  function onServiceClose(ev) {
    const data = ev.data || {};
    if (!targeted(data)) return;
    if (data.all) closeAll();
    else closeTop();
  }

  let subscribedConnection = null;
  function connectBridge() {
    const conn = getHass()?.connection;
    if (!conn || conn === subscribedConnection) return;
    subscribedConnection = conn;
    conn
      .subscribeEvents(onServiceOpen, "magic_cards_popup_open")
      .catch((e) => console.warn("magic-cards-popup: subscribe failed (admin user required?)", e));
    conn.subscribeEvents(onServiceClose, "magic_cards_popup_close").catch(() => {});
    // A dashboard was edited: forget popup definitions that are not currently rendered, so
    // filters (users, devices, ...) are never taken from an outdated copy. They are looked up again on demand.
    conn
      .subscribeEvents(() => {
        lastScan = 0;
        defaultsScanned = false;
        for (const id of [...registry.keys()]) {
          const el = cardEls.get(id);
          if (!el || !el.isConnected) registry.delete(id);
        }
      }, "lovelace_updated")
      .catch(() => {});
    registerDevice();
  }
  connectBridge();
  setInterval(connectBridge, 3000);

  window.MagicCardsPopup.browserId = getBrowserId();
  window.MagicCardsPopup.setBrowserId = setBrowserId;

  // ------------------------------------------------------------ magic-cards-popup
  // `type: custom:magic-cards-popup` defines a popup (with an `id`) inside a dashboard.
  // Outside of edit mode the card is invisible, but the popup stays fully functional:
  //   tap_action: { action: fire-dom-event, magic_cards_popup: { id: kitchen } }
  // (optionally with overrides, e.g. { id: kitchen, position: left })
  const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  function inEditorPreview(node) {
    let n = node;
    while (n) {
      if (n.tagName && /^HUI-(CARD-PREVIEW|DIALOG-EDIT-CARD|DIALOG-CREATE-CARD|CARD-PICKER)/.test(n.tagName)) return true;
      n = n.parentNode || n.host;
    }
    return false;
  }

  class PopupDesignerElement extends HTMLElement {
    setConfig(config) {
      if (!config || typeof config !== "object") throw new Error("Invalid configuration");
      this._config = config;
      const rid = config.global_defaults ? GLOBAL_ID : config.id;
      if (rid) {
        registry.set(rid, config);
        cardEls.set(rid, this);
        if (!origins.has(rid)) origins.set(rid, new Set());
        origins.get(rid).add(currentDash());
      }
      this._render();
    }
    set hass(h) {
      this._hass = h;
      if (this._liveEl) this._liveEl.hass = h;
    }
    set editMode(v) {
      this._edit = !!v;
      this._render();
    }
    connectedCallback() {
      this._render();
    }
    _isEditing() {
      return !!this._edit || /[?&]edit=1/.test(location.search) || inEditorPreview(this);
    }
    _render() {
      if (!this._config) return;
      if (!this._isEditing()) {
        // invisible, but the popup definition stays registered
        this.style.display = "none";
        this.innerHTML = "";
        this._ro?.disconnect();
        this._io?.disconnect();
        this._sk = this._ro = this._io = null;
        this._dashWanted = null;
        this._liveKey = this._liveEl = null;
        return;
      }
      this.style.display = "block";
      if (!this._sk) {
        this.innerHTML = `<ha-card style="padding:12px 16px;overflow:hidden">
          <b>magic-cards-popup</b><span class="what"></span><br>
          <small class="info"></small>
          <div class="vp" style="position:relative;overflow:hidden;margin:10px 0 8px;display:none">
            <div class="fr" style="position:absolute;left:0;top:0;transform-origin:0 0;pointer-events:none;box-sizing:border-box;overflow:hidden">
              <div class="hd" style="padding:12px 16px;font-size:1.15em;font-weight:500;border-bottom:1px solid var(--divider-color)"></div>
              <div class="bd" style="box-sizing:border-box"></div>
            </div>
          </div>
          <small class="how"></small>
        </ha-card>`;
        this._sk = {
          what: this.querySelector(".what"),
          info: this.querySelector(".info"),
          vp: this.querySelector(".vp"),
          fr: this.querySelector(".fr"),
          hd: this.querySelector(".hd"),
          bd: this.querySelector(".bd"),
          how: this.querySelector(".how"),
        };
        this._ro = new ResizeObserver(() => this._fitPreview());
        this._ro.observe(this);
        this._ro.observe(this._sk.fr);
      }
      const c = withMagic({ ...DEFAULTS, ...this._config }, this._config);
      const k = this._sk;
      const id = c.id ? esc(c.id) : "";
      /* the Magic Cards card is not known yet (the dashboard with it has not been shown) – it is looked up in the saved dashboards */
      if (this._config.magic_card && !c.card && !this._mcLook) { this._mcLook = true; scanDashboards().then(() => this._render()); }
      k.what.innerHTML = this._config.magic_card ? ` &middot; Magic Cards card ${esc(this._config.magic_card)}${c.card ? "" : " (not found)"}` : c.card ? " &middot; card" : c.dashboard ? ` &middot; dashboard ${esc(c.dashboard)}` : c.url ? ` &middot; url ${esc(c.url)}` : "";
      k.info.innerHTML = id
        ? `id: <code>${id}</code> &middot; invisible outside edit mode`
        : `<span style="color:var(--error-color,#db4437)">Missing <code>id</code> &ndash; the popup can't be opened without it.</span>`;
      k.how.innerHTML = id ? `Open with <code>magic_cards_popup: { id: ${id} }</code>` : "";

      // a small real preview of the popup window with its card inside
      const dashPath = !c.card && c.dashboard && !c.url ? String(c.dashboard) : "";
      const showPreview = !!c.card || !!dashPath;
      k.vp.style.display = showPreview ? "" : "none";
      if (showPreview) {
        let r = String(px(c.radius));
        if (/var\(/.test(r)) r = getComputedStyle(document.documentElement).getPropertyValue("--ha-card-border-radius").trim() || "12px";
        const f = k.fr.style;
        f.background = c.background;
        f.borderRadius = r;
        f.border = borderCss(c) || "none";
        f.boxShadow = shadowCss(c);
        f.height = /^\d+(\.\d+)?(px)?$/.test(String(c.height).trim()) ? `${parseFloat(c.height)}px` : "auto";
        const showHd = !!(c.title && c.show_header !== false);
        k.hd.style.display = showHd ? "" : "none";
        k.hd.textContent = c.title || "";
        k.bd.style.padding = px(c.padding);
        k.bd.style.setProperty("--ha-card-box-shadow", "none");
        k.bd.style.setProperty("--ha-card-border-width", "0px");
        k.bd.style.setProperty("--ha-card-border-radius", c.card_corners === "own" ? "" : r);
        const key = dashPath ? "dash:" + dashPath : JSON.stringify(c.card);
        if (this._liveKey !== key && dashPath) {
          this._liveKey = key;
          this._liveEl = null;
          k.bd.innerHTML = '<div style="padding:16px;opacity:.6">The dashboard preview loads when this card is visible…</div>';
          this._dashWanted = dashPath;
          this._lazyDash();
        } else if (this._liveKey !== key) {
          this._liveKey = key;
          this._liveEl = null;
          this._dashWanted = null;
          k.bd.innerHTML = '<div style="padding:16px;opacity:.6">Loading…</div>';
          window
            .loadCardHelpers()
            .then((h) => {
              if (this._liveKey !== key) return;
              const el = h.createCardElement(c.card);
              el.hass = this._hass;
              this._liveEl = el;
              k.bd.innerHTML = "";
              k.bd.appendChild(el);
              this._fitPreview();
            })
            .catch(() => {
              if (this._liveKey === key) k.bd.innerHTML = '<div style="padding:16px;opacity:.6">The card could not be rendered.</div>';
            });
        }
        this._fitPreview();
      } else {
        this._liveKey = this._liveEl = null;
      }
    }
    // dashboard preview: the real dashboard in a (scaled-down) frame, loaded once the card is on screen
    _lazyDash() {
      if (this._io) this._io.disconnect();
      this._io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting) && this._dashWanted) {
          this._io.disconnect();
          this._loadDash();
        }
      });
      this._io.observe(this);
    }
    _loadDash() {
      const k = this._sk;
      const path = this._dashWanted;
      if (!k || !path) return;
      const c = { ...DEFAULTS, ...this._config };
      const h = /^\d+(\.\d+)?(px)?$/.test(String(c.height).trim()) ? parseFloat(c.height) : 700;
      const frame = document.createElement("iframe");
      frame.style.cssText = `width:100%;height:${h}px;border:0;display:block;background:transparent`;
      frame.src = path.startsWith("/") ? path : "/" + path;
      k.bd.innerHTML = "";
      k.bd.appendChild(frame);
      hideChrome(frame, { chrome: true, scrollbar: true, delay: 300 }, () => this._fitPreview());
      this._fitPreview();
    }
    // scale the popup-sized preview down to the width of this card
    _fitPreview() {
      const k = this._sk;
      if (!k || k.vp.style.display === "none") return;
      const c = withMagic({ ...DEFAULTS, ...this._config }, this._config);
      const realW = /^\d+(\.\d+)?(px)?$/.test(String(c.width).trim()) ? parseFloat(c.width) : 500;
      const avail = Math.max(60, this.clientWidth - 32);
      k.fr.style.width = `${realW}px`;
      const natH = k.fr.offsetHeight || 1;
      const s = Math.min(1, avail / realW, 300 / natH);
      k.fr.style.transform = `scale(${s})`;
      k.vp.style.height = `${Math.ceil(natH * s)}px`;
      k.vp.style.width = `${Math.ceil(realW * s)}px`;
    }
    static getConfigElement() {
      return document.createElement("magic-cards-popup-editor");
    }
    static getStubConfig() {
      return {
        id: "my_popup",
        title: "Popup",
        width: "500px",
        position: "center",
        animation: "zoom",
        card: { type: "markdown", content: "Hello" },
      };
    }
  }
  if (!customElements.get("magic-cards-popup")) customElements.define("magic-cards-popup", PopupDesignerElement);

  // ======================================================== visual editor (UI)
  const ANIMS = [
    ["none", "None"], ["fade", "Fade"], ["zoom", "Zoom"], ["slide", "Slide (auto direction)"],
    ["slide-from-bottom", "Slide from bottom"], ["slide-from-top", "Slide from top"],
    ["slide-from-left", "Slide from left"], ["slide-from-right", "Slide from right"],
    ["flip-x", "Flip X"], ["flip-y", "Flip Y"], ["rotate", "Rotate"], ["bounce", "Bounce"], ["blur", "Blur"],
  ];
  const EASINGS = [
    [DEFAULTS.easing, "Smooth (default)"], ["linear", "Linear"], ["ease", "Ease"], ["ease-in-out", "Ease in-out"],
    ["ease-out", "Ease out"], ["cubic-bezier(.34,1.56,.64,1)", "Overshoot"], ["cubic-bezier(.7,0,.2,1)", "Snappy"],
  ];
  const POS_GRID = [
    ["top-left", "↖"], ["top", "↑"], ["top-right", "↗"],
    ["left", "←"], ["center", "●"], ["right", "→"],
    ["bottom-left", "↙"], ["bottom", "↓"], ["bottom-right", "↘"],
  ];
  // t: text | number | bool | select | textarea ; num: pure numbers are stored as numbers
  const FIELDS = {
    id: { t: "text", l: "ID (used to open the popup)", p: "e.g. kitchen" },
    title: { t: "text", l: "Title", p: "no header when empty" },
    hash: { t: "text", l: "Own URL hash (optional, without #)", p: "empty = the popup name" },
    allow_remote: { t: "bool", l: "Allow opening on other dashboards" },
    global_defaults: { t: "bool", l: "Use this card as default settings for all popups" },
    when_open: {
      t: "select",
      l: "When another popup is already open",
      o: [
        ["", "Default (global setting, otherwise stack)"],
        ["stack", "Open on top of it (stack)"],
        ["replace", "Close the current one first, then open"],
        ["queue", "Wait until the current one is closed (queue)"],
        ["ignore", "Do not open this popup"],
      ],
    },
    show_header: { t: "bool", l: "Show title bar" },
    close_button: { t: "bool", l: "Show close button" },
    width: { t: "text", l: "Width", num: 1, p: "500px, 80vw, 30rem" },
    height: { t: "text", l: "Height", num: 1, p: "auto, 70vh" },
    min_width: { t: "text", l: "Min width", num: 1 },
    min_height: { t: "text", l: "Min height", num: 1 },
    max_width: { t: "text", l: "Max width", num: 1 },
    max_height: { t: "text", l: "Max height", num: 1 },
    fullscreen_on_mobile: { t: "bool", l: "Fullscreen on mobile (≤ 600 px)" },
    scale: {
      t: "select",
      l: "Scale content",
      o: [["none", "No scaling"], ["width", "Fit to popup width"], ["fit", "Fit width and height (fixed height)"]],
    },
    scale_width: { t: "number", l: "Virtual width (px)" },
    scale_height: { t: "number", l: "Virtual height (px)" },
    offset_x: { t: "number", l: "Offset X (px)" },
    offset_y: { t: "number", l: "Offset Y (px)" },
    margin: { t: "number", l: "Margin to screen edge (px)" },
    animation: { t: "select", l: "Opening animation", o: ANIMS },
    animation_close: { t: "select", l: "Closing animation", o: [["", "Same as opening (reversed)"], ...ANIMS] },
    duration: { t: "number", l: "Duration (ms)" },
    duration_close: { t: "number", l: "Closing duration (ms, 0 = same)" },
    easing: { t: "select", l: "Easing", o: EASINGS },
    backdrop: { t: "bool", l: "Dim the background (backdrop)" },
    backdrop_color: { t: "color", l: "Backdrop colour", p: "rgba(0,0,0,.5)" },
    backdrop_blur: { t: "number", l: "Backdrop blur (px)" },
    backdrop_brightness: { t: "number", l: "Backdrop brightness (%)" },
    backdrop_saturate: { t: "number", l: "Backdrop saturation (%)" },
    backdrop_filter: { t: "text", l: "Backdrop filter (CSS, overrides the three above)", p: "blur(6px) brightness(.7) grayscale(.5)" },
    panel_backdrop_filter: { t: "text", l: "Popup glass effect (backdrop-filter)", p: "blur(12px)" },
    dismiss_on_backdrop: { t: "bool", l: "Close on click outside" },
    dismiss_on_escape: { t: "bool", l: "Close on Escape" },
    close_on_navigate: { t: "bool", l: "Close on navigation" },
    auto_close: { t: "number", l: "Auto close after (s, 0 = never)" },
    background: { t: "color", l: "Background", p: "theme card background" },
    radius: { t: "text", l: "Corner radius", num: 1, p: "12px" },
    padding: { t: "text", l: "Content padding", num: 1, p: "0" },
    border_width: { t: "number", l: "Border width (px)" },
    border_style: { t: "select", l: "Border style", o: ["solid", "dashed", "dotted", "double"].map((v) => [v, v]) },
    border_color: { t: "color", l: "Border colour", p: "theme divider colour" },
    shadow_x: { t: "number", l: "Shadow X (px)" },
    shadow_y: { t: "number", l: "Shadow Y (px)" },
    shadow_blur: { t: "number", l: "Shadow blur (px)" },
    shadow_spread: { t: "number", l: "Shadow spread (px)" },
    shadow_color: { t: "color", l: "Shadow colour" },
    card_radius: { t: "text", l: "Inner card radius (for Custom)", num: 1, p: "16px" },
    card_corners: {
      t: "select",
      l: "Inner card corners",
      o: [
        ["", "Same rounding as the window (concentric, default)"],
        ["flat", "Square – clipped by the window"],
        ["custom", "Custom radius (set below)"],
        ["own", "Keep the card's own corners and shadow"],
      ],
    },
    z_index: { t: "number", l: "z-index" },
    css: { t: "textarea", l: "Custom CSS (your own, applied after the presets)", p: ".panel { border-radius: 30px; }" },
    dashboard: { t: "text", l: "Dashboard path", p: "/dashboard-tablet/home" },
    url: { t: "text", l: "URL", p: "https://…" },
    dashboard_mode: {
      t: "select",
      l: "Dashboard rendering",
      o: [["iframe", "iframe – the real dashboard page (recommended)"], ["native", "Native – cards drawn directly (no templates)"]],
    },
    hide_chrome: { t: "bool", l: "Hide sidebar and top bar (iframe)" },
    hide_scrollbar: { t: "bool", l: "Hide scrollbars (scrolling still works)" },
    wait_for_load: { t: "bool", l: "Load content first, then open (no flicker)" },
    load_delay: { t: "number", l: "Extra wait after load (ms)" },
    load_timeout: { t: "number", l: "Max wait for loading (ms)" },
    loading_spinner: { t: "bool", l: "Show spinner while loading" },
    spinner_style: { t: "select", l: "Spinner style", o: SPINNER_LABELS },
    spinner_size: { t: "number", l: "Spinner size (px)" },
    spinner_color: { t: "color", l: "Spinner colour" },
  };
  const SECTIONS = [
    ["Size", false, ["width", "height", "min_width", "min_height", "max_width", "max_height", "fullscreen_on_mobile", "scale", "scale_width", "scale_height"]],
    ["Position", false, "position"],
    ["Animation", false, ["animation", "animation_close", "duration", "duration_close", "easing"]],
    ["Loading", false, ["wait_for_load", "load_delay", "load_timeout", "loading_spinner", "spinner_style", "spinner_size", "spinner_color", "__spinner"]],
    ["Backdrop & closing", false, ["when_open", "backdrop", "backdrop_color", "backdrop_blur", "backdrop_brightness", "backdrop_saturate", "backdrop_filter", "dismiss_on_backdrop", "dismiss_on_escape", "close_button", "close_on_navigate", "auto_close"]],
    ["Look", false, ["background", "radius", "padding", "border_width", "border_style", "border_color", "shadow_x", "shadow_y", "shadow_blur", "shadow_spread", "shadow_color", "panel_backdrop_filter", "card_corners", "card_radius", "hide_scrollbar", "z_index", "__css"]],
  ];

  const EDITOR_CSS = `
    :host { display:block; color:var(--primary-text-color); }
    * { box-sizing:border-box; }
    .wrap { display:flex; flex-direction:column; gap:12px; }
    .stage-wrap { position:sticky; top:0; z-index:5; background:var(--mdc-theme-surface, var(--card-background-color, #fff)); padding:0 0 8px; }
    .stage { position:relative; aspect-ratio:16/10; border-radius:10px; overflow:hidden;
      border:1px solid var(--divider-color); background:var(--secondary-background-color); max-height:220px; width:100%; margin:0 auto; }
    .layer { position:absolute; inset:0; display:flex; }
    .bd { position:absolute; inset:0; }
    .pn { position:relative; overflow:hidden; background:var(--card-background-color, #fff); box-shadow:0 4px 14px rgba(0,0,0,.35);
      color:var(--primary-text-color); font-size:10px; }
    .pn .hd { padding:4px 8px; border-bottom:1px solid var(--divider-color); font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .pn .sz { position:absolute; left:0; right:0; bottom:4px; text-align:center; opacity:.6; }
    .dot { position:absolute; width:10px; height:10px; border-radius:50%; background:var(--primary-color); transform:translate(-50%,-50%); display:none; }
    .bar { display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-top:8px; }
    .msg { font-size:12px; color:var(--secondary-text-color); }
    button { font:inherit; cursor:pointer; border:1px solid var(--divider-color); background:var(--card-background-color);
      color:var(--primary-text-color); border-radius:8px; padding:6px 12px; }
    button:hover { border-color:var(--primary-color); }
    button.primary { background:var(--primary-color); color:var(--text-primary-color, #fff); border-color:var(--primary-color); }
    details { border:1px solid var(--divider-color); border-radius:10px; }
    summary { padding:10px 14px; font-weight:500; cursor:pointer; }
    .body { padding:2px 14px 14px; display:grid; grid-template-columns:repeat(auto-fill,minmax(190px,1fr)); gap:10px; }
    .full { grid-column:1/-1; }
    label.f { display:flex; flex-direction:column; gap:4px; font-size:12px; color:var(--secondary-text-color); }
    label.chk { flex-direction:row; align-items:center; gap:8px; font-size:14px; color:var(--primary-text-color); }
    input[type=text], input[type=number], select, textarea {
      font:inherit; font-size:14px; padding:8px 10px; border-radius:8px; width:100%;
      border:1px solid var(--divider-color); background:var(--secondary-background-color, transparent); color:var(--primary-text-color); }
    textarea { font-family:monospace; resize:vertical; }
    input:focus, select:focus, textarea:focus { outline:2px solid var(--primary-color); outline-offset:-1px; }
    .pos { display:grid; grid-template-columns:repeat(3,44px); gap:4px; }
    .pos button { padding:8px 0; font-size:16px; }
    .pos button.on { background:var(--primary-color); color:var(--text-primary-color, #fff); border-color:var(--primary-color); }
    .hint { font-size:12px; color:var(--secondary-text-color); }
    .preset { border:1px solid var(--divider-color); border-radius:8px; padding:6px 10px; }
    .preset details { border:none; }
    .preset summary { padding:2px 0; font-weight:400; font-size:12px; color:var(--secondary-text-color); }
    .preset pre { white-space:pre-wrap; font-size:11px; background:var(--secondary-background-color); padding:8px; border-radius:6px; margin:6px 0; }
    .dlist { display:flex; flex-direction:column; gap:6px; }
    .drow { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
    .drow input[type=text] { width:auto; flex:1; min-width:140px; padding:5px 8px; }
    .drow button { padding:2px 8px; }
    .ugrid { display:grid; grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:6px 12px; }
    .colorf > span { font-size:12px; color:var(--secondary-text-color); }
    .crow { display:flex; gap:6px; align-items:center; margin-top:4px; }
    .crow input[type=color] { width:38px; height:36px; padding:0; border:1px solid var(--divider-color); border-radius:8px; background:none; flex:none; cursor:pointer; }
    .crow input[type=range] { width:64px; flex:none; }
    .crow input[type=text] { flex:1; min-width:0; width:auto; }
    .warn { color:var(--error-color, #db4437); font-size:12px; }
  `;

  let _cvs;
  function parseColor(str, host) {
    str = String(str || "").trim();
    if (!str) return null;
    let v;
    if (!/var\(/.test(str)) {
      _cvs = _cvs || document.createElement("canvas").getContext("2d");
      _cvs.fillStyle = "#010203";
      _cvs.fillStyle = str;
      v = _cvs.fillStyle;
      if (v === "#010203" && str.replace(/\s/g, "").toLowerCase() !== "#010203") return null;
    } else {
      const el = document.createElement("span");
      el.style.color = str;
      (host || document.body).appendChild(el);
      v = getComputedStyle(el).color;
      el.remove();
    }
    let m = v.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
    if (m) return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16), a: 1 };
    m = v.match(/rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:[ ,/]+([\d.]+))?\s*\)/);
    if (m) return { r: +m[1], g: +m[2], b: +m[3], a: m[4] === undefined ? 1 : +m[4] };
    return null;
  }
  const toHex = ({ r, g, b }) => "#" + [r, g, b].map((x) => Math.round(x).toString(16).padStart(2, "0")).join("");
  const hexToRgb = (h) => ({ r: parseInt(h.slice(1, 3), 16), g: parseInt(h.slice(3, 5), 16), b: parseInt(h.slice(5, 7), 16) });
  const toCssColor = ({ r, g, b, a }) => `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${Math.round(a * 100) / 100})`;

  function colorHtml(k, cfg) {
    const f = FIELDS[k];
    const has = cfg[k] !== undefined;
    const eff = has ? cfg[k] : DEFAULTS[k];
    const pc = parseColor(eff) || { r: 0, g: 0, b: 0, a: 1 };
    return `<div class="f colorf" data-colorfield="${k}"><span>${esc(f.l)}</span><div class="crow">
      <input type="color" data-cpick value="${toHex(pc)}" title="Pick colour">
      <input type="range" min="0" max="100" value="${Math.round(pc.a * 100)}" data-calpha title="Opacity">
      <input type="text" data-key="${k}" value="${esc(has ? cfg[k] : "")}" placeholder="${esc(f.p ?? String(DEFAULTS[k] ?? ""))}">
    </div></div>`;
  }

  // old raw `border` / `shadow` values are split into the structured options when edited
  function parseLegacyBorder(raw) {
    const m = String(raw).match(/^\s*([\d.]+)(?:px)?\s+(solid|dashed|dotted|double|groove|ridge|inset|outset)\s+(.+?)\s*$/);
    return m ? { border_width: Number(m[1]), border_style: m[2], border_color: m[3] } : null;
  }
  function parseLegacyShadow(raw) {
    const m = String(raw).match(/^\s*(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?\s+(?:(-?[\d.]+)(?:px)?\s+)?(.+?)\s*$/);
    return m ? { shadow_x: Number(m[1]), shadow_y: Number(m[2]), shadow_blur: Number(m[3]), shadow_spread: Number(m[4] || 0), shadow_color: m[5] } : null;
  }

  function cssBlockHtml(cfg) {
    const on = new Set(Array.isArray(cfg.css_presets) ? cfg.css_presets : []);
    const items = CSS_PRESETS.map(
      (p) => `<div class="preset"><label class="f chk"><input type="checkbox" data-preset="${p.id}" ${on.has(p.id) ? "checked" : ""}>
        <span><b>${esc(p.name)}</b> <span class="hint">– ${esc(p.desc)}</span></span></label>
        ${(p.colors || [])
          .map(([k, label, d]) => {
            const val = cfg.css_colors?.[p.id]?.[k] || "";
            const pc = parseColor(val || d) || { r: 0, g: 0, b: 0, a: 1 };
            return `<div class="f colorf" style="margin:4px 0 0 26px"><span>${esc(label)}</span><div class="crow">
              <input type="color" data-pc="${p.id}.${k}" value="${toHex(pc)}" title="Pick colour">
              <input type="range" min="0" max="100" value="${Math.round(pc.a * 100)}" data-pa="${p.id}.${k}" title="Opacity">
              <input type="text" data-pt="${p.id}.${k}" value="${esc(val)}" placeholder="${esc(d)}"></div></div>`;
          })
          .join("")}
        <details><summary>Show / edit CSS</summary>
          <textarea data-povr="${p.id}" rows="${Math.min(14, (cfg.css_overrides?.[p.id] ?? presetBuild(p, cfg.css_colors?.[p.id])).split("\n").length + 1)}" spellcheck="false"
            style="width:100%;box-sizing:border-box;font:12px/1.4 monospace;margin:6px 0">${esc(cfg.css_overrides?.[p.id] ?? presetBuild(p, cfg.css_colors?.[p.id]))}</textarea>
          <div class="hint">Edit the CSS freely – e.g. the animation length (<code>2s</code>), its curve (<code>ease-in-out</code>) or the glow size. Changing a colour above also updates it here.</div>
          <button data-presetreset="${p.id}">Reset to preset</button> <button data-presetcopy="${p.id}">Copy into custom CSS</button></details></div>`
    ).join("");
    return `<div class="full"><div class="hint" style="font-weight:500">Style presets – tick the ones you want, they can be combined
        (presets that exclude each other switch off automatically). Presets with colours let you pick them with the colour box, or type any CSS colour; empty = the preset's default. Use “Test real popup” to see the result.</div>
        <div class="dlist" style="margin-top:6px">${items}</div></div>
      <div class="full hint">For your own CSS you can style these parts: <code>.panel</code> (the window), <code>.header</code> (title bar),
        <code>.title</code>, <code>.close</code> (✕ button), <code>.body</code> (content area) and <code>.backdrop</code> (dimmed background).
        Add <code>!important</code> to override a value that is set by the options above.</div>
      ${fieldHtml("css", cfg)}`;
  }

  function fieldHtml(k, cfg) {
    const f = FIELDS[k];
    if (f.t === "color") return colorHtml(k, cfg);
    const has = cfg[k] !== undefined;
    const v = has ? cfg[k] : DEFAULTS[k];
    const a = `data-key="${k}"`;
    if (f.t === "bool") return `<label class="f chk"><input type="checkbox" ${a} ${v ? "checked" : ""}> ${esc(f.l)}</label>`;
    if (f.t === "select") {
      const opts = f.o.map(([val, lab]) => `<option value="${esc(val)}" ${String(v) === val ? "selected" : ""}>${esc(lab)}</option>`);
      if (!f.o.some(([val]) => val === String(v))) opts.push(`<option value="${esc(v)}" selected>${esc(v)}</option>`);
      return `<label class="f">${esc(f.l)}<select ${a}>${opts.join("")}</select></label>`;
    }
    if (f.t === "textarea")
      return `<label class="f full">${esc(f.l)}<textarea ${a} rows="4" placeholder="${esc(f.p || "")}">${esc(has ? cfg[k] : "")}</textarea></label>`;
    if (f.t === "number")
      return `<label class="f">${esc(f.l)}<input type="number" ${a} value="${esc(v ?? "")}"></label>`;
    return `<label class="f">${esc(f.l)}<input type="text" ${a} value="${esc(has ? cfg[k] : "")}" placeholder="${esc(f.p ?? String(DEFAULTS[k] ?? ""))}"></label>`;
  }

  function frac(v, ref, def) {
    if (v === undefined || v === "" || v === "auto") return def;
    if (typeof v === "number") return v / ref;
    const m = String(v).trim().match(/^(-?[\d.]+)\s*(px|%|vw|vh|dvh|svh|rem|em)?$/);
    if (!m) return def;
    const n = parseFloat(m[1]);
    switch (m[2] || "px") {
      case "px": return n / ref;
      case "rem": case "em": return (n * 16) / ref;
      default: return n / 100;
    }
  }

  const findDialog = (node) => {
    let n = node;
    while (n) {
      if (n.tagName === "DIALOG") return n;
      n = n.parentNode || n.host;
    }
    return null;
  };

  class PopupDesignerEditor extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" });
      /* ↑ / ↓ arrows in numeric fields: by 1, with Shift by 10, with Alt / Ctrl by 0.1 */
      this.shadowRoot.addEventListener("keydown", (e) => {
        if (e.defaultPrevented || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return;
        const t = e.composedPath()[0];
        if (!t || t.localName !== "input" || !/^(text|number)?$/.test(t.type || "") || t.readOnly || t.disabled || t.getAttribute("list")) return;
        const m = /^\s*(-?\d*\.?\d+)\s*(px|%|deg|em|rem|vh|vw|s|ms)?\s*$/i.exec(String(t.value || "").trim() || (t.type === "number" ? "0" : ""));
        if (!m) return;
        const bs = t.type === "number" && t.step && t.step !== "any" ? (parseFloat(t.step) || 1) : 1;
        const inc = e.shiftKey ? 10 * bs : (e.altKey || e.ctrlKey) ? 0.1 * bs : bs;
        let v = Math.round((parseFloat(m[1]) + (e.key === "ArrowUp" ? 1 : -1) * inc) * 1000) / 1000;
        if (t.type === "number") { if (t.min !== "" && v < +t.min) v = +t.min; if (t.max !== "" && v > +t.max) v = +t.max; }
        e.preventDefault(); e.stopPropagation();
        t.value = t.type === "number" ? String(v) : v + (m[2] || "");
        t.dispatchEvent(new Event("input", { bubbles: true }));
        t.dispatchEvent(new Event("change", { bubbles: true }));
      });
    }
    /* embedded = an editor embedded in the Magic Cards card editor (built-in popup settings, stored in the card's popup_cfg) */
    get _emb() { return this.hasAttribute("embedded") || this.embedded === true; }
    get _embKey() { return (this.__embKey = this.__embKey || "__emb:" + Math.random().toString(36).slice(2, 9)); }
    set embeddedCard(cfg) {
      if (cfg) MC_CARDS.set(this._embKey, { ...cfg, popup_cfg: undefined });
      if (this._stage) { try { this._updatePreview(); } catch (e) { /* the preview is computed at the next change */ } }
    }
    disconnectedCallback() { if (this.__embKey) MC_CARDS.delete(this.__embKey); }
    setConfig(config) {
      const json = JSON.stringify(config);
      this._config = { ...config };
      if (this._emb) this._config.magic_card = this._embKey;
      if (json === this._emitted) return; // echo of our own change
      this._build();
    }
    set hass(h) {
      const first = !this._hass;
      this._hass = h;
      if (this._yaml) this._yaml.hass = h;
      if (this._liveEl) this._liveEl.hass = h;
      if (first && this._config?.card && this._stage) this._updatePreview();
      if (first && this._config?.dashboard && this.shadowRoot.querySelector(".cslot")) {
        this._ct = this._deriveCt(this._config);
        const sel = this.shadowRoot.querySelector("[data-ctype]");
        if (sel) sel.value = this._ct;
        this._renderContentSlot();
      }
      if (first && this.shadowRoot.querySelector(".ugrid")) this._renderUsers();
      if (first && this.shadowRoot.querySelector(".dlist")) this._renderDevices();
    }

    _dashboards() {
      const panels = this._hass?.panels || {};
      return Object.values(panels)
        .filter((p) => p.component_name === "lovelace")
        .map((p) => ({ path: p.url_path, title: p.title || (p.url_path === "lovelace" ? "Overview" : p.url_path) }))
        .sort((a, b) => a.title.localeCompare(b.title));
    }

    _renderDashSlot(slot) {
      const cur = String(this._config.dashboard || "");
      const parts = cur.replace(/^\//, "").split("/");
      const dpath = parts[0] || "";
      const view = parts.slice(1).join("/");
      const list = this._dashboards();
      const opts = [`<option value="" ${dpath ? "" : "selected"}>— select a dashboard —</option>`];
      list.forEach((d) => opts.push(`<option value="${esc(d.path)}" ${d.path === dpath ? "selected" : ""}>${esc(d.title)}  (/${esc(d.path)})</option>`));
      if (dpath && !list.some((d) => d.path === dpath)) opts.push(`<option value="${esc(dpath)}" selected>/${esc(dpath)}</option>`);
      slot.innerHTML = `<div class="body" style="padding:0">
        <label class="f">Dashboard<select data-dash>${opts.join("")}</select></label>
        <label class="f">View<select data-view><option value="">Default (first view)</option></select></label>
        <div class="full">${fieldHtml("dashboard", this._config)}</div>
        <div class="full">${fieldHtml("dashboard_mode", this._config)}</div>
        <div class="full">${fieldHtml("hide_chrome", this._config)}</div>
        ${list.length ? "" : '<div class="full hint">No dashboards found – type the path manually.</div>'}
      </div>`;
      if (dpath) this._loadViews(dpath, view);
    }

    async _loadViews(dpath, selected) {
      const token = (this._viewTok = (this._viewTok || 0) + 1);
      const sel = this.shadowRoot.querySelector("[data-view]");
      if (!sel || !this._hass) return;
      let views = [];
      try {
        const cfg = await this._hass.callWS({ type: "lovelace/config", url_path: dpath === "lovelace" ? null : dpath });
        views = cfg?.views || [];
      } catch (_) {
        views = []; // auto-generated or unreadable dashboard
      }
      if (token !== this._viewTok || !sel.isConnected) return;
      const items = views.map((v, i) => [v.path ?? String(i), v.title || v.path || `View ${i + 1}`]);
      if (selected && !items.some(([val]) => val === selected)) items.push([selected, selected]);
      sel.innerHTML =
        `<option value="">Default (first view)</option>` +
        items.map(([val, lab]) => `<option value="${esc(val)}" ${val === selected ? "selected" : ""}>${esc(lab)}</option>`).join("");
    }

    _emit() {
      const cfg = { ...this._config };
      if (this._emb) for (const k of ["magic_card", "id", "card", "dashboard", "url", "global_defaults", "allow_remote", "type"]) delete cfg[k];
      this._emitted = JSON.stringify(cfg);
      this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: cfg }, bubbles: true, composed: true }));
    }

    _ctype() {
      // chosen type is remembered, because an empty dashboard/url has no key in the config yet
      return this._ct || this._deriveCt(this._config);
    }

    _isPanel(path) {
      const p = this._hass?.panels?.[String(path || "").replace(/^\//, "").split("/")[0]];
      return !!p && p.component_name !== "lovelace";
    }

    _deriveCt(c) {
      if (c.magic_card) return "magic";
      if (c.dashboard) return this._isPanel(c.dashboard) ? "panel" : "dashboard";
      return c.url ? "url" : "card";
    }

    _panels() {
      return Object.values(this._hass?.panels || {})
        .filter((p) => p.component_name !== "lovelace" && p.title)
        .map((p) => ({ path: p.url_path, title: p.title }))
        .sort((a, b) => a.title.localeCompare(b.title));
    }

    _renderPanelSlot(slot) {
      const cur = String(this._config.dashboard || "").replace(/^\//, "").split("/")[0];
      const list = this._panels();
      const opts = [`<option value="" ${cur ? "" : "selected"}>— select —</option>`];
      list.forEach((p) => opts.push(`<option value="${esc(p.path)}" ${p.path === cur ? "selected" : ""}>${esc(p.title)}  (/${esc(p.path)})</option>`));
      if (cur && !list.some((p) => p.path === cur)) opts.push(`<option value="${esc(cur)}" selected>/${esc(cur)}</option>`);
      slot.innerHTML = `<div class="body" style="padding:0">
        <label class="f">Add-on / HA page<select data-panel>${opts.join("")}</select></label>
        <div class="full">${fieldHtml("dashboard", this._config)}</div>
        <div class="full">${fieldHtml("hide_chrome", this._config)}</div>
        <div class="full hint">Pages from the sidebar (add-ons such as Frigate or Node-RED, History, Logbook, …) are shown in an iframe.</div>
      </div>`;
    }

    async _renderDevices() {
      const q = () => this.shadowRoot.querySelector(".dlist");
      if (!q()) return;
      if (!this._hass) {
        q().innerHTML = '<span class="hint">Loading devices…</span>';
        return;
      }
      if (!this._devices && !this._devicesFailed) {
        try {
          const dv = await this._hass.callWS({ type: "magic_cards_popup/list_devices" });
          if (!Array.isArray(dv)) throw new Error("bad response");
          this._devices = dv;
        } catch (_) {
          this._devicesFailed = true;
        }
      }
      const box = q();
      if (!box) return;
      const cur = Array.isArray(this._config.allowed_devices) ? this._config.allowed_devices.map(String) : [];
      const me = getBrowserId();
      if (this._devices) {
        const ago = (iso) => {
          const m = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
          return m < 60 ? `${m} min ago` : m < 2880 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago`;
        };
        box.innerHTML =
          [...this._devices]
            .sort((a, b) => String(a.name).localeCompare(String(b.name)))
            .map((d) => {
              const on = cur.some((x) => x.toLowerCase() === String(d.id).toLowerCase());
              return `<div class="drow">
                <input type="checkbox" data-dev value="${esc(d.id)}" ${on ? "checked" : ""}>
                <input type="text" data-devname="${esc(d.id)}" value="${esc(d.name)}" title="Device name">
                <span class="hint">${esc(d.user_name || "")}${d.last_seen ? " · " + ago(d.last_seen) : ""}${d.id === me ? " · this device" : ""} · ID: <code>${esc(d.id)}</code></span>
                <button data-devdel="${esc(d.id)}" title="Forget this device">✕</button>
              </div>`;
            })
            .join("") || '<span class="hint">No devices registered yet – open a dashboard with the card on the device and reload.</span>';
      } else {
        box.innerHTML = `<label class="f">Browser IDs or device names (comma separated)
          <input type="text" data-devtext value="${esc(cur.join(", "))}" placeholder="${esc(me)}"></label>
          <span class="hint">This browser's ID: <code>${esc(me)}</code>. Install/update the magic_cards_popup integration to get a device list here.</span>`;
      }
    }

    _setDevices(arr) {
      if (arr.length) this._config.allowed_devices = arr;
      else delete this._config.allowed_devices;
      this._emit();
    }

    _renderSpinnerPreview() {
      const box = this.shadowRoot.querySelector(".spprev");
      if (!box) return;
      box.innerHTML = "";
      box.appendChild(buildSpinner({ ...DEFAULTS, ...this._config }, false));
    }

    async _renderUsers() {
      const q = () => this.shadowRoot.querySelector(".ugrid");
      if (!q()) return;
      if (!this._hass) {
        q().innerHTML = '<span class="hint">Loading users…</span>';
        return;
      }
      if (!this._users && !this._usersFailed) {
        try {
          const res = await this._hass.callWS({ type: "config/auth/list" });
          this._users = res
            .filter((u) => !u.system_generated && u.is_active)
            .map((u) => ({ id: u.id, name: u.name }))
            .sort((a, b) => a.name.localeCompare(b.name));
        } catch (_) {
          this._usersFailed = true;
        }
      }
      const box = q();
      if (!box) return;
      const cur = Array.isArray(this._config.allowed_users) ? this._config.allowed_users.map(String) : [];
      if (this._users) {
        box.innerHTML =
          this._users
            .map((u) => {
              const on = cur.some((x) => x.toLowerCase() === u.name.toLowerCase() || x === u.id);
              return `<label class="f chk"><input type="checkbox" data-user value="${esc(u.name)}" ${on ? "checked" : ""}> ${esc(u.name)}</label>`;
            })
            .join("") || '<span class="hint">No users found.</span>';
      } else {
        box.innerHTML = `<label class="f" style="grid-column:1/-1">Names (comma separated)<input type="text" data-userstext value="${esc(cur.join(", "))}" placeholder="Filip, Jana"></label>`;
      }
    }

    _setUsers(arr) {
      if (arr.length) this._config.allowed_users = arr;
      else delete this._config.allowed_users;
      this._emit();
    }

    _viewCfg() {
      const c = { ...this._config };
      if (!c.card_corners && c.flatten_card === false) c.card_corners = "own";
      if (c.border) Object.assign(c, parseLegacyBorder(c.border) || {});
      if (c.shadow) Object.assign(c, parseLegacyShadow(c.shadow) || {});
      return c;
    }

    _adopt(name) {
      const raw = this._config[name];
      if (!raw) return;
      const parts = (name === "border" ? parseLegacyBorder : parseLegacyShadow)(raw);
      delete this._config[name];
      if (parts) for (const [pk, pv] of Object.entries(parts)) if (pv !== DEFAULTS[pk]) this._config[pk] = pv;
    }

    // colour of one slot of a style preset, e.g. "neon.color"
    _setPresetColor(key, t) {
      const [id, k] = key.split(".");
      const row = t.closest(".colorf");
      if (!row || !id || !k) return;
      const pick = row.querySelector("[data-pc]");
      const alpha = row.querySelector("[data-pa]");
      const txt = row.querySelector("[data-pt]");
      let val;
      if (t === txt) {
        val = txt.value.trim();
        const pc = parseColor(val || CSS_PRESETS.find((p) => p.id === id)?.colors?.find((c) => c[0] === k)?.[2], this.shadowRoot);
        if (pc) {
          pick.value = toHex(pc);
          alpha.value = Math.round(pc.a * 100);
        }
      } else {
        val = toCssColor({ ...hexToRgb(pick.value), a: Number(alpha.value) / 100 });
        txt.value = val;
      }
      const slot = CSS_PRESETS.find((p) => p.id === id)?.colors?.find((c) => c[0] === k);
      const prev = this._config.css_colors?.[id]?.[k] || slot?.[2];
      const all = { ...(this._config.css_colors || {}) };
      const cur = { ...(all[id] || {}) };
      if (val) cur[k] = val;
      else delete cur[k];
      if (Object.keys(cur).length) all[id] = cur;
      else delete all[id];
      if (Object.keys(all).length) this._config.css_colors = all;
      else delete this._config.css_colors;
      // a hand-edited CSS keeps its changes: only the old colour is swapped for the new one
      const ovs = this._config.css_overrides;
      if (ovs?.[id] && prev) {
        this._config.css_overrides = { ...ovs, [id]: ovs[id].split(prev).join(val || slot?.[2] || prev) };
      }
      const ta = this.shadowRoot.querySelector(`[data-povr="${id}"]`);
      if (ta) ta.value = this._config.css_overrides?.[id] ?? presetBuild(CSS_PRESETS.find((p) => p.id === id), cur);
      this._emit();
    }

    _syncColor(k) {
      const wrap = this.shadowRoot.querySelector(`[data-colorfield="${k}"]`);
      if (!wrap) return;
      const txt = wrap.querySelector("[data-key]").value;
      const pc = parseColor(txt || DEFAULTS[k], this.shadowRoot) || { r: 0, g: 0, b: 0, a: 1 };
      wrap.querySelector("[data-cpick]").value = toHex(pc);
      wrap.querySelector("[data-calpha]").value = Math.round(pc.a * 100);
    }

    _build() {
      const wasOpen = new Map(
        [...this.shadowRoot.querySelectorAll(".wrap > details")].map((d) => [d.querySelector("summary")?.textContent.trim(), d.open])
      );
      const c = this._viewCfg();
      this._ct = c.dashboard || c.url || c.card || c.magic_card ? this._deriveCt(c) : this._ct || "card";
      const sec = SECTIONS.map(([title, open, keys]) => {
        let inner;
        if (keys === "position") {
          const cur = c.position || DEFAULTS.position;
          inner = `<div class="full" style="display:flex;gap:16px;flex-wrap:wrap;align-items:center">
              <div class="pos">${POS_GRID.map(([p, ic]) => `<button data-pos="${p}" class="${cur === p ? "on" : ""}" title="${p}">${ic}</button>`).join("")}</div>
              <div><button data-pos="pointer" class="${cur === "pointer" ? "on" : ""}">At the tap/click position</button>
              <div class="hint" style="margin-top:6px">Current: <b class="curpos">${esc(cur)}</b></div></div>
            </div>` + ["offset_x", "offset_y", "margin"].map((k) => fieldHtml(k, c)).join("");
        } else
          inner = keys
            .map((k) =>
              k === "__css"
                ? cssBlockHtml(c)
                : k === "__spinner"
                ? '<div class="full spprev" style="display:flex;justify-content:center;padding:14px;border:1px dashed var(--divider-color);border-radius:10px;background:var(--secondary-background-color)"></div>'
                : fieldHtml(k, c)
            )
            .join("");
        return `<details ${open ? "open" : ""}><summary>${title}</summary><div class="body">${inner}</div></details>`;
      }).join("");

      const ct = this._ctype();
      this.shadowRoot.innerHTML = `<style>${EDITOR_CSS}</style>
      <div class="wrap">
        <div class="stage-wrap">
          <div class="stage"><div class="layer"><div class="bd"></div><div class="pn"></div></div><div class="dot"></div></div>
          <div class="bar">
            <button data-act="open">▶ Open</button>
            <button data-act="close">◀ Close</button>
            <button class="primary" data-act="test">Test real popup</button>
            <span class="msg"></span>
          </div>
        </div>
        ${this._emb ? `<details><summary>Title and access</summary><div class="body">
          ${fieldHtml("title", c)}
          ${fieldHtml("show_header", c)}
          ${fieldHtml("hash", c)}
          <div class="full hint">URL hash: the popup opens when the address ends with <code>#popup name</code> (a link, bookmark, NFC tag or a Navigate action such as <code>/dashboard/view#popup-name</code>). Fill in the field above only if you want a different hash. Back closes it.</div>
          <div class="full hint">The content of the window is this card. If you set a title, it is shown in the window header.</div>
          <div class="full"><div class="hint" style="font-weight:500">Allowed users</div><div class="ugrid" style="margin:6px 0"></div>
            <div class="hint">Nothing selected = any user can open the popup.</div></div>
          <div class="full"><div class="hint" style="font-weight:500">Allowed devices</div><div class="dlist" style="margin:6px 0"></div>
            <div class="hint">Nothing selected = every device.</div></div>
        </div></details>` : `<details><summary>Content</summary><div class="body">
          ${fieldHtml("id", c)}
          ${fieldHtml("title", c)}
          ${fieldHtml("show_header", c)}
          ${fieldHtml("hash", c)}
          <div class="full hint">URL hash: the popup opens when the address ends with <code>#${esc(c.hash || c.id || "id")}</code> (a link, bookmark, NFC tag or a Navigate action such as <code>/dashboard/view#${esc(c.hash || c.id || "id")}</code>). By default the hash is the ID; fill in the field above only for a different one. Back closes it.</div>
          <div class="full">${fieldHtml("global_defaults", c)}<div class="hint">Turn on to make this a settings-only card: options you set here (e.g. “When another popup is already open”) apply to every popup that does not set them itself. Use one such card on any dashboard; it needs no ID.</div></div>
          <div class="full">${fieldHtml("allow_remote", c)}<div class="hint">When off, this popup opens only while the dashboard that contains this card is displayed (service calls and buttons on other dashboards are ignored).</div></div>
          <div class="full"><div class="hint" style="font-weight:500">Allowed users</div><div class="ugrid" style="margin:6px 0"></div>
            <div class="hint">Nothing selected = every user may open this popup.</div></div>
          <div class="full"><div class="hint" style="font-weight:500">Allowed devices</div><div class="dlist" style="margin:6px 0"></div>
            <div class="hint">Nothing selected = every device. A device appears here after it has loaded the card once (needs the magic_cards_popup integration); you can rename it.</div></div>
          <label class="f">Content type
            <select data-ctype>
              <option value="card" ${ct === "card" ? "selected" : ""}>Card</option>
              <option value="magic" ${ct === "magic" ? "selected" : ""}>Magic Cards card</option>
              <option value="dashboard" ${ct === "dashboard" ? "selected" : ""}>Dashboard</option>
              <option value="panel" ${ct === "panel" ? "selected" : ""}>Add-on / HA page (e.g. Frigate)</option>
              ${ct === "url" ? '<option value="url" selected>URL (legacy)</option>' : ""}
            </select>
          </label>
          <div class="full cslot"></div>
          ${c.id || c.global_defaults ? "" : '<div class="full warn">Set an ID – the popup cannot be opened without it.</div>'}
          <div class="full hint">Open it with: <code data-openid>magic_cards_popup: { id: ${esc(c.id || "…")} }</code> in a <code>fire-dom-event</code> tap action.<br>Service: <code>magic_cards_popup.open</code> &middot; this browser\'s ID: <code>${esc(getBrowserId())}</code></div>
        </div></details>`}
        ${sec}
      </div>`;

      const r = this.shadowRoot;
      if (wasOpen.size) r.querySelectorAll(".wrap > details").forEach((d) => {
        const t = d.querySelector("summary")?.textContent.trim();
        if (wasOpen.has(t)) d.open = wasOpen.get(t);
      });
      this._stage = r.querySelector(".stage");
      this._layer = r.querySelector(".layer");
      this._bd = r.querySelector(".bd");
      this._pn = r.querySelector(".pn");
      this._dot = r.querySelector(".dot");
      this._msgEl = r.querySelector(".msg");

      // a focused number field would swallow the mouse wheel (changing its value) and the page could not be scrolled
      r.addEventListener(
        "wheel",
        (e) => {
          const t = e.composedPath()[0];
          if (t?.type === "number" && r.activeElement === t) t.blur();
        },
        { passive: true }
      );
      // accordion: opening a section closes the others
      if (!this._accordion) {
        this._accordion = true;
        r.addEventListener(
          "toggle",
          (e) => {
            const d = e.target;
            if (!d?.open || !d.parentElement?.classList.contains("wrap")) return;
            r.querySelectorAll(".wrap > details").forEach((o) => {
              if (o !== d && o.open) o.open = false;
            });
          },
          true
        );
      }
      r.addEventListener("input", (e) => this._onField(e));
      r.addEventListener("change", (e) => this._onField(e));
      r.addEventListener("click", (e) => this._onClick(e));
      this._renderContentSlot();
      this._renderUsers();
      this._renderDevices();
      this._renderSpinnerPreview();
      requestAnimationFrame(() => this._updatePreview());
    }

    /* content = a Magic Cards card marked as a popup; only its name is stored – the popup always shows the current version of the card */
    _renderMagicSlot(slot) {
      const draw = () => {
        const names = [...MC_SAVED.keys()].sort((a, b) => a.localeCompare(b));
        const cur = this._config.magic_card || "";
        slot.innerHTML = `<label class="f">Magic Cards card
            <select data-mc><option value="">— pick a card —</option>${names.map((n) => `<option value="${esc(n)}" ${n === cur ? "selected" : ""}>${esc(n)}</option>`).join("")}${cur && !names.includes(cur) ? `<option value="${esc(cur)}" selected>${esc(cur)} (not found)</option>` : ""}</select></label>
          <div class="hint">A list of <b>custom:magic-cards</b> cards that have <b>This card is a popup</b> turned on in their settings. The list contains only saved cards. The window size (and corners) is taken from the card – in the Size section leave both width and height empty. The popup remembers only the name, so it always shows the current version of the card. ${names.length ? "" : "None found yet."} <a href="#" data-mcscan>Refresh the list</a></div>`;
        slot.querySelector("[data-mc]").addEventListener("change", (e) => { e.stopPropagation(); const v = e.target.value; if (v) this._config.magic_card = v; else delete this._config.magic_card;
          /* popup ID = the name of the chosen card (it can be overwritten afterwards) */
          if (v) { this._config.id = v; const sr = this.shadowRoot, ii = sr.querySelector('[data-key="id"]'); if (ii) ii.value = v; const oc = sr.querySelector("[data-openid]"); if (oc) oc.textContent = `magic_cards_popup: { id: ${v} }`; const wn = sr.querySelector(".warn"); if (wn && /Set an ID/.test(wn.textContent)) wn.remove(); }
          this._emit(); this._autoFit && this._autoFit(); this._updatePreview(); });
        slot.querySelector("[data-mcscan]").addEventListener("click", (e) => { e.preventDefault(); lastScan = 0; scanDashboards().then(draw); });
      };
      draw();
      lastScan = 0; scanDashboards().then(() => { if (this._ctype() === "magic") draw(); });
    }

    _renderContentSlot() {
      const slot = this.shadowRoot.querySelector(".cslot");
      if (!slot) return;
      const ct = this._ctype();
      slot.innerHTML = "";
      this._yaml = null;
      if (ct === "dashboard") this._renderDashSlot(slot);
      else if (ct === "panel") this._renderPanelSlot(slot);
      else if (ct === "url") slot.innerHTML = fieldHtml("url", this._config);
      else if (ct === "magic") this._renderMagicSlot(slot);
      else {
        const label = document.createElement("div");
        label.className = "hint";
        label.textContent = "Card configuration (YAML) – any Lovelace card:";
        slot.appendChild(label);
        const value = this._config.card || { type: "markdown", content: "Hello" };
        if (customElements.get("ha-yaml-editor")) {
          const ed = document.createElement("ha-yaml-editor");
          ed.hass = this._hass;
          ed.defaultValue = value;
          ed.addEventListener("value-changed", (ev) => {
            ev.stopPropagation();
            if (ev.detail?.isValid === false || !ev.detail?.value) return;
            this._config.card = ev.detail.value;
            this._emit();
            this._autoFit();
            this._updatePreview();
          });
          slot.appendChild(ed);
          this._yaml = ed;
        } else {
          const ta = document.createElement("textarea");
          ta.rows = 10;
          ta.value = JSON.stringify(value, null, 2);
          ta.addEventListener("input", () => {
            try {
              this._config.card = JSON.parse(ta.value);
              this._emit();
            } catch (_) {
              /* wait for valid JSON */
            }
          });
          slot.appendChild(ta);
        }
        if (!this._config.card) {
          this._config.card = value;
          this._emit();
          this._autoFit();
        }
        const row = document.createElement("div");
        row.className = "fitrow";
        row.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-top:8px";
        row.innerHTML =
          '<div class="hint">Width and Height are filled in automatically from the card whenever you add it or change its YAML (you can still edit them afterwards). Set Height to <code>auto</code> if the popup should follow the card by itself.</div>';
        slot.appendChild(row);
      }
    }

    // real card inside the preview window
    _liveCard(c) {
      const key = JSON.stringify(c.card);
      if (this._liveKey === key) return this._liveEl;
      this._liveKey = key;
      this._liveEl = null;
      window
        .loadCardHelpers()
        .then((h) => {
          if (this._liveKey !== key) return;
          const el = h.createCardElement(c.card);
          el.hass = this._hass;
          this._liveEl = el;
          this._updatePreview();
        })
        .catch(() => {});
      return null;
    }

    // natural size of the card: rendered off-screen at the popup's width (or its own intrinsic width)
    async _measureCard(both) {
      const c = withMagic({ ...DEFAULTS, ...this._config }, this._config);
      if (!c.card) throw new Error("No card");
      const helpers = await window.loadCardHelpers();
      const el = helpers.createCardElement(c.card);
      el.hass = this._hass;
      const pad = (parseFloat(c.padding) || 0) * 2 + (Number(c.border_width) || 0) * 2;
      const header = c.title && c.show_header !== false ? 48 : 0;
      const vw = window.innerWidth;
      const curW = frac(c.width, vw, 0.4) * vw;
      const box = document.createElement("div");
      box.style.cssText = `position:fixed;left:-20000px;top:0;visibility:hidden;pointer-events:none;box-sizing:border-box;` +
        (both ? `width:max-content;min-width:200px;max-width:${Math.round(vw * 0.95)}px;` : `width:${Math.max(120, Math.round(curW - pad))}px;`);
      box.appendChild(el);
      document.body.appendChild(box);
      let last = "";
      let still = 0;
      try {
        for (let i = 0; i < 40 && still < 4; i++) {
          await new Promise((r) => setTimeout(r, 100));
          const r = el.getBoundingClientRect();
          const sig = `${Math.round(r.width)}x${Math.round(r.height)}`;
          still = sig === last && r.height > 0 ? still + 1 : 0;
          last = sig;
        }
        const r = el.getBoundingClientRect();
        // the card's own look: corner radius and (opaque) background of its first ha-card
        let radius = null;
        let bg = null;
        const q = [el];
        let guard = 0;
        let card = null;
        while (q.length && guard++ < 600) {
          const n = q.shift();
          if (n.localName === "ha-card") {
            card = n;
            break;
          }
          if (n.shadowRoot) q.push(...n.shadowRoot.children);
          q.push(...n.children);
        }
        if (card) {
          const cs = getComputedStyle(card);
          const rr = parseFloat(cs.borderTopLeftRadius);
          if (!Number.isNaN(rr)) radius = Math.round(rr * 10) / 10;
          const pc = parseColor(cs.backgroundColor);
          if (pc && pc.a > 0.01) bg = pc;
        }
        return { w: Math.ceil(r.width + pad), h: Math.ceil(r.height + pad + header), radius, bg };
      } finally {
        box.remove();
      }
    }

    // height of a dashboard view: loaded off-screen in an iframe of the popup's width, chrome hidden
    async _measureDashboard() {
      const c = { ...DEFAULTS, ...this._config };
      const pad = (parseFloat(c.padding) || 0) * 2 + (Number(c.border_width) || 0) * 2;
      const header = c.title && c.show_header !== false ? 48 : 0;
      const vw = window.innerWidth;
      const curW = frac(c.width, vw, 0.4) * vw;
      let src = String(c.dashboard);
      if (!src.startsWith("/")) src = "/" + src;
      const iframe = document.createElement("iframe");
      iframe.style.cssText = `position:fixed;left:-20000px;top:0;width:${Math.max(200, Math.round(curW - pad))}px;height:3000px;border:0;visibility:hidden;pointer-events:none;`;
      iframe.src = src;
      document.body.appendChild(iframe);
      let ready;
      const loaded = new Promise((r) => (ready = r));
      hideChrome(iframe, { chrome: true, scrollbar: true, delay: 600 }, ready);
      const height = () => {
        try {
          const doc = iframe.contentDocument;
          const main = doc.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot;
          const hui = main?.querySelector("partial-panel-resolver ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot;
          const view = hui?.querySelector("#view");
          if (!view) return 0;
          // let the view shrink to its content instead of filling the 3000px tall frame
          if (!hui.querySelector('style[data-pd="fit"]')) {
            const st = doc.createElement("style");
            st.dataset.pd = "fit";
            st.textContent = "#view{min-height:0!important;height:auto!important;flex:none!important}";
            hui.appendChild(st);
            return 0;
          }
          return Math.ceil(view.getBoundingClientRect().height);
        } catch (_) {
          return 0;
        }
      };
      try {
        await Promise.race([loaded, new Promise((_, rej) => setTimeout(() => rej(new Error("the dashboard did not load")), 15000))]);
        let last = 0;
        let still = 0;
        let h = 0;
        for (let i = 0; i < 25 && still < 3; i++) {
          await new Promise((r) => setTimeout(r, 200));
          h = height();
          still = h > 0 && h === last ? still + 1 : 0;
          last = h;
        }
        if (!h || h >= 2900) throw new Error(`the dashboard height could not be determined (measured ${h}px)`);
        return { w: 0, h: h + pad + header };
      } finally {
        iframe.remove();
      }
    }

    _autoFit() {
      clearTimeout(this._fitTimer);
      this._fitTimer = setTimeout(() => this._fit(true), 700);
    }

    async _fit(both) {
      this._msg("Measuring the card…");
      try {
        const c = this._config;
        if (c.magic_card && !c.card) return this._msg("Magic Cards card: the size is taken from the card automatically (if you don’t enter a width / height).");
        const dash = !c.card && c.dashboard && !c.url && !this._isPanel(c.dashboard);
        if (!c.card && !dash) return this._msg("");
        const m = dash ? await this._measureDashboard() : await this._measureCard(both);
        if (!m.h) throw new Error("the card has no size yet");
        const set = (k, v) => {
          this._setKey(k, v);
          const inp = this.shadowRoot.querySelector(`[data-key="${k}"]`);
          if (inp) inp.value = v;
        };
        if (both && m.w) set("width", `${m.w}px`);
        set("height", `${m.h}px`);
        // make the window match the card's corners / background, so no odd corners show around it
        const looks = [];
        if (m.radius != null) {
          const cur = parseFloat(getComputedStyle(this).getPropertyValue("--ha-card-border-radius")) || 12;
          const eff = /var\(/.test(String(this._config.radius ?? DEFAULTS.radius)) ? cur : parseFloat(this._config.radius ?? DEFAULTS.radius);
          if (Math.abs(eff - m.radius) > 0.4) {
            set("radius", `${m.radius}px`);
            looks.push(`corners ${m.radius}px`);
          }
        }
        if (m.bg) {
          const probe = document.createElement("span");
          probe.style.background = DEFAULTS.background;
          this.shadowRoot.appendChild(probe);
          const def = parseColor(getComputedStyle(probe).backgroundColor);
          probe.remove();
          const diff = !def || Math.abs(def.r - m.bg.r) + Math.abs(def.g - m.bg.g) + Math.abs(def.b - m.bg.b) > 6 || Math.abs(def.a - m.bg.a) > 0.05;
          if (diff) {
            set("background", toCssColor(m.bg));
            this._syncColor("background");
            looks.push("background");
          } else if (this._config.background !== undefined) {
            this._setKey("background", undefined);
            const inp = this.shadowRoot.querySelector('[data-key="background"]');
            if (inp) inp.value = "";
            this._syncColor("background");
          }
        }
        this._updatePreview();
        this._msg(`Set to ${both && m.w ? m.w + " × " : "height "}${m.h}px${looks.length ? ", " + looks.join(" + ") : ""}.`);
      } catch (err) {
        this._msg(`Could not measure the card (${err.message || err}).`);
      }
    }

    _setKey(k, v) {
      if (k === "card_corners") delete this._config.flatten_card; // replaced by card_corners
      if (k.startsWith("border_")) this._adopt("border");
      if (k.startsWith("shadow_")) this._adopt("shadow");
      if (v === undefined || v === DEFAULTS[k]) delete this._config[k];
      else this._config[k] = v;
      this._emit();
    }

    _onField(e) {
      const t = e.composedPath()[0];
      if (e.type === "change" && t?.dataset?.user !== undefined) {
        const list = this._users || [];
        const cur = Array.isArray(this._config.allowed_users) ? this._config.allowed_users.map(String) : [];
        const known = (u) => list.some((x) => x.name.toLowerCase() === u.toLowerCase() || x.id === u);
        const extras = cur.filter((u) => !known(u)); // entries typed in YAML that are not in the list stay untouched
        const picked = [...this.shadowRoot.querySelectorAll("[data-user]:checked")].map((i) => i.value);
        this._setUsers([...picked, ...extras]);
        return;
      }
      const ovId = t?.dataset?.povr;
      if (ovId !== undefined) {
        const pr = CSS_PRESETS.find((p) => p.id === ovId);
        const built = presetBuild(pr, this._config.css_colors?.[ovId]);
        const all = { ...(this._config.css_overrides || {}) };
        if (!t.value.trim() || t.value.trim() === built.trim()) delete all[ovId];
        else all[ovId] = t.value;
        if (Object.keys(all).length) this._config.css_overrides = all;
        else delete this._config.css_overrides;
        this._emit();
        return;
      }
      const pcKey = t?.dataset?.pc ?? t?.dataset?.pa ?? t?.dataset?.pt;
      if (pcKey !== undefined) {
        this._setPresetColor(pcKey, t);
        return;
      }
      if (e.type === "change" && t?.dataset?.preset !== undefined) {
        const id = t.dataset.preset;
        let list = Array.isArray(this._config.css_presets) ? [...this._config.css_presets] : [];
        list = list.filter((x) => x !== id);
        if (t.checked) {
          const grp = CSS_PRESETS.find((p) => p.id === id)?.group;
          if (grp) {
            const clash = CSS_PRESETS.filter((p) => p.group === grp && p.id !== id).map((p) => p.id);
            list = list.filter((x) => !clash.includes(x));
            clash.forEach((cid) => {
              const box = this.shadowRoot.querySelector(`[data-preset="${cid}"]`);
              if (box) box.checked = false;
            });
          }
          list.push(id);
        }
        if (list.length) this._config.css_presets = list;
        else delete this._config.css_presets;
        this._emit();
        return;
      }
      if (e.type === "change" && t?.dataset?.dev !== undefined) {
        const list = this._devices || [];
        const cur = Array.isArray(this._config.allowed_devices) ? this._config.allowed_devices.map(String) : [];
        const extras = cur.filter((u) => !list.some((x) => String(x.id).toLowerCase() === u.toLowerCase()));
        const picked = [...this.shadowRoot.querySelectorAll("[data-dev]:checked")].map((i) => i.value);
        this._setDevices([...picked, ...extras]);
        return;
      }
      if (e.type === "change" && t?.dataset?.devname !== undefined) {
        const id = t.dataset.devname;
        const name = t.value.trim();
        this._hass
          .callWS({ type: "magic_cards_popup/rename_device", browser_id: id, name })
          .then((r) => {
            const d = (this._devices || []).find((x) => x.id === id);
            if (d) d.name = r.name;
            if (id === getBrowserId()) {
              try {
                localStorage.setItem(NAME_KEY, r.name);
              } catch (_) {
                /* ignore */
              }
            }
          })
          .catch(() => this._msg("Could not rename the device."));
        return;
      }
      if (e.type === "change" && t?.dataset?.devtext !== undefined) {
        this._setDevices(t.value.split(",").map((x) => x.trim()).filter(Boolean));
        return;
      }
      if (e.type === "change" && t?.dataset?.userstext !== undefined) {
        this._setUsers(t.value.split(",").map((x) => x.trim()).filter(Boolean));
        return;
      }
      if (t?.dataset?.cpick !== undefined || t?.dataset?.calpha !== undefined) {
        const wrap = t.closest(".colorf");
        const ck = wrap.dataset.colorfield;
        const rgb = hexToRgb(wrap.querySelector("[data-cpick]").value);
        const css = toCssColor({ ...rgb, a: Number(wrap.querySelector("[data-calpha]").value) / 100 });
        wrap.querySelector("[data-key]").value = css;
        this._setKey(ck, css);
        if (ck.startsWith("spinner_")) this._renderSpinnerPreview();
        this._updatePreview();
        return;
      }
      if (t?.dataset?.ctype !== undefined && e.type === "change") {
        this._ct = t.value;
        for (const k of ["card", "dashboard", "url", "magic_card"]) delete this._config[k];
        if (t.value === "card") this._config.card = { type: "markdown", content: "Hello" };
        this._emit();
        this._renderContentSlot();
        this._updatePreview();
        return;
      }
      if (e.type === "change" && t?.dataset?.panel !== undefined) {
        this._setKey("dashboard", t.value ? `/${t.value}` : undefined);
        const inp = this.shadowRoot.querySelector('[data-key="dashboard"]');
        if (inp) inp.value = this._config.dashboard || "";
        this._updatePreview();
        return;
      }
      if (e.type === "change" && (t?.dataset?.dash !== undefined || t?.dataset?.view !== undefined)) {
        const r = this.shadowRoot;
        let dpath = r.querySelector("[data-dash]").value;
        if (t.dataset.dash !== undefined) {
          this._setKey("dashboard", dpath ? `/${dpath}` : undefined);
          this._loadViews(dpath, "");
        } else {
          const view = r.querySelector("[data-view]").value;
          this._setKey("dashboard", dpath ? `/${dpath}${view ? "/" + view : ""}` : undefined);
        }
        const inp = r.querySelector('[data-key="dashboard"]');
        if (inp) inp.value = this._config.dashboard || "";
        this._updatePreview();
        this._autoFit();
        return;
      }
      const k = t?.dataset?.key;
      if (!k || !FIELDS[k]) return;
      const f = FIELDS[k];
      let v;
      if (f.t === "bool") {
        if (e.type !== "change") return;
        v = t.checked;
      } else if (f.t === "select") {
        if (e.type !== "change") return;
        v = t.value;
      } else if (f.t === "number") {
        v = t.value === "" ? undefined : Number(t.value);
      } else {
        v = t.value.trim() === "" ? undefined : t.value;
        if (v !== undefined && f.num && /^-?\d+(\.\d+)?$/.test(v.trim())) v = Number(v);
      }
      this._setKey(k, v);
      this._updatePreview();
      if (k.startsWith("spinner_")) this._renderSpinnerPreview();
      if (f.t === "color" && e.type === "change") this._syncColor(k);
      if (k === "dashboard" && e.type === "change") {
        const slot = this.shadowRoot.querySelector(".cslot");
        if (this._ctype() === "panel") this._renderPanelSlot(slot);
        else this._renderDashSlot(slot);
        this._autoFit();
      }
      if (["animation", "animation_close", "duration", "duration_close", "easing"].includes(k) && e.type === "change") this._play(false);
    }

    _onClick(e) {
      const b = e.composedPath().find((n) => n.dataset && (n.dataset.pos || n.dataset.act || n.dataset.devdel || n.dataset.presetcopy || n.dataset.presetreset));
      if (b?.dataset.presetreset) {
        const id = b.dataset.presetreset;
        if (this._config.css_overrides) {
          const all = { ...this._config.css_overrides };
          delete all[id];
          if (Object.keys(all).length) this._config.css_overrides = all;
          else delete this._config.css_overrides;
        }
        const ta = this.shadowRoot.querySelector(`[data-povr="${id}"]`);
        if (ta) ta.value = presetBuild(CSS_PRESETS.find((p) => p.id === id), this._config.css_colors?.[id]);
        this._emit();
        return;
      }
      if (!b) return;
      if (b.dataset.presetcopy) {
        const pid = b.dataset.presetcopy;
        const css = this._config.css_overrides?.[pid] ?? presetBuild(CSS_PRESETS.find((p) => p.id === pid), this._config.css_colors?.[pid]);
        const cur = this._config.css ? this._config.css + "\n\n" : "";
        this._setKey("css", cur + css);
        const ta = this.shadowRoot.querySelector('[data-key="css"]');
        if (ta) ta.value = this._config.css;
        this._msg("Copied into custom CSS.");
        return;
      }
      if (b.dataset.devdel) {
        const id = b.dataset.devdel;
        this._hass
          .callWS({ type: "magic_cards_popup/remove_device", browser_id: id })
          .then(() => {
            this._devices = (this._devices || []).filter((x) => x.id !== id);
            this._renderDevices();
          })
          .catch(() => this._msg("Could not remove the device."));
        return;
      }
      if (b.dataset.pos) {
        this._setKey("position", b.dataset.pos);
        this.shadowRoot.querySelectorAll("[data-pos]").forEach((n) => n.classList.toggle("on", n === b));
        this.shadowRoot.querySelector(".curpos").textContent = b.dataset.pos;
        this._updatePreview();
        this._play(false);
      } else if (b.dataset.act === "open") this._play(false);
      else if (b.dataset.act === "close") this._play(true);
      else if (b.dataset.act === "test") this._test();
    }

    _msg(text) {
      this._msgEl.textContent = text;
      clearTimeout(this._msgT);
      this._msgT = setTimeout(() => (this._msgEl.textContent = ""), 4000);
    }

    _test() {
      const c = withMagic({ ...DEFAULTS, ...this._config }, this._config);
      if (!c.card && !c.dashboard && !c.url) return this._msg(this._config.magic_card ? "The Magic Cards card was not found – open a dashboard with it or refresh the list." : "Nothing to show – add a card, dashboard or URL.");
      // a real popup; lives inside the editor's dialog if there is a native one so it stays clickable
      const parent = findDialog(this);
      open({ ...c, id: undefined, close_on_navigate: false, allowed_users: undefined, allowed_devices: undefined, allow_remote: true }, { parent: parent || undefined });
      this._msg("Popup opened – close it with Esc / outside click / ✕.");
    }

    _updatePreview() {
      if (!this._stage) return;
      const c = withMagic({ ...DEFAULTS, ...this._config }, this._config);
      const W = this._stage.clientWidth || 320;
      const H = this._stage.clientHeight || 200;
      const S = W / 1280;
      const m = (Number(c.margin) || 0) * S;
      const isFrame = !c.card && (c.dashboard || c.url);
      const pos = ALIGN[c.position] || c.position === "pointer" ? c.position : "center";
      let w = clamp(frac(c.width, 1280, 0.4), 0.05, 1) * W;
      let h = clamp(frac(c.height, 800, isFrame ? 0.7 : 0.4), 0.05, 1) * H;
      const mw = frac(c.max_width, 1280, null);
      const mh = frac(c.max_height, 800, null);
      if (mw) w = Math.min(w, mw * W);
      if (mh) h = Math.min(h, mh * H);
      w = Math.min(w, W - 2 * m);
      h = Math.min(h, H - 2 * m);

      const layer = this._layer;
      const pn = this._pn;
      layer.style.padding = `${m}px`;
      layer.style.justifyContent = layer.style.alignItems = "";
      pn.style.position = "relative";
      pn.style.left = pn.style.top = "";
      this._dot.style.display = "none";
      if (pos === "pointer") {
        pn.style.position = "absolute";
        const px0 = W * 0.4;
        const py0 = H * 0.3;
        pn.style.left = `${clamp(px0, m, W - m - w)}px`;
        pn.style.top = `${clamp(py0 + 6, m, H - m - h)}px`;
        this._dot.style.display = "block";
        this._dot.style.left = `${px0}px`;
        this._dot.style.top = `${py0}px`;
      } else {
        const [jc, ai] = ALIGN[pos];
        layer.style.justifyContent = jc;
        layer.style.alignItems = ai;
      }
      pn.style.width = `${w}px`;
      pn.style.height = `${h}px`;
      const rad = frac(c.radius, 1280, 12 / 1280);
      pn.style.borderRadius = `${Math.max(0, rad) * W}px`;
      pn.style.translate = pos === "pointer" ? "" : `${(Number(c.offset_x) || 0) * S}px ${(Number(c.offset_y) || 0) * S}px`;
      this._bd.style.background = c.backdrop ? c.backdrop_color : "transparent";
      pn.style.background = c.background;
      pn.style.border = borderCss(c) ? borderCss(c).replace(/([\d.]+)px/, (m0, n0) => `${Math.max(1, n0 * S)}px`) : "";
      pn.innerHTML = `${c.title && c.show_header !== false ? `<div class="hd">${esc(c.title)}</div>` : ""}<div class="sz">${esc(String(c.width))} × ${esc(String(c.height))}</div>`;
      if (c.card) {
        const live = this._liveCard(c);
        if (live) {
          const hd = pn.querySelector(".hd");
          const wrap = document.createElement("div");
          const realW = Math.max(50, w / S);
          wrap.style.cssText = `position:absolute;left:0;top:${hd ? hd.offsetHeight : 0}px;width:${realW}px;transform:scale(${S});transform-origin:0 0;pointer-events:none;font-size:14px;`;
          wrap.appendChild(live);
          pn.appendChild(wrap);
          pn.querySelector(".sz")?.remove();
        }
      } else this._liveKey = this._liveEl = null;
    }

    _play(reverse) {
      if (!this._pn) return;
      const c = withMagic({ ...DEFAULTS, ...this._config }, this._config);
      const W = this._stage.clientWidth || 320;
      const H = this._stage.clientHeight || 200;
      const sr = this._stage.getBoundingClientRect();
      const r = this._pn.getBoundingClientRect();
      const rel = { left: r.left - sr.left, right: r.right - sr.left, top: r.top - sr.top, bottom: r.bottom - sr.top, width: r.width, height: r.height };
      const type = reverse ? c.animation_close || c.animation : c.animation;
      const dur = reverse ? Number(c.duration_close) || Number(c.duration) || 0 : Number(c.duration) || 0;
      const pos = ALIGN[c.position] || c.position === "pointer" ? c.position : "center";
      const frames = buildFrames(type, rel, pos, W, H);
      this._pn.getAnimations().filter((a) => a.id === "pd").forEach((a) => a.cancel());
      this._bd.getAnimations().filter((a) => a.id === "pd").forEach((a) => a.cancel());
      play(this._bd, [{ opacity: 0 }, { opacity: 1 }], dur, "linear", reverse);
      play(this._pn, frames, dur, c.easing, reverse).then(() => {
        if (reverse) setTimeout(() => this._pn.getAnimations().filter((a) => a.id === "pd").forEach((a) => a.cancel()), 500);
        else this._pn.getAnimations().filter((a) => a.id === "pd").forEach((a) => a.cancel());
      });
    }
  }
  if (!customElements.get("magic-cards-popup-editor")) customElements.define("magic-cards-popup-editor", PopupDesignerEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: "magic-cards-popup",
    name: "Magic Cards – popup",
    description: "Configurable popup opened by an action; holds any card or a whole dashboard. Invisible outside edit mode.",
  });

  console.info(`%c MAGIC-CARDS-POPUP %c v${VERSION} `, "background:#03a9f4;color:#fff;font-weight:700", "background:#222;color:#fff");
})();
