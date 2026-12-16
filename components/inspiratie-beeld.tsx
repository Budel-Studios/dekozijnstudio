import Image from "next/image";
import { CornerAccent } from "@/components/ui/corner-accent";
import type { InspiratieBeeld as Beeld } from "@/data/inspiratie";
import { cn } from "@/lib/utils";

/**
 * Large photo with a caption that always says what kind of image it is
 * (concept or mood image), so it is never read as one of our own projects.
 */
export function InspiratieBeeld({
  beeld,
  sizes,
  ratio = "aspect-[4/3]",
  corner = false,
  caption = true,
  className,
}: {
  beeld: Beeld;
  sizes: string;
  /** Aspect ratio class(es); reserves the space, so nothing shifts. */
  ratio?: string;
  corner?: boolean;
  /** Title next to the kind of image; off when the page already shows it. */
  caption?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className={cn("relative overflow-hidden bg-border", ratio)}>
        <Image
          src={beeld.src}
          alt={beeld.alt}
          fill
          sizes={sizes}
          className="object-cover"
          style={{ objectPosition: beeld.focus }}
        />
        {corner && <CornerAccent />}
      </div>
      <figcaption className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1">
        {caption && <span className="font-medium text-ink">{beeld.titel}</span>}
        <span className="text-sm text-muted">{beeld.soort}</span>
      </figcaption>
    </figure>
  );
}
