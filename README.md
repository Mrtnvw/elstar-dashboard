# Elstar dashboard

A calm, glass-style dashboard for Home Assistant that builds itself from your own areas. No YAML to copy, no entity names to fill in.

![Elstar Mobile: home in light, a room, home in dark](images/mobile.png)

![Elstar Desktop in dark](images/desktop-dark.png)

There are two dashboards in one package:

- **Elstar Mobile**, one column with a floating tab bar. Made for phones, such as an iPhone.
- **Elstar Desktop**, a sidebar and up to four columns. Made for large screens, such as a Mac.

Both follow light and dark mode and come in English and Dutch. The tab highlight glides, pop-ups grow out of the card you tap, and lamp buttons change softly. That motion stops when your device is set to reduce motion.

## What you need

Home Assistant 2026.11 or newer, and these from the Marketplace (called HACS in older versions):

| Name | Type | Needed? |
|---|---|---|
| [button-card](https://github.com/custom-cards/button-card) | dashboard card | required |
| [Bubble Card](https://github.com/Clooos/Bubble-Card) | dashboard card | required, for the pop-ups |
| [Elstar theme](https://github.com/Mrtnvw/elstar-theme) | theme | recommended, for the right colours |
| [Kiosk Mode](https://github.com/NemesisRE/kiosk-mode) | dashboard add-on | only to hide the header |

The Marketplace does not install these for you. If a required card is missing, the dashboard tells you which one and links to it.

<!-- ha-marketplace:exclude-start -->
## Install

Click each link and choose **Download**:

1. [button-card](https://my.home-assistant.io/redirect/hacs_repository/?owner=custom-cards&repository=button-card&category=plugin)
2. [Bubble Card](https://my.home-assistant.io/redirect/hacs_repository/?owner=Clooos&repository=Bubble-Card&category=plugin)
3. [Elstar theme](https://my.home-assistant.io/redirect/hacs_repository/?owner=Mrtnvw&repository=elstar-theme&category=theme)
4. [Elstar dashboard](https://my.home-assistant.io/redirect/hacs_repository/?owner=Mrtnvw&repository=elstar-dashboard&category=plugin)

Links 3 and 4 add this project as a custom repository, which asks you to connect a GitHub account once.
<!-- ha-marketplace:exclude-end -->

## Add the dashboard

1. Reload the page.
2. Go to **Settings > Dashboards > Add dashboard**.
3. Under **Community dashboards**, pick **Elstar Mobile** or **Elstar Desktop**.

The dashboard uses the Elstar theme by itself once that is installed. You don't need to change your profile.

## It shows what your areas contain

Assign your devices to areas under **Settings > Areas**. Each area becomes a room with its lights, climate, covers, media, switches and sensors. Hidden entities stay hidden. Name a lamp "Kitchen ceiling" in the area "Kitchen" and it shows as "Ceiling".

The status card watches your smoke, gas, carbon monoxide and leak sensors, doors and windows, and batteries under 20%. It is a display, not an alarm: keep using a real alarm and notifications for safety.

## Settings

Open the dashboard and choose **Edit dashboard**. Everything is optional.

| Setting | YAML key | Default |
|---|---|---|
| Name | `name` | Home |
| Weather | `weather_entity` | first weather entity |
| Indoor temperature | `indoor_entity` | first room with a thermostat |
| Current power use | `power_entity` | not shown |
| Electricity price | `price_entity` | not shown |
| People | `people` | everyone |
| Number of room tiles | `room_tiles` | 4 |
| Rooms to show first | `area_order` | by floor, then name |
| Rooms to hide | `hide_areas` | none |
| Entities to hide | `hide` | none |
| Hide the header | `hide_header` | off, needs [Kiosk Mode](https://github.com/NemesisRE/kiosk-mode) |
| Animations | `animations` | on |

In the raw configuration editor you can also set `language` (`en` or `nl`), `background`, `energy: false`, and add your own content:

```yaml
strategy:
  type: custom:elstar-mobile
  extra_cards:              # shown on the home view
    - type: custom:button-card
      template: th          # the glass card
      custom_fields:
        c: |
          [[[ const h = variables.h;
              return h.row('mdi:washing-machine', h.C.blue, 'Washing machine', 'Running', '42 min', false); ]]]
  extra_views:              # shown after the built-in views
    - title: Garden
      path: garden
      cards: []
```

## Updates

Updates appear under **Settings > Updates**, like any other. Your settings live in your own dashboard, so an update never overwrites them. Reload the page after updating.

Don't use **Take control** if you want to keep getting updates: that turns the dashboard into a fixed copy.

## Built on

[button-card](https://github.com/custom-cards/button-card) (MIT) and [Bubble Card](https://github.com/Clooos/Bubble-Card) (MIT). They are installed separately and are not part of this package.

## Notices

- Elstar is an independent community project. It is not made, endorsed or supported by Apple, Home Assistant or the Open Home Foundation.
- iPhone, iPad and Mac are trademarks of Apple Inc. Home Assistant is a trademark of its owner. The names are used only to say what this works with.
- This project contains no Apple fonts, icons, images or code. Text uses the font already on your device. Icons are referenced by name from Material Design Icons, which Home Assistant includes.
- The design was directed by a human and the code was written with the help of Claude, an AI model by Anthropic.

MIT licence, see [LICENSE](LICENSE).
