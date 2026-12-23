# Elstar dashboard

<!-- ha-marketplace:exclude-start -->
**English** · [Nederlands](README.nl.md)
<!-- ha-marketplace:exclude-end -->

A calm, glass-style dashboard for Home Assistant that fills itself from your own rooms. One for your phone, one for your large screen, with the feel of an app that belongs on the device.

<!-- ha-marketplace:exclude-start -->
[![Install Elstar](images/install.svg)](#install)

Four links to open, and then you add the dashboard. No code.
<!-- ha-marketplace:exclude-end -->

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/hero-dark.webp">
  <img src="images/hero-light.webp" alt="Elstar Desktop on a large screen with Elstar Mobile next to it">
</picture>

- **Nothing to fill in.** Elstar reads your areas and devices and builds the rooms, the lights, the climate, the energy and the calendar by itself. No YAML to copy, no entity names to look up.
- **You see how things are, not a wall of buttons.** The controls wait behind a tap.
- **It moves like an app.** Pop-ups grow out of the card you touch, the tab highlight glides, switches answer at once.
- **Light, dark, English and Dutch**, all finished.

All pictures show an invented home.

**On this page:** [Install](#install) · [Add the dashboard](#add-the-dashboard) · [Your start page](#make-it-your-start-page) · [What you need](#what-you-need) · [What makes it different](#what-makes-it-different) · [What you see](#what-you-see) · [How it feels](#how-it-feels) · [Make it yours](#make-it-yours) · [Style guide](docs/style-guide.md) · [Updates](#updates) · [Questions](#questions)

<!-- ha-marketplace:exclude-start -->
## Install

You need Home Assistant 2026.11 or newer. Each link opens your own Home Assistant, in the Marketplace (called HACS in older versions). Choose **Install** there. The first time, the Marketplace shows what to be careful with.

1. [button-card](https://my.home-assistant.io/redirect/hacs_repository/?owner=custom-cards&repository=button-card&category=plugin) (required)
2. [Bubble Card](https://my.home-assistant.io/redirect/hacs_repository/?owner=Clooos&repository=Bubble-Card&category=plugin) (required)
3. [Elstar theme](https://my.home-assistant.io/redirect/hacs_repository/?owner=Mrtnvw&repository=elstar-theme&category=theme)
4. [Elstar dashboard](https://my.home-assistant.io/redirect/hacs_repository/?owner=Mrtnvw&repository=elstar-dashboard&category=plugin)
5. If you like, for [exactly what you see in the pictures](#what-you-need): [Plotly Graph Card](https://my.home-assistant.io/redirect/hacs_repository/?owner=dbuezas&repository=lovelace-plotly-graph-card&category=plugin), [Calendar Card Pro](https://my.home-assistant.io/redirect/hacs_repository/?owner=alexpfau&repository=calendar-card-pro&category=plugin), [Power Flow Card Plus](https://my.home-assistant.io/redirect/hacs_repository/?owner=flixlix&repository=power-flow-card-plus&category=plugin) and [Kiosk Mode](https://my.home-assistant.io/redirect/hacs_repository/?owner=NemesisRE&repository=kiosk-mode&category=plugin)

**Links 3 and 4 have one step more:** Home Assistant first asks whether to add this project as a custom repository. Choose **Add**, and then **Install**. If it asks you to connect a GitHub account, do that once and open the link again.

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

You do this once. Home Assistant keeps this choice with your account, not with the device, so it counts on your phone and on your computer. That is what the dashboard **Elstar** is for: it picks the right version on each of them.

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

## What makes it different

**It speaks up only when there is something to say.** When all is well you see one green line: "All good". If a window is open, a smoke detector is offline or a leak sensor is wet, that line makes room for what needs you, the most serious first, with the room it is in. Low batteries wait on a quiet grey line. What is on right now, such as a timer, music or the solar panels, shows as small chips that disappear when it stops.

**It never pretends.** A sensor that is offline is shown as offline, not as "closed" or "safe". A calendar that can't be reached is named, instead of showing an empty day. A switch that gets no answer springs back and tells you why, with a button to try again.

**Colour means something.** Orange is heat or attention, amber is light, blue is cold or power, green is fine, red is danger. A setting that is simply a setting stays grey. So one glance is enough.

**Two dashboards, each made for its screen.** The phone version is one column you can use with one thumb. The large version has a glass sidebar with the clock, the weather and who is home, and up to three columns of content next to it. They share the same parts, so you never have to learn anything twice. Add one dashboard, and it shows the version that fits the screen.

**It stays yours, and up to date.** The dashboard builds itself every time it opens. Your choices are kept in your own Home Assistant, so an update never overwrites them, and a new lamp appears by itself.

## What you see

![Elstar Mobile in light: home, a room, energy and climate](images/phone-light.webp)

| View | What is there |
|---|---|
| **Home** | Greeting and weather, who is home, power, temperature and lights, what is on now, status, climate, today and tomorrow in your calendar and your rooms |
| **Energy** | Where your power comes from and goes to at this moment, today's totals, what uses the most, and a graph of the last 24 hours |
| **Climate** | Every thermostat, the temperature and humidity in the other rooms, and a graph |
| **Calendar** | The next two weeks from all your calendars, and your to-do lists |
| **More** | All lights, status, automations, your own modes such as Holiday, and maintenance |

A view that has nothing to show is left out. No calendar means no calendar tab.

**Tap a room** and it opens with everything in it: scenes, climate, windows, lights, blinds, media, devices and automations, in the order you use them. The scene you chose last stays lit.

![A room on a large screen](images/desktop-room.webp)

![Energy on a large screen in dark](images/desktop-energy.webp)

![Elstar Mobile in dark: home, a room, calendar and more](images/phone-dark.webp)

## How it feels

![Switching tabs, opening a room, a switch and hold to restart](images/motion.gif)

- **Tabs glide.** The highlight leaves the moment you touch and arrives while the view changes. The most used movement is the calmest.
- **Pop-ups grow** out of the card you tapped, so you know where they came from.
- **Switches answer at once** and spring softly into place. You never wait for the lamp to report back.
- **Hold for what matters.** Unlocking a door and restarting Home Assistant take 1.2 seconds of holding. Let go, and nothing happens. Locking the door again is one tap, and after a restart a bar shows the progress until it is really back.
- **Done means done.** A tick appears only when all lights are truly off.
- **Buttons are easy to hit.** Small ones have invisible room around them.
- **Every view has its own light**, so you know where you are before you have read the title. On a large screen the weather card follows the sun, and it rains when it rains.

Does your device ask for reduced motion, less transparency or more contrast? Elstar follows. You can also switch the animations off in the settings.

The thinking behind it, with every colour, size and movement, is in the [style guide](docs/style-guide.md).

## It shows what your areas contain

Assign your devices to areas under **Settings > Areas, labels & zones**. Every area becomes a room.

- Name a lamp "Kitchen ceiling" in the area "Kitchen", and it shows as "Ceiling".
- Give an area an icon, and the room uses it.
- Hidden entities stay hidden.
- Energy comes from Home Assistant's own energy dashboard, if you have set that up.
- Scenes, automations, thermostats and sensors show in the area they are assigned to.

The status card watches smoke, gas, carbon monoxide and leak sensors, doors and windows, and batteries under 20%. **It is a display, not an alarm.** Keep using a real alarm and notifications for your safety.

## Make it yours

Under **More > Dashboard settings** you change the dashboard without any code. Everything is optional.

| Setting | YAML key | Without it |
|---|---|---|
| Name | `name` | Home |
| Weather | `weather_entity` | your first weather entity |
| Indoor temperature | `indoor_entity` | the first room with a thermostat |
| Power from the grid now | `power_entity` | taken from the energy dashboard |
| Solar power now | `solar_entity` | taken from the energy dashboard |
| Battery power now | `battery_entity` | taken from the energy dashboard |
| Electricity price | `price_entity` | not shown |
| Calendars | `calendars` | all of them |
| To-do lists | `todo` | all of them |
| Switches to show as modes under More | `modes` | none |
| People | `people` | everyone with a tracked device |
| Number of room tiles | `room_tiles` | 4 |
| Rooms to show first | `area_order` | by floor, then by name |
| Rooms to hide | `hide_areas` | none |
| Outdoor areas: their lights don't count for "Lights on" and "All lights off" | `outdoor_areas` | none |
| Entities to hide | `hide` | none |
| Start in kiosk mode | `hide_header` | off |
| Share the kiosk switch between devices | `kiosk_entity` | each device has its own |
| Animations | `animations` | on |

### Kiosk mode

With [Kiosk Mode](https://github.com/NemesisRE/kiosk-mode) installed, a switch under **More** hides the menu and sidebar of Home Assistant, on that device only. Would you rather share it? Create a toggle helper and choose it in the settings.

Did you lock yourself out? Add `?disable_km` to the address, and the menu is back.

### Your own cards

In the raw configuration editor you can add your own content. `links` puts extra links in the sidebar of the large version. `language` (`en` or `nl`), `background` and `energy: false` are there too.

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
  extra_views:              # shown after the built-in views
    - title: Garden
      path: garden
      cards: []
```

The [style guide](docs/style-guide.md#build-your-own-card) shows which building blocks you can use, so that your card looks as if it has always been there.

## Updates

Updates appear under **Settings > Updates**, like any other. Your settings live in your own dashboard, so an update never overwrites them. Reload the page after updating.

Don't use **Take control** if you want to keep getting updates: that turns the dashboard into a fixed copy.

## Questions

**Does it work on a tablet?** Yes. **Elstar** shows the phone version when you hold it upright, and the large version when there is room for it.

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
