import type { SiteContent } from "./types";

/** English landing page copy. */
export const en: SiteContent = {
  locale: "en",
  meta: {
    title: "ARRAY Agency | Marketing agency and growth partner",
    description:
      "ARRAY Agency (array-agency) is a marketing agency in Egypt. Strategy, creative, AI videos, Meta ads, media production, websites, systems, and automation from one team.",
    ogLocale: "en_US",
  },
  header: {
    homeAria: "ARRAY home",
    nav: [
      { label: "Results", href: "#results" },
      { label: "Marketing", href: "#services" },
      { label: "Digital solutions", href: "#digital" },
      { label: "How we work", href: "#process" },
      { label: "Why ARRAY", href: "#story" },
    ],
    langSwitchLabel: "عربي",
    langSwitchHref: "/ar",
    cta: "Start a project",
    menuLabel: "Menu",
    closeMenuLabel: "Close",
  },
  hero: {
    eyebrow: "ARRAY · Marketing agency",
    titleLine1: "Your growth",
    titleEmphasis: "partner.",
    description:
      "We set the strategy, make the creative and run the ads that grow your brand. Media production and digital solutions come from the same team.",
    primaryCta: "Start a project",
    secondaryCta: "What we do",
    cardEyebrow: "From our campaigns",
    cardFooter: "See the Ads Manager screenshots",
  },
  strip: {
    marketingLabel: "Marketing",
    marketingItems: ["Strategy", "Creative", "Paid ads", "Media production"],
    digitalLabel: "Digital",
    digitalItems: ["Websites", "Systems", "Automation"],
  },
  platforms: {
    eyebrow: "Platforms & funnel",
    titleLine1: "Every channel into",
    titleLine2Prefix: "",
    titleHighlight: "one system.",
    sideText:
      "We run ads across the platforms your buyers scroll every day, then connect every click to your store, WhatsApp, and real sales.",
    trafficLabel: "Traffic sources",
    trafficSources: [
      { key: "youtube", name: "YouTube" },
      { key: "instagram", name: "Instagram" },
      { key: "tiktok", name: "TikTok" },
      { key: "facebook", name: "Facebook" },
      { key: "google", name: "Google Ads" },
      { key: "snapchat", name: "Snapchat" },
    ],
    storeStage: {
      tag: "01 · Store & Landing",
      title: "Built to convert clicks.",
      items: [
        "Shopify & e-commerce stores",
        "Campaign landing pages",
        "Conversion tracking & pixels",
      ],
    },
    conversationsStage: {
      tag: "02 · Conversations",
      title: "No lead left waiting.",
      items: ["WhatsApp Business flows", "Instant lead qualification", "CRM routing & follow-ups"],
    },
    scaleStage: {
      tag: "03 · Growth & Scale",
      title: "Tracked down to the pound.",
      conversationsLabel: "Conversations started",
      leadsLabel: "Website leads",
      lowestCostLabel: "Lowest cost / conversation",
      proofLink: "See the Ads Manager proof",
    },
  },
  results: {
    eyebrow: "Results",
    titleLine1: "Numbers straight",
    titleLine2Prefix: "from ",
    titleHighlight: "Ads Manager.",
    titleLine2Suffix: "",
    sideText: "Ten Meta campaigns we ran for our clients, shown exactly the way Meta reports them.",
    totalsLabels: {
      conversations: "Conversations started",
      leads: "Website leads",
      lowestCost: "Lowest cost per conversation",
      count: "Campaigns shown below",
    },
    metaCampaign: "Meta campaign",
    showAll: "See all 10 campaigns",
    showFewer: "Show fewer",
    goals: {
      messages: {
        badge: "Messages",
        unit: "conversations started",
        per: (cost) => `${cost} per conversation`,
      },
      leads: {
        badge: "Leads",
        unit: "website leads",
        per: (cost) => `${cost} per lead`,
      },
    },
    money: (amount) => `EGP ${amount}`,
    spent: (amount) => `${amount} spent`,
    reach: (amount) => `${amount} people reached`,
    screenshotAlt: (count, unit, cost) => `Ads Manager screenshot: ${count} ${unit}, ${cost}`,
  },
  marketing: {
    eyebrow: "Marketing",
    titleLine1: "Marketing",
    titleLine2Prefix: "comes ",
    titleHighlight: "first.",
    sideText: "Four things we do for every brand we work with. They are the reason people hire us.",
    cards: [
      {
        tag: "01 · Strategy",
        tone: "bone",
        title: "A plan before anything else.",
        text: "We look at your brand, your market and your competitors, then agree with you on what to do and what it should achieve.",
      },
      {
        tag: "02 · Creative",
        tone: "card",
        title: "Content made for your customers.",
        text: "Designs, copy, AI creatives and AI videos, made for the places your customers already spend their time.",
      },
      {
        tag: "03 · Paid ads",
        tone: "ember",
        title: "Ads we keep adjusting.",
        text: "We launch the campaigns, watch what they bring in and move the budget to what works.",
        chips: ["Meta", "TikTok", "Google", "Snapchat"],
      },
      {
        tag: "04 · Media production",
        tone: "emerald",
        title: "Shot for your campaigns.",
        text: "We shoot and edit the videos and photos your ads and content run on.",
        chips: ["Video shoots", "Photo shoots", "Editing"],
      },
    ],
  },
  digital: {
    eyebrow: "Digital solutions",
    titleLine1: "The tools behind",
    titleLine2Prefix: "your ",
    titleHighlight: "marketing.",
    sideText:
      "Most agencies stop at the ad. We also build the website it lands on and the systems that handle the customers it brings in.",
    items: [
      {
        icon: "globe",
        tag: "01 · Web",
        tile: "bg-bone text-bone-foreground",
        title: "Websites & landing pages.",
        text: "Fast pages built around one goal: turning the visitors our ads bring into messages, leads and orders.",
        chips: ["Shopify stores", "Company websites", "Campaign landing pages", "Tracking setup"],
      },
      {
        icon: "dashboard",
        tag: "02 · Systems",
        tile: "bg-primary text-primary-foreground",
        title: "Business systems.",
        text: "Dashboards, booking and internal tools shaped around how your business already works.",
        chips: ["Dashboards", "Booking systems", "Internal tools"],
      },
      {
        icon: "workflow",
        tag: "03 · Automation",
        tile: "bg-ember text-ember-foreground",
        title: "Automation.",
        text: "WhatsApp replies, lead routing and follow-ups that run on their own, so no customer is left waiting.",
        chips: ["WhatsApp automation", "Lead follow-up", "CRM setup"],
      },
    ],
    footerNote:
      "Built by the same team that runs your marketing, so the site, the ads and the tracking work together.",
    cta: "Talk about a project",
  },
  process: {
    eyebrow: "How we work",
    titleLine1: "Five steps,",
    titleLine2Prefix: "in ",
    titleHighlight: "this order.",
    sideText:
      "We don't make content before there is a plan, and we don't spend on ads before the content is right.",
    steps: [
      {
        name: "Analyse",
        text: "We study your brand, your market and the people you want to reach.",
      },
      { name: "Plan", text: "One strategy: what to say, where to say it and what to spend." },
      { name: "Create", text: "We make the creatives and content the plan calls for." },
      { name: "Launch", text: "The campaigns go live on the channels we chose together." },
      { name: "Improve", text: "We read the results and change what isn't working." },
    ],
    alongside: {
      tag: "Alongside",
      title: "Shoot and build",
      text: "Shoots, websites and systems are built in step with the plan.",
    },
  },
  story: {
    eyebrow: "Why “Array”",
    titleLine1: "An array is many parts",
    titleLine2Prefix: "that make ",
    titleHighlight: "one thing.",
    markLabel: "Our mark",
    markAlt: "The ARRAY mark: a letter A made of two strokes",
    markTitle: "Two strokes, one letter.",
    markText: "Each of us has a different job. All of us work on the same brand: yours.",
    roles: [
      { role: "Strategist", does: "Studies your market and writes the plan." },
      { role: "Designer", does: "Makes the creatives and content, by hand and with AI." },
      { role: "Media buyer", does: "Runs the ads and reads the numbers." },
      { role: "Director", does: "Shoots the videos and photos." },
      { role: "Editor", does: "Cuts and finishes what was shot." },
      { role: "Developer", does: "Builds websites, systems and automations." },
    ],
    arrayClosing: "one team on your brand.",
  },
  faq: {
    eyebrow: "FAQ",
    titleLine1: "Straight answers",
    titleLine2Prefix: "about ",
    titleHighlight: "ARRAY.",
    sideText: "What brands usually ask before starting a project with ARRAY Agency.",
    items: [
      {
        question: "What is ARRAY Agency?",
        answer:
          "ARRAY Agency (array-agency) is a marketing agency based in Egypt that operates as one integrated team. It handles strategy, creative content, AI creatives and videos, paid ads, media production, and digital solutions under one roof.",
      },
      {
        question: "What services does ARRAY Agency offer?",
        answer:
          "ARRAY offers four core marketing services—Strategy, Creative (including AI creatives and AI videos), Paid Ads across Meta (Facebook & Instagram), TikTok, Google & YouTube, and Snapchat, and Media Production (video shoots, photo shoots, and editing)—alongside digital solutions covering Shopify & e-commerce stores, websites, landing pages, business systems, and WhatsApp Business automation.",
      },
      {
        question: "Does ARRAY build websites and automation as well as running ads?",
        answer:
          "Yes. Alongside managing Meta ad campaigns, the same team builds company websites, campaign landing pages with tracking setup, dashboards, booking and internal systems, WhatsApp automation, lead follow-ups, and CRM setups so marketing and execution work together.",
      },
      {
        question: "What campaign results has ARRAY Agency achieved?",
        answer:
          "Across 10 Meta Ads Manager campaigns shown on the site, ARRAY generated 24,324 messaging conversations started and 885 website leads, with the lowest cost per conversation reaching EGP 3.89.",
      },
      {
        question: "Where is ARRAY based and which markets do you serve?",
        answer:
          "ARRAY Agency is based in Egypt and serves brands across Egypt and the MENA region in both Arabic and English.",
      },
      {
        question: "How do we start a project with ARRAY?",
        answer:
          "Send a message on WhatsApp with what you sell and what you want to achieve. ARRAY follows a five-step order—Analyse, Plan, Create, Launch, and Improve—while shoots, websites, and systems are built in step with the plan.",
      },
    ],
  },
  closing: {
    titleLine1: "Tell us where",
    titleLine2Prefix: "your brand ",
    titleEmphasis: "is today.",
    text: "Send us a message with what you sell and what you want to reach. We'll reply with how we would start.",
    cta: "Message us on WhatsApp",
  },
  footer: {
    tagline: "A marketing agency with digital solutions, based in Egypt.",
    whatsappLabel: "WhatsApp",
    copyright: (year) => `© ${year} ARRAY`,
  },
};
