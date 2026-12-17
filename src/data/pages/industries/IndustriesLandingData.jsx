// Copy for the redesigned Industries page (/industries).
// It builds on the home page copy (HomeLandingData.jsx): the common problems,
// the real results, the Build example, the photos, and the booking link come
// from there, so the pages stay in step.

import { BOOKING_URL, HomeLandingData } from "../home/HomeLandingData";

const homeIndustries = Object.fromEntries(
  HomeLandingData.industries.items.map((item) => [item.slug, item]),
);
const [healthResult] = HomeLandingData.results.items;
// "Quote to invoice", the internal-tools example from the home page
const quoteToInvoice = HomeLandingData.whatWeDo.cards[1].items[0];

export const IndustriesLandingData = {
  hero: {
    eyebrow: "Industries",
    headingLead: "Different industries.",
    headingAccent: "The same tech headaches.",
    srHeading: "Industries: different industries, the same tech headaches.",
    description:
      "Clinics, contractors, and schools run on very different workflows, but the problems underneath are usually the same: manual work, tools that don't talk to each other, and nobody who owns the tech. We fix those, in the way your industry works.",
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
        // The example chat on the industry's own page
        chat: {
          title: "Clinic assistant",
          status: "Replies instantly",
          typing: "Typing…",
          messages: [
            {
              from: "patient",
              text: "Hi, can I move my Friday appointment to next week?",
            },
            {
              from: "bot",
              text: "Of course. Tuesday at 10:30 or Wednesday at 2 pm?",
            },
            { from: "patient", text: "Tuesday, please." },
            {
              from: "bot",
              text: "Done, Tuesday at 10:30. Your intake form is on its way.",
            },
          ],
          footer: "Saved to the patient record",
        },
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
        // The example chat on the industry's own page
        chat: {
          title: "Site assistant",
          status: "Replies instantly",
          typing: "Typing…",
          messages: [
            {
              from: "crew",
              text: "Slab on plot 4 is poured. Photos attached.",
            },
            {
              from: "bot",
              text: "Logged with 6 photos. Plot 4 is now 60% done. Tell the client?",
            },
            { from: "crew", text: "Yes, send it." },
            {
              from: "bot",
              text: "Sent. The stage invoice is drafted for the office to approve.",
            },
          ],
          footer: "Job updated and invoice drafted",
        },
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
        slug: "education",
        title: "Education",
        caption: "Schools, academies, and training providers",
        // No photo yet, so the Industries page shows this chat instead.
        // Add an `image: { src, alt }` here to use a photo like the others.
        chat: {
          title: "School assistant",
          status: "Replies instantly",
          // In place of the status while the assistant is typing
          typing: "Typing…",
          messages: [
            { from: "parent", text: "Hi! When is the next parents' evening?" },
            {
              from: "bot",
              text: "Thursday 14 March, from 4 pm. Shall I book you a slot?",
            },
            { from: "parent", text: "Yes please!" },
            {
              from: "bot",
              text: "Done, 4:20 pm with Ms Khan. You'll get a reminder the day before.",
            },
          ],
          footer: "Saved to the school's records",
        },
        description:
          "Schools and training providers run on admissions, fees, timetables, and messages to parents, usually spread across spreadsheets and inboxes. We connect them, so staff spend less time on admin and more on teaching.",
        workflows: [
          {
            title: "Admissions and enrolment",
            text: "Applications, documents, and offers handled online in one place, without paper forms.",
          },
          {
            title: "Fees and invoicing",
            text: "Fee invoices, reminders, and receipts sent on time and matched to payments.",
          },
          {
            title: "Parent messages with AI",
            text: "Common questions about fees, timetables, and events answered straight away, with staff stepping in when needed.",
          },
          {
            title: "Learning portals",
            text: "One place for courses, materials, and progress, for students, teachers, and parents.",
          },
        ],
        // No case study yet, so an example of the work instead
        example: {
          title: "Application to first day",
          icon: "cap",
          demo: {
            window: "New application",
            note: "No paper forms",
            rows: [
              { label: "Application sent", value: "Online form" },
              { label: "Documents checked", value: "Automatically" },
              { label: "Offer sent", value: "With the fee invoice" },
              { label: "Student enrolled", value: "Added to the portal" },
            ],
          },
        },
      },
    ],
  },

  others: {
    eyebrow: "Other industries",
    title: "We also work with teams in",
    items: ["Hospitality", "Fintech", "Logistics", "Real estate"],
    note: HomeLandingData.industries.note,
  },
};
