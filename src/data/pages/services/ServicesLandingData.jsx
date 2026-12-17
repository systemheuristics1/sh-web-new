// Copy for the redesigned Services page (/services).
// It builds on the home page copy (HomeLandingData.jsx): the Run examples, the
// Build service cards and pipelines, and the booking link all come from there,
// so both pages stay in step.

import { BOOKING_URL, HomeLandingData } from "../home/HomeLandingData";

const [runCard, buildCard] = HomeLandingData.whatWeDo.cards;

// The tech review has no page of its own yet, so it points to Contact.
const TECH_REVIEW_URL = "/contact";

export const ServicesLandingData = {
  hero: {
    eyebrow: "Services",
    headingLead: "Run what you have.",
    headingAccent: "Build what's next.",
    srHeading: "Services: run what you have, build what's next.",
    description:
      "One external tech team for the software your business runs on. We take it over, fix it, and keep it secure, then build the tools, automations, and AI systems you need next. You keep your code, your accounts, and the final say.",
    cta: { label: "Book a 15-minute intro", href: BOOKING_URL },
    link: {
      label: "Or start with a tech review",
      href: TECH_REVIEW_URL,
    },
  },

  // The two halves of the page, shown as cards under the hero
  paths: [
    {
      id: "run",
      icon: "shield",
      kicker: "01 · Run",
      title: runCard.title,
      summary: runCard.summary,
      items: runCard.items.map((item) => item.title),
      linkLabel: "See Run services",
    },
    {
      id: "build",
      icon: "wrench",
      kicker: "02 · Build",
      title: buildCard.title,
      summary: buildCard.summary,
      items: HomeLandingData.services.items.map((item) => item.title),
      linkLabel: "See Build services",
    },
  ],

  run: {
    eyebrow: "01 · Run",
    headingLead: "Run and protect",
    headingAccent: "what you have.",
    description:
      "Keep the software you already rely on working, fast, and secure, without hiring an in-house team.",
    includedLabel: "What's included",
    exampleLabel: "Example",
    // The one card's tabs change by themselves; these label the controls
    tabsLabel: "Run services",
    pauseLabel: "Pause the slideshow",
    playLabel: "Play the slideshow",
    // Icons, in order: apps, bug, lock, server. Examples: the home page demos.
    items: runCard.items.map((item, i) => ({
      ...item,
      icon: ["apps", "bug", "lock", "server"][i],
      included: [
        [
          "A full review of your code, hosting, and accounts",
          "Access moved into your company's name",
          "Plain-English notes on how it all fits together",
          "Day-to-day support from the first week",
        ],
        [
          "Bugs fixed in a clear order of priority",
          "Broken integrations repaired and watched",
          "Slow pages and reports made fast",
          "Causes fixed, not just the symptoms",
        ],
        [
          "Security monitoring and alerts",
          "Backups, with restores tested",
          "Software and plugin updates",
          "Access removed when people leave",
        ],
        [
          "Domains and hosting brought into one place",
          "Unused subscriptions cancelled",
          "You as the owner of every account",
          "One record of everything you run",
        ],
      ][i],
    })),
  },

  build: {
    eyebrow: "02 · Build",
    headingLead: "Build what your business",
    headingAccent: "needs next.",
    description:
      "New tools, automations, and AI systems, shaped around how your team works and connected to the software you already use.",
    // The service cards come from HomeLandingData.services
    practice: {
      eyebrow: "In practice",
      title: "What it looks like once it's built",
      description:
        "Work that used to pass between people, inboxes, and spreadsheets runs from start to finish on its own.",
      // One example at a time, moving on by itself; these label the controls
      tabsLabel: "Examples",
      pauseLabel: "Pause the examples",
      playLabel: "Play the examples",
      // Pipelines: the home page Build demos
      items: buildCard.items.map((item, i) => ({
        title: item.title,
        icon: ["tool", "flow", "ai", "sheet"][i],
        demo: item.demo,
      })),
    },
  },

  tools: {
    eyebrow: "Tools we work with",
    headingLead: "We work with the tools",
    headingAccent: "you already use.",
    description:
      "CRMs, accounting, payments, spreadsheets, and messaging. We connect them, so data moves on its own instead of being copied by hand.",
    note: "Don't see yours? If it has an API, we can usually connect it.",
  },

  promise: {
    eyebrow: "With every service",
    headingLead: "The same rules,",
    headingAccent: "whatever we work on.",
    items: [
      {
        icon: "key",
        title: "Your code and accounts stay yours",
        description:
          "Everything we build lives in your repositories and your accounts, in your company's name.",
      },
      {
        icon: "doc",
        title: "Weekly plain-English updates",
        description:
          "What we did, what's next, and anything that needs your decision. No jargon to translate.",
      },
      {
        icon: "check",
        title: "Nothing starts without your yes",
        description:
          "You see a written plan first. Work beyond your agreed scope waits for your approval.",
      },
      {
        icon: "clock",
        title: "Daily overlap with US hours",
        description:
          "Real-time Slack, Zoom, and phone availability during your morning and early afternoon.",
      },
      {
        icon: "user",
        title: "Direct senior access",
        description:
          "You talk to the people designing and maintaining your systems, not an account manager.",
      },
      {
        icon: "exit",
        title: "Walk away cleanly, anytime",
        description:
          "Documentation any engineer could pick up tomorrow, if you ever decide to switch.",
      },
    ],
  },
};
