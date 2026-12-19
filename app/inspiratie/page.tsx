import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { PageHero } from "@/components/ui/page-hero";
import { Button } from "@/components/ui/button";
import { TextLink } from "@/components/ui/text-link";
import { CtaBlok } from "@/components/kozijnen/cta-blok";
import { InspiratieBeeld } from "@/components/inspiratie-beeld";
import { inspiratieBeelden as b } from "@/data/inspiratie";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, jsonLd } from "@/lib/jsonld";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Inspiratie voor nieuwe kozijnen",
  description:
    "Ideeën voor nieuwe kozijnen: een brede pui, een donker kozijn naast hout of hoge ramen in de gevel. Met uitleg waar je bij elke keuze op let.",
  path: "/inspiratie",
});

/** Alternates a wide photo and text, left and right. */
const rijen = [b.woning, b.hout, b.schuurwoning, b.aluminium, b.detail, b.kunststof];

export default function InspiratiePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Inspiratie", href: "/inspiratie" }])),
        }}
      />
      <PageHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Inspiratie" }]}
        title="Ideeën voor jouw woning"
        lead="Zes beelden, met bij elk beeld waar je op let. Het zijn concept- en sfeerbeelden, geen projecten die wij hebben uitgevoerd."
      />
      <Section>
        <Container className="space-y-16 lg:space-y-24">
          {rijen.map((beeld, i) => (
            <div key={beeld.src} className="grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
              <InspiratieBeeld
                beeld={beeld}
                corner={i === 0}
                caption={false}
                ratio={beeld.height > beeld.width ? "aspect-[4/5] sm:aspect-[4/3]" : "aspect-[4/3] lg:aspect-[3/2]"}
                sizes="(min-width: 1408px) 840px, (min-width: 1024px) 62vw, 100vw"
                className={cn("lg:col-span-8", i % 2 === 1 && "lg:order-2")}
              />
              <div className="lg:col-span-4">
                <h2 className="text-h3 text-ink">{beeld.titel}</h2>
                <p className="mt-3 text-muted">{beeld.tekst}</p>
                <TextLink href={beeld.link.href} className="mt-2">
                  {beeld.link.label}
                </TextLink>
              </div>
            </div>
          ))}
        </Container>
      </Section>
      <CtaBlok
        titel="Wat past bij jouw woning?"
        lead="Heb je een beeld dat je aanspreekt? Stuur het mee met je aanvraag, dan praten we daarop verder."
        actions={
          <Button href="/offerte" size="lg">
            Plan een adviesgesprek
          </Button>
        }
      />
    </>
  );
}
