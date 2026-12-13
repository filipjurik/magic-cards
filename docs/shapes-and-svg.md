# Shapes and the SVG editor

## Shape object

A free shape drawn with lines and curves – a blob, a cut-out, an outline traced from a picture. After it is drawn it is styled like the other objects.

1. Add a **Shape** object and set its size and position first.
2. Press **Create shape…**. The **Shape editor** opens with the part of the card under the object as a background (*card below*, with an opacity slider), so you can trace it.
3. Draw the outline and press **Apply to the shape**.

After that the other settings appear: **Fill color**, **Gradient fill** (2–3 colors and an angle), **Stroke**, **Shape shadow** (outer and inner, follows the curve), **Shape animation**, blend and mask. Card and object states can change them.

- **Edit shape…** opens the editor again with all layers as you left them.
- **Fit to the shape** crops the object box to the outline (the shape stays in place).
- **Keep proportions** – the shape is not stretched when the object is resized. **Even-odd fill** makes overlapping parts holes.
- A Shape can be a **mask** for another object (*Use this object as a mask*); the mask may reach outside the object.

### Shape library

Needs the companion integration **Assets Library** (`magic_cards_assets`) 1.1.0 or newer.

- **Save to library…** stores the outline with all its layers and its look (color, gradient, stroke, shadow, animation) in the *Shapes* tab of the Assets Library.
- **From library…** loads a shape into the object; tick *Also apply the look* to take the colors and animation too.
- In the Assets Library the pencil-curve icon of a shape opens it in the Shape editor and saves it back into the same file.

## SVG editor

The same editor is used for icons (**SVG editor** in the left column of the card editor – draw, import from or save to the Assets Library, animate) and for the outline of a Shape object.

- **Tools** – rectangle, ellipse, line and pen. With the pen click points, drag to pull out a curve, click the first point (or double-click) to finish. Layers can be hidden, reordered, duplicated and flipped.
- **Points** – select a path to see its points. Drag a point or its handles (**Alt** moves one handle only). **Double-click the outline** adds a point; double-click a point switches corner ⇄ smooth. **Alt + drag on a point** pulls out curve handles, **Alt + drag on the outline** adds and bends a point. **Delete** removes the point. Shift + click or a marquee selects several points.
- **Several layers** – Shift / Ctrl + click or a marquee; move, arrow keys and Delete work on all of them. **Ctrl + C / V / X / A / D** copy, paste, cut, select all, duplicate (also into another drawing).
- **Rotating** – hold **Alt** and the corners of the selection turn into rotation handles (Alt + Shift = 15° steps). **Ctrl** while dragging a size handle resizes from the center.
- **Combine (live)** – a layer can **Subtract**, **Union** or **Intersect** another one; both layers stay editable. *Merge permanently* turns the result into one path. **Merge layers** (Shape editor) keeps only the resulting outline.
- **Outline thickness** (*outline* field in the top bar of the Shape editor) – a thinner drawing line for precise work; it does not change the shape.
- **Timeline** – keys for move, rotate, scale, opacity, fill, stroke, drawing and morph; exported as CSS animation (morph as SMIL).
- **Snap** and **grid**; **Ctrl + mouse wheel** zooms around the pointer.

The window closes only with its own buttons, so an accidental click outside does not lose your work.
