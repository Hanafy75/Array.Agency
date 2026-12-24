import { describe, expect, it } from "vitest";

import { getContent } from "@/content";
import { resultTotals } from "@/lib/results";
import { buildLandingSchema, serializeJsonLd } from "@/lib/schema";
import { buildLandingHead } from "@/lib/seo";
import { getCanonicalUrl, ogImageUrl } from "@/lib/site";

describe("Localized content", () => {
  it("contains Arabic characters in Arabic hero and FAQ copy", () => {
    const en = getContent("en");
    const ar = getContent("ar");

    expect(ar.hero.titleLine1).toMatch(/[\u0600-\u06FF]/);
    expect(ar.hero.titleEmphasis).toMatch(/[\u0600-\u06FF]/);
    expect(en.faq.items).toHaveLength(6);
    expect(ar.faq.items).toHaveLength(6);

    for (const item of ar.faq.items) {
      expect(item.question).toMatch(/[\u0600-\u06FF]/);
      expect(item.answer).toMatch(/[\u0600-\u06FF]/);
    }
  });
});

describe("Campaign result totals", () => {
  it("computes the expected totals from the 10 Meta campaigns", () => {
    expect(resultTotals.conversations).toBe(24324);
    expect(resultTotals.leads).toBe(885);
    expect(resultTotals.lowestCostPerConversation).toBe(3.89);
    expect(resultTotals.campaignCount).toBe(10);
  });
});

describe("SEO metadata", () => {
  it("builds canonical, robots, and OpenGraph image tags for both locales", () => {
    expect(getCanonicalUrl("en")).toBe("https://array-agency.vercel.app/");
    expect(getCanonicalUrl("ar")).toBe("https://array-agency.vercel.app/ar");
    expect(ogImageUrl).toBe("https://array-agency.vercel.app/og-image.png");

    const enHead = buildLandingHead(getContent("en"));
    expect(enHead.links).toContainEqual({
      rel: "canonical",
      href: "https://array-agency.vercel.app/",
    });
    expect(enHead.meta).toContainEqual({
      property: "og:image",
      content: "https://array-agency.vercel.app/og-image.png",
    });
    expect(enHead.meta).toContainEqual({
      name: "robots",
      content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    });

    const arHead = buildLandingHead(getContent("ar"));
    expect(arHead.links).toContainEqual({
      rel: "canonical",
      href: "https://array-agency.vercel.app/ar",
    });
    expect(arHead.meta).toContainEqual({
      property: "og:image",
      content: "https://array-agency.vercel.app/og-image.png",
    });
    expect(arHead.meta).toContainEqual({
      name: "robots",
      content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    });
  });

  it("builds valid JSON-LD graphs with FAQPage parity for both locales", () => {
    for (const locale of ["en", "ar"] as const) {
      const schema = buildLandingSchema(getContent(locale));
      const parsed = JSON.parse(serializeJsonLd(schema)) as {
        "@graph": Array<{ "@type": string; mainEntity?: unknown[]; sameAs?: string[] }>;
      };
      const types = parsed["@graph"].map((node) => node["@type"]);

      expect(types).toEqual(["ProfessionalService", "WebSite", "WebPage", "FAQPage"]);

      const orgNode = parsed["@graph"].find((node) => node["@type"] === "ProfessionalService");
      expect(orgNode?.sameAs).toEqual([
        "https://www.instagram.com/arrayagency_/",
        "https://www.facebook.com/share/1Ce7JLxji5/",
      ]);

      const faqNode = parsed["@graph"].find((node) => node["@type"] === "FAQPage");
      expect(faqNode?.mainEntity).toHaveLength(6);
    }
  });
});
