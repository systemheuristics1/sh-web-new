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
  // Beside the example chat, under the hero
  showcase: {
    eyebrow: "See it in action",
    captionLead: "Built for",
  },
  problems: {
    eyebrow: "Sound familiar?",
    headingLead: "If this sounds like your week,",
    headingAccent: "we can help.",
    note: "We start with the one that costs your team the most time.",
  },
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
    showcase: {
      headingLead: "Patients get answers,",
      headingAccent: "without the phone queue.",
      description:
        "Bookings, changes, and reminders are handled in WhatsApp, and every change is saved to the patient record. Your front desk steps in only when it's needed.",
      points: [
        "Bookings and changes, day or night",
        "Intake forms sent before the visit",
        "Every change saved to the record",
      ],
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
    tools: [
      "gmail",
      "whatsapp",
      "googlesheets",
      "airtable",
      "stripe",
      "zapier",
    ],
    results: [results[0], results[1]],
    services: ["ai-systems", "custom-software", "integrations-automation"],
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
    showcase: {
      headingLead: "Site updates,",
      headingAccent: "straight from the field.",
      description:
        "Crews report progress from their phones, and the office, the client, and the invoice all stay up to date without a single phone call.",
      points: [
        "Photos and hours logged on site",
        "Clients kept up to date automatically",
        "Invoices drafted when a stage is done",
      ],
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
    tools: [
      "quickbooks",
      "xero",
      "googlesheets",
      "gmail",
      "whatsapp",
      "zapier",
    ],
    // From the Drexel Construction Management case study
    results: [
      {
        industry: "Construction · Project documents",
        problem:
          "Project documents were written by hand, with the same details typed again and formatting that changed from job to job.",
        solution:
          "Built a document platform with reusable templates and a step-by-step wizard that fills in each project's details.",
        result:
          "Project documents now come out of templates as PDF or Word files, consistent on every job.",
      },
    ],
    services: ["custom-software", "integrations-automation", "take-over"],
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

  page("education", {
    icon: "cap",
    hero: {
      headingLead: "Less admin for your school.",
      headingAccent: "More time for teaching.",
      description:
        "We connect admissions, fees, timetables, and messages to parents, and add AI where it saves staff time. Student data stays secure and in your accounts, and your team keeps the final say.",
    },
    showcase: {
      headingLead: "Parents get answers,",
      headingAccent: "without calling the office.",
      description:
        "Questions about fees, timetables, and events are answered in WhatsApp, and bookings go straight into the school's records.",
      points: [
        "Answers at any time of day",
        "Parents' evening slots booked in the chat",
        "Saved to the school's records",
      ],
    },
    problems: [
      {
        title: "Admissions on paper",
        description:
          "Applications and documents arrive by email and on paper, and someone types them in.",
      },
      {
        title: "Fees chased by hand",
        description:
          "Staff send reminders one by one and match payments in spreadsheets.",
      },
      {
        title: "The same questions, all day",
        description:
          "Parents call and message about fees, timetables, and events, and the office stops to answer.",
      },
    ],
    example: {
      kind: "Admissions",
      icon: "flow",
      // The same example as on the Industries page
      demo: rows.education.example.demo,
    },
    tools: [
      "gmail",
      "whatsapp",
      "googlesheets",
      "stripe",
      "quickbooks",
      "zapier",
    ],
    // From the My Digital Self (career coaching) case study
    results: [
      {
        industry: "Education · Coaching and learning",
        problem:
          "Learners worked through a coaching workbook on their own, with too few coaches to guide them one to one.",
        solution:
          "Built an AI mentor that walks learners through each workbook activity and answers questions from the book.",
        result:
          "Learners get guidance at any time of day, and their progress through every activity is saved.",
      },
    ],
    services: ["ai-systems", "custom-software", "integrations-automation"],
    faq: [
      {
        question: "How do you handle student data?",
        answer:
          "Carefully. Access is limited to the staff who need it, data stays in your accounts, and we document who can reach what. If you must meet a specific standard, tell us in the intro and we'll plan around it.",
      },
      {
        question: "Can you work with the school system we already use?",
        answer:
          "Usually, yes. If it can share data, we connect it. If it can't, we'll tell you what's possible before any work starts.",
      },
      {
        question: "Will parents need to learn a new app?",
        answer:
          "Not usually. Messages go by WhatsApp and email, and any portal we build works in the browser on any phone.",
      },
      {
        question: "We're a small school or academy. Is this for us?",
        answer:
          "Yes. We work with teams of 5 to 20, and we start with the one workflow that costs you the most time.",
      },
    ],
  }),
];

// Earlier industry pages and where each one goes now (permanent redirects).
// The industries without a page of their own are listed on /industries.
export const INDUSTRY_MOVED = {
  "ai-automation": "/services/ai-systems",
  fintech: "/industries",
  logistics: "/industries",
  "real-estate": "/industries",
};

export const findIndustryLanding = (slug) =>
  IndustryLandingDetails.find((industry) => industry.slug === slug);
