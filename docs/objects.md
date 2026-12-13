# Objects

Add objects with the **+ Object** button above the canvas (a menu of all object kinds with icons). Tick *add to selected* next to it to add the new object as a child of the selected one – any object can hold other objects. Every object has these shared settings, shown as blocks:

- **Layout** – position and size (px, %, or grid area), flex alignment of the content, overflow.
- **Shape** – rounded corners, circle (equal width and height + 50 % rounding).
- **Background** – colour, gradient or image.
- **Border**, **Shadow** – the same editors on every object.
- **Text**, **Colour**, **Typography** – font, size, weight, alignment, shadow.
- **Blend**, **Transition**, **Mask** – blend mode, animated changes, and masks.
- **Actions** – tap, double-tap and hold.
- **States** – the look in the states of an entity (see [States and themes](states-and-themes.md)).

Settings you do not use stay hidden – use **+ Add setting…** to bring them back. Number fields have arrows; Shift changes the value by 10.

## Object kinds

| Kind | Purpose |
| --- | --- |
| **Rectangle** | The basic shape: background (colour, gradient, image), corners, border, shadow. A circle is a rectangle with equal width and height and 50 % rounding. Often used as a base for other objects. |
| **Text** | Plain text, HTML or a `[[[ … ]]]` template. Alignment is in the Layout (flex) block, the font in the Text block. Long text: `white-space: nowrap` + `text-overflow: ellipsis` shortens it with “…”. |
| **Icon** | An `mdi:…` icon (or a template). Size: `--mdc-icon-size`, colour: `color`. With the *Tap* action it works as a button. |
| **Image** | An image from a URL, `/local/…` or a template (for example `entity.attributes.entity_picture` for album art). *Fill* cover / contain decides the cropping. |
| **Card** | Any other Home Assistant card (also custom) inside Magic Cards, for example `mini-graph-card`. You enter its configuration in YAML. Display cards (graphs) pass clicks through by default; *Pass clicks through* switches it for any card. Embedded cards take clicks also inside a Group or a Tabs page. See [Embedded cards](#embedded-cards) below. |
| **Buttons** | A row of buttons with an icon and / or text. Each button has its own action, entity and colours by state. Without an action a button does nothing. |
| **Slider** | Modes by domain: brightness, white temperature, colour (light), position (cover), volume / track position (media player), value (`input_number`, `number`). Shape: straight (horizontal / vertical) or arc. A sensor is display only. Supports texts with `{value}`, `{name}` …, ticks, thumb and a gradient fill. *Reverse direction* also changes the value (left = max). |
| **Select** | A dropdown for an `input_select` / `select` entity, or custom options stored in the browser (“Select on this card”) – such a select can determine the entity of other objects. |
| **Group** | A container for other objects. Without dimensions it adapts to its content. Layout: *Row*, *Column*, *Free* (X / Y), *Grid* (its own grid designer) or *Tabs*. *Import from library…* fills the group with a saved card. You move the whole group at once. |
| **Tabs** | A group whose objects are pages; only one page is shown at a time, with a strip of tab buttons, animations, a return-to-tab timer and an optional PIN lock per tab. See [Tabs](tabs.md). |
| **Shape** | A free outline drawn with lines and curves in the Shape editor (traced over the card below it), styled like other objects, usable as a mask, savable to the shape library. See [Shapes and the SVG editor](shapes-and-svg.md). |
| **Ticker** | A status line of short messages (items with an icon, text, condition and action) in the modes *Crawl*, *Roll* or *Activity* (a log of changes, optionally with a trend arrow). |
| **Media browser** | Choose what to play on a `media_player`: Music Assistant library tabs (playlists, albums, artists, tracks, radio) and the player's media browser, with search and three views. |
| **Check resolution** | A readout of the real usable area, screen size and pixel ratio of the device – put it on the wall tablet before you design for it. |
| **Song lyrics** | The text of the currently playing track from [LRCLIB](https://lrclib.net) according to a `media_player`. Timed text highlights the current line. |
| **Graph** | A history graph of a numeric entity (or attribute) for a chosen number of hours – line, fill, points, a bubble with the value on mouse-over. |
| **Gauge** | An arc with colour bands and a needle. Bands have a from / to range and a colour; “only up to the value” colours the bands only up to the current value. The value can come from an attribute (for example `current_temperature`). |
| **Camera** | An image from `camera.*` (refreshed picture or live stream), `image.*` or a URL with a refresh interval. Refreshing is flicker-free. Snapshot from go2rtc, Live / Snapshot button, digital zoom, “Show Camera live in…”. See [Camera and vacuum map](camera-and-vacuum.md). |
| **Vacuum map** | The position and path of a robot vacuum drawn over your own floor plan, aligned with move / size / rotate, perspective corners or numbered control points. See [Camera and vacuum map](camera-and-vacuum.md). |
| **Switch** | A sliding on / off switch with track and thumb colours for both states, texts in the track, icons in the thumb, vertical orientation and a configurable animation. Works with `switch`, `light`, `input_boolean`, `fan`, `lock`, `cover` and more. Without an entity it only changes the look. |
| **Keypad** | A numeric keypad with a display, fully stylable, with its own states. See [Card lock and keypad](lock-and-keypad.md). |
| **View switcher** | Dots or tabs (names, icons, both) for the views of the card. See [Layout](layout.md). |

## Added texts (slider, gauge)

The **Texts** block of a slider and a gauge holds any number of extra texts. Each text has:

- **Text / template** – placeholders `{value}`, `{num}`, `{unit}`, `{name}`, `{min}`, `{max}`, or a `[[[ … ]]]` template (use the **Template helper** button).
- **Position** – X / Y offset, font, size, weight, rotation.
- **Text colour**, **Text background**, **Background rounding**.
- **Padding X / Padding Y** – inner spacing of the text background. A bare number means px.
- **Text shadow** and **Box shadow** – shadows of the text and of its background box.

## Slider modes and countdown

A slider can also be used as a countdown: a timer that counts down to a time stamp. Countdown texts support placeholders such as `{time}`.

## Embedded cards

- A custom card whose code is loaded later than Magic Cards (for example through its own loader) is created again once its code is there, so it gets the data of Home Assistant normally.
- **The card looks different in the editor than on the dashboard?** The canvas and the narrow preview show the card scaled down. Some cards measure the space they have and change their layout by it (for example they hide a side panel) – scaled down they measure less. Switch the preview to **Preview: regular** to see the card 1:1.
- Clicks into objects do not work on the editor canvas (it is for selecting and moving) – try the card in the preview or on the dashboard.
- **Maxi Media Player** remembers the chosen player in the page address (`#media_player…`). In the edit mode of a dashboard Home Assistant rewrites the address and the choice jumps back – set `storePlayerInSessionStorage: true` in its YAML.

## Rotating and resizing on the canvas

- Drag a corner or side handle; **Shift** keeps the proportions, **Ctrl** resizes from the center, **Ctrl + Shift** both.
- Hold **Alt** and the corners turn into rotation handles – drag one to rotate the object around its center (**Alt + Shift** = steps of 15°).

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| Arrows / Shift + arrows / Alt + arrows | Move by 1 / 10 / 0.5 px |
| Ctrl + D | Duplicate |
| Ctrl + C / Ctrl + V | Copy / paste (several objects too) |
| Ctrl + G / Ctrl + Shift + G | Group / ungroup |
| Delete | Delete |
| Ctrl + Z / Ctrl + Y | Undo / redo |
