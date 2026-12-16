import Image from "next/image";
import { CornerAccent } from "@/components/ui/corner-accent";
import type { InspiratieBeeld } from "@/data/inspiratie";

/** Photo in the hero of a material page: loads first, with the corner motif. */
export function MateriaalBeeld({ beeld }: { beeld: InspiratieBeeld }) {
  return (
    <figure>
      <div className="relative aspect-[4/3] overflow-hidden bg-border">
        <Image
          src={beeld.src}
          alt={beeld.alt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="(min-width: 1408px) 610px, (min-width: 1024px) 45vw, 100vw"
          className="object-cover"
          style={{ objectPosition: beeld.focus }}
        />
        <CornerAccent className="lg:bottom-8 lg:right-8 lg:size-20" />
      </div>
      <figcaption className="mt-3 text-sm text-muted">{beeld.soort}, geen eigen project</figcaption>
    </figure>
  );
}
