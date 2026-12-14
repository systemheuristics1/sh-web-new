/* Services for /services and /services/[slug]. Seeded from the footer's
   "What We Offer" list; add or rename entries here.
   Descriptions come from AboutData (capabilities); points come from the
   earlier home capabilities list in HomeData. */
export const ServicesData = {
  // Services section (home page and /services page)
  section: {
    eyebrow: "Services",
    headingLead: "One partner across your",
    headingAccent: "business systems.",
    description:
      "We combine strategy, automation, AI and software engineering to improve how businesses sell, market and operate.",
    linkLabel: "Learn more",
    // false = cards are not clickable and hide "Learn more" (set true to link to /services/[slug])
    linkCards: false,
  },

  // Shared labels for every service detail page (/services/[slug])
  labels: {
    breadcrumbHome: "Home",
    breadcrumbServices: "Services",
    eyebrow: "Services",
    cta: { label: "Book a 15-minute intro", href: "/discovery-call" },
    includedLink: "See what's included",
    signs: {
      eyebrow: "Sound familiar?",
      headingLead: "Signs you need",
    },
    included: {
      eyebrow: "What's included",
      headingLead: "What we build for",
    },
    work: {
      eyebrow: "Related work",
      headingLead: "Projects where we've done",
      headingAccent: "this.",
      linkLabel: "View project",
    },
    other: {
      label: "Explore other services",
    },
    // /services overview page (hero heading reuses `section`)
    overview: {
      navLabel: "All services",
    },
  },

  items: [
    {
      slug: "sales-automation",
      title: "Sales Automation",
      icon: "sales",
      description:
        "Lead capture, qualification, CRM workflows, follow-ups and pipeline automation.",
      points: [
        "CRM automation",
        "Lead qualification",
        "Follow-ups",
        "Proposal workflows",
        "Pipeline automation",
      ],
      headingLead: "Every lead answered, every follow-up",
      headingAccent: "on time.",
      image: {
        src: "/images/pages/home/hero/sales-team.jpg",
        alt: "Sales team working at their desks in a bright open-plan office",
      },
      signs: [
        {
          title: "Leads go cold",
          description:
            "New inquiries wait hours or days for a first reply while your team is busy elsewhere.",
        },
        {
          title: "Follow-ups depend on memory",
          description:
            "Reminders live in inboxes and sticky notes, so referrals and quotes slip through the cracks.",
        },
        {
          title: "The CRM is always out of date",
          description:
            "Calls, emails and forms never make it into the CRM without someone typing them in.",
        },
        {
          title: "Proposals take too long",
          description:
            "Every quote is rebuilt by hand from the last one, slowing down deals you've already won.",
        },
      ],
      projects: ["bayu-lestari-resort", "website-analytics-and-reporting"],
    },
    {
      slug: "marketing-automation",
      title: "Marketing Automation",
      icon: "marketing",
      description:
        "Campaign workflows, lead nurturing, segmentation, customer journeys and reporting.",
      points: [
        "Lead nurturing",
        "Campaign automation",
        "Customer journeys",
        "Segmentation",
        "Reporting",
      ],
      headingLead: "Campaigns that keep running while you",
      headingAccent: "run the business.",
      image: {
        src: "/images/pages/home/agents/sales-marketing.jpg",
        alt: "Team member presenting to colleagues in a loft-style office",
      },
      signs: [
        {
          title: "Campaigns are sent by hand",
          description:
            "Every newsletter, reminder and offer needs someone to build and send it manually.",
        },
        {
          title: "Every customer gets the same message",
          description:
            "No segmentation, so new leads and loyal customers hear exactly the same thing.",
        },
        {
          title: "Leads aren't nurtured",
          description:
            "People who aren't ready to buy today never hear from you again.",
        },
        {
          title: "Reporting is guesswork",
          description:
            "Results are spread across tools, so it's hard to see what's actually working.",
        },
      ],
      projects: ["website-analytics-and-reporting", "ichiban-parts"],
    },
    {
      slug: "ai-agents",
      title: "AI Agents",
      icon: "ai",
      description:
        "Intelligent agents for sales, support, operations, knowledge and document processing.",
      points: [
        "Sales agents",
        "Support agents",
        "Operations agents",
        "Knowledge agents",
        "Document agents",
      ],
      headingLead: "AI that doesn't just answer.",
      headingAccent: "It works.",
      image: {
        src: "/images/pages/home/agents/client-lead-follow-up.jpg",
        alt: "Front-desk staff member working at a computer in a clinic",
      },
      signs: [
        {
          title: "The same questions, all day",
          description:
            "Your team answers routine questions by phone, chat and email instead of doing their real work.",
        },
        {
          title: "Nobody's available after hours",
          description:
            "Inquiries and bookings that arrive overnight wait until the next morning.",
        },
        {
          title: "Documents are read by hand",
          description:
            "Forms, reports and paperwork are reviewed and re-typed manually.",
        },
        {
          title: "Knowledge lives in people's heads",
          description:
            "Answers depend on who's in the office, not on a system anyone can use.",
        },
      ],
      projects: [
        "atara",
        "bayu-lestari-resort",
        "my-digital-self-career-coaching-agency",
      ],
    },
    {
      slug: "business-automation",
      title: "Business Automation",
      icon: "business",
      description:
        "Automate repetitive operational, administrative and financial workflows.",
      points: [
        "Workflow automation",
        "Approvals",
        "Notifications",
        "Data synchronization",
        "Reporting",
      ],
      headingLead: "Your team shouldn't be the integration between",
      headingAccent: "your software.",
      image: {
        src: "/images/pages/home/agents/back-office-operations.png",
        alt: "Office team reviewing analytics dashboards together in a meeting",
      },
      signs: [
        {
          title: "Copy-paste between tools",
          description:
            "Staff spend hours each week moving data between CRM, billing and spreadsheets.",
        },
        {
          title: "Approvals stall",
          description:
            "Requests wait in inboxes because nobody was notified at the right time.",
        },
        {
          title: "Paperwork piles up",
          description:
            "Proposals, documentation and reports are assembled by hand, every single time.",
        },
        {
          title: "Reports take days",
          description:
            "Numbers are pulled together manually, so decisions are made on last month's data.",
        },
      ],
      projects: [
        "drexel-construction-management",
        "bayu-lestari-resort",
        "one5-health",
      ],
    },
    {
      slug: "custom-software",
      title: "Custom Software",
      icon: "software",
      description:
        "Build dashboards, portals, internal systems and applications around unique business processes.",
      points: [
        "Dashboards",
        "Portals",
        "Internal applications",
        "SaaS products",
        "API integrations",
      ],
      headingLead: "When existing tools aren't enough, we build",
      headingAccent: "what fits.",
      image: {
        src: "/images/pages/home/hero/growth-dashboard.jpg",
        alt: "Laptop showing a business analytics dashboard",
      },
      signs: [
        {
          title: "Spreadsheets run the business",
          description:
            "Critical processes depend on fragile spreadsheets that only one person understands.",
        },
        {
          title: "Off-the-shelf tools don't fit",
          description:
            "Your team bends its workflow around software built for someone else.",
        },
        {
          title: "Clients have no self-service",
          description:
            "Customers call or email for updates a portal could show them instantly.",
        },
        {
          title: "No single view of the business",
          description:
            "Information is scattered across systems, with no dashboard that ties it together.",
        },
      ],
      projects: ["aidn", "drexel-construction-management", "ichiban-parts"],
    },
  ],
};

export function getServices() {
  return ServicesData.items;
}

export function getServiceBySlug(slug) {
  return ServicesData.items.find((item) => item.slug === slug) || null;
}
