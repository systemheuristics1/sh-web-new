/* Industries for /industries and /industries/[slug].
 *
 * Detail-page copy is a draft: descriptions come from AboutData /
 * CaseStudiesData, and challenges / capabilities are drawn from the real
 * problem statements and services of the matching projects in PortfolioData.
 */
export const IndustriesData = {
  // Shared labels for every industry detail page
  labels: {
    breadcrumbHome: "Home",
    breadcrumbIndustries: "Industries",
    eyebrow: "Industries",
    cta: { label: "Book a 15-minute intro", href: "/discovery-call" },
    workLink: "See our work",
    challenges: {
      eyebrow: "Common challenges",
      headingLead: "What slows",
      headingTail: "teams down.",
    },
    capabilities: {
      eyebrow: "What we build",
      headingLead: "Systems built around how",
      headingTail: "teams actually work.",
    },
    work: {
      eyebrow: "Our work",
      headingLead: "Real",
      headingAccent: "projects.",
      linkLabel: "View project",
    },
    other: {
      label: "Explore another industry",
    },
    // /industries overview page (hero heading reuses the home Industries section)
    overview: {
      navLabel: "All industries",
      project: "real project",
      projects: "real projects",
      explore: "Explore",
    },
  },

  items: [
    {
      slug: "healthcare",
      title: "Healthcare",
      caption: "Clinicians and care teams",
      headingLead: "Software that gives care teams",
      headingAccent: "time back.",
      description:
        "Connected administrative workflows, communication and operational systems for clinics, hospitals, and care teams.",
      image: {
        src: "/images/pages/case-studies/happy-doctor-holding-clipboard-with-patients.jpg",
        alt: "Smiling doctor with a clipboard talking with a mother and her daughter",
        width: 4800,
        height: 3200,
      },
      challenges: [
        {
          title: "Manual patient intake",
          description:
            "Time-consuming intake and assessment processes, with inconsistent questioning from one patient to the next.",
        },
        {
          title: "Scattered health data",
          description:
            "No structured way to collect, document and analyze patient data, so insights get lost.",
        },
        {
          title: "Slow follow-ups",
          description:
            "Limited communication channels between doctors and patients once the appointment is over.",
        },
        {
          title: "Stretched care teams",
          description:
            "Heavy workload during intake, peak hours and staff shortages, which shows up as longer waiting times.",
        },
      ],
      capabilities: [
        "AI-powered patient intake and triage",
        "Clinical summary generation",
        "Patient health data management",
        "Blood report analysis and insights",
        "Secure doctor-patient communication",
        "Scheduling and administrative automation",
      ],
    },
    {
      slug: "construction",
      title: "Construction",
      caption: "Engineers and field crews",
      headingLead: "Systems that keep the job site and the office",
      headingAccent: "in sync.",
      description:
        "Practical systems for sales, project operations, scheduling and reporting on active job sites.",
      image: {
        src: "/images/pages/case-studies/construction-site.jpg",
        alt: "Construction crew in hard hats and safety vests reviewing an active job site",
        width: 1400,
        height: 900,
      },
      challenges: [
        {
          title: "Manual document creation",
          description:
            "Time-consuming document work, with inconsistent formatting from one project to the next.",
        },
        {
          title: "Repetitive data entry",
          description:
            "The same project details typed into similar documents again and again.",
        },
        {
          title: "No standard templates",
          description:
            "Documentation drifts between projects, making consistency and compliance harder to keep.",
        },
        {
          title: "Paperwork that's hard to track",
          description:
            "Multiple project documents and formats, with no single place to manage them.",
        },
      ],
      capabilities: [
        "Construction document automation",
        "Template-based document generation",
        "Project documentation management",
        "Multi-format export (PDF, DOCX)",
        "Sales and CRM automation",
        "Scheduling, reporting and billing workflows",
      ],
    },
  ],
};

export function getIndustries() {
  return IndustriesData.items;
}

export function getIndustryBySlug(slug) {
  return IndustriesData.items.find((item) => item.slug === slug) || null;
}
