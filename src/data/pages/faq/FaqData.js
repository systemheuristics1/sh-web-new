// FAQ page copy. Questions come from the Theme 11C design (Main.dc.html) and
// from the earlier home FAQ (HomeData.faq) where they still apply.
// Text in [square brackets] is a placeholder from the design: replace it with
// the real value before launch.

export const FaqData = {
  hero: {
    eyebrow: "FAQ",
    headingLead: "Straight",
    headingAccent: "answers.",
    description:
      "Answers to common questions about working with System Heuristics: ownership of your code and accounts, day-to-day support, contracts, and what we build.",
  },

  search: {
    label: "Search questions",
    placeholder: "Search questions, e.g. contract, bugs, time zones",
    empty: "No questions match that search.",
    clear: "Clear search",
  },

  groups: [
    {
      id: "getting-started",
      title: "Getting started",
      items: [
        {
          question:
            "What if we just need someone to maintain our current software and fix bugs?",
          answer:
            "That's a common way to start. We take over what's already running, document it, secure it, and keep it working. New builds are optional and happen only when you decide they're worth it.",
        },
        {
          question: "Do I need to know what technology I need?",
          answer:
            "No. You only need to explain the business problem. As a top software company for custom solutions, we'll help determine whether automation, AI agents, integration or custom software is the right path.",
        },
        {
          question: "Can you work with our existing software?",
          answer:
            "Yes. We integrate and automate many existing business systems rather than replacing everything — a practical approach used by leading software houses for faster ROI.",
        },
        {
          question: "Do you only work with Healthcare and Construction?",
          answer:
            "No. Healthcare and construction are industries where we have deeper experience, but our approach works across industries. We start by understanding your workflow and business problem, then recommend the right automation, AI, or custom software.",
        },
        {
          question: "Do you build custom AI agents?",
          answer:
            "Yes. We design custom AI agents and AI automations for sales, customer support, operations, knowledge management, document processing and other defined workflows.",
        },
      ],
    },
    {
      id: "working-together",
      title: "Working together",
      items: [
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
      ],
    },
    {
      id: "contracts-trust",
      title: "Contracts & trust",
      items: [
        {
          question: "Do we have to sign a long-term lock-in contract?",
          answer:
            "Your code, accounts, and data are never locked up, so you can leave at any time with everything you need. Our monthly arrangement has [your minimum term], and we tell you the exact terms before you commit.",
        },
        {
          question:
            "We're not technical. How do we know we're not being overcharged or sold things we don't need?",
          answer:
            "You see a written plan before any work starts, and every recommendation is explained in plain English. Nothing beyond your agreed monthly scope starts without your approval. The tech review is yours to keep, so you can compare it with any other team's advice.",
        },
      ],
    },
  ],

  aside: {
    title: "Still have a question?",
    text: "Tell us what you're dealing with. We'll explain how we work and suggest the right next step.",
    cta: { label: "Book a 15-minute intro", href: "/discovery-call" },
  },

  cta: {
    headingLead: "Ready to take tech",
    headingAccent: "off your plate?",
    description:
      "Hand off your technical work and keep full control of your business.",
    button: { label: "Book a 15-minute intro", href: "/discovery-call" },
    note: "Tell us what you're dealing with. We'll explain how we work and suggest the right next step.",
    link: {
      label: "Or start with a tech review. Your plan in 5 working days.",
      href: "/tech-review",
    },
  },
};

/** Every question in page order, for the FAQPage JSON-LD. */
export const getFaqItems = () => FaqData.groups.flatMap((group) => group.items);
