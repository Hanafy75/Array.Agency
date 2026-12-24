import { ArrowRight, ChevronRight, TrendingUp } from "lucide-react";

import type { SiteContent } from "@/content";
import type { PlatformKey } from "@/content/types";
import { formatDecimal, formatInteger } from "@/lib/format";
import { resultTotals } from "@/lib/results";

/** Props for the Platforms & Funnel section. */
export interface PlatformsFunnelSectionProps {
  content: SiteContent;
}

function PlatformIcon({ platform }: { platform: PlatformKey }) {
  switch (platform) {
    case "youtube":
      return (
        <span className="grid size-11 place-items-center rounded-xl bg-[#FF0000] shadow-sm sm:size-12">
          <svg className="size-6 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
          </svg>
        </span>
      );
    case "instagram":
      return (
        <span
          className="grid size-11 place-items-center rounded-xl shadow-sm sm:size-12"
          style={{
            background:
              "radial-gradient(circle at 30% 107%, #fdf497 0%, #fd5949 45%, #d6249f 65%, #285AEB 90%)",
          }}
        >
          <svg
            className="size-6 text-white"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden
          >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </span>
      );
    case "tiktok":
      return (
        <span className="grid size-11 place-items-center rounded-xl border border-white/20 bg-[#010101] shadow-sm sm:size-12">
          <svg className="size-6" viewBox="0 0 24 24" aria-hidden>
            <path
              d="M16.2 6a4 4 0 0 1-1-2.6h-2.8v11.1a2.3 2.3 0 1 1-1.6-2.2V9.4a5.1 5.1 0 1 0 4.4 5V8.9a6.6 6.6 0 0 0 3.8 1.2V7.3s-1.6.1-2.8-1.3z"
              fill="#25F4EE"
              transform="translate(-0.6 -0.4)"
            />
            <path
              d="M16.2 6a4 4 0 0 1-1-2.6h-2.8v11.1a2.3 2.3 0 1 1-1.6-2.2V9.4a5.1 5.1 0 1 0 4.4 5V8.9a6.6 6.6 0 0 0 3.8 1.2V7.3s-1.6.1-2.8-1.3z"
              fill="#FE2C55"
              transform="translate(0.6 0.4)"
            />
            <path
              d="M16.2 6a4 4 0 0 1-1-2.6h-2.8v11.1a2.3 2.3 0 1 1-1.6-2.2V9.4a5.1 5.1 0 1 0 4.4 5V8.9a6.6 6.6 0 0 0 3.8 1.2V7.3s-1.6.1-2.8-1.3z"
              fill="#FFFFFF"
            />
          </svg>
        </span>
      );
    case "facebook":
      return (
        <span className="grid size-11 place-items-center rounded-xl bg-[#1877F2] shadow-sm sm:size-12">
          <svg className="size-6 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
          </svg>
        </span>
      );
    case "google":
      return (
        <span className="grid size-11 place-items-center rounded-xl bg-white shadow-sm sm:size-12">
          <svg className="size-6" viewBox="0 0 24 24" aria-hidden>
            <path d="M3.2 17.5 8.8 5.2l4 1.8-5.6 12.3z" fill="#FBBC04" />
            <path d="M13 5.2 18.6 17.5l-4 1.8L9 7z" fill="#4285F4" />
            <circle cx="5.2" cy="18.2" r="2.2" fill="#34A853" />
          </svg>
        </span>
      );
    case "snapchat":
      return (
        <span className="grid size-11 place-items-center rounded-xl bg-[#FFFC00] shadow-sm sm:size-12">
          <svg
            className="size-6"
            viewBox="0 0 24 24"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="1.5"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M12 4c-2.5 0-4.2 1.8-4.2 4.3v2l-1.4.6c-.2.1-.2.4 0 .6l1.3.7c-.3 1.2-1.2 2.2-2.2 2.7-.2.1-.2.4 0 .6.4.3 1.2.5 1.9.6.3.6.7.9 1.3.8.8-.1 1.6.3 2.5.8.5.2 1.1.2 1.6 0 .9-.5 1.7-.9 2.5-.8.6.1 1-.2 1.3-.8.7-.1 1.5-.3 1.9-.6.2-.2.2-.5 0-.6-1-.5-1.9-1.5-2.2-2.7l1.3-.7c.2-.2.2-.5 0-.6l-1.4-.6v-2C16.2 5.8 14.5 4 12 4z" />
          </svg>
        </span>
      );
  }
}

