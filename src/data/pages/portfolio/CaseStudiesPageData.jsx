// Copy for the Case studies page (/case-study), redesign.
// The projects themselves come from PortfolioData.jsx (name, picture, short
// description, client, stack, categories), so a project edited there changes
// here too. Every project is listed: the public ones (private: false) first,
// in CASE_ORDER, then the smaller builds marked private, by id. The page
// shows a few at a time with a "Load more" button.

import { AboutPageData } from "../about-us/AboutUsData";
import { BOOKING_URL } from "../home/HomeLandingData";
import { PortfolioData } from "./PortfolioData";

const projects = PortfolioData.projectsSection;
const byId = (id) => projects.find((p) => p.id === id);

// Short sector label shown on each project, by project id
const SECTORS = {
  1: "Healthcare",
  2: "E-commerce",
  3: "Healthcare",
  4: "Healthcare",
  5: "Construction",
  6: "Career coaching",
  7: "Hospitality",
  8: "Data automation",
  9: "E-commerce operations",
  10: "Marketing & design",
  11: "Professional services",
  12: "Lead generation",
  13: "Retail data",
  14: "Retail data",
  15: "Retail data",
  16: "Retail data",
  17: "Retail data",
  18: "Retail data",
  19: "Retail data",
  20: "Marketing analytics",
};

// Public projects in page order (the first is marked as featured)
const PUBLIC_ORDER = [1, 4, 7, 5, 3, 6, 2, 20];

// Every project in page order: the public ones above, then the rest by id.
// The case study pages use it for "Next case study".
export const CASE_ORDER = [
  ...PUBLIC_ORDER,
  ...projects
    .map((p) => p.id)
    .filter((id) => !PUBLIC_ORDER.includes(id))
    .sort((a, b) => a - b),
];

// Sector label for a project (the short label above, else its industry)
export const sectorOf = (p) =>
  SECTORS[p.id] || p.introSection?.clientDetail?.clientIndustry;

// Filter chips above the list. A project shows under a chip when one of its
// PortfolioData categories matches the chip's pattern.
const FILTERS = [
  { id: "all", label: "All work" },
  { id: "ai", label: "AI systems", match: /\bAI\b/ },
  { id: "automation", label: "Automation", match: /automation|n8n|zapier/i },
  { id: "data", label: "Web scraping & data", match: /scraping|extraction/i },
  { id: "platform", label: "Platforms & SaaS", match: /saas|platform/i },
  { id: "health", label: "Healthcare", match: /health/i },
  {
    id: "commerce",
    label: "E-commerce & analytics",
    match: /commerce|magento|analytics|tracking|inventory/i,
  },
];

const toItem = (p, i) => ({
  id: p.id,
  href: `/case-study/${p.id}`,
  name: p.projectName,
  image: p.projectImage,
  sector: sectorOf(p),
  client: p.introSection?.clientDetail?.companyName,
  text: p.display?.description,
  featured: i === 0,
  // The first few names from the project's tech stack
  stack: (p.proposedSolution?.techStackUsed || [])
    .slice(0, 4)
    .map((t) => t.name),
  // Every tool name, for the project directory's search
  tools: (p.proposedSolution?.techStackUsed || []).map((t) => t.name),
  // Filter ids this project shows under
  kinds: FILTERS.filter((f) =>
    f.match ? (p.category || []).some((c) => f.match.test(c)) : true,
  ).map((f) => f.id),
});

const items = CASE_ORDER.map(byId).filter(Boolean).map(toItem);

export const CaseStudiesPageData = {
  hero: {
    eyebrow: "Case studies",
    headingLead: "Real systems,",
    headingAccent: "running real businesses.",
    description:
      "What we've built for clinics, resorts, stores, and builders: what was slowing them down, what we made, and how it works today.",
    cta: { label: "Book a 15-minute intro", href: BOOKING_URL },
    link: { label: "See how we work", href: "/how-it-works" },
    statsLabel: "Our track record",
    stats: AboutPageData.stats,
  },

  work: {
    eyebrow: "Selected work",
    headingLead: "Built around each",
    headingAccent: "client's workflow.",
    description:
      "Every project started with how the client actually works, not a template. Pick one to see the problem, the build, and the stack.",
    filterLabel: "Filter projects",
    // Chips with no project are left out
    filters: FILTERS.map(({ id, label }) => ({
      id,
      label,
      count: items.filter((it) => it.kinds.includes(id)).length,
    })).filter((f) => f.count > 0),
    featuredLabel: "Featured",
    // How many rows show at first, and how many each "Load more" adds
    pageSize: 6,
    moreLabel: "Load more projects",
    shownLabel: (shown, total) => `Showing ${shown} of ${total} projects`,
    clientLabel: "Client",
    stackLabel: "Built with",
    readLabel: "Read the case study",
    items,
  },
};

// Project directory (/private-portfolio, redesign): every project on one
// page, for sharing with a client directly. Not linked from the menus.
export const PrivatePortfolioPageData = {
  hero: {
    eyebrow: "Project directory",
    headingLead: "Every project,",
    headingAccent: "in one place.",
    description:
      "A private collection of the systems we've built, from full platforms to focused automations, gathered for review and sharing.",
    cta: { label: "Book a 15-minute intro", href: BOOKING_URL },
    link: { label: "See featured case studies", href: "/case-study" },
  },

  directory: {
    eyebrow: "All projects",
    headingLead: "Browse the",
    headingAccent: "full directory.",
    description:
      "Search by project, client or tool, or narrow it down by the kind of work. Pick a project to read the full case study.",
    searchLabel: "Search projects",
    searchPlaceholder: "Search by project, client or tool",
    filterLabel: "Filter projects",
    filters: CaseStudiesPageData.work.filters,
    countLabel: (n) => (n === 1 ? "1 project" : `${n} projects`),
    emptyText: "No projects match that search.",
    clearLabel: "Clear search and filters",
    readLabel: "Read the case study",
    items,
  },
};
