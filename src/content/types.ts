/** Supported site locales. */
export type Locale = "en" | "ar";

/** Navigation link entry shared by header and footer. */
export interface NavItem {
  readonly label: string;
  readonly href: string;
}

/** Visual tone for the four marketing capability cards. */
export type MarketingCardTone = "bone" | "card" | "ember" | "emerald";

/** A single card inside the marketing section. */
export interface MarketingCard {
  readonly tag: string;
  readonly tone: MarketingCardTone;
  readonly title: string;
  readonly text: string;
  readonly chips?: readonly string[];
}

/** Icon key for digital solution cards. */
export type DigitalIconKey = "globe" | "dashboard" | "workflow";

/** A single card inside the digital solutions section. */
export interface DigitalItem {
  readonly icon: DigitalIconKey;
  readonly tag: string;
  readonly tile: string;
  readonly title: string;
  readonly text: string;
  readonly chips: readonly string[];
}

/** A single step in the process section. */
export interface ProcessStep {
  readonly name: string;
  readonly text: string;
}

/** A single role in the ARRAY team metaphor. */
export interface TeamRole {
  readonly role: string;
  readonly does: string;
}

/** Icon key for full-color traffic-source platforms. */
export type PlatformKey = "youtube" | "instagram" | "tiktok" | "facebook" | "google" | "snapchat";

/** A single traffic-source platform entry. */
export interface PlatformItem {
  readonly key: PlatformKey;
  readonly name: string;
}

/** A single funnel stage card displaying title and bullet items. */
export interface FunnelStage {
  readonly tag: string;
  readonly title: string;
  readonly items: readonly string[];
}

/** A single question-and-answer pair rendered in the visible FAQ and FAQPage JSON-LD. */
export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

/** Formatting strings for a campaign goal type. */
export interface GoalCopy {
  readonly badge: string;
  readonly unit: string;
  readonly per: (cost: string) => string;
}

/** Complete localized copy contract for the ARRAY landing page. */
export interface SiteContent {
  readonly locale: Locale;
  readonly meta: {
    readonly title: string;
    readonly description: string;
    readonly ogLocale: string;
  };
  readonly header: {
    readonly homeAria: string;
    readonly nav: readonly NavItem[];
    readonly langSwitchLabel: string;
    readonly langSwitchHref: "/" | "/ar";
    readonly cta: string;
    readonly menuLabel: string;
    readonly closeMenuLabel: string;
  };
  readonly hero: {
    readonly eyebrow: string;
    readonly titleLine1: string;
    readonly titleEmphasis: string;
    readonly description: string;
    readonly primaryCta: string;
    readonly secondaryCta: string;
    readonly cardEyebrow: string;
    readonly cardFooter: string;
  };
  readonly strip: {
    readonly marketingLabel: string;
    readonly marketingItems: readonly string[];
    readonly digitalLabel: string;
    readonly digitalItems: readonly string[];
  };
  readonly platforms: {
    readonly eyebrow: string;
    readonly titleLine1: string;
    readonly titleLine2Prefix: string;
    readonly titleHighlight: string;
    readonly sideText: string;
    readonly trafficLabel: string;
    readonly trafficSources: readonly PlatformItem[];
    readonly storeStage: FunnelStage;
    readonly conversationsStage: FunnelStage;
    readonly scaleStage: {
      readonly tag: string;
      readonly title: string;
      readonly conversationsLabel: string;
      readonly leadsLabel: string;
      readonly lowestCostLabel: string;
      readonly proofLink: string;
    };
  };
  readonly results: {
    readonly eyebrow: string;
    readonly titleLine1: string;
    readonly titleLine2Prefix: string;
    readonly titleHighlight: string;
    readonly titleLine2Suffix: string;
    readonly sideText: string;
    readonly totalsLabels: {
      readonly conversations: string;
      readonly leads: string;
      readonly lowestCost: string;
      readonly count: string;
    };
    readonly metaCampaign: string;
    readonly showAll: string;
    readonly showFewer: string;
    readonly goals: {
      readonly messages: GoalCopy;
      readonly leads: GoalCopy;
    };
    readonly money: (amount: string) => string;
    readonly spent: (amount: string) => string;
    readonly reach: (amount: string) => string;
    readonly screenshotAlt: (count: string, unit: string, cost: string) => string;
  };
  readonly marketing: {
    readonly eyebrow: string;
    readonly titleLine1: string;
    readonly titleLine2Prefix: string;
    readonly titleHighlight: string;
    readonly sideText: string;
    readonly cards: readonly MarketingCard[];
  };
  readonly digital: {
    readonly eyebrow: string;
    readonly titleLine1: string;
    readonly titleLine2Prefix: string;
    readonly titleHighlight: string;
    readonly sideText: string;
    readonly items: readonly DigitalItem[];
    readonly footerNote: string;
    readonly cta: string;
  };
  readonly process: {
    readonly eyebrow: string;
    readonly titleLine1: string;
    readonly titleLine2Prefix: string;
    readonly titleHighlight: string;
    readonly sideText: string;
    readonly steps: readonly ProcessStep[];
    readonly alongside: {
      readonly tag: string;
      readonly title: string;
      readonly text: string;
    };
  };
  readonly story: {
    readonly eyebrow: string;
    readonly titleLine1: string;
    readonly titleLine2Prefix: string;
    readonly titleHighlight: string;
    readonly markLabel: string;
    readonly markAlt: string;
    readonly markTitle: string;
    readonly markText: string;
    readonly roles: readonly TeamRole[];
    readonly arrayClosing: string;
  };
  readonly faq: {
    readonly eyebrow: string;
    readonly titleLine1: string;
    readonly titleLine2Prefix: string;
    readonly titleHighlight: string;
    readonly sideText: string;
    readonly items: readonly FaqItem[];
  };
  readonly closing: {
    readonly titleLine1: string;
    readonly titleLine2Prefix: string;
    readonly titleEmphasis: string;
    readonly text: string;
    readonly cta: string;
  };
  readonly footer: {
    readonly tagline: string;
    readonly whatsappLabel: string;
    readonly copyright: (year: number) => string;
  };
}
