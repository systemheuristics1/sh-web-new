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
    description: "Yours to use with any team, whether or not we work together.",
    sample: {
      title: "Tech Review: Your Plan",
      badge: "Sample",
      groups: [
        {
          title: "What to do, in order",
          type: "chips",
          rows: [
            {
              label: "Customer portal slows down at busy times",
              value: "This week",
              hot: true,
            },
            { label: "CRM and billing don't share data", value: "This month" },
            {
              label: "Automate weekly intake paperwork",
              value: "This quarter",
            },
          ],
        },
        {
          title: "Security status",
          type: "values",
          rows: [
            { label: "Backups", value: "Working, tested" },
            {
              label: "Former contractors' access",
              value: "Needs attention",
              bad: true,
            },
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
    headingLead:
      "Most small businesses outgrow their tech setup before they hire a",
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

  // Draft copy, adapted from AboutData / CaseStudiesData. Card titles and
  // links come from IndustriesData (matched by slug).
  industries: {
    eyebrow: "Industries",
    headingLead: "Different industries, similar",
    headingAccent: "operational challenges.",
    description:
      "Every industry has different workflows, but the underlying problems are often the same: manual processes, disconnected systems, slow handoffs and poor visibility.",
    linkLabel: "Explore",
    // false = cards are not clickable and hide "Explore" (set true to link to /industries/[slug])
    linkCards: false,
    items: [
      {
        slug: "healthcare",
        caption: "Clinicians and care teams",
        description:
          "Connected administrative workflows, communication and operational systems for clinics, hospitals, and care teams.",
        tags: [
          "Administrative workflows",
          "Communication",
          "Scheduling",
          "AI systems",
        ],
        image: {
          src: "/images/pages/case-studies/healthcare.jpg",
          alt: "Smiling doctor in a white coat standing outdoors",
        },
      },
      {
        slug: "construction",
        caption: "Engineers and field crews",
        description:
          "Practical systems for sales, project operations, scheduling and reporting on active job sites.",
        tags: [
          "Sales",
          "Project operations",
          "Scheduling",
          "Reporting & billing",
        ],
        image: {
          src: "/images/pages/case-studies/construction.jpg",
          alt: "Civil engineers and construction workers reviewing plans on site",
        },
      },
    ],
    note: {
      text: "Don't see your industry? Our approach starts with understanding your workflow, not fitting your business into a predefined template.",
      cta: { label: "Book a 15-minute intro", href: "/discovery-call" },
    },
  },

  ownership: {
    eyebrow: "Ownership and security",
    headingLead: "You never lose the",
    headingAccent: "keys",
    headingTail: "to your own business.",
    description:
      "Too many small businesses get burned by agencies that hold code, domains, or accounts hostage. We operate on the opposite rule.",
    items: [
      {
        icon: "code",
        title: "Your code, from day one",
        description:
          "Everything we write is pushed directly to your private repositories.",
      },
      {
        icon: "building",
        title: "Your accounts and billing",
        description:
          "Cloud servers, APIs, and software subscriptions stay in your company's name, never locked behind ours.",
      },
      {
        icon: "exit",
        title: "Walk away cleanly, anytime",
        description:
          "We keep plain-English documentation so any engineer could step in tomorrow if you ever decide to switch.",
      },
    ],
  },

  howItWorks: {
    eyebrow: "How it works",
    headingLead: "Know exactly what you're getting,",
    headingAccent: "before you commit.",
    steps: [
      {
        title: "15-minute intro",
        description:
          "Tell us what you're dealing with. We'll explain how we work and suggest the right next step.",
      },
      {
        title: "Tech review, in 5 working days",
        description:
          "We review your software, security, and bottlenecks, then hand you a plain-English plan: what to fix this week, this month, and this quarter. Use it with us, or take it to any other team.",
      },
      {
        title: "Ongoing ownership",
        description:
          "We step in as your external tech department, with weekly plain-English updates, clear priorities, and zero jargon.",
      },
    ],
    review: {
      eyebrow: "The tech review",
      title: "Know exactly what to fix, in 5 working days.",
      description:
        "A short kickoff call, a hands-on review of your systems, and a walkthrough of your plan. Yours to keep, whether or not we work together.",
      items: [
        "Your systems, explained in plain English",
        "What's at risk: security, backups, and who owns what",
        "What to fix, build, or leave alone: this week, this month, this quarter",
        "If your systems are in good shape, we'll tell you so",
      ],
    },
  },

  results: {
    eyebrow: "Real results",
    headingLead: "Built for teams of 5 to 20 that need things to",
    headingAccent: "just work.",
    labels: {
      problem: "The problem",
      solution: "What we did",
      result: "The result",
    },
    items: [
      {
        industry: "Healthcare · Team of 5–10",
        problem:
          "Manual patient intake and scattered health data slowed doctors down.",
        solution:
          "Built an AI platform for patient intake, clinical summaries, and health goal tracking.",
        result:
          "Clinical summaries now generate automatically from patient questionnaires.",
      },
      {
        industry: "Healthcare · Team of 10–15",
        problem:
          "Blood reports and patient data sat in separate places, with no clear insights.",
        solution:
          "Built one patient platform with AI blood-report analysis and secure doctor-patient chat.",
        result:
          "Patient records, report insights, and care plans now live together in one secure place.",
      },
      {
        industry: "Hospitality · Team of 15–20",
        problem:
          "Manual WhatsApp bookings and complex pricing kept staff busy all day.",
        solution:
          "Built Lesta, an AI booking assistant on WhatsApp, synced with QuickBooks.",
        result:
          "Guests book 24/7 on WhatsApp, and every booking lands in QuickBooks automatically.",
      },
    ],
  },

  // "[Your name]" is a placeholder from the design: replace before launch.
  team: {
    eyebrow: "Who you're working with",
    headingLead: "A dedicated, full-time team, not a rotating pool of",
    headingAccent: "freelancers.",
    description:
      "Led directly by [Your name], our full-time engineering team is based in Lahore, Pakistan, and works directly with US small businesses every day.",
    image: {
      src: "/images/pages/home/team/team.jpg",
      alt: "The System Heuristics engineering team working together at a shared table",
      width: 1400,
      height: 934,
    },
    items: [
      {
        icon: "clock",
        title: "Daily overlap with US business hours",
        description:
          "Real-time Slack, Zoom, and phone availability during your morning and early afternoon.",
      },
      {
        icon: "moon",
        title: "Overnight progress",
        description:
          "Issues flagged at the end of your workday are often fixed and tested before you open your laptop the next morning.",
      },
      {
        icon: "user",
        title: "Direct senior access",
        description:
          "You talk directly to the people designing and maintaining your systems, with no account managers playing telephone.",
      },
    ],
  },

  // Answers come from FaqData (the /faq page), so each one is written once.
  faq: {
    eyebrow: "FAQ",
    headingLead: "Straight",
    headingAccent: "answers.",
    questions: [
      "Do we have to sign a long-term lock-in contract?",
      "What if we just need someone to maintain our current software and fix bugs?",
      "How do communication and time zones work day-to-day?",
      "What happens if something critical breaks during US business hours?",
      "We're not technical. How do we know we're not being overcharged or sold things we don't need?",
    ],
  },
};
