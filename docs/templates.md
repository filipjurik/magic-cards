# Templates and the Template helper

Almost every field – text, colour, icon, image, CSS – can be a **JavaScript template** of the form:

```
[[[ return … ]]]
```

It is evaluated on every state change.

| Template | Result |
| --- | --- |
| `[[[ return entity.state ]]]` | The state of the object's (or the card's) entity |
| `[[[ return entity.attributes.friendly_name ]]]` | An attribute |
| `[[[ return states['sensor.temperature'].state + ' °C' ]]]` | Another entity |
| `[[[ return entity.state === 'on' ? 'orange' : 'gray' ]]]` | A colour by state |

Available variables: `entity` (the entity of the object, or of the card), `states` (all states), `hass`.

> **Security:** templates are JavaScript that runs in your browser with access to your Home Assistant. Only use templates you wrote or reviewed. See [Template library](library.md) for how imports handle them.

## Template helper

You do not have to write a template by hand. The **Template helper** button next to template-capable fields builds it by clicking:

1. Choose **what you want to find out** – the state or an attribute of an entity.
2. Add steps: **round**, **calculate** (add, subtract, multiply, divide), **convert to percent** (for example brightness 0–255 → %), **add text from an attribute**, **translate values**, **if … then …**, time and duration formatting.
3. The result is shown **live** and the finished `[[[ … ]]]` template is inserted into the field when you click **Insert into text**.

The helper can also build a **condition** (true / false) for places that need one. You can reopen the helper on a template it created and continue editing it.

## Placeholders without templates

Slider and gauge texts also accept simple placeholders: `{value}` (value with unit), `{num}`, `{unit}`, `{name}`, `{min}`, `{max}`.

## Keypad variables

In text objects you can show the code entered on a keypad with `[[[ return keypad.dots ]]]`. See [Card lock and keypad](lock-and-keypad.md).
