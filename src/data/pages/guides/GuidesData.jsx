// Copy for the Guides pages (/guides and /guides/<slug>): plain-English
// answers to the questions buyers ask before hiring a tech team.
// Each guide is written answer-first: the hero gives the short answer, and
// every section opens with a one- or two-sentence answer before the detail.
// Facts come from the rest of the site (the tech review, the ownership rule,
// the handover checklist), so the wording stays the same everywhere.

import { BOOKING_URL, HomeLandingData } from "../home/HomeLandingData";
import { TopicPagesData } from "../topics/TopicPagesData";

const book = { label: "Book a 15-minute intro", href: BOOKING_URL };
const { review, howItWorks } = HomeLandingData;
const reviewAreas = TopicPagesData.techReview.areas.items;
const [handover] = HomeLandingData.whatWeDo.cards[0].items;

// Your own starting price for monthly maintenance, such as "from $X a month".
// Left empty, the price line is not shown on the cost guide.
const MAINTENANCE_PRICE = "";

// Date the guides were last checked; change it when you edit them
const UPDATED = "2026-12-23";

export const GuidesCommon = {
  breadcrumb: { label: "Guides", href: "/guides" },
  cta: book,
  factsLabel: "Key facts",
  faq: {
    eyebrow: "More questions",
    headingLead: "Quick",
    headingAccent: "answers.",
  },
  related: {
    eyebrow: "Read next",
    headingLead: "Related",
    headingAccent: "reading.",
  },
  updatedLabel: "Last updated",
  readLabel: "Read the guide",
  // Shown above the last-updated date on every guide
  byline: { label: "By the System Heuristics team", href: "/about-us" },
  // The "Guides" block on other pages (GUIDES_ON below)
  links: {
    eyebrow: "Guides",
    headingLead: "Questions owners",
    headingAccent: "ask first.",
    allLabel: "See all guides",
  },
};

