# Tabs

A **Tabs** object is a Group with the layout *Tabs* (**+ Object → Tabs**). Every object inside it is one **page**; only one page is shown at a time.

## Pages

- An object added into a Tabs object is wrapped into its own free Group that fills the whole tab, so you can place things by X / Y, or switch that group to *Grid*.
- Select a page to set its **Tab name**, **Tab icon**, **Value** and **Hide the button** (the tab still works, only its button is hidden).
- **Import from library…** (in the list of tabs) imports a saved card as a **new tab** or into an **existing tab**. The card keeps its layout (grid or X / Y) and size.

## The tab strip

- **Tab layout** – size and position of the Tabs object and where the strip is (top, bottom, left, right), its alignment and gap.
- **Buttons** – alignment, icon position (left, right, above), gap, radius, padding, icon size.
- **Color, Border, Shadow** – separate look for the normal and the active button. **Font** has its own section.
- **Scrolling strip** – when the buttons do not fit, the strip scrolls with the mouse wheel, by dragging or with a finger; arrows appear at the ends.

## Switching tabs

- A click on a tab button.
- The **Switch tab** action on any object (tap / hold / double tap, also buttons of a Buttons object): a named tab, the next or the previous one.
- **Entity** (`input_select` / `select`): the tab follows the entity – each tab's *Value* (default: its name) must match an option, and switching a tab selects that option.
- **Return to tab** + **… after (seconds)**: after the last click into the Tabs object the strip returns to the chosen tab.
- The last tab is remembered in the browser.

## Animation

*Slide*, *Fade*, *Zoom*, *Blur*, *Flip Y*, *Flip X* or *None*, with a duration. A single tab can have its own animation (select the tab → **Animation**): the tab being *opened* chooses the transition; **Use this animation also when leaving this tab** and **Invert when leaving this tab** (zoom in instead of out, slide the other way) are available too.

## Lock this tab

Select a tab → **Lock this tab**. The tab can still be opened, but its content is covered and a keypad appears on top until the right PIN is entered.

![A locked tab with the built-in keypad](images/tab-lock.webp)

- **PIN** – own for this tab, or the PIN of the card lock.
- **Keypad** – built-in (its look is set in Card tab → Card lock → Built-in keypad design) or your own objects with the *PIN keypad* role.
- **Blur / darken** – the tab content only (the card background stays sharp) or the whole area; normal, blurred, darkened or both, with blur, brightness and tint.
- Keypad position, **Lock again** (when the tab is left, after some seconds without touch, or only after a page reload), PIN length for automatic confirmation, wrong tries and pause.
- When you switch to a locked tab it is blurred / darkened from the start of the tab animation, and the keypad appears when the animation ends. Leaving the tab hides the keypad at once.

The lock does not run in the editor and protects only against accidental touches.
