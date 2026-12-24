import type { SiteContent } from "@/content";
import { getCanonicalUrl, ogImageUrl, siteName, siteUrl } from "@/lib/site";

const ARABIC_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Alexandria:wght@200..500&family=IBM+Plex+Sans+Arabic:wght@300;400;500&display=swap";

/** Builds localized meta and link tags for TanStack Router route heads. */
export function buildLandingHead(content: SiteContent) {
  const canonicalUrl = getCanonicalUrl(content.locale);
  const alternateOgLocale = content.locale === "en" ? "ar_EG" : "en_US";

  const links = [
    { rel: "canonical", href: canonicalUrl },
    { rel: "alternate", hrefLang: "en", href: `${siteUrl}/` },
    { rel: "alternate", hrefLang: "ar", href: `${siteUrl}/ar` },
    { rel: "alternate", hrefLang: "x-default", href: `${siteUrl}/` },
  ];

  if (content.locale === "ar") {
    links.push({ rel: "stylesheet", href: ARABIC_FONTS_URL });
  }

  return {
    meta: [
      { title: content.meta.title },
      { name: "description", content: content.meta.description },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { property: "og:site_name", content: siteName },
      { property: "og:url", content: canonicalUrl },
      { property: "og:title", content: content.meta.title },
      { property: "og:description", content: content.meta.description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: content.meta.ogLocale },
      { property: "og:locale:alternate", content: alternateOgLocale },
      { property: "og:image", content: ogImageUrl },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: content.meta.title },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: content.meta.title },
      { name: "twitter:description", content: content.meta.description },
      { name: "twitter:image", content: ogImageUrl },
    ],
    links,
  };
}
