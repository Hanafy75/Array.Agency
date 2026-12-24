import { Globe, LayoutDashboard, Workflow, type LucideIcon } from "lucide-react";

import type { SiteContent } from "@/content";
import type { DigitalIconKey } from "@/content/types";

import { StartButton } from "./StartButton";

/** Props for the digital solutions section. */
export interface DigitalSectionProps {
  content: SiteContent;
}

const ICONS: Record<DigitalIconKey, LucideIcon> = {
  globe: Globe,
  dashboard: LayoutDashboard,
  workflow: Workflow,
};

/** Section presenting websites, business systems, and automation supporting the marketing team. */
export function DigitalSection({ content }: DigitalSectionProps) {
  const { digital, locale } = content;

  return (
    <section
      id="digital"
      className="relative mx-auto max-w-6xl scroll-mt-10 px-5 py-16 sm:px-6 sm:py-24"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-primary">{digital.eyebrow}</p>
          <h2 className="display mt-5 text-4xl sm:text-6xl">
            {digital.titleLine1}
            <br />
            {digital.titleLine2Prefix}
            <span className="text-primary">{digital.titleHighlight}</span>
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{digital.sideText}</p>
      </div>

      <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-3">
        {digital.items.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <article key={item.tag} className="flex flex-col bg-background p-6 md:p-8">
              <div className="flex items-center justify-between">
                <span className={`grid size-12 place-items-center rounded-2xl ${item.tile}`}>
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <span className="font-mono text-xs text-primary">{item.tag}</span>
              </div>
              <h3 className="mt-10 font-display text-2xl font-light sm:text-3xl">{item.title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                {item.text}
              </p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-8">
                {item.chips.map((chip) => (
                  <li
                    key={chip}
                    className="rounded-full border border-border px-3 py-1 text-xs text-foreground/80"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-3xl border border-border bg-card/60 p-6 sm:flex-row sm:items-center sm:p-8">
        <p className="max-w-xl text-sm leading-relaxed text-foreground/85">{digital.footerNote}</p>
        <div className="shrink-0">
          <StartButton locale={locale} tone="bone">
            {digital.cta}
          </StartButton>
        </div>
      </div>
    </section>
  );
}
