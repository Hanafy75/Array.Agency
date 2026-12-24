import type { Locale } from "@/content/types";

/** Canonical production origin (no trailing slash). */
export const siteUrl = "https://array-agency.vercel.app";

/** Canonical brand name used in metadata and structured data. */
export const siteName = "ARRAY Agency";

/** Known brand name variations for search engines and answer engines. */
export const brandAlternateNames: readonly string[] = [
  "ARRAY",
  "array-agency",
  "ARRAY Marketing Agency",
  "وكالة ARRAY",
];

/** Official social profile URLs emitted as Schema.org `sameAs` links when populated. */
export const socialProfiles: readonly string[] = [];

/** Default OpenGraph / Twitter preview image URL. */
export const ogImageUrl = `${siteUrl}/og-image.png`;

/** Site-wide WhatsApp number (digits only, with Egypt country code 20). */
export const whatsappNumber = "201124832394";

const greetings: Record<Locale, string> = {
  en: "Hi ARRAY, I'd like to start a project.",
  ar: "مرحبًا ARRAY، أريد أن أبدأ مشروعًا.",
};

/** Returns the canonical absolute URL for the given locale. */
export function getCanonicalUrl(locale: Locale): string {
  return locale === "en" ? `${siteUrl}/` : `${siteUrl}/ar`;
}

/** Builds the localized WhatsApp chat URL with a prefilled greeting. */
export function getWhatsappUrl(locale: Locale): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(greetings[locale])}`;
}
