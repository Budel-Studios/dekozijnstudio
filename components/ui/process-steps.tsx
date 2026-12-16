import type { ReactNode } from "react";

export type Step = {
  title: string;
  description: ReactNode;
};

/**
 * Numbered process/timeline component.
 * Used on montage, DIY, offerte and over-ons pages.
 */
export function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <ol className="mb-8 border-t border-border last:mb-0">
      {steps.map((step, index) => (
        <li key={index} className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-b border-border py-6 sm:grid-cols-[3.5rem_1fr]">
          <span aria-hidden className="text-[1.25rem] leading-snug text-accent-ink tabular-nums">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <p className="text-[1.25rem] font-medium leading-snug tracking-[-0.01em] text-ink">{step.title}</p>
            <div className="mt-2 max-w-[65ch] text-muted">{step.description}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}
