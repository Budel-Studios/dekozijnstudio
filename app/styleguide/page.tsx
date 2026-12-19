import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SHOW_INTERNAL_PAGES } from "@/lib/site";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { StepsRow } from "@/components/ui/steps-row";
import { FAQ } from "@/components/ui/faq";
import { Callout } from "@/components/ui/callout";
import { InspiratieBeeld } from "@/components/inspiratie-beeld";
import { MateriaalKaarten } from "@/components/home/materiaal-kaarten";
import { VoorstelForm } from "@/components/offerte/voorstel-form";
import { inspiratieBeelden } from "@/data/inspiratie";

export const metadata: Metadata = {
  title: "Stijlgids",
  robots: { index: false, follow: false },
};

const kleuren = [
  { token: "--color-bg", hex: "#F7F5F4", klasse: "bg-bg", tekst: "text-ink", gebruik: "Hoofdachtergrond" },
  { token: "--color-surface", hex: "#FFFFFF", klasse: "bg-surface", tekst: "text-ink", gebruik: "Formulieren, enkel vlak" },
  { token: "--color-ink", hex: "#23272A", klasse: "bg-ink", tekst: "text-on-dark", gebruik: "Tekst, donkere secties (--color-dark)" },
  { token: "--color-muted", hex: "#646B6D", klasse: "bg-muted", tekst: "text-on-dark", gebruik: "Toelichting, 5,0:1 op bg" },
  { token: "--color-accent", hex: "#FF5738", klasse: "bg-accent", tekst: "text-ink", gebruik: "Primaire knop en hoekmotief, geen tekst op licht" },
  { token: "--color-accent-hover", hex: "#FF7A61", klasse: "bg-accent-hover", tekst: "text-ink", gebruik: "Hover van de primaire knop" },
  { token: "--color-accent-soft", hex: "#FFF0EB", klasse: "bg-accent-soft", tekst: "text-ink", gebruik: "Gekozen optie, opmerking" },
  { token: "--color-accent-ink", hex: "#B93522", klasse: "bg-accent-ink", tekst: "text-on-dark", gebruik: "Kleine oranje tekst en links, 5,4:1 op bg" },
  { token: "--color-border", hex: "#DCDDD8", klasse: "bg-border", tekst: "text-ink", gebruik: "Scheidingslijnen" },
  { token: "--color-border-strong", hex: "#7F8587", klasse: "bg-border-strong", tekst: "text-ink", gebruik: "Rand van velden, 3,4:1 op bg" },
  { token: "--color-error", hex: "#B42318", klasse: "bg-error", tekst: "text-on-dark", gebruik: "Foutmelding, altijd met tekst" },
];

const tekststijlen = [
  { naam: "H1, homepage", maat: "38–80 px · 400", klasse: "text-h1", voorbeeld: "Meer licht." },
  { naam: "H1, pagina", maat: "38–64 px · 400", klasse: "text-h1-page", voorbeeld: "Houten kozijnen" },
  { naam: "H2", maat: "28–48 px · 400", klasse: "text-h2", voorbeeld: "Een kozijn voor elke woonstijl." },
  { naam: "H3", maat: "24–28 px · 500", klasse: "text-h3 font-medium", voorbeeld: "Zorgvuldig plaatsen" },
  { naam: "Lopende tekst", maat: "16–18 px · 400", klasse: "text-base", voorbeeld: "We kijken samen welk kozijn bij jouw woning past." },
  { naam: "Label", maat: "13 px · 600", klasse: "label-caps text-muted", voorbeeld: "Werkgebied" },
];

const logos = [
  { src: "/brand/logo.svg", w: 285, h: 40, naam: "logo.svg", donker: false },
  { src: "/brand/logo-inverse.svg", w: 285, h: 40, naam: "logo-inverse.svg", donker: true },
  { src: "/brand/logo-mono.svg", w: 285, h: 40, naam: "logo-mono.svg", donker: false },
  { src: "/brand/logo-mono-white.svg", w: 285, h: 40, naam: "logo-mono-white.svg", donker: true },
  { src: "/brand/logo-mark.svg", w: 56, h: 56, naam: "logo-mark.svg", donker: false },
  { src: "/brand/logo-mark-inverse.svg", w: 56, h: 56, naam: "logo-mark-inverse.svg", donker: true },
  { src: "/brand/favicon.svg", w: 32, h: 32, naam: "favicon.svg, dikkere lijn", donker: false },
  { src: "/brand/favicon.svg", w: 16, h: 16, naam: "favicon.svg op 16 px", donker: false },
];

