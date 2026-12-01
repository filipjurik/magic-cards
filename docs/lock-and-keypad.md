# Card lock and keypad

## Card lock

**Card lock** (**Card** tab, section *Card lock*) locks the whole card after some seconds without touch. The card is blurred and / or darkened (or brightened) and a lock icon appears in the middle. A tap opens a numeric keypad and the right PIN unlocks the card.

1. Set the PIN with **Set PIN…** (it is stored only as a salted hash).
2. Turn on **Lock enabled** and choose the time.
3. Optional: lock on page load, tint, icon, a pause after wrong tries, and the **Lock card** action (tap / hold on any object) that locks at once.

> The lock protects against accidental or childish touches, not against someone with access to Home Assistant (the same entities can be controlled elsewhere). It does not run in the editor preview – only through the **Lock card** action.

### Your own lock screen

You can design the lock yourself with ordinary objects. Open the settings of an object (or a Group), section **Card lock role**, and choose:

- **Lock screen** – shown on top of the blurred card instead of the built-in icon; tapping it opens the PIN part.
- **PIN keypad** – shown after the tap; put a whole **Keypad** object or your own keys into a Group and mark the group.

Marked objects are hidden while the card is unlocked (in the designer they are always visible). It works also on cards with views. While the card is locked, the Enter key (and the confirm of the Keypad object) checks the PIN.

Without marked objects or a popup the built-in icon and keypad are used; the keypad look is set in **Built-in keypad design**.

### PIN in a popup

Make a popup card (*This card is a popup*) with a Keypad object and pick it in **Enter the PIN in a popup**. A tap on the locked card opens it and it closes after unlocking. The popup card should not have a lock role or a lock of its own.

## Keypad object

A numeric keypad with a display. It is fully stylable (key and display colour, rounding, border, shadow, fonts, pressed look, function key icons and texts) and has its own states, so for example the keys can change colour with the state of an alarm.

**Code and action** decides what happens when the code is confirmed (the ✓ key, or automatically after a set number of digits):

| Option | Behaviour |
| --- | --- |
| **Alarm panel** | Calls `alarm_control_panel.alarm_disarm` / `alarm_arm_*` on the object entity (for example `alarm_control_panel.alarmo`) with the entered code. “Automatic” arms the alarm when it is disarmed and disarms it otherwise. Turn on *Show the entity state* in the Display block to see “Armed away” etc. when nothing is typed. |
| **Call a service** | Any `domain.service` with JSON data; write `{{code}}` where the code should go. |
| **Write the code into an entity** | `input_text`, `text` or `input_number` via `set_value`. |
| **Only fire an event** | The card fires `mcd2-keypad` with `detail.code`; nothing else happens. |

A wrong code (the service fails) shakes the display; a correct one flashes it. Other options: random key positions, a code length for automatic confirmation, clearing a half-entered code after some seconds, vibration, digit labels, and which keys are in the bottom corners.

## Keypad key action

Build a keypad of any shape from ordinary objects: give each object the **Keypad key** action (a digit, backspace, clear or enter). Show the entered code in any text object with the template:

```
[[[ return keypad.dots ]]]
```

Other variables: `keypad.value`, `keypad.length`, `keypad.state` (state of the keypad entity), `keypad.fb` (`ok` / `bad` after a confirmation), `keypad.locked`.

What **Enter** does is set in the **Card** tab, section *Keypad*, with the same options as the Keypad object.
