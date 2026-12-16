/**
 * Inspiratiebeelden (homepage en /inspiratie).
 *
 * Dit zijn conceptrenders en een sfeerbeeld, GEEN uitgevoerde projecten. Het
 * bijschrift zegt dat altijd. Eigen projecten horen in data/projecten.ts, met
 * toestemming van de bewoner. Verzin geen klantnamen, plaatsen of resultaten.
 */
export type InspiratieBeeld = {
  src: string;
  width: number;
  height: number;
  alt: string;
  soort: "Conceptbeeld" | "Sfeerbeeld";
  titel: string;
  tekst: string;
  link: { label: string; href: string };
  /** CSS object-position: houdt het kozijn in beeld bij het bijsnijden. */
  focus: string;
};

export const inspiratieBeelden = {
  woning: {
    src: "/images/conceptwoning.jpg",
    width: 2000,
    height: 1482,
    alt: "Lichte woning met een brede pui in zwarte kozijnen, een houten geveldeel en een terras",
    soort: "Conceptbeeld",
    titel: "Een brede pui aan de tuin",
    tekst:
      "Grote glasvlakken halen de tuin naar binnen. Let op de zon: op het zuiden of westen wil je vroeg nadenken over zonwering en glas.",
    link: { label: "Bekijk aluminium kozijnen", href: "/aluminium-kozijnen" },
    focus: "55% 60%",
  },
  detail: {
    src: "/images/conceptwoning-detail.jpg",
    width: 1000,
    height: 1290,
    alt: "Zwart kozijn naast een houten geveldeel, met uitzicht op een eettafel",
    soort: "Conceptbeeld",
    titel: "Donker kozijn naast warm hout",
    tekst:
      "Een donkere profielkleur tekent een strakke lijn. Naast hout wordt het geheel warmer en minder hard.",
    link: { label: "Vergelijk de materialen", href: "/kozijnen" },
    focus: "40% 50%",
  },
  schuurwoning: {
    src: "/images/home-hero.jpg",
    width: 1600,
    height: 1104,
    alt: "Woning van lichte baksteen met hoge ramen in de kopgevel en een schuifpui naar de tuin",
    soort: "Sfeerbeeld",
    titel: "Hoge ramen in de kopgevel",
    tekst:
      "Ramen die de daklijn volgen, geven de verdieping veel licht. Ze vragen om maatwerk en een goed gekozen indeling.",
    link: { label: "Lees hoe het inmeten gaat", href: "/werkwijze" },
    focus: "62% 50%",
  },
  kunststof: {
    src: "/images/materiaal-kunststof.jpg",
    width: 1196,
    height: 914,
    alt: "Antraciet raam in een witte gevel, met een olijfboom ervoor",
    soort: "Conceptbeeld",
    titel: "Eén rustig vlak in de gevel",
    tekst: "Een raam zonder onderverdeling past bij een strakke gevel. De kleur van het kozijn bepaalt het contrast.",
    link: { label: "Bekijk kunststof kozijnen", href: "/kunststof-kozijnen" },
    focus: "70% 50%",
  },
  aluminium: {
    src: "/images/materiaal-aluminium.jpg",
    width: 1196,
    height: 917,
    alt: "Pui met slanke zwarte profielen en zicht op de woonkamer",
    soort: "Conceptbeeld",
    titel: "Slanke lijnen, veel glas",
    tekst: "Met smalle profielen blijft er meer glas over. Dat zie je vooral bij een schuifpui of een brede raampartij.",
    link: { label: "Bekijk aluminium kozijnen", href: "/aluminium-kozijnen" },
    focus: "60% 50%",
  },
  hout: {
    src: "/images/materiaal-hout.jpg",
    width: 1196,
    height: 920,
    alt: "Houten kozijn met twee ramen in een houten gevel",
    soort: "Conceptbeeld",
    titel: "Hout dat bij de gevel hoort",
    tekst: "De nerf en kleur van hout geven een kozijn karakter. Met de juiste afwerking blijft het mooi; schilderwerk hoort erbij.",
    link: { label: "Bekijk houten kozijnen", href: "/houten-kozijnen" },
    focus: "60% 50%",
  },
} as const satisfies Record<string, InspiratieBeeld>;
