/**
 * Elstar dashboard for Home Assistant
 * Dashboard strategies that build a glass-style dashboard from your own areas:
 *   custom:elstar          picks one of the two below by the width of the screen
 *   custom:elstar-mobile   one column, floating tab bar
 *   custom:elstar-desktop  sidebar and up to three columns
 *
 * No build step: this file is the source. MIT licence, see LICENSE.
 * Needs button-card and Bubble Card. Colours come from the Elstar theme, with built-in fallbacks.
 */
(() => {
  'use strict';

  const VERSION = '0.3.0-beta.1';
  const NAME = 'Elstar';
  const ID = 'elstar';
  const DOCS = 'https://github.com/Mrtnvw/elstar-dashboard';

  // ---------------------------------------------------------------- texts
  const TEXT = {
    en: {
      hello: ['Good night', 'Good morning', 'Good afternoon', 'Good evening'], part: ['night', 'morning', 'afternoon', 'evening'], feels: 'feels like', light_1: 'light', light_n: 'lights',
      sky: { 'clear-night': 'Clear', cloudy: 'Cloudy', fog: 'Foggy', hail: 'Icy', lightning: 'Stormy', 'lightning-rainy': 'Stormy', partlycloudy: 'Partly cloudy', pouring: 'Wet', rainy: 'Rainy', snowy: 'Snowy', 'snowy-rainy': 'Wet', sunny: 'Sunny', windy: 'Windy', 'windy-variant': 'Windy' },
      close: 'Close', home: 'Home', lights: 'Lights', climate: 'Climate', energy: 'Energy', cameras: 'Cameras', picture_from: 'Picture from {x}', no_picture: 'No picture', rings: 'Someone is at the door', more: 'More', overview: 'Overview',
      outside: 'outside', at_home: 'Home', away: 'Away', inside: 'Inside', lights_on: 'Lights on', open: 'Open',
      power: 'Power', returning: 'Returning', unknown: 'Unknown', rooms: 'Rooms', light_on: 'light on', light_off: 'light off',
      ok: 'All good', ok_sub: 'Nothing needs your attention', offline: 'offline', detectors: 'detectors', detected: 'detected', maintenance: 'Maintenance',
      open_one: 'is open', open_many: 'doors or windows open',
      status: 'Status', safety: 'Safety', openings: 'Doors and windows', batteries: 'Low batteries', low: 'low', none: 'Nothing here',
      heating: 'heating', cooling: 'cooling', idle: 'idle', off: 'off', target: 'target', scenes: 'Scenes', covers: 'Covers',
      devices: 'Devices', media: 'Media', views: 'Views', people: 'People', settings: 'Settings',
      automations: 'Automations', updates: 'Updates', updates_none: 'Everything is up to date', updates_n: 'updates available', updating: 'Updating', finishing: 'Finishing up', restart_due: 'Restart needed', reboot_due: 'Device restart needed', repair_1: 'Open repair', repairs_n: 'open repairs', restart_for: 'Restart needed for {x}',
      update_1: 'update available', about: 'About', now: 'Now', sunrise: 'sunrise', sunset: 'sunset', closed: 'closed',
      temperature: 'Temperature', humidity: 'Humidity', humidity_in: 'humidity', air: 'Air quality', air_in: 'air', air_levels: ['Good', 'Fair', 'Poor'], pm25: 'PM2.5', on: 'on', room_temps: 'Temperature per room', other_rooms: 'Other rooms', turn_off_all: 'All lights off',
      turn_off_confirm: 'Turn off every light in the house?',
      calendar: 'Calendar', today: 'Today', yesterday: 'Yesterday', tomorrow: 'Tomorrow', all_day: 'All day', nothing_planned: 'Nothing planned', unreachable: '{x} can’t be reached', unreachable_all: 'Can’t be reached', until: 'to {x}', till: 'till {x}', event: 'Event', todo: 'To do', order: { due: 'By due date', own: 'The list’s own order' },
      all_lights: 'All lights', lamps_on: 'lights on', lamp_on: 'light on', modes: 'Modes', upkeep: 'Maintenance and setup', last24: 'Last 24 hours', period: 'Period',
      price_now: 'Electricity price now', grid: 'Grid', solar: 'Solar', no_sun: 'No sun', battery: 'Battery', from_grid: 'From the grid', to_grid: 'Returned', using: 'Using power now', using_none: 'No appliance is using power',
      charging: 'Charging', discharging: 'Discharging', heats: 'Heating', room: 'Room', playing: 'playing', cleaning: 'cleaning', unlocked: 'unlocked', armed: 'on', timer: 'timer', backup: 'Backup', no_backup: 'No automatic backup found', more_n: 'more',
      kiosk: 'Kiosk mode', kiosk_on: 'Menu and sidebar are hidden', kiosk_off: 'Full menu visible', kiosk_need: 'Needs Kiosk Mode from the Marketplace',
      edit: 'Dashboard settings', edit_sub: 'Rooms, sensors and animations',
      restart: 'Restart Home Assistant', restart_ask: 'Restart Home Assistant? The dashboard and automations are unavailable for about a minute.', restart_rest: 'Asks for confirmation first',
      reboot: 'Restart the device', reboot_ask: 'Restart the whole device? Home Assistant and all apps are unavailable for a few minutes.', reboot_busy: 'The device is restarting…',
      hold: { rest: 'Hold to restart', hold: 'Keep holding…', off: 'Released, nothing happened', busy: 'Restarting…', done: 'Connected again', fail: 'Restarting did not work' },
      lock: { is: { locked: 'Locked', unlocked: 'Unlocked', locking: 'One moment', unlocking: 'One moment', open: 'Open', opening: 'One moment', jammed: 'Jammed' }, rest: 'Hold to unlock', tap: 'Tap to lock', ask: 'Unlock {x}?', hold: 'Keep holding…', off: 'Released, still locked', busy: 'One moment' },
      say: { silent: 'no response. The switch is back where it was.', again: 'Retry' },
      car: { name: 'Car', from: 'Charges from {x}', done: 'ready around {x}', to: 'to {x}%', goal: 'charges to {x}%', plugged: 'Plugged in', unplugged: 'Not plugged in', plan: 'Charging plan', none: 'No plan yet', wait: 'Waiting for new prices', maybe: 'probably charges from {x}', refresh: 'Refresh the car', busy: 'One moment', set: 'Settings', mode: 'Charging mode', target: 'Charge to', leave: 'Departure', less: '15 minutes earlier', more: '15 minutes later', range: 'range' },
      live: { stop: 'The picture stops after two minutes, to save the battery of the camera.', http: 'You can’t talk now, because this connection isn’t secure. Open Home Assistant through an https address.' },
      film: { title: 'Recordings', sub: 'Clips from your cameras', all: 'All', busy: 'Getting the recordings', none: 'There are no recordings', fail: 'The recordings can’t be read now', bad: 'This clip can’t be played here', more: 'Show more',
        kind: { live: 'Live picture', motion: 'Motion', person: 'Person', ring: 'Doorbell', doorbell: 'Doorbell', pet: 'Pet', vehicle: 'Vehicle', package: 'Package', sound: 'Sound', event: 'Event' } },
      missing: 'This dashboard needs one more thing',
      missing_text: 'Install these dashboard cards from Settings > Marketplace (HACS on older versions) and reload the page:',
      empty: 'No areas with devices found', empty_text: 'Create areas under Settings > Areas and assign your devices to them. This dashboard then fills itself.',
      weather: { 'clear-night': 'clear', cloudy: 'cloudy', fog: 'fog', hail: 'hail', lightning: 'thunder', 'lightning-rainy': 'thunder', partlycloudy: 'partly cloudy', pouring: 'heavy rain', rainy: 'rain', snowy: 'snow', 'snowy-rainy': 'sleet', sunny: 'sunny', windy: 'windy', 'windy-variant': 'windy', exceptional: 'unusual weather' },
    },
    nl: {
      hello: ['Goedenacht', 'Goedemorgen', 'Goedemiddag', 'Goedenavond'], part: ['nacht', 'ochtend', 'middag', 'avond'], feels: 'voelt als', light_1: 'lamp', light_n: 'lampen',
      sky: { 'clear-night': 'Heldere', cloudy: 'Bewolkte', fog: 'Mistige', hail: 'Koude', lightning: 'Onstuimige', 'lightning-rainy': 'Onstuimige', partlycloudy: 'Half bewolkte', pouring: 'Natte', rainy: 'Regenachtige', snowy: 'Witte', 'snowy-rainy': 'Natte', sunny: 'Zonnige', windy: 'Winderige', 'windy-variant': 'Winderige' },
      close: 'Sluiten', home: 'Thuis', lights: 'Licht', climate: 'Klimaat', energy: 'Energie', cameras: 'Camera\'s', picture_from: 'Beeld van {x}', no_picture: 'Geen beeld', rings: 'Er wordt aangebeld', more: 'Meer', overview: 'Overzicht',
      outside: 'buiten', at_home: 'Thuis', away: 'Weg', inside: 'Binnen', lights_on: 'Lampen aan', open: 'Open',
      power: 'Stroom', returning: 'Terug', unknown: 'Onbekend', rooms: 'Ruimtes', light_on: 'licht aan', light_off: 'licht uit',
      ok: 'Alles in orde', ok_sub: 'Niets vraagt je aandacht', offline: 'offline', detectors: 'melders', detected: 'gemeld', maintenance: 'Onderhoud',
      open_one: 'staat open', open_many: 'deuren of ramen open',
      status: 'Status', safety: 'Veiligheid', openings: 'Deuren en ramen', batteries: 'Lege batterijen', low: 'leeg', none: 'Niets te melden',
      heating: 'verwarmt', cooling: 'koelt', idle: 'in rust', off: 'uit', target: 'doel', scenes: 'Scènes', covers: 'Raambekleding',
      devices: 'Apparaten', media: 'Media', views: 'Weergaven', people: 'Mensen', settings: 'Instellingen',
      automations: 'Automatiseringen', updates: 'Updates', updates_none: 'Alles is bijgewerkt', updates_n: 'updates beschikbaar', updating: 'Bezig met updaten', finishing: 'Bezig met afronden', restart_due: 'Herstart nodig', reboot_due: 'Apparaat herstarten nodig', repair_1: 'Openstaande reparatie', repairs_n: 'openstaande reparaties', restart_for: 'Herstart nodig voor {x}',
      update_1: 'update beschikbaar', about: 'Over', now: 'Nu', sunrise: 'zon op', sunset: 'zon onder', closed: 'dicht',
      temperature: 'Temperatuur', humidity: 'Luchtvochtigheid', humidity_in: 'luchtvochtigheid', air: 'Luchtkwaliteit', air_in: 'lucht', air_levels: ['Goed', 'Redelijk', 'Slecht'], pm25: 'PM2,5', on: 'aan', room_temps: 'Temperatuur per ruimte', other_rooms: 'Andere ruimtes', turn_off_all: 'Alle lampen uit',
      turn_off_confirm: 'Alle lampen in huis uitzetten?',
      calendar: 'Agenda', today: 'Vandaag', yesterday: 'Gisteren', tomorrow: 'Morgen', all_day: 'Hele dag', nothing_planned: 'Niets gepland', unreachable: '{x} niet bereikbaar', unreachable_all: 'Niet bereikbaar', until: 't/m {x}', till: 'tot {x}', event: 'Afspraak', todo: 'Te doen', order: { due: 'Op einddatum', own: 'Volgorde van de lijst zelf' },
      all_lights: 'Alle lampen', lamps_on: 'lampen aan', lamp_on: 'lamp aan', modes: 'Modi', upkeep: 'Onderhoud en instellingen', last24: 'Afgelopen 24 uur', period: 'Periode',
      price_now: 'Stroomprijs nu', grid: 'Net', solar: 'Zon', no_sun: 'Geen zon', battery: 'Batterij', from_grid: 'Van het net', to_grid: 'Teruggeleverd', using: 'Verbruikers nu', using_none: 'Geen apparaat verbruikt stroom',
      charging: 'Laadt op', discharging: 'Levert', heats: 'Verwarmt', room: 'Kamer', playing: 'speelt', cleaning: 'zuigt', unlocked: 'niet op slot', armed: 'aan', timer: 'timer', backup: 'Back-up', no_backup: 'Geen automatische back-up gevonden', more_n: 'meer',
      kiosk: 'Kioskmodus', kiosk_on: 'Menu en zijbalk zijn verborgen', kiosk_off: 'Volledig menu zichtbaar', kiosk_need: 'Vraagt Kiosk Mode uit de Marketplace',
      edit: 'Dashboard instellen', edit_sub: 'Ruimtes, sensoren en animaties',
      restart: 'Home Assistant herstarten', restart_ask: 'Home Assistant herstarten? Het dashboard en alle automatiseringen zijn dan ongeveer een minuut niet beschikbaar.', restart_rest: 'Vraagt eerst om bevestiging',
      reboot: 'Apparaat herstarten', reboot_ask: 'Het hele apparaat herstarten? Home Assistant en alle apps zijn dan een paar minuten niet beschikbaar.', reboot_busy: 'Apparaat start opnieuw op…',
      hold: { rest: 'Houd ingedrukt om te herstarten', hold: 'Blijf vasthouden…', off: 'Losgelaten, er is niets gebeurd', busy: 'Bezig met herstarten…', done: 'Weer verbonden', fail: 'Herstarten is niet gelukt' },
      lock: { is: { locked: 'Op slot', unlocked: 'Niet op slot', locking: 'Even geduld', unlocking: 'Even geduld', open: 'Open', opening: 'Even geduld', jammed: 'Geblokkeerd' }, rest: 'Houd ingedrukt om te openen', tap: 'Tik om op slot te doen', ask: '{x} ontgrendelen?', hold: 'Blijf vasthouden…', off: 'Losgelaten, nog op slot', busy: 'Even geduld' },
      say: { silent: 'geen reactie. De schakelaar staat terug.', again: 'Opnieuw' },
      car: { name: 'Auto', from: 'Laadt vanaf {x}', done: 'klaar rond {x}', to: 'tot {x}%', goal: 'laadt tot {x}%', plugged: 'Aangesloten', unplugged: 'Niet aangesloten', plan: 'Laadplan', none: 'Nog geen plan', wait: 'Wacht op nieuwe prijzen', maybe: 'laadt waarschijnlijk vanaf {x}', refresh: 'Auto verversen', busy: 'Even geduld', set: 'Instellen', mode: 'Laadmodus', target: 'Laden tot', leave: 'Vertrek', less: '15 minuten eerder', more: '15 minuten later', range: 'bereik' },
      live: { stop: 'Het beeld stopt na twee minuten, om de accu van de camera te sparen.', http: 'Praten kan nu niet, want deze verbinding is niet beveiligd. Open Home Assistant via een https-adres.' },
      film: { title: 'Opnames', sub: 'Filmpjes van je camera\'s', all: 'Alle', busy: 'Opnames ophalen', none: 'Er zijn geen opnames', fail: 'De opnames zijn nu niet te lezen', bad: 'Dit filmpje is hier niet af te spelen', more: 'Meer tonen',
        kind: { live: 'Livebeeld', motion: 'Beweging', person: 'Persoon', ring: 'Aangebeld', doorbell: 'Aangebeld', pet: 'Huisdier', vehicle: 'Voertuig', package: 'Pakket', sound: 'Geluid', event: 'Gebeurtenis' } },
      missing: 'Dit dashboard heeft nog iets nodig',
      missing_text: 'Installeer deze dashboardkaarten via Instellingen > Marketplace (HACS op oudere versies) en ververs de pagina:',
      empty: 'Geen ruimtes met apparaten gevonden', empty_text: 'Maak ruimtes aan onder Instellingen > Ruimtes en wijs je apparaten toe. Dit dashboard vult zich dan vanzelf.',
      weather: { 'clear-night': 'helder', cloudy: 'bewolkt', fog: 'mist', hail: 'hagel', lightning: 'onweer', 'lightning-rainy': 'onweer', partlycloudy: 'half bewolkt', pouring: 'zware regen', rainy: 'regen', snowy: 'sneeuw', 'snowy-rainy': 'natte sneeuw', sunny: 'zonnig', windy: 'winderig', 'windy-variant': 'winderig', exceptional: 'bijzonder weer' },
    },
    de: {
      hello: ['Gute Nacht', 'Guten Morgen', 'Guten Tag', 'Guten Abend'], part: ['in der Nacht', 'am Morgen', 'am Nachmittag', 'am Abend'], feels: 'gefühlt', light_1: 'Lampe', light_n: 'Lampen',
      sky: { 'clear-night': 'Klar', cloudy: 'Bewölkt', fog: 'Neblig', hail: 'Hagel', lightning: 'Gewitter', 'lightning-rainy': 'Gewitter', partlycloudy: 'Teils bewölkt', pouring: 'Starkregen', rainy: 'Regnerisch', snowy: 'Schnee', 'snowy-rainy': 'Schneeregen', sunny: 'Sonnig', windy: 'Windig', 'windy-variant': 'Windig' },
      close: 'Schließen', home: 'Zuhause', lights: 'Licht', climate: 'Klima', energy: 'Energie', cameras: 'Kameras', picture_from: 'Bild von {x}', no_picture: 'Kein Bild', rings: 'Es klingelt', more: 'Mehr', overview: 'Übersicht',
      outside: 'draußen', at_home: 'Zuhause', away: 'Unterwegs', inside: 'Innen', lights_on: 'Lampen an', open: 'Offen',
      power: 'Strom', returning: 'Einspeisung', unknown: 'Unbekannt', rooms: 'Räume', light_on: 'Licht an', light_off: 'Licht aus',
      ok: 'Alles in Ordnung', ok_sub: 'Nichts braucht deine Aufmerksamkeit', offline: 'offline', detectors: 'Melder', detected: 'erkannt', maintenance: 'Wartung',
      open_one: 'ist offen', open_many: 'Türen oder Fenster offen',
      status: 'Status', safety: 'Sicherheit', openings: 'Türen und Fenster', batteries: 'Schwache Batterien', low: 'schwach', none: 'Nichts zu melden',
      heating: 'heizt', cooling: 'kühlt', idle: 'in Ruhe', off: 'aus', target: 'Soll', scenes: 'Szenen', covers: 'Vorhänge und Rollläden',
      devices: 'Geräte', media: 'Medien', views: 'Ansichten', people: 'Personen', settings: 'Einstellungen',
      automations: 'Automationen', updates: 'Updates', updates_none: 'Alles ist aktuell', updates_n: 'Updates verfügbar', updating: 'Wird aktualisiert', finishing: 'Wird abgeschlossen', restart_due: 'Neustart nötig', reboot_due: 'Geräteneustart nötig', repair_1: 'Offene Reparatur', repairs_n: 'offene Reparaturen', restart_for: 'Neustart nötig für {x}',
      update_1: 'Update verfügbar', about: 'Über', now: 'Jetzt', sunrise: 'Sonnenaufgang', sunset: 'Sonnenuntergang', closed: 'geschlossen',
      temperature: 'Temperatur', humidity: 'Luftfeuchtigkeit', humidity_in: 'Luftfeuchtigkeit', air: 'Luftqualität', air_in: 'Luft', air_levels: ['Gut', 'Mäßig', 'Schlecht'], pm25: 'PM2,5', on: 'an', room_temps: 'Temperatur je Raum', other_rooms: 'Andere Räume', turn_off_all: 'Alle Lampen aus',
      turn_off_confirm: 'Alle Lampen im Haus ausschalten?',
      calendar: 'Kalender', today: 'Heute', yesterday: 'Gestern', tomorrow: 'Morgen', all_day: 'Ganztägig', nothing_planned: 'Nichts geplant', unreachable: '{x} nicht erreichbar', unreachable_all: 'Nicht erreichbar', until: 'bis {x}', till: 'bis {x}', event: 'Termin', todo: 'Aufgaben', order: { due: 'Nach Fälligkeit', own: 'Reihenfolge der Liste selbst' },
      all_lights: 'Alle Lampen', lamps_on: 'Lampen an', lamp_on: 'Lampe an', modes: 'Modi', upkeep: 'Wartung und Einrichtung', last24: 'Letzte 24 Stunden', period: 'Zeitraum',
      price_now: 'Strompreis jetzt', grid: 'Netz', solar: 'Solar', no_sun: 'Keine Sonne', battery: 'Batterie', from_grid: 'Aus dem Netz', to_grid: 'Eingespeist', using: 'Verbraucher jetzt', using_none: 'Kein Gerät verbraucht Strom',
      charging: 'Lädt', discharging: 'Entlädt', heats: 'Heizt', room: 'Raum', playing: 'spielt', cleaning: 'saugt', unlocked: 'aufgeschlossen', armed: 'scharf', timer: 'Timer', backup: 'Backup', no_backup: 'Kein automatisches Backup gefunden', more_n: 'weitere',
      kiosk: 'Kioskmodus', kiosk_on: 'Menü und Seitenleiste ausgeblendet', kiosk_off: 'Ganzes Menü sichtbar', kiosk_need: 'Braucht Kiosk Mode aus dem Marketplace',
      edit: 'Dashboard einrichten', edit_sub: 'Räume, Sensoren und Animationen',
      restart: 'Home Assistant neu starten', restart_ask: 'Home Assistant neu starten? Das Dashboard und die Automationen sind dann etwa eine Minute nicht verfügbar.', restart_rest: 'Fragt vorher nach',
      reboot: 'Gerät neu starten', reboot_ask: 'Das ganze Gerät neu starten? Home Assistant und alle Apps sind dann einige Minuten nicht verfügbar.', reboot_busy: 'Gerät startet neu…',
      hold: { rest: 'Zum Neustarten gedrückt halten', hold: 'Weiter gedrückt halten…', off: 'Losgelassen, nichts passiert', busy: 'Startet neu…', done: 'Wieder verbunden', fail: 'Neustart hat nicht geklappt' },
      lock: { is: { locked: 'Abgeschlossen', unlocked: 'Aufgeschlossen', locking: 'Moment', unlocking: 'Moment', open: 'Geöffnet', opening: 'Moment', jammed: 'Klemmt' }, rest: 'Halten zum Aufschließen', tap: 'Zum Abschließen tippen', ask: '{x} aufschließen?', hold: 'Weiter gedrückt halten…', off: 'Losgelassen, noch abgeschlossen', busy: 'Moment' },
      say: { silent: 'keine Antwort. Der Schalter steht wieder wie vorher.', again: 'Nochmal' },
      car: { name: 'Auto', from: 'Lädt ab {x}', done: 'fertig gegen {x}', to: 'bis {x}%', goal: 'lädt bis {x}%', plugged: 'Angeschlossen', unplugged: 'Nicht angeschlossen', plan: 'Ladeplan', none: 'Noch kein Plan', wait: 'Wartet auf neue Preise', maybe: 'lädt voraussichtlich ab {x}', refresh: 'Auto aktualisieren', busy: 'Moment', set: 'Einstellen', mode: 'Lademodus', target: 'Laden bis', leave: 'Abfahrt', less: '15 Minuten früher', more: '15 Minuten später', range: 'Reichweite' },
      live: { stop: 'Das Bild stoppt nach zwei Minuten, um den Akku der Kamera zu schonen.', http: 'Sprechen geht jetzt nicht, weil diese Verbindung nicht sicher ist. Öffne Home Assistant über eine https-Adresse.' },
      film: { title: 'Aufnahmen', sub: 'Clips deiner Kameras', all: 'Alle', busy: 'Aufnahmen werden geladen', none: 'Es gibt keine Aufnahmen', fail: 'Die Aufnahmen sind jetzt nicht lesbar', bad: 'Dieser Clip lässt sich hier nicht abspielen', more: 'Mehr anzeigen',
        kind: { live: 'Livebild', motion: 'Bewegung', person: 'Person', ring: 'Türklingel', doorbell: 'Türklingel', pet: 'Haustier', vehicle: 'Fahrzeug', package: 'Paket', sound: 'Geräusch', event: 'Ereignis' } },
      missing: 'Diesem Dashboard fehlt noch etwas',
      missing_text: 'Installiere diese Dashboard-Karten unter Einstellungen > Marketplace (HACS in älteren Versionen) und lade die Seite neu:',
      empty: 'Keine Bereiche mit Geräten gefunden', empty_text: 'Lege unter Einstellungen > Bereiche deine Räume an und ordne ihnen Geräte zu. Dieses Dashboard füllt sich dann von selbst.',
      weather: { 'clear-night': 'klar', cloudy: 'bewölkt', fog: 'Nebel', hail: 'Hagel', lightning: 'Gewitter', 'lightning-rainy': 'Gewitter', partlycloudy: 'teils bewölkt', pouring: 'Starkregen', rainy: 'Regen', snowy: 'Schnee', 'snowy-rainy': 'Schneeregen', sunny: 'sonnig', windy: 'windig', 'windy-variant': 'windig', exceptional: 'ungewöhnliches Wetter' },
    },
  };

  // ---------------------------------------------------------------- colours
  // Fallbacks keep the dashboard readable when the theme is not installed.
  const COLOR = { amber: '#FF9F0A', orange: '#E07800', red: '#FF3B30', green: '#28A745', blue: '#007AFF', teal: '#0E8FA8', purple: '#9A3CC9', indigo: '#5856D6', pink: '#E8336B', grey: '#7A7A7F', chev: '#AEAEB2', 'switch-off': '#DCDCE0', 'tab-off': '#76767B' };
  const v = (n) => `var(--th-${n}, ${COLOR[n]})`;
  const CARD = `var(--${ID}-card, var(--ha-card-background, var(--card-background-color)))`; // see plainColour()
  const CELL = 'var(--th-cell, var(--card-background-color))';
  // Coloured text keeps enough contrast in light and dark; icons use the full colour.
  const mix = (c, p) => `color-mix(in srgb, ${c} ${p}%, transparent)`;
  // See-through cards become solid by setting one variable, so a colour that means something stays.
  const pane = (c, p) => `color-mix(in srgb, ${c} var(--${ID}-pane, ${p}), transparent)`;
  const SOLID = '@media (prefers-reduced-transparency:reduce),(prefers-contrast:more)';
  const FORCED = '@media (forced-colors:active)'; // Windows contrast themes drop every background colour
  // What a phone keeps for itself at the sides: the camera when it lies down, and on an iPhone Duo a strip of 84 px with the
  // clock on one side only. <elstar-foot> sets --elstar-left and --elstar-right when the columns stand differently.
  const LEFT = `var(--${ID}-left, var(--safe-area-inset-left, env(safe-area-inset-left, 0px)))`, RIGHT = `var(--${ID}-right, var(--safe-area-inset-right, env(safe-area-inset-right, 0px)))`;
  // A phone on its side has little height. As in Apple's own apps, the tab bar is lower there, with the name next to the icon.
  const LOW = '@media (max-height:499px) and (min-width:560px)';
  const BOOK = '@media (horizontal-viewport-segments:2)'; // half folded, with the fold upright: nothing to tap on the fold
  const HALF = { left: 'env(viewport-segment-left 1 0, 50vw)', width: 'env(viewport-segment-width 1 0, 50vw)' };
  // Kiosk Satellite, the wall panel app, puts this object in every page. Its panels are often slow, and blur behind every card is the
  // heaviest thing to draw. Without it the cards look nearly the same, because the background is soft by itself. Pop-ups lie on text, so they are solid.
  const PANEL = window.kioskSatellite?.platform === 'kiosksatellite';
  const frost = (x) => (PANEL ? 'none' : x);
  const TOUCH = '@media (pointer:coarse)';
  const css = (o) => Object.entries(o).map(([k, x]) => ({ [k]: x }));

  // ---------------------------------------------------------------- button-card templates
  const CSS = `
.row{display:flex;align-items:center;gap:10px;text-align:left;width:100%}
.ic{width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:0 0 36px}
.ic ha-icon{--mdc-icon-size:20px;display:flex}
.tx{flex:1 1 auto;min-width:0}
.nm{font-size:15px;font-weight:500;line-height:21px;color:var(--primary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sb{font-size:13px;line-height:19px;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vl{font-size:15px;color:var(--secondary-text-color);white-space:nowrap;text-align:right;margin-left:8px;flex:0 0 auto}
.chev{--mdc-icon-size:18px;color:${v('chev')};margin-right:-4px;display:flex;flex:0 0 auto}
.chip{display:inline-flex;align-items:center;gap:5px;height:28px;padding:0 10px;border-radius:14px;font-size:13px;font-weight:600;color:var(--primary-text-color);background:${CARD}}
.chip ha-icon{--mdc-icon-size:16px;display:flex}
.sw{width:51px;height:31px;border-radius:16px;background:${v('switch-off')};position:relative;flex:0 0 51px;transition:background .2s}
.sw div{position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 2px 4px rgba(0,0,0,.2);transition:left .2s}
.sw.on{background:${v('green')}}
.sw.on div{left:22px}
.dot{width:8px;height:8px;border-radius:50%;flex:0 0 8px}
.unit{font-size:17px;font-weight:600;color:var(--secondary-text-color)}
.lbl{font-size:13px;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.cap{font-size:15px;line-height:20px;font-weight:600;color:var(--secondary-text-color)}
.three{display:flex;gap:4px;margin:10px 0 0 clamp(0px,calc(100% - 282px),46px)}
.maint{font-size:13px;line-height:18px;color:var(--secondary-text-color);margin:10px 0 0 46px;white-space:normal}
#container>div{min-width:0}
.pb{height:8px;border-radius:4px;margin-top:8px;overflow:hidden;background:color-mix(in srgb,var(--c) 20%,transparent)}
.pb i{display:block;height:100%;border-radius:4px;background:var(--c)}
.pb.any i{width:35%;animation:pb 1.8s ease-in-out infinite alternate}
.pb.still i{width:100%;opacity:.5;animation:none}
@keyframes pb{to{transform:translateX(186%)}}
@media (prefers-reduced-motion:reduce){.pb.any i{width:100%;opacity:.5;animation:none}}
${FORCED}{.pb{border:1px solid ButtonText}.pb i{forced-color-adjust:none;background:Highlight}}
${SOLID}{ha-card{--${ID}-pane:100%;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}}
${FORCED}{.sw{box-sizing:border-box;border:1px solid ButtonText}.sw div{top:1px;left:1px;forced-color-adjust:none;background:ButtonText}.sw.on{forced-color-adjust:none;background:Highlight}.sw.on div{left:21px;background:HighlightText}}
`;

  // Helpers every card can use through variables.h. Runs inside button-card: no outside references.
  const HELPERS = function (states, hass) {
    const loc = (hass && hass.locale && hass.locale.language) || 'en';
    const s = (e) => (states[e] ? states[e].state : 'unavailable');
    const a = (e, k) => (states[e] ? states[e].attributes[k] : undefined);
    const ok = (e) => !!states[e] && !['unavailable', 'unknown', 'none', ''].includes(s(e));
    const n = (e, d) => { const x = parseFloat(s(e)); return isNaN(x) ? d : x; };
    const on = (e) => s(e) === 'on';
    const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
    const num = (x, d) => new Intl.NumberFormat(loc, { minimumFractionDigits: d, maximumFractionDigits: d }).format(Math.abs(x) < 0.5 / 10 ** d ? 0 : x); // never "-0.0"
    const deg = (x) => num(x, 1) + '°';
    const watt = (x) => (Math.abs(x) < 1000 ? [num(x, 0), 'W'] : [num(x / 1000, 1), 'kW']);
    // Power in watt. Several solar inverters, grid connections or batteries come as a list and are added up.
    const pw = (e) => { const W = [].concat(e || []).map((id) => n(id) * (a(id, 'unit_of_measurement') === 'kW' ? 1000 : 1)).filter((x) => !isNaN(x)); return W.length ? W.reduce((p, q) => p + q) : undefined; };
    // A door or window reports on and off, a garage door that is a cover reports open and closed.
    const open = (e) => (e.startsWith('cover.') ? ['open', 'opening', 'closing'].includes(s(e)) : on(e));
    // Some batteries give a percentage, others only say that they are low.
    const low = (e, below) => (e.startsWith('binary_sensor.') ? on(e) : n(e, 100) < below);
    const charge = (e, word) => (e.startsWith('binary_sensor.') ? word : `${num(n(e), 0)}%`);
    const cap = (t) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : t);
    const day = (d, o) => cap(new Intl.DateTimeFormat(loc, o || { weekday: 'short', day: 'numeric', month: 'short' }).format(d));
    const tf = hass && hass.locale && hass.locale.time_format;
    const hm = (d) => new Intl.DateTimeFormat(loc, { hour: 'numeric', minute: '2-digit', ...(tf === '12' ? { hour12: true } : tf === '24' ? { hourCycle: 'h23' } : {}) }).format(d);
    // Text that follows the clock by itself. A card with an update_timer would stop reacting to its entities.
    const live = (first, data) => `<elstar-time data-x="${esc(JSON.stringify({ loc, ...data }))}">${esc(first)}</elstar-time>`;
    const clock = () => live(hm(new Date()), { o: { hour: 'numeric', minute: '2-digit', ...(tf === '12' ? { hour12: true } : tf === '24' ? { hourCycle: 'h23' } : {}) } });
    const today = (o) => { const f = o || { weekday: 'short', day: 'numeric', month: 'short' }; return live(day(new Date(), f), { o: f, cap: 1 }); };
    const part = (list) => live(list[Math.floor(new Date().getHours() / 6)], { part: list });
    // Markup that changes at set times without the card being drawn again: [[time, html], ...], the first one is for now.
    const steps = (list) => `<elstar-time style="display:block" data-x="${esc(JSON.stringify({ steps: list }))}">${list[0][1]}</elstar-time>`;
    const C = {};
    for (const k of ['amber', 'orange', 'red', 'green', 'blue', 'teal', 'purple', 'indigo', 'pink', 'grey']) C[k] = `var(--th-${k}, ${COLORS[k]})`;
    const ic = (i, c) => `<div class="ic" style="background:color-mix(in srgb, ${c} 18%, transparent)"><ha-icon icon="${esc(i)}" style="color:${c}"></ha-icon></div>`;
    const chev = '<ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>';
    // Text arguments are escaped here; pass plain text.
    const row = (i, c, nm, sb, vl, nav, vc) => `<div class="row">${ic(i, c)}<div class="tx"><div class="nm">${esc(nm)}</div>${sb ? `<div class="sb">${esc(sb)}</div>` : ''}</div>${vl ? `<div class="vl"${vc ? ` style="font-weight:600;color:color-mix(in srgb, ${vc} 55%, var(--primary-text-color))"` : ''}>${esc(vl)}</div>` : ''}${nav ? chev : ''}</div>`;
    const sw = (x) => `<div class="sw${x ? ' on' : ''}"><div></div></div>`;
    const swrow = (i, c, nm, sb, x) => `<div class="row">${ic(i, x ? c : C.grey)}<div class="tx"><div class="nm">${esc(nm)}</div>${sb ? `<div class="sb">${esc(sb)}</div>` : ''}</div>${sw(x)}</div>`;
    const date = (x) => { const d = x ? new Date(String(x).replace(' ', 'T')) : null; return d && !isNaN(d) ? d : null; };
    const days = (d) => { const z = (q) => new Date(q.getFullYear(), q.getMonth(), q.getDate()); return Math.round((z(d) - z(new Date())) / 864e5); };
    const ago = (d) => { const m = Math.round((d - Date.now()) / 6e4), f = new Intl.RelativeTimeFormat(loc, { numeric: 'auto' }); return Math.abs(m) < 60 ? f.format(m, 'minute') : Math.abs(m) < 2880 ? f.format(Math.round(m / 60), 'hour') : f.format(Math.round(m / 1440), 'day'); };
    const name = (e) => a(e, 'friendly_name') || e;
    // Names and versions of the Home Assistant updates that are waiting, such as "HA 2027.1.0".
    const release = (list, short) => list.filter(on).map((e) => {
      const w = short ? 'HA' : 'Home Assistant';
      return `${/_core/.test(e) ? w : /_operating/.test(e) ? `${w} OS` : 'Supervisor'} ${a(e, 'latest_version') || ''}`.trim();
    });
    // Updates by name, those of Home Assistant first. One gets its version too, in a longer list only Home Assistant does.
    const versions = (list) => {
      const own = /^update\.home_assistant_(core|operating_system|supervisor)(_|$)/, many = list.length > 1;
      return [...release(list.filter((e) => own.test(e)), many), ...list.filter((e) => !own.test(e)).map((e) => String(a(e, 'title') || name(e)).split(/ [—–|-] /)[0].replace(/ (Update|Firmware)$/i, '') + (!many && a(e, 'latest_version') ? ` ${a(e, 'latest_version')}` : ''))].join(', ');
    };
    // Updates that are being installed. Not every integration reports how far it is. At 100% Home Assistant is still busy for a while.
    const updating = (e) => ok(e) && !!a(e, 'in_progress');
    const progress = (list, t) => {
      const busy = list.filter(updating);
      if (!busy.length) return null;
      const all = busy.map((e) => a(e, 'update_percentage')), part = all.every((x) => typeof x === 'number') ? all.reduce((x, y) => x + y, 0) / all.length : null;
      return { part: part !== null && part < 100 ? part : null, title: part !== null && part >= 100 ? t.finishing : t.updating + (part === null ? '' : ` · ${Math.round(part)}%`), names: versions(busy) };
    };
    // What waits for a restart of Home Assistant, by name. Filled by watchRestart(), for administrators only.
    const due = () => window.elstarRestart || [];
    // After an update of the operating system the whole device has to restart, not only Home Assistant.
    const boot = () => !!window.elstarReboot;
    // The other repairs of Home Assistant: { title, bad }.
    const repairs = () => window.elstarRepairs || [];
    // The air in a room: 0 good, 1 fair, 2 poor, by the worst of CO₂ (ppm) and PM2.5 (µg/m³). Undefined without a reading.
    const air = (co2, pm) => {
      const l = [[co2, 1000, 2000], [pm, 12, 35]].filter(([e]) => e && !isNaN(n(e, NaN))).map(([e, good, fair]) => (n(e, NaN) <= good ? 0 : n(e, NaN) <= fair ? 1 : 2));
      return l.length ? Math.max(...l) : undefined;
    };
    const pic = (e, size) => { const p = a(e, 'entity_picture'); return p ? `<img src="${esc(p)}" alt="" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;display:block">` : `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${C.indigo};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:600">${esc(name(e)[0])}</div>`; };
    return { s, a, ok, n, on, open, low, charge, esc, num, deg, watt, pw, cap, day, hm, clock, today, part, steps, C, ic, chev, row, sw, swrow, date, days, ago, name, pic, release, versions, updating, progress, due, boot, repairs, air };
  };

  // Turns a function into a button-card JS template. The function only sees its arguments.
  const js = (fn, data = {}) => `[[[ return (${fn.toString()})(variables.h, ${JSON.stringify(data).replace(/\]\]\]/g, ']] ]')}, states, entity); ]]]`;
  // A native name of button-card is drawn as HTML, and one that starts with [[[ runs as a template. So names from outside go in like this.
  const words = (name) => js((h, d) => `<span>${h.esc(d.n)}</span>`, { n: name });

  // Small buttons react to touches a little outside their edge, so there are 44 px to hit.
  const reach = (inset) => `ha-card{overflow:visible!important}ha-card::after{content:"";position:absolute;inset:${inset}}`;

  const plainCard = { background: 'none', '-webkit-backdrop-filter': 'none', 'backdrop-filter': 'none', border: 'none', 'box-shadow': 'none' };
  const SOFT = 'color-mix(in srgb, var(--primary-text-color) 76%, var(--card-background-color))'; // a stronger grey for text on glass and on the background
  const templates = (desktop, motion, say) => ({
    th: {
      [ID]: motion, // marks our own cards for the motion part below
      [`${ID}_say`]: { ...say, low: !desktop },
      show_name: false, show_icon: false, show_state: false, show_label: false,
      tap_action: { action: 'none' }, hold_action: { action: 'none' }, double_tap_action: { action: 'none' },
      variables: { h: `[[[ const COLORS=${JSON.stringify(COLOR)}; return (${HELPERS.toString()})(states, hass); ]]]` },
      extra_styles: CSS,
      styles: {
        card: css({
          padding: '14px 16px 14px 10px', position: 'relative', overflow: 'hidden', 'text-align': 'left',
          background: pane(CARD, desktop ? 'var(--th-glass, 80%)' : '74%'),
          '-webkit-backdrop-filter': frost(desktop ? 'blur(28px) saturate(170%)' : 'blur(20px) saturate(180%)'),
          'backdrop-filter': frost(desktop ? 'blur(28px) saturate(170%)' : 'blur(20px) saturate(180%)'),
          'border-radius': '20px', border: `0.5px solid rgba(255,255,255,${desktop ? '.22' : '.28'})`,
          'box-shadow': desktop ? 'inset 0 1px 0 rgba(255,255,255,.35), 0 10px 30px rgba(0,0,0,.14)' : 'inset 0 1px 0 rgba(255,255,255,.22), 0 6px 20px rgba(0,0,0,.08)',
          ...(desktop ? { '--secondary-text-color': SOFT } : {}),
        }),
        grid: css({ 'grid-template-areas': '"c"', 'grid-template-columns': '1fr', 'grid-template-rows': 'auto', 'justify-items': 'stretch', 'text-align': 'left' }),
        custom_fields: { c: css({ 'justify-self': 'stretch', width: '100%', 'text-align': 'left' }) },
      },
    },
    thp: { template: 'th', styles: { card: css({ ...plainCard, background: pane(CELL, '78%') }) } },
    th_plain: { template: 'th', styles: { card: css({ ...plainCard, padding: '0 4px', overflow: 'visible' }) } },
    // Text that stands on the background itself instead of on a card.
    th_wall: { template: 'th_plain', styles: { card: css(desktop ? { '--primary-text-color': '#fff', '--secondary-text-color': 'rgba(255,255,255,.94)', 'text-shadow': '0 1px 2px rgba(0,0,0,.35), 0 1px 14px rgba(0,0,0,.4)' } : { '--secondary-text-color': SOFT }) } },
    th_cell: { template: 'th', styles: { card: css({ ...plainCard, 'border-radius': '0', padding: '13px 16px 13px 10px' }) } },
    th_cell_sep: { template: 'th_cell', extra_styles: `${CSS}\nha-card::before{content:'';position:absolute;top:0;left:56px;right:0;height:0.5px;background:var(--divider-color)}` },
    th_pill: {
      extra_styles: `${reach('-4px 0')}${FORCED}{ha-card{border:1px solid ButtonText!important}}`,
      show_name: true, show_icon: false, show_state: false, show_label: false, hold_action: { action: 'none' },
      styles: { card: css({ height: '36px', padding: '0 14px', 'border-radius': '18px', background: pane(CELL, '78%'), 'box-shadow': 'none', border: 'none' }), name: css({ 'font-size': '15px', 'font-weight': '600' }) },
    },
    // One choice in a row of two to four, see choice() below.
    th_seg: {
      [ID]: motion, extra_styles: reach('-8px 0'),
      show_name: true, show_icon: false, show_state: false, show_label: false, hold_action: { action: 'none' }, double_tap_action: { action: 'none' },
      styles: { card: css({ height: '32px', padding: '0 6px', 'border-radius': '16px', border: 'none' }), name: css({ 'font-size': '13px', 'white-space': 'nowrap', color: 'var(--primary-text-color)' }) },
    },
  });

  // ---------------------------------------------------------------- small builders
  const btn = (template, fn, data, extra = {}) => ({
    type: 'custom:button-card', template, custom_fields: { c: js(fn, data) },
    grid_options: { columns: 'full' }, ...extra,
  });
  const card = (o) => ({ styles: { card: css(o) } });
  const go = (view) => ({ action: 'navigate', navigation_path: `[[[ return '/' + location.pathname.split('/')[1] + '/${view}'; ]]]` });
  const pop = (hash) => ({ action: 'navigate', navigation_path: `#${hash}` });
  const caption = (text, wall) => btn(wall ? 'th_wall' : 'th_plain', (h, d) => `<div class="cap" style="padding:18px 0 2px 6px">${h.esc(d.text)}</div>`, { text });

  // A group: rows that share one glass card, split by thin lines.
  // `shown` on a row is a template for its display, for a row that isn't always there.
  const group = (rows, template = 'th') => ({
    type: 'custom:button-card', template, grid_options: { columns: 'full' },
    styles: {
      card: css({ padding: '0' }),
      grid: css({ 'grid-template-areas': rows.map((_, i) => `"r${i}"`).join(' '), 'grid-template-columns': '1fr', 'grid-template-rows': rows.map(() => 'auto').join(' ') }),
      custom_fields: Object.fromEntries(rows.map((r, i) => [`r${i}`, css({ width: '100%', ...(r.shown ? { display: r.shown } : {}) })])),
    },
    custom_fields: Object.fromEntries(rows.map(({ shown, ...r }, i) => [`r${i}`, { card: { type: 'custom:button-card', template: i ? 'th_cell_sep' : 'th_cell', ...r } }])),
  });
  // Name and second line of a native tile, as in our own rows.
  const TILE = '--ha-tile-info-primary-font-size:15px;--ha-tile-info-primary-font-weight:500;--ha-tile-info-primary-letter-spacing:normal;--ha-tile-info-secondary-font-size:13px;--ha-tile-info-secondary-letter-spacing:normal;--ha-tile-info-secondary-color:var(--secondary-text-color)';
  // Cards that are not ours sit in the same glass through this wrapper, so no card-mod is needed.
  const glass = (inner, more = {}) => ({ type: `custom:${ID}-glass`, card: inner, grid_options: { columns: 'full' }, ...more });
  // A row with a switch. The motion part lets it answer at once; without it the card waits for Home Assistant.
  const switchRow = (e, nm, icon, color = 'green') => ({
    entity: e, tap_action: { action: 'toggle' }, hold_action: { action: 'more-info' },
    custom_fields: { c: js((h, d) => h.swrow(d.i, h.C[d.c], d.n, h.ok(d.e) ? '' : '–', h.on(d.e)), { e, n: nm, i: icon, c: color }) },
  });
  // A lock: one tap locks it, unlocking takes a long press. Without the motion part Home Assistant asks first.
  const lockRow = (e, nm, t, motion) => {
    const shut = (yes, no) => `[[[ return entity && entity.state === 'locked' ? ${JSON.stringify(yes)} : ${JSON.stringify(no)}; ]]]`;
    return {
      entity: e, [`${ID}_hold`]: { ...t, ask: t.ask.replace('{x}', nm), when: 'locked', call: ['lock', 'unlock'] },
      tap_action: { action: 'perform-action', perform_action: shut('lock.unlock', 'lock.lock'), target: { entity_id: e }, confirmation: shut({ text: t.ask.replace('{x}', nm) }, false) },
      custom_fields: { c: js((h, d) => {
        const s = h.s(d.e), ok = h.ok(d.e), rest = !ok ? '' : s === 'locked' ? d.t.rest : ['unlocked', 'open', 'jammed'].includes(s) ? d.t.tap : '';
        return `<div class="row" data-rest="${h.esc(rest)}">${h.ic(s === 'locked' || !ok ? 'mdi:lock' : 'mdi:lock-open-variant', !ok ? h.C.grey : s === 'locked' ? h.C.green : s === 'jammed' ? h.C.red : h.C.orange)}<div class="tx"><div class="nm">${h.esc(d.n)}</div>${rest ? `<div class="sb">${h.esc(rest)}</div>` : ''}</div><div class="vl">${h.esc(ok ? d.t.is[s] || h.cap(s) : h.cap(d.o))}</div></div>`;
      }, { e, n: nm, o: t.offline, t: { is: t.is, rest: motion ? t.rest : t.ask0, tap: t.tap } }) },
    };
  };
  const rowOf = (fn, data, tap, more = {}) => ({ custom_fields: { c: js(fn, data) }, ...(tap ? { tap_action: tap } : {}), ...more });
  // Restarting Home Assistant: hold the row. Without the motion part Home Assistant asks first.
  const restartRow = (t, motion, name = t.restart) => ({
    [`${ID}_hold`]: { ...t.hold, ask: t.restart_ask }, tap_action: { action: 'perform-action', perform_action: 'homeassistant.restart', confirmation: { text: t.restart_ask } },
    custom_fields: { c: js((h, d) => `<div class="row" data-rest="${h.esc(d.b)}">${h.ic('mdi:restart', h.C.red)}<div class="tx"><div class="nm">${h.esc(d.a)}</div><div class="sb">${h.esc(d.b)}</div></div></div>`, { a: name, b: motion ? t.hold.rest : t.restart_rest }) },
  });
  // Restarting the device restarts Home Assistant too, so only one of the two rows is there.
  const rebootRow = (t, motion, name = t.reboot) => {
    const row = restartRow({ ...t, restart_ask: t.reboot_ask, hold: { ...t.hold, busy: t.reboot_busy } }, motion, name);
    return { ...row, [`${ID}_hold`]: { ...row[`${ID}_hold`], device: true }, tap_action: { ...row.tap_action, perform_action: 'hassio.host_reboot' } };
  };
  const DUE = '(variables.h.due().length && !variables.h.boot())', BOOT = 'variables.h.boot()', REPAIRS = 'variables.h.repairs().length';
  const when = (x) => `[[[ return ${x} ? 'block' : 'none'; ]]]`;

  // ---------------------------------------------------------------- reading the home
  const OPENING = ['door', 'window', 'garage_door', 'opening'];
  const GARAGE = ['garage', 'gate', 'garage_door']; // these only count as open when they stay open
  const DANGER = ['smoke', 'gas', 'carbon_monoxide', 'moisture', 'safety'];

  function readHome(hass, cfg) {
    const hide = new Set([].concat(cfg.hide || []));
    const hideAreas = new Set([].concat(cfg.hide_areas || []));
    const outside = new Set([].concat(cfg.outdoor_areas || []));
    const reg = hass.entities || {};
    const areaOf = (id) => reg[id]?.area_id || hass.devices?.[reg[id]?.device_id]?.area_id;
    const dc = (id) => hass.states[id]?.attributes.device_class;
    const ids = Object.keys(hass.states).filter((id) => !hide.has(id) && !reg[id]?.hidden).sort();
    const visible = ids.filter((id) => !reg[id]?.entity_category);
    const dom = (list, d) => list.filter((id) => id.startsWith(`${d}.`));

    const areas = Object.values(hass.areas || {}).filter((x) => !hideAreas.has(x.area_id)).map((x) => {
      const e = visible.filter((id) => areaOf(id) === x.area_id);
      // Leave out members of a light group that sits in the same room, so nothing counts twice.
      const all = dom(e, 'light');
      const members = new Set(all.flatMap((id) => hass.states[id].attributes.entity_id || []));
      const lights = all.filter((id) => !members.has(id));
      const climate = dom(e, 'climate');
      const sensor = (k) => e.find((id) => id.startsWith('sensor.') && dc(id) === k);
      return {
        id: x.area_id, name: x.name, icon: /^[\w-]+:[\w-]+$/.test(x.icon || '') ? x.icon : 'mdi:sofa-outline', floor: x.floor_id, hash: `${ID}-${['lights', 'status', 'car', 'camera', 'recordings'].includes(x.area_id) ? 'room-' : ''}${x.area_id}`, // a room can be called like one of our own pop-ups
        lights, members: all.filter((id) => members.has(id)), climate,
        temp: x.temperature_entity_id || sensor('temperature') || climate[0],
        hum: x.humidity_entity_id || sensor('humidity'), co2: sensor('carbon_dioxide'), pm: sensor('pm25'),
        covers: dom(e, 'cover'), fans: dom(e, 'fan'), media: dom(e, 'media_player'), scenes: dom(e, 'scene'),
        switches: [...dom(e, 'switch'), ...dom(e, 'input_boolean')], automations: dom(e, 'automation'), locks: dom(e, 'lock'), cameras: dom(e, 'camera'), openings: dom(e, 'binary_sensor').filter((id) => OPENING.includes(dc(id))),
      };
    }).filter((x) => x.lights.length || x.temp || x.climate.length || x.covers.length || x.fans.length || x.media.length || x.switches.length || x.locks.length || x.openings.length || x.cameras.length);

    const order = cfg.area_order || [];
    const floor = (x) => hass.floors?.[x.floor]?.level ?? 0;
    const rank = (x) => { const i = order.indexOf(x.id); return i < 0 ? 999 : i; };
    areas.sort((p, q) => rank(p) - rank(q) || floor(p) - floor(q) || p.name.localeCompare(q.name));

    const weather = cfg.weather_entity || dom(ids, 'weather')[0];
    // Accounts for devices and services are persons too, but nothing tracks them.
    const persons = dom(ids, 'person'), tracked = persons.filter((id) => hass.states[id].attributes.device_trackers?.length);
    // "Smoke" alone does not tell you where, so a message carries the area when the name does not.
    const where = {};
    for (const id of ids) {
      const area = hass.areas?.[areaOf(id)]?.name;
      if (area && !(hass.states[id].attributes.friendly_name || id).toLowerCase().includes(area.toLowerCase())) where[id] = area;
    }
    const openings = [...dom(visible, 'binary_sensor').filter((id) => OPENING.includes(dc(id))), ...dom(visible, 'cover').filter((id) => GARAGE.includes(dc(id)))];
    const percent = dom(ids, 'sensor').filter((id) => dc(id) === 'battery');
    const placed = (list) => Object.fromEntries(list.filter((id) => where[id]).map((id) => [id, where[id]]));
    // For the house as a whole every light counts once. A group whose lights are in other rooms too makes way for them.
    const known = new Set(areas.flatMap((x) => [...x.lights, ...x.members])), of = (id) => [].concat(hass.states[id].attributes.entity_id || []);
    const split = (x) => (id) => {
      return of(id).some((e) => known.has(e) && !x.members.includes(e)) ? of(id).filter((e) => !known.has(e) && hass.states[e]) : [id];
    };
    // A doorbell is an event entity that Home Assistant calls "doorbell" (Reolink has a sensor "visitor"), with a camera on the same device. Your own choice goes first.
    const pick = cfg.doorbell || {}, cams = dom(visible, 'camera'), exists = (id) => typeof id === 'string' && hass.states[id];
    const beside = (id) => cams.find((e) => reg[e]?.device_id && reg[e].device_id === reg[id]?.device_id);
    const rings = visible.filter((id) => (id.startsWith('event.') && dc(id) === 'doorbell') || (id.startsWith('binary_sensor.') && reg[id]?.platform === 'reolink' && reg[id]?.translation_key === 'visitor'));
    const bells = [...new Set([...(exists(pick.button) ? [pick.button] : []), ...rings])]
      .map((e, i) => ({ e, cam: exists(pick.camera) && (i === 0) ? pick.camera : beside(e) })).filter((x) => x.cam);
    return {
      bells, placed, areas, weather, lights: [...new Set(areas.filter((x) => !outside.has(x.id)).flatMap((x) => x.lights.flatMap(split(x))))], // "lights on" and "all off" are about the house itself
      climate: areas.flatMap((x) => x.climate),
      people: cfg.people || (tracked.length ? tracked : persons),
      danger: dom(visible, 'binary_sensor').filter((id) => DANGER.includes(dc(id))),
      openings, garage: openings.filter((id) => GARAGE.includes(dc(id))),
      batteries: [...percent, ...dom(ids, 'binary_sensor').filter((id) => dc(id) === 'battery' && !(reg[id]?.device_id && percent.some((e) => reg[e]?.device_id === reg[id].device_id)))],
      updates: dom(ids, 'update'),
      // Updates of Home Assistant itself. Only an administrator can install them, so only they get to see them on the home view.
      ha: hass.user?.is_admin ? ids.filter((id) => /^update\.home_assistant_(core|operating_system|supervisor)(_|$)/.test(id)) : [],
      automations: dom(ids, 'automation'),
      calendars: [].concat(cfg.calendars || dom(visible, 'calendar')), todo: [].concat(cfg.todo || dom(visible, 'todo')), modes: [].concat(cfg.modes || []),
      active: ['timer', 'media_player', 'vacuum', 'lawn_mower', 'lock', 'alarm_control_panel'].flatMap((d) => dom(visible, d)),
      backup: ids.find((id) => reg[id]?.platform === 'backup' && reg[id]?.translation_key === 'last_successful_automatic_backup'),
      inside: cfg.indoor_entity || areas.find((x) => x.climate.length)?.climate[0] || areas.find((x) => x.temp)?.temp,
    };
  }

  // ---------------------------------------------------------------- cards on the home view
  const greeting = (home, t, desktop) => btn('th_wall', (h, d) => {
    const temp = parseFloat(h.a(d.w, 'temperature'));
    const sub = [h.today(), h.esc(d.t.weather[h.s(d.w)] || ''), isNaN(temp) ? '' : h.esc(`${h.deg(temp)} ${d.t.outside}`)].filter(Boolean).join(' · ');
    return `<div style="font-size:34px;font-weight:700;letter-spacing:-0.4px;line-height:40px;color:var(--primary-text-color)">${h.part(d.t.hello)}</div><div class="sb" style="font-size:15px;line-height:20px;margin-top:2px">${sub}</div>`;
  }, { w: desktop ? '' : home.weather, t: { hello: t.hello, outside: t.outside, weather: t.weather } }, // large screens have a weather card below it
  card({ padding: '8px 4px 10px 6px' }));

  const people = (home, t) => btn('th', (h, d) => {
    const small = d.p.length > 2, size = small ? 32 : 40;
    const out = d.p.map((e) => {
      const st = h.s(e), at = st === 'home', lab = at ? d.home : st === 'not_home' ? d.away : h.ok(e) ? h.cap(st) : d.unknown;
      return `<div style="display:flex;align-items:center;gap:${small ? 8 : 10}px;flex:1 1 0;min-width:0"><div style="position:relative;flex:0 0 ${size}px">${h.pic(e, size)}<div style="position:absolute;right:-1px;bottom:-1px;width:12px;height:12px;border-radius:50%;background:${at ? h.C.green : h.C.grey};border:2px solid var(--ha-card-background,var(--card-background-color))"></div></div><div class="tx"><div class="nm">${h.esc(h.name(e).split(' ')[0])}</div><div class="sb">${h.esc(lab)}</div></div></div>`;
    });
    return `<div style="display:flex;gap:12px;align-items:center">${out.join('<div style="width:1px;height:32px;background:var(--divider-color);flex:0 0 1px"></div>')}</div>`;
  }, { p: home.people.slice(0, 4), home: t.at_home, away: t.away, unknown: t.unknown }, card({ padding: '14px 16px' }));

  const figure = (fn, data, tap) => btn('th', fn, data, {
    ...card({ height: '106px', padding: '14px 6px', 'box-sizing': 'border-box' }), tap_action: tap, grid_options: { columns: 4 },
  });
  const FIG = (h, d, states) => {
    let icon, color, value, unit = '', label = d.label, tint = '';
    if (d.kind === 'power') {
      icon = 'mdi:lightning-bolt'; color = h.C.blue;
      const w = h.pw(d.e);
      if (w === undefined) value = '–'; else { [value, unit] = h.watt(Math.abs(w)); if (w < 0) { label = d.back; tint = `color-mix(in srgb, ${h.C.purple} 58%, var(--primary-text-color))`; } }
      if (d.price && h.ok(d.price)) label = `${w < 0 ? `${d.back} · ` : ''}${h.num(h.n(d.price), 2)} ${h.a(d.price, 'unit_of_measurement') || ''}`;
    } else if (d.kind === 'temp') {
      icon = 'mdi:thermometer'; color = h.C.teal;
      const x = d.e.startsWith('climate.') ? parseFloat(h.a(d.e, 'current_temperature')) : h.n(d.e);
      value = x === undefined || isNaN(x) ? '–' : h.num(x, 1); unit = '°';
    } else {
      const k = d.list.filter(h.open).length;
      value = String(k);
      if (d.kind === 'lights') { icon = 'mdi:lightbulb'; color = k ? h.C.amber : h.C.grey; } else { icon = k ? 'mdi:door-open' : 'mdi:door-closed'; color = k ? h.C.orange : h.C.grey; }
    }
    return `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center"><ha-icon icon="${icon}" style="--mdc-icon-size:20px;color:${color};display:flex"></ha-icon><div style="font-size:22px;font-weight:600;letter-spacing:-0.3px;line-height:26px;color:var(--primary-text-color);white-space:nowrap">${h.esc(value)}<span class="unit"> ${unit}</span></div><div class="lbl"${tint ? ` style="color:${tint}"` : ''}>${h.esc(label)}</div></div>`;
  };
  const figures = (home, cfg, t, has, power) => {
    const out = [];
    if (power.grid) out.push(figure(FIG, { kind: 'power', e: power.grid, price: cfg.price_entity, label: t.power, back: t.returning }, go('energy')));
    if (home.inside) out.push(figure(FIG, { kind: 'temp', e: home.inside, label: t.inside }, has.climate ? go('climate') : { action: 'more-info', entity: home.inside }));
    if (home.lights.length) out.push(figure(FIG, { kind: 'lights', list: home.lights, label: t.lights_on }, pop(`${ID}-lights`)));
    if (out.length < 3 && home.openings.length) out.push(figure(FIG, { kind: 'open', list: home.openings, label: t.open }, pop(`${ID}-status`)));
    const w = 12 / Math.max(out.length, 1);
    return out.map((c) => ({ ...c, grid_options: { columns: w } }));
  };

  const statusCard = (home, t) => btn('th', (h, d, states) => {
    // A garage door counts once it has been open for ten minutes: driving in or out is no news.
    const due = (e) => Date.parse(states[e].last_changed) + 6e5, name = (e) => (d.w[e] ? `${d.w[e]} · ` : '') + h.name(e);
    const make = (now) => {
      const top = [];
      for (const e of d.danger) if (h.on(e)) top.push(h.row(h.a(e, 'device_class') === 'moisture' ? 'mdi:water-alert' : 'mdi:alert', h.C.red, name(e), '', '', !top.length));
      const open = d.openings.filter((e) => h.open(e) && !(d.garage.includes(e) && due(e) > now));
      if (open.length) top.push(h.row('mdi:door-open', h.C.orange, open.length === 1 ? `${name(open[0])} ${d.t.open_one}` : `${open.length} ${d.t.open_many}`, open.length > 1 ? open.map(name).join(', ') : '', '', !top.length));
      const off = d.danger.filter((e) => ['unavailable', 'unknown'].includes(h.s(e)));
      if (off.length) top.push(h.row('mdi:shield-alert-outline', h.C.orange, off.length === 1 ? name(off[0]) : `${off.length} ${d.t.detectors}`, off.length === 1 ? d.t.offline : `${d.t.offline}: ${off.map(name).join(', ')}`, '', !top.length));
      if (!top.length) top.push(h.row('mdi:check-circle', h.C.green, d.t.ok, d.t.ok_sub, '', true));
      // One still line: what fits in 32 characters, then "+2 more".
      const low = d.batteries.filter((e) => h.low(e, d.low)).map((e) => `${name(e).replace(/[\s:·-]*(battery( level| low)?|batterij(niveau)?|batterie(stand|ladung)?|akku(stand)?)\s*$/i, '')} ${h.charge(e, d.t.low)}`);
      const fit = [];
      for (const x of low) { if (fit.length && [...fit, x].join(', ').length > 32) break; fit.push(x); }
      const rest = low.length - fit.length;
      return top.join('<div style="height:10px"></div>') + (low.length ? `<div class="maint"><b>${d.t.maintenance}</b> · ${h.esc(fit.join(', '))}${rest ? ` <span style="white-space:nowrap">+${rest} ${d.t.more_n}</span>` : ''}</div>` : '');
    };
    const now = Date.now(), later = d.garage.filter((e) => h.open(e) && due(e) > now).map(due).sort((p, q) => p - q);
    return later.length ? h.steps([now, ...later].map((at) => [at, make(at)])) : make(now);
  }, { w: home.placed([...home.danger, ...home.openings, ...home.batteries]), danger: home.danger, openings: home.openings, garage: home.garage, batteries: home.batteries, low: 20, t: { low: t.low, ok: t.ok, ok_sub: t.ok_sub, open_one: t.open_one, open_many: t.open_many, offline: t.offline, detectors: t.detectors, maintenance: t.maintenance, more_n: t.more_n } },
  { tap_action: pop(`${ID}-status`) });
  // For administrators, with rows under the maintenance line: the updates that are waiting, the repairs, and a restart when one needs it.
  const status = (home, t, admin, motion) => {
    const box = statusCard(home, t);
    if (!admin) return box;
    const NEWS = `${JSON.stringify(home.updates)}.some((e) => variables.h.on(e) || variables.h.updating(e))`;
    const place = (own, top, bottom) => css({ display: `[[[ return ${own} ? 'block' : 'none'; ]]]`, margin: `[[[ return \`\${${top} ? 10 : 0}px -16px \${${bottom} ? -14 : 0}px -10px\`; ]]]` });
    const news = rowOf((h, d) => {
      const busy = h.progress(d.l, d.t), wait = d.l.filter((e) => h.on(e) && !h.updating(e)), k = wait.length;
      if (!busy) return k ? h.row('mdi:update', h.C.orange, k === 1 ? h.cap(d.t.update_1) : `${k} ${d.t.updates_n}`, h.versions(wait), '', true) : '';
      const bar = `<div class="pb${busy.part !== null ? '' : d.m ? ' any' : ' any still'}" style="--c:${h.C.blue}"><i style="${busy.part === null ? '' : `width:${busy.part}%`}"></i></div>`;
      return `<div class="row">${h.ic('mdi:update', h.C.blue)}<div class="tx"><div class="nm">${h.esc(busy.title)}</div><div class="sb">${h.esc(busy.names + (k ? ` · +${k} ${d.t.more_n}` : ''))}</div>${bar}</div>${h.chev}</div>`;
    }, { l: home.updates, m: motion, t: { updates_n: t.updates_n, update_1: t.update_1, updating: t.updating, finishing: t.finishing, more_n: t.more_n } }, { action: 'navigate', navigation_path: '/config/updates' });
    const row = (x) => ({ card: { type: 'custom:button-card', template: 'th_cell_sep', ...x } });
    return {
      ...box, [`${ID}_due`]: true,
      styles: {
        grid: css({ 'grid-template-areas': '"c" "up" "rp" "rs" "rb"', 'grid-template-rows': 'repeat(5, auto)' }),
        custom_fields: { up: place(NEWS, 'true', `!${REPAIRS} && !${DUE} && !${BOOT}`), rp: place(REPAIRS, `!${NEWS}`, `!${DUE} && !${BOOT}`), rs: place(DUE, `!${NEWS} && !${REPAIRS}`, 'true'), rb: place(BOOT, `!${NEWS} && !${REPAIRS}`, 'true') },
      },
      custom_fields: { ...box.custom_fields, up: row(news), rp: row(repairsRow(t)), rs: row(restartRow(t, motion, t.restart_due)), rb: row(rebootRow(t, motion, t.reboot_due)) },
    };
  };

  const heating = (home, t) => btn('th', (h, d) => {
    const doing = (...k) => d.c.filter(([e]) => h.ok(e) && h.s(e) !== 'off' && k.includes(h.a(e, 'hvac_action'))).map(([, nm]) => nm).join(', ');
    const hot = doing('heating', 'preheating'), cold = doing('cooling');
    const text = [hot && `${hot} ${d.t.heating}`, cold && `${cold} ${d.t.cooling}`].filter(Boolean).join(' · ');
    const head = h.row(cold && !hot ? 'mdi:snowflake' : 'mdi:radiator', hot ? h.C.orange : cold ? h.C.blue : h.C.grey, d.t.climate, text || h.cap(d.t.idle), '', true);
    const cells = d.c.slice(0, 3).map(([e, nm]) => {
      const cur = parseFloat(h.a(e, 'current_temperature')), set = parseFloat(h.a(e, 'temperature')), lo = parseFloat(h.a(e, 'target_temp_low')), hi = parseFloat(h.a(e, 'target_temp_high'));
      // A thermostat that heats and cools by itself has two targets instead of one.
      const short = (x) => h.num(x, x % 1 ? 1 : 0), goal = h.s(e) === 'off' ? d.t.off : !isNaN(set) ? h.deg(set) : isNaN(lo) || isNaN(hi) ? '' : `${short(lo)}–${short(hi)}°`;
      return `<div style="flex:1;min-width:0"><div class="sb">${h.esc(nm)}</div><div style="font-size:15px;line-height:20px;font-weight:600;color:var(--primary-text-color)">${isNaN(cur) ? '–' : h.deg(cur)} <span style="white-space:nowrap;font-size:13px;font-weight:400;color:var(--secondary-text-color)">${goal && `/ ${goal}`}</span></div></div>`;
    });
    return `${head}<div class="three">${cells.join('')}</div>`;
  }, { c: home.areas.flatMap((x) => x.climate.map((e) => [e, x.name])), t: { climate: t.climate, heating: t.heating, cooling: t.cooling, idle: t.idle, off: t.off } },
  { tap_action: go('climate') });

  // Small chips for what is going on right now. The row disappears when nothing is.
  const CHIPS = (h, d, states) => {
    const A = [];
    for (const [e, i, n] of d.modes) if (h.on(e)) A.push([i, h.C.teal, `${n} · ${d.t.on}`]);
    for (const e of d.active) {
      const k = e.split('.')[0], x = h.s(e), n = h.name(e);
      if (k === 'alarm_control_panel' && /^armed/.test(x)) A.push(['mdi:shield-home', h.C.green, `${n} · ${d.t.armed}`]);
      else if (k === 'lock' && ['unlocked', 'open', 'jammed'].includes(x)) A.push(['mdi:lock-open-variant', h.C.orange, `${n} · ${d.t.unlocked}`]);
      else if (k === 'media_player' && x === 'playing') A.push(['mdi:play-circle', h.C.pink, `${n} · ${h.a(e, 'media_title') || d.t.playing}`]);
      else if (['vacuum', 'lawn_mower'].includes(k) && ['cleaning', 'mowing', 'returning'].includes(x)) A.push([k === 'vacuum' ? 'mdi:robot-vacuum' : 'mdi:robot-mower', h.C.blue, n]);
      else if (k === 'timer' && x === 'active') { const f = h.date(h.a(e, 'finishes_at')); A.push(['mdi:timer-outline', h.C.orange, `${n}${f ? ` · ${h.hm(f)}` : ''}`]); }
    }
    const sun = d.solar && h.pw(d.solar);
    if (sun > 0) A.push(['mdi:solar-power', h.C.amber, `${d.t.solar} · ${h.watt(sun).join(' ')}`]);
    return A.map(([i, c, x]) => `<span class="chip" style="max-width:100%;box-sizing:border-box"><ha-icon icon="${h.esc(i)}" style="color:${c}"></ha-icon><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${h.esc(x)}</span></span>`).join('');
  };
  const chips = (hass, home, power, t) => {
    const modes = home.modes.map((e) => [e, hass.states[e]?.attributes.icon || 'mdi:toggle-switch-outline', hass.states[e]?.attributes.friendly_name || e]);
    const D = JSON.stringify({ modes, active: home.active, solar: power.solar, t: { on: t.on, armed: t.armed, unlocked: t.unlocked, playing: t.playing, solar: t.solar } }).replace(/\]\]\]/g, ']] ]');
    if (![...home.modes, ...home.active, power.solar].some(Boolean)) return [];
    return [btn('th_plain', (h, d) => d.x, {}, {
      styles: { card: css({ display: `[[[ return (${CHIPS.toString()})(variables.h, ${D}, states) ? 'block' : 'none'; ]]]` }) },
      custom_fields: { c: `[[[ return '<div style="display:flex;flex-wrap:wrap;gap:6px">' + (${CHIPS.toString()})(variables.h, ${D}, states) + '</div>'; ]]]` },
    })];
  };

  // The next day that has something on it, one line per event. A calendar entity only knows a single event, so the
  // list itself is fetched by the custom element further down, which builds this card from it.
  const DAY_COLORS = ['#AF52DE', '#0A84FF', '#FF375F', '#FF9F0A', '#30B0C7', '#34C759', '#5856D6', '#A2845E'];
  const agenda = (home, t) => ({
    type: `custom:${ID}-agenda`, grid_options: { columns: 'full' }, calendars: home.calendars,
    texts: { calendar: t.calendar, nothing_planned: t.nothing_planned, unreachable: t.unreachable, unreachable_all: t.unreachable_all, until: t.until, till: t.till, event: t.event, more_n: t.more_n, today: t.today, tomorrow: t.tomorrow, now: t.now, all_day: t.all_day },
  });
  // Today and tomorrow. Only when both are empty, the first day that has something.
  const agendaCard = (events, down, t, count) => btn('th', (h, d) => {
    const now = new Date(), soft = (c) => `color-mix(in srgb, ${c} 55%, var(--primary-text-color))`;
    const names = d.down.map((e) => h.name(e)).join(', '), lost = names ? d.t.unreachable.replace('{x}', names) : '';
    const E = (d.events || []).map((x) => ({ ...x, st: new Date(x.st), en: new Date(x.en) })).filter((x) => x.en > now)
      .map((x) => ({ ...x, dd: Math.max(0, h.days(x.st)), ed: h.days(new Date(Math.max(+x.st, x.en - 1))) }))
      .sort((p, q) => p.dd - q.dd || q.all - p.all || p.st - q.st);
    if (!E.length) return h.row(lost ? 'mdi:calendar-alert' : 'mdi:calendar-blank', lost ? h.C.orange : h.C.purple, d.t.calendar, !d.events ? '' : d.down.length === d.count ? d.t.unreachable_all : lost || d.t.nothing_planned, '', true);
    const short = (x) => `${h.day(x, { weekday: 'short' }).toLowerCase()} ${x.getDate()}`, date = (x) => (d.t.until.startsWith('t/m') ? short(x) : h.cap(short(x)));
    const time = (x) => {
      if (x.all) return x.ed > x.dd ? d.t.until.replace('{x}', date(new Date(x.en - 1))) : d.t.all_day;
      if (x.st > now) return h.hm(x.st);
      return x.ed > 0 ? d.t.until.replace('{x}', date(new Date(x.en - 1))) : h.days(x.st) < 0 ? d.t.till.replace('{x}', h.hm(x.en)) : d.t.now;
    };
    const line = (x) => `<div style="display:flex;align-items:center;gap:10px;margin-top:6px"><span class="dot" style="background:${x.c}"></span><span class="sb" style="flex:0 0 64px">${h.esc(time(x))}</span><span class="nm" style="flex:1 1 auto">${h.esc(x.m || d.t.event)}</span></div>`;
    const head = (n, i) => {
      const on = new Date(); on.setDate(on.getDate() + n);
      return `<div class="nm" style="font-weight:600;margin-top:${i ? 12 : 7}px">${h.esc(n === 0 ? d.t.today : n === 1 ? d.t.tomorrow : h.day(on))}${n < 2 ? `<span style="font-weight:400;color:var(--secondary-text-color)"> · ${h.esc(h.day(on))}</span>` : ''}</div>`;
    };
    const days = E[0].dd < 2 ? [0, 1].filter((n) => E.some((x) => x.dd === n)) : [E[0].dd];
    const blocks = days.map((n, i) => {
      const all = E.filter((x) => x.dd === n), max = i ? 3 : 5, some = all.length > max + 1 ? all.slice(0, max) : all; // never "+1 more", that line could hold the event itself
      return head(n, i) + some.map(line).join('') + (all.length > some.length ? `<div class="sb" style="margin:4px 0 0 18px">+${all.length - some.length} ${d.t.more_n}</div>` : '');
    }).join('');
    return `<div class="row" style="align-items:flex-start">${h.ic('mdi:calendar', h.C.purple)}<div class="tx">${blocks}${lost ? `<div class="sb" style="margin-top:8px;white-space:normal;color:${soft(h.C.orange)}">${h.esc(lost)}</div>` : ''}</div><ha-icon class="chev" style="margin-top:8px" icon="mdi:chevron-right"></ha-icon></div>`;
  }, { events, down, t, count }, { tap_action: go('calendar') });

  // ---------------------------------------------------------------- graphs
  // Drawn by Plotly Graph Card when it is installed, otherwise by Home Assistant's own cards.
  const chart = (lang, entities, height, y, layout = {}) => glass({
    type: 'custom:plotly-graph', hours_to_show: '24h', refresh_interval: 'auto', entities,
    extended_touch_support: { pinch_to_zoom: false, double_tap_drag_to_zoom: false, hold_to_scan: true },
    config: { displayModeBar: false, scrollZoom: false, doubleClick: false },
    layout: {
      height, paper_bgcolor: 'rgba(0,0,0,0)', plot_bgcolor: 'rgba(0,0,0,0)', margin: { l: 40, r: 40, t: 8, b: 24, pad: 0 }, showlegend: false, dragmode: false, hovermode: 'x unified',
      separators: (1.5).toLocaleString(lang).includes(',') ? ',.' : '.,', font: { size: 11 }, hoverlabel: { bgcolor: 'rgba(58,58,60,0.96)', bordercolor: 'rgba(255,255,255,0.10)', font: { color: '#FFFFFF', size: 12 } },
      xaxis: { tickformat: '%H:%M', hoverformat: '%H:%M', tick0: '2000-01-01 00:00', dtick: 21600000, showgrid: false, ticks: '', showline: false, fixedrange: true, showspikes: true, spikemode: 'across', spikesnap: 'cursor', spikethickness: -1, spikedash: 'dot', spikecolor: 'rgba(142,142,147,0.6)' },
      yaxis: { title: '', nticks: 4, gridcolor: 'rgba(142,142,147,0.18)', griddash: 'dot', zeroline: false, showline: false, ticks: '', fixedrange: true, ...y }, ...layout,
    },
  }, { reveal: true, pad: '0 4px 2px', css: '.textpoint text{fill:var(--primary-text-color)!important} ha-card{transition:none}' }); // without that, a black edge fades out while the card loads
  const tempChart = (c, temp, climate) => {
    const src = climate && !temp?.startsWith('sensor.') ? climate : temp;
    if (!src) return [];
    if (!c.has.plotly) return [glass(src.startsWith('sensor.') ? { type: 'sensor', entity: src, graph: 'line', detail: 2, hours_to_show: 24, name: c.t.last24 } : { type: 'history-graph', entities: [src], hours_to_show: 24 })];
    const line = { entity: src, ...(src.startsWith('climate.') ? { attribute: 'current_temperature' } : {}) };
    return [chart(c.lang, [
      ...(climate ? [
        { entity: climate, attribute: 'hvac_action', name: c.t.heats, yaxis: 'y9', showlegend: false, filters: [{ map_y: 'y === "heating" ? 1 : 0' }], line: { width: 0, shape: 'hv', color: 'rgba(255,159,10,0)' }, fill: 'tozeroy', fillcolor: 'rgba(255,159,10,0.09)', hoverinfo: 'skip', hovertemplate: null },
        { entity: climate, attribute: 'temperature', name: h1(c.t.target), yaxis: 'y', filters: ['force_numeric', { fn: '({ys, vars}) => { vars.sp = ys.filter((y) => y !== null && isFinite(y)); }' }], line: { width: 1.5, dash: 'dot', shape: 'hv', color: 'rgba(142,142,147,0.9)' }, hovertemplate: `${h1(c.t.target)} %{y:.1f}°<extra></extra>` },
      ] : []),
      { ...line, name: c.t.room, yaxis: 'y', line: { width: 2.5, shape: 'spline', smoothing: 0.6, color: '#FF9F0A' }, fill: 'tozeroy',
        filters: ['force_numeric', { fn: `({ys, vars}) => {
  const v = [...ys.filter((y) => y !== null && isFinite(y)), ...(vars.sp || [])];
  if (!v.length) { vars.lo = 0; vars.hi = 1; return; }
  let lo = Math.floor(Math.min(...v) - 0.4), hi = Math.ceil(Math.max(...v) + 0.4);
  if (hi - lo < 3) { lo = Math.floor((hi + lo - 3) / 2); hi = lo + 3; }
  vars.lo = lo; vars.hi = hi;
}` }],
        fillgradient: { type: 'vertical', colorscale: [[0, 'rgba(255,159,10,0)'], [1, 'rgba(255,159,10,0.3)']], start: '$ex vars.lo', stop: '$ex vars.hi' }, hovertemplate: `${c.t.room} %{y:.1f}°<extra></extra>`, show_value: true, texttemplate: '%{y:.1f}°', textfont: { size: 12 } },
    ], 150, { ticksuffix: '°', tickformat: '.0f', range: '$ex [vars.lo, vars.hi]', dtick: '$ex (vars.hi - vars.lo) > 4 ? 2 : 1' }, { yaxis9: { range: [0, 1], visible: false, overlaying: 'y', fixedrange: true } })];
  };
  const powerChart = (c, { grid, solar }) => {
    const all = [grid, solar].flat().filter(Boolean);
    if (!all.length) return [];
    if (!c.has.plotly) return [glass({ type: 'history-graph', entities: all, hours_to_show: 24 })];
    // Gaps of more than 15 minutes stay open instead of being bridged by a line.
    const gaps = { fn: '({xs, ys}) => { const X = [], Y = []; for (let i = 0; i < xs.length; i++) { if (i && xs[i] - xs[i - 1] > 9e5) { X.push(new Date(+xs[i - 1] + 6e4)); Y.push(null); } X.push(xs[i]); Y.push(ys[i]); } return { xs: X, ys: Y }; }' };
    const kw = (e) => ({ map_y_numbers: `y / ${c.hass.states[e]?.attributes.unit_of_measurement === 'kW' ? 1 : 1000}` });
    // Several sources of one kind make one line: all but the last are fetched out of sight and added to the last one.
    const feeds = (list, key) => list.slice(0, -1).map((entity, i) => ({
      entity, statistic: 'mean', period: '5minute', internal: true, unit_of_measurement: 'kW', yaxis: 'y',
      filters: [kw(entity), { fn: `({xs, ys, vars}) => { vars.${key}${i} = xs.map((x, k) => [+x, ys[k]]).filter((q) => q[1] != null && isFinite(q[1])); }` }],
    }));
    const total = (list, key) => (list.length < 2 ? [] : [{ fn: `({xs, ys, vars}) => {
  const all = [xs.map((x, k) => [+x, ys[k]]).filter((q) => q[1] != null && isFinite(q[1])), ${list.slice(0, -1).map((_, i) => `vars.${key}${i} || []`).join(', ')}], at = all.map(() => 0);
  const T = [...new Set(all.flatMap((l) => l.map((q) => q[0])))].sort((p, q) => p - q);
  return { xs: T.map((t) => new Date(t)), ys: T.map((t) => all.reduce((sum, l, n) => { while (at[n] + 1 < l.length && l[at[n] + 1][0] <= t) at[n] += 1; const q = l[at[n]]; return q && q[0] <= t && t - q[0] < 6e5 ? sum + q[1] : sum; }, 0)) };
}` }]);
    const serie = (list, key, name, rgb, map, abs) => {
      const entity = list[list.length - 1], sum = [kw(entity), ...total(list, key), ...(map ? [{ map_y_numbers: map }] : [])];
      const base = { entity, statistic: 'mean', period: '5minute', name, legendgroup: name, unit_of_measurement: 'kW', yaxis: 'y', connectgaps: false };
      const at = [`rgba(${rgb},0)`, `rgba(${rgb},0.32)`];
      return [
        { ...base, showlegend: false, hoverinfo: 'skip', hovertemplate: null, filters: [...sum, gaps], line: { width: 0, shape: 'spline', smoothing: 0.4, color: 'rgba(0,0,0,0)' }, fill: 'tozeroy', fillgradient: { type: 'vertical', colorscale: [[0, at[abs ? 1 : 0]], [1, at[abs ? 0 : 1]]] } },
        { ...base, filters: [...sum, gaps, ...(abs ? [{ map_y: 'y === 0 ? null : y' }] : [])], line: { width: 2, shape: 'spline', smoothing: 0.4, color: `rgb(${rgb})` }, ...(abs ? { customdata: '$ex ys.map((y) => (y == null ? null : Math.abs(y)))' } : {}), hovertemplate: `${name} %{${abs ? 'customdata' : 'y'}:.2f} kW<extra></extra>` },
      ];
    };
    const G = [].concat(grid || []), S = [].concat(solar || []);
    return [chart(c.lang, [
      ...feeds(G, 'grid'), ...feeds(S, 'solar'),
      ...(G.length ? [...serie(G, 'grid', c.t.from_grid, '10,132,255', 'y > 0 ? y : 0'), ...serie(G, 'grid', c.t.to_grid, '191,90,242', 'y < 0 ? y : 0', true)] : []),
      ...(S.length ? [serie(S, 'solar', c.t.solar, '255,159,10')[1]] : []),
    ], 190, { ticksuffix: ' kW', tickformat: '.1~f', zeroline: true, zerolinecolor: 'rgba(142,142,147,0.35)', zerolinewidth: 1, rangemode: 'tozero' },
    { showlegend: true, margin: { l: 48, r: 12, t: 26, b: 24, pad: 0 }, legend: { orientation: 'h', x: 0, xanchor: 'left', y: 1, yanchor: 'bottom', font: { size: 12 }, bgcolor: 'rgba(0,0,0,0)', itemwidth: 30, itemclick: 'toggle', itemdoubleclick: false } })];
  };

  // ---------------------------------------------------------------- rooms
  const ROOM_SUB = (h, d, states) => {
    const temp = !d.temp ? NaN : d.temp.startsWith('climate.') ? parseFloat(h.a(d.temp, 'current_temperature')) : h.n(d.temp, NaN);
    const lit = d.lights.some((e) => states[e] && states[e].state === 'on');
    const sub = [isNaN(temp) ? '' : h.deg(temp), d.lights.length ? (lit ? d.on : d.off) : ''].filter(Boolean).join(' · ');
    return d.tile ? `<div class="nm" style="font-size:16px;font-weight:600">${h.esc(d.name)}</div><div class="sb">${h.esc(sub)}</div>` : h.row(d.icon, lit ? h.C.amber : h.C.grey, d.name, sub, '', true);
  };
  const roomData = (x, t, tile) => ({ name: x.name, icon: x.icon, temp: x.temp, lights: x.lights, on: t.light_on, off: t.light_off, tile });

  const roomTile = (x, t, desktop) => {
    const glassy = (c) => pane(c, desktop ? 'var(--th-glass, 80%)' : '74%');
    const lit = (yes, no) => `[[[ return ${JSON.stringify(x.lights)}.some((e) => states[e] && states[e].state === 'on') ? '${yes}' : '${no}'; ]]]`;
    return {
      type: 'custom:button-card', template: 'th', tap_action: pop(x.hash), grid_options: { columns: 6 },
      styles: {
        card: css({ height: '126px', padding: '14px', background: lit(glassy(`color-mix(in srgb, ${v('amber')} var(--th-lit, 10%), ${CARD})`), glassy(CARD)) }),
        grid: css({ 'grid-template-areas': '"btn bdg" "txt txt"', 'grid-template-columns': '44px 1fr', 'grid-template-rows': '1fr auto' }),
        custom_fields: { btn: css({ 'align-self': 'start' }), bdg: css({ 'justify-self': 'end', 'align-self': 'start' }), txt: css({ 'justify-self': 'stretch', 'text-align': 'left' }) },
      },
      custom_fields: {
        btn: {
          card: {
            type: 'custom:button-card', [`${ID}_key`]: x.lights.length ? { name: `${x.name}: ${t.lights}`, lights: x.lights } : { skip: true }, icon: x.icon, show_name: false,
            tap_action: x.lights.length ? { action: 'perform-action', perform_action: lit('light.turn_off', 'light.turn_on'), target: { entity_id: x.lights } } : pop(x.hash),
            hold_action: { action: 'none' },
            styles: {
              card: css({ width: '44px', height: '44px', 'border-radius': '50%', padding: '0', 'box-shadow': 'none', border: 'none', background: lit(v('amber'), 'var(--secondary-background-color)') }),
              icon: css({ width: '22px', color: lit('#FFFFFF', 'var(--secondary-text-color)') }),
            },
          },
        },
        bdg: js((h, d) => {
          const b = [];
          if (d.open.some((e) => h.on(e))) b.push(['mdi:door-open', h.C.orange, d.say[0]]);
          if (d.climate.some((e) => h.s(e) !== 'off' && ['heating', 'preheating'].includes(h.a(e, 'hvac_action')))) b.push(['mdi:fire', h.C.orange, d.say[1]]);
          return `<div style="display:flex;gap:4px">${b.map(([i, c, x]) => `<span data-say="${h.esc(x)}" style="display:inline-flex;align-items:center;height:20px;border-radius:10px;padding:0 7px;color:${c};background:color-mix(in srgb, ${c} 18%, transparent)"><ha-icon icon="${i}" style="--mdc-icon-size:13px;display:flex"></ha-icon></span>`).join('')}</div>`;
        }, { open: x.openings, climate: x.climate, say: [t.open, t.heats] }),
        txt: js(ROOM_SUB, roomData(x, t, true)),
      },
    };
  };

  const rooms = (home, cfg, t, desktop) => {
    const n = Number.isInteger(cfg.room_tiles) ? cfg.room_tiles : 4;
    const withLight = home.areas.filter((x) => x.lights.length);
    let tiles = withLight.slice(0, n);
    if (tiles.length % 2 && home.areas.length > tiles.length && tiles.length > 1) tiles = tiles.slice(0, -1);
    const rest = home.areas.filter((x) => !tiles.includes(x));
    if (!home.areas.length) return [btn('thp', (h, d) => h.row('mdi:floor-plan', h.C.blue, d.a, '', '', false) + `<div class="sb" style="white-space:normal;margin:4px 0 0 46px">${h.esc(d.b)}</div>`, { a: t.empty, b: t.empty_text })];
    return [caption(t.rooms, true), ...tiles.map((x) => roomTile(x, t, desktop)),
      ...(rest.length ? [group(rest.map((x) => rowOf(ROOM_SUB, roomData(x, t, false), pop(x.hash))))] : [])];
  };

  // ---------------------------------------------------------------- pop-ups
  const POP_SOLID = `.bubble-pop-up-container{--${ID}-pane:100%;--secondary-text-color:${SOFT}}.bubble-pop-up-background{background-color:var(--primary-background-color)!important}.bubble-pop-up,.bubble-pop-up-background{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}`;
  const popup = (hash, title, sub, cards, desktop, close) => ({
    type: 'custom:bubble-card', card_type: 'pop-up', hash: `#${hash}`, name: String(title).replace(/[<>&]/g, ''), show_header: false, // Bubble Card draws the name as HTML; the title you see is in the card below
    width_desktop: desktop ? '620px' : '540px', bg_opacity: PANEL ? '100' : desktop ? '55' : '74', bg_blur: PANEL ? '0' : desktop ? '18' : '22',
    // Native tiles inside the pop-up take their colour and corners from these variables; no card-mod needed.
    styles: `.bubble-pop-up, .bubble-pop-up-background { border-radius: 38px 38px 0 0 !important; }
.bubble-pop-up-container { padding-bottom: ${desktop ? 28 : 130}px !important; --${ID}-glass: 100%; --${ID}-line: transparent; --${ID}-shadow: none; --ha-card-background: ${pane(CELL, '78%')}; --ha-card-border-radius: 20px; --ha-card-border-width: 0px; --ha-card-box-shadow: none; --ha-card-features-border-radius: 10px; ${TILE} }
${PANEL ? POP_SOLID : `${SOLID}{${POP_SOLID}}`}
${FORCED}{.bubble-pop-up-background{box-sizing:border-box;border:1px solid CanvasText}}
@media (max-width:599px){.bubble-pop-up-container{padding-left:calc(18px + ${LEFT})!important;padding-right:calc(18px + ${RIGHT})!important}}
@media (min-width:600px){.bubble-pop-up{translate:calc((${LEFT} - ${RIGHT}) / 2)}}
${LOW}{.bubble-pop-up:not(.editor){--bubble-pop-up-available-height:calc(100vh - 12px);top:12px!important}${desktop ? '' : '.bubble-pop-up-container{padding-bottom:100px!important}'}}
${BOOK}{.bubble-pop-up{translate:none;inset-inline-start:auto!important;left:${HALF.left}!important;width:${HALF.width}!important;min-width:0!important;max-width:none!important}.bubble-pop-up-container{padding-right:calc(18px + ${RIGHT})!important}}`,
    cards: [{
      type: 'custom:button-card', template: 'th_plain',
      styles: { card: css({ padding: '4px 4px 4px 8px' }), grid: css({ 'grid-template-areas': '"c x"', 'grid-template-columns': '1fr 32px', 'align-items': 'start' }) },
      custom_fields: {
        c: js((h, d) => {
          const val = (e) => (e.startsWith('climate.') ? parseFloat(h.a(e, 'current_temperature')) : h.n(e, NaN));
          const s = [d.temp && !isNaN(val(d.temp)) ? h.deg(val(d.temp)) : '', d.hum && h.ok(d.hum) ? `${h.num(h.n(d.hum), 0)}%` : ''].filter(Boolean);
          const air = h.air(d.co2, d.pm);
          if (air !== undefined) s.push(`${d.air} ${d.levels[air].toLowerCase()}`);
          if (d.lights) { const k = d.lights.filter((e) => h.on(e)).length; s.push(`${k} ${k === 1 ? d.one : d.many}`); }
          return `<div style="font-size:28px;font-weight:700;letter-spacing:-0.4px;line-height:34px;color:var(--primary-text-color)">${h.esc(d.title)}</div>${s.length ? `<div class="sb" style="font-size:15px;margin-top:2px">${s.join(' · ')}</div>` : ''}`;
        }, { title, ...sub.data }),
        x: {
          card: {
            type: 'custom:button-card', [`${ID}_key`]: { name: close }, icon: 'mdi:close', show_name: false, extra_styles: reach('-6px'), hold_action: { action: 'none' },
            tap_action: { action: 'navigate', navigation_path: '[[[ return location.pathname; ]]]' },
            styles: { card: css({ width: '32px', height: '32px', 'border-radius': '50%', padding: '0', background: 'var(--secondary-background-color)', 'box-shadow': 'none', border: 'none' }), icon: css({ width: '16px', color: 'var(--secondary-text-color)' }) },
          },
        },
      },
    }, ...cards],
  });

  const h1 = (x) => x.charAt(0).toUpperCase() + x.slice(1);
  const trim = (name, area) => (name.toLowerCase().startsWith(`${area.toLowerCase()} `) ? name.slice(area.length + 1) : name);
  // Home Assistant only draws the circle behind an icon that can be pressed. Lights, fans and switches have that by themselves; on the others the icon does the same as the rest of the tile.
  const SWITCHES = ['light', 'fan', 'switch', 'input_boolean'];
  const tile = (entity, more = {}) => ({ type: 'tile', entity, grid_options: { columns: 'full' }, ...(SWITCHES.includes(entity.split('.')[0]) ? {} : { icon_tap_action: more.tap_action || { action: 'more-info' } }), ...more });
  const pair = (list) => (list.length ? [{ type: 'grid', columns: 2, square: false, cards: list, grid_options: { columns: 'full' } }] : []);

  // Cameras of the Eufy integration have a card of their own, with the live picture and a button to talk. That card gets a pop-up. Every other camera opens Home Assistant's own.
  const LIVE = `${ID}-camera`, EUFY = 'eufy-camera-card';
  const isEufy = (hass, e) => hass.entities?.[e]?.platform === 'eufy_home_security' || hass.states[e]?.attributes.brand === 'eufy';
  const cameraCard = (c, e, more = {}, name = '') => glass({ type: `custom:${ID}-camera`, entity: e, ...(name ? { name } : {}), t: { offline: c.t.offline, none: c.t.no_picture, from: c.t.picture_from }, lang: c.lang, h24: c.h24, ...(isEufy(c.hass, e) ? { live: true } : {}) }, more);
  const livePopup = (c) => ({ ...popup(LIVE, c.t.cameras, { data: {} }, [], c.desktop, c.t.close), cards: [{ type: `custom:${ID}-live`, entity: c.eufy, t: { ...c.t.live, close: c.t.close }, grid_options: { columns: 'full' } }] });
  const filmPopup = (c) => popup(FILMS, c.t.film.title, { data: {} }, [{ type: `custom:${ID}-recordings`, folder: c.films, t: { ...c.t.film, camera: c.t.cameras, today: c.t.today, yesterday: c.t.yesterday }, lang: c.lang, h24: c.h24, grid_options: { columns: 'full' } }], c.desktop, c.t.close);
  const FILMS = `${ID}-recordings`;
  const roomPopup = (c, x) => {
    const { hass, t, desktop } = c, st = (id) => hass.states[id]?.attributes || {};
    const cap = (k) => caption(t[k]);
    // "Kitchen ceiling" in the kitchen becomes "Ceiling".
    const short = (id) => h1(trim(st(id).friendly_name || id, x.name));
    const dim = (id) => (st(id).supported_color_modes || []).some((m) => m !== 'onoff');
    const light = (id) => tile(id, { name: short(id), color: 'amber', tap_action: { action: 'toggle' }, icon_tap_action: { action: 'toggle' }, ...(dim(id) ? { features: [{ type: 'light-brightness' }], features_position: 'inline' } : {}) });
    // The scene that was started last is lit, for as long as the light has not changed since.
    // "Off" has its own grey: white text on th-grey is hard to read, above all in dark.
    const pillOf = (name, tap, own) => {
      const look = (yes, no) => js((h, d) => {
        const on = d.lights.filter((e) => h.on(e));
        if (!d.own) return d.lights.length && !on.length ? d.yes[1] : d.no;
        const at = (e) => Date.parse(h.s(e)) || 0;
        const changed = Math.min(...on.map((e) => Date.parse(states[e].last_changed)));
        return on.length && at(d.own) && d.all.every((e) => at(e) <= at(d.own)) && at(d.own) >= changed - 15000 ? d.yes[0] : d.no;
      }, { own: own || '', all: x.scenes, lights: x.lights, yes, no });
      return {
        type: 'custom:button-card', template: 'th_pill', name: words(name), tap_action: { action: 'perform-action', ...tap },
        styles: { card: css({ background: look([v('amber'), '#747479'], pane(CELL, '78%')) }), name: css({ color: look(['#1C1C1E', '#FFFFFF'], 'var(--primary-text-color)') }) },
      };
    };
    // Auto, sleep and the like, for a fan or an air purifier that has them.
    const fan = (id) => {
      const speed = st(id).supported_features & 1, modes = (st(id).supported_features & 8) && st(id).preset_modes?.length;
      return tile(id, { name: short(id), tap_action: { action: 'toggle' }, features: [...(speed || !modes ? [{ type: 'fan-speed' }] : []), ...(modes ? [{ type: 'fan-preset-modes', style: 'dropdown' }] : [])], features_position: modes ? 'bottom' : 'inline' });
    };
    const cards = [];
    if (x.scenes.length) {
      const pills = [...x.scenes.map((id) => pillOf(short(id), { perform_action: 'scene.turn_on', target: { entity_id: id } }, id)),
        ...(x.lights.length ? [pillOf(h1(t.off), { perform_action: 'light.turn_off', target: { entity_id: x.lights } })] : [])];
      cards.push({
        type: 'custom:button-card', template: 'thp', grid_options: { columns: 'full' },
        styles: { card: css({ background: 'none', padding: '0', overflow: 'visible', 'box-shadow': 'none' }), grid: css({ display: 'flex', 'flex-wrap': 'wrap', gap: '8px' }) },
        custom_fields: Object.fromEntries(pills.map((card, i) => [`p${i}`, { card }])),
      });
    }
    if (x.cameras.length) cards.push(cap('cameras'), ...x.cameras.map((id) => cameraCard(c, id, {}, short(id))));
    if (x.climate.length || x.temp || x.co2 || x.pm || x.openings.length || x.fans.length) {
      cards.push(cap('climate'), ...x.climate.map((id) => tile(id, { name: short(id), features: [{ type: 'target-temperature' }], features_position: st(id).target_temp_low != null ? 'bottom' : 'inline' })));
      if (x.co2 || x.pm) {
        cards.push(group([rowOf((h, d) => {
          const a = h.air(d.co2, d.pm), c = a === undefined ? h.C.grey : [h.C.green, h.C.amber, h.C.orange][a];
          const of = (e, name, unit) => (e ? `${name} ${h.ok(e) ? `${h.num(h.n(e), 0)}${d.co2 && d.pm ? '' : ` ${unit}`}` : '–'}` : ''); // two readings with their units don't fit on a phone
          return h.row('mdi:air-filter', c, d.nm, [of(d.co2, 'CO₂', 'ppm'), of(d.pm, d.pm25, 'µg/m³')].filter(Boolean).join(' · '),
            a === undefined ? d.u : d.levels[a], false, a === undefined ? '' : c);
        }, { co2: x.co2, pm: x.pm, nm: t.air, pm25: t.pm25, levels: t.air_levels, u: t.unknown }, { action: 'more-info', entity: x.co2 || x.pm })], 'thp'));
      }
      if (x.openings.length) {
        cards.push(group(x.openings.map((e) => rowOf((h, d) => h.row(h.on(d.e) ? 'mdi:door-open' : 'mdi:door-closed', h.on(d.e) ? h.C.orange : h.C.grey, d.nm, '', h.ok(d.e) ? (h.on(d.e) ? d.o : d.c) : d.u, false),
          { e, nm: short(e), o: t.open.toLowerCase(), c: t.closed, u: t.unknown }, { action: 'more-info', entity: e })), 'thp'));
      }
      cards.push(...x.fans.map(fan), ...tempChart(c, x.temp, x.climate[0]));
    }
    if (x.lights.length) cards.push(cap('lights'), ...x.lights.map(light), ...pair(x.members.map((id) => ({ ...tile(id, { name: short(id), color: 'amber', tap_action: { action: 'toggle' } }), grid_options: undefined }))));
    if (x.covers.length) cards.push(cap('covers'), ...x.covers.map((id) => tile(id, { name: short(id), features: [{ type: 'cover-open-close' }], features_position: 'inline' })));
    if (x.media.length) cards.push(cap('media'), ...x.media.map((id) => tile(id, { name: short(id), features: [{ type: 'media-player-playback' }] })));
    if (x.locks.length || x.switches.length) {
      // A lock that wants a code keeps Home Assistant's own control, which asks for it.
      const coded = x.locks.filter((id) => st(id).code_format), plain = x.locks.filter((id) => !st(id).code_format);
      cards.push(cap('devices'), ...coded.map((id) => tile(id, { name: short(id), features: [{ type: 'lock-commands' }], features_position: 'inline' })));
      const rows = [...plain.map((id) => lockRow(id, short(id), { ...t.lock, offline: t.offline, ask0: t.restart_rest }, c.motion)), ...x.switches.map((id) => switchRow(id, short(id), st(id).icon || 'mdi:power-socket-de'))];
      if (rows.length) cards.push(group(rows, 'thp'));
    }
    if (x.automations.length) cards.push(cap('automations'), group(x.automations.map((id) => switchRow(id, short(id), 'mdi:robot-outline', 'indigo')), 'thp'));
    return popup(x.hash, x.name, { data: { temp: x.temp, hum: x.hum, co2: x.co2, pm: x.pm, air: t.air_in, levels: t.air_levels } }, cards, desktop, t.close);
  };

  const lightsPopup = (c) => {
    const { home, t } = c, st = (id) => c.hass.states[id].attributes;
    const cards = [group([rowOf((h, d, states) => { const k = d.l.filter((e) => states[e] && states[e].state === 'on').length; return h.row('mdi:lightbulb-group-off', k ? h.C.amber : h.C.grey, d.x, '', `${k} ${d.on}`, false); }, { l: home.lights, x: t.turn_off_all, on: t.on }, { action: 'perform-action', perform_action: 'light.turn_off', target: { entity_id: home.lights }, confirmation: { text: t.turn_off_confirm } })], 'thp')];
    for (const x of home.areas.filter((q) => q.lights.length)) {
      cards.push(caption(x.name), ...pair(x.lights.map((id) => ({ type: 'tile', entity: id, name: h1(trim(st(id).friendly_name || id, x.name)), color: 'amber', tap_action: { action: 'toggle' }, icon_tap_action: { action: 'toggle' } }))));
    }
    return popup(`${ID}-lights`, t.lights, { data: { lights: home.lights, one: t.lamp_on, many: t.lamps_on } }, cards, c.desktop, t.close);
  };

  const LIST = (h, d, states) => {
    let L = d.list.filter((e) => states[e]);
    if (d.k === 'battery') L = L.filter((e) => h.low(e, d.low)).sort((p, q) => h.n(p, 0) - h.n(q, 0));
    if (!L.length) return h.row('mdi:check', h.C.green, d.none, '', '', false);
    return L.map((e) => {
      const on = d.k === 'open' ? h.open(e) : h.on(e), ok = h.ok(e);
      const r = d.k === 'battery' ? h.row('mdi:battery-alert-variant-outline', h.C.orange, h.name(e), (d.w || {})[e] || '', h.charge(e, d.b), false)
        : h.row(d.k === 'danger' ? (on ? 'mdi:alert' : 'mdi:shield-check-outline') : on ? 'mdi:door-open' : 'mdi:door-closed', !ok ? h.C.grey : on ? (d.k === 'danger' ? h.C.red : h.C.orange) : d.k === 'danger' ? h.C.green : h.C.grey, h.name(e), (d.w || {})[e] || '', !ok ? d.off : d.k === 'danger' ? (on ? d.x : 'OK') : on ? d.o : d.c, false);
      return `<div style="padding:6px 0">${r}</div>`;
    }).join('');
  };
  // Home Assistant explains a repair, and lets you ignore it, on its own page.
  const repairsRow = (t) => ({ ...rowOf((h, d) => {
    const l = h.repairs();
    return l.length ? h.row('mdi:wrench', l.some((x) => x.bad) ? h.C.red : h.C.orange, l.length === 1 ? d.one : `${l.length} ${d.many}`, l.map((x) => x.title).join(', '), '', true) : '';
  }, { one: t.repair_1, many: t.repairs_n }, { action: 'navigate', navigation_path: '/config/repairs' }), [`${ID}_due`]: true });
  const systemRows = (home, t) => [
    ...(home.backup ? [rowOf((h, d) => { const x = h.date(h.s(d.e)), late = !x || Date.now() - x > 3 * 864e5; return h.row('mdi:backup-restore', late ? h.C.orange : h.C.green, d.t.backup, x ? '' : d.t.no_backup, x ? h.ago(x) : '', false); }, { e: home.backup, t: { backup: t.backup, no_backup: t.no_backup } }, { action: 'navigate', navigation_path: '/config/backup' })] : []),
    rowOf((h, d) => {
      const all = d.l.filter((e) => h.on(e)), own = d.ha.filter((e) => h.on(e)), ha = h.release(own, own.length > 1), k = all.length, rest = k - ha.length;
      const busy = h.progress(d.l, d.t), news = busy ? `${busy.title} · ${busy.names}` : ha.length ? ha.join(' · ') + (rest ? ` · +${rest} ${d.t.more_n}` : '') : k ? `${k} ${k === 1 ? d.t.update_1 : d.t.updates_n}` : '', due = h.due(), boot = h.boot();
      const sub = boot ? [d.t.reboot_due, news].filter(Boolean).join(' · ') : due.length ? (news ? `${d.t.restart_due} · ${news}` : d.t.restart_for.replace('{x}', () => due.join(', '))) : news || d.t.updates_none;
      return h.row('mdi:update', busy || k || boot || due.length ? h.C.orange : h.C.grey, d.t.updates, sub, '', true);
    }, { l: home.updates, ha: home.ha, t: { more_n: t.more_n, updating: t.updating, finishing: t.finishing, updates: t.updates, updates_none: t.updates_none, updates_n: t.updates_n, update_1: t.update_1, restart_due: t.restart_due, restart_for: t.restart_for, reboot_due: t.reboot_due } },
    // With nothing left to update, the repairs page is where Home Assistant offers the restart.
    { action: 'navigate', navigation_path: `[[[ return (variables.h.due().length || ${BOOT}) && !${JSON.stringify(home.updates)}.some((e) => variables.h.on(e)) ? '/config/repairs' : '/config/updates'; ]]]` }, { [`${ID}_due`]: true }),
  ];
  const statusPopup = (home, t, desktop, admin, motion) => {
    const list = (k, ids, title) => (ids.length ? [caption(title), btn('thp', LIST, { k, w: home.placed(ids), list: ids, low: 20, b: t.low, x: t.detected, none: t.none, off: t.offline, o: t.open.toLowerCase(), c: t.closed })] : []);
    return popup(`${ID}-status`, t.status, { data: {} }, [...list('danger', home.danger, t.safety), ...list('open', home.openings, t.openings), ...list('battery', home.batteries, t.batteries), ...(admin ? [caption('Home Assistant'), group([...systemRows(home, t), { ...repairsRow(t), shown: when(REPAIRS) }, { ...restartRow(t, motion), shown: when(DUE) }, { ...rebootRow(t, motion), shown: when(BOOT) }], 'thp')] : [])], desktop, t.close);
  };

  // ---------------------------------------------------------------- car
  // Shows and sets what your own charger integration and automations offer. Elstar itself never starts or stops charging.
  const CAR = (h, d, now) => {
    // A moment comes as a date with a time, or as a time alone: then it is the next time the clock says so.
    const at = (e) => {
      if (!e || !h.ok(e)) return null;
      const m = /^(\d\d):(\d\d)/.exec(h.s(e));
      if (!m) return h.date(h.s(e));
      const q = new Date(now); q.setHours(+m[1], +m[2], 0, 0);
      if (q < now) q.setDate(q.getDate() + 1);
      return q;
    };
    const fill = (text, x) => text.replace('{x}', x);
    const w = d.power ? h.pw(d.power) : undefined, soc = d.battery ? h.n(d.battery) : undefined, goal = d.target ? h.n(d.target) : undefined;
    const start = at(d.start), end = at(d.end), off = !!d.plug && !h.on(d.plug), busy = w > 100, later = !busy && start > now, wait = !busy && !!d.waiting && h.on(d.waiting);
    const ready = end > now && (busy || later) ? fill(d.t.done, h.hm(end)) : '';
    const head = busy ? `${d.t.charging} · ${h.watt(w).join(' ')}` : wait && !off ? d.t.wait : later && !off ? fill(d.t.from, h.hm(start)) : d.name;
    const maybe = wait && later ? h.cap(fill(d.t.maybe, h.hm(start))) : ''; // the time can still change when the new prices are in
    const sub = busy ? [goal && fill(d.t.to, h.num(goal, 0)), ready].filter(Boolean).join(' · ') : wait && !off && maybe ? maybe : later && !wait && !off ? ready : off ? d.t.unplugged : d.plug && h.ok(d.plug) ? d.t.plugged : '';
    const plan = busy ? (end > now ? `${d.t.now} – ${h.hm(end)}` : d.t.now) : wait ? d.t.wait : later ? h.hm(start) + (end > start ? ` – ${h.hm(end)}` : '') : d.t.none;
    return { soc, goal, head, sub: h.cap(sub), plan, maybe, color: busy ? h.C.green : (later || wait) && !off ? h.C.blue : h.C.grey, times: [start, end].filter((x) => x > now).map(Number).sort((p, q) => p - q) };
  };
  // Draws again by itself when the plan starts or ends.
  const carJs = (fn, d) => {
    const D = JSON.stringify(d).replace(/\]\]\]/g, ']] ]');
    return `[[[ const h = variables.h, d = ${D}, car = ${CAR.toString()}, draw = ${fn.toString()}; const now = Date.now(), first = car(h, d, now); return h.steps([now, ...first.times].map((x) => [x, draw(h, d, car(h, d, x))])); ]]]`;
  };
  const carData = (c) => ({ ...c.car, name: c.car.name || c.t.car.name, t: { ...c.t.car, charging: c.t.charging, idle: c.t.idle, now: c.t.now } });
  const carRow = (c, always) => ({ custom_fields: { c: carJs((h, d, x) => h.row('mdi:ev-station', x.color, d.always ? d.name : x.head, d.always && x.head !== d.name ? x.head : x.sub, x.soc === undefined ? '' : `${h.num(x.soc, 0)}%`, true), { ...carData(c), always }) }, tap_action: pop(`${ID}-car`) });
  const carCard = (c) => ({ type: 'custom:button-card', template: 'th', grid_options: { columns: 'full' }, ...carRow(c) });

  // Two to four short options next to each other. More than that, or longer ones, become Home Assistant's own list.
  const choice = (c, e, icon, color, name) => {
    const list = c.hass.states[e]?.attributes.options || [], text = (x) => (/^\d+$/.test(x) ? `${x}%` : c.hass.formatEntityState?.(c.hass.states[e], x) || x);
    if (list.length < 2 || list.length > 4 || list.some((x) => text(x).length > 12 || x.includes('[[['))) return null; // the option itself goes into the action, where button-card would run it
    const look = (o, yes, no) => `[[[ return states['${e}'] && states['${e}'].state === ${JSON.stringify(o)} ? '${yes}' : '${no}'; ]]]`;
    return {
      styles: { grid: css({ 'grid-template-areas': '"c" "t"', 'row-gap': '10px' }), custom_fields: { t: css({ width: '100%', 'box-sizing': 'border-box', 'padding-left': '6px' }) } },
      custom_fields: {
        c: js((h, d) => h.row(d.i, h.C[d.c], d.n, '', '', false), { i: icon, c: color, n: name }),
        t: { card: {
          type: 'custom:button-card', template: 'th_cell',
          styles: { card: css({ background: v('switch-off'), 'border-radius': '19px', padding: '3px', overflow: 'visible' }), grid: css({ display: 'flex', gap: '2px', 'align-items': 'center' }), custom_fields: Object.fromEntries(list.map((_, i) => [`s${i}`, css({ flex: '1 1 0', 'min-width': '0' })])) },
          custom_fields: Object.fromEntries(list.map((o, i) => [`s${i}`, { card: {
            type: 'custom:button-card', template: 'th_seg', entity: e, name: words(text(o)), [`${ID}_key`]: { name: `${name}: ${text(o)}`, pick: o },
            tap_action: { action: 'perform-action', perform_action: `${e.split('.')[0]}.select_option`, target: { entity_id: e }, data: { option: o } },
            styles: { card: css({ border: look(o, '1px solid transparent', 'none'), background: look(o, `var(--th-seg-thumb, ${CELL})`, 'transparent'), // a contrast theme of Windows draws the see-through edge
              'box-shadow': look(o, '0 1px 3px rgba(0,0,0,.12), 0 1px 1px rgba(0,0,0,.04)', 'none') }), name: css({ 'font-weight': look(o, '600', '500') }) },
          } }])),
        } },
      },
    };
  };
  // A time with a button for a quarter of an hour earlier and later. A tap on the row opens the whole clock.
  const timeRow = (e, icon, name, t) => {
    const step = (i, label, add) => ({ card: {
      type: 'custom:button-card', [`${ID}_key`]: { name: label }, icon: i, show_name: false, extra_styles: reach('-4px'), hold_action: { action: 'none' },
      tap_action: { action: 'perform-action', perform_action: e.startsWith('time.') ? 'time.set_value' : 'input_datetime.set_datetime', target: { entity_id: e }, data: { time: `[[[ const m = /(\\d\\d):(\\d\\d)/.exec((states['${e}'] || {}).state) || [0, 0, 0], x = (m[1] * 60 + +m[2] + ${add}) % 1440; return [Math.floor(x / 60), x % 60, 0].map((q) => String(q).padStart(2, '0')).join(':'); ]]]` } },
      styles: { card: css({ width: '36px', height: '36px', 'border-radius': '50%', padding: '0', background: v('switch-off'), 'box-shadow': 'none', border: 'none' }), icon: css({ width: '18px', color: 'var(--primary-text-color)' }) },
    } });
    return {
      entity: e, tap_action: { action: 'more-info' },
      styles: { grid: css({ 'grid-template-areas': '"txt m p"', 'grid-template-columns': '1fr 36px 36px', 'column-gap': '8px', 'align-items': 'center' }), custom_fields: { txt: css({ width: '100%', 'min-width': '0' }) } },
      custom_fields: {
        txt: js((h, d) => { const m = /(\d\d):(\d\d)/.exec(h.s(d.e)); return h.row(d.i, h.C.blue, d.n, '', m ? h.hm(new Date(2020, 0, 1, +m[1], +m[2])) : '–', false); }, { e, i: icon, n: name }),
        m: step('mdi:minus', t.less, 1425), p: step('mdi:plus', t.more, 15),
      },
    };
  };
  // The same cards stand in the pop-up and, if you make the car a tab, in a view of its own. There they lie on the wallpaper, so they are glass.
  const carCards = (c, tpl) => {
    const { car } = c, t = c.t.car, d = carData(c), cards = [];
    if (car.battery) {
      cards.push(btn(tpl, () => '', {}, {
        custom_fields: { c: carJs((h, q, x) => {
          const km = q.range && h.ok(q.range) ? `${h.num(h.n(q.range), 0)} ${h.a(q.range, 'unit_of_measurement') || 'km'} ${q.t.range}` : '';
          const line = [km, x.goal ? q.t.goal.replace('{x}', h.num(x.goal, 0)) : ''].filter(Boolean).join(' · ');
          return `<div class="lbl">${h.esc(x.head === q.name ? x.sub : x.head)}</div><div style="font-size:40px;font-weight:700;letter-spacing:-0.4px;line-height:46px;color:var(--primary-text-color)">${x.soc === undefined ? '–' : `${h.num(x.soc, 0)}<span class="unit"> %</span>`}</div><div style="height:8px;border-radius:4px;background:var(--secondary-background-color);overflow:hidden;margin:8px 0"><div style="height:100%;border-radius:4px;background:${x.soc < 20 ? h.C.red : x.soc < 50 ? h.C.amber : h.C.green};width:${Math.max(0, Math.min(100, x.soc || 0))}%"></div></div>${line ? `<div class="sb">${h.esc(h.cap(line))}</div>` : ''}`;
        }, d) }, ...card({ padding: '14px 16px' }),
      }));
    } else { // only a charger: then the pop-up starts with what it is doing
      cards.push(btn(tpl, () => '', {}, { custom_fields: { c: carJs((h, q, x) => (x.head === q.name ? h.row('mdi:ev-station', x.color, x.sub || h.cap(q.t.idle), '', '', false) : h.row('mdi:ev-station', x.color, x.head, x.sub, '', false)), d) } }));
    }
    if (car.start || car.waiting) cards.push(btn(tpl, () => '', {}, { custom_fields: { c: carJs((h, q, x) => `<div class="lbl">${h.esc(q.t.plan)}</div><div style="font-size:28px;font-weight:700;letter-spacing:-0.4px;line-height:34px;margin-top:2px;color:var(--primary-text-color)">${h.esc(x.plan)}</div>${x.maybe ? `<div class="sb" style="margin-top:2px">${h.esc(x.maybe)}</div>` : ''}`, d) }, ...card({ padding: '14px 16px' }) }));
    if (car.refresh) {
      const k = car.refresh.split('.')[0], run = { script: 'script.turn_on', button: 'button.press', input_button: 'input_button.press' }[k] || 'homeassistant.update_entity';
      cards.push(btn(tpl, (h, q) => { const on = q.k && h.on(q.e); return h.row('mdi:refresh', on ? h.C.grey : h.C.blue, q.t.refresh, on ? q.t.busy : '', '', false); }, { e: car.refresh, k: k === 'script', t: { refresh: t.refresh, busy: t.busy } }, { tap_action: { action: 'perform-action', perform_action: run, target: { entity_id: car.refresh } } }));
    }
    const rows = [], tiles = [];
    for (const [e, icon, color, name] of [[car.mode, 'mdi:ev-station', 'green', t.mode], [car.target, 'mdi:battery-charging-high', 'amber', t.target]]) {
      if (!e) continue;
      const seg = choice(c, e, icon, color, name);
      if (seg) rows.push(seg);
      else tiles.push(tile(e, { name, icon, features: [{ type: /number\./.test(e) ? 'numeric-input' : 'select-options' }] }));
    }
    if (car.departure) rows.push(timeRow(car.departure, 'mdi:clock-end', t.leave, t));
    if (rows.length || tiles.length) cards.push(caption(t.set, tpl === 'th'), ...(rows.length ? [group(rows, tpl)] : []), ...(tpl === 'th' ? tiles.map((x) => glass(x)) : tiles));
    return cards;
  };
  const carPopup = (c) => popup(`${ID}-car`, c.car.name || c.t.car.name, { data: {} }, carCards(c, 'thp'), c.desktop, c.t.close);

  // ---------------------------------------------------------------- navigation
  const TABS = ['energy', 'climate', 'calendar'];
  // Your own views can be a tab too, except a panel (one card fills the screen, so there is no room for the bar), a subview and a view that builds itself.
  const ownViews = (cfg, user) => [].concat(cfg.extra_views || []).filter((x) => x && typeof x.path === 'string' && /^[\w-]+$/.test(x.path) && !x.subview && !x.strategy && x.type !== 'panel' && !['home', 'more'].includes(x.path)
    && (Array.isArray(x.visible) ? x.visible.some((y) => y.user === user?.id) : x.visible !== false));
  const viewName = (t, k) => (k === 'car' ? t.car.name : t[k]);
  const VIEW_ICON = { home: ['mdi:home', 'blue'], energy: ['mdi:lightning-bolt', 'amber'], climate: ['mdi:thermometer', 'orange'], calendar: ['mdi:calendar', 'purple'], cameras: ['mdi:cctv', 'teal'], car: ['mdi:car-electric', 'blue'], more: ['mdi:dots-grid', 'grey'] };

  // The highlight of the current view hides through this variable while the gliding one is on its way.
  const pill = (c) => ({ background: `var(--${ID}-pill, ${c})`, transition: 'none' });
  // The circles of an energy flow look like every other icon circle: filled, without an edge. Home keeps its ring, because that shows where the power comes from.
  const FLOW = [['solar', '--energy-solar-color'], ['grid', '--circle-grid-color,var(--energy-grid-consumption-color)'], ['battery', '--circle-battery-color,var(--energy-battery-out-color)'], ['gas', '--energy-gas-color'], ['water', '--energy-water-color'], ['low-carbon', '--non-fossil-color,var(--energy-non-fossil-color)'],
    ['individual-top', '--individual-left-top-color'], ['individual-bottom', '--individual-left-bottom-color'], ['individual-right-top', '--individual-right-top-color'], ['individual-right-bottom', '--individual-right-bottom-color']]
    .map(([k, x]) => `.circle-container.${k} .circle{border-color:transparent;background:color-mix(in srgb,var(${x}) 18%,transparent) border-box}.circle-container.${k} .circle>:is(ha-icon,ha-svg-icon):not(.small){color:var(${x})!important}`).join('')
    + '.circle-container.home .circle{background:color-mix(in srgb,var(--primary-text-color) 7%,transparent)}';
  // One colour per source on the whole energy view. Home Assistant has its own shades for the graphs, so the glass around them passes ours on.
  const ENERGY = { solar: `var(--th-amber, ${COLOR.amber})`, grid: `var(--th-blue, ${COLOR.blue})`, back: `var(--th-purple, ${COLOR.purple})`, battery: `var(--th-green, ${COLOR.green})` };
  const ENERGY_VARS = { '--energy-solar-color': ENERGY.solar, '--energy-grid-consumption-color': ENERGY.grid, '--energy-grid-return-color': ENERGY.back, '--energy-battery-out-color': ENERGY.battery };
  const NO_RIPPLE = 'ha-ripple{display:none}';
  const HERE = `${FORCED}{ha-card{outline:2px solid Highlight;outline-offset:-2px}}`;

  // button-card draws a name as HTML and runs one that starts with [[[, so the title of your own view goes in as plain text.
  const asText = (x) => x.replace(/[&<>"'[\]]/g, (y) => `&#${y.charCodeAt(0)};`);
  const tabbar = (keys, current, tab) => ({
    type: 'custom:button-card', template: 'th', [`${ID}_bar`]: { cell: 't', keys }, grid_options: { columns: 'full' },
    extra_styles: `${CSS}${LOW}{ha-card{padding:5px!important}}${BOOK}{ha-card{left:calc(${HALF.left} + (${HALF.width} - ${RIGHT}) / 2)!important;width:min(calc(${HALF.width} - 24px - ${RIGHT}),516px)!important}}`,
    styles: {
      card: css({
        position: 'fixed', left: `calc(50% + (${LEFT} - ${RIGHT}) / 2)`, transform: 'translateX(-50%)', 'z-index': '9', bottom: 'calc(env(safe-area-inset-bottom, 0px) * 0.6 + 8px)',
        width: `min(calc(100vw - 24px - ${LEFT} - ${RIGHT}), 516px)`, 'border-radius': '999px', padding: '6px', background: pane(CARD, PANEL ? '92%' : '58%'),
        '-webkit-backdrop-filter': frost('blur(16px) saturate(190%)'), 'backdrop-filter': frost('blur(16px) saturate(190%)'), border: '0.5px solid rgba(255,255,255,.35)',
        'box-shadow': 'inset 0 1px 0 rgba(255,255,255,.45), inset 0 -0.5px 0 rgba(255,255,255,.12), 0 8px 28px rgba(0,0,0,.16)',
      }),
      grid: css({ 'grid-template-areas': `"${keys.map((_, i) => `t${i}`).join(' ')}"`, 'grid-template-columns': `repeat(${keys.length}, 1fr)` }),
    },
    custom_fields: Object.fromEntries(keys.map((k, i) => {
      const c = k === current ? v('blue') : v('tab-off');
      return [`t${i}`, { card: {
        type: 'custom:button-card', [`${ID}_key`]: { now: k === current }, name: asText(tab(k).name), icon: tab(k).icon, show_state: false, layout: 'vertical', tap_action: go(k), hold_action: { action: 'none' }, extra_styles: `${NO_RIPPLE}${LOW}{ha-card{height:44px!important;padding:0!important}#container{grid-template-areas:"i n"!important;grid-template-columns:auto minmax(0,auto)!important;justify-content:center;align-items:center;column-gap:6px}#name{margin:0!important}#img-cell{width:22px!important;height:22px!important}#icon{width:22px!important}}${k === current ? HERE : ''}`,
        styles: {
          card: css({ 'box-shadow': 'none', border: 'none', ...pill(k === current ? mix('var(--primary-text-color)', 9) : 'none'), 'border-radius': '999px', padding: '5px 0', overflow: 'visible' }),
          icon: css({ width: '26px', color: c }), name: css({ 'font-size': '11px', 'font-weight': '600', color: `color-mix(in srgb, ${c} 60%, var(--primary-text-color))`, 'margin-top': '2px', 'max-width': '100%' }),
        },
      } }];
    })),
  });

  const GROUPCAP = 'font-size:13px;line-height:17px;font-weight:600;color:var(--secondary-text-color);padding:16px 10px 4px';
  const sidebar = ({ home, keys, t, cfg, admin, name: title }, current) => {
    // A value on the right, only when it says something: lights that are on, the price, the temperature inside.
    const VALUE = (h, x) => {
      if (!x) return '';
      if (x.out) return '<ha-icon icon="mdi:arrow-top-right" style="--mdc-icon-size:15px;color:var(--th-chev, #AEAEB2);display:flex"></ha-icon>';
      const vl = (y, c) => `<span class="vl" style="font-size:13px;${c ? `font-weight:600;color:color-mix(in srgb, ${c} 55%, var(--primary-text-color))` : ''}">${y}</span>`;
      if (x.lights) { const n = x.lights.filter((e) => h.on(e)).length; return n ? vl(`${n} ${n === 1 ? x.one : x.many}`) : ''; }
      if (x.price) return h.ok(x.price) ? vl(h.esc(`${h.num(h.n(x.price), 2)} ${h.a(x.price, 'unit_of_measurement') || ''}`)) : '';
      const T = !x.inside ? NaN : x.inside.startsWith('climate.') ? parseFloat(h.a(x.inside, 'current_temperature')) : h.n(x.inside, NaN);
      const warm = x.climate.some((e) => h.s(e) !== 'off' && ['heating', 'preheating'].includes(h.a(e, 'hvac_action')));
      return isNaN(T) ? '' : vl(`${warm ? '<ha-icon icon="mdi:fire" style="--mdc-icon-size:13px;vertical-align:-1px"></ha-icon> ' : ''}${h.deg(T)}`, warm ? h.C.orange : '');
    };
    const line = (icon, color, label, active, tap, value) => ({ card: {
      type: 'custom:button-card', template: 'th_cell', [`${ID}_key`]: { now: active }, tap_action: tap, extra_styles: `${CSS}${NO_RIPPLE}${active ? HERE : ''}${TOUCH}{ha-card{padding:13px 10px!important}}`,
      styles: { card: css({ padding: '7px 10px', 'border-radius': '10px', ...pill(active ? mix(v('blue'), 16) : 'none') }) },
      custom_fields: { c: `[[[ return (${((h, d, value) => `<div class="row" style="gap:11px;min-height:22px"><ha-icon icon="${h.esc(d.icon)}" style="--mdc-icon-size:20px;color:${d.color};display:flex;flex:0 0 22px"></ha-icon><div class="nm" style="flex:1;font-weight:${d.active ? 600 : 500}">${h.esc(d.label)}</div>${value(h, d.value)}</div>`).toString()})(variables.h, ${JSON.stringify({ icon, color, label, active, value })}, ${VALUE.toString()}); ]]]` },
    } });
    const values = {
      home: home.lights.length ? { lights: home.lights, one: t.light_1, many: t.light_n } : null,
      energy: cfg.price_entity ? { price: cfg.price_entity } : null,
      climate: home.inside ? { inside: home.inside, climate: home.climate } : null,
    };
    const wide = css({ width: '100%', 'text-align': 'left', 'justify-self': 'stretch', 'min-width': '0' });
    const fields = {
      c: js((h, d) => {
        const T = parseFloat(h.a(d.w, 'temperature')), up = h.s('sun.sun') === 'above_horizon';
        const sun = new Date(h.a('sun.sun', up ? 'next_setting' : 'next_rising'));
        const w = h.s(d.w), icon = { 'clear-night': 'night', partlycloudy: 'partly-cloudy', exceptional: 'cloudy' }[w] || (d.weather[w] ? w : 'cloudy');
        const wt = [isNaN(T) ? '' : `${h.deg(T)} ${d.outside}`, d.weather[w]].filter(Boolean).join(' · ');
        return `<elstar-side></elstar-side><div style="padding:2px 6px 0 10px"><div style="display:flex;align-items:center;gap:9px;margin-bottom:14px"><div style="width:28px;height:28px;border-radius:8px;background:linear-gradient(160deg,#64D2FF,#0A84FF);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 2px 6px rgba(10,132,255,.35);display:flex;align-items:center;justify-content:center"><ha-icon icon="mdi:home" style="--mdc-icon-size:17px;color:#fff;display:flex"></ha-icon></div><div class="nm" style="font-weight:600">${h.esc(d.title)}</div></div><div style="font-size:54px;font-weight:700;letter-spacing:-1.6px;line-height:58px;color:var(--primary-text-color);font-variant-numeric:tabular-nums">${h.clock()}</div><div class="sb" style="font-size:15px;margin-top:2px">${h.today({ weekday: 'long', day: 'numeric', month: 'long' })}</div>${wt || !isNaN(sun) ? `<div style="display:flex;align-items:flex-start;gap:9px;margin-top:12px">${d.w ? `<ha-icon icon="mdi:weather-${icon}" style="--mdc-icon-size:22px;color:${h.C.blue};display:flex;flex:0 0 22px"></ha-icon>` : ''}<div style="flex:1;min-width:0"><div class="sb">${h.esc(wt)}</div>${isNaN(sun) ? '' : `<div class="sb">${h.cap(up ? d.sunset : d.sunrise)} ${h.hm(sun)}</div>`}</div></div>` : ''}</div><div style="${d.cap}">${d.views}</div>`;
      }, { w: home.weather, title, outside: t.outside, weather: t.weather, sunset: t.sunset, sunrise: t.sunrise, views: t.views, cap: GROUPCAP }),
    };
    keys.forEach((k, i) => { fields[`n${i}`] = line(VIEW_ICON[k][0], v(VIEW_ICON[k][1]), k === 'home' ? t.overview : viewName(t, k), k === current, go(k), values[k]); });
    if (home.people.length) {
      fields.p = js((h, d) => `<div style="${d.cap}">${d.people}</div>${d.p.map((e) => {
        const st = h.s(e), at = st === 'home';
        return `<div class="row" style="padding:5px 10px;gap:11px;box-sizing:border-box"><div style="position:relative;flex:0 0 28px;font-size:13px">${h.pic(e, 28)}<div style="position:absolute;right:-2px;bottom:-2px;width:10px;height:10px;border-radius:50%;background:${at ? h.C.green : h.C.grey};box-shadow:0 0 0 2px var(--ha-card-background,var(--card-background-color))"></div></div><div class="nm" style="flex:1">${h.esc(h.name(e).split(' ')[0])}</div><div class="vl" style="font-size:13px">${h.esc(at ? d.home : st === 'not_home' ? d.away : h.ok(e) ? h.cap(st) : d.unknown)}</div></div>`;
      }).join('')}`, { p: home.people, people: t.people, home: t.at_home, away: t.away, unknown: t.unknown, cap: GROUPCAP });
    }
    [].concat(cfg.links || []).forEach((x, i) => { fields[`k${i}`] = line(x.icon || 'mdi:arrow-top-right', v('grey'), x.name || x.path, false, /^([a-z][a-z\d+.-]*:|\/\/)/i.test(x.path) ? { action: 'url', url_path: x.path } : { action: 'navigate', navigation_path: x.path }, { out: true }); });
    if (admin) fields.l0 = line('mdi:cog-outline', v('grey'), t.settings, false, { action: 'navigate', navigation_path: '/config/dashboard' }, { out: true });
    const ks = Object.keys(fields);
    return {
      type: 'custom:button-card', template: 'th', [`${ID}_bar`]: { cell: 'n', keys }, grid_options: { columns: 'full' },
      styles: { card: css({ padding: '14px 8px 10px' }), grid: css({ 'grid-template-areas': ks.map((k) => `"${k}"`).join(' '), 'grid-template-columns': '1fr', 'row-gap': '2px' }), custom_fields: Object.fromEntries(ks.map((k) => [k, wide])) },
      custom_fields: fields,
    };
  };

  // The only card with a sky of its own: it follows the sun, and it rains or shows stars when that is so outside.
  const nowCard = ({ home, t, motion }) => btn('th', (h, d) => {
    const w = h.s(d.w), T = parseFloat(h.a(d.w, 'temperature')), F = parseFloat(h.a(d.w, 'apparent_temperature'));
    const icon = { 'clear-night': 'night', partlycloudy: 'partly-cloudy', exceptional: 'cloudy' }[w] || (d.weather[w] ? w : 'cloudy');
    const head = h.part(d.t.sky[w] ? d.t.part.map((x) => `${d.t.sky[w]} ${x}`) : d.t.hello);
    const up = h.s('sun.sun') === 'above_horizon', sun = h.date(h.a('sun.sun', up ? 'next_setting' : 'next_rising'));
    const line = [isNaN(T) ? '' : `${h.deg(T)} ${d.t.outside}${!isNaN(F) && Math.abs(F - T) >= 1 ? `, ${d.t.feels} ${h.deg(F)}` : ''}`, sun ? `${up ? d.t.sunset : d.t.sunrise} ${h.hm(sun)}` : ''].filter(Boolean).join(' · ');
    const wet = ['rainy', 'pouring', 'lightning-rainy', 'snowy-rainy'].includes(w), stars = w === 'clear-night' || (!up && w === 'partlycloudy');
    const star = (r, x, y) => `radial-gradient(${r}px ${r}px at ${x}% ${y}%,#fff 50%,transparent 51%)`;
    const sky = wet ? `<div class="sky" style="inset:-220px 0 0;opacity:.35;background:repeating-linear-gradient(105deg,transparent 0 9px,rgba(255,255,255,.55) 9px 10px,transparent 10px 22px) 0 0/220px 220px;${d.m ? 'animation:rain .9s linear infinite' : ''}"></div>`
      : stars ? `<div class="sky" style="inset:0;opacity:.8;background-image:${[[1.2, 12, 22], [1, 32, 12], [1.4, 58, 30], [1, 76, 16], [1.2, 88, 40], [1, 44, 48]].map((x) => star(...x)).join()};${d.m ? 'animation:stars 4s ease-in-out infinite alternate' : ''}"></div>` : '';
    return `${sky}<div style="position:relative;display:flex;gap:12px;align-items:flex-start"><div style="flex:1;min-width:0"><div style="font-size:13px;line-height:17px;font-weight:600;color:rgba(255,255,255,.8)">${d.t.now} · ${h.clock()}</div><div style="font-size:30px;font-weight:700;letter-spacing:-.6px;line-height:36px;color:#fff;margin-top:6px;white-space:normal">${head}</div><div style="font-size:15px;line-height:21px;color:rgba(255,255,255,.94);margin-top:4px;white-space:normal">${h.esc(line)}</div></div><ha-icon icon="mdi:weather-${icon}" style="--mdc-icon-size:64px;color:#fff;opacity:.92;display:flex;filter:drop-shadow(0 4px 14px rgba(0,0,0,.25))"></ha-icon></div>`;
  }, {
    w: home.weather, m: motion, weather: t.weather,
    t: { sky: t.sky, part: t.part, hello: t.hello, now: t.now, outside: t.outside, feels: t.feels, sunset: t.sunset, sunrise: t.sunrise },
  }, {
    extra_styles: `${CSS}
.sky{position:absolute;pointer-events:none}
@keyframes rain{to{transform:translateY(220px)}}
@keyframes stars{from{opacity:.45}to{opacity:.9}}
@media (prefers-contrast:more){ha-card{box-shadow:inset 0 0 0 400px rgba(0,0,0,.5)!important}}
@media (prefers-reduced-motion:reduce){.sky{animation:none!important}}`,
    ...card({
      padding: '20px', 'min-height': '210px', 'box-sizing': 'border-box',
      background: js((h, d) => {
        const e = parseFloat(h.a('sun.sun', 'elevation'));
        const G = isNaN(e) ? ['#3A4A8C', '#6A5ACD'] : e > 15 ? ['#2F80ED', '#56CCF2'] : e > 3 ? ['#4776E6', '#F6A15C'] : e > -4 ? ['#2E3A78', '#EE6F8E'] : e > -10 ? ['#141E46', '#46508F'] : ['#05081A', '#1F2A5C'];
        const grey = ['cloudy', 'fog', 'rainy', 'pouring', 'snowy', 'snowy-rainy', 'hail', 'lightning', 'lightning-rainy', 'exceptional'].includes(h.s(d.w));
        return `${grey ? 'linear-gradient(rgba(64,74,96,.45),rgba(64,74,96,.45)),' : ''}linear-gradient(150deg,${G[0]} 0%,${G[1]} 100%)`;
      }, { w: home.weather }),
    }),
  });

  // ---------------------------------------------------------------- content per view: a list of columns
  const content = {
    home: (c) => {
      const extra = [].concat(c.cfg.extra_cards || []);
      const bell = c.home.bells.length ? [{ type: `custom:${ID}-bell`, bells: c.home.bells, title: c.t.rings, close: c.t.close, lang: c.lang, h24: c.h24, motion: c.motion, grid_options: { columns: 'full' } }] : [];
      const head = [...bell, greeting(c.home, c.t, c.desktop), ...(c.desktop ? (c.home.weather ? [nowCard(c)] : []) : c.home.people.length ? [people(c.home, c.t)] : []), ...figures(c.home, c.cfg, c.t, c.has, c.power), ...chips(c.hass, c.home, c.power, c.t), status(c.home, c.t, c.admin, c.motion),
        ...(c.car?.plug ? [{ type: 'conditional', grid_options: { columns: 'full' }, conditions: [{ condition: 'state', entity: c.car.plug, state: 'on' }], card: carCard(c) }] : [])]; // the car only matters here while it is plugged in
      const mid = [...(c.home.climate.length ? [heating(c.home, c.t)] : []), ...(c.home.calendars.length ? [agenda(c.home, c.t)] : []), ...extra];
      const last = rooms(c.home, c.cfg, c.t, c.desktop);
      return mid.length ? [head, mid, last] : [head, last];
    },
    energy: (c) => {
      const { grid, solar, battery } = c.power, t = c.t, cap = (x) => caption(x, true), P = c.cfg.price_entity;
      // Power Flow Card Plus takes one entity per source, so a list goes in as one made-up entity that the glass around it adds up.
      const sum = Object.fromEntries(Object.entries({ grid, solar, battery }).filter(([, x]) => Array.isArray(x)).map(([k, x]) => [`sensor.${ID}_${k}`, x]));
      const one = (k, x) => (Array.isArray(x) ? `sensor.${ID}_${k}` : x);
      const flow = c.has.flow && (grid || solar) ? [glass({
        type: 'custom:power-flow-card-plus', kilo_threshold: 1000, kilo_decimals: 1, base_decimals: 0, min_flow_rate: 0.75, max_flow_rate: 6, clickable_entities: !Object.keys(sum).length, display_zero_lines: { mode: 'grey_out' },
        entities: {
          ...(grid ? { grid: { entity: one('grid', grid), name: t.grid, color: { consumption: ENERGY.grid, production: ENERGY.back }, display_state: 'one_way', color_circle: 'color_dynamically', color_value: false } } : {}),
          ...(solar ? { solar: { entity: one('solar', solar), name: t.solar, icon: 'mdi:solar-power', color: ENERGY.solar, display_zero_state: true } } : {}),
          ...(battery ? { battery: { entity: one('battery', battery), name: t.battery, color: { consumption: ENERGY.battery, production: ENERGY.battery } } } : {}),
          home: { name: c.name, color_icon: 'solar' },
          ...(c.power.devices.length ? { individual: c.power.devices.slice(0, 2).map((x, i) => ({ entity: x.e, name: x.n, icon: c.hass.states[x.e]?.attributes.icon || 'mdi:power-plug', color: ['#FF9F0A', '#0A84FF'][i], display_zero: false })) } : {}),
        },
      }, { sum, css: `.label{max-width:108px!important;margin:0 -14px!important}${FLOW}` })] : [];
      const W = (e, icon, color, name, plus, minus, none = '') => rowOf((h, d) => { const w = h.pw(d.e); return h.row(d.i, w ? h.C[d.c] : h.C.grey, d.n, w > 0 ? d.p : w < 0 ? d.m : w === 0 ? d.z : '', w === undefined ? '–' : h.watt(Math.abs(w)).join(' '), false); }, { e, i: icon, c: color, n: name, p: plus, m: minus, z: none }, Array.isArray(e) ? { action: 'navigate', navigation_path: '/energy' } : { action: 'more-info', entity: e });
      const rows = [
        ...(P ? [rowOf((h, d) => h.row('mdi:cash-multiple', h.C.blue, d.n, '', h.ok(d.e) ? `${h.num(h.n(d.e), 2)} ${h.a(d.e, 'unit_of_measurement') || ''}` : '–', false), { e: P, n: t.price_now }, { action: 'more-info', entity: P })] : []),
        ...(grid ? [W(grid, 'mdi:transmission-tower', 'blue', t.grid, t.from_grid, t.to_grid)] : []),
        ...(solar ? [W(solar, 'mdi:solar-power', 'amber', t.solar, '', '', t.no_sun)] : []),
        ...(battery ? [W(battery, 'mdi:home-battery-outline', 'green', t.battery, t.discharging, t.charging)] : []),
      ];
      const using = c.power.devices.length ? [cap(t.using), btn('th', (h, d) => {
        const L = d.l.map((x) => ({ ...x, w: h.pw(x.e) || 0 })).filter((x) => x.w > 1).sort((p, q) => q.w - p.w).slice(0, 6);
        if (!L.length) return h.row('mdi:leaf', h.C.green, d.none, '', '', false);
        return L.map((x) => `<div style="padding:5px 0"><div class="row"><div class="tx" style="padding-left:6px"><div style="display:flex"><div class="nm" style="flex:1">${h.esc(x.n)}</div><div class="vl">${h.watt(x.w).join(' ')}</div></div><div style="height:6px;border-radius:3px;background:var(--secondary-background-color);overflow:hidden;margin-top:6px"><div style="height:100%;border-radius:3px;background:${h.C.blue};width:${Math.max(3, (100 * x.w) / L[0].w)}%"></div></div></div></div></div>`).join('');
      }, { l: c.power.devices, none: t.using_none })] : [];
      const day = powerChart(c, c.power);
      const g = (type) => glass({ type }, { vars: ENERGY_VARS });
      const now = [title(c, 'energy'), ...(flow.length || rows.length || c.car ? [cap(t.now)] : []), ...flow, ...(c.car ? [carCard(c)] : []), ...(rows.length ? [group(rows)] : [])];
      const period = c.has.energy ? [cap(t.period), glass({ type: 'energy-date-selection' }, { css: '.card-content{padding:8px 16px!important}' }), glass({ type: 'energy-distribution', link_dashboard: true }, { vars: ENERGY_VARS, css: `${FLOW}.circle-container.grid .circle .return{color:color-mix(in srgb,var(--energy-grid-return-color) 60%,var(--primary-text-color))}.circle-container.grid .circle .consumption{color:color-mix(in srgb,var(--energy-grid-consumption-color) 60%,var(--primary-text-color))}` }), g('energy-usage-graph'), ...(c.has.gas ? [g('energy-gas-graph')] : []), ...(c.has.water ? [g('energy-water-graph')] : []), ...(c.has.devices ? [g('energy-devices-graph')] : [])] : [];
      return [now, period, [...using, ...(day.length ? [cap(t.last24), ...day] : [])]].filter((x) => x.length);
    },
    climate: (c) => {
      const { home, t } = c;
      const a = [title(c, 'climate'), ...home.areas.flatMap((x) => x.climate.map((id) => glass(tile(id, { name: x.name, ...(x.temp ? { tap_action: pop(x.hash) } : {}), features: [{ type: 'target-temperature' }], features_position: c.hass.states[id]?.attributes.target_temp_low != null ? 'bottom' : 'inline', grid_options: undefined }))))];
      // A room with a thermostat already shows its temperature there.
      const w = home.areas.filter((x) => x.temp && !x.climate.length);
      const b = w.length ? [caption(a.length > 1 ? t.other_rooms : t.room_temps, true), group(w.map((x) => rowOf((h, d) => {
        const T = d.e.startsWith('climate.') ? parseFloat(h.a(d.e, 'current_temperature')) : h.n(d.e, NaN);
        return h.row(d.i, h.C.teal, d.n, d.h && h.ok(d.h) ? `${h.num(h.n(d.h), 0)}% ${d.w}` : '', isNaN(T) ? '–' : h.deg(T), true);
      }, { e: x.temp, h: x.hum, n: x.name, i: x.icon, w: t.humidity_in }, pop(x.hash))))] : [];
      const main = home.areas.find((x) => x.climate.length) || w[0], day = main ? tempChart(c, main.temp, main.climate[0]) : [];
      return [a, b, day.length ? [caption(`${main.name} · ${t.last24}`, true), ...day] : []].filter((x) => x.length);
    },
    calendar: (c) => {
      const { home, t } = c, name = (e) => c.hass.states[e]?.attributes.friendly_name || e;
      const line = 'var(--secondary-text-color)';
      const cal = !home.calendars.length ? [] : [glass(c.has.agenda ? {
        type: 'custom:calendar-card-pro', entities: home.calendars.map((e, i) => ({ entity: e, accent_color: DAY_COLORS[i % DAY_COLORS.length] })), days_to_show: 14, show_empty_days: false, language: c.lang.split('-')[0], time_24h: c.h24,
        show_location: true, remove_location_country: true, show_month: true, today_indicator: 'dot', event_background_opacity: 12, background_color: 'transparent', accent_color: DAY_COLORS[0], vertical_line_width: '3px',
        day_separator_width: '1px', day_separator_color: 'var(--divider-color)', weekday_font_size: '13px', weekday_color: line, day_font_size: '24px', day_color: 'var(--primary-text-color)', month_font_size: '12px', month_color: line,
        event_font_size: '15px', event_color: 'var(--primary-text-color)', time_font_size: '13px', time_color: line, location_font_size: '13px', location_color: line,
      } : { type: 'calendar', entities: home.calendars, initial_view: 'listWeek' }, c.has.agenda ? {} : { height: '520px' })];
      const due = (e) => c.cfg.todo_order !== 'own' && c.hass.states[e]?.attributes.supported_features & 48 ? { display_order: 'duedate_asc' } : {}; // 16 = due date, 32 = due time; a sorted list can't be put in your own order, so one without dates stays as it is
      const lists = home.todo.flatMap((e) => [caption(name(e), true), glass({ type: 'todo-list', entity: e, hide_completed: true, title: '', ...due(e) })]);
      return [[title(c, 'calendar', true), ...cal], lists].filter((x) => x.length);
    },
    // One grid under the title, `span` columns wide; a column is 12 parts. Two or four pictures look best in pairs, one may be larger than the rest.
    cameras: (c, span) => {
      const n = c.cams.length, across = span === 1 ? 1 : n === 1 ? Math.max(1, span / 2) : n === 2 || n === 4 ? 2 : span;
      return [[title(c, 'cameras'), ...c.cams.map((e) => cameraCard(c, e, { vars: { [`--${ID}-glass`]: '92%' }, grid_options: { columns: across === 1 ? 'full' : (12 * span) / across } })),
        ...(c.films ? [{ type: 'custom:button-card', template: 'th', grid_options: { columns: c.desktop && span > 1 ? 12 : 'full' }, ...rowOf((h, d) => h.row('mdi:filmstrip', h.C.teal, d.a, d.b, '', true), { a: c.t.film.title, b: c.t.film.sub }, pop(FILMS)) }] : [])]];
    },
    car: (c) => { const cards = carCards(c, 'th'), i = cards.findIndex((x) => x.template === 'th_wall'), n = i < 0 ? cards.length : i; return [[title(c, 'car'), ...cards.slice(0, n)], cards.slice(n)].filter((x) => x.length); }, // what it does, and next to it the settings
    more: (c) => {
      const { home, t, hass } = c, cap = (k) => caption(t[k], true), st = (e) => hass.states[e]?.attributes || {}, admin = c.admin; // the settings of Home Assistant only open for administrators
      const nav = (icon, color, name, path) => rowOf((h, d) => h.row(d.i, h.C[d.c], d.x, '', '', true), { i: icon, c: color, x: name }, path);
      const main = [title(c, 'more'), group([
        ...(c.desktop ? [] : c.keys.filter((k) => !c.bar.includes(k) && k !== 'car').map((k) => nav(c.tab(k).icon, c.tab(k).color, c.tab(k).name, go(k)))),
        ...(home.lights.length ? [rowOf((h, d) => { const k = d.l.filter((e) => h.on(e)).length; return h.row('mdi:lightbulb-group', k ? h.C.amber : h.C.grey, d.x, `${k} ${k === 1 ? d.one : d.many}`, '', true); }, { l: home.lights, x: t.all_lights, one: t.lamp_on, many: t.lamps_on }, pop(`${ID}-lights`))] : []),
        ...(c.car && !c.bar.includes('car') ? [carRow(c, true)] : []),
        rowOf((h, d) => { const x = d.b && h.date(h.s(d.b)); return h.row('mdi:shield-check-outline', h.C.green, d.x, x ? `${d.k} ${h.ago(x)}` : '', '', true); }, { x: t.status, b: home.backup, k: t.backup }, pop(`${ID}-status`)),
        ...(admin ? [rowOf((h, d) => h.row('mdi:robot-outline', h.C.indigo, d.x, '', String(d.n), true), { x: t.automations, n: home.automations.length }, { action: 'navigate', navigation_path: '/config/automation/dashboard' })] : []),
        ...(admin ? [nav('mdi:cog-outline', 'grey', t.settings, { action: 'navigate', navigation_path: '/config/dashboard' })] : []),
      ])];
      const modes = home.modes.length ? [cap('modes'), group(home.modes.map((e) => switchRow(e, st(e).friendly_name || e, st(e).icon || 'mdi:toggle-switch-outline', 'teal')))] : [];
      const kiosk = c.has.kiosk ? {
        tap_action: c.kiosk.entity ? { action: 'toggle' } : { action: 'fire-dom-event', [ID]: { do: 'kiosk', key: c.kiosk.key, start: c.kiosk.start, rebuild: c.desktop, on: t.kiosk_on, off: t.kiosk_off } }, ...(c.kiosk.entity ? { entity: c.kiosk.entity } : {}),
        custom_fields: { c: js((h, d) => { const k = d.e ? h.on(d.e) : (localStorage.getItem(d.key) || d.start) === 'on'; return h.swrow('mdi:cellphone-lock', h.C.indigo, d.t.kiosk, k ? d.t.kiosk_on : d.t.kiosk_off, k); }, { e: c.kiosk.entity, key: c.kiosk.key, start: c.kiosk.start, t: { kiosk: t.kiosk, kiosk_on: t.kiosk_on, kiosk_off: t.kiosk_off } }) },
      } : rowOf((h, d) => h.row('mdi:cellphone-lock', h.C.grey, d.a, d.b, '', true), { a: t.kiosk, b: t.kiosk_need }, { action: 'url', url_path: market('NemesisRE/kiosk-mode') });
      const upkeep = [cap('upkeep'), group([
        ...(admin ? [rowOf((h, d) => h.row('mdi:tune-variant', h.C.blue, d.a, d.b, '', true), { a: t.edit, b: t.edit_sub }, { action: 'fire-dom-event', [ID]: { do: 'edit' } })] : []),
        ...((c.has.kiosk || admin) && !PANEL ? [kiosk] : []), // Kiosk Satellite has a switch of its own
        ...(admin ? [...systemRows(home, t).slice(-1), { ...repairsRow(t), shown: when(REPAIRS) }] : []),
        ...(admin ? [restartRow(t, c.motion)] : []),
        rowOf((h, d) => h.row('mdi:information-outline', h.C.grey, d.n, '', d.v, true), { n: `${t.about} ${NAME}`, v: VERSION }, { action: 'url', url_path: DOCS }),
      ])];
      return [main, modes, upkeep].filter((x) => x.length);
    },
  };
  const title = (c, k, date) => btn('th_wall', (h, d) => `<div style="font-size:34px;font-weight:700;letter-spacing:-0.4px;line-height:40px;color:var(--primary-text-color)">${h.esc(d.x)}</div>${d.day ? `<div class="sb" style="font-size:15px;margin-top:2px">${h.today({ weekday: 'long', day: 'numeric', month: 'long' })}</div>` : ''}`, { x: k === 'car' ? c.car.name || c.t.car.name : c.t[k], day: !!date }, card({ padding: '8px 4px 10px 6px' }));

  // ---------------------------------------------------------------- views
  // Every view has its own three spots of colour, and a dark ground under them on large screens.
  const WALL = {
    home: ['#5E8BFF', '#B76BE0', '#FF8E6E', '#1E2A6E', '#4A2470'],
    energy: ['#1DA277', '#A8751A', '#1E86BC', '#0E3B4A', '#2C4A1E'],
    climate: ['#FF9F5A', '#E0546B', '#5E7BFF', '#3A1C3F', '#1C2A5E'],
    calendar: ['#C86DD7', '#FF6F91', '#6E8BFF', '#3B1D5A', '#5A1D3E'],
    cameras: ['#4FB8C3', '#5E8BFF', '#6EC79A', '#12323E', '#1C2A5E'],
    car: ['#4FA3E0', '#2BD9A0', '#5E8BFF', '#12323E', '#1C2A5E'],
    more: ['#7D8BA6', '#5E6BFF', '#4FC3B8', '#1C2230', '#2A2F4A'],
  };
  const spot = (at, color) => `radial-gradient(${at}, ${color} 0%, transparent 70%)`;
  const wall = (key, desktop) => {
    const [a, b, d, from, to] = WALL[key], veil = mix('var(--primary-background-color)', 64);
    return desktop
      ? `${spot('60% 70% at 12% 8%', a)}, ${spot('55% 60% at 88% 12%', b)}, ${spot('70% 70% at 60% 105%', d)}, linear-gradient(160deg, ${from} 0%, ${to} 100%)`
      : `linear-gradient(${veil}, ${veil}), ${spot('60% 45% at 10% 6%', a)}, ${spot('55% 40% at 92% 22%', b)}, ${spot('70% 50% at 50% 100%', d)}, var(--primary-background-color)`;
  };

  // Another theme can have a gradient, a picture or "none" as card background. That can't be mixed, so then its plain card colour is used.
  const plainColour = (own) => {
    const s = document.documentElement.style, bg = getComputedStyle(document.documentElement).getPropertyValue('--ha-card-background').trim();
    if (own || !bg || (bg !== 'none' && window.CSS.supports('color', bg))) s.removeProperty(`--${ID}-card`); else s.setProperty(`--${ID}-card`, 'var(--card-background-color)');
  };

  const MIN = 295; // the narrowest column of the phone version when there are two
  // Your own view stays as it is and only gets the tab bar, so you can always go back.
  const withBar = (x, c) => {
    const foot = [{ type: `custom:${ID}-foot`, own: true, grid_options: { columns: 'full' } }, tabbar(c.bar, c.bar.includes(x.path) ? x.path : 'more', c.tab)];
    return x.type === 'sections' || (!x.type && x.sections) ? { ...x, sections: [...[].concat(x.sections || []), { type: 'grid', cards: foot }] } : { ...x, cards: [...[].concat(x.cards || []), ...foot] };
  };

  function buildView(key, c) {
    const wide = key === 'cameras', cols = wide ? [] : content[key](c);
    const pops = [
      ...(key === 'home' || key === 'climate' ? c.home.areas.filter((x) => key === 'home' || x.temp).map((x) => roomPopup(c, x)) : []),
      ...(key === 'home' || key === 'more' ? [statusPopup(c.home, c.t, c.desktop, c.admin, c.motion), ...(c.home.lights.length ? [lightsPopup(c)] : [])] : []),
      ...(c.car && ['home', 'energy', 'more'].includes(key) ? [carPopup(c)] : []),
      ...(c.eufy && ['home', 'climate', 'cameras'].includes(key) ? [livePopup(c)] : []),
      ...(wide && c.films ? [filmPopup(c)] : []),
    ];
    const base = { title: key === 'home' ? c.name : viewName(c.t, key), path: key, icon: VIEW_ICON[key][0], type: 'sections', ...(c.theme ? { theme: c.theme } : {}) };
    const sec = (cards, extra = {}) => ({ type: 'grid', cards: cards.map((x) => (x.type === `custom:${ID}-glass` ? { ...x, desktop: c.desktop } : x)), ...extra });
    // One column on a phone. With room for it, as on an open iPhone Duo or a tablet, Home Assistant puts the second part next to the first.
    if (!c.desktop) return { ...base, max_columns: 2, background: c.cfg.background || wall(key, false), sections: [wide ? sec(content.cameras(c, 2)[0], { column_span: 2 }) : sec(cols[0]), ...(cols.length > 1 ? [sec(cols.slice(1).flat())] : []), sec([{ type: `custom:${ID}-foot`, grid_options: { columns: 'full' } }, tabbar(c.bar, c.bar.includes(key) ? key : 'more', c.tab)], { column_span: 2 }), ...(pops.length ? [sec(pops)] : [])] };
    // Home Assistant lays sections out in rows, so each width gets its own set of columns next to the sidebar.
    const merge = (n) => { const out = Array.from({ length: Math.min(n, cols.length) }, () => []); cols.forEach((x, i) => out[Math.min(i, out.length - 1)].push(...x)); return out; };
    // These are the widths at which Home Assistant itself adds a column (320 px each): with its menu, and without it.
    const [two, three] = [[1280, 1616], [1024, 1360]][c.kiosk.on ? 1 : 0];
    const set = (n, [lo, hi], [klo, khi]) => {
      const q = (p, z) => `(min-width: ${p}px) and (max-width: ${z - 1}px)`, screen = (m) => ({ condition: 'screen', media_query: m });
      const both = (state, m) => ({ condition: 'and', conditions: [{ condition: 'state', entity: c.kiosk.entity, state }, screen(m)] });
      const visibility = c.kiosk.entity && c.has.kiosk && !Panel.hides ? [{ condition: 'or', conditions: [both('on', q(klo, khi)), { condition: 'and', conditions: [{ condition: 'state', entity: c.kiosk.entity, state_not: 'on' }, screen(q(lo, hi))] }] }] : [screen(q(lo, hi))];
      return wide ? [sec(content.cameras(c, n)[0], { visibility, ...(n > 1 ? { column_span: n } : {}) })] : merge(n).map((x) => sec(x, { visibility }));
    };
    return { ...base, max_columns: 4, dense_section_placement: true, background: c.cfg.background || wall(key, true),
      sections: [sec([sidebar(c, key)]), ...set(3, [three, 1e5], [1360, 1e5]), ...set(2, [two, three], [1024, 1360]), ...set(1, [0, two], [0, 1024]), ...(pops.length ? [sec(pops)] : [])] };
  }

  // ---------------------------------------------------------------- motion
  // Decoration only: without this part everything still works. It listens to taps on this dashboard's own cards and
  // patches nothing in Home Assistant or in other cards. "Reduce motion" on the device switches it off.
  function startMotion() {
    const EASE = 'cubic-bezier(.32,.72,0,1)'; // leaves quickly, arrives softly
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const guard = (fn) => (...a) => { try { return fn(...a); } catch (e) { console.warn(ID, e); return undefined; } };
    const app = () => document.querySelector('home-assistant');
    const act = (el) => el?._config?.tap_action || {};
    const face = (el) => el?.shadowRoot?.querySelector('ha-card');
    const child = (el, id) => el.shadowRoot?.getElementById(id)?.querySelector('button-card');
    const move = (el, frames, opt) => (still.matches || !el ? null : el.animate(frames, opt));
    const cardsIn = (path) => path.filter((el) => el.localName === 'button-card' && el._config);
    const ours = (cards) => cards.length > 0 && cards[cards.length - 1]._config[ID] === true;

    // An outer card that refreshes builds its inner cards again. So remember the place, and look the card up every frame.
    const place = (cards) => {
      const all = cards.slice().reverse(), ids = all.slice(1).map((c) => c.parentElement?.id);
      return () => { let c = all[0]; for (const id of ids) c = c && child(c, id); return c?.isConnected ? c : null; };
    };
    const runs = new WeakMap();
    const until = (cards, ms, check) => {
      const root = cards[cards.length - 1], m = runs.get(root) || runs.set(root, {}).get(root);
      const key = cards.map((c) => c.parentElement?.id).join('/'), id = (m[key] = (m[key] || 0) + 1), end = Date.now() + ms;
      const tick = guard(() => { if (m[key] === id && Date.now() < end && !check()) requestAnimationFrame(tick); });
      requestAnimationFrame(tick);
    };

    // 1. The highlight glides to the tapped tab. It is a loose element, so changing views does not interrupt it.
    const bars = (el) => el?._config?.[`${ID}_bar`];
    const viewNow = (bar) => { const { keys } = bars(bar), k = location.pathname.split('/')[2] || keys[0]; return keys.includes(k) ? k : 'more'; };
    const cellOf = (bar, key) => face(child(bar, bars(bar).cell + bars(bar).keys.indexOf(key)));
    const veil = (on) => { const s = document.documentElement.style; if (on) s.setProperty(`--${ID}-pill`, 'transparent'); else s.removeProperty(`--${ID}-pill`); };
    const findBar = (root) => {
      for (const el of root.children || []) {
        if (el.localName === 'button-card') { if (bars(el) && face(el)?.getBoundingClientRect().width) return el; continue; }
        const hit = (el.shadowRoot && findBar(el.shadowRoot)) || findBar(el);
        if (hit) return hit;
      }
      return null;
    };
    let trip = null;
    function travel(bar, id, path) {
      const { cell, keys } = bars(bar), key = keys[Number(id.slice(cell.length))], was = viewNow(bar);
      const goal = key && cellOf(bar, key), start = cellOf(bar, was);
      if (!goal || !start || still.matches || (was === key && !trip)) return;
      const rect = (el) => { const r = el.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };
      const a = rect(trip ? trip.g : start), b = rect(goal), look = getComputedStyle(trip ? trip.g.firstChild : start);
      if (!a.w || !b.w) return;
      const g = document.createElement('div'), i = document.createElement('div');
      // Above the tab bar (9): on an iPhone it would otherwise slide behind the frosted glass.
      g.style.cssText = `position:fixed;z-index:10;pointer-events:none;will-change:transform;left:${b.x}px;top:${b.y}px;width:${b.w}px;height:${b.h}px`;
      i.style.cssText = `width:100%;height:100%;border-radius:${look.borderRadius};background:${look.backgroundColor}`;
      g.className = `${ID}-glide`;
      g.append(i);
      const dx = a.x + a.w / 2 - b.x - b.w / 2, dy = a.y + a.h / 2 - b.y - b.h / 2, up = Math.abs(dy) > Math.abs(dx);
      const stretch = 1 + 0.18 * Math.min(1, Math.hypot(dx, dy) / (2.5 * (up ? b.h : b.w)));
      const old = trip, me = (trip = { g }), view = path.find((el) => el.id === 'view') || document.body, url = location.pathname.split('/')[1];
      app().shadowRoot.append(g);
      veil(true);
      old?.g.remove();
      i.animate([{ transform: 'none' }, { transform: `scale(${up ? 0.97 : stretch},${up ? stretch : 0.97})`, offset: 0.28 }, { transform: 'none' }], { duration: 460, easing: 'ease-out' });
      const limit = Date.now() + 2500;
      g.animate([{ transform: `translate(${dx}px,${dy}px) scale(${a.w / b.w},${a.h / b.h})` }, { transform: 'none' }], { duration: 460, easing: EASE, fill: 'both' }).onfinish = () => {
        // Let go once the new view stands there: its own highlight is then in the same spot.
        const wait = () => {
          if (trip !== me) return;
          let there = false;
          guard(() => { const n = location.pathname.split('/')[1] === url && viewNow(bar) === key && findBar(view); there = !!n && n !== bar && !!cellOf(n, key); })();
          if (there || Date.now() > limit) { trip = null; veil(false); g.remove(); } else requestAnimationFrame(wait);
        };
        wait();
      };
    }

    // 2. A pop-up grows out of the card you tapped.
    const popupOf = (hash) => {
      const walk = (root) => {
        for (const el of root.children) {
          if (el.localName === 'bubble-card') { if (el.config?.hash === hash) return el; continue; }
          const hit = (el.shadowRoot && walk(el.shadowRoot)) || walk(el);
          if (hit) return hit;
        }
        return null;
      };
      return walk(document.body);
    };
    const opens = (el) => { const a = act(el); return a.action === 'navigate' && /^#./.test(a.navigation_path || '') ? a.navigation_path : null; };
    function grow(cards, hash) {
      if (still.matches || location.hash === hash) return;
      const r = face(cards[0]).getBoundingClientRect(), el = popupOf(hash);
      if (!el) return;
      until(cards, 1500, () => {
        const p = el.shadowRoot.querySelector('.bubble-pop-up');
        if (location.hash !== hash || !p?.classList.contains('is-popup-opened')) return false;
        const m = new DOMMatrix(getComputedStyle(p).transform), b = p.getBoundingClientRect();
        const s = Math.min(1, r.width / b.width), transformOrigin = '0 0';
        const a = p.animate([{ transformOrigin, transform: `translate(${r.left - b.left + m.e}px,${r.top - b.top + m.f}px) scale(${s})` }, { transformOrigin, transform: `translate(${m.e}px,0) scale(1)` }], { duration: 480, easing: EASE });
        p.animate([{ opacity: 0.15 }, { opacity: 1 }], { duration: 170, easing: 'ease-out' });
        // Touching it while it opens puts it in place at once, so a swipe just works.
        const stop = () => a.finish();
        p.addEventListener('pointerdown', stop, { once: true, capture: true });
        a.onfinish = () => p.removeEventListener('pointerdown', stop, true);
        return true;
      });
    }
    function dip(el, by) {
      const a = move(face(el), [{ transform: 'none' }, { transform: `scale(${by})` }], { duration: 110, easing: 'ease-out', fill: 'forwards' });
      if (!a) return;
      const up = () => {
        for (const t of ['pointerup', 'pointercancel']) removeEventListener(t, up, true);
        setTimeout(() => { a.effect.updateTiming({ duration: 200 }); a.reverse(); a.onfinish = () => a.cancel(); }, 90);
      };
      for (const t of ['pointerup', 'pointercancel']) addEventListener(t, up, true);
    }

    // 3. The lamp button fades from its old colours to the new ones once the light has really changed.
    const paint = (el) => { const host = face(el), icon = el.shadowRoot?.getElementById('icon'); return host && icon ? { host, icon, bg: getComputedStyle(host).backgroundColor } : null; };
    function lamp(cards) {
      const was = paint(cards[0])?.bg, find = place(cards);
      if (!was) return;
      until(cards, 10000, () => {
        const c = find(), now = c && paint(c);
        if (!now || now.bg === was) return false;
        const g = document.createElement('div');
        g.style.cssText = `position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:${was}`;
        now.host.prepend(g);
        const a = move(g, [{ opacity: 1 }, { opacity: 0 }], { duration: 240, easing: 'ease-out', fill: 'forwards' });
        if (a) a.onfinish = () => g.remove(); else g.remove();
        move(now.icon, [{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1.12)', opacity: 1, offset: 0.7 }, { transform: 'none', opacity: 1 }], { duration: 340, easing: 'ease-out' });
        return true;
      });
    }

    const CHECK = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="grid-area:1/1"><path pathLength="1" d="M5 12.5l4.6 4.6L19 7.6"/></svg>';
    // The tick draws itself while two rings spread and fade.
    function pulse(dot) {
      if (still.matches) return;
      move(dot.querySelector('path'), [{ strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDasharray: '1 1', strokeDashoffset: 0 }], { duration: 300, delay: 140, easing: 'ease-out', fill: 'backwards' });
      for (const [delay, size] of [[120, 1.9], [260, 2.4]]) {
        const ring = document.createElement('span');
        ring.style.cssText = `grid-area:1/1;width:100%;height:100%;box-sizing:border-box;border-radius:50%;border:2px solid ${v('green')};opacity:0;pointer-events:none`;
        dot.append(ring);
        move(ring, [{ transform: 'scale(1)', opacity: 0.7 }, { transform: `scale(${size})`, opacity: 0 }], { duration: 620, delay, easing: 'ease-out' }).onfinish = () => ring.remove();
      }
    }

    // 4. A tick once "all lights off" has really switched everything off.
    function tick(cards) {
      const ids = [].concat(act(cards[0]).target?.entity_id || []), find = place(cards);
      const lit = () => ids.some((e) => app()?.hass?.states[e]?.state === 'on');
      if (!ids.length || !lit()) return;
      until(cards, 60000, () => {
        if (lit()) return false;
        const c = find(), r = c?.shadowRoot.querySelector('.ic')?.getBoundingClientRect();
        if (!r?.width) return true;
        const d = document.createElement('div');
        d.style.cssText = `position:fixed;z-index:9;pointer-events:none;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:50%;display:grid;place-items:center;background:var(--th-green,${COLOR.green})`;
        d.className = `${ID}-tick`;
        d.innerHTML = CHECK;
        app().shadowRoot.append(d);
        move(d, [{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1.1)', opacity: 1 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'ease-out' });
        pulse(d);
        setTimeout(() => { d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).onfinish = () => d.remove(); }, 1200);
        return true;
      });
    }

    // 5. A switch answers at once and lands with a little spring. If Home Assistant stays silent it goes back and says so.
    const sw = (el) => el?.shadowRoot?.querySelector('.sw');
    const isOn = (x) => x.classList.contains('on');
    function press(el) {
      const x = sw(el), knob = x.firstElementChild, on = isOn(x);
      knob.style.transformOrigin = on ? '100% 50%' : '0 50%';
      const a = move(knob, [{ transform: 'none' }, { transform: 'scaleX(1.16)' }], { duration: 160, easing: 'ease-out', fill: 'forwards' });
      if (!a) return;
      const up = () => { for (const t of ['pointerup', 'pointercancel']) removeEventListener(t, up, true); a.reverse(); a.onfinish = () => a.cancel(); };
      for (const t of ['pointerup', 'pointercancel']) addEventListener(t, up, true);
    }
    function spring(el, at = 0) {
      if (still.matches) return;
      const run = (a) => { a.currentTime = at; return a; };
      const x = sw(el), on = isOn(x), knob = x.firstElementChild, d = on ? -20 : 20;
      knob.getAnimations().forEach((a) => a instanceof CSSTransition || a.cancel());
      knob.style.transformOrigin = '50% 50%';
      run(move(knob, [
        { transform: `translateX(${d}px) scale(1.1,1)` }, { transform: `translateX(${d / 2}px) scale(1.32,.82)`, offset: 0.32 }, { transform: `translateX(${-d * 0.06}px) scale(.9,1.05)`, offset: 0.62 },
        { transform: 'translateX(0) scale(1.04,.98)', offset: 0.82 }, { transform: 'none' }], { duration: 520, easing: 'ease-out' }));
      const old = document.createElement('span');
      old.style.cssText = `position:absolute;inset:0;border-radius:inherit;background:${on ? v('switch-off') : v('green')}`;
      x.prepend(old);
      run(move(old, [{ opacity: 1 }, { opacity: 0 }], { duration: 280, fill: 'forwards' })).onfinish = () => old.remove();
      run(move(x, [{ transform: 'none' }, { transform: 'scale(1.035,.95)', offset: 0.4 }, { transform: 'none' }], { duration: 480, easing: 'ease-out' }));
    }
    const say = (cards) => cards[0]._config[`${ID}_say`] || {};
    function silent(cards, find, state, before) {
      const el = find() || cards[0], e = cards[0]._config.entity, w = say(cards);
      const name = (el.shadowRoot?.querySelector('.nm')?.textContent || app()?.hass?.states[e]?.attributes.friendly_name || e).trim();
      dispatchEvent(new CustomEvent('haptic', { detail: 'failure' }));
      const again = guard(() => {
        if (state() !== before) return;
        const c = find();
        if (c && sw(c)) flip([c, ...cards.slice(1)]);
        app().hass.callService('homeassistant', 'toggle', { entity_id: e }).catch(() => {});
      });
      app().dispatchEvent(new CustomEvent('hass-notification', { detail: { message: `${name}: ${w.silent}`, duration: 10000, dismissable: true, ...(w.low ? { bottomOffset: 84 } : {}), action: { text: w.again, action: again } } }));
    }
    function flip(cards) {
      const card = cards[0], find = place(cards), e = card._config.entity;
      let s = sw(card);
      const was = new WeakMap();
      const turn = (el) => { if (!was.has(el)) was.set(el, isOn(el)); el.style.transition = 'none'; for (const x of el.children) x.style.transition = 'none'; el.classList.toggle('on'); };
      turn(s); spring(card);
      const t0 = performance.now(), end = Date.now() + 5000, want = isOn(s), state = () => app()?.hass?.states[e]?.state, before = state();
      until(cards, 6000, () => {
        const c = find(), el = c && sw(c);
        if (Date.now() > end) {
          const back = el === s && isOn(el) !== was.get(el);
          if (back) { el.classList.toggle('on'); spring(c); }
          if (state() === before && (back || (!el && isOn(s) !== was.get(s)))) silent(cards, find, state, before);
          return true;
        }
        if (!el || el === s) return false;
        if (isOn(el) === want) { const t = performance.now() - t0; if (t < 500) spring(c, t); return true; }
        if (state() !== before) { spring(c); return true; } // Home Assistant decides
        turn(el); spring(c, performance.now() - t0); s = el; // refreshed before the new state came in
        return false;
      });
    }

    let down = null;
    const isLamp = (el) => /light\.turn_/.test(act(el).perform_action || '');
    addEventListener('pointerdown', guard((e) => {
      down = null;
      const cards = cardsIn(e.composedPath());
      if (e.button || !ours(cards)) return;
      down = { x: e.clientX, y: e.clientY, t: Date.now() };
      if (sw(cards[0])) press(cards[0]);
      else if (opens(cards[0])) dip(cards[0], 0.97);
      else if (cards.length > 1 && isLamp(cards[0]) && !act(cards[0]).confirmation) dip(cards[0], 0.9);
    }), { capture: true, passive: true });
    // pointerup, not click: button-card stops the click on touch screens.
    addEventListener('pointerup', guard((e) => {
      if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 10 || Date.now() - down.t > 450) return;
      const path = e.composedPath(), cards = cardsIn(path);
      if (!ours(cards)) return;
      const hash = opens(cards[0]), id = cards[0].parentElement?.id || '', bar = bars(cards[1]);
      if (sw(cards[0])) {
        const a = act(cards[0]), was = isOn(sw(cards[0])), find = place(cards);
        if (a.action === 'toggle' && !a.confirmation && cards[0]._config.entity) flip(cards);
        else until(cards, 30000, () => { const c = find(), x = c && sw(c); if (!x || isOn(x) === was) return false; spring(c); return true; });
      }
      else if (hash) grow(cards, hash);
      else if (bar && id.startsWith(bar.cell) && bar.keys[Number(id.slice(bar.cell.length))]) travel(cards[1], id, path);
      else if (isLamp(cards[0])) (act(cards[0]).confirmation ? tick : lamp)(cards);
    }), true);
  }

  // ---------------------------------------------------------------- hold to confirm
  // Restarting asks you to hold the row. Letting go stops it. Afterwards the row says how it goes.
  // A keyboard or screen reader gets the normal confirmation question instead.
  function startHold() {
    const KEY = `${ID}_hold`, HOLD = 1200;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const app = () => document.querySelector('home-assistant');
    const face = (el) => el.shadowRoot.querySelector('ha-card');
    let job = null, held = null, pressed = 0, spent = false;
    const target = (e) => {
      const c = e.composedPath().find((el) => el.localName === 'button-card' && el._config), k = c?._config[ID] && c._config[KEY];
      return k && (!k.when || app().hass.states[c._config.entity]?.state === k.when) ? c : null;
    };
    const line = (el, text) => { const row = el.shadowRoot.querySelector('.row'), sub = row?.querySelector('.sb'); if (sub) sub.textContent = text || row.dataset.rest; };
    const CSS_ACT = `.act{position:relative;flex:0 0 78px;height:32px;display:grid;place-items:center;margin-left:6px}.act>*{grid-area:1/1}
.act .e{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;color:#fff}.act .e ha-icon{--mdc-icon-size:20px;display:flex}`;
    // Every restart row on the page: the home view and the pop-up over it can both have one.
    const rows = (root, out = []) => {
      for (const x of root?.children || []) {
        if (x._config?.[KEY] && !x._config[KEY].call && x._config[ID]) out.push(x);
        if (x.shadowRoot) rows(x.shadowRoot, out);
        rows(x, out);
      }
      return out;
    };
    function paint() {
      // The cards build themselves again when Home Assistant comes back, so draw the current step into whatever stands there.
      rows(dashboardRoot()?.shadowRoot).filter((el) => !job || !el._config[KEY].device === !job.device).forEach(step);
    }
    function step(el) {
      const row = el.shadowRoot?.querySelector('.row');
      if (!row || row.dataset.step === (job?.step || '')) return;
      row.dataset.step = job?.step || '';
      row.querySelectorAll('.act, style').forEach((x) => x.remove());
      line(el, job && el._config[KEY][job.step]);
      // No bar while it restarts: the dashboard freezes and often loads again, so the text says enough.
      if (!job || job.step === 'busy') return;
      const st = document.createElement('style'), a = document.createElement('div');
      st.textContent = CSS_ACT; a.className = 'act';
      a.innerHTML = `<div class="e" style="background:${job.step === 'done' ? v('green') : v('red')}"><ha-icon icon="mdi:${job.step === 'done' ? 'check' : 'close'}"></ha-icon></div>`;
      if (!still.matches) a.firstChild.animate([{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1.12)', opacity: 1, offset: 0.6 }, { transform: 'none' }], { duration: 380, easing: 'ease-out' });
      row.append(st, a);
    }
    const service = (device) => (device ? ['hassio', 'host_reboot'] : ['homeassistant', 'restart']);
    function restart(device) {
      watchRestart.busy = true;
      const me = (job = { step: 'busy', t0: Date.now(), device }), conn = app().hass.connection;
      let gone = false;
      const off = () => { gone = true; };
      const timer = setInterval(() => {
        if (job !== me) { clearInterval(timer); return; }
        const h = app()?.hass;
        if (me.step === 'busy' && gone && h?.connected && h.config?.state === 'RUNNING') end('done');
        if (me.step === 'busy' && Date.now() - me.t0 > (device ? 1200000 : 600000)) end('fail');
        paint();
      }, 200);
      const end = (step) => { if (job !== me || me.step !== 'busy') return; me.step = step; conn.removeEventListener('disconnected', off); setTimeout(() => { if (job === me) job = null; paint(); watchRestart.busy = false; watchRestart.show?.(); }, step === 'fail' ? 5000 : 2600); };
      conn.addEventListener('disconnected', off);
      paint();
      // The connection drops during a restart, so only an answer while it is still there means it was refused.
      app().hass.callService(...service(device)).catch(() => setTimeout(() => { if (!gone && app()?.hass?.connected) end('fail'); }, 1000));
    }
    function ask(el) {
      const { call, device, ask: text } = el._config[KEY], e = el._config.entity;
      const tap_action = { action: 'perform-action', perform_action: (call || service(device)).join('.'), ...(call ? { target: { entity_id: e } } : {}), confirmation: { text } };
      el.dispatchEvent(new CustomEvent('hass-action', { bubbles: true, composed: true, detail: { config: { entity: e, tap_action }, action: 'tap' } }));
    }
    function start(el, e) {
      if (job) return;
      const host = face(el), fill = document.createElement('div');
      fill.style.cssText = `position:absolute;inset:0;background:${v('red')};opacity:.22;transform:scaleX(0);transform-origin:0 50%;pointer-events:none`;
      host.append(fill);
      const a = fill.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: HOLD, fill: 'forwards' });
      const h = (held = { el, fill, a, x: e.clientX, y: e.clientY });
      line(el, el._config[KEY].hold);
      a.onfinish = () => {
        if (held !== h) return;
        held = null; spent = true;
        fill.animate([{ opacity: 0.22 }, { opacity: 0 }], { duration: 300, fill: 'forwards' }).onfinish = () => fill.remove();
        dispatchEvent(new CustomEvent('haptic', { detail: 'heavy' }));
        const { call, device, busy } = el._config[KEY];
        if (call) { // the row draws itself again as soon as the entity changes
          line(el, busy);
          const back = () => { if (el.isConnected) line(el); };
          app().hass.callService(...call, { entity_id: el._config.entity }).then(() => setTimeout(back, 6000), back);
          return;
        }
        restart(device);
      };
    }
    function stop() {
      const h = held;
      if (!h) return;
      held = null;
      const p = h.a.effect.getComputedTiming().progress || 0;
      h.a.onfinish = null; h.a.cancel();
      h.fill.animate([{ transform: `scaleX(${p})` }, { transform: 'scaleX(0)' }], { duration: still.matches ? 1 : 260, easing: 'ease-out' }).onfinish = () => h.fill.remove();
      line(h.el, h.el._config[KEY].off);
      setTimeout(() => { if (!held && !job) line(h.el); }, 1800);
    }
    for (const t of ['pointerup', 'pointercancel', 'touchend', 'touchcancel', 'mouseup', 'blur']) addEventListener(t, stop, true);
    document.addEventListener('visibilitychange', stop);
    addEventListener('pointermove', (e) => { if (held && Math.hypot(e.clientX - held.x, e.clientY - held.y) > 14) stop(); }, { capture: true, passive: true });
    for (const t of ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'click', 'contextmenu']) {
      addEventListener(t, (e) => {
        if (t.startsWith('pointer')) pressed = Date.now();
        if (t === 'pointerdown' || viaKey) spent = false;
        // The rest of a press that did its work must not count as a tap as well.
        if (spent) { e.stopImmediatePropagation(); if (e.cancelable) e.preventDefault(); return; }
        const el = target(e);
        if (!el) return;
        // A click without a press comes from a screen reader or voice control. Holding is no option there, so ask.
        if (t === 'click' && (viaKey || Date.now() - pressed > 3000) && !job) ask(el);
        e.stopImmediatePropagation();
        if (e.cancelable && t !== 'touchstart' && t !== 'pointerdown') e.preventDefault();
        if (t === 'pointerdown' && !e.button) start(el, e);
      }, { capture: true, passive: false });
    }
  }

  // ---------------------------------------------------------------- actions of our own rows
  // Home Assistant passes "fire-dom-event" taps on as an ll-custom event.
  function startActions() {
    addEventListener('ll-custom', (e) => {
      const a = e.detail?.[ID];
      if (!a) return;
      const el = e.composedPath().find((x) => x.localName === 'button-card');
      if (a.do === 'edit') editSettings();
      if (a.do !== 'kiosk') return;
      const on = (localStorage.getItem(a.key) || a.start) !== 'on';
      localStorage.setItem(a.key, on ? 'on' : 'off');
      const row = el?.shadowRoot.querySelector('.row'), col = on ? v('indigo') : v('grey');
      if (row) { // no entity changes here, so show the new position ourselves
        row.querySelector('.sw').classList.toggle('on', on);
        row.querySelector('.sb').textContent = on ? a.on : a.off;
        row.querySelector('.ic').style.background = mix(col, 18);
        row.querySelector('.ic ha-icon').style.color = col;
        mark(el);
      }
      // Kiosk Mode looks at its settings again when the location changes.
      dispatchEvent(new CustomEvent('location-changed', { detail: { replace: true } }));
      if (a.rebuild) setTimeout(() => dashboardRoot()?.dispatchEvent(new CustomEvent('config-refresh', { bubbles: true, composed: true })), 620);
    });
  }
  const dashboardPage = () => document.querySelector('home-assistant')?.shadowRoot?.querySelector('home-assistant-main')?.shadowRoot?.querySelector('ha-panel-lovelace');
  const dashboardRoot = () => dashboardPage()?.shadowRoot?.querySelector('hui-root');
  // Kiosk Satellite hides the sidebar of Home Assistant without Kiosk Mode. Ask it, so the columns fit the width that is really there.
  const Panel = { hides: false };
  const hidden = (x) => !!(x?.haKioskMode?.enabled && x.haKioskMode.hideSidebar);
  async function panelHides() {
    if (!PANEL) return false;
    try { Panel.hides = hidden(await Promise.race([window.kioskSatellite.getKioskState(), new Promise((r) => setTimeout(r, 1500))])); } catch (_) { /* an older version */ }
    return Panel.hides;
  }
  function startPanel() {
    if (!PANEL) return;
    addEventListener('kiosksatellite:kiosk-state', (e) => {
      const now = hidden(e.detail);
      if (now === Panel.hides) return;
      Panel.hides = now;
      if (ours.has(document.querySelector('home-assistant')?.hass?.panelUrl)) dashboardRoot()?.dispatchEvent(new CustomEvent('config-refresh', { bubbles: true, composed: true }));
    });
  }
  // Kiosk Mode hides the sidebar of Home Assistant, but leaves it hidden on pages that are not a dashboard,
  // so there was no way back from Settings. Show it there again; back on the dashboard Kiosk Mode hides it itself.
  const ours = new Set(); // dashboards (panel urls) that Elstar made
  function startSidebar() {
    const shell = () => document.querySelector('home-assistant')?.shadowRoot?.querySelector('home-assistant-main');
    let from = ''; // the last dashboard that was open
    const check = () => {
      const h = document.querySelector('home-assistant')?.hass, main = shell(), drawer = main?.shadowRoot?.querySelector('ha-drawer');
      if (!h || !drawer) return;
      if (h.panels?.[h.panelUrl]?.component_name === 'lovelace') { from = h.panelUrl; return; }
      if (!ours.has(from) || main.shadowRoot.querySelector('ha-panel-lovelace')) return;
      for (const root of [drawer, drawer.shadowRoot]) root?.querySelectorAll('style[id^="kiosk_mode"]').forEach((s) => s.remove());
      const block = window.KioskMode?.blockEventHandler; // would keep the menu button from working on a narrow screen
      if (block) main.removeEventListener('hass-toggle-menu', block, true);
    };
    const follow = (left = 100) => {
      const pages = shell()?.shadowRoot?.querySelector('partial-panel-resolver');
      if (!pages) { if (left) setTimeout(follow, 200, left - 1); return; }
      new MutationObserver(check).observe(pages, { childList: true });
      check();
    };
    follow();
  }
  // ---------------------------------------------------------------- keyboard and screen reader
  // Button Card answers to Enter and the space bar, but Tab skips it and a screen reader hears no button. This gives our own
  // buttons a tab stop, a role and a name. Nothing changes for mouse and touch: the ring only shows after a key.
  let viaKey = false; // true while a key presses a button
  let mark = () => {}; // describes a card again after we changed it ourselves
  function startKeys() {
    const guard = (fn) => (...a) => { try { return fn(...a); } catch (e) { console.warn(ID, e); return undefined; } };
    const sheet = new CSSStyleSheet();
    // A card with another button in it, such as a room tile or the status card: there its own text is the button, and the ring goes around the whole card.
    sheet.replaceSync(`[data-key]{scroll-margin:72px 0 110px}[data-key]:focus{outline:none}
[data-key]:focus-visible,ha-card:has([data-key=text]:focus-visible){outline:3px solid ${v('blue')};outline-offset:-3px}
[data-key=out]:focus-visible{outline-offset:2px}[data-key=row]:focus-visible{border-radius:20px!important}[data-key=text]:focus-visible{outline:none}`);
    const outer = (el) => { const h = el.getRootNode().host; return h?.localName === 'button-card' ? h : null; };
    const ours = (el) => { for (let c = el; c; c = outer(c)) if (c._config?.[ID] === true) return true; return false; };
    const button = (el) => el.shadowRoot?.querySelector('[data-key]');
    const text = (el) => (el?.textContent || '').replace(/\s+/g, ' ').trim();
    const deep = () => { let e = document.activeElement; while (e?.shadowRoot?.activeElement) e = e.shadowRoot.activeElement; return e; };
    const lost = () => { const e = deep(); return !e || e === document.body || !e.isConnected; };
    // The outer card builds its inner cards again when it refreshes. Remember the place, not the card.
    const place = (el) => {
      const ids = []; let top = el;
      for (let up = outer(top); up; up = outer(top)) { ids.unshift(top.parentElement?.id); top = up; }
      return () => { let c = top; for (const id of ids) c = c?.shadowRoot?.getElementById(id)?.querySelector('button-card'); return c?.isConnected ? c : null; };
    };
    const set = (el, name, value) => { if (value == null || value === '') el.removeAttribute(name); else if (el.getAttribute(name) !== String(value)) el.setAttribute(name, value); };

    let at = null; // where the focus is: { find, el }
    // On the button itself: a focus that moves between two cards of one view never gets as far as the window.
    const onFocus = guard((e) => {
      const x = e.currentTarget, el = x.getRootNode().host;
      at = { el, find: place(el) };
      if (x.dataset.key !== 'text') x.dataset.key = x.offsetHeight <= 44 ? 'out' : getComputedStyle(x).borderRadius === '0px' ? 'row' : 'in'; // room for a ring around a small button
    });
    function dress(el) {
      const box = el.shadowRoot?.querySelector('ha-card'), c = el._config;
      if (!box || !c || !ours(el)) return;
      const own = c[`${ID}_key`] || {}, a = c.tap_action || {};
      const old = button(el);
      if (own.skip || !a.action || a.action === 'none') { if (old) for (const k of ['data-key', 'tabindex', 'role', 'aria-label', 'aria-checked', 'aria-pressed', 'aria-current', 'aria-haspopup']) old.removeAttribute(k); return; }
      const two = Object.values(c.custom_fields || {}).some((f) => (f?.card?.tap_action?.action || 'none') !== 'none');
      const x = two ? el.shadowRoot.getElementById('txt') || el.shadowRoot.getElementById('c') : box, sw = el.shadowRoot.querySelector('.sw');
      if (!x) return;
      if (!el.shadowRoot.adoptedStyleSheets.includes(sheet)) el.shadowRoot.adoptedStyleSheets = [...el.shadowRoot.adoptedStyleSheets, sheet];
      const states = el._hass?.states || {}, hash = a.action === 'navigate' && String(a.navigation_path).startsWith('#');
      const on = sw ? sw.classList.contains('on') : own.lights ? own.lights.some((e) => states[e]?.state === 'on') : null;
      if (!x.dataset.key) x.dataset.key = two ? 'text' : 'in';
      x.addEventListener('focus', onFocus);
      set(x, 'tabindex', 0);
      set(x, 'role', on !== null ? 'switch' : ['navigate', 'url'].includes(a.action) && !hash && !own.name ? 'link' : 'button');
      set(x, 'aria-checked', on);
      set(x, 'aria-pressed', own.pick ? states[c.entity]?.state === own.pick : null);
      set(x, 'aria-current', own.now ? 'page' : null);
      set(x, 'aria-haspopup', hash ? 'dialog' : null);
      const signs = [...el.shadowRoot.querySelectorAll('[data-say]')].map((s) => s.dataset.say); // icons on a tile that mean something
      set(x, 'aria-label', own.name || (signs.length ? [text(x.querySelector('.nm')), text(x.querySelector('.sb')), ...signs].filter(Boolean).join(', ') : null));
      if (at && at.el !== el && !at.el.isConnected && lost() && at.find() === el) { at.el = el; x.focus({ preventScroll: true }); }
    }
    mark = guard(dress);

    // Pop-ups: the focus goes in when a key or screen reader opened it, stays in, and returns to the button afterwards.
    const sheetOf = (hash, root = document.body) => {
      for (const el of root.children) {
        if (el.localName === 'bubble-card') { if (el.config?.hash === hash) return el; continue; }
        const hit = (el.shadowRoot && sheetOf(hash, el.shadowRoot)) || sheetOf(hash, el);
        if (hit) return hit;
      }
      return null;
    };
    let pop = null; // { hash, path, box, back }
    const every = (ms, check) => { const end = Date.now() + ms, tick = guard(() => { if (!check() && Date.now() < end) setTimeout(tick, 60); }); tick(); };
    function enter(hash, back) {
      const me = (pop = { hash, path: location.pathname, back });
      every(3000, () => {
        if (pop !== me) return true;
        const el = sheetOf(hash), box = el?.shadowRoot?.querySelector('.bubble-pop-up');
        if (location.hash !== hash || !box?.classList.contains('is-popup-opened')) return false;
        set(box, 'role', 'dialog'); set(box, 'aria-label', el.config.name); set(box, 'tabindex', -1);
        box.style.outline = 'none';
        me.box = box; box.focus({ preventScroll: true });
        return true;
      });
    }
    function leave() {
      if (!pop?.box || location.hash === pop.hash) return;
      const { back, path } = pop;
      pop = null;
      if (location.hash || location.pathname !== path) return;
      every(1500, () => {
        if (!lost() && !deep().closest?.('.bubble-pop-up') && !inPop(deep())) return true; // the focus is somewhere else already
        const el = back(), x = el && button(el);
        if (!x) return false;
        x.focus({ preventScroll: true });
        return deep() === x;
      });
    }
    const inPop = (el) => { for (let n = el; n; n = n.parentNode || n.host) if (n.classList?.contains('bubble-pop-up')) return true; return false; };
    for (const t of ['location-changed', 'popstate', 'hashchange']) addEventListener(t, () => setTimeout(guard(leave)));

    addEventListener('keydown', guard((e) => {
      const x = e.composedPath()[0];
      if (!['Enter', ' '].includes(e.key) || !x?.dataset?.key || e.ctrlKey || e.metaKey || e.altKey) return;
      e.preventDefault(); e.stopImmediatePropagation(); // otherwise the tile around the button answers as well
      if (e.repeat) return;
      viaKey = true;
      // The press before the click makes Button Card forget an earlier long press.
      try { x.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, composed: true, cancelable: true })); x.click(); } finally { viaKey = false; }
    }), true);
    // A click without a pointer: a key, a screen reader or voice control.
    addEventListener('click', guard((e) => {
      if (e.detail || e.pointerType) return;
      const el = e.composedPath().find((n) => n.localName === 'button-card' && n._config);
      const a = el && button(el) && el._config.tap_action;
      if (a?.action === 'navigate' && String(a.navigation_path).startsWith('#')) enter(a.navigation_path, place(el));
    }), true);
    // Brings the focus back when it lands behind the open pop-up. Dialogs of Home Assistant are outside its main part, so they are left alone.
    const keep = guard(() => {
      if (!pop?.box || location.hash !== pop.hash) return;
      for (let n = deep(); n && n !== pop.box; n = n.parentNode || n.host) if (n.localName === 'home-assistant-main') { pop.box.focus({ preventScroll: true }); return; }
    });
    addEventListener('keydown', (e) => { if (e.key === 'Tab') setTimeout(keep); }, true);
    addEventListener('keyup', (e) => { if (e.key === 'Tab') keep(); }, true);
    addEventListener('focusin', (e) => { if (!e.composedPath()[0].dataset?.key) at = null; keep(); }, true);
    addEventListener('pointerdown', () => { at = null; }, true);

    customElements.whenDefined('button-card').then(guard(() => {
      const P = customElements.get('button-card').prototype, old = P.updated;
      P.updated = function (...a) { old?.apply(this, a); mark(this); };
      const scan = (root) => { for (const el of root.children) { if (el.localName === 'button-card' && el._config) mark(el); if (el.shadowRoot) scan(el.shadowRoot); scan(el); } };
      scan(document.body); // cards that stood here before this file was loaded
    }));
  }

  // ---------------------------------------------------------------- repairs, and waiting for a restart
  // An updated integration keeps running its old code until Home Assistant restarts, while its update entity already says "off".
  // The Marketplace reports that as a repair, other integrations through the system state (not in every version of Home Assistant).
  function watchRestart(conn) {
    if (!conn || watchRestart.conn === conn) return;
    watchRestart.conn = conn;
    let repairs = [], system = [], boot = false, other = [], turn = 0;
    // A group works out the texts of its rows, so the outermost card is the one to draw again.
    const redraw = (root, top) => { for (const el of root?.children || []) { const own = el.localName === 'button-card' ? el : null, card = top || own; if (own?._config?.[`${ID}_due`]) card.requestUpdate('_config', {}); if (el.shadowRoot) redraw(el.shadowRoot, card); redraw(el, card); } };
    const show = watchRestart.show = () => {
      if (watchRestart.busy) return; // the row that shows the progress stays until it says "Connected again"
      const known = repairs.map((x) => x.issue_domain);
      const names = [...repairs.map((x) => x.translation_placeholders?.name || x.issue_domain), ...system.filter((x) => !known.includes(x))];
      const next = [...new Set(names.map((x) => String(x).split(/ [—–|-] /)[0]))].sort();
      if (next.join('|') === (window.elstarRestart || []).join('|') && boot === !!window.elstarReboot && JSON.stringify(other) === JSON.stringify(window.elstarRepairs || [])) return;
      window.elstarRestart = next; window.elstarReboot = boot; window.elstarRepairs = other;
      redraw(dashboardRoot()?.shadowRoot);
    };
    // The title of a repair is in the translations of its integration. Without one, the integration is named.
    const titles = async (list) => {
      const hass = document.querySelector('home-assistant')?.hass, domains = [...new Set(list.map((x) => x.domain))];
      const read = domains.length ? await Promise.all(['issues', 'title'].map((k) => hass?.loadBackendTranslation?.(k, domains))).catch(() => []) : [];
      const say = (key, fill) => { for (const f of read) { try { const x = f?.(key, fill); if (x) return x; } catch { /* not a valid text */ } } return ''; };
      const weight = { critical: 0, error: 1 };
      return list.map((x) => ({ title: String(say(`component.${x.domain}.issues.${x.translation_key || x.issue_id}.title`, x.translation_placeholders || {}) || say(`component.${x.domain}.title`) || x.domain), bad: x.severity in weight, at: weight[x.severity] ?? 2 }))
        .sort((p, q) => p.at - q.at).map(({ title, bad }) => ({ title, bad }));
    };
    const load = () => conn.sendMessagePromise({ type: 'repairs/list_issues' }).then(async ({ issues }) => {
      const mine = ++turn, open = issues.filter((x) => !x.ignored);
      const restart = (x) => ['marketplace', 'hacs'].includes(x.domain) && x.issue_id.startsWith('restart_required');
      // Supervisor reports this one, for example after an update of Home Assistant OS.
      const device = (x) => x.domain === 'hassio' && x.translation_key === 'issue_system_reboot_required';
      const rest = await titles(open.filter((x) => !restart(x) && !device(x))); // those two have a row of their own
      if (mine !== turn) return; // a newer list has come in
      repairs = open.filter(restart); boot = open.some(device); other = rest;
      show();
    }).catch(() => { /* not available */ });
    conn.addEventListener('ready', load); // connected again, for example after the restart
    conn.subscribeEvents(load, 'repairs_issue_registry_updated').catch(() => { /* not allowed */ });
    conn.subscribeMessage((x) => {
      system = x.home_assistant_restart_required && !x.home_assistant_restart_dismissed ? x.home_assistant_restart_sources : [];
      show();
    }, { type: 'subscribe_system_state' }).catch(() => { /* older Home Assistant */ });
    load();
  }

  // Opens the settings of this dashboard, also when kiosk mode hides the menu.
  function editSettings() {
    const root = dashboardRoot();
    // The same as "Edit dashboard" in the menu. If a future version renames it, fall back to the documented ?edit=1.
    if (typeof root?._enableEditMode === 'function') { root._enableEditMode(); return; }
    const url = new URL(location.href);
    url.searchParams.set('edit', '1'); url.hash = '';
    history.replaceState(null, '', url);
    dispatchEvent(new CustomEvent('location-changed', { detail: { replace: true } }));
  }

  // ---------------------------------------------------------------- glass around other cards
  const PANE = `:host{display:block;border-radius:20px;overflow:hidden;background:color-mix(in srgb,${CARD} var(--${ID}-glass,74%),transparent);-webkit-backdrop-filter:${frost('blur(20px) saturate(180%)')};backdrop-filter:${frost('blur(20px) saturate(180%)')};
border:.5px solid var(--${ID}-line,rgba(255,255,255,.26));box-shadow:var(--${ID}-shadow,inset 0 1px 0 rgba(255,255,255,.25),0 6px 20px rgba(0,0,0,.09));box-sizing:border-box}
${SOLID}{:host{background:${CARD};-webkit-backdrop-filter:none;backdrop-filter:none}}
`;
  class Glass extends HTMLElement {
    setConfig(config) {
      if (!config?.card) throw new Error('card is required');
      this._config = config;
      if (config.desktop) this.style.setProperty(`--${ID}-glass`, 'var(--th-glass, 80%)');
      for (const [k, v] of Object.entries(config.vars || {})) this.style.setProperty(k, v);
      if (!this.shadowRoot) {
        this.attachShadow({ mode: 'open' }).innerHTML = `<style>
${PANE}#in{--ha-card-background:transparent;--ha-card-border-width:0px;--ha-card-box-shadow:none;--ha-card-backdrop-filter:none;--ha-card-border-radius:20px;--ha-card-features-border-radius:10px;${TILE}}</style><div id="in"></div>`;
      }
      this._build(config);
    }
    async _build(config) {
      const make = (await window.loadCardHelpers()).createCardElement;
      if (this._config !== config) return;
      const box = this.shadowRoot.getElementById('in'), el = make(config.card);
      box.style.padding = config.pad || '0';
      box.style.height = config.height || '';
      // Graphs can't read a colour-mix, so they get a plain grey.
      const grey = config.card.type === 'custom:plotly-graph' ? `var(--th-axis, #77777C)` : config.desktop ? SOFT : '';
      if (grey) box.style.setProperty('--secondary-text-color', grey); else box.style.removeProperty('--secondary-text-color');
      el.addEventListener('ll-rebuild', (e) => { e.stopPropagation(); this._build(config); }, { once: true });
      if (this._hass) el.hass = this._sum(this._hass);
      el.layout = 'grid';
      box.replaceChildren(el);
      this._card = el;
      // Some cards of Home Assistant load late and have no inside yet; try again for ten seconds.
      const sheet = new CSSStyleSheet(); // a <style> disappears when such a card draws itself again
      sheet.replaceSync(config.css || '');
      const dress = (left) => {
        if (el.shadowRoot) el.shadowRoot.adoptedStyleSheets = [...el.shadowRoot.adoptedStyleSheets, sheet];
        else if (left && this._config === config) setTimeout(() => dress(left - 1), 100);
      };
      if (config.css) Promise.resolve(el.updateComplete).then(() => dress(100));
      if (config.reveal) this._reveal(el, box);
    }
    set hass(hass) { this._hass = hass; if (this._card) this._card.hass = this._sum(hass); }
    get hass() { return this._hass; }
    // Entities that only exist for the card inside: the total of a list of power sensors, in watt.
    _sum(hass) {
      const list = Object.entries(this._config?.sum || {});
      if (!list.length) return hass;
      const made = (this._made ||= {}), states = { ...hass.states };
      for (const [id, from] of list) {
        const W = from.map((e) => states[e]).map((x) => parseFloat(x?.state) * (x?.attributes.unit_of_measurement === 'kW' ? 1000 : 1)).filter((x) => !isNaN(x));
        const state = W.length ? String(W.reduce((p, q) => p + q)) : 'unavailable', now = new Date().toISOString();
        if (made[id]?.state !== state) made[id] = { entity_id: id, state, attributes: { unit_of_measurement: 'W', device_class: 'power' }, last_changed: now, last_updated: now };
        states[id] = made[id];
      }
      return { ...hass, states };
    }
    getCardSize() { return this._card?.getCardSize?.() ?? 3; }
    // A graph rises into view once, the first time you see it.
    _reveal(el, box) {
      const id = location.pathname + JSON.stringify((this._config.card.entities || []).map((x) => x.entity || x));
      if (Glass.seen.has(id) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const end = Date.now() + 12000;
      const look = () => {
        const plot = el.shadowRoot?.querySelector('#plotly') || el.shadowRoot?.querySelector('.js-plotly-plot');
        if (!plot?.querySelector('.trace')) { if (Date.now() < end && el.isConnected) requestAnimationFrame(look); return; }
        const io = new IntersectionObserver((x) => {
          if (!x.some((y) => y.isIntersecting)) return;
          io.disconnect();
          if (Glass.seen.has(id)) return;
          Glass.seen.add(id);
          plot.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 620, easing: 'cubic-bezier(.25,.8,.3,1)' });
        }, { threshold: 0.2 });
        io.observe(box);
      };
      requestAnimationFrame(look);
    }
  }
  Glass.seen = new Set();

  // ---------------------------------------------------------------- camera
  const openCamera = (el, entity, live) => {
    if (!live || !customElements.get(EUFY)) { el.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: entity }, bubbles: true, composed: true })); return; }
    try { sessionStorage.setItem(LIVE, entity); } catch (_) { /* then the first one opens */ }
    history.pushState(null, '', `${location.pathname}#${LIVE}`); moved(false);
  };
  const moved = (replace) => dispatchEvent(new CustomEvent('location-changed', { detail: { replace } }));
  // A card in a pop-up that only works while that pop-up is open: `_open` when it opens, `_stop` when it closes.
  const MOVES = ['location-changed', 'popstate', 'hashchange'];
  class InPopup extends HTMLElement {
    setConfig(config) { this._config = config; this._look(); }
    set hass(hass) { this._hass = hass; if (this._card) this._card.hass = hass; if (!this._on) this._look(); }
    get hass() { return this._hass; }
    getCardSize() { return 6; }
    connectedCallback() { this._go ||= () => this._look(); for (const k of MOVES) addEventListener(k, this._go); this._look(); }
    disconnectedCallback() { for (const k of MOVES) removeEventListener(k, this._go); this._stop(); }
    _stop() { this._on = null; this._card = null; this.shadowRoot?.replaceChildren(); }
    _look() {
      if (!this.isConnected || location.hash !== `#${this._hash}`) { if (this._on) this._stop(); return; }
      if (this._on || !this._hass || !this._config) return;
      this._on = {};
      this._open(this.shadowRoot || this.attachShadow({ mode: 'open' }), this._on);
    }
  }
  // Nothing lies on top of the picture: the name stands in a row below it. The whole card is one button that opens the live picture.
  class Camera extends HTMLElement {
    setConfig(config) {
      if (!config?.entity) throw new Error('entity is required');
      this._config = config;
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>:host{display:block}${CSS}.box{cursor:pointer;border-radius:20px;outline:none}.box:focus-visible{outline:2px solid ${v('blue')};outline-offset:-3px}
.row{padding:11px 14px 12px 16px;box-sizing:border-box}.chev{margin-left:-2px}
.photo{position:relative}#cam{--ha-card-border-radius:0px;position:relative;aspect-ratio:16/9;max-height:max(180px,calc(100vh - 170px));width:100%;overflow:hidden}#cam>*{display:block;position:relative;top:60%;transform:translateY(-60%)}
#cam.none>*{visibility:hidden}#no{position:absolute;inset:0;display:none;align-items:center;justify-content:center;color:var(--secondary-text-color);background:${mix('var(--primary-text-color)', 7)}}.none+#no{display:flex}#no ha-icon{--mdc-icon-size:32px}</style><div class="box" role="button" tabindex="0"><div class="photo"><div id="cam" inert></div><div id="no"><ha-icon icon="mdi:video-off-outline"></ha-icon></div></div><div class="row"><div class="tx"><div class="nm"></div></div><div class="vl"></div><ha-icon class="chev" icon="mdi:chevron-right"></ha-icon></div></div>`;
      const box = root.querySelector('.box'), open = () => openCamera(this, config.entity, config.live);
      box.addEventListener('click', open);
      box.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); open(); } });
      this._card = null; this._none = false;
      this._say();
      this._build(config);
    }
    set hass(hass) { this._hass = hass; if (this._card) this._card.hass = hass; this._say(); }
    get hass() { return this._hass; }
    getCardSize() { return 5; }
    _say() {
      if (!this._hass || !this._config) return;
      const x = this._hass.states[this._config.entity], off = !x || x.state === 'unavailable', q = (k) => this.shadowRoot.querySelector(k);
      const name = String(this._config.name || x?.attributes.friendly_name || this._config.entity), { t = {} } = this._config, late = off ? t.offline || '' : this._none ? t.none : this._from(x.attributes.image_updated);
      q('.nm').textContent = name;
      q('.vl').textContent = late;
      q('.box').setAttribute('aria-label', [name, late].filter(Boolean).join(', '));
    }
    // When was this picture taken? Not every camera tells.
    _from(at) {
      const d = new Date(at || NaN), { lang, h24, t } = this._config;
      if (isNaN(d) || !t?.from) return '';
      return t.from.replace('{x}', new Intl.DateTimeFormat(lang, d.toDateString() === new Date().toDateString() ? { hour: 'numeric', minute: '2-digit', hour12: !h24 } : { day: 'numeric', month: 'short' }).format(d));
    }
    // A camera can say it is ready and still have no picture. Home Assistant then draws a placeholder, and that is the sign.
    _watch(el, turn = 0) {
      const photo = el.shadowRoot?.querySelector('hui-image')?.shadowRoot;
      if (!photo) { if (turn < 50 && this._card === el) setTimeout(() => this._watch(el, turn + 1), 200); return; }
      const look = () => { const none = !!photo.querySelector('ha-camera-placeholder'); if (none === !!this._none) return; this._none = none; this.shadowRoot.getElementById('cam').classList.toggle('none', none); this._say(); };
      new MutationObserver(look).observe(photo, { childList: true, subtree: true });
      look();
    }
    async _build(config) {
      const make = (await window.loadCardHelpers()).createCardElement;
      if (this._config !== config) return;
      const el = make({ type: 'picture-entity', entity: config.entity, camera_view: 'auto', show_state: false, show_name: false });
      if (this._hass) el.hass = this._hass;
      this.shadowRoot.getElementById('cam').replaceChildren(el);
      this._card = el;
      this._watch(el);
    }
  }

  // The live picture of a Eufy camera. It only sends while the pop-up is open, two minutes at most.
  class Live extends InPopup {
    get _hash() { return LIVE; }
    async _open(root, turn) {
      const { t, entity } = this._config;
      let id = null;
      try { id = sessionStorage.getItem(LIVE); } catch (_) { /* no storage */ }
      if (!this._hass.states[id] || !isEufy(this._hass, id)) id = entity;
      const name = String(this._hass.states[id]?.attributes.friendly_name || id);
      root.innerHTML = `<style>:host{display:block}.head{display:flex;align-items:flex-start;gap:8px;padding:4px 4px 12px 8px}h2{flex:1;min-width:0;margin:0;font-size:28px;font-weight:700;letter-spacing:-.4px;line-height:34px;color:var(--primary-text-color);overflow-wrap:anywhere}
button{position:relative;flex:0 0 32px;height:32px;border:0;border-radius:50%;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;background:var(--secondary-background-color);color:var(--secondary-text-color)}button::after{content:"";position:absolute;inset:-6px}button:focus-visible{outline:2px solid ${v('blue')};outline-offset:2px}
#live{--ha-card-border-radius:20px;border-radius:20px;overflow:hidden;min-height:180px}p{margin:10px 6px 0;font-size:13px;line-height:18px;color:var(--secondary-text-color)}</style><div class="head"><h2></h2><button><ha-icon icon="mdi:close" style="--mdc-icon-size:16px;display:flex"></ha-icon></button></div><div id="live"></div><p></p>`;
      root.querySelector('h2').textContent = name;
      root.querySelector('p').textContent = window.isSecureContext ? t.stop : `${t.stop} ${t.http}`;
      const shut = root.querySelector('button');
      shut.setAttribute('aria-label', t.close);
      shut.addEventListener('click', () => { history.replaceState(null, '', location.pathname); moved(true); });
      const make = (await window.loadCardHelpers()).createCardElement;
      const el = make(customElements.get(EUFY) ? { type: `custom:${EUFY}`, entity: id, name, auto_live: 'timed', live_seconds: 120, show_header: false, show_history: false, show_settings: false } : { type: 'picture-entity', entity: id, camera_view: 'live', show_state: false, show_name: false });
      const put = (n) => { // the card only starts by itself when it is in view, so wait for the pop-up
        if (this._on !== turn || !this.isConnected) return;
        if (n < 40 && !this.checkVisibility?.()) { setTimeout(put, 50, n + 1); return; }
        el.hass = this._hass; this._card = el; root.getElementById('live').replaceChildren(el);
      };
      put(0);
    }
  }

  // The clips in one folder of My media, with a folder per camera inside. The list is read when the pop-up opens, a clip only when you tap it.
  const FILM = /^(\d{4})-(\d\d)-(\d\d)_(\d\d)-(\d\d)-(\d\d)_(.+)\.(mp4|m4v|webm|mov)$/i;
  class Recordings extends InPopup {
    get _hash() { return FILMS; }
    _open(root, turn) {
      this._cam = ''; this._max = 30; this._films = null; this._bad = false;
      root.innerHTML = `<style>:host{display:block}button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer}button:focus-visible{outline:2px solid ${v('blue')};outline-offset:2px}
.pick{display:flex;gap:8px;flex-wrap:wrap;padding:0 4px 4px}.pick:empty{display:none}.pick button{min-height:36px;padding:0 14px;border-radius:18px;font-size:15px;color:var(--primary-text-color);background:${mix('var(--primary-text-color)', 8)}}.pick button[aria-pressed=true]{background:${v('blue')};color:#fff}
h3{margin:16px 8px 8px;font-size:15px;line-height:20px;font-weight:600;color:var(--secondary-text-color)}.box{background:${pane(CELL, '78%')};border-radius:20px;overflow:hidden}${SOLID}{.box{background:${CELL}}}
.film{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:8px 14px 8px 12px;text-align:left;box-sizing:border-box}.film:focus-visible{outline-offset:-2px}*+.film{border-top:.5px solid var(--divider-color)}.ic{flex:0 0 36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:${v('teal')};background:${mix(v('teal'), 18)};--mdc-icon-size:20px}
.tx{flex:1;min-width:0}.nm{font-size:16px;line-height:21px;font-weight:500;color:var(--primary-text-color);overflow-wrap:anywhere}.sb,.vl{font-size:14px;line-height:19px;color:var(--secondary-text-color)}.vl{font-size:15px;font-variant-numeric:tabular-nums}
video{display:block;width:100%;max-height:60vh;background:#000}.note,.empty{padding:12px 16px;font-size:14px;line-height:19px;color:var(--secondary-text-color)}.more{display:block;margin:14px auto 0;min-height:44px;padding:0 18px;font-size:16px;color:${v('blue')}}${FORCED}{.pick button[aria-pressed=true]{outline:2px solid Highlight}}</style><div class="pick" role="group"></div><div id="list" aria-live="polite"></div>`;
      root.querySelector('.pick').setAttribute('aria-label', this._config.t.camera);
      this._draw();
      this._read().then((films) => { if (this._on !== turn) return; this._films = films; this._draw(); }, (e) => { if (this._on !== turn) return; this._films = []; this._bad = !/not.?exist|not_found|does not/i.test(`${e?.code} ${e?.message}`); this._draw(); });
    }
    async _read() {
      const ws = (id) => this._hass.callWS({ type: 'media_source/browse_media', media_content_id: id }), { kind } = this._config.t;
      const folders = ((await ws(this._config.folder)).children || []).filter((m) => m.can_expand);
      const films = await Promise.all(folders.map(async (m) => ((await ws(m.media_content_id).catch(() => null))?.children || []).flatMap((f) => {
        const d = FILM.exec(f.title);
        if (!d) return [];
        const what = d[7].startsWith(`${m.title}_`) ? d[7].slice(m.title.length + 1) : d[7];
        return [{ id: f.media_content_id, cam: String(m.title).replace(/_/g, ' '), what: Object.hasOwn(kind, what.toLowerCase()) ? kind[what.toLowerCase()] : what.replace(/_/g, ' '), at: new Date(+d[1], d[2] - 1, +d[3], +d[4], +d[5]), nr: f.title.slice(0, 19) }];
      })));
      return films.flat().sort((a, b) => b.nr.localeCompare(a.nr));
    }
    _draw() {
      const root = this.shadowRoot, list = root.getElementById('list'), { t, lang, h24 } = this._config, films = this._films, cams = [...new Set((films || []).map((f) => f.cam))].sort();
      const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
      const date = (o) => new Intl.DateTimeFormat(lang, o), hm = date({ hour: 'numeric', minute: '2-digit', hour12: !h24 }), long = date({ weekday: 'long', day: 'numeric', month: 'long' });
      root.querySelector('.pick').replaceChildren(...(cams.length > 1 ? ['', ...cams] : []).map((cam, i) => {
        const b = make('button', '', cam || t.all);
        b.setAttribute('aria-pressed', String(cam === this._cam));
        b.addEventListener('click', () => { this._cam = cam; this._max = 30; this._draw(); root.querySelectorAll('.pick button')[i]?.focus({ preventScroll: true }); });
        return b;
      }));
      if (!films?.length) { list.replaceChildren(make('div', 'empty', !films ? t.busy : this._bad ? t.fail : t.none)); return; }
      const mine = films.filter((f) => !this._cam || f.cam === this._cam), day = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()), today = day(new Date()), out = [];
      let last = null, box;
      for (const f of mine.slice(0, this._max)) {
        if (+day(f.at) !== last) {
          last = +day(f.at);
          const ago = Math.round((today - last) / 864e5);
          out.push(make('h3', '', ago === 0 ? t.today : ago === 1 ? t.yesterday : h1(long.format(f.at))), (box = make('div', 'box')));
        }
        const row = make('button', 'film'), ic = make('div', 'ic'), tx = make('div', 'tx'), icon = make('ha-icon');
        icon.setAttribute('icon', 'mdi:play'); ic.append(icon); tx.append(make('div', 'nm', f.cam), make('div', 'sb', f.what)); row.append(ic, tx, make('div', 'vl', hm.format(f.at)));
        row.setAttribute('aria-expanded', 'false');
        row.addEventListener('click', () => this._play(f, row));
        box.append(row);
      }
      if (mine.length > this._max) { const m = make('button', 'more', t.more); m.addEventListener('click', () => { const n = this._max; this._max += 30; this._draw(); root.querySelectorAll('.film')[n]?.focus({ preventScroll: true }); }); out.push(m); }
      list.replaceChildren(...out);
    }
    async _play(f, row) {
      const root = this.shadowRoot, open = row.getAttribute('aria-expanded') === 'true', clear = () => root.querySelectorAll('video,.note').forEach((x) => x.remove());
      clear();
      root.querySelectorAll('.film').forEach((x) => x.setAttribute('aria-expanded', 'false'));
      if (open) return;
      row.setAttribute('aria-expanded', 'true');
      const here = () => row.isConnected && row.getAttribute('aria-expanded') === 'true';
      const fail = () => { if (!here()) return; clear(); const d = document.createElement('div'); d.className = 'note'; d.textContent = this._config.t.bad; row.after(d); };
      try {
        const { url } = await this._hass.callWS({ type: 'media_source/resolve_media', media_content_id: f.id });
        if (!here()) return;
        const film = document.createElement('video');
        Object.assign(film, { controls: true, playsInline: true, autoplay: true, src: url });
        film.addEventListener('error', fail);
        row.after(film); film.scrollIntoView({ block: 'nearest' });
      } catch (_) { fail(); }
    }
  }

  // ---------------------------------------------------------------- doorbell
  // Someone rings: the camera of the doorbell stands at the top of Home for two minutes, or until you close it. The rest of the time the card takes no room.
  class Bell extends HTMLElement {
    get connectedWhileHidden() { return true; } // so it keeps listening
    setConfig(config) { this._config = config; if (!this._key) this.hidden = true; this._look(); }
    set hass(hass) { this._hass = hass; if (this._card) this._card.hass = hass; this._look(); }
    get hass() { return this._hass; }
    connectedCallback() { this._go ||= () => this._look(); for (const k of MOVES) addEventListener(k, this._go); this._look(); }
    disconnectedCallback() { for (const k of MOVES) removeEventListener(k, this._go); clearTimeout(this._timer); this._clear(); }
    getCardSize() { return this.hidden ? 0 : 5; }
    // An event or a button has the time of the last press as its state. A sensor only counts from the moment it is on: after a restart "off" is new too.
    _rang({ e }) {
      const x = this._hass.states[e];
      if (/^(event|button|input_button)\./.test(e)) {
        const { event_type: type, event_types: types } = x?.attributes || {};
        return types?.includes?.('ring') && type !== 'ring' ? 0 : Date.parse(x?.state) || 0;
      }
      if (x?.state === 'on') Bell.on[e] = Date.parse(x.last_changed) || 0;
      return Bell.on[e] || 0;
    }
    _look() {
      if (!this._hass || !this._config || !this.isConnected) return;
      const now = Date.now();
      const [last] = this._config.bells.map((x) => ({ ...x, at: this._rang(x) })).filter((x) => now - x.at < Bell.STAY && Bell.shut[x.e] !== x.at).sort((p, q) => q.at - p.at);
      clearTimeout(this._timer);
      // A large screen has a set of columns for every width. Only the one you see may open the camera.
      const section = this.closest('hui-card')?.getRootNode().host;
      // With its pop-up open the camera already sends there.
      if (!last || location.hash === `#${LIVE}` || section?.checkVisibility?.() === false) return this._clear();
      this._timer = setTimeout(() => this._look(), Math.min(Bell.STAY, last.at + Bell.STAY - now) + 50);
      const key = `${last.e} ${last.at}`;
      if (key !== this._key) { this._key = key; this._draw(last); }
      return undefined;
    }
    _show(on) {
      if (this.hidden !== on) return;
      this.hidden = !on;
      this.dispatchEvent(new CustomEvent('card-visibility-changed', { detail: { value: on }, bubbles: true, composed: true }));
    }
    // Without its card the camera stops sending.
    _clear() { this._key = null; this._card = null; this.shadowRoot?.replaceChildren(); this._show(false); }
    async _draw(x) {
      const { title, close, lang, h24, motion } = this._config, key = this._key, name = this._hass.states[x.cam]?.attributes.friendly_name || '';
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${PANE}:host([hidden]){display:none}
${CSS}.row{padding:12px 14px;box-sizing:border-box}.nm{font-weight:600}
button{position:relative;flex:0 0 32px;height:32px;border:0;border-radius:50%;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;background:var(--secondary-background-color);color:var(--secondary-text-color)}button::after{content:"";position:absolute;inset:-6px}button:focus-visible{outline:2px solid ${v('blue')};outline-offset:2px}
#cam{--ha-card-border-radius:0px;--ha-card-border-width:0px;--ha-card-box-shadow:none;--ha-card-background:transparent;min-height:120px}</style><div class="row"><div class="ic" style="background:${mix(v('orange'), 18)}"><ha-icon icon="mdi:doorbell-video" style="color:${v('orange')}"></ha-icon></div><div class="tx" role="alert"><div class="nm"></div><div class="sb"></div></div><button><ha-icon icon="mdi:close" style="--mdc-icon-size:16px;display:flex"></ha-icon></button></div><div id="cam"></div>`;
      root.querySelector('.nm').textContent = title;
      root.querySelector('.sb').textContent = [name, new Intl.DateTimeFormat(lang, { hour: 'numeric', minute: '2-digit', hour12: !h24 }).format(x.at)].filter(Boolean).join(' · ');
      const shut = root.querySelector('button');
      shut.setAttribute('aria-label', close);
      shut.addEventListener('click', () => { Bell.shut[x.e] = x.at; this._look(); });
      root.getElementById('cam').addEventListener('click', (e) => { e.stopPropagation(); e.preventDefault(); openCamera(this, x.cam, isEufy(this._hass, x.cam)); }, true);
      this._show(true);
      if (motion && !matchMedia('(prefers-reduced-motion: reduce)').matches) this.animate([{ opacity: 0, transform: 'translateY(-12px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.32,.72,0,1)' });
      const make = (await window.loadCardHelpers()).createCardElement;
      if (this._key !== key) return;
      const el = make({ type: 'picture-entity', entity: x.cam, camera_view: 'live', show_state: false, show_name: false });
      el.hass = this._hass;
      root.getElementById('cam').replaceChildren(el);
      this._card = el;
    }
  }
  Bell.STAY = 120000; Bell.on = {}; Bell.shut = {};

  // ---------------------------------------------------------------- text that follows the clock
  // The room under the tab bar. It also makes the view around it fit the phone version: the parts of a view are as far apart
  // as the cards in them, and two columns stand in the middle of the screen, so the fold of a phone runs between them.
  // In a view of your own it only keeps the tab bar where it is in the other views.
  class Foot extends HTMLElement {
    setConfig(config) { this._own = config.own; this.style.cssText = 'display:block;height:90px'; }
    getCardSize() { return 2; }
    connectedCallback() {
      const up = (el, tag) => { while (el && el.localName !== tag) el = el.parentNode || el.host; return el; };
      const view = up(this, 'hui-sections-view'), box = up(this, 'hui-view-container');
      if (!box || (!view && !this._own)) return;
      const fit = () => {
        const { left, width } = box.getBoundingClientRect(), gap = 'var(--ha-section-grid-row-gap, 8px)';
        if (!width) return;
        if (!this._own) {
          view.style.marginTop = `calc(${getComputedStyle(box).getPropertyValue('--ha-view-sections-row-gap').trim() || '24px'} - ${gap})`;
          view.style.setProperty('--ha-view-sections-row-gap', gap);
        }
        const inset = (side) => `var(--safe-area-inset-${side}, 0px)`, menu = left >= 1, look = getComputedStyle(box);
        const pad = (l, r) => { box.style.paddingLeft = l; box.style.paddingRight = r; };
        const keep = (l, r) => { for (const [side, x] of [['left', l], ['right', r]]) if (x) box.style.setProperty(`--${ID}-${side}`, x); else box.style.removeProperty(`--${ID}-${side}`); };
        const start = menu ? `${Math.round(left)}px` : inset('left');
        // Beside the menu of Home Assistant the columns can't be in the middle, but the tab bar stays above them.
        const most = `max(${inset('left')}, ${inset('right')})`;
        pad(most, most);
        const two = !menu && width - 2 * parseFloat(look.paddingLeft) >= 2 * MIN + 3 * (parseFloat(look.getPropertyValue('--ha-view-sections-column-gap')) || 32);
        if (!two || this._own) pad('', '');
        keep(two ? most : menu ? start : '', two ? most : '');
      };
      (this._seen = new ResizeObserver(fit)).observe(box);
      fit();
    }
    disconnectedCallback() { this._seen?.disconnect(); }
  }
  class Time extends HTMLElement {
    connectedCallback() { Time.all.add(this); this.tick(); Time.timer ??= setInterval(() => Time.all.forEach((x) => x.tick()), 1000); }
    disconnectedCallback() { Time.all.delete(this); if (!Time.all.size) { clearInterval(Time.timer); Time.timer = null; } }
    tick() {
      const raw = this.dataset.x;
      if (raw !== this._raw) { this._raw = raw; this._x = JSON.parse(raw); this._f = this._x.o && new Intl.DateTimeFormat(this._x.loc, this._x.o); }
      const x = this._x, now = new Date();
      if (x.steps) {
        const html = (x.steps.filter(([at]) => at <= now).pop() || x.steps[0])[1];
        if (html !== this._html) { this._html = html; this.innerHTML = html; }
        return;
      }
      let text = x.part ? x.part[Math.floor(now.getHours() / 6)] : this._f.format(now);
      if (x.cap) text = text.charAt(0).toUpperCase() + text.slice(1);
      if (text !== this.textContent) this.textContent = text;
    }
  }
  Time.all = new Set();

  // ---------------------------------------------------------------- sidebar that stays
  // On a touch screen the sidebar keeps its place while the rest scrolls, so another view is always one tap away.
  // When it is taller than the screen it scrolls along until its last row shows.
  class Side extends HTMLElement {
    connectedCallback() {
      let el = this;
      while (el && !el.classList?.contains('section')) el = el.parentNode || el.host;
      if (!el || !matchMedia('(pointer: coarse)').matches) return;
      const fit = () => {
        const gap = 'var(--ha-view-sections-row-gap, 8px)', head = 'var(--kiosk-header-height, var(--header-height, 0px))';
        el.style.cssText += `;position:sticky;align-self:start;z-index:1;top:min(calc(${head} + ${gap}), calc(100vh - ${el.offsetHeight}px - ${gap}))`;
      };
      this._size = new ResizeObserver(fit);
      this._size.observe(el);
    }
    disconnectedCallback() { this._size?.disconnect(); }
  }

  // ---------------------------------------------------------------- events for the calendar card
  class Agenda extends HTMLElement {
    setConfig(config) { this._config = config; this._key = null; this._events = Agenda.last[config.calendars.join()]; this._draw(); this._load(); }
    set hass(hass) {
      this._hass = hass;
      if (this._card) this._card.hass = hass;
      const key = this._config.calendars.map((e) => hass.states[e]?.last_updated).join();
      if (key !== this._key) { this._key = key; this._load(); }
    }
    get hass() { return this._hass; }
    connectedCallback() { let n = 0; this._timer = setInterval(() => (++n % 15 && !this._late ? this._draw() : this._load()), 6e4); this._load(); }
    disconnectedCallback() { clearInterval(this._timer); }
    getCardSize() { return 2; }
    // Two weeks from today, for every calendar at once, again every 15 minutes and whenever a calendar changes.
    // A calendar that fails keeps the events it had. After a second try, a minute later, the card names it.
    async _load() {
      if (!this._hass || !this.isConnected || this._busy) return;
      this._busy = true;
      const from = new Date(); from.setHours(0, 0, 0, 0);
      const to = new Date(from); to.setDate(to.getDate() + 14);
      const { calendars } = this._config, at = (x) => (x.dateTime ? new Date(x.dateTime) : new Date(`${x.date}T00:00:00`)).getTime();
      await Promise.all(calendars.map(async (e, i) => {
        const had = Agenda.per[e] || (Agenda.per[e] = { fails: 0 });
        try {
          if (this._hass.states[e]?.state === 'unavailable') throw new Error('unavailable');
          const list = await this._hass.callApi('GET', `calendars/${e}?start=${from.toISOString()}&end=${to.toISOString()}`);
          had.events = list.map((x) => ({ st: at(x.start), en: at(x.end), all: !x.start.dateTime, m: x.summary || '', c: DAY_COLORS[i % DAY_COLORS.length] }));
          had.fails = 0;
        } catch (_) { had.fails += 1; }
      }));
      this._busy = false;
      const seen = calendars.map((e) => [e, Agenda.per[e]]);
      this._late = seen.some(([, x]) => x.fails);
      const next = { events: seen.flatMap(([, x]) => x.events || []).sort((p, q) => p.st - q.st || (p.m < q.m ? -1 : 1)), down: seen.filter(([, x]) => x.fails > 1 || !x.events).map(([e]) => e).sort() };
      if (JSON.stringify(next) === JSON.stringify(this._events)) { this._draw(); return; }
      this._events = Agenda.last[calendars.join()] = next;
      this._draw();
    }
    async _draw() {
      const { texts, calendars } = this._config, { events, down = [] } = this._events || {};
      const config = agendaCard(events, down, texts, calendars.length);
      if (!this._card) {
        const make = (await window.loadCardHelpers()).createCardElement;
        if (this._card) return;
        this._card = make(config);
        if (this._hass) this._card.hass = this._hass;
        this.replaceChildren(this._card);
        this._draw();
        return;
      }
      this._card.setConfig(config);
      if (this._hass) this._card.hass = this._hass;
    }
  }
  Agenda.last = {}; Agenda.per = {};

  // ---------------------------------------------------------------- strategies
  const market = (repo) => `https://my.home-assistant.io/redirect/hacs_repository/?owner=${repo.split('/')[0]}&repository=${repo.split('/')[1]}&category=plugin`;
  const NEEDS = [['button-card', 'button-card', 'custom-cards/button-card'], ['bubble-card', 'Bubble Card', 'Clooos/Bubble-Card']];
  async function missing() {
    const wait = (el) => Promise.race([customElements.whenDefined(el).then(() => true), new Promise((r) => setTimeout(() => r(false), 5000))]);
    const ok = await Promise.all(NEEDS.map(([el]) => wait(el)));
    return NEEDS.filter((_, i) => !ok[i]);
  }

  // Cards that make a part nicer. Only wait for the ones that are installed, so a missing one costs no time.
  async function extras(hass) {
    let res = [];
    try { res = await hass.callWS({ type: 'lovelace/resources' }); } catch (_) { /* not available */ }
    const urls = [...res.map((x) => x.url), ...performance.getEntriesByType('resource').map((x) => x.name)];
    const wait = async (el, file) => !!customElements.get(el) || (urls.some((u) => u.includes(file)) && Promise.race([customElements.whenDefined(el).then(() => true), new Promise((r) => setTimeout(() => r(false), 4000))]));
    const [plotly, agenda, flow] = await Promise.all([wait('plotly-graph', 'plotly-graph-card'), wait('calendar-card-pro', 'calendar-card-pro'), wait('power-flow-card-plus', 'power-flow-card-plus')]);
    return { plotly, agenda, flow, kiosk: urls.some((u) => u.includes('kiosk-mode')) };
  }

  // Power sensors: your own choice first, otherwise the ones in the energy dashboard.
  function readPower(hass, cfg, prefs) {
    const src = (type) => { const l = [...new Set((prefs?.energy_sources || []).filter((x) => x.type === type).map((x) => x.stat_rate).filter((id) => id && hass.states[id]))]; return l.length > 1 ? l : l[0]; };
    const devices = (prefs?.device_consumption || []).filter((x) => x.stat_rate && hass.states[x.stat_rate]).map((x) => ({ e: x.stat_rate, n: x.name || hass.states[x.stat_rate].attributes.friendly_name || x.stat_rate }));
    return { grid: cfg.power_entity || src('grid'), solar: cfg.solar_entity || src('solar'), battery: cfg.battery_entity || src('battery'), devices };
  }

  async function generate(config, hass, desktop) {
    if (hass.panelUrl) ours.add(hass.panelUrl);
    // Two columns of the phone version may be a little narrower than Home Assistant's own 320 px, so they fit an iPhone Duo held upright.
    const page = dashboardPage()?.style;
    if (desktop) page?.removeProperty('--ha-view-sections-column-min-width'); else page?.setProperty('--ha-view-sections-column-min-width', `${MIN}px`);
    const cfg = config || {};
    const t = TEXT[(cfg.language || hass.locale?.language || hass.language || 'en').split('-')[0]] || TEXT.en;
    const lack = await missing();
    if (lack.length) {
      const text = `## ${t.missing}\n\n${t.missing_text}\n\n${lack.map(([, n, r]) => `- [${n}](${market(r)})`).join('\n')}`;
      return { views: [{ title: NAME, cards: [{ type: 'markdown', content: text }] }] };
    }
    const [prefs, found] = await Promise.all([hass.callWS({ type: 'energy/get_prefs' }).catch(() => null), extras(hass)]);
    const home = readHome(hass, cfg);
    const power = readPower(hass, cfg, prefs), sources = prefs?.energy_sources || [], source = (type) => sources.some((x) => x.type === type);
    const has = { ...found, energy: cfg.energy !== false && sources.length > 0, devices: !!prefs?.device_consumption?.length, gas: source('gas'), water: source('water') };
    // The car: only what exists in this Home Assistant, and only with a battery or a charger to show.
    const own = Object.fromEntries(Object.entries(cfg.car || {}).filter(([k, x]) => x && (k === 'name' || hass.states[x])));
    const car = own.battery || own.power ? own : null;
    const cams = [].concat(cfg.cameras || []).filter((e) => hass.states[e]);
    const keys = ['home', ...(cfg.energy !== false && (has.energy || power.grid || power.solar || car) ? ['energy'] : []), ...(home.climate.length || home.areas.some((x) => x.temp) ? ['climate'] : []), ...(home.calendars.length || home.todo.length ? ['calendar'] : []), ...(cams.length ? ['cameras'] : []), ...(car && !desktop && [].concat(cfg.tabs || []).includes('car') ? ['car'] : []), 'more'];
    const eufy = [...home.bells.map((x) => x.cam), ...cams, ...home.areas.flatMap((x) => x.cameras)].find((e) => isEufy(hass, e));
    const films = typeof cfg.recordings === 'string' && cfg.recordings.trim() ? (cfg.recordings.includes('://') ? cfg.recordings.trim() : `media-source://media_source/local/${cfg.recordings.trim().replace(/^\/+|\/+$/g, '')}`) : '';
    const mine = desktop ? [] : ownViews(cfg, hass.user).filter((x) => !keys.includes(x.path));
    if (mine.length) keys.splice(-1, 0, ...mine.map((x) => x.path));
    // Home and More always stay. The rest is your choice, three at most; what is left over becomes a row under More.
    const bar = ['home', ...[...new Set([].concat(cfg.tabs || TABS))].filter((k) => k !== 'home' && k !== 'more' && keys.includes(k)).slice(0, 3), 'more'];
    const tab = (k) => { const x = mine.find((y) => y.path === k); return x ? { name: String(x.title || k), icon: /^[\w-]+:[\w-]+$/.test(x.icon) ? x.icon : 'mdi:view-dashboard-outline', color: 'teal' } : { name: viewName(t, k), icon: VIEW_ICON[k][0], color: VIEW_ICON[k][1] }; };
    // The kiosk switch is remembered per device, or shared through a helper if you pick one.
    const kiosk = { entity: hass.states[cfg.kiosk_entity] ? cfg.kiosk_entity : undefined, key: `${ID}-kiosk-${desktop ? 'desktop' : 'mobile'}`, start: cfg.hide_header ? 'on' : 'off' };
    kiosk.on = await panelHides() || found.kiosk && (kiosk.entity ? hass.states[kiosk.entity].state : localStorage.getItem(kiosk.key) || kiosk.start) === 'on';
    const hide = kiosk.entity ? `[[[ is_state('${kiosk.entity}', 'on') ]]]` : `[[[ panel_url !== '' && (localStorage.getItem('${kiosk.key}') || '${kiosk.start}') === 'on' ]]]`;
    const lang = hass.locale?.language || 'en', tf = hass.locale?.time_format;
    const h24 = tf === '24' || (tf !== '12' && !new Date(2020, 1, 1, 15).toLocaleTimeString(tf === 'system' ? undefined : lang).startsWith('3'));
    const motion = cfg.animations !== false;
    plainColour(hass.themes?.themes?.[NAME]);
    if (hass.user?.is_admin) watchRestart(hass.connection);
    const c = { cfg, hass, admin: !!hass.user?.is_admin, home, has, power, car, keys, bar, tab, cams, eufy, films, t, lang, h24, desktop, kiosk, motion, name: cfg.name || t.home, theme: hass.themes?.themes?.[NAME] ? NAME : undefined };
    return { title: c.name, ...(found.kiosk ? { kiosk_mode: { hide_header: hide, hide_sidebar: hide } } : {}), button_card_templates: templates(desktop, motion, t.say), views: [...keys.filter((k) => !mine.some((x) => x.path === k)).map((k) => buildView(k, c)), ...[].concat(cfg.extra_views || []).map((x) => (mine.includes(x) ? withBar(x, c) : x))] };
  }

  // ---------------------------------------------------------------- settings form
  // The groups only fold the form: `flatten` keeps every setting where it was in the YAML. Only doorbell and car have a level of their own there.
  const fold = (name, icon, schema) => ({ name: `group_${name}`, type: 'expandable', flatten: true, icon, schema });
  const FORM = [
    { name: 'name', selector: { text: {} } },
    { name: 'people', selector: { entity: { multiple: true, filter: { domain: 'person' } } } },
    { name: 'weather_entity', selector: { entity: { filter: { domain: 'weather' } } } },
    { name: 'indoor_entity', selector: { entity: { filter: [{ domain: 'climate' }, { domain: 'sensor', device_class: 'temperature' }] } } },
    { name: 'modes', selector: { entity: { multiple: true, filter: { domain: ['input_boolean', 'switch', 'automation'] } } } },
    fold('bar', 'mdi:dock-bottom', [
      { name: 'tabs', selector: { select: { multiple: true, reorder: true, options: [] } } },
    ]),
    fold('rooms', 'mdi:floor-plan', [
      { name: 'room_tiles', selector: { number: { min: 0, max: 12, mode: 'box' } } },
      { name: 'area_order', selector: { area: { multiple: true } } },
      { name: 'hide_areas', selector: { area: { multiple: true } } },
      { name: 'outdoor_areas', selector: { area: { multiple: true } } },
      { name: 'hide', selector: { entity: { multiple: true } } },
    ]),
    fold('energy', 'mdi:lightning-bolt', [
      { name: 'power_entity', selector: { entity: { filter: { domain: 'sensor', device_class: 'power' } } } },
      { name: 'solar_entity', selector: { entity: { filter: { domain: 'sensor', device_class: 'power' } } } },
      { name: 'battery_entity', selector: { entity: { filter: { domain: 'sensor', device_class: 'power' } } } },
      { name: 'price_entity', selector: { entity: { filter: { domain: 'sensor' } } } },
    ]),
    fold('plan', 'mdi:calendar-check', [
      { name: 'calendars', selector: { entity: { multiple: true, filter: { domain: 'calendar' } } } },
      { name: 'todo', selector: { entity: { multiple: true, filter: { domain: 'todo' } } } },
      { name: 'todo_order', selector: { select: { mode: 'list', options: [] } } },
    ]),
    fold('cams', 'mdi:cctv', [
      { name: 'cameras', selector: { entity: { multiple: true, reorder: true, filter: { domain: 'camera' } } } },
      { name: 'doorbell', type: 'grid', column_min_width: '100%', schema: [
        { name: 'button', k: 'doorbell_button', selector: { entity: { filter: { domain: ['event', 'binary_sensor', 'button', 'input_button', 'input_boolean'] } } } },
        { name: 'camera', k: 'doorbell_camera', selector: { entity: { filter: { domain: 'camera' } } } },
      ] },
      { name: 'recordings', selector: { text: {} } },
    ]),
    { name: 'car', type: 'expandable', icon: 'mdi:ev-station', schema: [
      { name: 'name', selector: { text: {} } },
      { name: 'battery', k: 'car_battery', selector: { entity: { filter: { domain: 'sensor' } } } },
      { name: 'range', k: 'car_range', selector: { entity: { filter: { domain: 'sensor' } } } },
      { name: 'power', k: 'car_power', selector: { entity: { filter: { domain: 'sensor', device_class: 'power' } } } },
      { name: 'plug', k: 'car_plug', selector: { entity: { filter: { domain: ['binary_sensor', 'input_boolean'] } } } },
      { name: 'mode', k: 'car_mode', selector: { entity: { filter: { domain: ['select', 'input_select'] } } } },
      { name: 'target', k: 'car_target', selector: { entity: { filter: { domain: ['select', 'input_select', 'number', 'input_number'] } } } },
      { name: 'departure', k: 'car_departure', selector: { entity: { filter: { domain: ['input_datetime', 'time'] } } } },
      { name: 'start', k: 'car_start', selector: { entity: { filter: { domain: ['input_datetime', 'sensor'] } } } },
      { name: 'end', k: 'car_end', selector: { entity: { filter: { domain: ['input_datetime', 'sensor'] } } } },
      { name: 'waiting', k: 'car_waiting', selector: { entity: { filter: { domain: ['binary_sensor', 'input_boolean'] } } } },
      { name: 'refresh', k: 'car_refresh', selector: { entity: { filter: { domain: ['script', 'button', 'input_button'] } } } },
    ] },
    fold('screen', 'mdi:palette-outline', [
      { name: 'animations', default: true, selector: { boolean: {} } },
      { name: 'hide_header', selector: { boolean: {} } },
      { name: 'kiosk_entity', selector: { entity: { filter: { domain: 'input_boolean' } } } },
    ]),
  ];
  const LABEL = {
    en: { group_bar: 'Tab bar', group_rooms: 'Rooms', group_energy: 'Energy', group_plan: 'Calendar and to-do', group_cams: 'Cameras and doorbell', group_screen: 'Display and kiosk mode', name: 'Name', weather_entity: 'Weather', indoor_entity: 'Indoor temperature', power_entity: 'Power from the grid now', solar_entity: 'Solar power now', battery_entity: 'Battery power now', price_entity: 'Electricity price', calendars: 'Calendars', todo: 'To-do lists', todo_order: 'Order of to-do lists', modes: 'Switches to show as modes under More', people: 'People', tabs: 'Tabs on the phone, three at most', cameras: 'Cameras', doorbell: 'Doorbell', doorbell_button: 'Doorbell, if Elstar doesn\'t find it', doorbell_camera: 'Camera to show when it rings', recordings: 'Folder with recordings', room_tiles: 'Number of room tiles', area_order: 'Rooms to show first, in this order', hide_areas: 'Rooms to hide', outdoor_areas: 'Outdoor areas: their lights don\'t count for "Lights on" and "All lights off"', hide: 'Entities to hide', hide_header: 'Start in kiosk mode: menu and sidebar hidden (needs Kiosk Mode)', kiosk_entity: 'Share the kiosk switch between devices through this helper', car: 'Electric car', car_battery: 'Battery of the car', car_range: 'Range', car_power: 'Power of the charger', car_plug: 'Plugged in', car_mode: 'Charging mode', car_target: 'Charge to', car_departure: 'Departure', car_start: 'Start of charging', car_end: 'End of charging', car_waiting: 'Plan waits for new prices', car_refresh: 'Button or script that refreshes the car', animations: 'Animations' },
    nl: { group_bar: 'Menubalk', group_rooms: 'Ruimtes', group_energy: 'Energie', group_plan: 'Agenda en taken', group_cams: 'Camera\'s en deurbel', group_screen: 'Weergave en kioskmodus', name: 'Naam', weather_entity: 'Weer', indoor_entity: 'Binnentemperatuur', power_entity: 'Vermogen van het net nu', solar_entity: 'Vermogen van de zonnepanelen nu', battery_entity: 'Vermogen van de batterij nu', price_entity: 'Stroomprijs', calendars: 'Agenda\'s', todo: 'Takenlijsten', todo_order: 'Volgorde van takenlijsten', modes: 'Schakelaars die als modus onder Meer staan', people: 'Mensen', tabs: 'Tabs op de telefoon, hoogstens drie', cameras: 'Camera\'s', doorbell: 'Deurbel', doorbell_button: 'Deurbel, als Elstar die niet vindt', doorbell_camera: 'Camera die je ziet bij aanbellen', recordings: 'Map met opnames', room_tiles: 'Aantal kamertegels', area_order: 'Ruimtes die vooraan staan, in deze volgorde', hide_areas: 'Ruimtes verbergen', outdoor_areas: 'Buiten: deze lampen tellen niet mee bij "Lampen aan" en "Alle lampen uit"', hide: 'Entiteiten verbergen', hide_header: 'Starten in kioskmodus: menu en zijbalk verborgen (vraagt Kiosk Mode)', kiosk_entity: 'Kioskschakelaar delen tussen apparaten via deze helper', car: 'Elektrische auto', car_battery: 'Accu van de auto', car_range: 'Bereik', car_power: 'Vermogen van de laadpaal', car_plug: 'Aangesloten', car_mode: 'Laadmodus', car_target: 'Laden tot', car_departure: 'Vertrek', car_start: 'Begin van het laden', car_end: 'Einde van het laden', car_waiting: 'Plan wacht op nieuwe prijzen', car_refresh: 'Knop of script dat de auto ververst', animations: 'Animaties' },
    de: { group_bar: 'Tableiste', group_rooms: 'Räume', group_energy: 'Energie', group_plan: 'Kalender und Aufgaben', group_cams: 'Kameras und Türklingel', group_screen: 'Anzeige und Kioskmodus', name: 'Name', weather_entity: 'Wetter', indoor_entity: 'Innentemperatur', power_entity: 'Leistung aus dem Netz jetzt', solar_entity: 'Solarleistung jetzt', battery_entity: 'Batterieleistung jetzt', price_entity: 'Strompreis', calendars: 'Kalender', todo: 'Aufgabenlisten', todo_order: 'Reihenfolge der Aufgabenlisten', modes: 'Schalter, die unter Mehr als Modus erscheinen', people: 'Personen', tabs: 'Tabs auf dem Telefon, höchstens drei', cameras: 'Kameras', doorbell: 'Türklingel', doorbell_button: 'Türklingel, falls Elstar sie nicht findet', doorbell_camera: 'Kamera, die beim Klingeln erscheint', recordings: 'Ordner mit Aufnahmen', room_tiles: 'Anzahl der Raumkacheln', area_order: 'Räume, die zuerst kommen, in dieser Reihenfolge', hide_areas: 'Räume ausblenden', outdoor_areas: 'Außenbereiche: Ihre Lampen zählen nicht bei "Lampen an" und "Alle Lampen aus"', hide: 'Entitäten ausblenden', hide_header: 'Im Kioskmodus starten: Menü und Seitenleiste ausgeblendet (braucht Kiosk Mode)', kiosk_entity: 'Kioskschalter über diesen Helfer zwischen Geräten teilen', car: 'Elektroauto', car_battery: 'Akku des Autos', car_range: 'Reichweite', car_power: 'Leistung der Wallbox', car_plug: 'Angeschlossen', car_mode: 'Lademodus', car_target: 'Laden bis', car_departure: 'Abfahrt', car_start: 'Beginn des Ladens', car_end: 'Ende des Ladens', car_waiting: 'Plan wartet auf neue Preise', car_refresh: 'Taste oder Skript, das das Auto aktualisiert', animations: 'Animationen' },
  };
  const HELP = {
    en: { tabs: 'Between Home and More, which always stay. Anything not in the bar is a row under More.', tabs_over: 'Three tabs fit between Home and More. Until you remove the rest, only the first three show.', recordings: 'A folder in My media with a folder for every camera, such as eufy_home_security. The Cameras view then has a row Recordings. The name of a clip has to start with its date and time: 2027-01-31_18-05-00.', todo_order: 'In the list’s own order a new task of Home Assistant goes to the bottom, and you drag tasks to where you want them. Lists without due dates always keep their own order.' },
    nl: { tabs: 'Tussen Thuis en Meer, die altijd blijven staan. Wat niet in de balk staat, is een rij onder Meer.', tabs_over: 'Er passen drie tabs tussen Thuis en Meer. Zolang je de rest niet weghaalt, zie je alleen de eerste drie.', recordings: 'Een map in Mijn media met een map per camera, zoals eufy_home_security. Onder Camera’s staat dan een rij Opnames. De naam van een filmpje moet beginnen met de datum en tijd: 2027-01-31_18-05-00.', todo_order: 'In de volgorde van de lijst zelf komt een nieuwe taak van Home Assistant onderaan, en sleep je taken naar de plek die je wilt. Lijsten zonder einddatums houden altijd hun eigen volgorde.' },
    de: { tabs: 'Zwischen Zuhause und Mehr, die immer bleiben. Was nicht in der Leiste steht, ist eine Zeile unter Mehr.', tabs_over: 'Zwischen Zuhause und Mehr passen drei Tabs. Solange du die übrigen nicht entfernst, siehst du nur die ersten drei.', recordings: 'Ein Ordner in Meine Medien mit einem Ordner je Kamera, zum Beispiel eufy_home_security. Unter Kameras steht dann eine Zeile Aufnahmen. Der Name eines Clips muss mit Datum und Uhrzeit beginnen: 2027-01-31_18-05-00.', todo_order: 'In der Reihenfolge der Liste selbst steht eine neue Aufgabe von Home Assistant unten, und du ziehst Aufgaben an die gewünschte Stelle. Listen ohne Fälligkeit behalten immer ihre eigene Reihenfolge.' },
  };
  class Editor extends HTMLElement {
    setConfig(config) { this._config = config; this._draw(); }
    set hass(hass) { this._hass = hass; this._draw(); }
    _draw() {
      if (!this._hass || !this._config) return;
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          e.stopPropagation();
          const next = { ...this._config, ...e.detail.value };
          for (const k of Object.keys(next)) if (next[k] === '' || next[k] == null || (k !== 'tabs' && Array.isArray(next[k]) && !next[k].length)) delete next[k];
          for (const k of ['car', 'doorbell']) {
            if (!next[k]) continue;
            next[k] = Object.fromEntries(Object.entries(next[k]).filter(([, x]) => x));
            if (!Object.keys(next[k]).length) delete next[k];
          }
          if (String(next.tabs) === String(TABS)) delete next.tabs;
          if (next.animations === true) delete next.animations;
          if (next.todo_order === 'due') delete next.todo_order;
          this._config = next;
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: next }, bubbles: true, composed: true }));
        });
        this.append(this._form);
      }
      const lang = (this._hass.locale?.language || 'en').split('-')[0], L = LABEL[lang] || LABEL.en, H = HELP[lang] || HELP.en, T = TEXT[lang] || TEXT.en;
      const own = ownViews(this._config, this._hass.user), picked = [].concat(this._config.tabs || []);
      const names = { ...Object.fromEntries(own.map((x) => [x.path, String(x.title || x.path)])), ...Object.fromEntries(TABS.map((k) => [k, T[k]])), ...([].concat(this._config.cameras || []).length || (picked.includes('cameras') && !own.some((x) => x.path === 'cameras')) ? { cameras: T.cameras } : {}), ...(this._config.car?.battery || this._config.car?.power || picked.includes('car') ? { car: T.car.name } : {}) };
      const options = Object.entries(names).map(([value, label]) => ({ value, label })), sign = JSON.stringify(options);
      if (sign !== this._sign) { this._sign = sign; const choices = { tabs: options, todo_order: Object.entries(T.order).map(([value, label]) => ({ value, label })) }; const fill = (x) => (choices[x.name] ? { ...x, selector: { select: { ...x.selector.select, options: choices[x.name] } } } : x.schema ? { ...x, schema: x.schema.map(fill) } : x); this._schema = FORM.filter((x) => !this.wide || x.name !== 'group_bar').map(fill); } // the version for large screens has no tab bar
      Object.assign(this._form, { hass: this._hass, data: { animations: true, tabs: TABS, todo_order: 'due', ...this._config }, schema: this._schema, computeLabel: (s) => L[s.k || s.name] || s.name, computeHelper: (s) => (s.name === 'tabs' && picked.length > 3 ? H.tabs_over : H[s.name]) });
    }
  }
  const define = (tag, cls) => { if (!customElements.get(tag)) customElements.define(tag, cls); };
  if (!customElements.get(`${ID}-strategy-editor`)) { startHold(); startMotion(); startActions(); startSidebar(); startPanel(); startKeys(); }
  define(`${ID}-glass`, Glass);
  define(`${ID}-bell`, Bell);
  define(`${ID}-camera`, Camera);
  define(`${ID}-live`, Live);
  define(`${ID}-recordings`, Recordings);
  define(`${ID}-agenda`, Agenda);
  define(`${ID}-time`, Time);
  define(`${ID}-foot`, Foot);
  define(`${ID}-side`, Side);
  define(`${ID}-strategy-editor`, Editor);

  // Home Assistant keeps one default dashboard per user, the same on every device. So the first one picks the version that fits the screen.
  const WIDE = matchMedia('(min-width: 1000px)');
  window.customStrategies = window.customStrategies || [];
  for (const [type, name, isWide, icon, description] of [
    [ID, NAME, () => WIDE.matches, 'mdi:home-variant', 'Glass-style dashboard that fills itself from your areas. Shows the phone or the large version, whichever fits your screen.'],
    [`${ID}-mobile`, `${NAME} Mobile`, () => false, 'mdi:cellphone', 'Always the version for phones, such as an iPhone.'],
    [`${ID}-desktop`, `${NAME} Desktop`, () => true, 'mdi:monitor', 'Always the version with a sidebar for large screens, such as a Mac.'],
  ]) {
    define(`ll-strategy-dashboard-${type}`, class extends HTMLElement {
      static async generate(config, hass) { return generate(config, hass, isWide()); }
      static async getConfigElement() { return Object.assign(document.createElement(`${ID}-strategy-editor`), { wide: type === `${ID}-desktop` }); }
      static getCreateSuggestions() { return { title: NAME, icon }; }
      static get registryDependencies() { return ['entities', 'devices', 'areas', 'floors']; }
    });
    window.customStrategies.push({ type, strategyType: 'dashboard', name, description, documentationURL: DOCS });
  }
  // A tablet that is turned or a window that is resized gets the other version, but never while someone is editing.
  WIDE.addEventListener('change', () => {
    const root = dashboardRoot(), l = root?.lovelace;
    if (l && !l.editMode && l.rawConfig?.strategy?.type === `custom:${ID}`) root.dispatchEvent(new CustomEvent('config-refresh', { bubbles: true, composed: true }));
  });
  console.info(`%c ${NAME} dashboard ${VERSION} `, 'background:#0A84FF;color:#fff;border-radius:6px');
})();
