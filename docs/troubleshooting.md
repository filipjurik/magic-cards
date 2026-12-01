# Troubleshooting

## The card is not found / “Custom element doesn't exist”

- Check **Settings → Dashboards → ⋮ → Resources**: there must be one resource with the URL `/local/community/magic-cards/magic-cards.js` (or `/hacsfiles/…` – HACS adds it for you) of the type **JavaScript module**.
- Reload the browser page with **Ctrl + F5**.
- Open the URL of the file in the browser. If you get a 404, the file is not in `/config/www/community/magic-cards/`.

## After an update the old version still runs

The browser keeps the file in its cache. Press **Ctrl + F5**. If you register the resource manually, add a version to the URL (`…/magic-cards.js?v=2.9.95`) and change it with each update. HACS does this for you.

## “The file magic-cards-library.js could not be loaded”

The helper files (`magic-cards-library.js`, `-help.js`, `-template.js`, `-action.js`, `-grid.js`, `-popup.js`) must be in the **same folder** as `magic-cards.js`. With a manual installation copy all files from `dist/`.

## Icons are missing in the editor preview

Icons are drawn by Home Assistant itself. Reload the page; make sure the card is edited inside Home Assistant (not in a local file preview).

## A template shows `undefined` or nothing

- Check that the object (or the card) has an entity. A template without a selected entity uses the entity of the whole card.
- Check the attribute name in **Developer tools → States**.
- Build the template with the **Template helper** – it shows the result live.

## The card looks different in the editor and on the dashboard

- Check the theme: the editor edits the base theme, the dashboard follows the Home Assistant theme (see [States and themes](states-and-themes.md)).
- A card with a % width needs a *preview width* in the editor (see [Layout](layout.md)).

## The popup does not open from an automation

The service `magic_cards_popup.open` comes from the optional integration. Install [magic-cards-popup](https://github.com/filipjurik/magic-cards-popup), add `magic_cards_popup:` to `configuration.yaml` and restart Home Assistant. The popup opens in dashboards that are currently open in a browser.

## Reporting a problem

Open an [issue](https://github.com/filipjurik/magic-cards/issues) and include your Home Assistant version, the browser, the version of Magic Cards (shown in the browser console as `MAGIC-CARDS x.y.z`) and the card configuration (**Show code editor**).
