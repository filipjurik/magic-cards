# Assets Library

The **Assets Library** keeps images, SVG icons and shapes on the Home Assistant server, so you can reuse them in all cards. It needs the companion integration **`magic_cards_assets`** (1.1.0 or newer for shapes). Without it the **Assets Library** button and the **Library…** buttons are not shown.

Files are stored in `<config>/www/magic-cards/images`, `…/icons` and `…/shapes` and are reachable as `/local/magic-cards/<kind>/<name>`.

> Files in `www/` are reachable without a login by anyone who knows the address. Do not store private pictures there.

## What you can do

- **Import** – several files at once. A file whose name already exists stays in the list with a hint, so you can rename it or tick *Overwrite*.
- **Search**, **rename**, **export**, **delete**.
- **Use** – the same library opens from the **Library…** button next to every image field (Image object, card background, Camera image URL, helpers).
- **Shapes** – the *Shapes* tab holds outlines saved from a Shape object (*Save to library…*), with their layers and look. The pencil-curve icon opens a shape in the Shape editor and saves it back. See [Shapes and the SVG editor](shapes-and-svg.md).
- **SVG editor** – draw an icon, import one from the library, save it back.

A shape file contains only the outline data and the look; the server refuses anything that looks like code or an external address.
