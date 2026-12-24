import type { SiteContent } from "@/content";
import {
  brandAlternateNames,
  getCanonicalUrl,
  getWhatsappUrl,
  ogImageUrl,
  siteName,
  siteUrl,
  socialProfiles,
} from "@/lib/site";

/** Builds a Schema.org JSON-LD graph for SEO, AEO (FAQPage), and GEO entity clarity. */
export function buildLandingSchema(content: SiteContent) {
  const canonicalUrl = getCanonicalUrl(content.locale);
  const organizationId = `${siteUrl}/#organization`;
  const websiteId = `${siteUrl}/#website`;

  const organization: Record<string, unknown> = {
    "@type": "ProfessionalService",
    "@id": organizationId,
    name: siteName,
    alternateName: brandAlternateNames,
    url: `${siteUrl}/`,
    logo: `${siteUrl}/favicon.png`,
    image: ogImageUrl,
    description: content.meta.description,
    areaServed: [
      { "@type": "Country", name: "Egypt" },
      { "@type": "Place", name: "MENA" },
    ],
    knowsLanguage: ["en", "ar"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      url: getWhatsappUrl(content.locale),
      availableLanguage: ["English", "Arabic"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "ARRAY Agency Services",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Marketing",
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Strategy" } },
            {
              "@type": "Offer",
              itemOffered: { "@type": "Service", name: "Creative & AI Content" },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Paid Ads (Meta, TikTok, Google & YouTube, Snapchat)",
              },
            },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Media Production" } },
          ],
        },
        {
          "@type": "OfferCatalog",
          name: "Digital Solutions",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Shopify Stores, Websites & Landing Pages",
              },
            },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business Systems" } },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "WhatsApp Business Automation & CRM",
              },
            },
          ],
        },
      ],
    },
  };

  if (socialProfiles.length > 0) {
    organization["sameAs"] = socialProfiles;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: siteName,
        alternateName: brandAlternateNames,
        url: `${siteUrl}/`,
        inLanguage: ["en", "ar"],
        publisher: { "@id": organizationId },
      },
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: content.meta.title,
        description: content.meta.description,
        inLanguage: content.locale,
        isPartOf: { "@id": websiteId },
        about: { "@id": organizationId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: ogImageUrl,
          width: 1200,
          height: 630,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        inLanguage: content.locale,
        mainEntity: content.faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

/** Safely serializes JSON-LD so embedded `<` characters cannot break out of a script tag. */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
