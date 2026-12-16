/**
 * Site navigation — single source of truth for header and footer.
 * Menu (Dec 2026, merkbriefing): Kozijnen · Werkwijze · Inspiratie · Contact,
 * plus one primary action. The first two open a panel, so kosten, montage and
 * the link to the homepage section on "kozijnen vervangen in Enschede" stay one
 * click away (and in the server HTML, for SEO).
 * Routes of modules that are switched off (lib/site.ts MODULES) and pages
 * without real content (projecten) are not linked.
 */

import { MODULES } from "@/lib/site";
import { REGIO_PAGINAS, regioPad } from "@/data/regio";

export type NavLink = {
  label: string;
  href: string;
  /** Short helper line, shown in header dropdowns. */
  description?: string;
};

export type NavGroup = {
  label: string;
  links: NavLink[];
  /** Intro column of the header mega menu (same structure as mtbbouw.com). */
  intro?: { title: string; text: string; href: string; button: string };
};

const configuratorLinks: NavLink[] = MODULES.configurator
  ? [
      { label: "Producten bekijken", href: "/producten", description: "Ramen, deuren en schuifpuien" },
      { label: "Configurator", href: "/configurator", description: "Stel je kozijn zelf samen" },
    ]
  : [];

export const kozijnenLinks: NavLink[] = [
  { label: "Kunststof kozijnen", href: "/kunststof-kozijnen", description: "Uitstraling, glas en onderhoud" },
  { label: "Houten kozijnen", href: "/houten-kozijnen", description: "Warm en op maat geprofileerd" },
  { label: "Aluminium kozijnen", href: "/aluminium-kozijnen", description: "Slanke profielen, veel glas" },
  { label: "Materialen vergelijken", href: "/kozijnen", description: "Hout, kunststof en aluminium naast elkaar" },
  ...configuratorLinks,
];

export const werkLinks: NavLink[] = [
  { label: "Werkwijze", href: "/werkwijze", description: "Van eerste vraag tot oplevering" },
  { label: "Kozijnen vervangen in Enschede", href: "/#zo-gaat-het", description: "Wat er in je woning gebeurt" },
  { label: "Montage", href: "/montage", description: "Wat bij het monteren hoort" },
  { label: "Kosten", href: "/kosten", description: "Waar de prijs van afhangt" },
  { label: "Bouwkundige aanpassingen", href: "/bouwkundige-aanpassingen", description: "Opening vergroten, latei, metselwerk" },
  { label: "Subsidie", href: "/subsidie", description: "Isolatieglas en de ISDE" },
];

/** Header: dropdown groups and direct links, in menu order. */
export const headerGroups: NavGroup[] = [
  {
    label: "Kozijnen",
    links: kozijnenLinks,
    intro: {
      title: "Een kozijn voor elke woonstijl",
      text: "Vergelijk kunststof, aluminium en hout, en bekijk wat bij je woning past.",
      href: "/kozijnen",
      button: "Materialen vergelijken",
    },
  },
  {
    label: "Werkwijze",
    links: werkLinks,
    intro: {
      title: "Van eerste idee tot nieuw uitzicht",
      text: "Kennismaken, samen kiezen en zorgvuldig plaatsen. Lees wat je bij elke stap kunt verwachten.",
      href: "/werkwijze",
      button: "Bekijk de werkwijze",
    },
  },
];

export const headerDirectLinks: NavLink[] = [
  { label: "Inspiratie", href: "/inspiratie" },
  { label: "Contact", href: "/contact" },
];

/** The one primary action, used site-wide. */
export const primaryCta: NavLink = {
  label: "Plan een adviesgesprek",
  href: "/offerte",
};

export const infoLinks: NavLink[] = [
  { label: "Inspiratie", href: "/inspiratie" },
  { label: "Kennis", href: "/kennis" },
  { label: "Veelgestelde vragen", href: "/faq" },
  { label: "Werkgebied", href: "/werkgebied" },
];

export const companyLinks: NavLink[] = [
  { label: "Over ons", href: "/over-ons" },
  { label: "MTB Bouw", href: "/mtb-bouw" },
  ...(MODULES.aanbrengbonus ? [{ label: "Aanbrengbonus", href: "/aanbrengbonus" }] : []),
  { label: "Contact", href: "/contact" },
];

/**
 * Werkgebied: Enschede (served by the homepage), the hub and the place pages
 * (only when the module is on).
 */
export const werkgebiedLinks: NavLink[] = [
  { label: "Enschede", href: "/" },
  { label: "Twente", href: "/werkgebied" },
  ...(MODULES.plaatspaginas
    ? REGIO_PAGINAS.filter((r) => r.soort === "plaats").map((r) => ({
        label: r.naam,
        href: regioPad(r),
      }))
    : []),
];

export const legalLinks: NavLink[] = [
  { label: "Privacyverklaring", href: "/privacy" },
  { label: "Algemene voorwaarden", href: "/algemene-voorwaarden" },
  { label: "Cookiebeleid", href: "/cookiebeleid" },
  ...(MODULES.aanbrengbonus
    ? [{ label: "Voorwaarden aanbrengbonus", href: "/aanbrengbonus-voorwaarden" }]
    : []),
];

export const footerGroups: NavGroup[] = [
  { label: "Kozijnen", links: kozijnenLinks },
  { label: "Werkwijze", links: werkLinks },
  { label: "Informatie", links: infoLinks },
  { label: "Bedrijf", links: companyLinks },
];
