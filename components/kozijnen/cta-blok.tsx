import type { ReactNode } from "react";
import { Bubble } from "@/components/ui/bubble";
import { Container } from "@/components/ui/container";
import { RaamMetKat } from "@/components/ui/illustraties";
import { Section } from "@/components/ui/section";

/**
 * Contactsectie: nachtblauw, de vraag in een wolkje en een groot antwoord.
 * Eén per pagina, vóór de footer.
 */
export function CtaBlok({
  titel,
  antwoord = "Even samen kijken.",
  lead,
  actions,
}: {
  titel: ReactNode;
  /** Short, dry answer to the question in `titel` (four words at most). */
  antwoord?: string;
  lead?: ReactNode;
  actions: ReactNode;
}) {
  return (
    <Section tone="ink">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <div>
          <h2 className="text-on-dark">
            <Bubble>{titel}</Bubble>
            <span className="mt-5 block text-h1">{antwoord}</span>
          </h2>
          {lead && <p className="mt-6 max-w-xl text-lg text-on-dark/85">{lead}</p>}
          <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
        </div>
        <RaamMetKat className="hidden w-full max-w-md justify-self-end lg:block" />
      </Container>
    </Section>
  );
}
