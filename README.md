# Elstar dashboard

<!-- ha-marketplace:exclude-start -->
[![Open Elstar in the Marketplace of your Home Assistant](https://img.shields.io/badge/Marketplace-available-41BDF5)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Mrtnvw&repository=elstar-dashboard&category=plugin) [![Latest version](https://img.shields.io/github/v/release/Mrtnvw/elstar-dashboard)](https://github.com/Mrtnvw/elstar-dashboard/releases/latest) [![Number of downloads](https://img.shields.io/github/downloads/Mrtnvw/elstar-dashboard/total)](https://github.com/Mrtnvw/elstar-dashboard/releases)

**English** · [Nederlands](README.nl.md)
<!-- ha-marketplace:exclude-end -->

<img src="images/elstar.webp" alt="A desk with Elstar on a monitor and on a phone, half in the evening and half by day. Text: Elstar, a glass-inspired dashboard for Home Assistant. Made for phone and desktop">

A dashboard for Home Assistant in a glass style. It builds itself from the areas and devices you already have, with one version for your phone and one for a large screen.

<!-- ha-marketplace:exclude-start -->
[![Install Elstar](images/install.svg)](#install)

You open four links and then add the dashboard. There is no code to write.
<!-- ha-marketplace:exclude-end -->

- Elstar makes the pages for rooms, lights, climate, energy and calendar from your areas. You don't copy YAML or look up entity names.
- The cards show how things are. You tap a card to get the controls.
- Tabs, pop-ups and switches are animated, as in a phone app.
- There is a light and a dark version, in English, Dutch and German.

All pictures show an invented home.

**On this page:** [Install](#install) · [Add the dashboard](#add-the-dashboard) · [Your start page](#make-it-your-start-page) · [What you need](#what-you-need) · [What it does](#what-it-does) · [What you see](#what-you-see) · [Movement and touch](#movement-and-touch) · [Make it yours](#make-it-yours) · [Style guide](docs/style-guide.md) · [Updates](#updates) · [Questions](#questions)

<!-- ha-marketplace:exclude-start -->
## Install

You need Home Assistant 2026.11 or newer. Each link opens your own Home Assistant, in the Marketplace (called HACS in older versions). Choose **Install** there. The first time, the Marketplace shows what to be careful with.

1. [button-card](https://my.home-assistant.io/redirect/hacs_repository/?owner=custom-cards&repository=button-card&category=plugin) (required)
2. [Bubble Card](https://my.home-assistant.io/redirect/hacs_repository/?owner=Clooos&repository=Bubble-Card&category=plugin) (required)
3. [Elstar theme](https://my.home-assistant.io/redirect/hacs_repository/?owner=Mrtnvw&repository=elstar-theme&category=theme)
4. [Elstar dashboard](https://my.home-assistant.io/redirect/hacs_repository/?owner=Mrtnvw&repository=elstar-dashboard&category=plugin)
5. If you like, for [exactly what you see in the pictures](#what-you-need): [Plotly Graph Card](https://my.home-assistant.io/redirect/hacs_repository/?owner=dbuezas&repository=lovelace-plotly-graph-card&category=plugin), [Calendar Card Pro](https://my.home-assistant.io/redirect/hacs_repository/?owner=alexpfau&repository=calendar-card-pro&category=plugin), [Power Flow Card Plus](https://my.home-assistant.io/redirect/hacs_repository/?owner=flixlix&repository=power-flow-card-plus&category=plugin) and [Kiosk Mode](https://my.home-assistant.io/redirect/hacs_repository/?owner=NemesisRE&repository=kiosk-mode&category=plugin)

Then [add the dashboard](#add-the-dashboard).
<!-- ha-marketplace:exclude-end -->

## Add the dashboard

1. **Reload the page** after installing. On a phone, close the app and open it again.
2. Go to **Settings > Dashboards** and choose **Add dashboard**.
3. Scroll down to **Community dashboards**, pick **Elstar** and choose **Create**. You find it in the sidebar.

![The window Add dashboard, with Elstar under Community dashboards](images/add-dashboard.webp)

**Don't see that heading?** It exists only when a community dashboard is installed. So check that Elstar dashboard is installed, and reload the page once more. In another language it has another name: in Dutch it is "Community-dashboards".

The dashboard uses the Elstar theme by itself once that is installed. You don't have to choose a theme in your profile.

| Dashboard | What it shows |
|---|---|
| **Elstar** | the phone version on a small screen, the large version from 1000 px wide. It switches when you turn a tablet |
| **Elstar Mobile** | always the phone version |
| **Elstar Desktop** | always the large version |

## Make it your start page

So that Home Assistant opens with Elstar, on every device:

1. Open [your profile](https://my.home-assistant.io/redirect/profile/), or click your name at the bottom of the sidebar.
2. Choose **Appearance**.
3. At **Dashboard**, pick **Elstar**.

You do this once. Home Assistant keeps this choice with your account, not with the device, so it counts on your phone and on your computer. The dashboard **Elstar** picks the right version on each of them.

- **For everyone at home:** go to **Settings > Dashboards**, open the menu next to Elstar and choose **Set as default**. It counts for everyone who has not chosen a dashboard of their own.
- **One device that must always show the same version**, such as a tablet on the wall: give it its own user, and pick **Elstar Mobile** or **Elstar Desktop** in that user's profile.

## What you need

Home Assistant 2026.11 or newer, and these from its Marketplace (called HACS in older versions):

| Name | | What it does here |
|---|---|---|
| [button-card](https://github.com/custom-cards/button-card) | **required**, version 7 or newer | draws the cards |
| [Bubble Card](https://github.com/Clooos/Bubble-Card) | **required** | opens the pop-ups |
| [Elstar theme](https://github.com/Mrtnvw/elstar-theme) | recommended | the right colours in light and dark |
| [Plotly Graph Card](https://github.com/dbuezas/lovelace-plotly-graph-card) | nicer with it | the graphs of temperature and power |
| [Calendar Card Pro](https://github.com/alexpfau/calendar-card-pro) | nicer with it | the calendar view |
| [Power Flow Card Plus](https://github.com/flixlix/power-flow-card-plus) | nicer with it | where power comes from and goes to |
| [Kiosk Mode](https://github.com/NemesisRE/kiosk-mode) | nicer with it | hides the menu of Home Assistant |

Install all of them to get exactly what you see in the pictures. Without the "nicer with it" ones Elstar still works: it uses Home Assistant's own graph and calendar cards, or leaves that part out. Add one later and it is picked up by itself.

The Marketplace does not install these for you. If a required one is missing, the dashboard says which and links to it.

## What it does

The home page has a status card. When nothing is wrong it shows one green line, "All good". If a window is open, a smoke detector is offline or a leak sensor is wet, the card shows that instead, with the room it is in and the most serious first. A garage door or gate only counts after it has been open for ten minutes. Low batteries are on a grey line below it. Administrators also get a row when updates are waiting, and it shows the progress while one is installed. A timer, music or the solar panels show as a small chip while they are on.

A sensor that is offline is shown as offline, not as "closed" or "safe". If a calendar can't be reached, Elstar says which one and doesn't show an empty day. If a switch gets no answer, it goes back and tells you why, with a button to try again.

The colours have a fixed meaning: orange is heat or attention, amber is light, blue is cold or power, green is fine and red is danger. Ordinary settings are grey.

The phone version is one column that you can use with one thumb. Turn the phone on its side and most iPhones show two columns above a lower tab bar. An open iPhone Duo and a tablet held upright have two columns as well. The large version has a sidebar with the clock, the weather and who is home, and up to three columns next to it. Both are made of the same parts. You add one dashboard, and it shows the version that fits the screen.

The dashboard is built again every time you open it, so a new lamp appears by itself. Your settings are kept in your own Home Assistant, and an update doesn't overwrite them.

## What you see

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/hero-dark.webp">
  <img src="images/hero-light.webp" alt="Elstar Desktop on a large screen with Elstar Mobile next to it">
</picture>

![Elstar Mobile in light: home, a room, energy and climate](images/phone-light.webp)

| View | What is there |
|---|---|
| **Home** | Greeting and weather, who is home, power, temperature and lights, what is on now, status, climate, today and tomorrow in your calendar and your rooms |
| **Energy** | Where your power comes from and goes to at this moment, today's totals, what uses the most, and a graph of the last 24 hours |
| **Climate** | Every thermostat, the temperature and humidity in the other rooms, and a graph |
| **Calendar** | The next two weeks from all your calendars, and your to-do lists, by due date or in the order of the list itself |
| **More** | All lights, status, automations, your own modes such as Holiday, and maintenance, with a direct way to the updates and the open repairs of Home Assistant, and a note when something needs a restart. **Home** then has a row to restart as well |

A view that has nothing to show is left out, so without a calendar there is no calendar tab.

Tap a room to open it. You see its scenes, climate, windows, lights, blinds, media, devices and automations. The scene you chose last stays lit.

A room with a sensor for CO₂ or particles (PM2.5) says whether the air is good, fair or poor. The worst of the two counts:

| | Good | Fair | Poor |
| --- | --- | --- | --- |
| CO₂ | up to 1000 ppm | up to 2000 ppm | above 2000 ppm |
| PM2.5 | up to 12 µg/m³ | up to 35 µg/m³ | above 35 µg/m³ |

A fan or air purifier is there too, with its speeds and modes when it has them.

![A room on a large screen](images/desktop-room.webp)

![Energy on a large screen in dark](images/desktop-energy.webp)

![Elstar Mobile in dark: home, a room, calendar and more](images/phone-dark.webp)

![Someone at the door, the Cameras view, a room with its camera and the recordings](images/phone-cameras.webp)

![Elstar Mobile on an open iPhone Duo and on an iPhone on its side](images/phone-wide.webp)

The camera pictures were made for this page and don't show a real house.

## Movement and touch

![Switching tabs, opening a room, a switch and hold to restart](images/motion.gif)

- When you switch tabs, the highlight slides to the new tab while the view changes.
- A pop-up opens from the card you tapped.
- A switch moves as soon as you tap it. It doesn't wait for the lamp to answer.
- To unlock a door or restart Home Assistant you hold the button for 1.2 seconds. If you let go earlier, nothing happens. Locking the door again is one tap. While Home Assistant restarts the dashboard freezes for a moment and may load again.
- After "All lights off" you see a tick when all lights are off, and not before.
- Small buttons have a larger touch area than you see.
- Every button also works with the keyboard: Tab to move, Enter or space to press, Escape to close a pop-up. Screen readers read out its name and what it does.
- Every view has its own background colours. On a large screen the weather card follows the sun, and shows rain when it rains.

Elstar follows your device if you have asked it for reduced motion, less transparency or more contrast, or use a contrast theme in Windows. You can also switch the animations off in the settings.

The [style guide](docs/style-guide.md) describes every colour, size and movement.

## It shows what your areas contain

Assign your devices to areas under **Settings > Areas, labels & zones**. Every area becomes a room.

- Name a lamp "Kitchen ceiling" in the area "Kitchen", and it shows as "Ceiling".
- Give an area an icon, and the room uses it.
- Hidden entities stay hidden.
- Energy comes from Home Assistant's own energy dashboard, if you have set that up.
- Scenes, automations, thermostats and sensors show in the area they are assigned to.

The status card watches smoke, gas, carbon monoxide and leak sensors, doors and windows, garage doors that stay open, and batteries that are under 20% or report that they are low. **It is a display, not an alarm.** Keep using a real alarm and notifications for your safety.

## Make it yours

Under **More > Dashboard settings** you change the dashboard without any code. Everything is optional.

| Setting | YAML key | Without it |
|---|---|---|
| Name | `name` | Home |
| Weather | `weather_entity` | your first weather entity |
| Indoor temperature | `indoor_entity` | the first room with a thermostat |
| Power from the grid now | `power_entity` | taken from the energy dashboard |
| Solar power now | `solar_entity` | taken from the energy dashboard, several inverters are added up |
| Battery power now | `battery_entity` | taken from the energy dashboard |
| Electricity price | `price_entity` | not shown |
| Calendars | `calendars` | all of them |
| To-do lists | `todo` | all of them |
| Order of to-do lists: by due date (`due`) or the list's own order (`own`) | `todo_order` | `due` |
| Switches to show as modes under More | `modes` | none |
| People | `people` | everyone with a tracked device |
| Cameras | `cameras` | none |
| Folder with recordings | `recordings` | not shown, see [below](#live-picture-and-recordings) |
| Doorbell | `doorbell` | found by itself, see [below](#doorbell) |
| Tabs on the phone, three at most | `tabs` | Energy, Climate and Calendar |
| Number of room tiles | `room_tiles` | 4 |
| Rooms to show first | `area_order` | by floor, then by name |
| Rooms to hide | `hide_areas` | none |
| Outdoor areas: their lights don't count for "Lights on" and "All lights off" | `outdoor_areas` | none |
| Entities to hide | `hide` | none |
| Start in kiosk mode | `hide_header` | off |
| Share the kiosk switch between devices | `kiosk_entity` | each device has its own |
| Electric car | `car` | not shown, see [below](#your-electric-car) |
| Animations | `animations` | on |

### Tab bar and cameras

On a phone, Home and More are always in the bar at the bottom. You choose the three tabs in between: drag them into the order you want, remove them with the cross and add others. Anything not in the bar is a row under More. The choice counts for everyone who uses the dashboard.

A camera that belongs to an area is in the pop-up of that room by itself. The picture only loads while the pop-up is open. Don't want it there? Add the camera to **Entities to hide**.

Choose your cameras under **Cameras** and they get a view of their own too. You can then pick that view as a tab. Below a picture you see when it was taken, if the camera tells. Views you add yourself through `extra_views` can be a tab too, if they have a `path` of letters, digits and dashes. A view of the type `panel` can't.

```yaml
strategy:
  type: custom:elstar
  cameras: [camera.front_door, camera.garden]
  tabs: [cameras, energy, calendar]     # also: climate, car, or the path of your own view
```

### Live picture and recordings

Tap a camera for its live picture. Most cameras open in Home Assistant's own window. Cameras of the integration [Anker eufy Home Security](https://github.com/alaraun/homeassistant-eufy-home-security) open in a pop-up of Elstar with a button to talk, for the models that can. The camera only sends while that pop-up is open, and stops after two minutes to save its battery. Talking needs an `https` address, because a browser doesn't give the microphone to a page without one.

Does your camera save clips in Home Assistant's media folder? Fill in that folder at **Folder with recordings**, and the Cameras view has a row **Recordings**. You see the clips per day, pick a camera and play them in the same list. Elstar only reads the folder; it doesn't record and doesn't delete anything.

It works for a folder with a folder for every camera in it, and clips whose names start with the date and time, such as `2027-01-31_18-05-00_Garden_motion.mp4`. The integration for eufy saves them like that in `eufy_home_security`.

```yaml
strategy:
  type: custom:elstar
  cameras: [camera.front_door, camera.garden]
  recordings: eufy_home_security        # in My media, or a full media-source:// address
```

### Doorbell

When someone rings, the camera of the doorbell appears at the top of the home view, with live video. It goes away after two minutes, or when you tap the cross. You only see it when the home view is open: it isn't a notification.

Elstar finds the doorbell by itself if Home Assistant knows it as a doorbell and the camera belongs to the same device, as with Ring, Nest, DoorBird and Reolink. Do you have a separate button and camera? Choose both under **Doorbell** in the settings.

```yaml
strategy:
  type: custom:elstar
  doorbell:
    button: binary_sensor.front_door_bell   # or an event, button or toggle
    camera: camera.front_door
```

### Kiosk mode

With [Kiosk Mode](https://github.com/NemesisRE/kiosk-mode) installed, a switch under **More** hides the menu and sidebar of Home Assistant, on that device only. Would you rather share it? Create a toggle helper and choose it in the settings. On pages outside the dashboard, such as Settings, the sidebar comes back, so you can always return.

Did you lock yourself out? Add `?disable_km` to the address, and the menu is back.

### Wall panel with Kiosk Satellite

[Kiosk Satellite](https://github.com/jxlarrea/kiosk-satellite) shows your dashboard full screen on an Android wall panel or a smart display, such as the Lenovo ThinkSmart View. Elstar recognises it by itself:

- The columns fit the screen when Kiosk Satellite hides the sidebar. You don't need Kiosk Mode for that, and its switch under **More** is not shown there.
- Cards have no blur behind them and pop-ups are solid, because blur is a lot of work for a slow panel.

On any large touch screen, the rows in Elstar's own sidebar are higher and the sidebar stays in place while you scroll.

For the ThinkSmart View (1280 x 800):

1. In Kiosk Satellite, turn on **HA kiosk mode** in the settings for Home Assistant.
2. Is everything too small? Set **Zoom level** under **Settings > Web Browsing** to 1.25x at most. All three columns still fit then. Above that you get the phone version.
3. Give the panel its own Home Assistant user without administrator rights. The rows that lead to the settings of Home Assistant are then left out, and that matters because Kiosk Satellite also hides the sidebar on those pages.

This was tested in a browser at the size of the ThinkSmart View with Kiosk Satellite's own scripts, not on the device itself.

### Your electric car

Do you charge at home? Choose the sensors of your car and charger under **Electric car** in the settings. You then get a row on the Energy view and under More, and on the home page while the car is plugged in. Tap it for the battery, the charging plan and the settings. You can also pick **Car** as a tab on the phone: it then has a view of its own, and the row under More goes away. Everything is optional, as long as there is a battery or a charger.

```yaml
strategy:
  type: custom:elstar
  car:
    battery: sensor.car_battery           # in %
    range: sensor.car_range
    power: sensor.charger_power           # charging, above 100 W
    plug: binary_sensor.charger_plug      # on when the car is plugged in
    mode: input_select.charge_mode        # or the select of your charger
    target: input_select.charge_target    # or a number
    departure: input_datetime.car_departure
    start: input_datetime.charge_start    # the plan, also a sensor with a time
    end: input_datetime.charge_end
    waiting: binary_sensor.waiting_for_prices  # on while the plan waits for new prices
    refresh: script.car_refresh           # asks the car for new data
```

A choice of two to four short options becomes a row of buttons, anything longer a list. **Elstar shows and sets, it does not control the charger.** Working out the cheapest hours and starting or stopping is up to your own automations or your charger.

### Your own cards

In the raw configuration editor you can add your own content. `links` puts extra links in the sidebar of the large version: a page in Home Assistant such as `/history`, or a web address, which opens in a new tab. `language` (`en`, `nl` or `de`), `background` and `energy: false` are there too.

```yaml
strategy:
  type: custom:elstar
  extra_cards:              # shown on the home view
    - type: custom:button-card
      template: th          # the glass card
      entity: sensor.washing_machine
      custom_fields:
        c: |
          [[[ const h = variables.h;
              return h.row('mdi:washing-machine', h.C.blue, 'Washing machine', entity.state, '', false); ]]]
  extra_views:              # on a phone also a row under More, or a tab
    - title: Garden
      path: garden
      cards: []
```

The [style guide](docs/style-guide.md#build-your-own-card) shows which building blocks you can use, so that your card matches the rest.

## Updates

Updates appear under **Settings > Updates**, like any other. Your settings live in your own dashboard, so an update does not overwrite them. Reload the page after updating.

Don't use **Take control** if you want to keep getting updates: that turns the dashboard into a fixed copy.

## Questions

**Does it work on a tablet?** Yes. **Elstar** shows the phone version when you hold it upright, with two columns, and the large version when there is room for it.

**Does it work on an iPhone Duo?** Yes. Closed you get one column, open you get two, and the fold runs between them. The tab bar and the pop-ups stay clear of the strip where iOS puts the clock and the camera. This was built with the sizes Apple publishes and tested in a simulated screen, not on the phone itself. If something looks wrong on yours, please open an issue.

**Can my phone and my computer open with a different dashboard?** Not with one account: Home Assistant uses the same start page on all your devices. **Elstar** solves that by adapting to the screen.

**Does it work on Android and Windows?** It is an ordinary web page inside Home Assistant, so yes. It is designed for an iPhone and a Mac, and uses the font of your own device, so letters may look a little different.

**Does Elstar send anything anywhere?** No. It runs in your browser and only talks to your own Home Assistant.

**Something is missing or wrong?** Open an [issue](https://github.com/Mrtnvw/elstar-dashboard/issues), with your version of Home Assistant and a picture. Check the picture for names and addresses first.

## Built on

[button-card](https://github.com/custom-cards/button-card) (MIT) and [Bubble Card](https://github.com/Clooos/Bubble-Card) (MIT), and if you install them [Plotly Graph Card](https://github.com/dbuezas/lovelace-plotly-graph-card), [Calendar Card Pro](https://github.com/alexpfau/calendar-card-pro), [Power Flow Card Plus](https://github.com/flixlix/power-flow-card-plus) and [Kiosk Mode](https://github.com/NemesisRE/kiosk-mode). You install them separately. They are not part of this package, and each has its own licence.

## Notices

- Elstar is an independent community project. It is not made, endorsed or supported by Apple, Home Assistant or the Open Home Foundation.
- iPhone and Mac are trademarks of Apple Inc. Home Assistant is a trademark of its owner. The names are used only to say what this works with.
- This project contains no Apple fonts, icons, images or code. Text uses the font already on your device. Icons are referenced by name from Material Design Icons, which Home Assistant includes.
- The design was directed by a human and the code was written with the help of Claude, an AI model by Anthropic.

MIT licence, see [LICENSE](LICENSE).
