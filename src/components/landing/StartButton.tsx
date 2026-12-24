import type { ReactNode } from "react";

import type { Locale } from "@/content";
import { getWhatsappUrl } from "@/lib/site";

import { Arrow } from "./Arrow";

/** Props for the primary WhatsApp CTA button. */
export interface StartButtonProps {
  locale: Locale;
  tone?: "ember" | "bone";
  children: ReactNode;
}

/** Pill-shaped call-to-action button linking to ARRAY's WhatsApp chat. */
export function StartButton({ locale, tone = "ember", children }: StartButtonProps) {
  const tones = {
    ember: "bg-ember text-ember-foreground",
    bone: "bg-bone text-bone-foreground",
  };
  const arrows = {
    ember: "bg-bone text-ember",
    bone: "bg-ember text-ember-foreground",
  };

  return (
    <a
      href={getWhatsappUrl(locale)}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex items-center gap-3 rounded-full py-1.5 ps-5 pe-1.5 text-xs font-medium tracking-wide uppercase ${tones[tone]}`}
    >
      {children}
      <Arrow className={arrows[tone]} />
    </a>
  );
}
