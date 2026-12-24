import { ar } from "./ar";
import { en } from "./en";
import type { Locale, SiteContent } from "./types";

const CONTENT_BY_LOCALE: Record<Locale, SiteContent> = {
  en,
  ar,
};

/** Returns the typed copy object for the requested locale. */
export function getContent(locale: Locale): SiteContent {
  return CONTENT_BY_LOCALE[locale];
}

export type { Locale, SiteContent } from "./types";
