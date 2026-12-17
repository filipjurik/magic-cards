# States and themes

## States

**States** change the look of the card or of an object according to an entity, without writing templates. You add a state (for example `on`, `> 25`, `playing`) and in it you set only what should change – colour, icon, visibility, position …

- States can be combined with the conditions **and** / **or**.
- **Hide** inside a state hides the object completely.
- The **State preview** switch above the canvas shows how the card looks in the selected state.
- There are *card states* (**Card** tab → **Add state**) and *object states* (the **States** block of an object). The position and size of objects can be stored per card state.
- The order of settings inside an object state is the same as in the object itself.

## Light and dark theme

Magic Cards can store a **light** and a **dark** look of one card. You design the card once; the other theme stores only what is different.

- In the left column, under the card states, click **Dark theme** (or **Light theme**). If the canvas is empty you start building the card directly in that theme; otherwise the new theme starts as a copy of the first one and only your changes are stored.
- The theme bar above the canvas switches the theme you are editing. The card on the dashboard follows the Home Assistant theme (light / dark).
- **Always dark** – the card is always drawn in the dark theme, even when Home Assistant uses a light theme.
- **Keep the other theme unchanged** – while you edit one theme, the look of the other theme stays as it is. New, deleted and reordered objects, entities and actions are still shared. Turn it off to let the other theme follow your changes wherever it has no changes of its own.
- **Remove the dark theme** deletes the dark variant; the card then stays in the remaining theme and applies in both modes.

### Your own themes

Besides light and dark you can have any number of **named themes** (for example *Christmas*).

- **+ Theme** in the theme bar asks for a name. The new theme starts as a copy of the base theme and stores only your changes.
- Every theme has a **Duplicate** button (a copy under a new name, for example *Dark* → *Dark Christmas*). Your own themes also have **Rename** (the actions that point to the old name follow) and a trash icon.
- Editing the base theme with **Keep the other themes unchanged** turned on leaves all other themes as they are. With the option off, the other themes take a change wherever they have no value of their own.
- Named themes never switch automatically: only light and dark follow the Home Assistant mode. A named theme is chosen with the **Switch theme** action.

### Switching the theme

The action **Switch theme** (see [Actions](actions.md)) changes the theme of the Magic Cards **on this device only** (it is remembered in the browser; other devices and the Home Assistant theme are not changed): *Toggle light / dark*, *Next theme*, *Automatic* (follows the Home Assistant mode again), *Light*, *Dark* or one of your own themes. A device choice overrides the automatic mode, and *Always dark* forces the dark theme.

Note that the visibility of an object (hidden / hidden in the editor) is part of the theme difference, so it can differ between the light and the dark theme.
