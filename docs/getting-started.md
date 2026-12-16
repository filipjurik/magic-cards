# Getting started

This page walks you through the editor and your first card.

## How Magic Cards works

A Magic Cards card is a canvas with **objects** on it. Every object has a position, a size, a look and – optionally – an entity, states and actions. The card itself has its own settings: entity, size, background, states and so on.

The card editor has these parts:

- **Card** – settings of the whole card (entity, size, background, corners, shadow, border, overflow, states, actions, lock, keypad).
- **Design** – the canvas with the objects. Add objects with the **+ Object** button (a menu of all object kinds), move them by dragging and resize them with the handles.
- **SVG editor** and **Assets Library** – in the left column (see [SVG object and the SVG editor](shapes-and-svg.md) and [Assets Library](assets-library.md)).
- **Full screen** – two steps: *Half full screen* and *Full screen*; Esc goes one step back.
- **Library** – export and import templates, My templates (see [Template library](library.md)).
- **Help** – the built-in help.
- **Preview** – the card as it will look on the dashboard.

The settings of the selected object are shown next to the canvas, split into collapsible blocks. Settings you have not changed stay hidden; add more with **+ Add setting…**.

## Your first card

1. Edit a dashboard → **Add card** → **Magic Cards**.
2. Open the **Card** tab and choose the **Card entity** (for example a light). Objects without their own entity inherit it.
3. Open **Design**.
4. Click **+ Object → Rectangle**. Drag it, resize it, and in its settings give it a background colour and rounded corners.
5. Click **+ Object → Text**. Type `{value}` or a [template](templates.md) into the text field and place the text over the rectangle.
6. Click **+ Object → Icon**, pick an `mdi:` icon and set its tap action to **Toggle**.
7. Use **States** to change the colour when the entity is `on` (see [States and themes](states-and-themes.md)).
8. Click **Save**.

## Card settings

In the **Card** tab you set:

- **Card entity** – objects without their own entity inherit it, as do the tap / hold actions.
- **Size** – fixed in px, or empty / in % so the card adapts to the dashboard column. When you use a % width, set the *preview width* so the canvas matches reality (see [Layout](layout.md)).
- **Background, corners, shadow, border** – the look of the card itself.
- **Overflow** – `visible` lets objects extend beyond the card (for example album art over the edge).
- **States** – states of the whole card, see [States and themes](states-and-themes.md).
- **Actions** – tap, double-tap and hold actions of the card, see [Actions](actions.md).
- **Card lock** and **Keypad** – see [Card lock and keypad](lock-and-keypad.md).
- **This card is a popup** – turns the card into a popup, see [Popups](popup.md).

## Working with objects

- **Select**: click an object on the canvas or in the layer list. Shift / Ctrl + click or dragging a rectangle selects several objects.
- **Move**: arrow keys move by 1 px, Shift + arrows by 10 px, Alt + arrows by 0.5 px.
- **Ctrl + D** duplicates, **Ctrl + C / Ctrl + V** copies and pastes (also several objects at once), **Delete** deletes, **Ctrl + Z / Ctrl + Y** undo / redo.
- **Group** (button or **Ctrl + G**) groups the selected objects; **Ctrl + Shift + G** ungroups. Groups move together and can arrange their children in a row or a column.
- **Layer list**: drag a row to change the order or to move an object into a group (drop on the middle of a group row to put it inside; hold Ctrl while dropping to group two objects). Click the arrow to collapse or expand a group. What is higher in the list is drawn on top.
- **Eye icon**: visible → hidden (also on the dashboard) → hidden *only in the editor* (red eye) → visible. The lock icon locks an object against moving.

More about every object kind is in [Objects](objects.md).
