// Copy for the What we do, FAQ, Tech review, How it works, and Ownership & security pages.
// It builds on the home page copy (HomeLandingData.jsx) so the wording stays
// the same everywhere; sections reused from the home page (the sample plan,
// the services board, the ownership register, the FAQ, the closing call to action) read their
// copy from there.

import { BOOKING_URL, HomeLandingData } from "../home/HomeLandingData";

const { howItWorks, whatWeDo } = HomeLandingData;
const [runCard] = whatWeDo.cards;
const book = { label: "Book a 15-minute intro", href: BOOKING_URL };

export const TopicPagesData = {
  whatWeDo: {
    hero: {
      eyebrow: "What we do",
      headingLead: "All your systems,",
      headingAccent: "handled by one team.",
      description: `${whatWeDo.description} One team, so nothing falls between vendors.`,
      cta: book,
      link: { label: "See all our services", href: "/services" },
    },

    start: {
      eyebrow: "Where to start",
      headingLead: "Two ways to",
      headingAccent: "get going.",
      description:
        "A common way to start is a tech review, with your written plan in 5 working days. If you already know what you need, go straight to a service.",
      paths: [
        {
          icon: "doc",
          title: "Start with a tech review",
          text: "We review your software, security, and bottlenecks, and you get a plain-English plan in 5 working days. Yours to use with any team.",
          link: { label: "See the tech review", href: "/tech-review" },
        },
        {
          icon: "software",
          title: "Go straight to a service",
          text: "Already know what you need? See the systems we build and run, from sales automation and AI agents to custom software.",
          link: { label: "See our services", href: "/services" },
        },
      ],
    },
  },

  faq: {
    hero: {
      eyebrow: "FAQ",
      headingLead: "Straight answers,",
      headingAccent: "in plain English.",
      description:
        "The questions small business owners ask us most, about contracts, time zones, ownership, and how we work.",
      cta: book,
      link: { label: "Ask us something else", href: "/contact" },
    },

    // The questions section's own heading (the hero already says "FAQ")
    questions: {
      eyebrow: "Common questions",
      headingLead: "What owners",
      headingAccent: "ask us most.",
      description: "Pick a question to see the answer.",
    },

    more: {
      eyebrow: "Want the detail?",
      headingLead: "More about",
      headingAccent: "how we work.",
      paths: [
        {
          icon: "flow",
          title: "How it works",
          text: "The three steps, from a 15-minute intro to ongoing ownership of your systems, and what happens at each one.",
          link: { label: "See how it works", href: "/how-it-works" },
        },
        {
          icon: "key",
          title: "Ownership & security",
          text: "Your code, accounts, and data stay in your name, and you can walk away cleanly, anytime.",
          link: {
            label: "See ownership & security",
            href: "/ownership-security",
          },
        },
      ],
    },
  },

  techReview: {
    hero: {
      eyebrow: "Tech review",
      headingLead: "Know exactly what to fix,",
      headingAccent: "in 5 working days.",
      description:
        "We review your software, security, and bottlenecks, then hand you a plain-English plan: what to fix this week, this month, and this quarter. Use it with us, or take it to any other team.",
      cta: book,
      link: { label: "See how it fits in", href: "/how-it-works" },
    },

    areas: {
      eyebrow: "What we review",
      headingLead: "Everything your business",
      headingAccent: "runs on.",
      description:
        "One review, six areas: your software, security and access, backups, who owns what, bottlenecks, and systems that don't talk to each other.",
      items: [
        {
          icon: "software",
          title: "Your software",
          text: "Apps, websites, and internal tools: how they're built and how well they hold up.",
        },
        {
          icon: "lock",
          title: "Security and access",
          text: "Who can get in, including former staff and contractors, and what needs locking down.",
        },
        {
          icon: "server",
          title: "Backups",
          text: "Whether your backups exist, work, and have been tested.",
        },
        {
          icon: "key",
          title: "Who owns what",
          text: "Code, domains, cloud servers, and subscriptions, and whose name each one is in.",
        },
        {
          icon: "clock",
          title: "Bottlenecks",
          text: "Slow pages, manual steps, and work your team repeats by hand.",
        },
        {
          icon: "plug",
          title: "Systems that don't talk",
          text: "Tools that should share data but don't, like a CRM and billing.",
        },
      ],
    },

    deliverables: {
      eyebrow: "What you get",
      headingLead: "A written plan,",
      headingAccent: "yours to keep.",
      description: howItWorks.review.description,
      items: howItWorks.review.items,
    },

    after: {
      eyebrow: "After the review",
      headingLead: "The plan is yours,",
      headingAccent: "either way.",
      paths: [
        {
          icon: "shield",
          title: "Work with us",
          text: "We step in as your external tech department and start at the top of your plan, with weekly plain-English updates, clear priorities, and zero jargon.",
          link: { label: "How working together works", href: "/how-it-works" },
        },
        {
          icon: "exit",
          title: "Take it anywhere",
          text: "Hand the plan to your own team or any other provider. It's written in plain English, so anyone can pick it up.",
          link: { label: "Talk to us first", href: "/contact" },
        },
      ],
    },
  },

  howItWorks: {
    hero: {
      eyebrow: "How it works",
      headingLead: "From first call",
      headingAccent: "to fully handled.",
      description:
        "Three steps, and you know exactly what you're getting before you commit: a 15-minute intro, a tech review in 5 working days, then ongoing ownership of your systems.",
      cta: book,
      link: { label: "Or start with a tech review", href: "/tech-review" },
    },

    steps: {
      eyebrow: "The three steps",
      headingLead: howItWorks.headingLead,
      headingAccent: howItWorks.headingAccent,
      pointsLabel: "What happens",
      items: [
        {
          meta: "15 minutes",
          title: howItWorks.steps[0].title,
          text: howItWorks.steps[0].description,
          points: [
            "Tell us what you're dealing with",
            "Hear how we work, in plain English",
            "Leave with a suggested next step",
          ],
          link: { label: "Book a 15-minute intro", href: BOOKING_URL },
        },
        {
          meta: "5 working days",
          title: "Tech review",
          text: howItWorks.steps[1].description,
          points: howItWorks.review.items,
          link: { label: "See the tech review", href: "/tech-review" },
        },
        {
          meta: "Ongoing",
          title: howItWorks.steps[2].title,
          text: howItWorks.steps[2].description,
          points: runCard.items.map((item) => `${item.title}: ${item.text}`),
          link: { label: "See our services", href: "/services" },
        },
      ],
    },
  },

  ownership: {
    hero: {
      eyebrow: "Ownership & security",
      headingLead: "Your business,",
      headingAccent: "in your name.",
      description:
        "Your code, domains, cloud accounts, and data stay in your company's name from day one, and we keep your systems secure while we run them.",
      cta: book,
      link: { label: "Or start with a tech review", href: "/tech-review" },
    },

    security: {
      eyebrow: "Security",
      headingLead: "Protected while",
      headingAccent: "we run it.",
      description:
        "While we run your systems, we keep access tidy, test backups, apply updates, and watch for problems. It's part of the everyday work, not an extra you have to ask for.",
      items: [
        {
          icon: "lock",
          title: "Access kept tidy",
          text: "Former staff and contractors lose access, and every account has a named owner on your side.",
        },
        {
          icon: "server",
          title: "Backups, tested",
          text: "Backups are checked and tested, so a restore works when you need it.",
        },
        {
          icon: "refresh",
          title: "Software kept up to date",
          text: "Updates and security fixes are applied, so known problems don't stay open.",
        },
        {
          icon: "shield",
          title: "Security monitoring",
          text: "We watch your systems for problems and act on them before they reach your customers.",
        },
        {
          icon: "cloud",
          title: "Hosting cleaned up",
          text: "Scattered hosting, domains, and vendor accounts brought together into accounts you own.",
        },
        {
          icon: "card",
          title: "Unused tools cancelled",
          text: "Subscriptions nobody uses get cancelled, so you stop paying for them.",
        },
      ],
    },

    leaving: {
      eyebrow: "If you ever leave",
      headingLead: "Walk away cleanly,",
      headingAccent: "anytime.",
      description: HomeLandingData.ownership.rule,
      items: [
        "Your code is already in your own repositories",
        "Your cloud accounts and billing are already in your name",
        "Plain-English documentation any engineer can pick up",
        "Our access is removed as soon as you ask",
      ],
    },
  },
};
