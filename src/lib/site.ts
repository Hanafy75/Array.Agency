import type { Locale } from "@/content/types";

/** Site-wide WhatsApp number (digits only, with Egypt country code 20). */
export const whatsappNumber = "201124832394";

const greetings: Record<Locale, string> = {
  en: "Hi ARRAY, I'd like to start a project.",
  ar: "مرحبًا ARRAY، أريد أن أبدأ مشروعًا.",
};

/** Builds the localized WhatsApp chat URL with a prefilled greeting. */
export function getWhatsappUrl(locale: Locale): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(greetings[locale])}`;
}
