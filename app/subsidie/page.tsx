import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { PageHero } from "@/components/ui/page-hero";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { FeatureList } from "@/components/ui/feature-list";
import { Callout } from "@/components/ui/callout";
import { FAQ, type FaqItem } from "@/components/ui/faq";
import { CtaBlok } from "@/components/kozijnen/cta-blok";
import { ArrowUpRightIcon } from "@/components/icons";
import { isdeAanvraag, isdeInfo, isdeTarieven } from "@/data/subsidie";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, jsonLd } from "@/lib/jsonld";

export const metadata = pageMetadata({
  title: "Subsidie voor isolatieglas en kozijnen",
  description:
    "Bekijk waar je op moet letten bij subsidie voor isolatieglas en kozijnen. Met een link naar de actuele voorwaarden van RVO.",
  path: "/subsidie",
});

const link = "font-medium text-accent-ink underline underline-offset-2";

const vragen: FaqItem[] = [
  {
    question: "Krijg ik met nieuwe kozijnen altijd subsidie?",
    answer:
      "Nee. De ISDE stelt eisen aan je woning, het glas, het oppervlak en de uitvoering. Een nieuw kozijn geeft dus niet automatisch recht op subsidie. Controleer de actuele voorwaarden op rvo.nl voordat je ervan uitgaat.",
  },
  {
    question: "Kan ik subsidie krijgen als ik de kozijnen zelf plaats?",
    answer:
      "Volgens de voorwaarden van RVO moet een bouwbedrijf het werk uitvoeren; zelf isoleren telt niet. Materiaal zelf kopen is iets anders dan zelf plaatsen. Controleer bij twijfel de actuele voorwaarden bij RVO.",
  },
  {
    question: "Hoeveel subsidie krijg ik?",
    answer: (
      <>
        Dat hangt af van het glastype, of er nieuwe kozijnen bij horen, het oppervlak en het jaar waarin het werk is
        uitgevoerd. De bedragen per m² staan{" "}
        <a href="#bedragen" className={link}>
          op deze pagina
        </a>
        , met de datum waarop we ze hebben gecontroleerd. Kijk voor je aanvraag altijd op{" "}
        <a href={isdeInfo.rvoUrl} target="_blank" rel="noopener noreferrer" className={link}>
          rvo.nl
        </a>
        , want de bedragen veranderen regelmatig.
      </>
    ),
  },
  {
    question: "Trekken jullie de subsidie af van de prijs?",
    answer:
      "Nee. Je vraagt de ISDE zelf aan bij RVO en krijgt het geld, als je aanvraag wordt goedgekeurd, van RVO. In je voorstel staat de prijs die je aan ons betaalt.",
  },
  {
    question: "Telt glas in een nieuwe aanbouw of dakkapel mee?",
    answer:
      "Nee, volgens RVO gaat het om bestaand glasoppervlak. Glas in een nieuwe aanbouw, dakkapel of garage telt niet mee.",
  },
];

