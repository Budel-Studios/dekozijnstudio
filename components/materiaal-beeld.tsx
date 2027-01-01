import Image from "next/image";
import { Bubble } from "@/components/ui/bubble";
import type { InspiratieBeeld } from "@/data/inspiratie";

/** Photo in the hero of a material page: loads first, with a remark and its dry answer. */
export function MateriaalBeeld({
  beeld,
  opmerking,
  antwoord,
}: {
  beeld: InspiratieBeeld;
  opmerking?: string;
  antwoord?: string;
}) {
  return (
    <figure>
      <div className="relative aspect-[4/3]">
        <Image
          src={beeld.src}
          alt={beeld.alt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1408px) 610px, (min-width: 1024px) 45vw, 100vw"
          className="rounded-xl object-cover"
          style={{ objectPosition: beeld.focus }}
        />
        {opmerking && antwoord && (
          <p className="absolute -left-2 bottom-4 flex flex-col items-start gap-2 sm:bottom-8 lg:-left-6">
            <Bubble>{opmerking}</Bubble>
            <Bubble tone="dark" className="text-[clamp(1.375rem,1.1rem+1vw,2rem)] font-extrabold">
              {antwoord}
            </Bubble>
          </p>
        )}
      </div>
      <figcaption className="mt-3 text-sm text-muted">{beeld.soort}, geen eigen project</figcaption>
    </figure>
  );
}
