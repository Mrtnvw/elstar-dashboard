# Elstar dashboard

[![Open Elstar in de Marketplace van je Home Assistant](https://img.shields.io/badge/Marketplace-available-41BDF5)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=Mrtnvw&repository=elstar-dashboard&category=plugin) [![Nieuwste versie](https://img.shields.io/github/v/release/Mrtnvw/elstar-dashboard)](https://github.com/Mrtnvw/elstar-dashboard/releases/latest) [![Aantal downloads](https://img.shields.io/github/downloads/Mrtnvw/elstar-dashboard/total)](https://github.com/Mrtnvw/elstar-dashboard/releases)

[English](README.md) · **Nederlands**

<img src="images/elstar.webp" alt="Een bureau met Elstar op een beeldscherm en een telefoon, half in de avond en half overdag. Tekst: Elstar, een dashboard voor Home Assistant geïnspireerd op glas. Gemaakt voor telefoon en desktop">

Een dashboard voor Home Assistant in glasstijl. Het bouwt zichzelf op uit de ruimtes en apparaten die je al hebt, met een versie voor je telefoon en een voor een groot scherm.

[![Elstar installeren](images/installeren.svg)](#installeren)

Je opent vier links en voegt daarna het dashboard toe. Je hoeft geen code te schrijven.

- Elstar maakt de pagina's voor kamers, lampen, klimaat, energie en agenda op basis van je ruimtes. Je hoeft geen YAML te kopiëren en geen entiteiten op te zoeken.
- De kaarten tonen hoe het ervoor staat. Je tikt op een kaart voor de bediening.
- Tabs, pop-ups en schakelaars zijn geanimeerd, zoals in een app op je telefoon.
- Er is een lichte en een donkere versie, in het Engels, het Nederlands en het Duits.

Alle afbeeldingen tonen een verzonnen huis, met de Engelse versie. Het dashboard zelf volgt de taal van je Home Assistant.

**Op deze pagina:** [Installeren](#installeren) · [Voeg het dashboard toe](#voeg-het-dashboard-toe) · [Je startpagina](#maak-het-je-startpagina) · [Wat je nodig hebt](#wat-je-nodig-hebt) · [Wat het doet](#wat-het-doet) · [Wat je ziet](#wat-je-ziet) · [Beweging en aanraken](#beweging-en-aanraken) · [Naar je hand zetten](#zet-het-naar-je-hand) · [Stijlboek (Engels)](docs/style-guide.md) · [Updates](#updates) · [Vragen](#vragen)

## Installeren

Je hebt Home Assistant 2026.11 of nieuwer nodig. Elke link opent je eigen Home Assistant, in de Marketplace (in oudere versies heet die HACS). Kies daar **Installeren**. De eerste keer laat de Marketplace zien waar je op moet letten.

1. [button-card](https://my.home-assistant.io/redirect/hacs_repository/?owner=custom-cards&repository=button-card&category=plugin) (verplicht)
2. [Bubble Card](https://my.home-assistant.io/redirect/hacs_repository/?owner=Clooos&repository=Bubble-Card&category=plugin) (verplicht)
3. [Elstar theme](https://my.home-assistant.io/redirect/hacs_repository/?owner=Mrtnvw&repository=elstar-theme&category=theme)
4. [Elstar dashboard](https://my.home-assistant.io/redirect/hacs_repository/?owner=Mrtnvw&repository=elstar-dashboard&category=plugin)
5. Als je wilt, voor [precies wat je op de afbeeldingen ziet](#wat-je-nodig-hebt): [Plotly Graph Card](https://my.home-assistant.io/redirect/hacs_repository/?owner=dbuezas&repository=lovelace-plotly-graph-card&category=plugin), [Calendar Card Pro](https://my.home-assistant.io/redirect/hacs_repository/?owner=alexpfau&repository=calendar-card-pro&category=plugin), [Power Flow Card Plus](https://my.home-assistant.io/redirect/hacs_repository/?owner=flixlix&repository=power-flow-card-plus&category=plugin) en [Kiosk Mode](https://my.home-assistant.io/redirect/hacs_repository/?owner=NemesisRE&repository=kiosk-mode&category=plugin)

Daarna [voeg je het dashboard toe](#voeg-het-dashboard-toe).

## Voeg het dashboard toe

1. **Herlaad de pagina** na het installeren. Sluit op een telefoon de app en open hem opnieuw.
2. Ga naar **Instellingen > Dashboards** en kies **Dashboard toevoegen**.
3. Scrol naar **Community-dashboards**, kies **Elstar** en dan **Aanmaken**. Je vindt het in de zijbalk.

![Het venster Dashboard toevoegen in het Engels, met Elstar onder Community dashboards](images/add-dashboard.webp)

**Zie je dat kopje niet?** Het bestaat alleen als er een communitydashboard is geïnstalleerd. Controleer dus of Elstar dashboard is geïnstalleerd, en herlaad de pagina nog een keer.

Het dashboard gebruikt het Elstar-thema vanzelf zodra dat is geïnstalleerd. Je hoeft geen thema te kiezen in je profiel.

| Dashboard | Wat het toont |
|---|---|
| **Elstar** | de telefoonversie op een klein scherm, de grote versie vanaf 1000 px breed. Het wisselt als je een tablet draait |
| **Elstar Mobile** | altijd de telefoonversie |
| **Elstar Desktop** | altijd de grote versie |

## Maak het je startpagina

Zo opent Home Assistant met Elstar, op elk apparaat:

1. Open [je profiel](https://my.home-assistant.io/redirect/profile/), of klik op je naam onderaan de zijbalk.
2. Kies **Uiterlijk**.
3. Kies bij **Dashboard** voor **Elstar**.

Dit doe je één keer. Home Assistant bewaart deze keuze bij je account en niet bij het apparaat, dus ze geldt op je telefoon en op je computer. Het dashboard **Elstar** kiest op elk apparaat de juiste versie.

- **Voor iedereen thuis:** ga naar **Instellingen > Dashboards**, open het menu naast Elstar en kies **Stel in als standaard**. Dat geldt voor iedereen die zelf geen dashboard heeft gekozen.
- **Een apparaat dat altijd dezelfde versie moet tonen**, zoals een tablet aan de muur: geef het een eigen gebruiker en kies in dat profiel **Elstar Mobile** of **Elstar Desktop**.

## Wat je nodig hebt

Home Assistant 2026.11 of nieuwer, en deze onderdelen uit de Marketplace ervan (in oudere versies heet die HACS):

| Naam | | Wat het hier doet |
|---|---|---|
| [button-card](https://github.com/custom-cards/button-card) | **nodig**, versie 7 of nieuwer | tekent de kaarten |
| [Bubble Card](https://github.com/Clooos/Bubble-Card) | **nodig** | opent de pop-ups |
| [Elstar theme](https://github.com/Mrtnvw/elstar-theme) | aanbevolen | de juiste kleuren in licht en donker |
| [Plotly Graph Card](https://github.com/dbuezas/lovelace-plotly-graph-card) | mooier met | de grafieken van temperatuur en stroom |
| [Calendar Card Pro](https://github.com/alexpfau/calendar-card-pro) | mooier met | het scherm Agenda |
| [Power Flow Card Plus](https://github.com/flixlix/power-flow-card-plus) | mooier met | waar stroom vandaan komt en heen gaat |
| [Kiosk Mode](https://github.com/NemesisRE/kiosk-mode) | mooier met | verbergt het menu van Home Assistant |

Installeer ze allemaal om precies te krijgen wat je op de afbeeldingen ziet. Zonder de onderdelen met "mooier met" werkt Elstar ook: het gebruikt dan de grafiek en agenda van Home Assistant zelf, of laat dat deel weg. Voeg je er later een toe, dan wordt die vanzelf gebruikt.

De Marketplace installeert deze niet voor je. Ontbreekt er een die nodig is, dan zegt het dashboard welke, met een link.

## Wat het doet

Op de startpagina staat een statuskaart. Is er niets aan de hand, dan staat er één groene regel: "Alles in orde". Staat er een raam open, is een rookmelder offline of is een lekkagesensor nat, dan toont de kaart dat, met de ruimte erbij en het ernstigste bovenaan. Een garagedeur of poort telt pas mee als hij tien minuten openstaat. Batterijen die bijna leeg zijn staan eronder op een grijze regel. Beheerders zien ook een rij als er updates klaarstaan. Die toont de voortgang zolang er een wordt geïnstalleerd. Een timer, muziek of de zonnepanelen zie je als kleine chip zolang ze aanstaan.

Een sensor die offline is, staat er als offline en niet als "dicht" of "veilig". Is een agenda niet bereikbaar, dan zegt Elstar welke en toont het geen lege dag. Krijgt een schakelaar geen antwoord, dan gaat hij terug en lees je waarom, met een knop om het opnieuw te proberen.

De kleuren hebben een vaste betekenis: oranje is warmte of aandacht, amber is licht, blauw is kou of stroom, groen is goed en rood is gevaar. Gewone instellingen zijn grijs.

De telefoonversie is één kolom die je met je duim bedient. Draai je de telefoon op zijn kant, dan zie je op de meeste iPhones twee kolommen boven een lagere tabbalk. Een opengeklapte iPhone Duo en een tablet die je rechtop houdt hebben ook twee kolommen. De grote versie heeft een zijbalk met de klok, het weer en wie er thuis is, en daarnaast maximaal drie kolommen. Beide bestaan uit dezelfde onderdelen. Je voegt één dashboard toe, en dat toont de versie die bij het scherm past.

Het dashboard wordt opnieuw opgebouwd elke keer dat je het opent, dus een nieuwe lamp verschijnt vanzelf. Je instellingen staan in je eigen Home Assistant en een update overschrijft ze niet.

## Wat je ziet

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/hero-dark.webp">
  <img src="images/hero-light.webp" alt="Elstar Desktop op een groot scherm met Elstar Mobile ernaast">
</picture>

![Elstar Mobile in licht: thuis, een kamer, energie en klimaat](images/phone-light.webp)

| Scherm | Wat er staat |
|---|---|
| **Thuis** | Begroeting en weer, wie er thuis is, stroom, temperatuur en lampen, wat nu aanstaat, status, klimaat, vandaag en morgen in je agenda en je kamers |
| **Energie** | Waar je stroom op dit moment vandaan komt en heen gaat, de totalen van vandaag, wat het meeste gebruikt en een grafiek van de laatste 24 uur |
| **Klimaat** | Elke thermostaat, de temperatuur en luchtvochtigheid in de andere kamers en een grafiek |
| **Agenda** | De komende twee weken uit al je agenda's, en je takenlijsten, op einddatum of in de volgorde van de lijst zelf |
| **Meer** | Alle lampen, status, automatiseringen, je eigen modi zoals Vakantie, en onderhoud, met een directe weg naar de updates en de openstaande reparaties van Home Assistant, en een melding als er een herstart nodig is. Op **Thuis** staat dan ook een rij om te herstarten |

Een scherm dat niets te tonen heeft, wordt weggelaten. Zonder agenda is er dus geen tab Agenda.

Tik op een kamer om hem te openen. Je ziet de scènes, het klimaat, de ramen, lampen, gordijnen, media, apparaten en automatiseringen. De scène die je het laatst koos, blijft opgelicht.

Een kamer met een sensor voor CO₂ of fijnstof (PM2,5) laat zien of de lucht goed, redelijk of slecht is. De slechtste van de twee telt:

| | Goed | Redelijk | Slecht |
| --- | --- | --- | --- |
| CO₂ | tot en met 1000 ppm | tot en met 2000 ppm | boven 2000 ppm |
| PM2,5 | tot en met 12 µg/m³ | tot en met 35 µg/m³ | boven 35 µg/m³ |

Een ventilator of luchtreiniger staat er ook bij, met de snelheden en standen die hij heeft.

![Een kamer op een groot scherm](images/desktop-room.webp)

![Energie op een groot scherm in donker](images/desktop-energy.webp)

![Elstar Mobile in donker: thuis, een kamer, agenda en meer](images/phone-dark.webp)

![Iemand aan de deur, het scherm Camera's, een kamer met zijn camera en de opnames](images/phone-cameras.webp)

![Elstar Mobile op een open iPhone Duo en op een gekantelde iPhone](images/phone-wide.webp)

De camerabeelden zijn voor deze pagina gemaakt en tonen geen echt huis.

## Beweging en aanraken

![Van tab wisselen, een kamer openen, een schakelaar en vasthouden om te herstarten](images/motion.gif)

- Wissel je van tab, dan schuift het vlak naar de nieuwe tab terwijl het scherm wisselt.
- Een pop-up opent vanuit de kaart waarop je tikte.
- Een schakelaar beweegt zodra je tikt. Hij wacht niet tot de lamp antwoord geeft.
- Om een deur van het slot te halen of Home Assistant te herstarten houd je de knop 1,2 seconde vast. Laat je eerder los, dan gebeurt er niets. De deur weer op slot doen is één tik. Tijdens een herstart staat het dashboard even stil en kan het opnieuw laden.
- Na "Alle lampen uit" zie je een vinkje als alle lampen uit zijn, en niet eerder.
- Kleine knoppen hebben een groter aanraakvlak dan je ziet.
- Elke knop werkt ook met het toetsenbord: Tab om te verplaatsen, Enter of spatie om te drukken, Escape om een pop-up te sluiten. Een schermlezer leest de naam voor en wat de knop doet.
- Elk scherm heeft eigen achtergrondkleuren. Op een groot scherm volgt de weerkaart de zon, en als het regent zie je regen.

Heb je je apparaat ingesteld op minder beweging, minder doorzichtigheid of meer contrast, of gebruik je een contrastthema van Windows, dan volgt Elstar dat. Je kunt de animaties ook uitzetten in de instellingen.

Het [stijlboek](docs/style-guide.md) beschrijft elke kleur, maat en beweging (in het Engels).

## Het toont wat er in je ruimtes staat

Deel je apparaten in bij **Instellingen > Ruimtes, labels en zones**. Elke ruimte wordt een kamer.

- Noem een lamp "Keuken plafond" in de ruimte "Keuken", en je ziet "Plafond".
- Geef een ruimte een icoon, en de kamer gebruikt het.
- Verborgen entiteiten blijven verborgen.
- Energie komt uit het energiedashboard van Home Assistant, als je dat hebt ingesteld.
- Scènes, automatiseringen, thermostaten en sensoren staan in de ruimte waaraan ze zijn toegewezen.

De statuskaart let op rook-, gas-, koolmonoxide- en lekkagemelders, op deuren en ramen, op garagedeuren die open blijven staan, en op batterijen die onder 20% zijn of melden dat ze bijna leeg zijn. **Het is een weergave, geen alarm.** Blijf voor je veiligheid een echt alarm en meldingen gebruiken.

## Zet het naar je hand

Onder **Meer > Dashboard instellen** pas je het dashboard aan zonder code. Alles is optioneel.

| Instelling | Naam in YAML | Zonder keuze |
|---|---|---|
| Naam | `name` | Thuis |
| Weer | `weather_entity` | je eerste weerentiteit |
| Binnentemperatuur | `indoor_entity` | de eerste kamer met een thermostaat |
| Vermogen van het net nu | `power_entity` | uit het energiedashboard |
| Vermogen van de zonnepanelen nu | `solar_entity` | uit het energiedashboard, meerdere omvormers worden opgeteld |
| Vermogen van de batterij nu | `battery_entity` | uit het energiedashboard |
| Stroomprijs | `price_entity` | niet getoond |
| Agenda's | `calendars` | allemaal |
| Takenlijsten | `todo` | allemaal |
| Volgorde van takenlijsten: op einddatum (`due`) of volgorde van de lijst zelf (`own`) | `todo_order` | `due` |
| Schakelaars die als modus onder Meer staan | `modes` | geen |
| Mensen | `people` | iedereen met een gevolgd apparaat |
| Camera's | `cameras` | geen |
| Map met opnames | `recordings` | niet getoond, zie [hieronder](#livebeeld-en-opnames) |
| Deurbel | `doorbell` | vindt Elstar zelf, zie [hieronder](#deurbel) |
| Tabs op de telefoon, hoogstens drie | `tabs` | Energie, Klimaat en Agenda |
| Aantal kamertegels | `room_tiles` | 4 |
| Ruimtes die vooraan staan | `area_order` | op verdieping, dan op naam |
| Ruimtes verbergen | `hide_areas` | geen |
| Buiten: deze lampen tellen niet mee bij "Lampen aan" en "Alle lampen uit" | `outdoor_areas` | geen |
| Entiteiten verbergen | `hide` | geen |
| Starten in kioskmodus | `hide_header` | uit |
| Kioskschakelaar delen tussen apparaten | `kiosk_entity` | elk apparaat heeft zijn eigen |
| Elektrische auto | `car` | niet getoond, zie [hieronder](#je-elektrische-auto) |
| Animaties | `animations` | aan |

### Menubalk en camera's

Op een telefoon staan Thuis en Meer altijd in de balk onderaan. De drie tabs daartussen kies je zelf: sleep ze in de volgorde die je wilt, haal ze weg met het kruisje en voeg andere toe. Wat niet in de balk staat, is een rij onder Meer. De keuze geldt voor iedereen die het dashboard gebruikt.

Een camera die bij een ruimte hoort, staat vanzelf in de pop-up van die kamer. Het beeld laadt alleen als de pop-up open is. Wil je dat niet? Zet de camera bij **Entiteiten verbergen**.

Kies je camera's onder **Camera's** en ze krijgen ook een eigen scherm. Dat scherm kun je daarna als tab kiezen. Onder een beeld staat van wanneer het is, als de camera dat doorgeeft. Schermen die je zelf toevoegt met `extra_views` kunnen ook een tab zijn, als ze een `path` hebben van letters, cijfers en streepjes. Een scherm van het type `panel` kan dat niet.

```yaml
strategy:
  type: custom:elstar
  cameras: [camera.voordeur, camera.tuin]
  tabs: [cameras, energy, calendar]     # ook: climate, car, of het path van je eigen scherm
```

### Livebeeld en opnames

Tik op een camera voor het livebeeld. De meeste camera's openen in het venster van Home Assistant zelf. Camera's van de integratie [Anker eufy Home Security](https://github.com/alaraun/homeassistant-eufy-home-security) openen in een pop-up van Elstar met een knop om te praten, bij de modellen die dat kunnen. De camera zendt alleen zolang die pop-up open is, en stopt na twee minuten om de accu te sparen. Praten vraagt een `https`-adres, want zonder geeft een browser de microfoon niet vrij.

Bewaart je camera filmpjes in de mediamap van Home Assistant? Vul die map in bij **Map met opnames**, en onder Camera's staat een rij **Opnames**. Je ziet de filmpjes per dag, kiest een camera en speelt ze af in dezelfde lijst. Elstar leest de map alleen. Opnemen en opruimen doet het niet.

Het werkt met een map waarin elke camera een eigen map heeft, en met filmpjes waarvan de naam begint met de datum en tijd, zoals `2027-01-31_18-05-00_Tuin_motion.mp4`. De integratie voor eufy bewaart ze zo in `eufy_home_security`.

```yaml
strategy:
  type: custom:elstar
  cameras: [camera.voordeur, camera.tuin]
  recordings: eufy_home_security        # in Mijn media, of een volledig media-source://-adres
```

### Deurbel

Als er iemand aanbelt, verschijnt de camera van de deurbel bovenaan het thuisscherm, met livebeeld. Na twee minuten gaat hij weg, of eerder als je op het kruisje tikt. Je ziet hem alleen als het thuisscherm open is: het is geen melding.

Elstar vindt de deurbel zelf als Home Assistant hem als deurbel kent en de camera bij hetzelfde apparaat hoort, zoals bij Ring, Nest, DoorBird en Reolink. Heb je een losse knop en camera? Kies ze allebei onder **Deurbel** in de instellingen.

```yaml
strategy:
  type: custom:elstar
  doorbell:
    button: binary_sensor.deurbel   # of een event, knop of schakelaar
    camera: camera.voordeur
```

### Kioskmodus

Met [Kiosk Mode](https://github.com/NemesisRE/kiosk-mode) geïnstalleerd verbergt een schakelaar onder **Meer** het menu en de zijbalk van Home Assistant, alleen op dat apparaat. Wil je hem liever delen? Maak een schakelaarhelper en kies die in de instellingen. Op pagina's buiten het dashboard, zoals Instellingen, komt de zijbalk terug, zodat je altijd terug kunt.

Heb je jezelf buitengesloten? Zet `?disable_km` achter het adres, en het menu is terug.

### Wandscherm met Kiosk Satellite

[Kiosk Satellite](https://github.com/jxlarrea/kiosk-satellite) toont je dashboard schermvullend op een Android-wandscherm of een slim scherm, zoals de Lenovo ThinkSmart View. Elstar herkent dat vanzelf:

- De kolommen passen op het scherm als Kiosk Satellite de zijbalk verbergt. Je hebt daar Kiosk Mode niet voor nodig, en de schakelaar daarvan onder **Meer** staat er dan niet.
- Kaarten hebben geen vervaging achter zich en pop-ups zijn dicht, want vervaging is veel werk voor een traag scherm.

Op elk groot aanraakscherm zijn de regels in de zijbalk van Elstar zelf hoger en blijft die zijbalk staan als je scrolt.

Voor de ThinkSmart View (1280 x 800):

1. Zet in Kiosk Satellite **HA kiosk mode** aan, bij de instellingen voor Home Assistant.
2. Is alles te klein? Zet **Zoom level** onder **Settings > Web Browsing** op hoogstens 1.25x. Alle drie de kolommen passen dan nog. Daarboven krijg je de telefoonversie.
3. Geef het scherm een eigen gebruiker in Home Assistant zonder beheerrechten. De regels die naar de instellingen van Home Assistant gaan, staan er dan niet. Dat is nodig omdat Kiosk Satellite de zijbalk ook op die pagina's verbergt.

Dit is getest in een browser op de maat van de ThinkSmart View, met de scripts van Kiosk Satellite zelf, en niet op het apparaat.

### Je elektrische auto

Laad je thuis? Kies de sensoren van je auto en laadpaal onder **Elektrische auto** in de instellingen. Je krijgt dan een rij op Energie en onder Meer, en op het scherm Thuis zolang de auto is aangesloten. Tik erop voor de accu, het laadplan en de instellingen. Je kunt **Auto** ook als tab op de telefoon kiezen: dan heeft de auto een eigen scherm en vervalt de rij onder Meer. Alles is optioneel, zolang er een accu of een laadpaal is.

```yaml
strategy:
  type: custom:elstar
  car:
    battery: sensor.car_battery           # in %
    range: sensor.car_range
    power: sensor.charger_power           # laadt, boven 100 W
    plug: binary_sensor.charger_plug      # aan als de auto is aangesloten
    mode: input_select.charge_mode        # of de keuzelijst van je laadpaal
    target: input_select.charge_target    # of een getal
    departure: input_datetime.car_departure
    start: input_datetime.charge_start    # het plan, ook een sensor met een tijd
    end: input_datetime.charge_end
    waiting: binary_sensor.waiting_for_prices  # aan zolang het plan op nieuwe prijzen wacht
    refresh: script.car_refresh           # vraagt de auto om nieuwe gegevens
```

Een keuze uit twee tot vier korte opties wordt een rij knoppen, al het andere een lijst. **Elstar toont en stelt in, maar bestuurt de laadpaal niet.** De goedkoopste uren uitrekenen en het laden starten of stoppen doen je eigen automatiseringen of je laadpaal.

### Je eigen kaarten

In de ruwe configuratie-editor kun je eigen inhoud toevoegen. `links` zet extra links in de zijbalk van de grote versie: een pagina in Home Assistant, zoals `/history`, of een webadres, dat in een nieuw tabblad opent. Ook `language` (`en`, `nl` of `de`), `background` en `energy: false` staan daar.

```yaml
strategy:
  type: custom:elstar
  extra_cards:              # op het scherm Thuis
    - type: custom:button-card
      template: th          # de glazen kaart
      entity: sensor.washing_machine
      custom_fields:
        c: |
          [[[ const h = variables.h;
              return h.row('mdi:washing-machine', h.C.blue, 'Wasmachine', entity.state, '', false); ]]]
  extra_views:              # op een telefoon ook een rij onder Meer, of een tab
    - title: Tuin
      path: garden
      cards: []
```

Het [stijlboek](docs/style-guide.md#build-your-own-card) laat zien welke bouwstenen je kunt gebruiken, zodat jouw kaart bij de rest past.

## Updates

Updates verschijnen onder **Instellingen > Updates**, net als alle andere. Je instellingen staan in je eigen dashboard, dus een update overschrijft ze niet. Herlaad de pagina na het bijwerken.

Kies niet voor **Controle overnemen** als je updates wilt blijven krijgen: daarmee wordt het dashboard een vaste kopie.

## Vragen

**Werkt het op een tablet?** Ja. **Elstar** toont de telefoonversie als je hem rechtop houdt, met twee kolommen, en de grote versie als daar ruimte voor is.

**Werkt het op een iPhone Duo?** Ja. Dichtgeklapt zie je één kolom, opengeklapt twee, en de vouw loopt ertussendoor. De tabbalk en de pop-ups blijven vrij van de strook waar iOS de klok en de camera zet. Dit is gebouwd met de maten die Apple publiceert en getest op een nagebootst scherm, niet op het toestel zelf. Ziet er bij jou iets verkeerd uit, open dan een issue.

**Kunnen mijn telefoon en mijn computer met een ander dashboard openen?** Niet met één account: Home Assistant gebruikt op al je apparaten dezelfde startpagina. **Elstar** lost dat op door zich aan het scherm aan te passen.

**Werkt het op Android en Windows?** Het is een gewone webpagina in Home Assistant, dus ja. Het is ontworpen voor een iPhone en een Mac en gebruikt het lettertype van je eigen apparaat, dus letters kunnen er iets anders uitzien.

**Verstuurt Elstar iets?** Nee. Het draait in je browser en praat alleen met je eigen Home Assistant.

**Ontbreekt er iets of gaat er iets mis?** Open een [issue](https://github.com/Mrtnvw/elstar-dashboard/issues), met je versie van Home Assistant en een afbeelding. Controleer die eerst op namen en adressen. Nederlands mag.

## Gebouwd op

[button-card](https://github.com/custom-cards/button-card) (MIT) en [Bubble Card](https://github.com/Clooos/Bubble-Card) (MIT), en als je ze installeert [Plotly Graph Card](https://github.com/dbuezas/lovelace-plotly-graph-card), [Calendar Card Pro](https://github.com/alexpfau/calendar-card-pro), [Power Flow Card Plus](https://github.com/flixlix/power-flow-card-plus) en [Kiosk Mode](https://github.com/NemesisRE/kiosk-mode). Je installeert ze apart. Ze zitten niet in dit pakket en hebben elk hun eigen licentie.

## Vermeldingen

- Elstar is een onafhankelijk project van de community. Het is niet gemaakt, goedgekeurd of ondersteund door Apple, Home Assistant of de Open Home Foundation.
- iPhone en Mac zijn merken van Apple Inc. Home Assistant is een merk van zijn eigenaar. De namen staan hier alleen om te zeggen waar dit mee werkt.
- Dit project bevat geen lettertypen, iconen, afbeeldingen of code van Apple. Tekst gebruikt het lettertype dat al op je apparaat staat. Iconen worden bij naam opgevraagd uit Material Design Icons, dat in Home Assistant zit.
- Het ontwerp is door een mens geleid en de code is geschreven met hulp van Claude, een AI-model van Anthropic.

MIT-licentie, zie [LICENSE](LICENSE). Bij verschillen geldt de [Engelse beschrijving](README.md).
