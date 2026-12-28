/**
 * ISDE-subsidie — content for /subsidie, the project overview and the
 * configurator.
 *
 * RULES (CLAUDE.md + SEO-strategie 2026-10 (privé projectdocument), h8 "Glas en subsidie"):
 *  - Amounts appear only on /subsidie (`isdeTarieven`, owner's choice
 *    28-12-2026), always with the check date and a link to rvo.nl. The
 *    configurator and project overview show no amounts.
 *  - Every statement below was checked on the date in `gecontroleerd`;
 *    re-check every quarter and before 1 January (`volgendeControle`).
 *  - Never promise that a new kozijn automatically qualifies, and never
 *    subtract subsidy from the price we communicate.
 */

export const isdeInfo = {
  /** Date the rules below were checked on rvo.nl. */
  gecontroleerd: "27 december 2026",
  volgendeControle: "april 2027",
  /** Kept for existing references. */
  lastUpdated: "december 2026",

  disclaimer:
    "De ISDE-regeling verandert regelmatig. Deze uitleg is gecontroleerd op 27 december 2026 en is geen toezegging. Kijk voor de actuele voorwaarden en bedragen altijd op rvo.nl voordat je een aanvraag doet.",

  rvoUrl: "https://www.rvo.nl/subsidies-financiering/isde/woningeigenaren/isolatiemaatregelen",
  rvoLabel: "Actuele voorwaarden op rvo.nl",
  rvoFaqUrl: "https://www.rvo.nl/subsidies-financiering/isde/woningeigenaren/veelgestelde-vragen",
  meldcodeUrl: "https://www.rvo.nl/subsidies-financiering/isde/woningeigenaren/isolatiemaatregelen",

  /** Source for the 2027 changes; legal text: Staatscourant 2026, 40906. */
  wijzigingenUrl: "https://www.rvo.nl/subsidies-financiering/isde/isde-wat-wijzigt-er-2027",
  wijzigingenLabel: "Wat er vanaf 2027 wijzigt op rvo.nl",

  /** Checked on rvo.nl on 27-12-2026 — no amounts. */
  wijzigingen2027: [
    "Het budget voor 2026 is op. Vanaf dinsdag 5 januari 2027, 12.00 uur, kun je weer aanvragen.",
    "Voor werk dat vanaf 1 januari 2027 is uitgevoerd, gelden andere bedragen: hoger voor HR++-glas, lager voor triple en vacuümglas in nieuwe kozijnen.",
    "Heb je triple of vacuümglas met nieuwe kozijnen uiterlijk 31 december 2026 gekocht en wordt het in 2027 geplaatst? Dan geldt nog het bedrag van 2026. Je hebt daarvoor een bewijs nodig, zoals een opdrachtbevestiging uit 2026.",
  ],

  mechanismDescription:
    "Met de ISDE (Investeringssubsidie duurzame energie en energiebesparing) kun je als woningeigenaar subsidie krijgen voor isolatieglas, en in combinatie met dat glas ook voor isolerende deuren en panelen. Of je in aanmerking komt, hangt af van je woning, het glastype, het oppervlak en wie het werk uitvoert.",

  /** Checked on rvo.nl on 27-12-2026 — no amounts. */
  voorwaarden: [
    "Je woning is gebouwd vóór 1 januari 2019 (of de omgevingsvergunning is aangevraagd vóór 1 juli 2018).",
    "Een bouwbedrijf voert het werk uit. Zelf plaatsen telt volgens RVO niet als subsidiabele uitvoering.",
    "Het gaat om bestaand glasoppervlak. Glas in een nieuwe aanbouw, dakkapel of garage telt niet mee.",
    "Er geldt een minimum oppervlak (voor glas geplaatst vanaf 1 januari 2025: 3 m²) en een maximum (45 m²).",
    "Het glas haalt de isolatie-eis: HR++-glas een U-waarde van maximaal 1,2 W/m²K, triple en vacuümglas maximaal 0,7 W/m²K.",
    "Voor triple en vacuümglas geldt een hoger bedrag als je ook nieuwe, isolerende kozijnen laat plaatsen. Zonder nieuwe kozijnen geldt het bedrag voor HR++-glas.",
    "Isolerende deuren en panelen tellen alleen mee in combinatie met HR++-, triple of vacuümglas.",
    "Je vraagt de subsidie aan binnen 24 maanden nadat het werk klaar is.",
  ],

  /** Woonsituaties die RVO apart noemt. */
  uitzondering:
    "Woon je in de provincie Groningen of in Aa en Hunze, Noordenveld of Tynaarlo? Dan geldt voor isolatie een andere regeling. RVO verwijst daarvoor naar SNN.",

  benefits: [
    "Minder warmteverlies door het glas en de aansluitingen",
    "Minder koudeval en tocht bij het raam",
    "Mogelijk een bijdrage via de ISDE, als je aan de voorwaarden voldoet",
  ],
} as const;

