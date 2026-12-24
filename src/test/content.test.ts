import { describe, expect, it } from "vitest";

import { getContent } from "@/content";
import { resultTotals } from "@/lib/results";
import { buildLandingHead } from "@/lib/seo";
import { getCanonicalUrl, ogImageUrl } from "@/lib/site";

describe("Localized content", () => {
  it("contains Arabic characters in Arabic hero copy", () => {
    const ar = getContent("ar");

    expect(ar.hero.titleLine1).toMatch(/[\u0600-\u06FF]/);
    expect(ar.hero.titleEmphasis).toMatch(/[\u0600-\u06FF]/);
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
  it("builds canonical and OpenGraph image URLs for both locales", () => {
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

    const arHead = buildLandingHead(getContent("ar"));
    expect(arHead.links).toContainEqual({
      rel: "canonical",
      href: "https://array-agency.vercel.app/ar",
    });
    expect(arHead.meta).toContainEqual({
      property: "og:image",
      content: "https://array-agency.vercel.app/og-image.png",
    });
  });
});
