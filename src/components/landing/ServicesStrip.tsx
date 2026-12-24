import type { SiteContent } from "@/content";

/** Props for the services summary strip. */
export interface ServicesStripProps {
  content: SiteContent;
}

/** Static horizontal strip grouping ARRAY's marketing and digital capabilities. */
export function ServicesStrip({ content }: ServicesStripProps) {
  const { strip } = content;

  return (
    <div className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-4 px-6 py-10 sm:justify-between">
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <span className="eyebrow text-primary">{strip.marketingLabel}</span>
        <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          {strip.marketingItems.map((item, index) => (
            <li key={item} className="eyebrow flex items-center gap-4 text-foreground">
              {index > 0 && <span aria-hidden className="size-1 rounded-full bg-primary" />}
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <span className="eyebrow text-muted-foreground">{strip.digitalLabel}</span>
        <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          {strip.digitalItems.map((item, index) => (
            <li key={item} className="eyebrow flex items-center gap-4 text-muted-foreground">
              {index > 0 && <span aria-hidden className="size-1 rounded-full bg-border" />}
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
