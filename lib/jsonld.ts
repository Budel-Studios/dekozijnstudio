/**
 * JSON-LD schema helpers.
 * Returns plain objects — serialize with JSON.stringify in <script> tags.
 * Schemas: organisation (site-wide), BreadcrumbList (inner pages), Article (kennis).
 * No FAQPage: Google no longer shows FAQ results (SEO-strategie 2026-10 (privé projectdocument), h12).
 */

import { MODULES, SITE_URL } from "@/lib/site";
import { company } from "@/data/company";
import { PLAATS_PAGINAS } from "@/data/regio";

// ─── Organization / LocalBusiness ────────────────────────────────────────────

/** Stable identity that other schemas reference. */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

/**
 * Site-wide organisation data — only verified facts that are also visible on
 * the site (footer/contact): trade name, legal entity, address (visits by
 * appointment), phone, e-mail, service area. No ratings, reviews or
 * accreditations (SEO-strategie 2026-10 (privé projectdocument), h12).
 */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": ORGANIZATION_ID,
    name: company.naam,
    alternateName: company.handelsnaam,
    legalName: company.entiteit,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/logo-512.png`,
    image: `${SITE_URL}/og/default.jpg`,
    description:
      "Kozijnen vervangen in Enschede en Twente: advies, levering en montage van kunststof, houten en aluminium kozijnen, met een uitgesplitst voorstel.",
    address: {
      "@type": "PostalAddress",
      streetAddress: company.adres,
      postalCode: company.postcode,
      addressLocality: company.plaats,
      addressRegion: "Overijssel",
      addressCountry: "NL",
    },
    telephone: company.telefoonHref,
    email: company.email,
    // Same hours as the footer and /contact (company.openingstijden). Visits by appointment.
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "17:00",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: company.telefoonHref,
      email: company.email,
      availableLanguage: "nl",
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
    },
    // Enschede (home base, served by the homepage), the places with their own
    // page, and Twente as a whole — the same areas the site shows.
    areaServed: [
      { "@type": "City", name: "Enschede" },
      ...(MODULES.plaatspaginas ? PLAATS_PAGINAS.map((p) => ({ "@type": "City", name: p.naam })) : []),
      { "@type": "AdministrativeArea", name: "Twente" },
    ],
  };
}

// ─── WebSite ──────────────────────────────────────────────────────────────────

/** The site itself, published by the organisation (site name in search results). */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: company.naam,
    url: `${SITE_URL}/`,
    inLanguage: "nl-NL",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

// ─── BreadcrumbList ───────────────────────────────────────────────────────────

export type BreadcrumbItem = { label: string; href?: string };

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: `${SITE_URL}${item.href}` } : {}),
    })),
  };
}

// ─── Article ──────────────────────────────────────────────────────────────────

export function articleSchema(opts: {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/kennis/${opts.slug}`,
    },
  };
}

// ─── Service (homepage) ───────────────────────────────────────────────────────

/**
 * The core service, as described on the homepage. No price, rating or
 * offer data — only what the page itself says (no rich result promised).
 */
export function serviceSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/#kozijnen-vervangen`,
    name: "Kozijnen vervangen in Enschede",
    serviceType: "Kozijnen vervangen",
    description:
      "Oude kozijnen vervangen door nieuwe kunststof, houten of aluminium kozijnen: inmeten, voorstel, verwijderen, plaatsen en afwerken.",
    url: `${SITE_URL}/`,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: [
      { "@type": "City", name: "Enschede" },
      { "@type": "AdministrativeArea", name: "Twente" },
    ],
  };
}

// ─── Serialize helper ─────────────────────────────────────────────────────────

export function jsonLd(...schemas: object[]) {
  return JSON.stringify(schemas.length === 1 ? schemas[0] : schemas);
}