export default function SubsidiePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(breadcrumbSchema([{ label: "Home", href: "/" }, { label: "Subsidie", href: "/subsidie" }])),
        }}
      />
      <PageHero
        eyebrow="Subsidie"
        title="Subsidie bij het vervangen van glas en kozijnen"
        lead="Met HR++- of triple glas kom je mogelijk in aanmerking voor de ISDE-subsidie. Of dat zo is, hangt af van je woning, het glas en wie het werk uitvoert. Hier lees je waar je op let."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Subsidie" }]}
        actions={
          <>
            <Button href={isdeInfo.rvoUrl}>
              Actuele voorwaarden bij RVO <ArrowUpRightIcon />
            </Button>
            <Button href="/offerte" variant="secondary">
              Plan een adviesgesprek
            </Button>
          </>
        }
      />

      <Section>
        <Container className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <Eyebrow>Voorwaarden</Eyebrow>
            <h2 className="mt-4 text-h2 text-ink">Waar de ISDE voor glas om vraagt</h2>
            <p className="mt-4 leading-relaxed text-ink/70">{isdeInfo.mechanismDescription}</p>
            <FeatureList className="mt-6" items={[...isdeInfo.voorwaarden]} />
            <p className="mt-6 text-sm leading-relaxed text-ink/70">{isdeInfo.uitzondering}</p>
          </div>
          <div className="space-y-4 lg:sticky lg:top-32 lg:self-start">
            <Callout variant="warning" title={`Gecontroleerd op ${isdeInfo.gecontroleerd}`}>
              <p>
                {isdeInfo.disclaimer}{" "}
                <a href={isdeInfo.rvoUrl} target="_blank" rel="noopener noreferrer" className={link}>
                  {isdeInfo.rvoLabel}
                </a>
              </p>
            </Callout>
          </div>
        </Container>
      </Section>

      <Section>
        <Container width="narrow">
          <Eyebrow>Vanaf 2027</Eyebrow>
          <h2 className="mt-4 text-h2 text-ink">Wat er in 2027 verandert</h2>
          <FeatureList className="mt-6" items={[...isdeInfo.wijzigingen2027]} />

          <h3 id="bedragen" className="mt-12 scroll-mt-28 text-h3 text-ink">
            Bedragen per m²
          </h3>
          <div className="mt-5 border border-border">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">
                ISDE-bedragen per m² voor isolatieglas, per jaar waarin het werk is uitgevoerd
              </caption>
              <thead>
                <tr className="border-b border-border text-ink">
                  <th scope="col" className="px-4 py-4 font-semibold sm:px-5">
                    Glas
                  </th>
                  {isdeTarieven.jaren.map((jaar) => (
                    <th key={jaar} scope="col" className="px-4 py-4 text-right font-semibold sm:px-5">
                      {jaar}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {isdeTarieven.rijen.map((rij) => (
                  <tr key={rij.label} className="align-top">
                    <th scope="row" className="px-4 py-4 font-medium text-ink sm:px-5">
                      {rij.label}
                    </th>
                    {rij.bedragen.map((bedrag, i) => (
                      <td key={isdeTarieven.jaren[i]} className="whitespace-nowrap px-4 py-4 text-right text-ink sm:px-5">
                        € {bedrag}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ink/70">{isdeTarieven.toelichting}</p>
          <p className="mt-3 text-sm leading-relaxed text-ink/70">{isdeTarieven.voorbehoud}</p>
          <p className="mt-6 text-sm leading-relaxed text-ink/70">
            Bron:{" "}
            <a href={isdeInfo.wijzigingenUrl} target="_blank" rel="noopener noreferrer" className={link}>
              {isdeInfo.wijzigingenLabel}
            </a>
            , gecontroleerd op {isdeInfo.gecontroleerd}.
          </p>
        </Container>
      </Section>

      <Section tone="soft">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Wat wij aanleveren</Eyebrow>
            <h2 className="mt-4 text-h2 text-ink">Gegevens voor je aanvraag</h2>
            <FeatureList className="mt-6" items={[...isdeAanvraag.watWijDoen]} />
          </div>
          <div>
            <Eyebrow>Wat jij doet</Eyebrow>
            <h2 className="mt-4 text-h2 text-ink">Zelf regelen</h2>
            <FeatureList className="mt-6" items={[...isdeAanvraag.watJijDoet]} />
          </div>
        </Container>
      </Section>

      <Section>
        <Container width="narrow">
          <Eyebrow>Checklist</Eyebrow>
          <h2 className="mt-4 text-h2 text-ink">Documenten die je nodig hebt</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {isdeAanvraag.benodigdheden.map((b) => (
              <li key={b} className="border border-border bg-bg px-5 py-4 text-sm font-medium text-ink">
                {b}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm leading-relaxed text-ink/70">{isdeAanvraag.termijn}</p>
          <p className="mt-4 text-sm leading-relaxed text-ink/70">
            Twijfel je tussen HR++ en triple glas?{" "}
            <Link href="/kennis/hr-plus-plus-triple-glas" className={link}>
              Lees de verschillen
            </Link>{" "}
            of bekijk{" "}
            <Link href="/#zo-gaat-het" className={link}>
              hoe het vervangen van kozijnen verloopt
            </Link>
            .
          </p>
        </Container>
      </Section>

      <Section tone="soft">
        <Container width="narrow">
          <Eyebrow>Vragen</Eyebrow>
          <h2 className="mb-8 mt-4 text-h2 text-ink">Vragen over subsidie</h2>
          <FAQ items={vragen} />
        </Container>
      </Section>

      <CtaBlok
        titel="Nieuwe kozijnen met isolatieglas?"
        lead="We vermelden glastype, oppervlak en uitvoeringsdatum op de factuur, zodat je de gegevens voor je aanvraag bij elkaar hebt."
        actions={
          <>
            <Button href="/offerte">Plan een adviesgesprek</Button>
            <Button href={isdeInfo.rvoUrl} variant="light">
              Naar rvo.nl
            </Button>
          </>
        }
      />
    </>
  );
}
