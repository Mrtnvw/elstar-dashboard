# Changelog

## Unreleased

- German texts.
- In kiosk mode, the sidebar of Home Assistant comes back on pages outside the dashboard, such as Settings. Before, there was no way back to the dashboard there.
- Several solar inverters, grid connections or batteries in the energy dashboard are added up. Before, only the first one counted.
- A garage door or gate that stays open for ten minutes shows up in the status card.
- A thermostat that heats and cools by itself shows both targets on the home page instead of "off".
- A light group with lights from other rooms no longer counts its lights twice.
- Batteries that only report "low" are in the list of low batteries.
- Settings, Updates and Backup are only shown to administrators, because Home Assistant does not open them for others.
- A room called "Lights" or "Status" opens its own pop-up.
- `links` can point to a web address, which opens in a new tab.
- An event that ends at midnight no longer shows a day too many, and a temperature just below zero no longer reads "-0.0°".
- An update of Home Assistant itself is now named in the maintenance line on the home view, and the Updates row shows which version is waiting. That row takes you straight to the updates.
- Section titles are no longer in capitals.
- Every button works with the keyboard (Tab, Enter or space) and has a name and a role for screen readers. A pop-up keeps the focus until you close it, also with Escape. With the keyboard, unlocking a door asks a question instead of holding. Nothing changes with a mouse or a finger.

## 0.1.0

First version.

- Dashboards that fill themselves from your areas: Elstar Mobile, Elstar Desktop, and Elstar, which picks the one that fits your screen.
- Home, energy, climate, calendar and more, with a pop-up for every room, all lights and the status of your home.
- Animations for tabs, pop-ups, switches, lamp buttons and graphs, hold to unlock a door or to restart, and a message when a switch gets no answer. They follow the reduce motion setting.
- Kiosk mode for each device, or shared through a helper.
- Uses Plotly Graph Card, Calendar Card Pro, Power Flow Card Plus and Kiosk Mode when they are installed, and Home Assistant's own cards when they are not.
- Settings screen, English and Dutch, light and dark. The description is there in Dutch too.
- A style guide for everyone who wants to add to it.
