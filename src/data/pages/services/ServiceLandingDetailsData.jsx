// Copy for the redesigned service pages (/services/<slug>).
// One entry per Build service on the Services page (HomeLandingData.services):
// the slug, title, icon, and points come from there, so the cards and these
// pages stay in step. Slugs that aren't here (the older pages, such as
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
  page("sales-automation", {
    hero: {
      headingLead: "Every lead followed up.",
      headingAccent: "Without the copy-paste.",
      description:
        "We connect your forms, CRM, email, and calendar, so every lead is captured, qualified, and followed up on time. Your team spends its day selling, not updating spreadsheets.",
    },
    problems: [
      {
        title: "Leads slip through",
        description:
          "Enquiries arrive by form, email, phone, and WhatsApp, and some never make it into the CRM.",
      },
      {
        title: "Follow-ups depend on memory",
        description:
          "Deals go quiet because nobody was reminded to call back at the right time.",
      },
      {
        title: "Nobody trusts the pipeline",
        description:
          "The CRM is updated when someone remembers, so the sales report is always out of date.",
      },
    ],
    builds: {
      "CRM automation":
        "New contacts, deals, and notes created for you, with no double entry.",
      "Lead qualification":
        "Leads scored and sent to the right person, using the rules you set.",
      "Follow-ups":
        "Reminders and emails sent on time, and stopped as soon as the lead replies.",
      "Pipeline automation":
        "Deals move stage when something happens, so your reports stay true.",
    },
    example: {
      kind: "Sales automation",
      icon: "flow",
      demo: {
        window: "New website lead",
        note: "Under a minute",
        rows: [
          { label: "Form submitted", value: "Website" },
          { label: "Added to CRM", value: "With the source" },
          { label: "Scored and assigned", value: "Right sales rep" },
          { label: "Follow-up sent", value: "Automatically" },
        ],
      },
    },
    tools: ["hubspot", "gohighlevel", "zoho", "gmail", "whatsapp", "zapier"],
    faq: [
      {
        question: "Do we have to switch CRMs?",
        answer:
          "No. We work with the CRM you already use, such as HubSpot, GoHighLevel, or Zoho. If it isn't serving you, we'll say so, but the choice is yours.",
      },
      {
        question: "Will automated follow-ups feel robotic to our leads?",
        answer:
          "They're written in your voice and stop as soon as someone replies, so leads talk to a person when it matters.",
      },
      {
        question: "Can it handle leads from WhatsApp and phone calls?",
        answer:
          "Yes, as long as the channel can pass the details on. We connect each source so every lead lands in one place.",
      },
      {
        question: "Who owns the automations once they're built?",
        answer:
          "You do. They run in your accounts, and we document how each one works in plain English.",
      },
    ],
  }),

  page("marketing-automation", {
    hero: {
      headingLead: "The right message,",
      headingAccent: "at the right time.",
      description:
        "We set up campaigns, nurturing, and reporting that run on their own, on the tools you already pay for. Your contacts hear from you when it's relevant, and you can see what's working.",
    },
    problems: [
      {
        title: "Campaigns sent by hand",
        description:
          "Every newsletter and promotion means hours of list exports and manual sends.",
      },
      {
        title: "Everyone gets the same email",
        description:
          "New leads and loyal customers get the same message, so neither feels it was meant for them.",
      },
      {
        title: "No idea what's working",
        description:
          "The numbers live in five dashboards, so decisions come down to guesswork.",
      },
    ],
    builds: {
      "Lead nurturing":
        "Email and message sequences that move new contacts from interested to ready to buy.",
      "Campaign automation":
        "Campaigns started by sign-ups, purchases, or dates, instead of manual sends.",
      "Customer journeys":
        "Welcome, repeat-purchase, and win-back flows that match how your customers behave.",
      Segmentation:
        "Contacts grouped by what they do and buy, and kept up to date on their own.",
    },
    example: {
      kind: "Customer journey",
      icon: "flow",
      demo: {
        window: "New subscriber",
        note: "Runs on its own",
        rows: [
          { label: "Signs up", value: "Website form" },
          { label: "Welcome email", value: "Same minute" },
          { label: "Tagged by interest", value: "From first clicks" },
          { label: "Offer sent", value: "Day 5" },
        ],
      },
    },
    tools: ["hubspot", "gohighlevel", "gmail", "shopify", "zapier", "make"],
    faq: [
      {
        question: "Which email or marketing platform do you use?",
        answer:
          "Yours. We build on the platform you already have, and only suggest a change if it's holding you back.",
      },
      {
        question: "Can you move our contacts and lists from another tool?",
        answer:
          "Yes. We move contacts, tags, and history across, check the result, and protect your sending reputation along the way.",
      },
      {
        question: "Will we be able to edit the campaigns ourselves?",
        answer:
          "Yes. We set things up so your team can change the copy, timing, and offers without calling us.",
      },
      {
        question: "How do we know if it's working?",
        answer:
          "You get a simple report on what was sent, who engaged, and what it led to, in plain English.",
      },
    ],
  }),

  page("ai-agents", {
    hero: {
      headingLead: "AI agents that take on",
      headingAccent: "the repetitive work.",
      description:
        "We build AI agents that answer questions, read documents, and route work, connected to your systems and following your rules. They take the repetitive load off your team, and people stay in charge of the decisions.",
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
    builds: {
      "Sales agents":
        "Answer enquiries, qualify leads, and book calls, day or night.",
      "Support agents":
        "Resolve common questions from your own help content, and hand over to a person when needed.",
      "Knowledge agents":
        "An internal assistant that answers from your documents and policies.",
      "Document agents":
        "Read invoices, forms, and PDFs, and put the details where they belong.",
    },
    example: {
      kind: "Support agent",
      icon: "ai",
      demo: {
        window: "Customer question",
        note: "Answered in seconds",
        rows: [
          { label: "Message arrives", value: "WhatsApp" },
          { label: "Agent checks", value: "Your order system" },
          { label: "Not sure?", value: "Hands to a person" },
          { label: "Customer answered", value: "Same minute" },
        ],
      },
    },
    tools: ["whatsapp", "gmail", "hubspot", "googlesheets", "airtable", "n8n"],
    faq: [
      {
        question: "Is our data used to train public AI models?",
        answer:
          "No. We use providers and settings that don't train on your data, and the agent can only reach the systems you approve.",
      },
      {
        question: "What happens when the agent doesn't know the answer?",
        answer:
          "It says so and hands the conversation to a person, with the context attached. We agree those limits with you before launch.",
      },
      {
        question: "Can we see what the agent is doing?",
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

  page("business-automation", {
    hero: {
      headingLead: "Less admin.",
      headingAccent: "More business.",
      description:
        "We automate the operational, admin, and finance work that eats your team's week: approvals, data entry, notifications, and reports. Your tools stay in sync, and nothing waits on someone remembering.",
    },
    problems: [
      {
        title: "The same data typed twice",
        description:
          "Orders, invoices, and customer details are copied between tools by hand.",
      },
      {
        title: "Approvals stuck in inboxes",
        description:
          "Requests wait for days because the right person never saw them.",
      },
      {
        title: "Reports built every Monday",
        description:
          "Someone spends hours pulling numbers into a spreadsheet before anyone can decide anything.",
      },
    ],
    builds: {
      "Workflow automation":
        "Processes that run from start to finish, without hand-offs between people.",
      Approvals:
        "Requests sent to the right person, with reminders and a clear record.",
      "Data synchronization":
        "Your CRM, accounting, and spreadsheets kept in step automatically.",
      Reporting: "Numbers collected from every tool and delivered on schedule.",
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
    tools: ["zapier", "make", "n8n", "quickbooks", "xero", "googlesheets"],
    faq: [
      {
        question: "Zapier, Make, n8n, or custom code: which do you use?",
        answer:
          "Whichever fits the job and your budget. Simple flows often suit Zapier or Make, while heavier ones may need n8n or custom code. We explain the trade-off before we build.",
      },
      {
        question: "What happens when an automation fails?",
        answer:
          "We add alerts, so failures are caught and fixed quickly instead of quietly losing data.",
      },
      {
        question: "Do we need to change how our team works?",
        answer:
          "Usually very little. We automate the process you have, and tidy it up only where that helps.",
      },
      {
        question: "Who looks after the automations?",
        answer:
          "We can, as part of ongoing support. They also live in your accounts with documentation, so you're never stuck.",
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
    builds: {
      Dashboards:
        "Your key numbers in one place, up to date, instead of pulled together by hand.",
      Portals:
        "Secure places for customers, partners, or patients to log in and get what they need.",
      "Internal applications":
        "Tools for quoting, scheduling, stock, or approvals, built around your process.",
      "SaaS products":
        "From a first version to a product you can sell, built to grow.",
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
          "Yes. That's part of our Run service: we review it, document it, and keep it working before building anything new.",
      },
      {
        question: "What happens after launch?",
        answer:
          "We keep it secure, updated, and working, and keep building as your needs change. Or we hand it over cleanly, if you prefer.",
      },
    ],
  }),
];

export const findServiceLanding = (slug) =>
  ServiceLandingDetails.find((service) => service.slug === slug);
