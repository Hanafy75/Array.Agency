import { getContent, type Locale } from "@/content";
import { buildLandingSchema, serializeJsonLd } from "@/lib/schema";

import { ClosingSection } from "./ClosingSection";
import { DigitalSection } from "./DigitalSection";
import { FaqSection } from "./FaqSection";
import { Hero } from "./Hero";
import { MarketingSection } from "./MarketingSection";
import { PlatformsFunnelSection } from "./PlatformsFunnelSection";
import { ProcessSection } from "./ProcessSection";
import { ResultsSection } from "./ResultsSection";
import { ServicesStrip } from "./ServicesStrip";
import { SiteFooter } from "./SiteFooter";
import { StorySection } from "./StorySection";

/** Props for the complete localized landing page shell. */
export interface LandingPageProps {
  locale: Locale;
}

/** Composes all sections of the ARRAY landing page for the specified locale. */
export function LandingPage({ locale }: LandingPageProps) {
  const content = getContent(locale);
  const schema = buildLandingSchema(content);

  return (
    <div className="relative overflow-x-clip bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[900px]"
        style={{ backgroundImage: "var(--gradient-glow)" }}
      />
      <main>
        <Hero content={content} />
        <ServicesStrip content={content} />
        <PlatformsFunnelSection content={content} />
        <ResultsSection content={content} />
        <MarketingSection content={content} />
        <DigitalSection content={content} />
        <ProcessSection content={content} />
        <StorySection content={content} />
        <FaqSection content={content} />
        <ClosingSection content={content} />
      </main>
      <SiteFooter content={content} />
    </div>
  );
}
