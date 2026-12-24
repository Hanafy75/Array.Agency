import type { SiteContent } from "@/content";
import { formatDecimal, formatInteger } from "@/lib/format";
import { campaignResults } from "@/lib/results";

import { Arrow } from "./Arrow";
import { SiteHeader } from "./SiteHeader";
import { StartButton } from "./StartButton";

/** Props for the hero section component. */
export interface HeroProps {
  content: SiteContent;
}

/** Framed hero card containing header navigation, headline, CTAs, and top 3 campaign highlights. */
export function Hero({ content }: HeroProps) {
  const { hero, results, locale } = content;

  return (
    <div className="relative mx-auto max-w-6xl px-3 pt-3 sm:px-6 sm:pt-6">
      <section className="relative isolate flex min-h-[640px] flex-col overflow-hidden rounded-3xl bg-card shadow-(--shadow-soft) sm:min-h-[660px]">
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{ backgroundImage: "var(--pattern-grid)", backgroundSize: "56px 56px" }}
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{ backgroundImage: "var(--gradient-glow)" }}
        />

        <SiteHeader content={content} />

        <div
          id="top"
          className="mt-auto grid gap-10 p-5 sm:p-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end"
        >
          <div>
            <p className="eyebrow text-primary">{hero.eyebrow}</p>
            <h1 className="display hero-display mt-5 text-[3.4rem] sm:text-7xl lg:text-[5.5rem]">
              {hero.titleLine1}
              <br />
              <em className="font-extralight text-primary">{hero.titleEmphasis}</em>
            </h1>
            <p className="mt-6 max-w-md text-[0.95rem] leading-relaxed text-foreground/80">
              {hero.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <StartButton locale={locale} tone="bone">
                {hero.primaryCta}
              </StartButton>
              <a
                href="#services"
                className="group inline-flex items-center gap-3 rounded-full border border-border bg-background/40 py-1.5 ps-5 pe-1.5 text-xs font-medium tracking-wide uppercase backdrop-blur-md"
              >
                {hero.secondaryCta}
                <Arrow className="bg-bone text-bone-foreground" />
              </a>
            </div>
          </div>

          <a
            href="#results"
            className="group block rounded-3xl bg-bone p-5 text-bone-foreground sm:p-6"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs opacity-60">{hero.cardEyebrow}</span>
              <Arrow className="bg-ember text-ember-foreground" />
            </div>
            <ul className="mt-4">
              {campaignResults.slice(0, 3).map((result) => {
                const goalCopy = results.goals[result.goal];
                const formattedCost = results.money(formatDecimal(result.costPerResult));

                return (
                  <li
                    key={result.image}
                    className="flex items-baseline justify-between gap-4 border-t border-bone-foreground/15 py-3"
                  >
                    <span className="font-display text-3xl font-light" dir="ltr">
                      {formatInteger(result.count)}
                    </span>
                    <span className="text-end text-xs leading-snug opacity-70">
                      {goalCopy.unit}
                      <br />
                      {goalCopy.per(formattedCost)}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="border-t border-bone-foreground/15 pt-3 text-xs opacity-70">
              {hero.cardFooter}
            </p>
          </a>
        </div>
      </section>
    </div>
  );
}
