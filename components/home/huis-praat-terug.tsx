import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { Bubble } from "@/components/ui/bubble";
import { KlemmendeDeur, RaamMetPrijs, RaamTocht } from "@/components/ui/illustraties";
import { cn } from "@/lib/utils";

/**
 * Brand campaign "Het huis praat terug": a remark people make at home and the
 * dry answer of the window or door. Each card leads to the part of the site
 * that helps with it. No claims here, only the joke and where to go next.
 */
const KAARTEN = [
  {
    opmerking: "Kan dat raam even dicht?",
    antwoord: "Het is dicht.",
    link: "Wanneer vervang je kozijnen?",
    href: "#wanneer-vervangen",
    vlak: "bg-sky",
    Beeld: RaamTocht,
  },
  {
    opmerking: "Kom binnen!",
    antwoord: "Even duwen.",
    link: "Kijk bij kozijnen en deuren",
    href: "/kozijnen",
    vlak: "bg-butter",
    Beeld: KlemmendeDeur,
  },
  {
    opmerking: "Wat kost dat nou?",
    antwoord: "Staat er gewoon bij.",
    link: "Zo ziet je voorstel eruit",
    href: "#je-voorstel",
    vlak: "bg-peach",
    Beeld: RaamMetPrijs,
  },
];

export function HuisPraatTerug() {
  return (
    <ul className="grid gap-5 lg:grid-cols-3">
      {KAARTEN.map(({ opmerking, antwoord, link, href, vlak, Beeld }) => (
        <li key={href} className="flex">
          <Link href={href} className={cn("group flex w-full flex-col overflow-hidden rounded-lg p-6 sm:p-8", vlak)}>
            <Bubble>{opmerking}</Bubble>
            <p className="mt-4 text-[clamp(2.5rem,1.9rem+1.9vw,3.5rem)] font-extrabold leading-none tracking-[-0.035em] text-ink">
              {antwoord}
            </p>
            <Beeld className="mt-8 w-full max-w-sm self-center lg:mt-auto lg:pt-8" />
            <span className="mt-8 flex items-center justify-between gap-4 font-semibold text-ink underline decoration-1 underline-offset-[6px] group-hover:decoration-2">
              {link}
              <ArrowRightIcon className="size-5 shrink-0 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
