// Copy for the redesigned service pages (/services/<slug>).
// One entry per service on the Services page (HomeLandingData.services): the
// slug, title, icon, and points come from there, so the cards and these pages
// stay in step. Slugs in SERVICE_MOVED forward to the service that replaced
// them; other slugs that aren't here (the older pages, such as
// /services/generative-ai) still open the previous design.

import { BOOKING_URL, HomeLandingData } from "../home/HomeLandingData";

const cards = Object.fromEntries(
  HomeLandingData.services.items.map((item) => [item.slug, item]),
);

// The parts of each page that read the same for every service
export const ServiceLandingCommon = {
  breadcrumb: { label: "Services", href: "/services" },
  cta: { label: "Book a 15-minute intro", href: BOOKING_URL },
  backLink: { label: "See all services", href: "/services" },
  problems: {
    eyebrow: "Sound familiar?",
    headingLead: "If this sounds like your week,",
    headingAccent: "we can help.",
  },
  build: {
    eyebrow: "What we build",
    headingAccent: "done properly.",
    exampleLabel: "Example",
  },
  tools: {
    eyebrow: "Works with",
    note: "And most other tools with an API.",
  },
  faq: {
    eyebrow: "FAQ",
    headingLead: "Questions about",
  },
  related: {
    eyebrow: "More services",
    headingLead: "Other ways we can",
    headingAccent: "help.",
    linkLabel: "Learn more",
  },
};

const page = (slug, details) => ({
  slug,
  title: cards[slug].title,
  icon: cards[slug].icon,
  summary: cards[slug].description,
  ...details,
  // Four of the service card's points, in the card's order, each with a
  // line of detail; a point left out of details.builds is not shown
  builds: cards[slug].points
    .filter((title) => details.builds[title])
    .map((title) => ({ title, description: details.builds[title] })),
});

