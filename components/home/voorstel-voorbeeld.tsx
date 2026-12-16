import { LogoMark } from "@/components/logo";

/**
 * Schematic example of a Kozijnstudio proposal: which lines it has and what
 * each line covers. Deliberately without amounts — prices depend on the house
 * and are only given after measuring (CLAUDE.md: no invented prices). When
 * checked price examples exist (data/prijsvoorbeelden.ts), they belong on
 * /kosten, not in this schematic.
 */
const REGELS: Array<{ onderdeel: string; inhoud: string }> = [
  { onderdeel: "Kozijnen", inhoud: "Per kozijn: materiaal, profiel, maten, indeling en kleur" },
  { onderdeel: "Glas", inhoud: "HR++ of triple glas, en eventueel veiligheids- of geluidwerend glas" },
  { onderdeel: "Levering", inhoud: "Het vervoer van de kozijnen naar je woning" },
  { onderdeel: "Demontage en afvoer", inhoud: "De oude kozijnen verwijderen, en het afvoeren als dat in je voorstel zit" },
  { onderdeel: "Montage", inhoud: "Plaatsen, stellen en verankeren, isoleren en afdichten" },
  { onderdeel: "Afwerking binnen en buiten", inhoud: "Aftimmering en kitwerk; vensterbank of stucwerk als dat nodig is" },
  { onderdeel: "Bouwkundig werk", inhoud: "Alleen als het nodig is: opening aanpassen, latei of metselwerk, door MTB Bouw" },
];

export function VoorstelVoorbeeld() {
  return (
    <figure className="border border-border bg-surface">
      <div aria-hidden className="h-1 bg-accent" />
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4 sm:px-7">
        <div className="flex items-center gap-3">
          <LogoMark className="size-6 text-ink" />
          <span className="font-display text-lg font-semibold text-ink">Voorstel</span>
        </div>
        <span className="label-caps text-muted">Voorbeeld, zonder bedragen</span>
      </div>
      <ol className="divide-y divide-border">
        {REGELS.map((r, i) => (
          <li key={r.onderdeel} className="grid grid-cols-[1.75rem_1fr] gap-x-3 px-5 py-4 sm:grid-cols-[2rem_1fr_auto] sm:items-baseline sm:gap-x-5 sm:px-7">
            <span className="label-num text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <p className="font-semibold text-ink">{r.onderdeel}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-muted">{r.inhoud}</p>
            </div>
            <p className="col-start-2 mt-2 text-sm text-muted sm:col-start-3 sm:mt-0 sm:text-right">
              <span className="border-b border-dashed border-border-strong pb-0.5">in je voorstel</span>
            </p>
          </li>
        ))}
      </ol>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-t-2 border-ink px-5 py-4 sm:px-7">
        <span className="font-semibold text-ink">Totaal, inclusief btw</span>
        <span className="text-sm text-muted">Per regel en in totaal, na het inmeten</span>
      </figcaption>
    </figure>
  );
}
