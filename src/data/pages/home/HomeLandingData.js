/* Copy for the redesigned home page (Theme 11C). HomeData.js is kept unused. */
export const HomeLandingData = {
  hero: {
    eyebrow: "Your external tech team",
    headingLead: "Hand off your",
    rotatingWords: [
      "technical work",
      "software",
      "systems",
      "integrations",
      "automations",
    ],
    headingTail: "Keep full control.",
    srHeading: "Hand off your technical work. Keep full control.",
    description:
      "We take ownership of the software your business already runs on, and build the tools, automations, and AI systems you need next. We fix what breaks and keep everything secure. You keep your code, your accounts, and the final say.",
    cta: { label: "Book a 15-minute intro", href: "/discovery-call" },
    note: "Tell us what you're dealing with. We'll explain how we work and suggest the right next step.",
  },

  clients: {
    eyebrow: "Trusted for ongoing systems and builds",
    logos: [
      {
        name: "AIDN",
        logo: "/images/pages/home/clients/aidn.avif",
        caption: "Healthcare · 2 years",
      },
      {
        name: "US Medical Directors",
        logo: "/images/pages/home/clients/usmedical.avif",
        caption: "Medical · 3 years",
      },
      {
        name: "One5 Health",
        logo: "/images/pages/home/clients/one5.avif",
        caption: "Healthcare · 1 year",
      },
      {
        name: "Bayu Lestari Island Resort",
        logo: "/images/pages/home/clients/clients-BayuLestari.avif",
        caption: "Automation · 1 year",
      },
    ],
    quote: {
      text: "An extremely knowledgeable team with both practical and theoretical expertise.",
      author: "Aloysius Fobi, Founder, US Medical Directors",
    },
  },

  review: {
    eyebrow: "Start with a tech review",
    headingLead: "Your written plan in 5 working",
    headingAccent: "days.",
    description:
      "Yours to use with any team, whether or not we work together.",
    sample: {
      title: "Tech Review: Your Plan",
      badge: "Sample",
      groups: [
        {
          title: "What to do, in order",
          type: "chips",
          rows: [
            { label: "Customer portal slows down at busy times", value: "This week", hot: true },
            { label: "CRM and billing don't share data", value: "This month" },
            { label: "Automate weekly intake paperwork", value: "This quarter" },
          ],
        },
        {
          title: "Security status",
          type: "values",
          rows: [
            { label: "Backups", value: "Working, tested" },
            { label: "Former contractors' access", value: "Needs attention", bad: true },
          ],
        },
        {
          title: "Who owns what",
          type: "values",
          rows: [
            { label: "Code", value: "Your repositories" },
            { label: "Cloud servers", value: "Your company account" },
            { label: "Domains", value: "Your registrar login" },
          ],
        },
      ],
    },
    pills: [
      { icon: "heart", text: "Clients stay for years" },
      { icon: "key", text: "Your code and accounts stay yours" },
      { icon: "phone", text: "One team to call when something breaks" },
    ],
    link: { label: "See how the tech review works", href: "/tech-review" },
  },

  problems: {
    eyebrow: "Sound familiar?",
    headingLead: "Most small businesses outgrow their tech setup before they hire a",
    headingHighlight: "CTO.",
    items: [
      {
        icon: "monitor",
        title: "Orphaned software",
        description:
          "An old freelancer or agency built something your business relies on, and now nobody wants to touch it.",
      },
      {
        icon: "link",
        title: "Disconnected tools",
        description:
          "Your team wastes hours every week copying data by hand between your CRM, billing, and spreadsheets.",
      },
      {
        icon: "pause",
        title: "Stalled AI and automation ideas",
        description:
          "You know where automation would save payroll, but you don't have a reliable team to build and maintain it.",
      },
      {
        icon: "alert",
        title: "Vendor finger-pointing",
        description:
          "When something breaks, your hosting provider, software vendor, and developer all blame each other.",
      },
    ],
    cta: { label: "One team can fix all four. Here's how ↓", href: "#what" },
  },

  whatWeDo: {
    eyebrow: "What we do",
    headingLead: "One team to run what you have, and build",
    headingAccent: "what's next.",
    cards: [
      {
        variant: "dark",
        icon: "shield",
        title: "Run and protect what you have",
        items: [
          "Take over existing apps, websites, and internal tools",
          "Fix bugs, broken integrations, and slow performance",
          "Security monitoring, backups, and updates",
          "Clean up messy hosting, domains, and vendor accounts",
        ],
      },
      {
        variant: "light",
        icon: "wrench",
        title: "Build what your business needs next",
        items: [
          "Custom internal tools shaped around how your team actually works",
          "Automated workflows connecting your existing software",
          "Practical AI systems: document processing, lead routing, internal assistants",
          "Reliable software in place of fragile spreadsheets",
        ],
      },
    ],
  },
};
