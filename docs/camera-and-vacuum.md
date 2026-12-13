# Camera and vacuum map

## Camera

An image from `camera.*` (refreshed picture or live stream), `image.*` or a URL with a refresh interval. Refreshing is flicker-free. **Aspect ratio** (in *Size and position*) keeps the proportions.

- **Snapshot source** – *Home Assistant* uses the entity picture. *go2rtc frame* takes a frame of the main stream, which is sharper: fill in the **go2rtc address** (for example `http://192.168.0.20:1984`) and the **Stream name**; **Load streams from go2rtc** reads the names (needs `api: origin: "*"` in the go2rtc config).
- **https dashboards** – a dashboard opened over https cannot load an `http://` address (the browser blocks it). There the picture of the camera entity is shown automatically; use an https address of go2rtc to keep the sharper frame.
- **Show by default** – *Snapshot* or *Live stream*. **Live / Snapshot button on the picture** switches between them on the dashboard.
- **Loading…** – while a live stream starts, a spinner and a text are shown until the stream runs smoothly (at most 5 seconds).
- **Image fit / crop position**, **Blur**.

### Digital zoom

Turn on **Digital zoom** and the picture (snapshot or live stream) can be enlarged:

- mouse wheel zooms around the pointer, dragging moves the picture, zooming out fully returns the normal view;
- on a touch screen two fingers zoom and move, one finger moves the picture only while it is zoomed (otherwise the page scrolls);
- **Maximum zoom** limits the enlargement (6× by default);
- while a finger moves the zoomed picture, the page does not “pull to refresh” in the browser. A kiosk app (Kiosk Satellite, Fully Kiosk, the Home Assistant app) may have its own *Pull to refresh* – switch it off in the app settings.

### Show a camera live in another Camera object

Add a Camera object (best in its own, for example hidden, tab) and turn on **This camera is a live target**. On the small camera windows choose the action **Show Camera live in…** and pick the target. A tap opens the tab with the target showing the tapped camera live; a click anywhere (or Esc) returns to the previous tab.

## Vacuum map

Shows where a robot vacuum is and where it has driven – drawn over **your own picture** (a floor plan, a drawing, a photo).

### Map data

The object reads the map data that some vacuum integrations embed in a camera picture (the Valetudo format), for example `camera.dreame_d9_map_data` of the Dreame integration. This entity is usually **disabled**: Settings → Devices & services → Entities → search for `map_data` → ⚙ → *Enabled*. You can also enter the `vacuum.*` entity; its `camera.<name>_map_data` is used.

If the map of the vacuum itself is distorted, remap the home and make a backup of the map in the integration first – the card can bend the map, but a good map makes the alignment much easier.

### Align the map…

The walls of the vacuum are shown in a bright color over your picture.

- **Drag** moves the map, **mouse wheel** changes the size (Shift = finer), **Ctrl + wheel** only the width, **Alt + wheel** only the height, **Alt + drag** or a right-button drag rotates (Shift = 15° steps), arrow keys move by 1 px (Shift = 10 px).
- Buttons rotate by 90° or 1°, mirror, make narrower / wider / lower / taller, or fit the whole map again.
- **Card below** (with an opacity slider) shows the part of the card that lies under the object – for example a floor plan in the card background – so you can align the map to it directly.
- **Corners** – four handles for a 3D picture seen at an angle: drag each onto the same corner of the floor in your picture.
- **Points** – the most exact fit. Click a corner of the colored vacuum walls (the nearest wall corner is picked, orange number), then click the same corner in your picture (green number). Add more points the same way; between them the map stretches smoothly. Drag a green point to adjust it, right click deletes it.
- **Save** stores the alignment.

### Look

Walls in any color (or off), floor and rooms as colored areas, the path of the current or last cleaning, the robot and the charger as `mdi:` icons (or a dot) with color and size; the robot icon turns with the robot (*Icon direction correction* if it points the wrong way). The map refreshes when the integration updates it (at most every 1.5 s). The object is display only.
