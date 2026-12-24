// Campaign results taken from the Ads Manager screenshots the client supplied. Figures are copied from the screenshots.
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

export type CampaignResult = {
  image: string;
  width: number;
  height: number;
  goal: "Messages" | "Leads";
  count: string;
  unit: string;
  cost: string;
  spent: string;
  reach: string;
};

export const campaignResults: CampaignResult[] = [
  { image: r06.url, width: 868, height: 708, goal: "Messages", count: "12,133", unit: "conversations started", cost: "EGP 4.32 per conversation", spent: "EGP 52,401 spent", reach: "622,365 people reached" },
  { image: r05.url, width: 921, height: 834, goal: "Leads", count: "308", unit: "website leads", cost: "EGP 69.84 per lead", spent: "EGP 21,511 spent", reach: "110,593 people reached" },
  { image: r07.url, width: 731, height: 687, goal: "Messages", count: "6,077", unit: "conversations started", cost: "EGP 3.89 per conversation", spent: "EGP 23,649 spent", reach: "447,622 people reached" },
  { image: r04.url, width: 1008, height: 1088, goal: "Leads", count: "124", unit: "website leads", cost: "EGP 21.13 per lead", spent: "EGP 2,620 spent", reach: "22,716 people reached" },
  { image: r08.url, width: 828, height: 662, goal: "Messages", count: "3,267", unit: "conversations started", cost: "EGP 4.55 per conversation", spent: "EGP 14,865 spent", reach: "247,996 people reached" },
  { image: r10.url, width: 858, height: 827, goal: "Leads", count: "219", unit: "website leads", cost: "EGP 66.23 per lead", spent: "EGP 14,505 spent", reach: "60,122 people reached" },
  { image: r03.url, width: 981, height: 973, goal: "Messages", count: "2,847", unit: "conversations started", cost: "EGP 3.97 per conversation", spent: "EGP 11,289 spent", reach: "110,187 people reached" },
  { image: r09.url, width: 1169, height: 1089, goal: "Leads", count: "97", unit: "website leads", cost: "EGP 19.26 per lead", spent: "EGP 1,869 spent", reach: "18,383 people reached" },
  { image: r02.url, width: 849, height: 1082, goal: "Leads", count: "81", unit: "website leads", cost: "EGP 73.60 per lead", spent: "EGP 5,962 spent", reach: "41,005 people reached" },
  { image: r01.url, width: 999, height: 1037, goal: "Leads", count: "56", unit: "website leads", cost: "EGP 52.06 per lead", spent: "EGP 2,916 spent", reach: "12,728 people reached" },
];

// Totals of the campaigns above.
export const resultTotals = [
  { value: "24,324", label: "Conversations started" },
  { value: "885", label: "Website leads" },
  { value: "EGP 3.89", label: "Lowest cost per conversation" },
  { value: "10", label: "Campaigns shown below" },
];