export const Guides = [
  {
    slug: "take-over-app-developer-left",
    question: "Can someone take over my app if the developer left?",
    headingLead: "Can someone take over your app",
    headingAccent: "if the developer left?",
    answer:
      "Yes. Another team can take over your app even when the original developer is gone and nothing is written down. The work starts by moving the code and accounts into your name, then writing up how it all works, then fixing what's most urgent.",
    link: { label: "See Take Over and Maintain", href: "/services/take-over" },
    metaTitle: "Can Someone Take Over My App If the Developer Left?",
    metaDescription:
      "Yes. Here's how a new team takes over an app when the original developer is gone: what to hand over, what happens in week one, and what it costs to keep running.",
    keywords:
      "take over my app, developer left, abandoned app, inherit codebase, app maintenance, software takeover",
    updated: UPDATED,
    facts: [
      { label: "Where to start", value: "A tech review: your plan in 5 working days" },
      { label: "Week one", value: "Code, hosting, and logins moved to you and documented" },
      { label: "Who owns it", value: "You: code in your repositories, accounts in your name" },
      { label: "A full rewrite?", value: "Only when it's truly the better option" },
    ],
    sections: [
      {
        heading: "What do I need to hand over?",
        answer:
          "Whatever access you still have. A login to the hosting, the domain, or the code is enough to start, and the rest can be recovered one account at a time.",
        points: [
          "The hosting or cloud account the app runs on",
          "The domain registrar login",
          "The code repository (GitHub, GitLab, or Bitbucket), or a copy of the code",
          "App store accounts, if it's a mobile app",
          "Paid services the app uses, such as payments, email, or maps",
        ],
        text: "If the old developer set up an account in their own name, the handover includes moving it to your company.",
      },
      {
        heading: "What happens in the first week?",
        answer:
          "The first job is making sure you control everything, before anything is changed.",
        points: handover.demo.rows.map((row) => `${row.label}: ${row.value.toLowerCase()}`),
      },
      {
        heading: "What if the code is a mess?",
        answer:
          "Most inherited code is. We fix what's urgent first, then improve the rest step by step, and only suggest a rewrite when it's truly the better option.",
      },
      {
        heading: "How do I find out what state it's in?",
        answer: `Start with a tech review. In 5 working days you get a plain-English plan: what to fix this week, this month, and this quarter.`,
        text: "The plan is yours to use with any team, whether or not we work together.",
        link: { label: "See the tech review", href: "/tech-review" },
      },
      {
        heading: "What does ongoing support look like?",
        answer:
          "Fixes, security monitoring, backups, and updates, within an agreed monthly scope. Anything beyond it waits for your approval.",
        points: HomeLandingData.team.items.map((item) => item.title),
      },
    ],
    faq: [
      {
        question: "Can you take over software someone else built?",
        answer:
          "Yes, whoever built it. We start by reviewing what you have, write up how it works, and tell you plainly what needs attention first.",
      },
      {
        question: "What if there's no documentation at all?",
        answer:
          "That's common. Writing up how the app works is part of the handover, in plain English, so any engineer could pick it up later.",
      },
      {
        question: "Do we keep ownership of everything?",
        answer:
          "Yes. Code, hosting, domains, and logins stay in your company's name, and everything is documented, so you can switch teams whenever you like.",
      },
    ],
    related: [
      { label: "Take Over and Maintain", href: "/services/take-over" },
      { label: "How do I make sure I own my code?", href: "/guides/own-your-code" },
      { label: "How much does it cost to maintain a custom app?", href: "/guides/cost-to-maintain-custom-app" },
    ],
  },

  {
    slug: "cost-to-maintain-custom-app",
    question: "How much does it cost to maintain a custom app?",
    headingLead: "How much does it cost to",
    headingAccent: "maintain a custom app?",
    answer:
      "It depends on what the app runs on, how often it changes, and how fast problems need fixing. A common industry rule of thumb is 15 to 20% of the original build cost each year, plus hosting and the paid services the app uses.",
    link: { label: "Get a plan for your app", href: "/tech-review" },
    metaTitle: "How Much Does It Cost to Maintain a Custom App?",
    metaDescription:
      "What app maintenance costs, what you're paying for, what makes it cost more, and how to keep it down. A plain-English guide for small business owners.",
    keywords:
      "app maintenance cost, software maintenance cost, cost to maintain an app, custom software maintenance pricing, website maintenance cost",
    updated: UPDATED,
    facts: [
      { label: "Rule of thumb", value: "15 to 20% of the build cost, each year" },
      { label: "Three parts", value: "Running costs, upkeep, and changes" },
      ...(MAINTENANCE_PRICE
        ? [{ label: "Our maintenance", value: MAINTENANCE_PRICE }]
        : []),
      { label: "Hosting", value: "Billed to your own accounts, so you see the real cost" },
      { label: "No surprises", value: "Nothing beyond the agreed scope starts without your approval" },
    ],
    sections: [
      {
        heading: "What are you actually paying for?",
        answer: "Maintenance costs come in three parts: running costs, upkeep, and changes.",
        points: [
          "Running costs: hosting, domains, and the paid services the app uses, such as email, payments, or AI",
          "Upkeep: bug fixes, security updates, tested backups, and monitoring, so the app keeps working",
          "Changes: new features and improvements, which you approve one at a time",
        ],
      },
      {
        heading: "What makes maintenance cost more?",
        answer:
          "Old, undocumented code and lots of connections to other systems are the biggest drivers.",
        points: [
          "No documentation, so time goes into working out how things fit",
          "Outdated software that needs catching up on security updates",
          "Many integrations, such as a CRM, billing, or payments, that break when the other side changes",
          "Faster fix times: round-the-clock cover costs more than business hours",
        ],
      },
      {
        heading: "How can I keep the cost down?",
        answer:
          "Fix the urgent things first, stop paying for what nobody uses, and keep everything in accounts you own.",
        points: [
          "Cancel subscriptions nobody uses",
          "Bring scattered hosting, domains, and vendor accounts together",
          "Document the app once, so nobody pays to work it out again",
          "Agree a monthly scope, so you know the cost in advance",
        ],
      },
      {
        heading: "How does System Heuristics price maintenance?",
        answer: [
          "As an agreed monthly scope that covers fixes, security monitoring, backups, and updates. Anything beyond it waits for your approval.",
          MAINTENANCE_PRICE && `Plans start ${MAINTENANCE_PRICE}.`,
        ]
          .filter(Boolean)
          .join(" "),
        text: "Hosting and services are paid from your own company accounts, not ours, so you always see the real numbers.",
      },
      {
        heading: "How do I get a real number for my app?",
        answer:
          "Start with a tech review. We look at your app and hand you a written plan, with priorities, in 5 working days.",
        link: { label: "See the tech review", href: "/tech-review" },
      },
    ],
    faq: [
      {
        question: "Is maintaining an app cheaper than rebuilding it?",
        answer:
          "Usually, yes. We only suggest a rewrite when it's truly the better option, and we explain why in plain English before you decide.",
      },
      {
        question: "Do we pay for hosting separately?",
        answer:
          "Yes, and it's billed to your own company account, so you see the real cost and keep control of it.",
      },
      {
        question: "What does ongoing maintenance include?",
        answer:
          "Fixes, security monitoring, backups, and updates, within an agreed monthly scope. Anything beyond it waits for your approval.",
      },
    ],
    related: [
      { label: "Take Over and Maintain", href: "/services/take-over" },
      { label: "What does a tech review include?", href: "/guides/what-a-tech-review-includes" },
      { label: "Agency vs freelancer vs in-house developer", href: "/guides/agency-vs-freelancer-vs-in-house" },
    ],
  },

  {
    slug: "agency-vs-freelancer-vs-in-house",
    question: "Agency vs freelancer vs in-house developer: which should a small business choose?",
    headingLead: "Agency, freelancer, or",
    headingAccent: "in-house developer?",
    answer:
      "A freelancer suits one clear project with an end date. An in-house developer suits a business with full-time technical work and someone to manage it. An agency or external tech team suits businesses of 5 to 20 people that need ongoing help across several systems without hiring.",
    link: { label: "See how we work", href: "/how-it-works" },
    metaTitle: "Agency vs Freelancer vs In-House Developer: Which to Choose",
    metaDescription:
      "A plain-English comparison of hiring a freelancer, an in-house developer, or an agency: what each suits, what it costs, and what to check before you choose.",
    keywords:
      "agency vs freelancer, freelancer vs in-house developer, hire a developer, outsource software development, external tech team, small business IT",
    updated: UPDATED,
    facts: [
      { label: "Freelancer", value: "Best for one clear project" },
      { label: "In-house developer", value: "Best for full-time work, with someone to manage it" },
      { label: "Agency or external team", value: "Best for ongoing work across many systems" },
      { label: "Whoever you choose", value: "Keep the code and accounts in your company's name" },
    ],
    table: {
      caption: "Side by side",
      columns: ["", "Freelancer", "In-house developer", "Agency or external team"],
      rows: [
        ["Best for", "One clear project", "Full-time, ongoing work", "Ongoing work across several systems"],
        ["Skills", "One person's", "One person's, unless you hire more", "A team: software, integrations, security, and AI"],
        ["When someone is away or leaves", "Work pauses", "Knowledge can leave with them", "The team covers it"],
        ["How you pay", "Per project or per hour", "Salary, benefits, tools, and hiring time", "A monthly fee for an agreed scope"],
        ["What you manage", "Scope and deadlines", "Their work and priorities", "Priorities; the team runs the work"],
      ],
    },
    sections: [
      {
        heading: "When is a freelancer the right choice?",
        answer:
          "When the job is small, clear, and has an end, like a landing page or a one-off integration.",
        text: "The risk comes later: if the freelancer moves on, the next person has to work out what was built. Ask for the code in your own repository and a short write-up before you pay the final invoice.",
      },
      {
        heading: "When should you hire in-house?",
        answer:
          "When there's enough technical work to keep a developer busy full-time, and someone in the business can manage and review it.",
        text: "One developer rarely covers everything: software, security, hosting, integrations, and AI are different skills. Many businesses pair an in-house hire with outside help for the rest.",
      },
      {
        heading: "When does an agency or external tech team make sense?",
        answer:
          "When you need ongoing help across several systems, but not enough to fill a full-time role.",
        points: [
          "One team to call when something breaks",
          "Cover when someone is away",
          "Software, integrations, security, and AI in one place",
          "Plain-English updates against an agreed monthly scope",
        ],
      },
      {
        heading: "What should you check before choosing anyone?",
        answer:
          "Who will own the code and accounts, and what happens if you part ways.",
        points: [
          "Code pushed to repositories in your company's name",
          "Hosting, domains, and subscriptions billed to your accounts",
          "Documentation any engineer could pick up",
          "Access removed as soon as you ask",
          "A written plan before any work starts",
        ],
      },
    ],
    faq: [
      {
        question: "Is an agency more expensive than a freelancer?",
        answer:
          "Per hour, often yes. You're paying for a team that covers more skills and keeps going when one person is busy. For a single small project, a freelancer is often the cheaper choice.",
      },
      {
        question: "Can an external team work alongside our own developer?",
        answer:
          "Yes. A common setup is your developer on day-to-day work, with the external team covering security, integrations, or bigger builds.",
      },
      {
        question: "How does System Heuristics work?",
        answer:
          "As your external tech department: a full-time team based in Lahore, Pakistan, with daily overlap with US business hours and direct access to the engineers who build and run your systems.",
      },
    ],
    related: [
      { label: "What we do", href: "/what-we-do" },
      { label: "How it works", href: "/how-it-works" },
      { label: "How do I make sure I own my code?", href: "/guides/own-your-code" },
    ],
  },

  {
    slug: "own-your-code",
    question: "How do I make sure I own my code?",
    headingLead: "How do I make sure",
    headingAccent: "I own my code?",
    answer:
      "Keep it in your name and in writing. The code should live in a repository your company owns, every account the software runs on should be registered and billed to your company, and your contract should say the code belongs to you.",
    link: { label: "See ownership & security", href: "/ownership-security" },
    metaTitle: "How Do I Make Sure I Own My Code? A Checklist for Owners",
    metaDescription:
      "How to make sure you own your software: where the code should live, which accounts must be in your name, what the contract should say, and how to check today.",
    keywords:
      "own my code, source code ownership, who owns the code, software IP ownership, developer won't hand over code, vendor lock-in",
    updated: UPDATED,
    facts: [
      { label: "Code", value: "In a repository your company owns, from day one" },
      { label: "Accounts", value: "Hosting, domains, and subscriptions in your company's name" },
      { label: "Admin access", value: "Held by your team, not only the developer" },
      { label: "If you part ways", value: "Everything you own leaves with you" },
    ],
    sections: [
      {
        heading: "Where should my code live?",
        answer:
          "In a private repository owned by your company, such as a GitHub organisation, with the developer added as a member.",
        text: "If the developer keeps the code in their own account, you depend on them to hand it over. We push everything we write directly to your repositories, from the first day.",
      },
      {
        heading: "Which accounts should be in my name?",
        answer: "Every account the software depends on.",
        points: [
          "Code repositories",
          "Domains and DNS",
          "Cloud hosting and billing",
          "API keys and subscriptions, such as payments, email, maps, or AI",
          "App store accounts, for mobile apps",
        ],
      },
      {
        heading: "What should the contract say?",
        answer:
          "That the code and everything built for you belong to your company, and that access and documentation are handed over when the work ends.",
        text: "Ask a lawyer to check the wording for your country.",
      },
      {
        heading: "How can I check today?",
        answer:
          "Try logging in yourself. If you can't reach the code, hosting, or domain without asking your developer, you don't fully control it.",
        points: [
          "Log in to your code repository and check who the owner is",
          "Check whose name the domain is registered to",
          "Check which card pays for hosting",
          "List everyone with admin access, including former staff and contractors",
        ],
      },
      {
        heading: "What if a developer won't hand things over?",
        answer:
          "Start with whatever you can reach, and recover the rest one account at a time.",
        text: "Domain registrars, hosting providers, and app stores have ways to prove you own an account, usually with company documents and the card that pays for it. A tech review lists what's in whose name and what to recover first.",
        link: { label: "See the tech review", href: "/tech-review" },
      },
    ],
    faq: [
      {
        question: "Do you keep any of our accounts?",
        answer:
          "No. Code, hosting, domains, and logins stay in your company's name, and our access is removed as soon as you ask.",
      },
      {
        question: "What happens to the code if we stop working together?",
        answer: `It's already yours. ${HomeLandingData.ownership.rule} It's in your repositories, with plain-English documentation any engineer can pick up.`,
      },
    ],
    related: [
      { label: "Ownership & security", href: "/ownership-security" },
      { label: "Can someone take over my app if the developer left?", href: "/guides/take-over-app-developer-left" },
      { label: "What does a tech review include?", href: "/guides/what-a-tech-review-includes" },
    ],
  },

  {
    slug: "what-a-tech-review-includes",
    question: "What does a tech review include?",
    headingLead: "What does a",
    headingAccent: "tech review include?",
    answer:
      "A tech review is a hands-on check of your software, security, and bottlenecks that ends in a written, plain-English plan. A System Heuristics tech review takes 5 working days, and the plan is yours to keep, whether or not you work with us.",
    link: { label: "See the tech review", href: "/tech-review" },
    metaTitle: "What Does a Tech Review Include? Areas, Steps & Plan",
    metaDescription:
      "What a tech review covers, how it works step by step, and what you get at the end: a plain-English plan in 5 working days, yours to keep.",
    keywords:
      "tech review, technology audit, software audit, IT assessment small business, code review, security review",
    updated: UPDATED,
    facts: [
      { label: "Time", value: "5 working days" },
      { label: "Steps", value: review.steps.map((s) => s.title).join(", ") },
      { label: "Areas covered", value: `${reviewAreas.length}, from software to backups` },
      { label: "Who keeps the plan", value: "You, whether or not we work together" },
    ],
    sections: [
      {
        heading: "What gets reviewed?",
        answer: `${reviewAreas.length} areas: everything your business runs on.`,
        points: reviewAreas.map((item) => `${item.title}: ${item.text}`),
      },
      {
        heading: "What do you get at the end?",
        answer:
          "A written plan that puts the work in order: what to fix this week, this month, and this quarter.",
        points: howItWorks.review.items,
      },
      {
        heading: "How does it work, step by step?",
        answer: `${review.steps.length} steps, across 5 working days.`,
        points: review.steps.map((step) => `${step.title}: ${step.text}`),
      },
      {
        heading: "What happens after the review?",
        answer:
          "You choose. Work with us on the plan, or take it to your own team or any other provider.",
        text: "The plan is written in plain English, so anyone can pick it up.",
      },
    ],
    faq: [
      {
        question: "What if our systems are in good shape?",
        answer: "Then we'll tell you so.",
      },
      {
        question: "Do we have to work with you after the review?",
        answer: "No. The plan is yours to use with any team.",
      },
      {
        question: "Is the plan technical?",
        answer:
          "No. It's written in plain English, and we walk you through it step by step.",
      },
    ],
    related: [
      { label: "The tech review", href: "/tech-review" },
      { label: "How it works", href: "/how-it-works" },
      { label: "How much does it cost to maintain a custom app?", href: "/guides/cost-to-maintain-custom-app" },
    ],
  },
];

