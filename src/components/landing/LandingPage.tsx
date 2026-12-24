import { getContent, type Locale } from "@/content";

import { ClosingSection } from "./ClosingSection";
import { DigitalSection } from "./DigitalSection";
import { Hero } from "./Hero";
import { MarketingSection } from "./MarketingSection";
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

  return (
    <div className="relative overflow-x-clip bg-background text-foreground">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[900px]"
        style={{ backgroundImage: "var(--gradient-glow)" }}
      />
      <Hero content={content} />
      <ServicesStrip content={content} />
      <ResultsSection content={content} />
      <MarketingSection content={content} />
      <DigitalSection content={content} />
      <ProcessSection content={content} />
      <StorySection content={content} />
      <ClosingSection content={content} />
      <SiteFooter content={content} />
    </div>
  );
}