export const ServiceLandingDetails = [
  page("take-over", {
    hero: {
      headingLead: "Your software, looked after.",
      headingAccent: "Without the stress.",
      description:
        "We take over the apps, websites, and internal tools your business already runs on, even when the original developer is long gone. We document everything, fix what's broken, and keep it secure and up to date. Your code and accounts stay in your name.",
    },
    problems: [
      {
        title: "The developer moved on",
        description:
          "The person who built it has gone, and nobody else knows how it works.",
      },
      {
        title: "Small bugs, real costs",
        description:
          "Features break, integrations stop syncing, and pages slow down, with no one to call.",
      },
      {
        title: "Nobody knows who has access",
        description:
          "Hosting, domains, and logins are spread across old accounts and former staff.",
      },
    ],
    // The parts of this service are things we look after, not build
    buildCopy: { eyebrow: "What we take on" },
    faqTopic: "taking over your software",
    builds: {
      "Handover and documentation":
        "Code, hosting, and logins moved into your name, with plain-English notes on how it all fits together.",
      "Bug fixes and performance":
        "Broken features, failed syncs, and slow pages found and fixed, most urgent first.",
      "Security, backups and updates":
        "Monitoring, tested backups, and updates on schedule, with former staff access removed.",
      "Hosting and account clean-up":
        "Domains, hosting, and subscriptions brought together, with you as the owner of every account.",
    },
    example: {
      kind: "Handover",
      icon: "shield",
      demo: {
        window: "Handover checklist",
        note: "Week 1",
        rows: [
          { label: "Code and repositories", value: "Moved to you" },
          { label: "Hosting and logins", value: "Documented" },
          { label: "How it all fits together", value: "Written up" },
          { label: "Day-to-day support", value: "Live" },
        ],
      },
    },
    tools: [
      "shopify",
      "stripe",
      "hubspot",
      "quickbooks",
      "googlesheets",
      "gmail",
    ],
    faq: [
      {
        question: "Can you take over software someone else built?",
        answer:
          "Yes, whoever built it. We start by reviewing what you have, write up how it works, and tell you plainly what needs attention first.",
      },
      {
        question: "What if the code is a mess?",
        answer:
          "Most inherited code is. We fix what's urgent first, then improve the rest step by step, and only suggest a rewrite when it's truly the better option.",
      },
      {
        question: "Do we keep ownership of everything?",
        answer:
          "Yes. Code, hosting, domains, and logins stay in your company's name, and everything is documented, so you can switch teams whenever you like.",
      },
      {
        question: "What does ongoing maintenance include?",
        answer:
          "Fixes, security monitoring, backups, and updates, within an agreed monthly scope. Anything beyond it waits for your approval.",
      },
    ],
  }),

  page("custom-software", {
    hero: {
      headingLead: "Software shaped",
      headingAccent: "around your business.",
      description:
        "When off-the-shelf tools don't fit, we build dashboards, portals, and internal apps around how your business actually works. The code is yours from day one, and we keep it running after launch.",
    },
    problems: [
      {
        title: "Spreadsheets doing a database's job",
        description:
          "Seven versions of the same file, and nobody is sure which one is right.",
      },
      {
        title: "Tools that almost fit",
        description:
          "You pay for software, then spend every day working around it.",
      },
      {
        title: "No clear view of the business",
        description:
          "Key numbers are scattered, so decisions wait for someone to pull a report.",
      },
    ],
    faqTopic: "custom software",
    builds: {
      "Internal tools":
        "Tools for quoting, scheduling, stock, or approvals, built around your process.",
      Dashboards:
        "Your key numbers in one place, up to date, instead of pulled together by hand.",
      Portals:
        "Secure places for customers, partners, or patients to log in and get what they need.",
      "Spreadsheet replacements":
        "Reliable software in place of the spreadsheets you've outgrown, with one version of the truth.",
    },
    example: {
      kind: "Client portal",
      icon: "tool",
      demo: {
        window: "Client portal",
        note: "One login",
        rows: [
          { label: "Client logs in", value: "Secure" },
          { label: "Sees project status", value: "Up to date" },
          { label: "Uploads documents", value: "In one place" },
          { label: "Pays invoice", value: "Online" },
        ],
      },
    },
    tools: [
      "stripe",
      "quickbooks",
      "xero",
      "googlesheets",
      "airtable",
      "hubspot",
    ],
    faq: [
      {
        question: "Who owns the code?",
        answer:
          "You do, from day one. Everything is pushed to your private repositories and runs in your accounts.",
      },
      {
        question: "How long does a build take?",
        answer:
          "It depends on the scope. We start with a small first version you can use early, then improve it in short steps, with dates agreed up front.",
      },
      {
        question: "Can you take over software another team built?",
        answer:
          "Yes. That's our Take Over and Maintain service: we review it, document it, and keep it working before building anything new.",
      },
      {
        question: "What happens after launch?",
        answer:
          "We keep it secure, updated, and working, and keep building as your needs change. Or we hand it over cleanly, if you prefer.",
      },
    ],
  }),

  page("integrations-automation", {
    hero: {
      headingLead: "Your tools, connected.",
      headingAccent: "Your busywork, automated.",
      description:
        "We connect your CRM, accounting, email, and spreadsheets so data moves on its own, then automate the follow-ups, approvals, campaigns, and reports your team does by hand. Nothing waits on someone remembering.",
    },
    problems: [
      {
        title: "The same data typed twice",
        description:
          "Orders, invoices, and customer details are copied between tools by hand.",
      },
      {
        title: "Leads slip through",
        description:
          "Enquiries arrive by form, email, phone, and WhatsApp, and some never make it into the CRM.",
      },
      {
        title: "Reports built every Monday",
        description:
          "Someone spends hours pulling numbers into a spreadsheet before anyone can decide anything.",
      },
    ],
    faqTopic: "integrations and automation",
    builds: {
      "System integrations":
        "Your CRM, accounting, store, and spreadsheets kept in step, with no copy-paste.",
      "Workflow automation":
        "Approvals, notifications, and hand-offs that run from start to finish on their own.",
      "Sales and CRM automation":
        "Every lead captured, scored, assigned, and followed up on time.",
      "Marketing automation":
        "Nurturing, campaigns, and customer journeys that run on the tools you already pay for.",
    },
    example: {
      kind: "Order to accounts",
      icon: "flow",
      demo: {
        window: "New order",
        note: "No copy-paste",
        rows: [
          { label: "Order placed", value: "Online store" },
          { label: "Invoice created", value: "In accounting" },
          { label: "Stock updated", value: "Inventory sheet" },
          { label: "Team notified", value: "Automatically" },
        ],
      },
    },
    tools: ["zapier", "make", "n8n", "hubspot", "quickbooks", "googlesheets"],
    faq: [
      {
        question: "Zapier, Make, n8n, or custom code: which do you use?",
        answer:
          "Whichever fits the job and your budget. Simple flows often suit Zapier or Make, while heavier ones may need n8n or custom code. We explain the trade-off before we build.",
      },
      {
        question: "Do we have to switch CRMs?",
        answer:
          "No. We work with the CRM you already use, such as HubSpot, GoHighLevel, or Zoho. If it isn't serving you, we'll say so, but the choice is yours.",
      },
      {
        question: "What happens when an automation fails?",
        answer:
          "We add alerts, so failures are caught and fixed quickly instead of quietly losing data.",
      },
      {
        question: "Who owns the automations once they're built?",
        answer:
          "You do. They run in your accounts, and we document how each one works in plain English.",
      },
    ],
  }),

  page("ai-systems", {
    hero: {
      headingLead: "Practical AI that",
      headingAccent: "does real work.",
      description:
        "We build AI systems that read documents, answer questions, and route work, connected to your systems and following your rules. They take the repetitive load off your team, and people stay in charge of the decisions.",
    },
    problems: [
      {
        title: "The same questions, all day",
        description:
          "Your team answers the same enquiries every day instead of the ones that need them.",
      },
      {
        title: "Documents typed in by hand",
        description:
          "Invoices, forms, and reports are read and re-keyed one at a time.",
      },
      {
        title: "Knowledge stuck in people's heads",
        description:
          "When the one person who knows is away, the work waits for them.",
      },
    ],
    faqTopic: "AI systems",
    builds: {
      "Document processing":
        "Invoices, forms, and PDFs read, checked, and filed where they belong.",
      "AI agents":
        "Agents that answer enquiries, qualify leads, and book calls, day or night.",
      "Internal assistants":
        "An assistant that answers your team's questions from your own documents and policies.",
      "Lead routing":
        "New enquiries read, sorted, and sent to the right person straight away.",
    },
    example: {
      kind: "Document processing",
      icon: "ai",
      demo: {
        window: "Supplier invoice",
        note: "Read in seconds",
        rows: [
          { label: "PDF arrives", value: "By email" },
          { label: "AI reads it", value: "Supplier, amount, due date" },
          { label: "Checked", value: "Matches the order" },
          { label: "In accounts", value: "Ready to pay" },
        ],
      },
    },
    tools: ["whatsapp", "gmail", "hubspot", "googlesheets", "airtable", "n8n"],
    faq: [
      {
        question: "Is our data used to train public AI models?",
        answer:
          "No. We use providers and settings that don't train on your data, and the AI can only reach the systems you approve.",
      },
      {
        question: "What happens when the AI isn't sure?",
        answer:
          "It says so and hands the conversation to a person, with the context attached. We agree those limits with you before launch.",
      },
      {
        question: "Can we see what the AI is doing?",
        answer:
          "Yes. Every conversation and action is logged, so you can review it and correct it.",
      },
      {
        question: "What does it cost to run?",
        answer:
          "Running costs depend on how much it's used. We estimate them in your plan before we build, and show you the real numbers each month.",
      },
    ],
  }),
];

// Earlier service pages and the page that replaced each one (permanent
// redirects, so search engines move to the new pages)
export const SERVICE_MOVED = {
  "sales-automation": "integrations-automation",
  "marketing-automation": "integrations-automation",
  "business-automation": "integrations-automation",
  "ai-agents": "ai-systems",
  "generative-ai": "ai-systems",
  "language-processing": "ai-systems",
  "computer-vision": "ai-systems",
  "machine-learning": "ai-systems",
  "ai-driven-security": "ai-systems",
  "data-analytics": "custom-software",
  "web-scraping": "integrations-automation",
  "web-automation": "integrations-automation",
};

export const findServiceLanding = (slug) =>
  ServiceLandingDetails.find((service) => service.slug === slug);
