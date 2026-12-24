// Campaign results taken from the Ads Manager screenshots the client supplied.
// Figures are copied from the screenshots.
import r01 from "@/assets/result-01.jpg.asset.json";
import r02 from "@/assets/result-02.jpg.asset.json";
import r03 from "@/assets/result-03.jpg.asset.json";
import r04 from "@/assets/result-04.jpg.asset.json";
import r05 from "@/assets/result-05.jpg.asset.json";
import r06 from "@/assets/result-06.jpg.asset.json";
import r07 from "@/assets/result-07.jpg.asset.json";
import r08 from "@/assets/result-08.jpg.asset.json";
import r09 from "@/assets/result-09.jpg.asset.json";
import r10 from "@/assets/result-10.jpg.asset.json";

/** Optimization goal reported by Meta Ads Manager. */
export type CampaignGoal = "messages" | "leads";

/** Numeric record for one Meta campaign screenshot. */
export interface CampaignResult {
  readonly image: string;
  readonly width: number;
  readonly height: number;
  readonly goal: CampaignGoal;
  readonly count: number;
  readonly costPerResult: number;
  readonly spent: number;
  readonly reach: number;
}

/** Aggregated totals computed from the campaign results list. */
export interface ResultTotals {
  readonly conversations: number;
  readonly leads: number;
  readonly lowestCostPerConversation: number;
  readonly campaignCount: number;
}

/** Meta campaigns ordered with the strongest three featured first. */
export const campaignResults: readonly CampaignResult[] = [
  {
    image: r06.url,
    width: 868,
    height: 708,
    goal: "messages",
    count: 12133,
    costPerResult: 4.32,
    spent: 52401,
    reach: 622365,
  },
  {
    image: r05.url,
    width: 921,
    height: 834,
    goal: "leads",
    count: 308,
    costPerResult: 69.84,
    spent: 21511,
    reach: 110593,
  },
  {
    image: r07.url,
    width: 731,
    height: 687,
    goal: "messages",
    count: 6077,
    costPerResult: 3.89,
    spent: 23649,
    reach: 447622,
  },
  {
    image: r04.url,
    width: 1008,
    height: 1088,
    goal: "leads",
    count: 124,
    costPerResult: 21.13,
    spent: 2620,
    reach: 22716,
  },
  {
    image: r08.url,
    width: 828,
    height: 662,
    goal: "messages",
    count: 3267,
    costPerResult: 4.55,
    spent: 14865,
    reach: 247996,
  },
  {
    image: r10.url,
    width: 858,
    height: 827,
    goal: "leads",
    count: 219,
    costPerResult: 66.23,
    spent: 14505,
    reach: 60122,
  },
  {
    image: r03.url,
    width: 981,
    height: 973,
    goal: "messages",
    count: 2847,
    costPerResult: 3.97,
    spent: 11289,
    reach: 110187,
  },
  {
    image: r09.url,
    width: 1169,
    height: 1089,
    goal: "leads",
    count: 97,
    costPerResult: 19.26,
    spent: 1869,
    reach: 18383,
  },
  {
    image: r02.url,
    width: 849,
    height: 1082,
    goal: "leads",
    count: 81,
    costPerResult: 73.6,
    spent: 5962,
    reach: 41005,
  },
  {
    image: r01.url,
    width: 999,
    height: 1037,
    goal: "leads",
    count: 56,
    costPerResult: 52.06,
    spent: 2916,
    reach: 12728,
  },
];

/** Computes aggregated totals across a list of campaign results. */
export function computeResultTotals(results: readonly CampaignResult[]): ResultTotals {
  let conversations = 0;
  let leads = 0;
  let lowestCostPerConversation = Number.POSITIVE_INFINITY;

  for (const item of results) {
    if (item.goal === "messages") {
      conversations += item.count;
      if (item.costPerResult < lowestCostPerConversation) {
        lowestCostPerConversation = item.costPerResult;
      }
    } else {
      leads += item.count;
    }
  }

  return {
    conversations,
    leads,
    lowestCostPerConversation: Number.isFinite(lowestCostPerConversation)
      ? lowestCostPerConversation
      : 0,
    campaignCount: results.length,
  };
}

/** Precomputed totals for the displayed client campaigns. */
export const resultTotals: ResultTotals = computeResultTotals(campaignResults);
