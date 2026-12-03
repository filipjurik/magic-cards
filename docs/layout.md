# Layout: views, grid, responsive layouts and devices

## Views

A card can hold several screens called **views**.

- **+ View** (above the **Card / Design** buttons) adds a new view with an empty canvas. What you already have is the *Main* view.
- Each view has its own objects, grid and background. The size is the same as the main card unless you tick *Custom size*.
- **Object on all views**: use the layers icon in the object list.
- **Switching**: the **View switcher** object, the **Switch card view** action, or swiping.
- **Transition**: slide / fade / no animation, duration in ms and blur.
- A popup can open the card on a specific view: `magic_cards_popup: { id: media, page: v2 }`.

## Grid

Instead of free placement (left / top) you can arrange objects in a **grid**: you set columns, rows and named areas, and assign an area to an object. The card then adapts to the width – good for mobile.

Open the grid designer in the **Card** tab → **Layout** with **Open the grid designer**. It opens in its own large window: the settings and a **live preview** of the card are on the left, the grid is on the right. Columns and rows are added with buttons and resized by dragging their headers or by typing (`1fr`, `120px`, `auto`); cells are selected by dragging the mouse and can be merged, split and named (the name of an area is the ID of an object). The sizes are shown at their real size while there is room and shrink proportionally when there is not. **Cancel** undoes everything you changed in the window. Objects with the *absolute* position stay freely placed above the grid. An object that is not in any area is placed automatically.

On the canvas the cells of the grid are drawn as white dashed lines (switch them off with **grid lines** above the canvas).

## Responsive layouts

One card can have a different layout at different widths – for example wide on a desktop and stacked in a column on a phone.

- In the left column, group **CARD LAYOUT**: **Default** is the base card. **Add layout** creates a layout for cards up to a given width (*max width*, in px); it starts as a copy of the default one.
- While a layout is selected, the canvas and the preview show the card at that width and **everything you change is saved only in this layout**: the mode (grid / X–Y), the grid (edited in the grid designer window), the card height, positions and sizes of objects and their look (colors, fonts, thickness, icons, padding …). Only the differences from the default layout are stored, so a later change of the default layout also shows in the layout where you did not override it.
- **Shared by all layouts:** entities, actions, names and the list and order of objects (adding or deleting an object).
- On the dashboard the card uses the layout with the smallest *max width* that is at least as wide as the card. It follows the real width of the card, so it reacts to the dashboard column and to rotating the phone. A card wider than all layouts uses the default layout.
- Layouts are stored in the card configuration as `layouts:` and are part of a template exported as *Whole card*.

## Preview on devices

Pick a device in the bar above the canvas (**Phone**, **Tablet**, **Computer**) to set the preview width to the approximate width of the place for the card. The dashed frame shows this place; if the card has a larger fixed width, the overflowing part is hatched.

The exact width is found with the **size from dashboard** button directly on that device.
