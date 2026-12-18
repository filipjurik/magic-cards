# Popups

Magic Cards includes a popup engine. It is loaded together with the card, so no extra resource is needed.

## A card as a popup

1. In the **Card** tab tick **This card is a popup** and enter a **name**. The card is hidden on the dashboard (you can turn that off with *Hide card on dashboard*).
2. In the **Popup settings** set the window: size, position, animation, background, closing and who may see it. The content of the window is always this card. If you do not enter a width and height, they are taken from the card.

## Opening a popup

- **From a Magic Cards object**: set the action to **Open popup** and pick the name (optionally the view to open on).
- **From any other card** with the standard `fire-dom-event` action:

  ```yaml
  tap_action:
    action: fire-dom-event
    magic_cards_popup:
      id: kitchen
  ```

  You can also pass the options directly, for example a card to show:

  ```yaml
  tap_action:
    action: fire-dom-event
    magic_cards_popup:
      title: Kitchen
      width: 500px
      height: 70vh
      position: bottom
      animation: slide
      card:
        type: entities
        entities:
          - light.kitchen
  ```

- **From a URL hash**: the popup opens when the address ends with its hash. The hash is the popup name (for example `#kitchen` for a popup named `kitchen`), so a link, a bookmark, an NFC tag or a **Navigate** action with `/dashboard-name/view#kitchen` opens it, no setting needed (`#popup-kitchen` works too). Want a different hash? Fill in **Own URL hash** in the popup settings. The hash also works when the page is loaded with it. Closing the popup removes the hash from the address, and the browser Back button closes it. Needs no integration.
- **From automations and scripts** with the service `magic_cards_popup.open` – this needs the optional integration, see below.
- **From JavaScript**: `window.MagicCardsPopup.open({ id: 'kitchen' })`, `window.MagicCardsPopup.close()`, `window.MagicCardsPopup.names()`.

## The separate popup card

The card `custom:magic-cards-popup` is a popup with a whole dashboard, a URL or any other card as the content (instead of a Magic Cards design). Its main options:

| Group | Options |
| --- | --- |
| Content (use one) | `card`, `dashboard` (+ `dashboard_mode`: `iframe` / `native`), `url` |
| Header | `title`, `show_header`, `close_button` |
| Size | `width`, `height`, `min_width`, `max_width`, `min_height`, `max_height`, `fullscreen_on_mobile` |
| Placement | `position` (`center`, `top`, `bottom`, `left`, `right`, corners, `pointer`), `offset_x`, `offset_y`, `margin` |
| Animation | `animation` (`none`, `fade`, `zoom`, `slide`, `slide-from-*`, `flip-x`, `flip-y`, `rotate`, `bounce`, `blur`), `duration`, `easing` |
| Backdrop and closing | `backdrop`, `backdrop_color`, `backdrop_blur`, `dismiss_on_backdrop`, `dismiss_on_escape`, `auto_close` |
| Look | `background`, `radius`, `border*`, `shadow*`, `css` |
| Access | `allowed_users`, `allowed_devices` |
| Behaviour | `when_open` (`stack`, `replace`, `queue`, `ignore`), `allow_remote` |

Use **Show code editor** in the card editor to see all options of a card.

## Optional integration: opening popups from automations

The services `magic_cards_popup.open` and `magic_cards_popup.close` come from the small companion integration **[Magic Cards Popup](https://github.com/filipjurik/magic-cards-popup)**. It also keeps a list of the browsers that loaded the card, so the editor can offer them in the *allowed devices* list. Install it (HACS custom repository, type **Integration**) and add this to `configuration.yaml`:

```yaml
magic_cards_popup:
```

Then restart Home Assistant. Example automation:

```yaml
action: magic_cards_popup.open
data:
  id: kitchen
  users: ["Jan"]        # optional, empty = everyone
  browser_id: tablet    # optional, only in this browser
```