export const GuidesIndexData = {
  hero: {
    eyebrow: "Guides",
    headingLead: "Straight answers to",
    headingAccent: "the questions owners ask.",
    description:
      "Plain-English guides for small business owners: taking over an app, what maintenance costs, who to hire, owning your code, and what a tech review includes.",
    cta: book,
    link: { label: "See the FAQ", href: "/faq" },
  },
  list: {
    eyebrow: "All guides",
    headingLead: "Pick a",
    headingAccent: "question.",
  },
};

export const findGuide = (slug) => Guides.find((guide) => guide.slug === slug);

// Guides linked from other pages, by page path: each service and topic page
// links to the guides that answer its buyers' questions, and each guide
// links back (its "Read next" list)
export const GUIDES_ON = {
  "/services/take-over": [
    "take-over-app-developer-left",
    "cost-to-maintain-custom-app",
    "own-your-code",
  ],
  "/services/custom-software": [
    "own-your-code",
    "agency-vs-freelancer-vs-in-house",
    "cost-to-maintain-custom-app",
  ],
  "/services/integrations-automation": [
    "agency-vs-freelancer-vs-in-house",
    "own-your-code",
    "what-a-tech-review-includes",
  ],
  "/services/ai-systems": [
    "what-a-tech-review-includes",
    "agency-vs-freelancer-vs-in-house",
    "own-your-code",
  ],
  "/tech-review": [
    "what-a-tech-review-includes",
    "take-over-app-developer-left",
    "cost-to-maintain-custom-app",
  ],
  "/ownership-security": [
    "own-your-code",
    "take-over-app-developer-left",
    "agency-vs-freelancer-vs-in-house",
  ],
  "/how-it-works": [
    "what-a-tech-review-includes",
    "agency-vs-freelancer-vs-in-house",
    "cost-to-maintain-custom-app",
  ],
  "/faq": [
    "take-over-app-developer-left",
    "cost-to-maintain-custom-app",
    "own-your-code",
  ],
};

export const guidesOn = (path) =>
  (GUIDES_ON[path] || []).map(findGuide).filter(Boolean);
