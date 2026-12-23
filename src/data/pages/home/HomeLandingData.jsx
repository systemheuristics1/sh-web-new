// Copy for the redesigned home page.
// HomePageData.jsx (the previous home page) is still used by other pages.

// "Book a 15-minute intro" and the floating button open the booking page.
// The link is set only in the environment (BOOKING_CALENDAR_LINK, see
// .env.example); next.config.mjs builds it into the site.
export const BOOKING_URL = process.env.BOOKING_CALENDAR_LINK;
// The tech review page
const TECH_REVIEW_URL = "/tech-review";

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
    cta: { label: "Book a 15-minute intro", href: BOOKING_URL },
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
    // Wording matches the tech review card in "How it works"
    steps: [
      {
        title: "Kickoff call",
        text: "A short call about your business and the systems it runs on.",
      },
      {
        title: "Hands-on review",
        text: "We go through your software, security, and bottlenecks.",
      },
      {
        title: "Plan walkthrough",
        text: "We walk you through your written plan, step by step.",
      },
    ],
    sample: {
      title: "Tech Review: Your Plan",
      subtitle: "Delivered in 5 working days",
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
    link: { label: "See how the tech review works", href: TECH_REVIEW_URL },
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
    description:
      "Most teams need both. We look after the systems you have today and build the ones you need next.",
    // Two tabs (Run / Build). Each service has the detail line under its
    // title and a small example screen ("demo") shown beside the list:
    // window title, a note, and rows of label + value (done: ticked).
    cards: [
      {
        variant: "dark",
        icon: "shield",
        label: "Run",
        tab: "Run what you have",
        title: "Run and protect what you have",
        summary:
          "Keep the software you already rely on working, fast, and secure.",
        items: [
          {
            title: "Take over",
            text: "Existing apps, websites, and internal tools",
            demo: {
              window: "Handover checklist",
              note: "Week 1",
              rows: [
                {
                  label: "Code and repositories",
                  value: "Moved to you",
                  done: true,
                },
                {
                  label: "Hosting and logins",
                  value: "Documented",
                  done: true,
                },
                {
                  label: "How it all fits together",
                  value: "Written up",
                  done: true,
                },
                { label: "Day-to-day support", value: "Live", done: true },
              ],
            },
          },
          {
            title: "Fix",
            text: "Bugs, broken integrations, and slow performance",
            demo: {
              window: "Issues",
              note: "This week",
              rows: [
                { label: "Checkout times out", value: "Fixed", done: true },
                { label: "CRM sync stopped", value: "Fixed", done: true },
                {
                  label: "Reports page load",
                  value: "6.2s → 0.8s",
                  done: true,
                },
                { label: "Email bounces", value: "In progress" },
              ],
            },
          },
          {
            title: "Protect",
            text: "Security monitoring, backups, and updates",
            demo: {
              window: "Security",
              note: "Checked daily",
              rows: [
                { label: "Backups", value: "Tested", done: true },
                { label: "Software updates", value: "Up to date", done: true },
                { label: "Former staff access", value: "Removed", done: true },
                { label: "Uptime, 30 days", value: "99.98%", done: true },
              ],
            },
          },
          {
            title: "Clean up",
            text: "Messy hosting, domains, and vendor accounts",
            demo: {
              window: "Accounts",
              note: "Before → after",
              rows: [
                { label: "Domain registrars", value: "4 → 1", done: true },
                { label: "Hosting accounts", value: "3 → 1", done: true },
                {
                  label: "Unused subscriptions",
                  value: "Cancelled",
                  done: true,
                },
                { label: "Owner on every account", value: "You", done: true },
              ],
            },
          },
        ],
      },
      {
        variant: "light",
        icon: "wrench",
        label: "Build",
        tab: "Build what's next",
        title: "Build what your business needs next",
        summary:
          "New tools and automations, shaped around how your team works.",
        // Build examples are drawn as a pipeline: from where work starts
        // (first step) to the result (last step, highlighted)
        items: [
          {
            title: "Internal tools",
            text: "Shaped around how your team actually works",
            demo: {
              window: "Quote to invoice",
              note: "One app, no copy-paste",
              rows: [
                { label: "Quote requested", value: "Web form" },
                { label: "Approved", value: "Manager, one tap" },
                { label: "Job scheduled", value: "Crew calendar" },
                { label: "Invoice sent", value: "Automatically" },
              ],
            },
          },
          {
            title: "Automations",
            text: "Workflows connecting your existing software",
            demo: {
              window: "New enquiry",
              note: "Runs on its own",
              rows: [
                { label: "Form received", value: "09:14" },
                { label: "Added to CRM", value: "09:14" },
                { label: "Assigned to sales", value: "09:14" },
                { label: "Reply sent", value: "09:15" },
              ],
            },
          },
          {
            title: "Practical AI",
            text: "Document processing, lead routing, internal assistants",
            demo: {
              window: "Supplier invoice",
              note: "Read in 3 seconds",
              rows: [
                { label: "PDF arrives", value: "By email" },
                { label: "AI reads it", value: "Supplier, amount, due date" },
                { label: "Checked", value: "Matches the order" },
                { label: "In accounts", value: "Ready to pay" },
              ],
            },
          },
          {
            title: "Beyond spreadsheets",
            text: "Reliable software in place of fragile spreadsheets",
            demo: {
              window: "stock-final-v7.xlsx → Stock app",
              note: "One version",
              rows: [
                { label: "Spreadsheet", value: "7 copies by email" },
                { label: "Imported", value: "2,400 items" },
                { label: "Low stock alerts", value: "On" },
                { label: "Whole team", value: "On their phones" },
              ],
            },
          },
        ],
      },
    ],
  },

  // Set linkCards to true to make the cards link to /industries/<slug>.
  industries: {
    eyebrow: "Industries",
    headingLead: "Different industries, similar",
    headingAccent: "operational challenges.",
    description:
      "Every industry has different workflows, but the underlying problems are often the same: manual processes, disconnected systems, slow handoffs and poor visibility.",
    linkLabel: "Explore",
    linkCards: false,
    items: [
      {
        slug: "healthcare",
        title: "Healthcare",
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
        title: "Construction",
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
      cta: { label: "Book a 15-minute intro", href: BOOKING_URL },
    },
  },

  ownership: {
    eyebrow: "Ownership and security",
    headingLead: "You never lose the",
    headingAccent: "keys",
    headingTail: "to your own business.",
    description:
      "Too many small businesses get burned by agencies that hold code, domains, or accounts hostage. We operate on the opposite rule.",
    rule: "If we part ways tomorrow, everything you own leaves with you, not with us.",
    register: {
      title: "Ownership register",
      subtitle: "Example handover record",
      owner: "Yours",
      rows: [
        {
          icon: "code",
          label: "Code repositories",
          value: "github.com/your-company",
        },
        {
          icon: "globe",
          label: "Domains and DNS",
          value: "Registered to your company",
        },
        {
          icon: "cloud",
          label: "Cloud hosting and billing",
          value: "Paid from your account",
        },
        {
          icon: "key",
          label: "API keys and subscriptions",
          value: "Admin access with your team",
        },
        {
          icon: "doc",
          label: "Handover documentation",
          value: "Written in plain English",
        },
      ],
      footer: { label: "Accounts held by us", value: "0" },
    },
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

  // Bracketed text in the answers is placeholder copy from the design: replace before launch.
  faq: {
    eyebrow: "FAQ",
    headingLead: "Straight",
    headingAccent: "answers.",
    description:
      "The questions small business owners ask us most, answered in plain English.",
    panel: {
      label: "Question",
      helpTitle: "Still have a question?",
      helpText: "Ask us directly on a quick call. No pitch, just answers.",
      cta: { label: "Book a 15-minute intro", href: BOOKING_URL },
    },
    items: [
      {
        question: "Do we have to sign a long-term lock-in contract?",
        answer:
          "Your code, accounts, and data are never locked up, so you can leave at any time with everything you need. Our monthly arrangement has [your minimum term], and we tell you the exact terms before you commit.",
      },
      {
        question:
          "What if we just need someone to maintain our current software and fix bugs?",
        answer:
          "That's a common way to start. We take over what's already running, document it, secure it, and keep it working. New builds are optional and happen only when you decide they're worth it.",
      },
      {
        question: "How do communication and time zones work day-to-day?",
        answer:
          "We overlap with US business hours every day ([your overlap hours]), and you reach the same named lead through [Slack, email, or phone]. Updates come in plain English, with no jargon to translate.",
      },
      {
        question:
          "What happens if something critical breaks during US business hours?",
        answer:
          "Critical issues, such as a system being down, get a response within [your response time]. Lower-priority requests have clear targets too, written into your agreement.",
      },
      {
        question:
          "We're not technical. How do we know we're not being overcharged or sold things we don't need?",
        answer:
          "You see a written plan before any work starts, and every recommendation is explained in plain English. Nothing beyond your agreed monthly scope starts without your approval. The tech review is yours to keep, so you can compare it with any other team's advice.",
      },
    ],
  },

  // Set linkCards to true to make the cards link to /services/<slug>.
  services: {
    eyebrow: "Services",
    headingLead: "One partner across your",
    headingAccent: "business systems.",
    description:
      "We combine strategy, automation, AI and software engineering to improve how businesses sell, market and operate.",
    linkLabel: "Learn more",
    // Each card opens its page (ServiceLandingDetailsData.jsx)
    linkCards: true,
    // group: "run" looks after what a business already has (the Run half of
    // the Services page); "build" makes something new (the Build half)
    items: [
      {
        slug: "take-over",
        group: "run",
        title: "Take Over and Maintain",
        icon: "shield",
        description:
          "Take over existing apps, websites and internal tools, then keep them fixed, secure and up to date.",
        points: [
          "Handover and documentation",
          "Bug fixes and performance",
          "Security, backups and updates",
          "Hosting and account clean-up",
          "Ongoing support",
        ],
      },
      {
        slug: "custom-software",
        group: "build",
        title: "Custom Software and Internal Tools",
        icon: "software",
        description:
          "Dashboards, portals and internal tools built around how your business actually works.",
        points: [
          "Internal tools",
          "Dashboards",
          "Portals",
          "Spreadsheet replacements",
          "SaaS products",
        ],
      },
      {
        slug: "integrations-automation",
        group: "build",
        title: "Integrations and Automation",
        icon: "business",
        description:
          "Connect the tools you already use and automate the sales, marketing and admin work between them.",
        points: [
          "System integrations",
          "Workflow automation",
          "Sales and CRM automation",
          "Marketing automation",
          "Reporting",
        ],
      },
      {
        slug: "ai-systems",
        group: "build",
        title: "AI Systems",
        icon: "ai",
        description:
          "Practical AI for documents, enquiries, lead routing and internal assistants, connected to your systems.",
        points: [
          "Document processing",
          "AI agents",
          "Internal assistants",
          "Lead routing",
          "Support automation",
        ],
      },
    ],
  },

  finalCta: {
    headingLead: "Ready to take tech",
    headingAccent: "off your plate?",
    description:
      "Hand off your technical work and keep full control of your business.",
    button: { label: "Book a 15-minute intro", href: BOOKING_URL },
    note: "Tell us what you're dealing with. We'll explain how we work and suggest the right next step.",
    link: {
      label: "Or start with a tech review. Your plan in 5 working days.",
      href: TECH_REVIEW_URL,
    },
  },
};
