# Template library

The **Library** button opens a window with the tabs **My templates**, **Import** and **Export**. A template is a plain `.json` file – you can send it on, keep it as a backup or move it to another Home Assistant.

![My templates in the template library](images/card-library.png)

## Export

1. In the design select one or more objects (Shift / Ctrl + click adds more) and press **Export**, or on the **Export** tab pick **Whole card** (all views, states, settings, popup).
2. Give the template a name, a description and tags.
3. Press **Create the template**. Then download it as a file, copy it to the clipboard, or press **Save to My**.

### Entities

- For the **file**, entities are replaced with placeholders. The recipient picks their own on import. For each entity you can edit the name they will see. Sample values (state, attributes) help the preview look right even without their entities. Private attributes (location, entity picture, …) are not carried over.
- **Save to My** saves the template with the same placeholders as the file, so you can insert it many times and pick different entities each time. Entities you untick in the export window stay as they are.

### Images

Images from `/local/…` are embedded directly into the file (each max 400 kB, 2 MB in total). Larger ones stay as a link.

## Import

Drag a file into the window, paste the text, or paste an https address. Before inserting you see:

- a **preview** (drawn without the JS templates and actions: no code of a template runs until you insert it),
- the **entity selection** (replace the placeholders with your own entities),
- **warnings**.

You can add a card as a **new view**, insert it as **objects** into the current view (or into the selected group), or **replace** the whole card.

You can also import YAML of a `layout-card` configuration.

### Security

`[[[ … ]]]` templates are JavaScript that runs in your browser with access to your Home Assistant, so review a foreign template first. The import window lists templates, actions (for example `lock.unlock`), external addresses and missing embedded cards. Your consent is required to import a template with JS templates, card state conditions written in JavaScript, HTML that would run code, embedded cards (built-in ones too), actions that call a service or open a link, links written in text or SVG, controls of locks, alarms, scripts, covers and similar entities (also in a comma-separated list, or `all`), or extra card configuration. Ordinary controls such as switches and scenes need no consent. The option **Import without JS templates, actions, links and embedded cards** removes them. It also cleans the HTML of the template (with [DOMPurify](https://github.com/cure53/DOMPurify), bundled in the library file). The preview never runs code from a template: templates, actions and unsafe HTML are removed, embedded cards are drawn as a placeholder, and the preview cannot be clicked.

## My templates

My templates are stored per user in Home Assistant, so you see them on all your devices. One template can be at most about 3.5 MB. From My templates you can insert, preview or remove a template.

## File format

A template file looks like this (shortened):

```json
{
  "magic_cards_template": 1,
  "type": "object",
  "meta": { "id": "author/name", "name": "Name", "description": "", "author": "", "version": "1.0.0", "tags": [] },
  "slots": [ { "id": "s1", "domain": "light", "label": "Light" } ],
  "assets": [],
  "requires": { "custom_cards": [] },
  "payload": { "objects": [] }
}
```

`type` is `object` or `card`. Placeholders in the payload look like `@slot:s1@`.
