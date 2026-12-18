# Magic Cards

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://github.com/hacs/integration)
[![Validate](https://github.com/filipjurik/magic-cards/actions/workflows/validate.yml/badge.svg)](https://github.com/filipjurik/magic-cards/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**Magic Cards** is a visual (WYSIWYG) card designer for Home Assistant. You build a card from objects – rectangles, texts, icons, images, sliders, gauges, graphs, switches, keypads and more – place them freely on a canvas, style them, and bind them to your entities. No YAML and no JavaScript are needed, although both are available when you want them.

## Screenshots

The editor in full screen – the canvas with the design on the left, the live preview and the layer list on the right:

![Magic Cards editor](docs/images/editor.webp)

The canvas – objects inside a Tabs object, a ticker and a shape over a photo background:

![Objects on the canvas](docs/images/editor-canvas.webp)

The layer list – tabs, groups and objects with show / hide, lock, copy and order buttons:

![Layer list](docs/images/editor-layers.png)

The settings of the selected object, split into collapsible blocks:

![Object settings](docs/images/editor-settings.png)

A locked tab – the content is blurred and a keypad asks for the PIN:

![Locked tab with a keypad](docs/images/tab-lock.webp)

The template library – your own cards and objects, ready to use again:

![Template library](docs/images/card-library.png)

## Features

- **Visual editor** – drag, resize, group and align objects on a canvas; undo / redo; multi-select; copy / paste; a layer list with drag-and-drop ordering, collapsible groups and hide / lock switches.
- **Many object kinds** – rectangle, text, icon, image, embedded card, buttons, slider, select, group, tabs, SVG, ticker, song lyrics, media browser, graph, gauge, camera, vacuum map, switch, keypad, view switcher, check resolution.
- **Tabs** – pages with a tab strip, animations, return-to-tab timer and a PIN lock per tab.
- **SVG object and editor** – show any SVG with its own colors or as one color / gradient, draw your own outlines (traced over the card), import from a file, boolean operations, offset, an SVG library.
- **Camera** – snapshot or live stream, go2rtc frames, digital zoom, show a camera live in another Camera object.
- **Vacuum map** – the robot position and path over your own floor plan, aligned with control points.
- **Glass and light** – glass objects with blur, magnification, edge refraction, highlights, edge light rings and CSS filters.
- **States** – change the look of an object (or the whole card) according to an entity state, without writing templates.
- **Templates** – use `[[[ JavaScript ]]]` templates in almost any field, or build them by clicking with the built-in **Template helper**.
- **Actions** – toggle, more-info, navigate, URL, call service (with a guided service helper), switch view, tab, card state or theme, open popup, lock card, keypad key.
- **Views** – several screens in one card, with a view switcher and swipe / slide / fade transitions.
- **Grid layout** – a visual grid designer so cards adapt to the dashboard width.
- **Themes** – design the card once in a light or dark theme and store only the differences for the others; add your own named themes (duplicate, rename) and switch them per device with the **Switch theme** action.
- **Popups** – any card can be a popup (a window or a drawer) opened from another card, an automation or a service call.
- **Card lock** – lock a card with a PIN after a period of inactivity, with your own lock screen and keypad.
- **Template library** – export objects or whole cards as `.json`, import them elsewhere, keep your own templates in **My templates**.
- **Assets Library** (optional integration) – images and SVG files stored on the Home Assistant server.

## Installation

### HACS (recommended)

1. In Home Assistant open **HACS**.
2. Search for **Magic Cards** and click **Download**.
3. Reload the browser page (Ctrl + F5).

HACS registers the dashboard resource for you.

### HACS (custom repository)

If Magic Cards does not show up in the HACS search (for example in an older HACS), add it by hand:

1. In Home Assistant open **HACS**.
2. Open the menu (three dots, top right) → **Custom repositories**.
3. Paste `https://github.com/filipjurik/magic-cards`, choose the type **Dashboard** (called *Lovelace* in older HACS versions) and click **Add**.
4. Find **Magic Cards** in HACS and click **Download**.
5. Reload the browser page (Ctrl + F5).

### Manual installation

1. Download the contents of the [`dist`](dist) folder.
2. Copy all `.js` files into `/config/www/community/magic-cards/` (keep them together in one folder – the main file loads the others from the same place).
3. In Home Assistant go to **Settings → Dashboards → ⋮ → Resources** (turn on *Advanced mode* in your profile if you do not see it) and add:
   - URL: `/local/community/magic-cards/magic-cards.js`
   - Type: **JavaScript module**
4. Reload the browser page (Ctrl + F5).

## Quick start

1. Edit a dashboard, click **Add card** and pick **Magic Cards**.
2. In the editor click **Design**, add an object with the **+ Object** button (for example *Rectangle* and *Text*), drag it where you want it and set its look in the settings next to the canvas.
3. In the **Card** tab pick the entity of the card; objects without their own entity use it.
4. Press **Save**.

A longer walk-through is in [Getting started](docs/getting-started.md).

## Documentation

| Topic | What it covers |
| --- | --- |
| [Getting started](docs/getting-started.md) | The editor, your first card, card settings |
| [Objects](docs/objects.md) | Every object kind and the shared settings |
| [Tabs](docs/tabs.md) | Pages, the tab strip, animations, tab lock |
| [SVG object and the SVG editor](docs/shapes-and-svg.md) | The SVG object, own colors or one color, the SVG editor |
| [Camera and vacuum map](docs/camera-and-vacuum.md) | Camera sources, zoom, live target; the vacuum map and its alignment |
| [Assets Library](docs/assets-library.md) | Images and SVG files on the server (optional integration) |
| [States and themes](docs/states-and-themes.md) | Card / object states, light, dark and your own themes, switching the theme |
| [Templates and the Template helper](docs/templates.md) | `[[[ ]]]` templates and the click-to-build helper |
| [Actions](docs/actions.md) | Tap / double-tap / hold actions and the service helper |
| [Layout: views, grid, responsive layouts, devices](docs/layout.md) | Views, the grid designer, responsive layouts, preview on devices |
| [Popups](docs/popup.md) | Popup cards, opening a popup, the optional integration |
| [Card lock and keypad](docs/lock-and-keypad.md) | PIN lock, custom lock screen, keypad key action |
| [Template library](docs/library.md) | Export, import and My templates |
| [Troubleshooting](docs/troubleshooting.md) | Common problems and fixes |

## Optional companion: Magic Cards Popup integration

The popup feature of the card works on its own. If you want to open popups from **automations and scripts** with the service `magic_cards_popup.open`, install the optional integration [magic-cards-popup](https://github.com/filipjurik/magic-cards-popup). See [Popups](docs/popup.md).

## Files in this repository

| File | Purpose |
| --- | --- |
| `dist/magic-cards.js` | The card and all its objects (the file registered as a dashboard resource) |
| `dist/magic-cards-editor.js` | The card editor (loaded only when a card is edited, not on the dashboard) |
| `dist/magic-cards-popup.js` | Popup engine (loaded together with the card) |
| `dist/magic-cards-template.js` | Template helper (loaded when the editor needs it) |
| `dist/magic-cards-action.js` | Service helper for the *Call service* action |
| `dist/magic-cards-grid.js` | Grid designer |
| `dist/magic-cards-help.js` | In-editor help |
| `dist/magic-cards-library.js` | Template library (export / import / My templates) |
| `dist/magic-cards-assets.js` | Assets Library window (images, icons, shapes) |
| `dist/magic-cards-svg.js` | SVG editor (also for the SVG object) |

You only register `magic-cards.js`; it loads the others from the same folder when they are needed.

## Support

Found a bug or have an idea? Please open an [issue](https://github.com/filipjurik/magic-cards/issues). Include your Home Assistant version, the browser, and the card configuration (**Show code editor** in the card editor).

## Support the project

Magic Cards is free and developed in my spare time. If it saves you time and you would like to support further development, you can buy me a coffee via [PayPal](https://paypal.me/fijur76). Thank you!

[![Support via PayPal](https://img.shields.io/badge/Support-PayPal-0070ba?logo=paypal&logoColor=white)](https://paypal.me/fijur76)

## License

[MIT](LICENSE)
