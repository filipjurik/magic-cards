# SVG object and the SVG editor

## SVG object

The **SVG** object shows any SVG: one picked from the library, one imported from a file, or one you draw yourself with lines and curves (a blob, a cut-out, an outline traced from a picture). There is only one kind of SVG – it does not matter whether it has one layer or many. (The object used to be called *Shape*; older Shape objects and saved shapes keep working.)

### Using an SVG

- **From library…** picks an SVG from the [Assets Library](assets-library.md). A new object takes the proportions of the drawing; an existing one keeps its size and the drawing is fitted into it.
- **Draw SVG…** / **Edit SVG…** opens the SVG editor. Set the size and position of the object first; the part of the card (or the picture) under the object is shown as a background (*card below*, with an opacity slider) so you can trace it. Every line and curve is an editable layer.
- **Save to library…** stores the drawing as an SVG file (the layers stay separate paths, so it can be edited again).

### Colors

- **Own colors of the SVG** draws the file as it is: its colors, gradients and groups (an icon, a logo, a multi-color drawing). An SVG picked from the library starts in this mode.
- **One color or gradient** fills the whole drawing with the color of the object (or a gradient, with an optional stroke) – a silhouette or a mask. Drawing an SVG yourself starts in this mode.

The shadow, the animation, blend and mask work in both modes. Card and object states can change them like for other objects.

### More settings

- **More room to draw** – dragging the edge of the object on the canvas stretches the drawing with it. To make the area bigger without touching the drawing, open **Edit SVG…** and press **Area…**: enter how many px to add on the left, top, right and bottom (negative = take away). The drawing keeps its size and its place on the card; the object box grows and moves with it when you press **Apply to the shape**.
- **Fit to the drawing** crops the object box to the outline (the drawing stays in place).
- **Keep proportions** does not stretch the drawing when the object is resized; **Even-odd fill** (one color) makes overlapping parts holes.
- An SVG object can be a **mask** for another object (*Use this object as a mask*; it uses the outline). The object and the mask need a width and a height in px and an absolute position.
- The **Image** object shows pictures only (PNG, JPEG, WebP, GIF, AVIF). For an SVG use this object.

## SVG editor

The same editor is used for a free drawing (**SVG editor** in the left column – draw, import from or save to the Assets Library, animate) and for the drawing of an SVG object (**Edit SVG…**; **Apply to the shape** confirms).

- **Tools** – rectangle, ellipse, line and pen. With the pen click points, drag to pull out a curve, click the first point (or double-click) to finish. Layers can be hidden, reordered, duplicated and flipped.
- **Points** – select a path to see its points. Drag a point or its handles (**Alt** moves one handle only). **Double-click the outline** adds a point; double-click a point switches corner ⇄ smooth. **Alt + drag on a point** pulls out curve handles, **Alt + drag on the outline** adds and bends a point. **Delete** removes the point. Shift + click or a marquee selects several points.
- **Several layers** – Shift / Ctrl + click or a marquee; move, arrow keys and Delete work on all of them. **Ctrl + C / V / X / A / D** copy, paste, cut, select all, duplicate (also into another drawing).
- **Rotating** – hold **Alt** and the corners of the selection turn into rotation handles (Alt + Shift = 15° steps). **Ctrl** while dragging a size handle resizes from the center.
- **Combine (live)** – a layer can **Subtract**, **Union** or **Intersect** another one; both layers stay editable. *Merge permanently* turns the result into one path. **Merge layers** keeps only the resulting outline; **Merge selected** merges just the selected layers.
- **Outline** – **Simplify** fits an outline with a few smooth curves again; **Offset** adds a new layer with the outline grown (or shrunk with a negative number) by the same distance everywhere – exact for outlines made of straight edges; **Continue the path** extends an open line or curve.
- **Import ▾ / Export ▾** (SVG object) – *Import* adds the lines, curves and shapes of an SVG (from the library, a file or pasted code) as new layers, scaled to fit the object; transforms of the file are baked into the points; texts and pictures are skipped. *Export*: *Save to the library…*, *Download .svg*, *Copy SVG code*.
- **Outline thickness** (*outline* field) – a thinner drawing line for precise work; it does not change the drawing.
- **Timeline** – keys for move, rotate, scale, opacity, fill, stroke, drawing and morph; exported as CSS animation (morph as SMIL).
- **Snap** and **grid**; **Ctrl + mouse wheel** zooms around the pointer.

The window closes only with its own buttons, so an accidental click outside does not lose your work.
