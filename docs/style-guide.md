# Elstar style guide

How Elstar looks, moves and speaks, on phones and on large screens. Use it to add a card that fits in, to build something of your own in the same style, or to propose a change.

Every picture on this page is taken from the dashboard itself, with made-up data: light on the left, dark on the right.

**On this page:** [Principles](#principles) · [Layout](#layout) · [Material](#material) · [Colour](#colour) · [Type](#type) · [Space, size and corners](#space-size-and-corners) · [Motion](#motion) · [Components](#components) · [Touch and confirmation](#touch-and-confirmation) · [Keyboard and screen reader](#keyboard-and-screen-reader) · [Words](#words) · [Icons](#icons) · [Build your own card](#build-your-own-card)

## Principles

1. **Status on the screen, controls in the pop-up.** A card tells you how things are. A tap opens the buttons and the details. Only the lamp button on a room tile acts directly.
2. **Calm.** Chips, badges and messages appear only when something is active or needs you. "All good" is a single line.
3. **Say what is happening and why.** Never a fixed explanation that is always the same.
4. **Only claim what is known.** A sensor that is offline is shown as offline, never as "safe" or "closed".
5. **Light and dark are both finished.** Every colour comes from a theme variable, so a card follows by itself.
6. **The more often you use something, the less it moves.** Switching tabs is the quietest movement. A rare action may be celebrated.
7. **Two screens, one set of parts.** Phone and large screen share rows, groups, colours and words. Navigation, background, glass and columns differ.

## Layout

| | Elstar Mobile | Elstar Desktop |
|---|---|---|
| Navigation | floating tab bar, five tabs at most | glass sidebar with clock, weather, views and people |
| Content | one column, or two from about 640 px of free width | one, two or three columns next to the sidebar |
| Background | three spots of colour under a veil of 64% background colour | the same spots at full strength on a dark ground |
| Pop-up | rises from the bottom, 130 px free at the end for the tab bar | centred, 620 px wide, 28 px free at the end |

The dashboard **Elstar** shows the phone version on a small screen and the large version from 1000 px wide. A new part has to work in both.

**Order of the home view:** greeting, people, three key figures, what is on now, status, climate, calendar, rooms. On a large screen the people move to the sidebar, and a weather card takes their place.

**Order in a room:** title with the key figures, scenes, cameras, climate and openings, lights, covers, media, devices, automations. What you use most is at the top.

**Phones that fold or lie down.** The width of the screen is not the width you can use.

- An iPhone Duo keeps 84 px on one side for the clock and the camera, on the left when it is the left app of two. Anything with `position: fixed` uses `LEFT` and `RIGHT`, separately. Never assume that both sides are equal.
- A background may run under that strip, a button or a text may not.
- A page can't ask which phone it runs on. Go by the shape of the screen: any phone on its side is less than 500 px high, an open iPhone Duo is not.
- Two columns are equally wide and stand in the middle of the screen, so the fold runs between them. A column is at least 295 px.
- The tab bar stays at the bottom in every position, in the same order, so a tab is where you expect it. Apple's own apps move it to the side on an iPhone Duo. Elstar chooses not to.
- When the browser reports a half folded phone, the tab bar and pop-ups move to the right half. Safari on an iPhone Duo only does that with two experimental settings on, so nothing may depend on it.

| iPhone Duo | App, px | Kept free | Safari, px |
| --- | --- | --- | --- |
| Closed, upright | 466 × 678 | 84 at one side, 34 below | 382 × 580 |
| Closed, on its side | 678 × 466 | 84 at one side | 594 × 368 |
| Open, on its side | 951 × 669 | 84 at one side, 34 below | 951 × 585 |
| Open, upright | 669 × 951 | 82 above, 34 below | 669 × 867 |
| Two apps next to each other | about 469 × 669 | 84 at the outer side | 385 × 571 |

**Columns.** Home Assistant adds a column for every 320 px. Elstar follows those same widths, so no empty column is left over:

| Columns next to the sidebar | With the Home Assistant menu | In kiosk mode |
|---|---|---|
| 3 | from 1616 px | from 1360 px |
| 2 | from 1280 px | from 1024 px |
| 1 | below that | below that |

**Kiosk mode** hides the menu and sidebar of Home Assistant on the dashboard only. On every other page, such as Settings, the sidebar is there, so there is always a way back.

**Wall panel.** Kiosk Satellite hides the sidebar of Home Assistant without Kiosk Mode. Elstar asks the app and then uses the widths for kiosk mode.

## Material

Elstar has a few layers, from back to front.

| Layer | Phone | Large screen |
|---|---|---|
| Background | spots of colour, softened | spots of colour, strong |
| Card | 74% card colour, `blur(20px) saturate(180%)`, 0.5 px white edge at 28% | 80% card colour, `blur(28px) saturate(170%)`, 0.5 px white edge at 22% |
| Tab bar | 58% card colour, `blur(16px) saturate(190%)`, 0.5 px white edge at 35% | none |
| Pop-up | 74%, blur 22 px | 55%, blur 18 px |
| Card in a pop-up | 78% cell colour, no blur, edge or shadow | the same |

- **Never put glass on glass.** A row in a group and a card in a pop-up have no blur of their own.
- **Titles sit on the background, content sits in glass.** On a large screen a title on the background is white with a soft shadow, in both modes. Anything with its own card keeps the normal text colour.
- **Respect the device.** When it asks for less transparency or more contrast, cards and pop-ups become solid. A colour that means something stays, such as the warm colour of a room with a light on. The weather card keeps its sky, and with more contrast that sky is half as bright.
- **No blur in Kiosk Satellite.** Wall panels are often slow, and blur behind every card is the heaviest thing to draw. Cards keep their see-through colour, because the background is soft by itself. Pop-ups lie on top of text, so they are solid. Put `frost()` around every new blur.
- **See-through goes through one variable.** Use `pane()`, which reads `--elstar-pane`, and never overrule a background. That way a card with a background of its own can't lose it.
- **Never show a state with a background colour alone.** Windows contrast themes leave background colours out. A switch, a choice and the current view therefore also get an edge.
- Mix with a variable, never with a fixed colour: `color-mix(in srgb, var(--ha-card-background) 74%, transparent)`.

## Colour

### Surfaces and text

| Variable | Light | Dark | Used for |
|---|---|---|---|
| `primary-background-color` | `#EAEAEF` | `#000000` | behind everything |
| `ha-card-background` | `#FFFFFF` | `#1C1C1E` | cards |
| `th-cell` | `#FFFFFF` | `#2C2C2E` | cards in a pop-up |
| `secondary-background-color` | `#E4E4E9` | `#2C2C2E` | tracks, quiet buttons |
| `primary-text-color` | `#111113` | `#FFFFFF` | names, numbers |
| `secondary-text-color` | `#5F5F64` | `#8E8E93` | second line, neutral values |
| `divider-color` | `rgba(60,60,67,.20)` | `rgba(84,84,88,.6)` | lines between rows |

### Colours with a meaning

| Variable | Light | Dark | Means |
|---|---|---|---|
| `th-orange` | `#E07800` | `#FF9F0A` | heat is being made; something needs attention |
| `th-amber` | `#FF9F0A` | `#FF9F0A` | light, scenes, sun |
| `th-blue` | `#007AFF` | `#0A84FF` | cold, power from the grid, appliances; the current view |
| `th-green` | `#28A745` | `#30D158` | fine, on, at home |
| `th-red` | `#FF3B30` | `#FF453A` | danger, failure, a heavy action |
| `th-teal` | `#0E8FA8` | `#40C8E0` | indoor temperature, modes |
| `th-purple` | `#9A3CC9` | `#BF5AF2` | calendar, power you return to the grid |
| `th-indigo` | `#5856D6` | `#5E5CE6` | people without a photo, kiosk mode, automations |
| `th-pink` | `#E8336B` | `#FF375F` | media, personal |
| `th-grey` | `#7A7A7F` | `#8D8D93` | off, neutral, unknown |

- **A setting is neutral, a status has colour.** Colour only what is active or out of the ordinary.
- **Colour is never alone.** There is always a word or an icon with it.
- **Small text reaches a contrast of 4.5.** Coloured text is mixed with the text colour: `color-mix(in srgb, var(--th-blue) 60%, var(--primary-text-color))`. That turns darker in light mode and lighter in dark mode. The icon keeps the full colour.
- **Secondary text on glass or on the background** is 76% of the text colour instead of the theme's grey. A graph can't read a mixed colour, so its numbers get a plain grey: `th-axis`.
- **Icon circle:** the icon in full colour, the circle in the same colour at 18%, without an edge. This goes for rows, for Home Assistant's own tiles and for the circles in an energy flow. An edge is only there when it tells you something, such as the ring around Home that shows where the power comes from. Key figures, chips and the navigation have an icon without a circle.
- **One source of power, one colour**, on every card and graph of the energy view: `th-amber` for solar, `th-blue` for power from the grid, `th-purple` for power you return and `th-green` for what comes out of a battery. The glass around Home Assistant's energy cards passes these colours on.
- **The same thing has the same icon and colour everywhere.** Solar is `mdi:solar-power`, a lamp is amber also when the button turns it off, and an automation is indigo.
- Never use `th-amber` for text on white.

### Every view has its own light

| View | Spots of colour | Ground on large screens |
|---|---|---|
| Home | `#5E8BFF` `#B76BE0` `#FF8E6E` | `#1E2A6E` to `#4A2470` |
| Energy | `#1DA277` `#A8751A` `#1E86BC` | `#0E3B4A` to `#2C4A1E` |
| Climate | `#FF9F5A` `#E0546B` `#5E7BFF` | `#3A1C3F` to `#1C2A5E` |
| Calendar | `#C86DD7` `#FF6F91` `#6E8BFF` | `#3B1D5A` to `#5A1D3E` |
| More | `#7D8BA6` `#5E6BFF` `#4FC3B8` | `#1C2230` to `#2A2F4A` |

You notice where you are before you have read the title. The spots stay dark enough for white headings on a large screen, also where a heading lands on the brightest part.

## Type

One typeface: the font your device already uses. Three weights do the work: 700 for titles and large numbers, 600 for what is active or important, 500 for names.

| Style | Size / line | Weight | Used for |
|---|---|---|---|
| Clock | 54 / 58 | 700 | sidebar only, with even-width digits |
| Page title | 34 / 40 | 700 | top of a view |
| Pop-up title | 28 / 34 | 700 | top of a pop-up |
| Key figure | 22 / 26 | 600 | number in a tile, the unit is 17 px and grey |
| Tile name | 16 / 21 | 600 | room tile |
| Row name | 15 / 21 | 500 | every row |
| Value | 15 / 21 | 400 | right side of a row |
| Subtitle | 15 / 20 | 400 | under a title |
| Second line | 13 / 19 | 400 | under a name |
| Section title | 15 / 20 | 600 | above a group, written as a normal word, not in capitals |
| Sidebar section title | 13 / 17 | 600 | above a group in the sidebar, also without capitals |
| Chip | 13 / 28 | 600 | what is on now |
| Tab label | 11 / 12 | 600 | under the tab icon |

Nothing is smaller than 11 px.

## Space, size and corners

| | Value |
|---|---|
| Between cards | 12 px |
| Between columns | 16 px |
| Padding of a card | 14 px top and bottom, 16 px right, 10 px left |
| Icon circle, icon | 36 px, 20 px |
| Text starts at | 46 px, right under the name |
| Divider starts at | 56 px, under the text and not under the icon |
| Key figure, room tile | 106 px, 126 px high |
| Lamp button | 44 px |
| Close button | 32 px to see, 44 px to touch |

**A corner inside a corner shares its centre: inner radius = outer radius − the gap between them.**

| Outside | Gap | Inside |
|---|---|---|
| Pop-up 38 | 18 | card 20 |
| Pop-up 38 | 22 | close button 16 |
| Card 20 | 10 | button or slider 10 |

Keep the gap the same on all sides, and never go below half of the outer radius. Circles, pills and switches keep their own shape.

## Motion

![Tabs, a room that opens, a switch and hold to restart](../images/motion.gif)

Motion is scarce and tells you something.

| What | How |
|---|---|
| Tab bar and sidebar | the highlight leaves at the tap and glides in one movement while the view changes, 0.46 s |
| Pop-up | grows out of the card you tapped, 0.48 s |
| Switch | the knob stretches while you press and springs into place, 0.52 s |
| Card that opens something | gives way a little while you touch it |
| Lamp button | the old look melts into the new one, once the light has really changed, 0.34 s |
| Done | a tick draws itself and two rings spread, only after a rare action that has really worked |
| Hold to unlock or restart | red fills from left to right in 1.2 s; let go and nothing happens |
| Update being installed | the bar shows the percentage; without one, a piece of 35% goes back and forth, 1.8 s each way |
| Graph | rises into view once per visit, 0.62 s |

- **Answer at once.** A switch moves right away. If Home Assistant stays silent for five seconds it springs back, and a message says what happened, with a button to try again.
- **Never jump back.** A movement starts at the tap, from where the thing is, and carries on when the card refreshes.
- Curve: `cubic-bezier(.32,.72,0,1)`. It leaves quickly and arrives softly.
- Animate only position, scale and opacity. Blur is heavy to redraw.
- **"Reduce motion" on the device switches all of it off.** Every new animation must follow that too.

## Components

### Row

![Group of rows](images/group.webp)

The basic shape of almost every card: icon circle, name, second line, value, arrow. The icon is grey when nothing is active. A neutral value is grey and regular, a value that says something has colour and weight 600. An arrow means that a tap opens something.

A **group** puts related rows in one card, with a thin line between them and a section title above.

### Switch row

![Switch rows](images/switches.webp)

For something that stays on. The switch is 51 × 31 px and green when on. The second line says what the current state means, not what the switch does. An action without a state, such as a restart, gets no switch.

### Key figure

![Key figures](images/figures.webp)

One number you want to see every day. Three next to each other, never more. Only the icon has a fixed colour. No measurement? Then a dash, never 0.

### People

![People](images/people.webp)

Who is home, without times. A photo or an initial, with a green dot for home and a grey one for away.

### Now

![Chips](images/chips.webp)

Only what is on, running or about to start by itself. Something that waits shows when it starts: "Dishwasher · start 03:30". Add the day when that is more than twelve hours away, and drop the time once it runs. When there is nothing to show, the whole row disappears.

### Status card

![Status card](images/status.webp)

Nothing wrong is one green line. Otherwise there is a line per point, the most serious one first: red for danger and failure, orange for attention. A sensor called "Smoke" does not tell you where to look, so the room is added when the name does not contain it. Something that is often open for a moment, such as a garage door, only counts after ten minutes. Maintenance, such as low batteries, stays in one grey line that names the first and ends with "+2 more". Waiting updates get their own orange row under that line, "Update available" with the name and version, or "3 updates available" with the names and Home Assistant first. A tap opens the updates of Home Assistant. While an update is being installed the row is blue: "Updating · 42%", the name, and a bar of 8 px under it. Without a percentage, or at 100% while Home Assistant is still busy, a short piece moves back and forth in the bar. With less motion the bar is full and pale instead. Open repairs of Home Assistant get a row under the updates, with a wrench: "Open repair" and its title, or "3 open repairs" with the titles and the most serious one first. It is orange for a warning and red for an error. A tap opens the repairs page, where you can read, solve or ignore them. An ignored repair isn't shown, nor is one that only asks for a restart. The same row stands under **Updates** in the **Status** pop-up and on **More**. When an installed update waits for a restart, a row "Restart needed" stands below that, and you restart by holding it. The **Status** pop-up has the same row under **Updates**. When the whole device has to restart, such as after an update of Home Assistant OS, the row says "Device restart needed" and holding it restarts the device. That restarts Home Assistant too, so there is never more than one restart row. All these rows are only there while something waits, and are for administrators only. While Home Assistant restarts the row says so in words, without a progress bar: the dashboard freezes and often loads again. A short tap on the restart row does nothing and does not open the pop-up. The **Updates** row then names what is waiting, and with nothing left to update it opens the repairs page, where Home Assistant offers the restart.

### System card

![Climate card](images/system.webp)

For a system with several parts: the status on the card, the controls in the pop-up. Rooms sit in a grid of three, each with the current value and its target.

### Calendar card

![Calendar card](images/agenda.webp)

Today and tomorrow, each with its own heading. Today shows five events at most and tomorrow three, followed by "+3 more". Only when both days are empty does the card show the next day that has something on it. All-day events come first. An event that is going on says "Now", and one that lasts longer says until when: "to Fri 25".

A calendar that can't be reached keeps the events it had. When a second try fails too, the card names it, instead of showing "Nothing planned".

### Room tile

![Room tiles](images/rooms.webp)

A room and its light. The lamp button acts, the rest of the tile opens the room. The tile is made of the same glass as the other cards. With the light on, the glass takes on a touch of amber: 10% in light mode, 7% in dark. A small badge appears only for an exception: a door or window is open, or the room is heating. Two next to each other, four in total by default; other rooms are rows below.

### Air quality

One row in a room with a CO₂ or PM2.5 sensor: the verdict on the right, the readings on the second line. Good is green, fair is amber, poor is orange, for the icon and the word. The word takes 55% of the colour and the rest from the text colour, so it stays readable. The worst reading decides, and without a reading the row is grey and says "Unknown". The limits are 1000 and 2000 ppm for CO₂, and 12 and 35 µg/m³ for PM2.5. The line below the title of the pop-up repeats the verdict.

### Scene pills

![Scene pills](images/pills.webp)

One tap sets the light of a room. The scene you started last is lit for as long as the light has not changed since. "Off" is always last, and turns grey (`#747479`) with white text when the light is off. `th-grey` is too light for white text.

### Choice

![Choices and a time](images/choice.webp)

For a setting with two to four short options, all in view. The strip is 38 px high in the grey of a switch that is off, the chosen option is a lighter pill of 32 px with weight 600. More options, or long ones, become a list. A time gets a round button of 36 px, in the same grey as the strip, for a quarter of an hour earlier and later, and a tap on the row opens the whole clock.

### Car

A system card for one car. The row says what happens now or next: "Charging · 10.7 kW", "Charges from 02:15", or "Not plugged in". While the plan waits for the prices of tomorrow it says "Waiting for new prices", with "Probably charges from 01:15" below it. The icon is green while it charges, blue when a plan is waiting and grey otherwise. It is on the home page only while the car is plugged in. On a phone the car can also be a tab: that view has the same cards as the pop-up, as glass on the wallpaper, and the row under More is left out. The pop-up starts with the battery, then the plan, then the settings. Without a battery sensor it starts with what the charger is doing. The bar is red under 20%, amber under 50% and green above that.

### Controls

![Sliders](images/tiles.webp)

![Thermostat](images/thermostat.webp)

Lights, thermostats, covers and fans use Home Assistant's own tile card, so they work the way you know. The name and the second line have the same size and colour as in a row (15 and 13 px). Amber is for light, orange for heating, blue for covers and fans. The control sits next to the name. Home Assistant only draws the circle behind an icon that can be pressed, so on a thermostat, cover or media player the icon opens the same as the rest of the tile. On the climate view, a thermostat opens its own room, and the list of other rooms leaves out the ones that already have a thermostat above it.

![Lock](images/lock.webp)

A lock is a row of its own: green when it is locked, orange when it is not. The name has the next step under it ("Hold to unlock", "Tap to lock") and the state on the right. One tap locks it, unlocking takes 1.2 seconds of holding. Let go too soon and it says "Released, still locked". A lock that needs a code keeps Home Assistant's tile, which asks for the code.

### Graph

![Graph](images/chart.webp)

One subject, the last 24 hours. The main line is smooth and 2.5 px with a soft gradient below it, the target is a dotted grey line, and a pale orange band shows when it was heating. The current value stands at the end of the line in the normal text colour. No zooming or dragging, so the page scrolls normally. Hold to read a value. A gap in the data stays a gap.

### Tab bar

![Tab bar](images/tabbar.webp)

![Tab bar on a phone on its side](images/tabbar-low.webp)

Floats 12 px from the edges, or from the strip a phone keeps for itself at the side, and is at most 516 px wide. On a screen lower than 500 px and at least 560 px wide, so a phone on its side, it is 56 px high instead of 66, with the name next to a 22 px icon. A tab is still 44 px high and the name 11 px. Pop-ups then start 12 px from the top. The current tab has a pill of 9% text colour and a blue icon. Five tabs at most: Home first, More last and three in between that people choose themselves. A view that isn't in the bar is a row at the top of More, and More is then the current tab.

### Camera

![Camera](images/camera.webp)

The picture fills the card to its edges, and nothing lies on top of it: what matters may be at the bottom. Below it is a row with the name on the left, like any other row, and an arrow. On the right, in grey, stands when the picture was taken: a time today, a date before that. A camera without a connection says "offline" there, one that has no picture yet "No picture" with a crossed-out camera where the picture would be. Every picture is 16:9, whatever the camera sends; a taller one is cut off at the top and bottom, a little more at the top. The picture is a still that is renewed every ten seconds. The whole card is one button with the name of the camera, and it opens the live picture.

On the Cameras view the cards stand in one grid under the title, so they line up. A phone has one column. Where there are two or three columns, two or four cameras stand in pairs and one camera is larger than a column.

The pop-up with the live picture has the name of the camera as its title, the picture with its own buttons, and one grey line that says when it stops. It sends only while the pop-up is open.

### Recordings

![Recordings](images/recordings.webp)

A list of clips per day: "Today", "Yesterday", then the day in full. A row has a teal circle with a play sign, the name of the camera, what it saw, and the time on the right. With more than one camera there are buttons above the list to choose one; the chosen one is blue with white text. A tap plays the clip below its row and stops the one that was playing. Thirty clips at a time, then a button for more. An empty folder, a folder that can't be read and a clip that won't play each have a line that says so.

### Doorbell

![Doorbell](images/bell.webp)

The only card that comes and goes by itself. It stands above everything else on Home while someone is at the door: an orange circle with a doorbell, "Someone is at the door", the name of the camera with the time, a 32 px cross and the live picture below it. It drops in from 12 px above in 0.32 s and leaves after two minutes. A screen reader reads it out at once.

### Sidebar and weather card

![Sidebar](images/sidebar.webp)

The sidebar shows the time, the weather and who is home on every view. The clock is the largest thing on the screen. On the right of a view stands a value only when it says something: how many lights are on, the price of electricity, the temperature inside with a flame when it is heating. A small slanted arrow marks a link that leaves the dashboard.

![Weather card](images/now.webp)

The weather card is the only card with a background of its own: it follows the position of the sun, with a grey layer when it is cloudy. Rain and stars may move, because they tell you what is happening outside. It shows only the weather. The temperature inside, the price and the power have their own places in the sidebar and the key figures, and a figure is not repeated in one more spot.

### Pop-up

![A room on a large screen](../images/desktop-room.webp)

Everything about one room or system. It starts with its own title and key figures, and a close button on the right. The top corners are 38 px.

## Touch and confirmation

- A **tap** on a card with an arrow opens a pop-up or a view. A tap on a row with a value opens the details. A lamp button, tile or switch acts.
- **Holding does nothing**, except where it is the confirmation: unlocking a door and restarting Home Assistant take 1.2 seconds of holding.
- **Ask for confirmation only for something you rarely do or that has large effects**, such as unlocking a door, all lights off or a restart. Never for lights, scenes and other things you use every day.
- **"Lights on" and "All lights off" are about the house itself.** Lights in an outdoor area, such as the garden, don't count. They stay in their own room and in the list of all lights.
- **On a large touch screen** the rows in the sidebar are 48 px high instead of 36, and the sidebar stays in place while the rest scrolls. A sidebar that is taller than the screen scrolls along until its last row shows.
- **At least 44 px to hit.** A smaller button has invisible room around it.
- With a screen reader or voice control, holding is replaced by a normal question.

## Keyboard and screen reader

- **Everything you can tap, you can reach with Tab** and press with Enter or space. This goes for every card that has a `tap_action`, also your own.
- **The ring only shows after a key press**: 3 px in blue, inside the shape of the button. A mouse or a finger never brings it up.
- **Every button has a name and a role.** The name is the text on the card. A button with only an icon needs a name of its own: `elstar_key: { name: Close }` in the card. A switch says whether it is on, a tab whether it is the current one, an option whether it is the chosen one.
- **A pop-up takes the focus** and Tab stays inside it. After closing, with the button or with Escape, the focus is back on the card that opened it.
- **Colour or an icon alone is not enough.** A badge says in words what it means, such as "Open".
- With the keyboard, holding is replaced by a normal question.

## Words

- Everyday words and short parts, separated by " · ".
- On a card: short lines without a full stop. In a pop-up or a message: whole sentences.
- Numbers follow the language of the user: `20.4°` in English, `20,4°` in Dutch and German. Power is in W below 1000 and in kW above.
- Say "Today", "Tomorrow" or the date.
- A missing value is "Unknown" or a dash. Never "NaN", "undefined" or an empty space.
- English, Dutch and German are all complete. A new text always comes in all three.

## Icons

[Material Design Icons](https://pictogrammers.com/library/mdi/), by name (`mdi:…`), because Home Assistant already includes them. No emoji, no brand logos and no drawings of our own. 20 px in an icon circle, 22 px in a lamp button, 26 px in the tab bar (22 px on a phone on its side), 16 px in a chip.

## Build your own card

The templates of the dashboard also work in your own cards, under `extra_cards` and `extra_views`:

| Template | For |
|---|---|
| `th` | a glass card on the page |
| `thp` | a card in a pop-up |
| `th_plain` | text without a card |
| `th_wall` | text on the background of a large screen |
| `th_pill` | a pill, such as a scene |
| `th_seg` | one option in a row of choices |

`variables.h` holds the building blocks: `h.row(icon, colour, name, secondLine, value, arrow, valueColour)`, `h.swrow(icon, colour, name, secondLine, isOn)`, `h.ic(icon, colour)` for an icon circle, `h.C.amber` and the other colours, `h.deg(20.4)`, `h.watt(640)` and `h.esc(text)` for text that comes from elsewhere.

```yaml
type: custom:button-card
template: th
entity: sensor.washing_machine
custom_fields:
  c: |
    [[[ const h = variables.h;
        const on = entity.state === 'running';
        return h.row('mdi:washing-machine', on ? h.C.blue : h.C.grey, 'Washing machine', on ? 'Running' : 'Ready', '', false); ]]]
```

Check a new card in light and dark, on a phone and on a large screen, with a sensor that is unavailable, and with "reduce motion" switched on.
