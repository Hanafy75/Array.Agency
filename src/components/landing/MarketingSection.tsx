import type { SiteContent } from "@/content";
import type { MarketingCardTone } from "@/content/types";

/** Props for the core marketing capabilities section. */
export interface MarketingSectionProps {
  content: SiteContent;
}

const CARD_CLASSES: Record<MarketingCardTone, string> = {
  bone: "bg-bone text-bone-foreground",
  card: "border border-border bg-card text-card-foreground",
  ember: "bg-ember text-ember-foreground",
  emerald: "bg-emerald-deep/50 text-foreground",
};

const TAG_CLASSES: Record<MarketingCardTone, string> = {
  bone: "opacity-60",
  card: "text-primary",
  ember: "opacity-80",
  emerald: "text-primary",
};

const TEXT_CLASSES: Record<MarketingCardTone, string> = {
  bone: "opacity-75",
  card: "text-muted-foreground",
  ember: "opacity-90",
  emerald: "text-foreground/80",
};

/** Marketing-first section showcasing Strategy, Creative, Paid ads, and Media production. */
export function MarketingSection({ content }: MarketingSectionProps) {
  const { marketing } = content;

  return (
    <section
      id="services"
      className="relative mx-auto max-w-6xl scroll-mt-10 px-5 py-16 sm:px-6 sm:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-40 inset-y-0"
        style={{ backgroundImage: "var(--gradient-ember)" }}
      />
      <div className="relative flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-primary">{marketing.eyebrow}</p>
          <h2 className="display mt-5 text-4xl sm:text-6xl">
            {marketing.titleLine1}
            <br />
            {marketing.titleLine2Prefix}
            <span className="text-primary">{marketing.titleHighlight}</span>
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
          {marketing.sideText}
        </p>
      </div>

      <div className="relative mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {marketing.cards.map((card) => (
          <article
            key={card.tag}
            className={`flex min-h-[300px] flex-col justify-between rounded-3xl p-6 md:p-7 ${CARD_CLASSES[card.tone]}`}
          >
            <span className={`font-mono text-xs ${TAG_CLASSES[card.tone]}`}>{card.tag}</span>
            <div className="mt-8">
              <h3 className="font-display text-2xl font-light sm:text-[1.75rem]">{card.title}</h3>
              <p className={`mt-3 text-sm leading-relaxed ${TEXT_CLASSES[card.tone]}`}>
                {card.text}
              </p>
              {card.chips && card.chips.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {card.chips.map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-current/25 bg-current/5 px-3 py-1 text-xs opacity-90"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
