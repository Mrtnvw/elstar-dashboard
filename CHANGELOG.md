# Changelog

## Unreleased

New:

- Your electric car, if you have one. A row on Energy, under More and, while it is plugged in, on the home page shows whether it charges, when it starts and when it is ready. The pop-up has the battery, the range and the charging plan, and lets you set the mode, the target and the departure time. Choose your sensors under **Electric car** in the settings. Elstar shows and sets, your own automations or charger do the charging.
- A setting with two to four options is a row of buttons that shows every option at once.

## 0.2.0

New:

- Elstar is now also in German, thanks to knoxville68 ([#1](https://github.com/Mrtnvw/elstar-dashboard/pull/1)).
- An update of Home Assistant itself is named in the maintenance line on the home view. The Updates row shows which version is waiting and takes you straight to the updates.
- Every button works with the keyboard (Tab, Enter or space) and has a name and a role for screen readers. A pop-up keeps the focus until you close it, also with Escape. With the keyboard, unlocking a door asks a question instead of holding. Nothing changes with a mouse or a finger.
- `links` can point to a web address, which opens in a new tab.
- A garage door or gate that stays open for ten minutes shows up in the status card.

Changed:

- Section titles are no longer in capitals.
- Settings, Updates and Backup are only shown to administrators, because Home Assistant does not open them for others.

Fixed:

- In kiosk mode you could not get back to the dashboard from pages such as Settings. The sidebar of Home Assistant now comes back there.
- With several solar inverters, grid connections or batteries in the energy dashboard, only the first one counted. They are now added up.
- A thermostat that heats and cools by itself showed "off" on the home page. It now shows both targets.
- A light group with lights from other rooms counted its lights twice.
- Batteries that only report "low" were missing from the list of low batteries.
- A room called "Lights" or "Status" opened the wrong pop-up.
- An event that ends at midnight showed a day too many.
- A temperature just below zero showed as "-0.0°".

## 0.1.0

First version.

- Dashboards that fill themselves from your areas: Elstar Mobile, Elstar Desktop, and Elstar, which picks the one that fits your screen.
- Home, energy, climate, calendar and more, with a pop-up for every room, all lights and the status of your home.
- Animations for tabs, pop-ups, switches, lamp buttons and graphs, hold to unlock a door or to restart, and a message when a switch gets no answer. They follow the reduce motion setting.
- Kiosk mode for each device, or shared through a helper.
- Uses Plotly Graph Card, Calendar Card Pro, Power Flow Card Plus and Kiosk Mode when they are installed, and Home Assistant's own cards when they are not.
- Settings screen, English and Dutch, light and dark. The description is there in Dutch too.
- A style guide for everyone who wants to add to it.
