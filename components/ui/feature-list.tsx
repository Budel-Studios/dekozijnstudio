import type { ReactNode } from "react";
import { CheckIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

/**
 * Unordered list with check-bullets.
 * Used for feature highlights, USPs and benefit lists throughout the site.
 */
export function FeatureList({
  items,
  className,
}: {
  items: Array<ReactNode | string>;
  className?: string;
}) {
  return (
    <ul className={cn("space-y-3", className)}>
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3 text-ink/85">
          <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center">
            <CheckIcon className="size-4 text-accent-ink" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