/**
 * Amounts per m² as published on rvo.nl (isdeInfo.wijzigingenUrl), shown on
 * /subsidie only. Update together with `isdeInfo.gecontroleerd`.
 */
export const isdeTarieven = {
  jaren: ["2026", "2027"],
  rijen: [
    { label: "HR++-glas", bedragen: [25, 30] },
    { label: "Triple of vacuümglas in nieuwe kozijnen", bedragen: [111, 55] },
  ],
  toelichting:
    "Het jaar waarin het werk is uitgevoerd, bepaalt het bedrag. Uitzondering: triple of vacuümglas met nieuwe kozijnen dat je aantoonbaar uiterlijk 31 december 2026 hebt gekocht en in 2027 laat plaatsen, valt nog onder het bedrag van 2026.",
  voorbehoud:
    "RVO beslist of je subsidie krijgt en hoeveel. Aan deze bedragen kun je geen rechten ontlenen.",
} as const;

/**
 * What the application involves (procedural, no amounts).
 * Checked on rvo.nl on 27-12-2026.
 */
export const isdeAanvraag = {
  /** What we can supply for the application. */
  watWijDoen: [
    "Een factuur met het glastype, het oppervlak in m² en de datum waarop het werk is uitgevoerd.",
    "Een kozijnstaat of glasstaat met de isolatiewaarden en de oppervlakken per kozijn.",
    "De meldcode van het geplaatste glas.",
    "Duidelijk vermelden welke onderdelen niet meetellen, bijvoorbeeld glas in een nieuwe aanbouw.",
  ],
  /** What the homeowner does. */
  watJijDoet: [
    "Controleer vooraf op rvo.nl of je woning en je plannen aan de voorwaarden voldoen.",
    "Maak tijdens het werk een foto waarop je woning en de werkzaamheden samen te zien zijn.",
    "Bewaar de factuur en het betaalbewijs.",
    "Dien de aanvraag in via rvo.nl, binnen 24 maanden nadat het werk klaar is.",
  ],
  benodigdheden: [
    "DigiD",
    "Factuur en betaalbewijs",
    "Foto van de werkzaamheden bij je woning",
    "Meldcode van het glas",
    "Kozijnstaat of glasstaat",
  ],
  termijn:
    "Dien je aanvraag in binnen 24 maanden nadat het werk is afgerond. Controleer de actuele termijn op rvo.nl.",
} as const;

/**
 * Indicative ISDE calculation for the configurator / project overview.
 *
 * `tarievenGecontroleerd: false` → no subsidy amount is calculated or shown.
 * The 2027 amounts below were copied from rvo.nl on 27-12-2026, but stay hidden
 * in the configurator (owner's choice 28-12-2026: amounts on /subsidie only).
 * Before switching on: `computeIsde` in
 * lib/checkout.ts does not yet apply `minM2`/`maxM2` to the amount, and these
 * rates ignore the 2026 rate for orders placed before 1 January 2027.
 */
export const isdeBerekening = {
  tarievenGecontroleerd: false,
  lastUpdated: "27 december 2026",
  /**
   * € per m² for work done from 1 January 2027, only used when
   * tarievenGecontroleerd is true. HR++ = € 30; triple = € 55, which requires
   * new kozijnen (always the case in the configurator).
   * Source: isdeInfo.wijzigingenUrl and Staatscourant 2026, 40906.
   */
  ratePerM2: { "hr-plus": 30, triple: 55 } as Record<string, number>,
  /** Minimum glass surface for glass placed from 1 January 2025 (rvo.nl, 27-12-2026). */
  minM2: 3,
  maxM2: 45,
  combinatieVoordeel:
    "Laat je binnen 24 maanden meer dan één isolatiemaatregel uitvoeren, dan kan het bedrag per maatregel hoger zijn. De voorwaarden staan op rvo.nl.",
} as const;
