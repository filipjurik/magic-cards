# Layout: views, grid and devices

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

Open the grid designer in the **Card** tab → **Layout**. Columns and rows are added with buttons and resized by dragging their headers; cells are selected by dragging the mouse and can be merged, split and named (the name of an area is the ID of an object). Objects with the *absolute* position stay freely placed above the grid.

## Preview on devices

Pick a device in the bar above the canvas (**Phone**, **Tablet**, **Computer**) to set the preview width to the approximate width of the place for the card. The dashed frame shows this place; if the card has a larger fixed width, the overflowing part is hatched.

The exact width is found with the **size from dashboard** button directly on that device.
