import { ChevronDown } from "lucide-react";
import { useState } from "react";

import type { SiteContent } from "@/content";
import { formatDecimal, formatInteger } from "@/lib/format";
import { type CampaignResult, campaignResults, resultTotals } from "@/lib/results";

/** Props for the campaign results section. */
export interface ResultsSectionProps {
  content: SiteContent;
}

interface ResultCardProps {
  result: CampaignResult;
  content: SiteContent;
  featured: boolean;
}

function ResultCard({ result, content, featured }: ResultCardProps) {
  const { results } = content;
  const goalCopy = results.goals[result.goal];
  const countText = formatInteger(result.count);
  const costText = goalCopy.per(results.money(formatDecimal(result.costPerResult)));
  const spentText = results.spent(results.money(formatInteger(result.spent)));
  const reachText = results.reach(formatInteger(result.reach));
  const altText = results.screenshotAlt(countText, goalCopy.unit, costText);

  return (
    <article
      className={
        featured
          ? "flex flex-col rounded-3xl border border-border bg-card p-5 sm:p-6"
          : "mb-4 break-inside-avoid rounded-3xl border border-border bg-card p-4"
      }
    >
      <div className="flex items-center justify-between font-mono text-xs">
        <span className="text-muted-foreground">{results.metaCampaign}</span>
        <span className="text-primary">{goalCopy.badge}</span>
      </div>
      <p
        className={
          featured
            ? "mt-6 font-display text-5xl font-light"
            : "mt-5 font-display text-4xl font-light"
        }
        dir="ltr"
      >
        <span className="inline-block">{countText}</span>
      </p>
      <p className="mt-1 text-sm text-foreground/80">{goalCopy.unit}</p>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        {costText} · {spentText} · {reachText}
      </p>
      <a
        href={result.image}
        target="_blank"
        rel="noreferrer"
        className="mt-4 block overflow-hidden rounded-2xl transition-opacity hover:opacity-90"
      >
        <img
          src={result.image}
          alt={altText}
          width={result.width}
          height={result.height}
          loading="lazy"
          className="h-auto w-full rounded-2xl"
        />
      </a>
    </article>
  );
}

/** Meta Ads Manager results section with totals, 3 featured cards, and expandable archive. */
export function ResultsSection({ content }: ResultsSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const { results } = content;
  const featured = campaignResults.slice(0, 3);
  const rest = campaignResults.slice(3);
  const panelId = "all-campaign-results";

  const totals = [
    { value: formatInteger(resultTotals.conversations), label: results.totalsLabels.conversations },
    { value: formatInteger(resultTotals.leads), label: results.totalsLabels.leads },
    {
      value: results.money(formatDecimal(resultTotals.lowestCostPerConversation)),
      label: results.totalsLabels.lowestCost,
      highlight: true,
    },
    { value: formatInteger(resultTotals.campaignCount), label: results.totalsLabels.count },
  ];

  return (
    <section
      id="results"
      className="relative mx-auto max-w-6xl scroll-mt-10 px-5 py-16 sm:px-6 sm:py-24"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-primary">{results.eyebrow}</p>
          <h2 className="display mt-5 text-4xl sm:text-6xl">
            {results.titleLine1}
            <br />
            {results.titleLine2Prefix}
            <span className="text-ember">{results.titleHighlight}</span>
            {results.titleLine2Suffix}
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{results.sideText}</p>
      </div>

      <dl className="mt-12 grid grid-cols-2 gap-y-8 border-y border-border py-8 md:grid-cols-4">
        {totals.map((total) => (
          <div key={total.label} className="flex flex-col-reverse gap-1 pe-4">
            <dt className="text-sm text-muted-foreground">{total.label}</dt>
            <dd
              className={`font-display text-4xl font-light sm:text-5xl ${
                total.highlight ? "text-primary" : ""
              }`}
            >
              {total.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {featured.map((result) => (
          <ResultCard key={result.image} result={result} content={content} featured />
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <button
          type="button"
          aria-expanded={showAll}
          aria-controls={panelId}
          onClick={() => setShowAll((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-2.5 text-xs font-medium tracking-wide text-foreground uppercase transition-colors hover:bg-bone hover:text-bone-foreground"
        >
          <span>{showAll ? results.showFewer : results.showAll}</span>
          <ChevronDown
            className={`size-4 transition-transform ${showAll ? "rotate-180" : ""}`}
            strokeWidth={2}
          />
        </button>
      </div>

      {showAll && (
        <ul id={panelId} className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {rest.map((result) => (
            <li key={result.image}>
              <ResultCard result={result} content={content} featured={false} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
