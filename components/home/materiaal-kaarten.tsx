import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { inspiratieBeelden } from "@/data/inspiratie";

/** No performance claims or warranties here: those are not confirmed (data/feiten.ts). */
const MATERIALEN = [
  {
    titel: "Kunststof",
    tekst: "Weinig onderhoud en veel keuze in kleuren en houtnerfstructuren. Vaak gekozen bij vervanging.",
    href: "/kunststof-kozijnen",
    link: "Meer over kunststof",
    beeld: inspiratieBeelden.kunststof,
  },
  {
    titel: "Aluminium",
    tekst: "Slanke profielen en grote glasvlakken. Past goed bij moderne woningen, aanbouwen en schuifpuien.",
    href: "/aluminium-kozijnen",
    link: "Meer over aluminium",
    beeld: inspiratieBeelden.aluminium,
  },
  {
    titel: "Hout",
    tekst: "Een warme uitstraling, op maat geprofileerd en goed te herstellen. Schilderwerk hoort erbij.",
    href: "/houten-kozijnen",
    link: "Meer over hout",
    beeld: inspiratieBeelden.hout,
  },
];

/** Three material cards; the whole card is one link. */
export function MateriaalKaarten() {
  return (
    <ul className="grid gap-12 md:grid-cols-3 md:gap-6 xl:gap-8">
      {MATERIALEN.map((m) => (
        <li key={m.href} className="flex">
          <Link href={m.href} className="group flex w-full flex-col border-b border-border pb-5 hover:border-ink">
            <div className="relative aspect-[4/3] overflow-hidden bg-border">
              <Image
                src={m.beeld.src}
                alt={m.beeld.alt}
                fill
                sizes="(min-width: 1408px) 405px, (min-width: 768px) 31vw, 100vw"
                className="object-cover"
                style={{ objectPosition: m.beeld.focus }}
              />
            </div>
            <h3 className="mt-6 text-h3 text-ink">{m.titel}</h3>
            <p className="mt-2 text-muted">{m.tekst}</p>
            <span className="mt-auto flex items-center justify-between gap-4 pt-6 font-semibold text-ink">
              {m.link}
              <ArrowRightIcon className="size-5 shrink-0 text-accent-ink transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
