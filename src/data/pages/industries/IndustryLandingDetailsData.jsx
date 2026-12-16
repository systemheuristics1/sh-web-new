// Copy for the redesigned industry pages (/industries/<slug>).
// One entry per industry on the Industries page (IndustriesLandingData.list):
// the title, photo or chat, workflows, and results come from there, so the
// list and these pages stay in step. Slugs that aren't here (the older pages,
// such as /industries/fintech) still open the previous design.

import { BOOKING_URL, HomeLandingData } from "../home/HomeLandingData";
import { IndustriesLandingData } from "./IndustriesLandingData";

const rows = Object.fromEntries(
  IndustriesLandingData.list.items.map((item) => [item.slug, item]),
);
const results = HomeLandingData.results.items;

// The parts of each page that read the same for every industry
export const IndustryLandingCommon = {
  breadcrumb: { label: "Industries", href: "/industries" },
  cta: { label: "Book a 15-minute intro", href: BOOKING_URL },
  backLink: { label: "See all industries", href: "/industries" },
  build: {
    eyebrow: "What we usually handle",
    headingAccent: "without the busywork.",
  },
  results: {
    eyebrow: "From our work",
    headingLead: "Real results,",
    headingAccent: "for teams like yours.",
    labels: HomeLandingData.results.labels,
  },
  related: {
    eyebrow: "Services that fit",
    headingLead: "What usually helps",
    linkLabel: "Learn more",
  },
  faq: {
    eyebrow: "FAQ",
    headingLead: "Questions from",
  },
};

const page = (slug, details) => ({
  slug,
  title: rows[slug].title,
  summary: rows[slug].description,
  caption: rows[slug].caption,
  image: rows[slug].image,
  chat: rows[slug].chat,
  // The four workflows from the Industries page, in the "builds" list
  builds: rows[slug].workflows.map((work) => ({
    title: work.title,
    description: work.text,
  })),
  ...details,
});

