const VLAK = ["bg-sky", "bg-butter", "bg-peach"];

export type StepItem = { title: string; text: string };

/** Numbered steps next to each other (stacked on mobile), on flat colour cards. */
export function StepsRow({ steps }: { steps: StepItem[] }) {
  return (
    <ol className="grid gap-5 md:grid-cols-3">
      {steps.map((step, i) => (
        <li key={step.title} className={`rounded-lg p-7 sm:p-8 ${VLAK[i % 3]}`}>
          <div className="flex items-baseline gap-3">
            <span aria-hidden className="text-h3 font-extrabold tabular-nums text-ink">
              {`${i + 1}.`}
            </span>
            <h3 className="text-h3 text-ink">{step.title}</h3>
          </div>
          <p className="mt-3 text-ink">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
