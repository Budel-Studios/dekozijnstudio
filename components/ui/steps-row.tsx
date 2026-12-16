export type StepItem = { title: string; text: string };

/** Numbered steps next to each other (stacked on mobile), split by thin lines. */
export function StepsRow({ steps }: { steps: StepItem[] }) {
  return (
    <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
      {steps.map((step, i) => (
        <li key={step.title}>
          <div className="flex items-baseline gap-4 border-b border-border pb-4">
            <span aria-hidden className="text-h3 text-accent-ink tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="text-h3 text-ink">{step.title}</h3>
          </div>
          <p className="mt-4 text-muted">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
