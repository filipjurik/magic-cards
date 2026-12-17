# Actions

Every object (and the card itself) can react to **Tap**, **Double-tap** and **Hold**. Objects without their own entity use the entity of the card.

The list in the editor is sorted alphabetically.

| Action | What it does |
| --- | --- |
| **Call service** | Calls any Home Assistant action. The domain and service are picked from a list, the fields depend on the service, and the **TEST** button tries it right away. Data may contain templates (evaluated at the moment of the click). |
| **Keypad key** | Makes an ordinary object behave as a key of a keypad: a digit, backspace, clear or enter (see [Card lock and keypad](lock-and-keypad.md)). |
| **Lock card** | Locks the card at once (see [Card lock and keypad](lock-and-keypad.md)). |
| **More info** | Opens the entity dialog. |
| **Navigate** | Goes to another dashboard / view. |
| **None** | Explicitly does nothing. |
| **Open popup** | Opens a popup picked from a list (a card that has *This card is a popup* turned on), optionally on a given view (see [Popups](popup.md)). |
| **Open URL** | Opens a website. |
| **Show Camera live in…** | (Camera object only) shows this camera live in another Camera object (see [Camera and vacuum map](camera-and-vacuum.md)). |
| **Switch card state** | Shows a chosen *card state* until it is switched off. |
| **Switch card view** | Next / previous / a specific view of the card (see [Layout](layout.md)). |
| **Switch tab** | Switches a Tabs object to a given tab (see [Tabs](tabs.md)). |
| **Switch theme** | Switches the theme of the Magic Cards on this device only: toggle light / dark, next theme, automatic, light, dark or one of your own themes (see [States and themes](states-and-themes.md)). |
| **Toggle** | Turns the entity on / off. |

An object that has its own action takes the click first: an action on a group does not fire when the click lands on an object inside it that has an action of its own.

## The service helper

The **Call service** action opens a helper that:

1. lets you pick the domain and the service (the list comes from your Home Assistant),
2. offers every field of that service with the right input (yes / no, number, choice, entity, text, JSON …),
3. lets each field be a fixed value, the value of a **Select** object on the card, the state or an attribute of an entity, JSON, or your own `[[[ … ]]]` template.

Values of templates are evaluated when the action is triggered.

## Firing a popup from another card

In any other card you can use the standard `fire-dom-event` action:

```yaml
tap_action:
  action: fire-dom-event
  magic_cards_popup:
    id: kitchen
```

See [Popups](popup.md) for all options.
