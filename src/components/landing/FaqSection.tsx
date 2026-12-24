import { Plus } from "lucide-react";

import type { SiteContent } from "@/content";

/** Props for the FAQ section component. */
export interface FaqSectionProps {
  content: SiteContent;
}

/** Accessible native-details FAQ section matching FAQPage JSON-LD 1-to-1. */
export function FaqSection({ content }: FaqSectionProps) {
  const { faq } = content;

  return (
    <section
      id="faq"
      className="relative mx-auto max-w-6xl scroll-mt-10 px-5 py-16 sm:px-6 sm:py-24"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-primary">{faq.eyebrow}</p>
          <h2 className="display mt-5 text-4xl sm:text-6xl">
            {faq.titleLine1}
            <br />
            {faq.titleLine2Prefix}
            <span className="text-primary">{faq.titleHighlight}</span>
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{faq.sideText}</p>
      </div>

      <div className="mt-12 divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card/60">
        {faq.items.map((item, index) => (
          <details key={item.question} className="group" open={index === 0}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-start transition-colors hover:bg-card sm:px-8 sm:py-6">
              <h3 className="font-display text-lg font-light text-foreground sm:text-xl">
                {item.question}
              </h3>
              <span
                aria-hidden
                className="grid size-8 shrink-0 place-items-center rounded-full border border-border text-primary transition-transform group-open:rotate-45"
              >
                <Plus className="size-4" strokeWidth={2} />
              </span>
            </summary>
            <div className="px-6 pb-6 sm:px-8 sm:pb-7">
              <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">
                {item.answer}
              </p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
