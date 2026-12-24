import type { SiteContent } from "./types";

/** Arabic (simplified Modern Standard Arabic) landing page copy. */
export const ar: SiteContent = {
  locale: "ar",
  meta: {
    title: "وكالة ARRAY | وكالة تسويق وشريك نمو",
    description:
      "وكالة ARRAY (ARRAY Agency) وكالة تسويق في مصر. الاستراتيجية والمحتوى الإبداعي وفيديوهات AI وإعلانات Meta والإنتاج المرئي والمواقع والأنظمة والأتمتة من فريق واحد.",
    ogLocale: "ar_EG",
  },
  header: {
    homeAria: "الصفحة الرئيسية لـ ARRAY",
    nav: [
      { label: "النتائج", href: "#results" },
      { label: "التسويق", href: "#services" },
      { label: "الحلول الرقمية", href: "#digital" },
      { label: "طريقة عملنا", href: "#process" },
      { label: "لماذا ARRAY", href: "#story" },
    ],
    langSwitchLabel: "EN",
    langSwitchHref: "/",
    cta: "ابدأ مشروعك",
    menuLabel: "القائمة",
    closeMenuLabel: "إغلاق",
  },
  hero: {
    eyebrow: "ARRAY · وكالة تسويق",
    titleLine1: "شريكك",
    titleEmphasis: "في النمو.",
    description:
      "نضع الاستراتيجية، ونصنع المحتوى، وندير الإعلانات التي تنمّي علامتك التجارية. والإنتاج المرئي والحلول الرقمية من نفس الفريق.",
    primaryCta: "ابدأ مشروعك",
    secondaryCta: "خدماتنا",
    cardEyebrow: "من حملاتنا",
    cardFooter: "شاهد لقطات Ads Manager",
  },
  strip: {
    marketingLabel: "التسويق",
    marketingItems: ["الاستراتيجية", "المحتوى الإبداعي", "الإعلانات المدفوعة", "الإنتاج المرئي"],
    digitalLabel: "الحلول الرقمية",
    digitalItems: ["المواقع", "الأنظمة", "الأتمتة"],
  },
  platforms: {
    eyebrow: "المنصات ومسار النمو",
    titleLine1: "كل القنوات في",
    titleLine2Prefix: "",
    titleHighlight: "نظام واحد.",
    sideText:
      "ندير إعلاناتك على المنصات التي يتصفحها عملاؤك يوميًا، ثم نربط كل نقرة بمتجرك وواتساب والمبيعات الفعلية.",
    trafficLabel: "مصادر الزيارات",
    trafficSources: [
      { key: "youtube", name: "YouTube" },
      { key: "instagram", name: "Instagram" },
      { key: "tiktok", name: "TikTok" },
      { key: "facebook", name: "Facebook" },
      { key: "google", name: "Google Ads" },
      { key: "snapchat", name: "Snapchat" },
    ],
    storeStage: {
      tag: "01 · المتجر والهبوط",
      title: "مصمّم لتحويل النقرات.",
      items: ["متاجر Shopify والتجارة الإلكترونية", "صفحات هبوط للحملات", "إعداد التتبع والبيكسل"],
    },
    conversationsStage: {
      tag: "02 · المحادثات",
      title: "لا عميل ينتظر بلا رد.",
      items: ["مسارات WhatsApp Business", "تأهيل فوري للعملاء", "توجيه العملاء والمتابعة عبر CRM"],
    },
    scaleStage: {
      tag: "03 · النمو والتوسّع",
      title: "نتائج مقاسة بدقة.",
      conversationsLabel: "محادثة بدأت",
      leadsLabel: "عميل محتمل من الموقع",
      lowestCostLabel: "أقل تكلفة للمحادثة",
      proofLink: "شاهد إثبات Ads Manager",
    },
  },
  results: {
    eyebrow: "النتائج",
    titleLine1: "أرقام حقيقية",
    titleLine2Prefix: "من ",
    titleHighlight: "Ads Manager",
    titleLine2Suffix: " مباشرةً.",
    sideText: "عشر حملات Meta أدرناها لعملائنا، معروضة تمامًا كما تُظهرها المنصة.",
    totalsLabels: {
      conversations: "محادثة بدأت",
      leads: "عميل محتمل من الموقع",
      lowestCost: "أقل تكلفة للمحادثة",
      count: "حملة معروضة أدناه",
    },
    metaCampaign: "حملة Meta",
    showAll: "اعرض الحملات العشر",
    showFewer: "اعرض أقل",
    goals: {
      messages: {
        badge: "رسائل",
        unit: "محادثة بدأت",
        per: (cost) => `${cost} لكل محادثة`,
      },
      leads: {
        badge: "عملاء محتملون",
        unit: "عميل محتمل من الموقع",
        per: (cost) => `${cost} لكل عميل محتمل`,
      },
    },
    money: (amount) => `${amount} جنيه`,
    spent: (amount) => `تم صرف ${amount}`,
    reach: (amount) => `وصلت إلى ${amount} شخص`,
    screenshotAlt: (count, unit, cost) => `لقطة شاشة من Ads Manager: ${count} ${unit}، ${cost}`,
  },
  marketing: {
    eyebrow: "التسويق",
    titleLine1: "التسويق",
    titleLine2Prefix: "",
    titleHighlight: "أولاً.",
    sideText: "أربعة أشياء نقدمها لكل علامة نعمل معها. وهي السبب الذي يدفع العملاء لاختيارنا.",
    cards: [
      {
        tag: "01 · الاستراتيجية",
        tone: "bone",
        title: "خطة قبل أي شيء.",
        text: "ندرس علامتك والسوق والمنافسين، ثم نتفق معك على ما سنفعله وما الذي يجب أن يحققه.",
      },
      {
        tag: "02 · المحتوى الإبداعي",
        tone: "card",
        title: "محتوى مصنوع لعملائك.",
        text: "تصاميم ونصوص وتصاميم AI وفيديوهات AI، مصممة للمنصات التي يقضي فيها عملاؤك وقتهم.",
      },
      {
        tag: "03 · الإعلانات المدفوعة",
        tone: "ember",
        title: "إعلانات نتابع تحسينها.",
        text: "نطلق الحملات، ونراقب ما تحققه، ونوجّه الميزانية نحو ما ينجح.",
        chips: ["Meta", "TikTok", "Google", "Snapchat"],
      },
      {
        tag: "04 · الإنتاج المرئي",
        tone: "emerald",
        title: "تصوير مخصص لحملاتك.",
        text: "نصوّر ونحرّر الفيديوهات والصور التي تقوم عليها إعلاناتك ومحتواك.",
        chips: ["تصوير فيديو", "تصوير فوتوغرافي", "مونتاج"],
      },
    ],
  },
  digital: {
    eyebrow: "الحلول الرقمية",
    titleLine1: "الأدوات",
    titleLine2Prefix: "وراء ",
    titleHighlight: "تسويقك.",
    sideText:
      "معظم الوكالات تتوقف عند الإعلان. نحن نبني أيضًا الموقع الذي يستقبل الزوار والأنظمة التي تتعامل مع العملاء القادمين منه.",
    items: [
      {
        icon: "globe",
        tag: "01 · الويب",
        tile: "bg-bone text-bone-foreground",
        title: "مواقع وصفحات هبوط.",
        text: "صفحات سريعة بُنيت لهدف واحد: تحويل زوار الإعلانات إلى رسائل وعملاء محتملين وطلبات.",
        chips: ["متاجر Shopify", "مواقع شركات", "صفحات هبوط للحملات", "إعداد التتبع"],
      },
      {
        icon: "dashboard",
        tag: "02 · الأنظمة",
        tile: "bg-primary text-primary-foreground",
        title: "أنظمة أعمال.",
        text: "لوحات تحكم وأنظمة حجز وأدوات داخلية مصممة حول طريقة عمل مشروعك.",
        chips: ["لوحات تحكم", "أنظمة حجز", "أدوات داخلية"],
      },
      {
        icon: "workflow",
        tag: "03 · الأتمتة",
        tile: "bg-ember text-ember-foreground",
        title: "الأتمتة.",
        text: "ردود واتساب وتوزيع العملاء المحتملين والمتابعة التلقائية، حتى لا ينتظر أي عميل.",
        chips: ["أتمتة واتساب", "متابعة العملاء", "إعداد CRM"],
      },
    ],
    footerNote: "يبنيها نفس الفريق الذي يدير تسويقك، ليعمل الموقع والإعلانات والتتبع معًا بسلاسة.",
    cta: "تحدّث معنا عن مشروعك",
  },
  process: {
    eyebrow: "طريقة عملنا",
    titleLine1: "خمس خطوات،",
    titleLine2Prefix: "",
    titleHighlight: "بهذا الترتيب.",
    sideText: "لا نصنع محتوى قبل وجود خطة، ولا ننفق على الإعلانات قبل أن يصبح المحتوى جاهزًا.",
    steps: [
      { name: "تحليل", text: "ندرس علامتك والسوق والجمهور الذي تريد الوصول إليه." },
      { name: "تخطيط", text: "استراتيجية واحدة: ماذا نقول، وأين، وكم ننفق." },
      { name: "تنفيذ المحتوى", text: "نصنع التصاميم والمحتوى الذي تتطلبه الخطة." },
      { name: "إطلاق", text: "تنطلق الحملات على القنوات التي اخترناها معًا." },
      { name: "تحسين", text: "نقرأ النتائج ونعدّل كل ما لا يحقق المطلوب." },
    ],
    alongside: {
      tag: "بالتوازي",
      title: "التصوير والبناء",
      text: "التصوير والمواقع والأنظمة تُنفَّذ خطوة بخطوة مع الخطة.",
    },
  },
  story: {
    eyebrow: "لماذا «ARRAY»",
    titleLine1: "الـ Array أجزاء كثيرة",
    titleLine2Prefix: "تصنع ",
    titleHighlight: "شيئًا واحدًا.",
    markLabel: "شعارنا",
    markAlt: "شعار ARRAY: حرف A مكوّن من ضلعين",
    markTitle: "ضلعان، وحرف واحد.",
    markText: "لكل واحد منا دوره المختلف. جميعنا نعمل على نفس العلامة: علامتك.",
    roles: [
      { role: "مخطط استراتيجي", does: "يدرس السوق ويكتب الخطة." },
      { role: "مصمم", does: "يصنع التصاميم والمحتوى، يدويًا وباستخدام AI." },
      { role: "مشتري إعلانات", does: "يدير الإعلانات ويقرأ الأرقام." },
      { role: "مخرج", does: "يصوّر الفيديوهات والصور." },
      { role: "مونتير", does: "يقطّع ويُنهي ما تم تصويره." },
      { role: "مطور", does: "يبني المواقع والأنظمة والأتمتة." },
    ],
    arrayClosing: "فريق واحد على علامتك.",
  },
  faq: {
    eyebrow: "الأسئلة الشائعة",
    titleLine1: "إجابات مباشرة",
    titleLine2Prefix: "عن ",
    titleHighlight: "ARRAY.",
    sideText: "أكثر ما تسأله العلامات التجارية قبل بدء العمل مع وكالة ARRAY.",
    items: [
      {
        question: "ما هي وكالة ARRAY؟",
        answer:
          "وكالة ARRAY (array-agency) هي وكالة تسويق مقرّها مصر تعمل كفريق واحد متكامل، وتتولى الاستراتيجية والمحتوى الإبداعي وتصاميم وفيديوهات AI والإعلانات المدفوعة والإنتاج المرئي والحلول الرقمية تحت سقف واحد.",
      },
      {
        question: "ما الخدمات التي تقدمها وكالة ARRAY؟",
        answer:
          "تقدم ARRAY أربع خدمات تسويق أساسية هي الاستراتيجية والمحتوى الإبداعي (بما في ذلك تصاميم وفيديوهات AI) والإعلانات المدفوعة على Meta (Facebook وInstagram) وTikTok وGoogle وYouTube وSnapchat والإنتاج المرئي (تصوير الفيديو والتصوير الفوتوغرافي والمونتاج)، إلى جانب الحلول الرقمية مثل متاجر Shopify والمواقع وصفحات الهبوط وأنظمة الأعمال وأتمتة WhatsApp Business.",
      },
      {
        question: "هل تبني ARRAY المواقع والأتمتة إلى جانب إدارة الإعلانات؟",
        answer:
          "نعم. إلى جانب إدارة حملات Meta الإعلانية، يبني نفس الفريق مواقع الشركات وصفحات الهبوط مع إعداد التتبع، ولوحات التحكم وأنظمة الحجز والأدوات الداخلية، وأتمتة واتساب ومتابعة العملاء وإعداد CRM ليعمل التسويق والتنفيذ معًا.",
      },
      {
        question: "ما النتائج التي حققتها وكالة ARRAY في حملاتها؟",
        answer:
          "عبر 10 حملات من Meta Ads Manager معروضة في الموقع، حققت ARRAY عدد 24,324 محادثة بدأت و885 عميلًا محتملًا من الموقع، ووصلت أقل تكلفة للمحادثة إلى 3.89 جنيه.",
      },
      {
        question: "أين تقع وكالة ARRAY وما الأسواق التي تخدمها؟",
        answer:
          "مقر وكالة ARRAY في مصر، وتخدم العلامات التجارية في مصر ومنطقة الشرق الأوسط وشمال أفريقيا باللغتين العربية والإنجليزية.",
      },
      {
        question: "كيف نبدأ مشروعًا مع ARRAY؟",
        answer:
          "أرسل رسالة على واتساب توضّح فيها ما تبيعه وما تريد تحقيقه. تعمل ARRAY بخمس خطوات بالترتيب: تحليل، تخطيط، تنفيذ المحتوى، إطلاق، وتحسين، بينما تُنفَّذ أعمال التصوير والمواقع والأنظمة بالتوازي مع الخطة.",
      },
    ],
  },
  closing: {
    titleLine1: "أخبرنا أين تقف",
    titleLine2Prefix: "علامتك ",
    titleEmphasis: "اليوم.",
    text: "أرسل لنا رسالة بما تبيعه وما تريد الوصول إليه، وسنرد عليك بالخطوة الأولى التي نقترحها.",
    cta: "راسلنا على واتساب",
  },
  footer: {
    tagline: "وكالة تسويق مع حلول رقمية، مقرّها مصر.",
    whatsappLabel: "واتساب",
    copyright: (year) => `© ${year} ARRAY`,
  },
};
