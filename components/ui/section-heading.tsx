import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

/** Section heading: optional small label, h2 and optional intro. */
export function SectionHeading({
  label,
  title,
  intro,
  id,
  className,
}: {
  label?: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {label && <Eyebrow className="mb-4">{label}</Eyebrow>}
      <h2 id={id} className="text-h2 text-ink">
        {title}
      </h2>
      {intro && <p className="mt-4 text-muted">{intro}</p>}
    </div>
  );
}
