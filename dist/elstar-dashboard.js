/**
 * Elstar dashboard for Home Assistant
 * Two dashboard strategies that build a glass-style dashboard from your own areas:
 *   custom:elstar-mobile   one column, floating tab bar
 *   custom:elstar-desktop  sidebar, up to four columns
 *
 * No build step: this file is the source. MIT licence, see LICENSE.
 * Needs button-card and Bubble Card. Colours come from the Elstar theme, with built-in fallbacks.
 */
(() => {
  'use strict';

  const VERSION = '0.1.0';
  const NAME = 'Elstar';
  const ID = 'elstar';
  const DOCS = 'https://github.com/Mrtnvw/elstar-dashboard';

  // ---------------------------------------------------------------- texts
  const TEXT = {
    en: {
      home: 'Home', lights: 'Lights', climate: 'Climate', energy: 'Energy', more: 'More', overview: 'Overview',
      night: 'Good night', morning: 'Good morning', afternoon: 'Good afternoon', evening: 'Good evening',
      outside: 'outside', at_home: 'Home', away: 'Away', inside: 'Inside', lights_on: 'Lights on', open: 'Open',
      power: 'Power', returning: 'Returning', unknown: 'Unknown', rooms: 'Rooms', light_on: 'light on', light_off: 'light off',
      ok: 'All good', ok_sub: 'Nothing needs your attention', alerts: 'alerts', offline: 'offline', maintenance: 'Maintenance',
      low_battery: 'low battery', low_batteries: 'low batteries', open_one: 'is open', open_many: 'doors or windows open',
      status: 'Status', safety: 'Safety', openings: 'Doors and windows', batteries: 'Low batteries', none: 'Nothing here',
      heating: 'heating', cooling: 'cooling', idle: 'idle', off: 'off', target: 'target', scenes: 'Scenes', covers: 'Covers',
      devices: 'Devices', media: 'Media', sensors: 'Sensors', views: 'Views', people: 'People', settings: 'Settings',
      automations: 'Automations', updates: 'Updates', updates_none: 'Everything is up to date', updates_n: 'updates available',
      update_1: 'update available', about: 'About', now: 'Now', sunrise: 'sunrise', sunset: 'sunset', closed: 'closed',
      temperature: 'Temperature', humidity: 'Humidity', on: 'on', room_temps: 'Temperature per room', turn_off_all: 'All lights off',
      turn_off_confirm: 'Turn off every light in the house?', no_lights: 'No lights found in your areas.',
      missing: 'This dashboard needs one more thing',
      missing_text: 'Install these dashboard cards from Settings > Marketplace (HACS on older versions) and reload the page:',
      empty: 'No areas with devices found', empty_text: 'Create areas under Settings > Areas and assign your devices to them. This dashboard then fills itself.',
      weather: { 'clear-night': 'clear', cloudy: 'cloudy', fog: 'fog', hail: 'hail', lightning: 'thunder', 'lightning-rainy': 'thunder', partlycloudy: 'partly cloudy', pouring: 'heavy rain', rainy: 'rain', snowy: 'snow', 'snowy-rainy': 'sleet', sunny: 'sunny', windy: 'windy', 'windy-variant': 'windy', exceptional: 'unusual weather' },
    },
    nl: {
      home: 'Thuis', lights: 'Licht', climate: 'Klimaat', energy: 'Energie', more: 'Meer', overview: 'Overzicht',
      night: 'Goedenacht', morning: 'Goedemorgen', afternoon: 'Goedemiddag', evening: 'Goedenavond',
      outside: 'buiten', at_home: 'Thuis', away: 'Weg', inside: 'Binnen', lights_on: 'Lampen aan', open: 'Open',
      power: 'Stroom', returning: 'Terug', unknown: 'Onbekend', rooms: 'Ruimtes', light_on: 'licht aan', light_off: 'licht uit',
      ok: 'Alles in orde', ok_sub: 'Niets vraagt je aandacht', alerts: 'meldingen', offline: 'offline', maintenance: 'Onderhoud',
      low_battery: 'lege batterij', low_batteries: 'lege batterijen', open_one: 'staat open', open_many: 'deuren of ramen open',
      status: 'Status', safety: 'Veiligheid', openings: 'Deuren en ramen', batteries: 'Lege batterijen', none: 'Niets te melden',
      heating: 'verwarmt', cooling: 'koelt', idle: 'in rust', off: 'uit', target: 'doel', scenes: 'Scènes', covers: 'Raambekleding',
      devices: 'Apparaten', media: 'Media', sensors: 'Sensoren', views: 'Weergaven', people: 'Mensen', settings: 'Instellingen',
      automations: 'Automatiseringen', updates: 'Updates', updates_none: 'Alles is bijgewerkt', updates_n: 'updates beschikbaar',
      update_1: 'update beschikbaar', about: 'Over', now: 'Nu', sunrise: 'zon op', sunset: 'zon onder', closed: 'dicht',
      temperature: 'Temperatuur', humidity: 'Luchtvochtigheid', on: 'aan', room_temps: 'Temperatuur per ruimte', turn_off_all: 'Alle lampen uit',
      turn_off_confirm: 'Alle lampen in huis uitzetten?', no_lights: 'Geen lampen gevonden in je ruimtes.',
      missing: 'Dit dashboard heeft nog iets nodig',
      missing_text: 'Installeer deze dashboardkaarten via Instellingen > Marketplace (HACS op oudere versies) en ververs de pagina:',
      empty: 'Geen ruimtes met apparaten gevonden', empty_text: 'Maak ruimtes aan onder Instellingen > Ruimtes en wijs je apparaten toe. Dit dashboard vult zich dan vanzelf.',
      weather: { 'clear-night': 'helder', cloudy: 'bewolkt', fog: 'mist', hail: 'hagel', lightning: 'onweer', 'lightning-rainy': 'onweer', partlycloudy: 'half bewolkt', pouring: 'zware regen', rainy: 'regen', snowy: 'sneeuw', 'snowy-rainy': 'natte sneeuw', sunny: 'zonnig', windy: 'winderig', 'windy-variant': 'winderig', exceptional: 'bijzonder weer' },
    },
  };

  // ---------------------------------------------------------------- colours
  // Fallbacks keep the dashboard readable when the theme is not installed.
  const COLOR = { amber: '#FF9F0A', orange: '#E07800', red: '#FF3B30', green: '#28A745', blue: '#007AFF', teal: '#0E8FA8', purple: '#9A3CC9', indigo: '#5856D6', pink: '#E8336B', grey: '#7A7A7F', chev: '#AEAEB2', 'switch-off': '#DCDCE0', 'tab-off': '#76767B' };
  const v = (n) => `var(--th-${n}, ${COLOR[n]})`;
  const CARD = 'var(--ha-card-background, var(--card-background-color))';
  const CELL = 'var(--th-cell, var(--card-background-color))';
  const mix = (c, p) => `color-mix(in srgb, ${c} ${p}%, transparent)`;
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
.unit{font-size:17px;font-weight:600;color:var(--secondary-text-color)}
.lbl{font-size:13px;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
.cap{font-size:13px;font-weight:600;letter-spacing:.4px;text-transform:uppercase;color:var(--secondary-text-color)}
.maint{font-size:13px;line-height:18px;color:var(--secondary-text-color);margin:10px 0 0 46px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#container>div{min-width:0}
@media (prefers-reduced-transparency:reduce),(prefers-contrast:more){ha-card[style*="blur("]{background:${CARD}!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}}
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
    const num = (x, d) => new Intl.NumberFormat(loc, { minimumFractionDigits: d, maximumFractionDigits: d }).format(x);
    const deg = (x) => num(x, 1) + '°';
    const watt = (x) => (Math.abs(x) < 1000 ? [num(x, 0), 'W'] : [num(x / 1000, 1), 'kW']);
    const pw = (e) => { const x = n(e); return x === undefined ? undefined : a(e, 'unit_of_measurement') === 'kW' ? x * 1000 : x; };
    const cap = (t) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : t);
    const day = (d, o) => cap(new Intl.DateTimeFormat(loc, o || { weekday: 'short', day: 'numeric', month: 'short' }).format(d));
    const tf = hass && hass.locale && hass.locale.time_format;
    const hm = (d) => new Intl.DateTimeFormat(loc, { hour: 'numeric', minute: '2-digit', ...(tf === '12' ? { hour12: true } : tf === '24' ? { hourCycle: 'h23' } : {}) }).format(d);
    const C = {};
    for (const k of ['amber', 'orange', 'red', 'green', 'blue', 'teal', 'purple', 'indigo', 'pink', 'grey']) C[k] = `var(--th-${k}, ${COLORS[k]})`;
    const ic = (i, c) => `<div class="ic" style="background:color-mix(in srgb, ${c} 18%, transparent)"><ha-icon icon="${esc(i)}" style="color:${c}"></ha-icon></div>`;
    const chev = '<ha-icon class="chev" icon="mdi:chevron-right"></ha-icon>';
    // Text arguments are escaped here; pass plain text.
    const row = (i, c, nm, sb, vl, nav) => `<div class="row">${ic(i, c)}<div class="tx"><div class="nm">${esc(nm)}</div>${sb ? `<div class="sb">${esc(sb)}</div>` : ''}</div>${vl ? `<div class="vl">${esc(vl)}</div>` : ''}${nav ? chev : ''}</div>`;
    const name = (e) => a(e, 'friendly_name') || e;
    const pic = (e, size) => { const p = a(e, 'entity_picture'); return p ? `<img src="${esc(p)}" alt="" style="width:${size}px;height:${size}px;border-radius:50%;object-fit:cover;display:block">` : `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${C.indigo};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:600">${esc(name(e)[0])}</div>`; };
    return { s, a, ok, n, on, esc, num, deg, watt, pw, cap, day, hm, C, ic, chev, row, name, pic };
  };

  // Turns a function into a button-card JS template. The function only sees its arguments.
  const js = (fn, data = {}) => `[[[ return (${fn.toString()})(variables.h, ${JSON.stringify(data).replace(/\]\]\]/g, ']] ]')}, states, entity); ]]]`;

  const plainCard = { background: 'none', '-webkit-backdrop-filter': 'none', 'backdrop-filter': 'none', border: 'none', 'box-shadow': 'none' };
  const templates = (desktop, motion) => ({
    th: {
      [ID]: motion, // marks our own cards for the motion part below
      show_name: false, show_icon: false, show_state: false, show_label: false,
      tap_action: { action: 'none' }, hold_action: { action: 'none' }, double_tap_action: { action: 'none' },
      variables: { h: `[[[ const COLORS=${JSON.stringify(COLOR)}; return (${HELPERS.toString()})(states, hass); ]]]` },
      extra_styles: CSS,
      styles: {
        card: css({
          padding: '14px 16px 14px 10px', position: 'relative', overflow: 'hidden', 'text-align': 'left',
          background: desktop ? `color-mix(in srgb, ${CARD} var(--th-glass, 74%), transparent)` : mix(CARD, 74),
          '-webkit-backdrop-filter': desktop ? 'blur(28px) saturate(170%)' : 'blur(20px) saturate(180%)',
          'backdrop-filter': desktop ? 'blur(28px) saturate(170%)' : 'blur(20px) saturate(180%)',
          'border-radius': '20px', border: `0.5px solid rgba(255,255,255,${desktop ? '.22' : '.28'})`,
          'box-shadow': desktop ? 'inset 0 1px 0 rgba(255,255,255,.35), 0 10px 30px rgba(0,0,0,.14)' : 'inset 0 1px 0 rgba(255,255,255,.22), 0 6px 20px rgba(0,0,0,.08)',
        }),
        grid: css({ 'grid-template-areas': '"c"', 'grid-template-columns': '1fr', 'grid-template-rows': 'auto', 'justify-items': 'stretch', 'text-align': 'left' }),
        custom_fields: { c: css({ 'justify-self': 'stretch', width: '100%', 'text-align': 'left' }) },
      },
    },
    thp: { template: 'th', styles: { card: css({ ...plainCard, background: mix(CELL, 78) }) } },
    th_plain: { template: 'th', styles: { card: css({ ...plainCard, padding: '0 4px', overflow: 'visible' }) } },
    th_wall: { template: 'th_plain', styles: { card: css({ '--primary-text-color': '#fff', '--secondary-text-color': 'rgba(255,255,255,.82)', 'text-shadow': '0 1px 14px rgba(0,0,0,.28)' }) } },
    th_cell: { template: 'th', styles: { card: css({ ...plainCard, 'border-radius': '0', padding: '13px 16px 13px 10px' }) } },
    th_cell_sep: { template: 'th_cell', extra_styles: `${CSS}\nha-card::before{content:'';position:absolute;top:0;left:56px;right:0;height:0.5px;background:var(--divider-color)}` },
    th_pill: {
      show_name: true, show_icon: false, show_state: false, show_label: false, hold_action: { action: 'none' },
      styles: { card: css({ height: '44px', padding: '0 14px', 'border-radius': '22px', background: mix(CELL, 78), 'box-shadow': 'none', border: 'none' }), name: css({ 'font-size': '15px', 'font-weight': '600' }) },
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
  const group = (rows, template = 'th') => ({
    type: 'custom:button-card', template, grid_options: { columns: 'full' },
    styles: {
      card: css({ padding: '0' }),
      grid: css({ 'grid-template-areas': rows.map((_, i) => `"r${i}"`).join(' '), 'grid-template-columns': '1fr', 'grid-template-rows': rows.map(() => 'auto').join(' ') }),
      custom_fields: Object.fromEntries(rows.map((_, i) => [`r${i}`, css({ width: '100%' })])),
    },
    custom_fields: Object.fromEntries(rows.map((r, i) => [`r${i}`, { card: { type: 'custom:button-card', template: i ? 'th_cell_sep' : 'th_cell', ...r } }])),
  });
  const rowOf = (fn, data, watch, tap) => ({ custom_fields: { c: js(fn, data) }, triggers_update: watch, ...(tap ? { tap_action: tap } : {}) });

  // ---------------------------------------------------------------- reading the home
  const OPENING = ['door', 'window', 'garage_door', 'opening'];
  const DANGER = ['smoke', 'gas', 'carbon_monoxide', 'moisture', 'safety'];

  function readHome(hass, cfg) {
    const hide = new Set([].concat(cfg.hide || []));
    const hideAreas = new Set([].concat(cfg.hide_areas || []));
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
        id: x.area_id, name: x.name, icon: x.icon || 'mdi:sofa-outline', floor: x.floor_id, hash: `${ID}-${x.area_id}`,
        lights, members: all.filter((id) => members.has(id)), climate,
        temp: x.temperature_entity_id || sensor('temperature') || climate[0],
        hum: x.humidity_entity_id || sensor('humidity'), co2: sensor('carbon_dioxide'),
        covers: dom(e, 'cover'), fans: dom(e, 'fan'), media: dom(e, 'media_player'), scenes: dom(e, 'scene'),
        switches: dom(e, 'switch'), locks: dom(e, 'lock'), openings: dom(e, 'binary_sensor').filter((id) => OPENING.includes(dc(id))),
      };
    }).filter((x) => x.lights.length || x.temp || x.climate.length || x.covers.length || x.fans.length || x.media.length || x.switches.length || x.locks.length || x.openings.length);

    const order = cfg.area_order || [];
    const floor = (x) => hass.floors?.[x.floor]?.level ?? 0;
    const rank = (x) => { const i = order.indexOf(x.id); return i < 0 ? 999 : i; };
    areas.sort((p, q) => rank(p) - rank(q) || floor(p) - floor(q) || p.name.localeCompare(q.name));

    const weather = cfg.weather_entity || dom(ids, 'weather')[0];
    return {
      areas, weather, lights: areas.flatMap((x) => x.lights), climate: areas.flatMap((x) => x.climate),
      people: cfg.people || dom(ids, 'person'),
      danger: dom(visible, 'binary_sensor').filter((id) => DANGER.includes(dc(id))),
      openings: dom(visible, 'binary_sensor').filter((id) => OPENING.includes(dc(id))),
      batteries: ids.filter((id) => id.startsWith('sensor.') && dc(id) === 'battery'),
      updates: dom(ids, 'update'), automations: dom(ids, 'automation'),
      inside: cfg.indoor_entity || areas.find((x) => x.climate.length)?.climate[0] || areas.find((x) => x.temp)?.temp,
    };
  }

  // ---------------------------------------------------------------- cards on the home view
  const greeting = (home, t, wall) => btn(wall ? 'th_wall' : 'th_plain', (h, d) => {
    const now = new Date(), u = now.getHours();
    const g = u < 6 ? d.t.night : u < 12 ? d.t.morning : u < 18 ? d.t.afternoon : d.t.evening;
    const temp = parseFloat(h.a(d.w, 'temperature'));
    const sub = [h.day(now), d.t.weather[h.s(d.w)], isNaN(temp) ? '' : `${h.deg(temp)} ${d.t.outside}`].filter(Boolean).join(' · ');
    return `<div style="font-size:34px;font-weight:700;letter-spacing:-0.4px;line-height:40px;color:var(--primary-text-color)">${g}</div><div class="sb" style="font-size:15px;line-height:20px;margin-top:2px">${h.esc(sub)}</div>`;
  }, { w: home.weather, t: { night: t.night, morning: t.morning, afternoon: t.afternoon, evening: t.evening, outside: t.outside, weather: t.weather } },
  { ...card({ padding: '8px 4px 10px 6px' }), triggers_update: [home.weather].filter(Boolean), update_timer: '60s' });

  const people = (home, t) => btn('th', (h, d) => {
    const small = d.p.length > 2, size = small ? 32 : 40;
    const out = d.p.map((e) => {
      const st = h.s(e), at = st === 'home', lab = at ? d.home : st === 'not_home' ? d.away : h.ok(e) ? h.cap(st) : d.unknown;
      return `<div style="display:flex;align-items:center;gap:${small ? 8 : 10}px;flex:1 1 0;min-width:0"><div style="position:relative;flex:0 0 ${size}px">${h.pic(e, size)}<div style="position:absolute;right:-1px;bottom:-1px;width:12px;height:12px;border-radius:50%;background:${at ? h.C.green : h.C.grey};border:2px solid var(--ha-card-background,var(--card-background-color))"></div></div><div class="tx"><div class="nm">${h.esc(h.name(e).split(' ')[0])}</div><div class="sb">${h.esc(lab)}</div></div></div>`;
    });
    return `<div style="display:flex;gap:12px;align-items:center">${out.join('<div style="width:1px;height:32px;background:var(--divider-color);flex:0 0 1px"></div>')}</div>`;
  }, { p: home.people.slice(0, 4), home: t.at_home, away: t.away, unknown: t.unknown }, { ...card({ padding: '14px 16px' }), triggers_update: home.people });

  const figure = (fn, data, watch, tap) => btn('th', fn, data, {
    ...card({ height: '106px', padding: '14px 6px', 'box-sizing': 'border-box' }), triggers_update: watch, tap_action: tap, grid_options: { columns: 4 },
  });
  const FIG = (h, d, states) => {
    let icon, color, value, unit = '', label = d.label, tint = '';
    if (d.kind === 'power') {
      icon = 'mdi:lightning-bolt'; color = h.C.blue;
      const w = h.pw(d.e);
      if (w === undefined) value = '–'; else { [value, unit] = h.watt(Math.abs(w)); if (w < 0) { label = d.back; tint = h.C.green; } }
      if (d.price && h.ok(d.price)) label = `${w < 0 ? `${d.back} · ` : ''}${h.num(h.n(d.price), 2)} ${h.a(d.price, 'unit_of_measurement') || ''}`;
    } else if (d.kind === 'temp') {
      icon = 'mdi:thermometer'; color = h.C.teal;
      const x = d.e.startsWith('climate.') ? parseFloat(h.a(d.e, 'current_temperature')) : h.n(d.e);
      value = x === undefined || isNaN(x) ? '–' : h.num(x, 1); unit = '°';
    } else {
      const k = d.list.filter((e) => states[e] && states[e].state === 'on').length;
      value = String(k);
      if (d.kind === 'lights') { icon = 'mdi:lightbulb'; color = k ? h.C.amber : h.C.grey; } else { icon = k ? 'mdi:door-open' : 'mdi:door-closed'; color = k ? h.C.orange : h.C.grey; }
    }
    return `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center"><ha-icon icon="${icon}" style="--mdc-icon-size:20px;color:${color};display:flex"></ha-icon><div style="font-size:22px;font-weight:600;letter-spacing:-0.3px;line-height:26px;color:var(--primary-text-color);white-space:nowrap">${h.esc(value)}<span class="unit"> ${unit}</span></div><div class="lbl"${tint ? ` style="color:${tint}"` : ''}>${h.esc(label)}</div></div>`;
  };
  const figures = (home, cfg, t, has) => {
    const out = [];
    if (cfg.power_entity) out.push(figure(FIG, { kind: 'power', e: cfg.power_entity, price: cfg.price_entity, label: t.power, back: t.returning }, [cfg.power_entity, cfg.price_entity].filter(Boolean), has.energy ? go('energy') : { action: 'more-info', entity: cfg.power_entity }));
    if (home.inside) out.push(figure(FIG, { kind: 'temp', e: home.inside, label: t.inside }, [home.inside], has.climate ? go('climate') : { action: 'more-info', entity: home.inside }));
    if (home.lights.length) out.push(figure(FIG, { kind: 'lights', list: home.lights, label: t.lights_on }, home.lights, go('lights')));
    if (out.length < 3 && home.openings.length) out.push(figure(FIG, { kind: 'open', list: home.openings, label: t.open }, home.openings, pop(`${ID}-status`)));
    const w = 12 / Math.max(out.length, 1);
    return out.map((c) => ({ ...c, grid_options: { columns: w } }));
  };

  const status = (home, t) => btn('th', (h, d) => {
    const top = [];
    for (const e of d.danger) if (h.on(e)) top.push(h.row(h.a(e, 'device_class') === 'moisture' ? 'mdi:water-alert' : 'mdi:alert', h.C.red, h.name(e), '', '', !top.length));
    const open = d.openings.filter((e) => h.on(e));
    if (open.length) top.push(h.row('mdi:door-open', h.C.orange, open.length === 1 ? `${h.name(open[0])} ${d.t.open_one}` : `${open.length} ${d.t.open_many}`, open.length > 1 ? open.map(h.name).join(', ') : '', '', !top.length));
    const off = d.danger.filter((e) => ['unavailable', 'unknown'].includes(h.s(e)));
    if (off.length) top.push(h.row('mdi:shield-alert-outline', h.C.orange, off.map(h.name).join(', '), d.t.offline, '', !top.length));
    if (!top.length) top.push(h.row('mdi:check-circle', h.C.green, d.t.ok, d.t.ok_sub, '', true));
    const low = d.batteries.filter((e) => h.n(e, 100) < d.low).length;
    return top.join('<div style="height:10px"></div>') + (low ? `<div class="maint"><b>${d.t.maintenance}</b> · ${low} ${low === 1 ? d.t.low_battery : d.t.low_batteries}</div>` : '');
  }, { danger: home.danger, openings: home.openings, batteries: home.batteries, low: 20, t: { ok: t.ok, ok_sub: t.ok_sub, open_one: t.open_one, open_many: t.open_many, offline: t.offline, maintenance: t.maintenance, low_battery: t.low_battery, low_batteries: t.low_batteries } },
  { triggers_update: [...home.danger, ...home.openings, ...home.batteries], tap_action: pop(`${ID}-status`) });

  const heating = (home, t) => btn('th', (h, d) => {
    const doing = (...k) => d.c.filter(([e]) => h.ok(e) && h.s(e) !== 'off' && k.includes(h.a(e, 'hvac_action'))).map(([, nm]) => nm).join(', ');
    const hot = doing('heating', 'preheating'), cold = doing('cooling');
    const text = [hot && `${hot} ${d.t.heating}`, cold && `${cold} ${d.t.cooling}`].filter(Boolean).join(' · ');
    const head = h.row(cold && !hot ? 'mdi:snowflake' : 'mdi:radiator', hot ? h.C.orange : cold ? h.C.blue : h.C.grey, d.t.climate, text || h.cap(d.t.idle), '', true);
    const cells = d.c.slice(0, 3).map(([e, nm]) => {
      const cur = parseFloat(h.a(e, 'current_temperature')), set = parseFloat(h.a(e, 'temperature'));
      return `<div style="flex:1;min-width:0"><div class="sb">${h.esc(nm)}</div><div style="white-space:nowrap;font-size:15px;font-weight:600;color:var(--primary-text-color)">${isNaN(cur) ? '–' : h.deg(cur)}<span style="font-size:13px;font-weight:400;color:var(--secondary-text-color)"> / ${h.s(e) === 'off' || isNaN(set) ? d.t.off : h.deg(set)}</span></div></div>`;
    });
    return `${head}<div style="display:flex;gap:12px;margin:10px 0 0 46px">${cells.join('')}</div>`;
  }, { c: home.areas.flatMap((x) => x.climate.map((e) => [e, x.name])), t: { climate: t.climate, heating: t.heating, cooling: t.cooling, idle: t.idle, off: t.off } },
  { triggers_update: home.climate, tap_action: go('climate') });

  // ---------------------------------------------------------------- rooms
  const ROOM_SUB = (h, d, states) => {
    const temp = !d.temp ? NaN : d.temp.startsWith('climate.') ? parseFloat(h.a(d.temp, 'current_temperature')) : h.n(d.temp, NaN);
    const lit = d.lights.some((e) => states[e] && states[e].state === 'on');
    const sub = [isNaN(temp) ? '' : h.deg(temp), d.lights.length ? (lit ? d.on : d.off) : ''].filter(Boolean).join(' · ');
    return d.tile ? `<div class="nm" style="font-size:16px;font-weight:600">${h.esc(d.name)}</div><div class="sb">${h.esc(sub)}</div>` : h.row(d.icon, lit ? h.C.amber : h.C.grey, d.name, sub, '', true);
  };
  const roomData = (x, t, tile) => ({ name: x.name, icon: x.icon, temp: x.temp, lights: x.lights, on: t.light_on, off: t.light_off, tile });
  const watchRoom = (x) => [x.temp, ...x.lights, ...x.openings, ...x.climate].filter(Boolean);

  const roomTile = (x, t) => {
    const lit = (yes, no) => `[[[ return ${JSON.stringify(x.lights)}.some((e) => states[e] && states[e].state === 'on') ? '${yes}' : '${no}'; ]]]`;
    return {
      type: 'custom:button-card', template: 'th', triggers_update: watchRoom(x), tap_action: pop(x.hash), grid_options: { columns: 6 },
      styles: {
        card: css({ height: '126px', padding: '14px', background: lit(`color-mix(in srgb, ${v('amber')} var(--th-lit, 10%), ${CARD})`, CARD) }),
        grid: css({ 'grid-template-areas': '"btn bdg" "txt txt"', 'grid-template-columns': '44px 1fr', 'grid-template-rows': '1fr auto' }),
        custom_fields: { btn: css({ 'align-self': 'start' }), bdg: css({ 'justify-self': 'end', 'align-self': 'start' }), txt: css({ 'justify-self': 'stretch', 'text-align': 'left' }) },
      },
      custom_fields: {
        btn: {
          card: {
            type: 'custom:button-card', icon: x.icon, show_name: false, triggers_update: x.lights,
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
          if (d.open.some((e) => h.on(e))) b.push(['mdi:door-open', h.C.orange]);
          if (d.climate.some((e) => h.s(e) !== 'off' && ['heating', 'preheating'].includes(h.a(e, 'hvac_action')))) b.push(['mdi:fire', h.C.orange]);
          return `<div style="display:flex;gap:4px">${b.map(([i, c]) => `<span style="display:inline-flex;align-items:center;height:20px;border-radius:10px;padding:0 7px;color:${c};background:color-mix(in srgb, ${c} 18%, transparent)"><ha-icon icon="${i}" style="--mdc-icon-size:13px;display:flex"></ha-icon></span>`).join('')}</div>`;
        }, { open: x.openings, climate: x.climate }),
        txt: js(ROOM_SUB, roomData(x, t, true)),
      },
    };
  };

  const rooms = (home, cfg, t, wall) => {
    const n = Number.isInteger(cfg.room_tiles) ? cfg.room_tiles : 4;
    const withLight = home.areas.filter((x) => x.lights.length);
    let tiles = withLight.slice(0, n);
    if (tiles.length % 2 && home.areas.length > tiles.length && tiles.length > 1) tiles = tiles.slice(0, -1);
    const rest = home.areas.filter((x) => !tiles.includes(x));
    if (!home.areas.length) return [btn('thp', (h, d) => h.row('mdi:floor-plan', h.C.blue, d.a, '', '', false) + `<div class="sb" style="white-space:normal;margin:4px 0 0 46px">${h.esc(d.b)}</div>`, { a: t.empty, b: t.empty_text })];
    return [caption(t.rooms, wall), ...tiles.map((x) => roomTile(x, t)),
      ...(rest.length ? [group(rest.map((x) => rowOf(ROOM_SUB, roomData(x, t, false), watchRoom(x), pop(x.hash))))] : [])];
  };

  // ---------------------------------------------------------------- pop-ups
  const popup = (hash, title, sub, cards, desktop) => ({
    type: 'custom:bubble-card', card_type: 'pop-up', hash: `#${hash}`, name: title, show_header: false,
    width_desktop: desktop ? '620px' : '540px', bg_opacity: desktop ? '55' : '74', bg_blur: desktop ? '18' : '22',
    // Native tiles inside the pop-up take their colour and corners from these variables; no card-mod needed.
    styles: `.bubble-pop-up, .bubble-pop-up-background { border-radius: 38px 38px 0 0 !important; }
.bubble-pop-up-container { padding-bottom: ${desktop ? 28 : 130}px !important; --ha-card-background: ${mix(CELL, 78)}; --ha-card-border-radius: 20px; --ha-card-border-width: 0px; --ha-card-box-shadow: none; --ha-card-features-border-radius: 10px; }`,
    cards: [{
      type: 'custom:button-card', template: 'th_plain', triggers_update: sub.watch,
      styles: { card: css({ padding: '4px 4px 4px 8px' }), grid: css({ 'grid-template-areas': '"c x"', 'grid-template-columns': '1fr 44px', 'align-items': 'start' }) },
      custom_fields: {
        c: js((h, d) => {
          const val = (e) => (e.startsWith('climate.') ? parseFloat(h.a(e, 'current_temperature')) : h.n(e, NaN));
          const s = [d.temp && !isNaN(val(d.temp)) ? h.deg(val(d.temp)) : '', d.hum && h.ok(d.hum) ? `${h.num(h.n(d.hum), 0)}%` : ''].filter(Boolean).join(' · ');
          return `<div style="font-size:28px;font-weight:700;letter-spacing:-0.4px;line-height:34px;color:var(--primary-text-color)">${h.esc(d.title)}</div>${s ? `<div class="sb" style="font-size:15px;margin-top:2px">${s}</div>` : ''}`;
        }, { title, ...sub.data }),
        x: {
          card: {
            type: 'custom:button-card', icon: 'mdi:close', show_name: false, hold_action: { action: 'none' },
            tap_action: { action: 'navigate', navigation_path: '[[[ return location.pathname; ]]]' },
            styles: { card: css({ width: '44px', height: '44px', 'border-radius': '50%', padding: '0', background: 'var(--secondary-background-color)', 'box-shadow': 'none', border: 'none' }), icon: css({ width: '18px', color: 'var(--secondary-text-color)' }) },
          },
        },
      },
    }, ...cards],
  });

  const tile = (entity, more = {}) => ({ type: 'tile', entity, grid_options: { columns: 'full' }, ...more });
  const pair = (list) => (list.length ? [{ type: 'grid', columns: 2, square: false, cards: list, grid_options: { columns: 'full' } }] : []);

  const roomPopup = (hass, x, t, desktop) => {
    const cap = (k) => caption(t[k]);
    // "Kitchen ceiling" in the kitchen becomes "Ceiling".
    const short = (id) => { const f = hass.states[id]?.attributes.friendly_name || id, p = f.toLowerCase().startsWith(`${x.name.toLowerCase()} `) ? f.slice(x.name.length + 1) : f; return p.charAt(0).toUpperCase() + p.slice(1); };
    const dim = (id) => (hass.states[id].attributes.supported_color_modes || []).some((m) => m !== 'onoff');
    const light = (id) => tile(id, { name: short(id), color: 'amber', tap_action: { action: 'toggle' }, icon_tap_action: { action: 'toggle' }, ...(dim(id) ? { features: [{ type: 'light-brightness' }], features_position: 'bottom' } : {}) });
    const cards = [];
    if (x.scenes.length) {
      cards.push(cap('scenes'), ...pair(x.scenes.map((id) => ({ type: 'custom:button-card', template: 'th_pill', name: short(id), entity: id, tap_action: { action: 'perform-action', perform_action: 'scene.turn_on', target: { entity_id: id } } }))));
    }
    if (x.climate.length) cards.push(cap('climate'), ...x.climate.map((id) => tile(id, { name: short(id), features: [{ type: 'target-temperature' }] })));
    if (x.lights.length) cards.push(cap('lights'), ...x.lights.map(light), ...pair(x.members.map((id) => ({ ...tile(id, { name: short(id), color: 'amber', tap_action: { action: 'toggle' } }), grid_options: undefined }))));
    if (x.covers.length) cards.push(cap('covers'), ...x.covers.map((id) => tile(id, { name: short(id), features: [{ type: 'cover-open-close' }] })));
    if (x.media.length) cards.push(cap('media'), ...x.media.map((id) => tile(id, { name: short(id), features: [{ type: 'media-player-playback' }] })));
    const dev = [...x.fans, ...x.locks, ...x.switches];
    if (dev.length) cards.push(cap('devices'), ...pair(dev.map((id) => ({ type: 'tile', entity: id, name: short(id), ...(id.startsWith('lock.') ? {} : { tap_action: { action: 'toggle' } }) }))));
    const sens = [...x.openings.map((e) => ({ e, k: 'open' })), ...(x.co2 ? [{ e: x.co2, k: 'co2' }] : [])];
    if (sens.length) {
      cards.push(cap('sensors'), group(sens.map(({ e, k }) => rowOf((h, d) => (d.k === 'co2'
        ? h.row('mdi:molecule-co2', h.n(d.e, 0) > 1200 ? h.C.orange : h.C.grey, 'CO₂', '', h.ok(d.e) ? `${h.num(h.n(d.e), 0)} ppm` : '–', false)
        : h.row(h.on(d.e) ? 'mdi:door-open' : 'mdi:door-closed', h.on(d.e) ? h.C.orange : h.C.grey, d.nm, '', h.ok(d.e) ? (h.on(d.e) ? d.o : d.c) : d.u, false)),
      { e, k, nm: short(e), o: t.open.toLowerCase(), c: t.closed, u: t.unknown }, [e], { action: 'more-info', entity: e })), 'thp'));
    }
    return popup(x.hash, x.name, { data: { temp: x.temp, hum: x.hum }, watch: [x.temp, x.hum].filter(Boolean) }, cards, desktop);
  };

  const LIST = (h, d, states) => {
    let L = d.list.filter((e) => states[e]);
    if (d.k === 'battery') L = L.filter((e) => h.n(e, 100) < d.low).sort((p, q) => h.n(p) - h.n(q));
    if (!L.length) return h.row('mdi:check', h.C.green, d.none, '', '', false);
    return L.map((e) => {
      const on = h.on(e), ok = h.ok(e);
      const r = d.k === 'battery' ? h.row('mdi:battery-alert-variant-outline', h.C.orange, h.name(e), '', `${h.num(h.n(e), 0)}%`, false)
        : h.row(d.k === 'danger' ? (on ? 'mdi:alert' : 'mdi:shield-check-outline') : on ? 'mdi:door-open' : 'mdi:door-closed', !ok ? h.C.grey : on ? (d.k === 'danger' ? h.C.red : h.C.orange) : d.k === 'danger' ? h.C.green : h.C.grey, h.name(e), '', !ok ? d.off : d.k === 'danger' ? (on ? '!' : 'OK') : on ? d.o : d.c, false);
      return `<div style="padding:6px 0">${r}</div>`;
    }).join('');
  };
  const statusPopup = (home, t, desktop) => {
    const list = (k, ids, title) => (ids.length ? [caption(title), btn('thp', LIST, { k, list: ids, low: 20, none: t.none, off: t.offline, o: t.open.toLowerCase(), c: t.closed }, { triggers_update: ids })] : []);
    return popup(`${ID}-status`, t.status, { data: {}, watch: [] }, [...list('danger', home.danger, t.safety), ...list('open', home.openings, t.openings), ...list('battery', home.batteries, t.batteries)], desktop);
  };

  // ---------------------------------------------------------------- navigation
  const VIEW_ICON = { home: ['mdi:home', 'blue'], lights: ['mdi:lightbulb', 'amber'], climate: ['mdi:thermometer', 'orange'], energy: ['mdi:lightning-bolt', 'amber'], more: ['mdi:dots-grid', 'grey'] };

  // The highlight of the current view hides through this variable while the gliding one is on its way.
  const pill = (c) => ({ background: `var(--${ID}-pill, ${c})`, transition: 'none' });
  const NO_RIPPLE = 'ha-ripple{display:none}';

  const tabbar = (keys, current, t) => ({
    type: 'custom:button-card', template: 'th', [`${ID}_bar`]: { cell: 't', keys }, grid_options: { columns: 'full' },
    styles: {
      card: css({
        position: 'fixed', left: '50%', transform: 'translateX(-50%)', 'z-index': '9', bottom: 'calc(env(safe-area-inset-bottom, 0px) * 0.6 + 8px)',
        width: 'min(calc(100vw - 24px), 516px)', 'border-radius': '999px', padding: '6px', background: mix(CARD, 58),
        '-webkit-backdrop-filter': 'blur(16px) saturate(190%)', 'backdrop-filter': 'blur(16px) saturate(190%)', border: '0.5px solid rgba(255,255,255,.35)',
        'box-shadow': 'inset 0 1px 0 rgba(255,255,255,.45), inset 0 -0.5px 0 rgba(255,255,255,.12), 0 8px 28px rgba(0,0,0,.16)',
      }),
      grid: css({ 'grid-template-areas': `"${keys.map((_, i) => `t${i}`).join(' ')}"`, 'grid-template-columns': `repeat(${keys.length}, 1fr)` }),
    },
    custom_fields: Object.fromEntries(keys.map((k, i) => {
      const c = k === current ? v('blue') : v('tab-off');
      return [`t${i}`, { card: {
        type: 'custom:button-card', name: t[k], icon: VIEW_ICON[k][0], show_state: false, layout: 'vertical', tap_action: go(k), hold_action: { action: 'none' }, extra_styles: NO_RIPPLE,
        styles: {
          card: css({ 'box-shadow': 'none', border: 'none', ...pill(k === current ? mix('var(--primary-text-color)', 9) : 'none'), 'border-radius': '999px', padding: '5px 0' }),
          icon: css({ width: '26px', color: c }), name: css({ 'font-size': '10px', 'font-weight': '600', color: c, 'margin-top': '2px' }),
        },
      } }];
    })),
  });

  const SMALLCAP = 'font-size:11px;font-weight:600;letter-spacing:.5px;text-transform:uppercase;color:var(--secondary-text-color);padding:16px 10px 4px';
  const sidebar = (home, keys, current, t, title) => {
    const line = (icon, color, label, active, tap) => ({ card: {
      type: 'custom:button-card', template: 'th_cell', tap_action: tap, extra_styles: `${CSS}${NO_RIPPLE}`,
      styles: { card: css({ padding: '10px', 'border-radius': '10px', ...pill(active ? mix(v('blue'), 16) : 'none') }) },
      custom_fields: { c: js((h, d) => `<div class="row" style="gap:11px"><ha-icon icon="${d.icon}" style="--mdc-icon-size:20px;color:${d.color};display:flex;flex:0 0 22px"></ha-icon><div class="nm" style="flex:1;font-weight:${d.active ? 600 : 500}">${h.esc(d.label)}</div></div>`, { icon, color, label, active }) },
    } });
    const wide = css({ width: '100%', 'text-align': 'left', 'justify-self': 'stretch', 'min-width': '0' });
    const fields = {
      c: js((h, d) => {
        const now = new Date(), T = parseFloat(h.a(d.w, 'temperature')), up = h.s('sun.sun') === 'above_horizon';
        const sun = new Date(h.a('sun.sun', up ? 'next_setting' : 'next_rising'));
        const wt = [isNaN(T) ? '' : `${h.deg(T)} ${d.outside}`, d.weather[h.s(d.w)]].filter(Boolean).join(' · ');
        return `<div style="padding:2px 6px 0 10px"><div style="display:flex;align-items:center;gap:9px;margin-bottom:14px"><div style="width:28px;height:28px;border-radius:8px;background:linear-gradient(160deg,#64D2FF,#0A84FF);display:flex;align-items:center;justify-content:center"><ha-icon icon="mdi:home" style="--mdc-icon-size:17px;color:#fff;display:flex"></ha-icon></div><div class="nm" style="font-weight:600">${h.esc(d.title)}</div></div><div style="font-size:54px;font-weight:700;letter-spacing:-1.6px;line-height:58px;color:var(--primary-text-color);font-variant-numeric:tabular-nums">${h.hm(now)}</div><div class="sb" style="font-size:15px">${h.day(now, { weekday: 'long', day: 'numeric', month: 'long' })}</div><div class="sb" style="margin-top:10px">${h.esc(wt)}</div>${isNaN(sun) ? '' : `<div class="sb">${h.cap(up ? d.sunset : d.sunrise)} ${h.hm(sun)}</div>`}</div><div style="${d.cap}">${d.views}</div>`;
      }, { w: home.weather, title, outside: t.outside, weather: t.weather, sunset: t.sunset, sunrise: t.sunrise, views: t.views, cap: SMALLCAP }),
    };
    keys.forEach((k, i) => { fields[`n${i}`] = line(VIEW_ICON[k][0], v(VIEW_ICON[k][1]), k === 'home' ? t.overview : t[k], k === current, go(k)); });
    if (home.people.length) {
      fields.p = js((h, d) => `<div style="${d.cap}">${d.people}</div>${d.p.map((e) => {
        const st = h.s(e), at = st === 'home';
        return `<div class="row" style="padding:5px 10px;gap:11px;box-sizing:border-box"><div style="position:relative;flex:0 0 28px;font-size:13px">${h.pic(e, 28)}<div style="position:absolute;right:-2px;bottom:-2px;width:10px;height:10px;border-radius:50%;background:${at ? h.C.green : h.C.grey};box-shadow:0 0 0 2px var(--ha-card-background,var(--card-background-color))"></div></div><div class="nm" style="flex:1">${h.esc(h.name(e).split(' ')[0])}</div><div class="vl" style="font-size:13px">${h.esc(at ? d.home : st === 'not_home' ? d.away : h.ok(e) ? h.cap(st) : d.unknown)}</div></div>`;
      }).join('')}`, { p: home.people, people: t.people, home: t.at_home, away: t.away, unknown: t.unknown, cap: SMALLCAP });
    }
    fields.l0 = line('mdi:cog-outline', v('grey'), t.settings, false, { action: 'navigate', navigation_path: '/config/dashboard' });
    const ks = Object.keys(fields);
    return {
      type: 'custom:button-card', template: 'th', [`${ID}_bar`]: { cell: 'n', keys }, grid_options: { columns: 'full' }, triggers_update: [home.weather, 'sun.sun', ...home.people].filter(Boolean), update_timer: '15s',
      styles: { card: css({ padding: '14px 8px 10px' }), grid: css({ 'grid-template-areas': ks.map((k) => `"${k}"`).join(' '), 'grid-template-columns': '1fr', 'row-gap': '2px' }), custom_fields: Object.fromEntries(ks.map((k) => [k, wide])) },
      custom_fields: fields,
    };
  };

  const nowCard = (home, t) => btn('th', (h, d) => {
    const w = h.s(d.w), T = parseFloat(h.a(d.w, 'temperature')), F = parseFloat(h.a(d.w, 'apparent_temperature'));
    const icon = { 'clear-night': 'night', partlycloudy: 'partly-cloudy', exceptional: 'cloudy' }[w] || (d.weather[w] ? w : 'cloudy');
    const wind = parseFloat(h.a(d.w, 'wind_speed'));
    const chip = (i, x) => `<div style="display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border-radius:15px;background:rgba(255,255,255,.17);box-shadow:inset 0 1px 0 rgba(255,255,255,.35),inset 0 0 0 .5px rgba(255,255,255,.18);color:#fff;font-size:13px;font-weight:600;white-space:nowrap"><ha-icon icon="${i}" style="--mdc-icon-size:16px;display:flex"></ha-icon>${h.esc(x)}</div>`;
    const inside = !d.i ? NaN : d.i.startsWith('climate.') ? parseFloat(h.a(d.i, 'current_temperature')) : h.n(d.i, NaN);
    const chips = [isNaN(inside) ? '' : chip('mdi:home-thermometer-outline', `${h.deg(inside)} ${d.inside}`), isNaN(wind) ? '' : chip('mdi:weather-windy', `${h.num(wind, 0)} ${h.a(d.w, 'wind_speed_unit') || ''}`)].join('');
    return `<div style="display:flex;gap:12px;align-items:flex-start"><div style="flex:1;min-width:0"><div style="font-size:12px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;color:rgba(255,255,255,.75)">${d.now}</div><div style="font-size:30px;font-weight:700;letter-spacing:-.6px;line-height:36px;color:#fff;margin-top:6px;white-space:normal">${h.esc(h.cap(d.weather[w] || d.unknown))}</div><div style="font-size:15px;line-height:21px;color:rgba(255,255,255,.85);margin-top:4px">${isNaN(T) ? '' : `${h.deg(T)} ${d.outside}`}</div></div><ha-icon icon="mdi:weather-${icon}" style="--mdc-icon-size:64px;color:#fff;display:flex"></ha-icon></div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:18px">${chips}</div>`;
  }, { w: home.weather, i: home.inside, weather: t.weather, now: t.now, unknown: t.unknown, outside: t.outside, inside: t.inside.toLowerCase() }, {
    triggers_update: [home.weather, home.inside, 'sun.sun'].filter(Boolean),
    ...card({
      padding: '20px',
      background: js((h, d) => {
        const e = parseFloat(h.a('sun.sun', 'elevation'));
        const G = isNaN(e) ? ['#3A4A8C', '#6A5ACD'] : e > 15 ? ['#1F6FD6', '#3AA5DC'] : e > 3 ? ['#3C66CF', '#C97B3C'] : e > -4 ? ['#2E3A78', '#C9506E'] : e > -10 ? ['#141E46', '#46508F'] : ['#05081A', '#1F2A5C'];
        const grey = ['cloudy', 'fog', 'rainy', 'pouring', 'snowy', 'snowy-rainy', 'hail', 'lightning', 'lightning-rainy', 'exceptional'].includes(h.s(d.w));
        return `${grey ? 'linear-gradient(rgba(64,74,96,.45),rgba(64,74,96,.45)),' : ''}linear-gradient(150deg,${G[0]} 0%,${G[1]} 100%)`;
      }, { w: home.weather }),
    }),
  });

  // ---------------------------------------------------------------- content per view: a list of columns
  const content = {
    home: (c) => {
      const extra = [].concat(c.cfg.extra_cards || []);
      const head = [greeting(c.home, c.t, c.desktop), ...(c.desktop ? (c.home.weather ? [nowCard(c.home, c.t)] : []) : c.home.people.length ? [people(c.home, c.t)] : []), ...figures(c.home, c.cfg, c.t, c.has), status(c.home, c.t)];
      const mid = [...(c.home.climate.length ? [heating(c.home, c.t)] : []), ...extra];
      const last = rooms(c.home, c.cfg, c.t, c.desktop);
      return mid.length ? [head, mid, last] : [head, last];
    },
    lights: (c) => {
      const lit = c.home.areas.filter((x) => x.lights.length);
      if (!lit.length) return [[btn('th', (h, d) => h.row('mdi:lightbulb-off', h.C.grey, d.x, '', '', false), { x: c.t.no_lights })]];
      const cols = c.desktop ? [[], [], []] : [[]];
      cols[0].push(title(c, 'lights'), group([rowOf((h, d, states) => { const k = d.l.filter((e) => states[e] && states[e].state === 'on').length; return h.row('mdi:lightbulb-group-off', k ? h.C.amber : h.C.grey, d.x, '', `${k} ${d.on}`, false); }, { l: c.home.lights, x: c.t.turn_off_all, on: c.t.on }, c.home.lights, { action: 'perform-action', perform_action: 'light.turn_off', target: { entity_id: c.home.lights }, confirmation: { text: c.t.turn_off_confirm } })]));
      lit.forEach((x, i) => {
        const nm = (id) => { const f = c.hass.states[id].attributes.friendly_name || id; return f.toLowerCase().startsWith(`${x.name.toLowerCase()} `) ? h1(f.slice(x.name.length + 1)) : f; };
        cols[i % cols.length].push(caption(x.name, c.desktop), ...x.lights.map((id) => tile(id, { name: nm(id), color: 'amber', tap_action: { action: 'toggle' }, icon_tap_action: { action: 'toggle' }, grid_options: { columns: x.lights.length > 1 ? 6 : 'full' } })));
      });
      return cols.filter((x) => x.length);
    },
    climate: (c) => {
      const a = [title(c, 'climate'), ...c.home.areas.flatMap((x) => x.climate.map((id) => tile(id, { name: x.name, features: [{ type: 'target-temperature' }] })))];
      const t = c.home.areas.filter((x) => x.temp);
      const b = t.length ? [caption(c.t.room_temps, c.desktop), group(t.map((x) => rowOf((h, d) => {
        const T = d.e.startsWith('climate.') ? parseFloat(h.a(d.e, 'current_temperature')) : h.n(d.e, NaN);
        return h.row(d.i, h.C.teal, d.n, d.h && h.ok(d.h) ? `${h.num(h.n(d.h), 0)}% ${d.w}` : '', isNaN(T) ? '–' : h.deg(T), false);
      }, { e: x.temp, h: x.hum, n: x.name, i: x.icon, w: c.t.humidity.toLowerCase() }, [x.temp, x.hum].filter(Boolean), { action: 'more-info', entity: x.temp })))] : [];
      return b.length ? [a, b] : [a];
    },
    energy: (c) => [
      [title(c, 'energy'), { type: 'energy-date-selection', grid_options: { columns: 'full' } }, { type: 'energy-distribution', link_dashboard: true, grid_options: { columns: 'full' } }],
      [{ type: 'energy-usage-graph', grid_options: { columns: 'full' } }, ...(c.has.devices ? [{ type: 'energy-devices-graph', grid_options: { columns: 'full' } }] : [])],
    ],
    more: (c) => [[title(c, 'more'), group([
      rowOf((h, d) => h.row('mdi:shield-check-outline', h.C.green, d.x, '', '', true), { x: c.t.status }, [], pop(`${ID}-status`)),
      rowOf((h, d) => { const k = d.l.filter((e) => h.on(e)).length; return h.row('mdi:update', k ? h.C.orange : h.C.grey, d.t.updates, k ? `${k} ${k === 1 ? d.t.update_1 : d.t.updates_n}` : d.t.updates_none, '', true); }, { l: c.home.updates, t: { updates: c.t.updates, updates_none: c.t.updates_none, updates_n: c.t.updates_n, update_1: c.t.update_1 } }, c.home.updates, { action: 'navigate', navigation_path: '/config/updates' }),
      rowOf((h, d) => h.row('mdi:robot-outline', h.C.blue, d.x, '', String(d.n), true), { x: c.t.automations, n: c.home.automations.length }, [], { action: 'navigate', navigation_path: '/config/automation/dashboard' }),
      rowOf((h, d) => h.row('mdi:cog-outline', h.C.grey, d.x, '', '', true), { x: c.t.settings }, [], { action: 'navigate', navigation_path: '/config/dashboard' }),
      rowOf((h, d) => h.row('mdi:information-outline', h.C.grey, d.n, '', d.v, true), { n: `${c.t.about} ${NAME}`, v: VERSION }, [], { action: 'url', url_path: DOCS }),
    ])]],
  };
  const h1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const title = (c, k) => btn(c.desktop ? 'th_wall' : 'th_plain', (h, d) => `<div style="font-size:34px;font-weight:700;letter-spacing:-0.4px;line-height:40px;color:var(--primary-text-color)">${h.esc(d.x)}</div>`, { x: c.t[k] }, card({ padding: '8px 4px 10px 6px' }));

  // ---------------------------------------------------------------- views
  const WALL_M = `linear-gradient(${mix('var(--primary-background-color)', 64)}, ${mix('var(--primary-background-color)', 64)}), radial-gradient(60% 45% at 10% 6%, #5E8BFF 0%, transparent 70%), radial-gradient(55% 40% at 92% 22%, #B76BE0 0%, transparent 70%), radial-gradient(70% 50% at 50% 100%, #FF8E6E 0%, transparent 70%), var(--primary-background-color)`;
  const WALL_D = 'radial-gradient(60% 70% at 12% 8%, #5E8BFF 0%, transparent 70%), radial-gradient(55% 60% at 88% 12%, #B76BE0 0%, transparent 70%), radial-gradient(70% 70% at 60% 105%, #FF8E6E 0%, transparent 70%), linear-gradient(160deg, #1E2A6E 0%, #4A2470 100%)';
  const query = (q) => [{ condition: 'screen', media_query: q }];
  const spacer = { type: 'custom:button-card', template: 'th_plain', grid_options: { columns: 'full' }, ...card({ height: '90px' }) };

  function buildView(key, c) {
    const cols = content[key](c);
    const pops = [...(key === 'home' ? c.home.areas.map((x) => roomPopup(c.hass, x, c.t, c.desktop)) : []), ...(key === 'home' || key === 'more' ? [statusPopup(c.home, c.t, c.desktop)] : [])];
    const base = { title: key === 'home' ? c.name : c.t[key], path: key, icon: VIEW_ICON[key][0], type: 'sections', ...(c.theme ? { theme: c.theme } : {}) };
    const sec = (cards, extra = {}) => ({ type: 'grid', cards, ...extra });
    if (!c.desktop) return { ...base, max_columns: 1, background: c.cfg.background || WALL_M, sections: [sec([...cols.flat(), spacer, tabbar(c.keys, key, c.t)]), ...(pops.length ? [sec(pops)] : [])] };
    // Home Assistant lays sections out in rows, so each width gets its own set of columns next to the sidebar.
    const merge = (n) => { const out = Array.from({ length: Math.min(n, cols.length) }, () => []); cols.forEach((x, i) => out[Math.min(i, out.length - 1)].push(...x)); return out; };
    const set = (n, q) => merge(n).map((x) => sec(x, { visibility: query(q) }));
    return { ...base, max_columns: 4, dense_section_placement: true, background: c.cfg.background || WALL_D,
      sections: [sec([sidebar(c.home, c.keys, key, c.t, c.name)]), ...set(3, '(min-width: 1720px)'), ...set(2, '(min-width: 1360px) and (max-width: 1719px)'), ...set(1, '(max-width: 1359px)'), ...(pops.length ? [sec(pops)] : [])] };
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
    const viewNow = (bar) => location.pathname.split('/')[2] || bars(bar).keys[0];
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
        d.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path pathLength="1" d="M5 12.5l4.6 4.6L19 7.6"/></svg>';
        app().shadowRoot.append(d);
        move(d, [{ transform: 'scale(.3)', opacity: 0 }, { transform: 'scale(1.1)', opacity: 1 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'ease-out' });
        move(d.querySelector('path'), [{ strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDasharray: '1 1', strokeDashoffset: 0 }], { duration: 300, delay: 140, easing: 'ease-out', fill: 'backwards' });
        setTimeout(() => { d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: 'forwards' }).onfinish = () => d.remove(); }, 1200);
        return true;
      });
    }

    let down = null;
    const isLamp = (el) => /light\.turn_/.test(act(el).perform_action || '');
    addEventListener('pointerdown', guard((e) => {
      down = null;
      const cards = cardsIn(e.composedPath());
      if (e.button || !ours(cards)) return;
      down = { x: e.clientX, y: e.clientY, t: Date.now() };
      if (opens(cards[0])) dip(cards[0], 0.97);
      else if (cards.length > 1 && isLamp(cards[0]) && !act(cards[0]).confirmation) dip(cards[0], 0.9);
    }), { capture: true, passive: true });
    // pointerup, not click: button-card stops the click on touch screens.
    addEventListener('pointerup', guard((e) => {
      if (!down || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 10 || Date.now() - down.t > 450) return;
      const path = e.composedPath(), cards = cardsIn(path);
      if (!ours(cards)) return;
      const hash = opens(cards[0]), id = cards[0].parentElement?.id || '', bar = bars(cards[1]);
      if (hash) grow(cards, hash);
      else if (bar && id.startsWith(bar.cell) && bar.keys[Number(id.slice(bar.cell.length))]) travel(cards[1], id, path);
      else if (isLamp(cards[0])) (act(cards[0]).confirmation ? tick : lamp)(cards);
    }), true);
  }

  // ---------------------------------------------------------------- strategies
  const NEEDS = [['button-card', 'button-card', 'custom-cards/button-card'], ['bubble-card', 'Bubble Card', 'Clooos/Bubble-Card']];
  async function missing() {
    const wait = (el) => Promise.race([customElements.whenDefined(el).then(() => true), new Promise((r) => setTimeout(() => r(false), 5000))]);
    const ok = await Promise.all(NEEDS.map(([el]) => wait(el)));
    return NEEDS.filter((_, i) => !ok[i]);
  }

  async function generate(config, hass, desktop) {
    const cfg = config || {};
    const t = TEXT[(cfg.language || hass.locale?.language || hass.language || 'en').split('-')[0]] || TEXT.en;
    const lack = await missing();
    if (lack.length) {
      const text = `## ${t.missing}\n\n${t.missing_text}\n\n${lack.map(([, n, r]) => `- [${n}](https://my.home-assistant.io/redirect/hacs_repository/?owner=${r.split('/')[0]}&repository=${r.split('/')[1]}&category=plugin)`).join('\n')}`;
      return { views: [{ title: NAME, cards: [{ type: 'markdown', content: text }] }] };
    }
    let prefs = null;
    try { prefs = await hass.callWS({ type: 'energy/get_prefs' }); } catch (_) { /* energy is not set up */ }
    const home = readHome(hass, cfg);
    const has = { climate: home.climate.length > 0 || home.areas.some((x) => x.temp), energy: cfg.energy !== false && !!prefs?.energy_sources?.length, devices: !!prefs?.device_consumption?.length };
    const keys = ['home', ...(home.lights.length ? ['lights'] : []), ...(has.climate ? ['climate'] : []), ...(has.energy ? ['energy'] : []), 'more'];
    const c = { cfg, hass, home, has, keys, t, desktop, name: cfg.name || t.home, theme: hass.themes?.themes?.[NAME] ? NAME : undefined };
    return { title: c.name, ...(cfg.hide_header ? { kiosk_mode: { hide_header: true, ...(desktop ? {} : { hide_sidebar: true }) } } : {}), button_card_templates: templates(desktop, cfg.animations !== false), views: [...keys.map((k) => buildView(k, c)), ...[].concat(cfg.extra_views || [])] };
  }

  // ---------------------------------------------------------------- settings form
  const FORM = [
    { name: 'name', selector: { text: {} } },
    { name: 'weather_entity', selector: { entity: { filter: { domain: 'weather' } } } },
    { name: 'indoor_entity', selector: { entity: { filter: [{ domain: 'climate' }, { domain: 'sensor', device_class: 'temperature' }] } } },
    { name: 'power_entity', selector: { entity: { filter: { domain: 'sensor', device_class: 'power' } } } },
    { name: 'price_entity', selector: { entity: { filter: { domain: 'sensor' } } } },
    { name: 'people', selector: { entity: { multiple: true, filter: { domain: 'person' } } } },
    { name: 'room_tiles', selector: { number: { min: 0, max: 12, mode: 'box' } } },
    { name: 'area_order', selector: { area: { multiple: true } } },
    { name: 'hide_areas', selector: { area: { multiple: true } } },
    { name: 'hide', selector: { entity: { multiple: true } } },
    { name: 'hide_header', selector: { boolean: {} } },
    { name: 'animations', default: true, selector: { boolean: {} } },
  ];
  const LABEL = {
    en: { name: 'Name', weather_entity: 'Weather', indoor_entity: 'Indoor temperature', power_entity: 'Current power use', price_entity: 'Electricity price', people: 'People', room_tiles: 'Number of room tiles', area_order: 'Rooms to show first, in this order', hide_areas: 'Rooms to hide', hide: 'Entities to hide', hide_header: 'Hide the Home Assistant header (needs Kiosk Mode)', animations: 'Animations' },
    nl: { name: 'Naam', weather_entity: 'Weer', indoor_entity: 'Binnentemperatuur', power_entity: 'Stroomverbruik nu', price_entity: 'Stroomprijs', people: 'Mensen', room_tiles: 'Aantal kamertegels', area_order: 'Ruimtes die vooraan staan, in deze volgorde', hide_areas: 'Ruimtes verbergen', hide: 'Entiteiten verbergen', hide_header: 'Balk van Home Assistant verbergen (vraagt Kiosk Mode)', animations: 'Animaties' },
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
          for (const k of Object.keys(next)) if (next[k] === '' || next[k] == null || (Array.isArray(next[k]) && !next[k].length)) delete next[k];
          if (next.animations === true) delete next.animations;
          this._config = next;
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: next }, bubbles: true, composed: true }));
        });
        this.append(this._form);
      }
      const L = LABEL[(this._hass.locale?.language || 'en').split('-')[0]] || LABEL.en;
      Object.assign(this._form, { hass: this._hass, data: { animations: true, ...this._config }, schema: FORM, computeLabel: (s) => L[s.name] || s.name });
    }
  }
  const define = (tag, cls) => { if (!customElements.get(tag)) customElements.define(tag, cls); };
  if (!customElements.get(`${ID}-strategy-editor`)) startMotion();
  define(`${ID}-strategy-editor`, Editor);

  for (const [kind, desktop, description] of [
    ['mobile', false, 'Glass-style dashboard for phones, such as an iPhone. Fills itself from your areas.'],
    ['desktop', true, 'Glass-style dashboard with a sidebar for large screens, such as a Mac. Fills itself from your areas.'],
  ]) {
    define(`ll-strategy-dashboard-${ID}-${kind}`, class extends HTMLElement {
      static async generate(config, hass) { return generate(config, hass, desktop); }
      static async getConfigElement() { return document.createElement(`${ID}-strategy-editor`); }
      static getCreateSuggestions() { return { title: NAME, icon: desktop ? 'mdi:monitor' : 'mdi:cellphone' }; }
      static get registryDependencies() { return ['entities', 'devices', 'areas', 'floors']; }
    });
    window.customStrategies = window.customStrategies || [];
    window.customStrategies.push({ type: `${ID}-${kind}`, strategyType: 'dashboard', name: `${NAME} ${kind === 'mobile' ? 'Mobile' : 'Desktop'}`, description, documentationURL: DOCS });
  }
  console.info(`%c ${NAME} dashboard ${VERSION} `, 'background:#0A84FF;color:#fff;border-radius:6px');
})();