export const IndustryLandingDetails = [
  page("healthcare", {
    icon: "heart",
    hero: {
      headingLead: "Less admin for your clinic.",
      headingAccent: "More time for patients.",
      description:
        "We connect intake, scheduling, records, and messages, and add AI where it saves clinicians time. Patient data stays secure and in your accounts, and you keep the final say.",
    },
    problems: [
      {
        title: "Paper and PDF intake",
        description:
          "Patients fill in forms that someone retypes before the visit.",
      },
      {
        title: "A front desk on the phone all day",
        description:
          "Booking, rescheduling, and reminders take up hours of staff time.",
      },
      {
        title: "Data in too many places",
        description:
          "Records, results, and messages sit in different systems, so nothing shows the full picture.",
      },
    ],
    example: {
      kind: "Patient intake",
      icon: "ai",
      demo: {
        window: "New patient",
        note: "Ready before the visit",
        rows: [
          { label: "Questionnaire filled in", value: "Online, at home" },
          { label: "Added to the record", value: "Automatically" },
          { label: "AI summary drafted", value: "For the clinician" },
          { label: "Doctor reviews", value: "Ready at the visit" },
        ],
      },
    },
    tools: ["gmail", "whatsapp", "googlesheets", "airtable", "stripe", "zapier"],
    results: [results[0], results[1]],
    services: ["ai-agents", "custom-software", "business-automation"],
    faq: [
      {
        question: "How do you handle patient data?",
        answer:
          "Carefully. Access is limited to the people who need it, data stays in your accounts, and we document who can reach what. If your systems must meet a specific standard, tell us in the intro and we'll plan around it.",
      },
      {
        question: "Can you work with the practice software we already use?",
        answer:
          "Usually, yes. If it can share data, we connect it. If it can't, we'll tell you what's possible before any work starts.",
      },
      {
        question: "Will AI make clinical decisions?",
        answer:
          "No. AI drafts summaries and sorts information, and clinicians review it and make every decision.",
      },
      {
        question: "We're a small clinic. Is this for us?",
        answer:
          "Yes. We work with teams of 5 to 20, and we start with the one workflow that costs you the most time.",
      },
    ],
  }),

  page("construction", {
    icon: "tool",
    hero: {
      headingLead: "From quote to invoice.",
      headingAccent: "Without the paperwork.",
      description:
        "We give the office and the field one system for quotes, crews, job progress, and billing, connected to your accounting. Everyone sees the same job, and nothing is typed twice.",
    },
    problems: [
      {
        title: "Quotes take days",
        description:
          "Estimates are rebuilt from scratch in spreadsheets and chased by email.",
      },
      {
        title: "Office and field out of step",
        description:
          "Crews hear about changes by phone, and the office learns about problems too late.",
      },
      {
        title: "Billing lags behind the work",
        description:
          "Invoices wait for paperwork from site, so money comes in late.",
      },
    ],
    example: {
      kind: "Job day",
      icon: "flow",
      demo: {
        window: "On site",
        note: "No paperwork",
        rows: [
          { label: "Crew checks in", value: "From their phone" },
          { label: "Photos and hours logged", value: "On site" },
          { label: "Progress report", value: "Sent to the client" },
          { label: "Invoice raised", value: "When the stage is done" },
        ],
      },
    },
    tools: ["quickbooks", "xero", "googlesheets", "gmail", "whatsapp", "zapier"],
    results: [],
    services: ["custom-software", "business-automation", "sales-automation"],
    faq: [
      {
        question: "Will our crews actually use it on site?",
        answer:
          "We design for the site: few taps, big buttons, works on any phone, and nothing to learn that isn't needed.",
      },
      {
        question: "Can it work with our accounting software?",
        answer:
          "Yes. We connect quotes and invoices to tools like QuickBooks or Xero, so nothing is typed twice.",
      },
      {
        question: "Do we have to replace the tools we already use?",
        answer:
          "No. We connect what works, and replace only what's holding you back, with your approval.",
      },
      {
        question: "How do we get started?",
        answer:
          "Book a 15-minute intro. We'll look at how a job moves from quote to invoice today, and suggest the first step.",
      },
    ],
  }),

  page("hospitality", {
    icon: "bed",
    hero: {
      headingLead: "Bookings around the clock.",
      headingAccent: "Without the extra staff.",
      description:
        "We automate bookings and guest messages on WhatsApp and the web, keep prices and availability the same everywhere, and send every booking straight to your accounts.",
    },
    problems: [
      {
        title: "Messages at all hours",
        description:
          "Guests ask the same questions day and night, and slow replies lose bookings.",
      },
      {
        title: "Prices that don't match",
        description:
          "Rates and availability differ between channels, and staff fix the mistakes by hand.",
      },
      {
        title: "Bookings typed in twice",
        description:
          "Every booking and payment is entered again in the accounting software.",
      },
    ],
    example: {
      kind: "WhatsApp booking",
      icon: "flow",
      demo: {
        window: "Guest enquiry",
        note: "Any time of day",
        rows: [
          { label: "Guest asks", value: "On WhatsApp" },
          { label: "Availability checked", value: "Live rooms and rates" },
          { label: "Booking confirmed", value: "With payment link" },
          { label: "In your accounts", value: "Automatically" },
        ],
      },
    },
    tools: ["whatsapp", "quickbooks", "stripe", "gmail", "googlesheets", "zapier"],
    results: [results[2]],
    services: ["ai-agents", "business-automation", "marketing-automation"],
    faq: [
      {
        question: "Can guests book directly on WhatsApp?",
        answer:
          "Yes. Guests can check availability, ask questions, and book in WhatsApp, and every booking is recorded automatically.",
      },
      {
        question: "What happens with questions the assistant can't answer?",
        answer:
          "It hands the conversation to your staff with the details attached, so guests aren't left waiting.",
      },
      {
        question: "Can it handle seasonal prices and packages?",
        answer:
          "Yes. We set up your rates, seasons, and packages, so every channel quotes the same price.",
      },
      {
        question: "Does it work with our accounting software?",
        answer:
          "Yes. Bookings and payments flow into tools like QuickBooks, so your books stay up to date.",
      },
    ],
  }),
];

export const findIndustryLanding = (slug) =>
  IndustryLandingDetails.find((industry) => industry.slug === slug);
