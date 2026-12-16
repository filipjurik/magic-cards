# Assets Library

The **Assets Library** keeps images and SVG files on the Home Assistant server, so you can reuse them in all cards. It needs the companion integration **`magic_cards_assets`**. Without it the **Assets Library** button and the **Library…** buttons are not shown.

The library knows two kinds of files:

- **Images** – PNG, JPEG, WebP, GIF, AVIF. Used by the Image object, backgrounds and so on.
- **SVG** – SVG files, whether they have one layer or many. Used by the **SVG** object (see [SVG object and the SVG editor](shapes-and-svg.md)). Older saved shapes (`.json`) are listed as SVG too and still load with their look.

Files are stored in `<config>/www/magic-cards/…` and are reachable as `/local/magic-cards/…`.

> Files in `www/` are reachable without a login by anyone who knows the address. Do not store private pictures there.

## What you can do

- **Import** – several files at once. A file whose name already exists stays in the list with a hint, so you can rename it or tick *Overwrite*.
- **Search**, **rename**, **export**, **delete**.
- **Use** – the same library opens from the **Library…** button next to every image field (Image object, card background, Camera image URL, helpers) and from **From library…** in the SVG object.
- **SVG editor** – draw an SVG, import one from the library, save it back; the pencil-curve icon of an SVG card opens it in the editor.
- **Save to library…** in an SVG object stores its drawing as an SVG file.

An SVG file must not contain scripts or external links; the server refuses them.
