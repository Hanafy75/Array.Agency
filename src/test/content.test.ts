import { describe, expect, it } from "vitest";

import { getContent } from "@/content";
import { resultTotals } from "@/lib/results";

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