/** Compact style guide. Development and Vercel previews only (lib/site.ts). */
export default function StijlgidsPage() {
  if (!SHOW_INTERNAL_PAGES) notFound();
  return (
    <>
      <Section>
        <Container>
          <h1 className="text-h1-page text-ink">Stijlgids Kozijnstudio</h1>
          <p className="mt-6 text-lg text-muted">
            Kleuren, typografie, logo&apos;s en componenten, zoals ze op de site worden gebruikt. De waarden staan in
            app/globals.css.
          </p>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading title="Logo" intro="Vectorbestanden met letters als contouren. Vrije ruimte: een kwart van de beeldmerkhoogte." />
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {logos.map((l) => (
              <li key={l.naam}>
                <div className={`flex h-40 items-center justify-center border border-border px-6 ${l.donker ? "bg-dark" : "bg-surface"}`}>
                  <Image src={l.src} alt="" width={l.w} height={l.h} unoptimized className="max-w-full" />
                </div>
                <p className="mt-2 text-sm text-muted">{l.naam}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading title="Kleuren" />
          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
            {kleuren.map((k) => (
              <li key={k.token}>
                <div className={`flex h-28 items-end border border-border p-3 text-sm ${k.klasse} ${k.tekst}`}>{k.hex}</div>
                <p className="mt-2 break-words text-sm font-semibold text-ink">{k.token}</p>
                <p className="text-sm text-muted">{k.gebruik}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading title="Typografie" intro="Manrope. Grote koppen licht, knoppen en navigatie in gewicht 600." />
          <dl className="mt-10 border-t border-border">
            {tekststijlen.map((t) => (
              <div key={t.naam} className="grid gap-2 border-b border-border py-6 md:grid-cols-[14rem_1fr] md:items-baseline">
                <dt className="text-sm text-muted">
                  <span className="font-semibold text-ink">{t.naam}</span>
                  <br />
                  {t.maat}
                </dt>
                <dd className={t.klasse}>{t.voorbeeld}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading title="Knoppen en links" intro="Gebruik Tab om de focusrand te zien. Beweeg over een knop voor de hoverkleur." />
          <div className="mt-10 grid gap-px border border-border bg-border lg:grid-cols-2">
            <div className="flex flex-wrap items-center gap-4 bg-bg p-6 sm:p-8">
              <Button>Primair</Button>
              <Button loading>Versturen…</Button>
              <Button disabled>Niet beschikbaar</Button>
              <Button variant="secondary">Secundair</Button>
              <Button variant="secondary" disabled>
                Niet beschikbaar
              </Button>
              <TextLink href="#knoppen">Tekstlink</TextLink>
            </div>
            <div className="flex flex-wrap items-center gap-4 bg-dark p-6 sm:p-8" data-tone="dark">
              <Button>Primair op donker</Button>
              <Button variant="light">Secundair op donker</Button>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading title="Materiaalkaarten" />
          <div className="mt-10">
            <MateriaalKaarten />
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading title="Stappen" />
          <div className="mt-10">
            <StepsRow
              steps={[
                { title: "Kennismaken", text: "Korte, concrete tekst van één of twee zinnen." },
                { title: "Samen kiezen", text: "Korte, concrete tekst van één of twee zinnen." },
                { title: "Zorgvuldig plaatsen", text: "Korte, concrete tekst van één of twee zinnen." },
              ]}
            />
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <SectionHeading title="Beeld met hoekmotief" intro="Eén keer per scherm, nooit op kaarten. Het bijschrift zegt wat voor beeld het is." />
          <InspiratieBeeld
            beeld={inspiratieBeelden.woning}
            corner
            ratio="aspect-[4/3] lg:aspect-[2/1]"
            sizes="(min-width: 1408px) 1280px, 100vw"
            className="mt-10"
          />
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading title="Vragen en opmerkingen" />
            <div className="mt-10 space-y-8">
              <FAQ items={[{ question: "Voorbeeldvraag?", answer: "Het antwoord klapt open onder de vraag." }]} />
              <Callout title="Opmerking">Een rustig vlak voor iets wat de bezoeker moet weten.</Callout>
            </div>
          </div>
          <div>
            <SectionHeading title="Formulier" intro="Klik op Volgende zonder iets in te vullen om de foutmeldingen te zien." />
            <div className="mt-10">
              <VoorstelForm />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
