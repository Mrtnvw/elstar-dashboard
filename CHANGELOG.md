# Changelog

## 0.3.0-beta.1

New:

- You choose the tabs at the bottom of the phone version. Home and More stay, the three in between are up to you, in your own order. Anything else is a row under More. Without a choice the bar stays as it was. Thanks to MarkdeBruijn80 for the idea ([#5](https://github.com/Mrtnvw/elstar-dashboard/pull/5)).
- Choose your cameras in the settings and they get a view of their own, on a phone and on a large screen. A camera that belongs to an area is also in the pop-up of that room, without a setting. The name stands below the picture, so nothing covers what the camera sees, and next to it you see when the picture was taken if the camera tells ([#6](https://github.com/Mrtnvw/elstar-dashboard/issues/6)).
- A tap on a camera of the integration Anker eufy Home Security opens a pop-up with the live picture and a button to talk, for the models that can. It stops after two minutes to save the battery. Other cameras open in Home Assistant's own window.
- Recordings: fill in the folder where your cameras save their clips, and the Cameras view has a row **Recordings**. It lists the clips per day and plays them there. The folder needs a folder for every camera, and the name of a clip has to start with its date and time, as the eufy integration does it.
- When someone rings the doorbell, its camera appears at the top of the home view for two minutes, or until you close it. Elstar finds the doorbell by itself when Home Assistant knows it as one, and you can also choose a button and a camera in the settings.
- Your electric car can be a tab on the phone, with a view of its own.
- Does your own charging plan wait until the electricity prices of tomorrow are known? Choose a sensor that is on during that time under **Electric car**. The car card then says **Waiting for new prices**, with the time charging will probably start. Elstar doesn't control the charger.
- On a phone, your own views from `extra_views` are a row under More or a tab, and they have the tab bar. In kiosk mode you couldn't reach them.
- Made to fit the iPhone Duo. Open, the phone version has two columns with the fold between them. Closed, the tab bar and pop-ups stay clear of the strip with the clock and the camera, which covered the More tab and the buttons on the right.
- A phone on its side has a layout of its own. The tab bar is lower, with the name next to the icon, most iPhones have two columns, and pop-ups use nearly the whole height. Upright nothing changes.
- Tablets held upright get two columns too.
- A room with a sensor for CO₂ or particles (PM2.5) has a row **Air quality** that says good, fair or poor, with the readings below it. The line below the name of the room says it too. Until now there was only a row with the CO₂ reading.
- A fan or air purifier with modes, such as auto and sleep, has a list to choose one from.
- Elstar works with [Kiosk Satellite](https://github.com/jxlarrea/kiosk-satellite), for example on a Lenovo ThinkSmart View. The columns fit when the app hides the sidebar; there used to be an empty column at some widths. Cards have no blur there and pop-ups are solid, which is less work for a slow panel.
- On a large touch screen the rows in the sidebar are higher, and the sidebar stays in place while you scroll.

Changed:

- To-do lists are sorted by due date, with the earliest on top and tasks without a date at the bottom. Would you rather drag tasks into your own order, as before? Choose **The list's own order** under **Order of to-do lists** in the settings. Lists that don't support due dates, such as the shopping list of Home Assistant, keep their own order. Thanks to HaJoSa for the suggestion ([#4](https://github.com/Mrtnvw/elstar-dashboard/issues/4)).
- The settings are in groups that fold, such as **Rooms**, **Energy** and **Cameras and doorbell**. Nothing changes for what you filled in before.

Fixed:

- Open repairs of Home Assistant weren't on the dashboard. The status card, the Status pop-up and **More** now have a row with their number and titles, orange for a warning and red for an error. A tap opens the repairs of Home Assistant. Repairs you ignored there aren't shown, and neither are the ones that only ask for a restart: those have a row of their own. For administrators only.
- After an update of Home Assistant OS the whole device has to restart, and the dashboard didn't say so. The status card and the Status pop-up now have a row for it. Hold that row for 1.2 seconds to restart the device. For administrators only, and only while Home Assistant asks for it.

## 0.2.1

New:

- Your electric car, if you have one. A row on Energy, under More and, while it is plugged in, on the home page shows whether it charges, when it starts and when it is ready. The pop-up has the battery, the range and the charging plan, and lets you set the mode, the target and the departure time. Choose your sensors under **Electric car** in the settings. Elstar shows and sets, your own automations or charger do the charging.
- A setting with two to four options is a row of buttons that shows every option at once.

Changed:

- Every icon stands in a filled circle now. Thermostats, covers, media players and locks with a code had none, and the circles in the energy flow had an edge. Only Home keeps its ring, because it shows where the power comes from.
- On Energy each source has one colour on every card and graph: solar amber, the grid blue, power you return purple. Power from the grid used to have two shades of blue, and returned power was green in one place and purple in another. The solar icon is the same everywhere too.
- Thermostats, lights, covers and other tiles of Home Assistant have the same text size and grey second line as the other rows.
- Waiting updates have their own row in the status card on Home, with their names. A tap opens the updates of Home Assistant. Only updates of Home Assistant itself used to be mentioned there, in the grey maintenance line. While an update is being installed, the row shows which one, how far it is and a progress bar. For administrators only.
- "All lights off" is amber like the lights, automations have one colour, and the card to pick a date is as high as the cards around it.

Fixed:

- On a large screen the weather card showed white text on white when the device asks for less transparency or more contrast. It keeps its own sky now, and with more contrast that sky is darker. Thanks to Wildvirus for finding the cause ([#2](https://github.com/Mrtnvw/elstar-dashboard/issues/2)).
- With a contrast theme in Windows the switches were invisible, so you could not see what was on. Switches, scene buttons, pop-ups and the current view now have a clear outline.
- With less transparency or more contrast, pop-ups are solid too, and a room with a light on keeps its warm colour.
- With another theme that has a gradient or nothing as card background, cards lost their background. They now use the plain card colour of that theme.
- After updating an integration you couldn't see that Home Assistant still had to restart: the Updates row said that everything was up to date. The status card now has a row "Restart needed" and the Updates row names what is waiting. Hold that row for 1.2 seconds to restart Home Assistant. The Status pop-up has the same row. For administrators only, and only while something waits for a restart.
- White text on the "Off" button of a room was hard to read when the light is off, above all in dark mode.
- When you opened a view or room with a graph, a black edge flashed around that graph for a moment.
- In German, the text at a lock and at Kiosk mode was too long for a phone.
- In YAML, one calendar, to-do list or mode without a dash in front of it kept the whole dashboard from loading. That works now.

Security:

- Names of scenes and rooms, options of the car, and icons of modes, rooms and links could run as HTML or as a template in your browser. They're plain text now. Thanks to Frenck for finding the first three.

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
