import type { SiteContent } from "@/content";

/** Props for the five-step process section. */
export interface ProcessSectionProps {
  content: SiteContent;
}

/** Ordered workflow section showing ARRAY's five delivery steps plus parallel shoot/build track. */
export function ProcessSection({ content }: ProcessSectionProps) {
  const { process } = content;

  return (
    <section
      id="process"
      className="relative mx-auto max-w-6xl scroll-mt-10 px-5 py-16 sm:px-6 sm:py-24"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-primary">{process.eyebrow}</p>
          <h2 className="display mt-5 text-4xl sm:text-6xl">
            {process.titleLine1}
            <br />
            {process.titleLine2Prefix}
            <span className="text-ember">{process.titleHighlight}</span>
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{process.sideText}</p>
      </div>

      <ol className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {process.steps.map((step, index) => (
          <li key={step.name} className="bg-background p-6 sm:p-8">
            <span className="font-mono text-xs text-primary">0{index + 1}</span>
            <h3 className="mt-8 font-display text-3xl font-light">{step.name}</h3>
            <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">
              {step.text}
            </p>
          </li>
        ))}
        <li className="bg-card p-6 sm:p-8">
          <span className="font-mono text-xs text-ember">{process.alongside.tag}</span>
          <h3 className="mt-8 font-display text-3xl font-light">{process.alongside.title}</h3>
          <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">
            {process.alongside.text}
          </p>
        </li>
      </ol>
    </section>
  );
}
