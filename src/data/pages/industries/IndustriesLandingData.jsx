// Copy for the redesigned Industries page (/industries).
// It builds on the home page copy (HomeLandingData.jsx): the common problems,
// the real results, the Build example, the photos, and the booking link come
// from there, so the pages stay in step.

import { BOOKING_URL, HomeLandingData } from "../home/HomeLandingData";

const homeIndustries = Object.fromEntries(
  HomeLandingData.industries.items.map((item) => [item.slug, item]),
);
const [healthResult, , hospitalityResult] = HomeLandingData.results.items;
// "Quote to invoice", the internal-tools example from the home page
const quoteToInvoice = HomeLandingData.whatWeDo.cards[1].items[0];

export const IndustriesLandingData = {
  hero: {
    eyebrow: "Industries",
    headingLead: "Different industries.",
    headingAccent: "The same tech headaches.",
    srHeading: "Industries: different industries, the same tech headaches.",
    description:
      "Clinics, contractors, and hotels run on very different workflows, but the problems underneath are usually the same: manual work, tools that don't talk to each other, and nobody who owns the tech. We fix those, in the way your industry works.",
    cta: { label: "Book a 15-minute intro", href: BOOKING_URL },
    link: { label: "See our services", href: "/services" },
  },

  // The four problems from the home page, in a compact strip
  pattern: {
    eyebrow: "What we see everywhere",
    headingLead: "Different workflows,",
    headingAccent: "the same four problems.",
    items: HomeLandingData.problems.items,
  },

  list: {
    eyebrow: "Where we work",
    headingLead: "Built around how",
    headingAccent: "your industry works.",
    workLabel: "What we usually handle",
    resultLabel: "From our work",
    problemLabel: "The problem",
    outcomeLabel: "The result",
    exampleLabel: "Example",
    // Link at the end of each row, to /industries/<slug>
    linkLabel: "See how we help",
    items: [
      {
        slug: "healthcare",
        title: "Healthcare",
        caption: homeIndustries.healthcare.caption,
        image: homeIndustries.healthcare.image,
        description:
          "Clinics and care teams run on scheduling, intake, records, and messages that rarely talk to each other. We connect them, keep patient data secure, and add AI where it saves clinicians time.",
        workflows: [
          {
            title: "Patient intake",
            text: "Online forms and questionnaires that land in the right record, not a pile of paper.",
          },
          {
            title: "Scheduling and reminders",
            text: "Bookings, confirmations, and reminders that run without the front desk chasing.",
          },
          {
            title: "Clinical summaries with AI",
            text: "Notes and questionnaires turned into summaries the clinician checks and signs off.",
          },
          {
            title: "Patient portals",
            text: "One secure place for records, results, and messages between patients and doctors.",
          },
        ],
        result: healthResult,
      },
      {
        slug: "construction",
        title: "Construction",
        caption: homeIndustries.construction.caption,
        image: homeIndustries.construction.image,
        description:
          "Construction businesses juggle quotes, crews, materials, and invoices across job sites. We give the office and the field one system, so jobs are scheduled, tracked, and billed without the paperwork.",
        workflows: [
          {
            title: "Quotes and estimates",
            text: "Estimates built from your templates and approved in one tap.",
          },
          {
            title: "Crew scheduling",
            text: "Who's on which job, visible to the office and the field.",
          },
          {
            title: "Job tracking",
            text: "Progress, photos, and hours logged from site and reported automatically.",
          },
          {
            title: "Invoicing",
            text: "Invoices raised as work is done, and synced with your accounts.",
          },
        ],
        example: {
          title: quoteToInvoice.title,
          icon: "tool",
          demo: quoteToInvoice.demo,
        },
      },
      {
        slug: "hospitality",
        title: "Hospitality",
        caption: "Hotels, resorts, and venues",
        // No photo yet: shown as an example booking chat instead. Add an
        // `image: { src, alt }` here to use a photo like the others.
        chat: {
          title: "Booking assistant",
          status: "Replies instantly",
          messages: [
            {
              from: "guest",
              text: "Hi! Do you have a villa free for 2 adults, 12 to 15 March?",
            },
            {
              from: "bot",
              text: "Yes, the Garden Villa is free for those 3 nights. Shall I book it for you?",
            },
            { from: "guest", text: "Yes please!" },
            {
              from: "bot",
              text: "Done. Your confirmation and payment link are on their way.",
            },
          ],
          footer: "Booking saved to your accounts",
        },
        description:
          "Guests expect instant answers and easy booking, while prices and availability change every day. We automate bookings and guest messages, and keep everything in sync with your accounts.",
        workflows: [
          {
            title: "Booking on WhatsApp and the web",
            text: "Guests check availability and book at any hour, in the app they already use.",
          },
          {
            title: "Guest messages with AI",
            text: "Common questions answered straight away, with staff stepping in when needed.",
          },
          {
            title: "Prices and availability",
            text: "Seasonal rates and rooms kept the same everywhere you sell.",
          },
          {
            title: "Bookings into accounts",
            text: "Every booking and payment recorded in your accounting software.",
          },
        ],
        result: hospitalityResult,
      },
    ],
  },

  others: {
    eyebrow: "Other industries",
    title: "We also work with teams in",
    items: ["Fintech", "Education", "Logistics", "Real estate"],
    note: HomeLandingData.industries.note,
  },
};
