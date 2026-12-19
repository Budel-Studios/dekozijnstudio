import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";

/**
 * Contactsectie: donker, witte kop, oranje knop. Eén per pagina, vóór de footer.
 */
export function CtaBlok({
  titel,
  lead,
  actions,
}: {
  titel: ReactNode;
  lead?: ReactNode;
  actions: ReactNode;
}) {
  return (
    <Section tone="ink">
      <Container className="text-center">
        <h2 className="text-h2 text-on-dark">{titel}</h2>
        {lead && (
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-on-dark/75">{lead}</p>
        )}
        <div className="mt-8 flex flex-wrap justify-center gap-3">{actions}</div>
      </Container>
    </Section>
  );
}