/** Full-color Platforms & Funnel section connecting paid traffic sources to Shopify, WhatsApp, and results. */
export function PlatformsFunnelSection({ content }: PlatformsFunnelSectionProps) {
  const { platforms, results } = content;

  return (
    <section
      id="platforms"
      className="relative mx-auto max-w-6xl scroll-mt-10 px-5 py-16 sm:px-6 sm:py-24"
    >
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow text-primary">{platforms.eyebrow}</p>
          <h2 className="display mt-5 text-4xl sm:text-6xl">
            {platforms.titleLine1}
            <br />
            {platforms.titleLine2Prefix}
            <span className="text-primary">{platforms.titleHighlight}</span>
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
          {platforms.sideText}
        </p>
      </div>

      <div className="relative isolate mt-12 overflow-hidden rounded-3xl border border-border bg-card/40 p-5 sm:p-8 lg:p-10">
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{ backgroundImage: "var(--pattern-grid)", backgroundSize: "56px 56px" }}
        />

        {/* Traffic sources capsule */}
        <div className="flex flex-col items-center">
          <div className="w-full max-w-2xl rounded-2xl border border-primary/35 bg-emerald-deep/25 px-5 py-5 text-center backdrop-blur-sm">
            <p className="eyebrow text-primary">{platforms.trafficLabel}</p>
            <ul className="mt-4 grid grid-cols-3 gap-x-3 gap-y-4 sm:grid-cols-6">
              {platforms.trafficSources.map((source) => (
                <li key={source.key} className="flex flex-col items-center gap-2">
                  <PlatformIcon platform={source.key} />
                  <span className="text-xs font-medium text-foreground/85">{source.name}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Connector lines branching into 3 cards on desktop */}
          <div aria-hidden className="hidden w-full flex-col items-center lg:flex">
            <div className="h-6 w-px bg-primary/45" />
            <div className="h-px w-[68%] bg-primary/35" />
            <div className="flex w-[68%] justify-between">
              <div className="h-5 w-px bg-primary/45" />
              <div className="h-5 w-px bg-primary/45" />
              <div className="h-5 w-px bg-primary/45" />
            </div>
          </div>
          <div aria-hidden className="h-6 w-px bg-primary/40 lg:hidden" />
        </div>

        {/* 3 funnel stage cards */}
        <div className="grid items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
          {/* Stage 1: Shopify & Landing */}
          <article className="flex flex-col rounded-3xl border border-border bg-background/85 p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-primary">{platforms.storeStage.tag}</span>
              <span className="grid size-9 place-items-center rounded-xl bg-[#95BF47]">
                <svg
                  className="size-5 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M6 8h12l1 12H5L6 8z" />
                  <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                </svg>
              </span>
            </div>
            <h3 className="mt-5 font-display text-2xl font-light">{platforms.storeStage.title}</h3>
            <ul className="mt-5 space-y-2 text-xs text-foreground/80">
              {platforms.storeStage.items.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-border/70 bg-card/70 px-3.5 py-2.5"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <div
            aria-hidden
            className="hidden items-center justify-center text-muted-foreground/60 lg:flex"
          >
            <ChevronRight className="size-5 rtl:rotate-180" />
          </div>

          {/* Stage 2: WhatsApp & CRM */}
          <article className="flex flex-col rounded-3xl border border-border bg-background/85 p-6">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-primary">
                {platforms.conversationsStage.tag}
              </span>
              <span className="grid size-9 place-items-center rounded-xl bg-[#25D366]">
                <svg
                  className="size-5 text-white"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" />
                </svg>
              </span>
            </div>
            <h3 className="mt-5 font-display text-2xl font-light">
              {platforms.conversationsStage.title}
            </h3>
            <ul className="mt-5 space-y-2 text-xs text-foreground/80">
              {platforms.conversationsStage.items.map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-border/70 bg-card/70 px-3.5 py-2.5"
                >
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <div
            aria-hidden
            className="hidden items-center justify-center text-muted-foreground/60 lg:flex"
          >
            <ChevronRight className="size-5 rtl:rotate-180" />
          </div>

          {/* Stage 3: Growth & Scale */}
          <article
            className="flex flex-col justify-between rounded-3xl border border-primary/45 p-6"
            style={{
              backgroundImage:
                "radial-gradient(85% 75% at 50% 0%, color-mix(in oklab, var(--primary) 28%, transparent), transparent 75%)",
              backgroundColor: "color-mix(in oklab, var(--card) 90%, transparent)",
            }}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-xs text-primary">{platforms.scaleStage.tag}</span>
                <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <TrendingUp className="size-5" strokeWidth={2} />
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-light">
                {platforms.scaleStage.title}
              </h3>

              <dl className="mt-5 space-y-3 border-t border-primary/20 pt-4">
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-xs text-foreground/75">
                    {platforms.scaleStage.conversationsLabel}
                  </dt>
                  <dd className="font-display text-2xl font-light text-foreground" dir="ltr">
                    {formatInteger(resultTotals.conversations)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-xs text-foreground/75">{platforms.scaleStage.leadsLabel}</dt>
                  <dd className="font-display text-xl font-light text-foreground" dir="ltr">
                    {formatInteger(resultTotals.leads)}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="text-xs text-foreground/75">
                    {platforms.scaleStage.lowestCostLabel}
                  </dt>
                  <dd className="font-mono text-sm font-medium text-primary" dir="ltr">
                    {results.money(formatDecimal(resultTotals.lowestCostPerConversation))}
                  </dd>
                </div>
              </dl>
            </div>

            <a
              href="#results"
              className="mt-6 inline-flex items-center gap-2 text-xs font-medium text-primary transition-opacity hover:opacity-80"
            >
              <span>{platforms.scaleStage.proofLink}</span>
              <ArrowRight className="size-3.5 rtl:rotate-180" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
