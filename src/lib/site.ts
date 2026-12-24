import type { Locale } from "@/content/types";

/** Supported social profile keys for footer links and Schema.org `sameAs`. */
export type SocialPlatform = "instagram" | "facebook" | "tiktok";

/** Social profile entry shared by the footer UI and structured data. */
export interface SocialLink {
  readonly id: SocialPlatform;
  readonly label: string;
  readonly url: string;
}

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

/** Official social profile links rendered in the footer. */
export const socialLinks: readonly SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    url: "https://www.instagram.com/arrayagency_/",
  },
  {
    id: "facebook",
    label: "Facebook",
    url: "https://www.facebook.com/share/1Ce7JLxji5/",
  },
];

/** Official social profile URLs emitted as Schema.org `sameAs` links. */
export const socialProfiles: readonly string[] = socialLinks.map((item) => item.url);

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
