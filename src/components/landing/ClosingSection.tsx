import markUrl from "@/assets/brand/array-mark.png";
import type { SiteContent } from "@/content";

import { StartButton } from "./StartButton";

/** Props for the closing call-to-action banner. */
export interface ClosingSectionProps {
  content: SiteContent;
}

/** Final conversion section inviting brands to message ARRAY on WhatsApp. */
export function ClosingSection({ content }: ClosingSectionProps) {
  const { closing, locale } = content;

  return (
    <section className="relative mx-auto max-w-6xl px-3 py-16 sm:px-6 sm:py-24">
      <div className="relative overflow-hidden rounded-3xl bg-emerald-deep/50 px-6 py-16 text-center sm:py-24">
        <img src={markUrl} alt="" loading="lazy" className="mx-auto h-14 w-auto" />
        <h2 className="display mx-auto mt-8 max-w-3xl text-4xl sm:text-6xl">
          {closing.titleLine1}
          <br />
          {closing.titleLine2Prefix}
          <em className="font-extralight">{closing.titleEmphasis}</em>
        </h2>
        <p className="mx-auto mt-5 max-w-sm text-sm leading-relaxed text-foreground/75">
          {closing.text}
        </p>
        <div className="mt-8 flex justify-center">
          <StartButton locale={locale} tone="bone">
            {closing.cta}
          </StartButton>
        </div>
      </div>
    </section>
  );
}
