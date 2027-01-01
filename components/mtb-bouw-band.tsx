import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, CheckIcon, WrenchIcon, HomeIcon } from "@/components/icons";
import { MTB_URL, mtbBouwkundigWerk, mtbFeaturedServices, mtbVoordelen } from "@/data/mtb-bouw";
import { company } from "@/data/company";
import { zinEinde } from "@/lib/utils";

type Tone = "paper" | "soft" | "ink";

const serviceIcons = [WrenchIcon, HomeIcon];

/**
 * Reusable MTB Bouw block — explains in plain words that Gewoon Puik is a
 * trade name of MTB Bouw B.V. and that MTB Bouw does the building work around
 * kozijnen. Placed on home, montage and bouwkundige aanpassingen. `tone`
 * matches the page background.
 *
 * variant "kozijnwerk" (homepage): only the building work around kozijnen,
 * no external link — the homepage stays on the route to a request.
 */
export function MtbBouwBand({
  tone = "soft",
  variant = "algemeen",
}: {
  tone?: Tone;
  variant?: "algemeen" | "kozijnwerk";
}) {
  const dark = tone === "ink";
  if (variant === "kozijnwerk") return <KozijnwerkBand tone={tone} />;

  return (
    <Section tone={tone}>
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow className={dark ? "text-on-dark/50" : undefined}>MTB Bouw</Eyebrow>
          <h2 className={`mt-4 text-h2 ${dark ? "text-on-dark" : "text-ink"}`}>
            Kozijnen en bouwkundig werk in één planning
          </h2>
          <p className={`mt-4 leading-relaxed ${dark ? "text-on-dark/70" : "text-muted"}`}>
            {company.handelsnaam} is een handelsnaam van {zinEinde(company.entiteit)} MTB Bouw is
            het bouwbedrijf voor verbouw, renovatie en aan- en uitbouw. Moet er
            voor je nieuwe kozijnen een opening groter, een latei vervangen of
            metselwerk aangepast worden? Dan doet MTB Bouw dat werk, afgestemd op
            de planning van je kozijnen.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/mtb-bouw">Meer over MTB Bouw</Button>
            <Button
              href={MTB_URL}
              variant="secondary"
              className={dark ? "border-on-dark/25 bg-transparent text-on-dark hover:bg-on-dark/10" : undefined}
            >
              <span>Naar mtbbouw.com</span>
              <ArrowUpRightIcon className="size-3.5" />
            </Button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {mtbFeaturedServices.map((service, i) => {
            const Icon = serviceIcons[i] ?? WrenchIcon;
            return (
              <div
                key={service.title}
                className={`border p-5 ${
                  dark ? "border-on-dark/15 bg-on-dark/5" : "border-border bg-surface"
                }`}
              >
                <div
                  className={`mb-3 flex size-10 items-center justify-center ${
                    dark ? "bg-accent-soft" : "bg-accent-soft"
                  }`}
                >
                  <Icon className={`size-5 ${dark ? "text-accent" : "text-accent-ink"}`} />
                </div>
                <h3 className={`font-display font-extrabold ${dark ? "text-on-dark" : "text-ink"}`}>
                  {service.title}
                </h3>
                <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-on-dark/65" : "text-muted"}`}>
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

/** Homepage variant: the building work MTB Bouw does around new kozijnen. */
function KozijnwerkBand({ tone }: { tone: Tone }) {
  return (
    <Section tone={tone}>
      <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow>MTB Bouw</Eyebrow>
          <h2 className="mt-4 text-h2 text-ink">Bouwkundig werk rond je kozijnen</h2>
          <p className="mt-4 leading-relaxed text-muted">
            {company.handelsnaam} is een handelsnaam van {zinEinde(company.entiteit)} Moet er voor je nieuwe kozijnen een
            opening groter, een latei vervangen of metselwerk aangepast worden? Dan doet MTB Bouw dat werk, in
            dezelfde planning als je kozijnen.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href="/bouwkundige-aanpassingen" variant="secondary">
              Bouwkundige aanpassingen <ArrowRightIcon />
            </Button>
            <Link href="/mtb-bouw" className="text-sm font-medium text-accent-ink underline underline-offset-2">
              Meer over MTB Bouw
            </Link>
          </div>
        </div>
        <div className="grid gap-px self-start overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
          <div className="bg-surface p-6">
            <h3 className="text-base font-semibold text-ink">Wat MTB Bouw doet</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink/80">
              {mtbBouwkundigWerk.map((w) => (
                <li key={w} className="flex gap-2.5">
                  <WrenchIcon className="mt-0.5 size-4 shrink-0 text-accent-ink" />
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-surface p-6">
            <h3 className="text-base font-semibold text-ink">Wat dat voor jou betekent</h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink/80">
              {mtbVoordelen.map((v) => (
                <li key={v} className="flex gap-2.5">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-accent-ink" />
                  {v}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
