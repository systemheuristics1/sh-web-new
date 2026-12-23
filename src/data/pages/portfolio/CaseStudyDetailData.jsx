// Copy for a case study page (/case-study/<id>), redesign.
// Every project's own content comes from PortfolioData.jsx; this file holds
// the labels shared by all of them and getCaseStudy(), which turns one
// PortfolioData project into what the page shows. Every project, private
// ones included, is listed on the Case studies page and uses this page.

import { BOOKING_URL } from "../home/HomeLandingData";
import { CASE_ORDER, sectorOf } from "./CaseStudiesPageData";
import { PortfolioData } from "./PortfolioData";

const projects = PortfolioData.projectsSection;

export const CaseStudyCommon = {
  back: { label: "All case studies", href: "/case-study" },
  liveLabel: "Visit the live site",
  demoLabel: "Watch the demo",
  book: { label: "Book a 15-minute intro", href: BOOKING_URL },

  // Sidebar
  glance: {
    title: "At a glance",
    client: "Client",
    industry: "Industry",
    type: "Project type",
    problem: "The problem",
    built: "What we built",
    stack: "Built with",
  },
  tocLabel: "On this page",
  aside: {
    title: "Want something like this?",
    text: "Tell us what you're working on. We'll tell you honestly how we'd approach it.",
  },

  // Chapter labels (also the "On this page" list)
  overview: { label: "Overview", servicesTitle: "What they asked us for" },
  challenge: { label: "The challenge", title: "What was in the way." },
  built: { label: "What we built" },
  hard: { label: "The hard parts", title: "What made it tricky." },
  solution: { label: "The solution" },
  stack: { label: "Tech stack", title: "Built with proven tools." },

  faq: {
    label: "FAQ",
    eyebrow: "FAQ",
    headingLead: "Questions about",
    description: "What people usually ask about this project.",
  },
  next: { label: "Next case study", readLabel: "Read the case study" },
};

const isWebUrl = (url) => /^https?:\/\//i.test(url || "");

// The project shown after this one, in the Case studies page order; wraps
// round at the end.
const nextOf = (p) => {
  const ids = CASE_ORDER.filter((id) => projects.some((x) => x.id === id));
  const at = ids.indexOf(p.id);
  if (at === -1 || ids.length < 2) return null;
  const next = projects.find((x) => x.id === ids[(at + 1) % ids.length]);
  return (
    next && {
      name: next.projectName,
      href: `/case-study/${next.id}`,
      image: next.projectImage,
      sector: sectorOf(next),
      text: next.display?.description,
    }
  );
};

const firstSentence = (value = "") => {
  const text = String(value).trim();
  const end = text.search(/[.!?](\s|$)/);
  return end === -1 ? text : text.slice(0, end + 1);
};

/* The case in two lines, for the top of the page and for answer engines:
   the client's main problem and what was built */
const summaryOf = (p) => ({
  problem: p.introSection?.clientDetail?.problemStatement?.[0] || "",
  built: firstSentence(p.mainFeatures?.description || p.proposedSolution?.description),
});

export function getCaseStudy(id) {
  const p = projects.find((x) => String(x.id) === String(id));
  if (!p) return null;

  const c = CaseStudyCommon;
  const client = p.introSection?.clientDetail || {};
  const summary = p.introSection?.summary || {};
  const solution = p.proposedSolution || {};
  const stack = (solution.techStackUsed || []).filter((t) => t?.name);
  const liveUrl = isWebUrl(p.banner?.url) ? p.banner.url : "";
  const demoUrl = isWebUrl(p.banner?.videoUrl) ? p.banner.videoUrl : "";
  const inShort = summaryOf(p);

  // The story, in reading order. A chapter with nothing to show is left out
  // (and so is its entry in "On this page").
  const chapters = [
    {
      id: "overview",
      label: c.overview.label,
      title: summary.title,
      text: summary.description,
      servicesTitle: c.overview.servicesTitle,
      services: client.clientServices || [],
      show: Boolean(summary.title || summary.description),
    },
    {
      id: "challenge",
      label: c.challenge.label,
      title: c.challenge.title,
      items: client.problemStatement || [],
    },
    {
      id: "built",
      label: c.built.label,
      title: p.mainFeatures?.heading,
      text: p.mainFeatures?.description,
      items: p.mainFeatures?.features || [],
    },
    {
      id: "hard-parts",
      label: c.hard.label,
      title: c.hard.title,
      items: p.challengesFaced || [],
    },
    {
      id: "solution",
      label: c.solution.label,
      title: solution.heading,
      text: solution.description,
      image: solution.leftSectionImage,
      items: solution.points || [],
      show: Boolean(solution.description || (solution.points || []).length),
    },
    {
      id: "stack",
      label: c.stack.label,
      title: c.stack.title,
      items: stack,
    },
  ].filter((ch) => ch.show ?? ch.items.length > 0);

  const faq = (p.faqs || []).length
    ? {
        eyebrow: c.faq.eyebrow,
        headingLead: c.faq.headingLead,
        headingAccent: `${p.projectName}.`,
        description: c.faq.description,
        items: p.faqs,
      }
    : null;

  return {
    id: p.id,
    back: c.back,

    hero: {
      sector: sectorOf(p),
      name: p.projectName,
      title: summary.highlight || summary.title,
      text: p.banner?.description || p.display?.description,
      image: p.projectImage || p.banner?.bannerImage,
      liveUrl,
      demoUrl,
    },

    glance: {
      title: c.glance.title,
      facts: [
        { label: c.glance.client, value: client.companyName },
        { label: c.glance.industry, value: client.clientIndustry },
        {
          label: c.glance.type,
          value: (p.category || [])
            .filter((x) => x !== "SaaS")
            .slice(0, 2)
            .join(" · "),
        },
        { label: c.glance.problem, value: inShort.problem, long: true },
        { label: c.glance.built, value: inShort.built, long: true },
      ].filter((f) => f.value),
      stackLabel: c.glance.stack,
      stack: stack.slice(0, 6).map((t) => t.name),
      liveUrl,
      demoUrl,
    },

    inShort,
    chapters,
    toc: [
      ...chapters.map((ch) => ({ id: ch.id, label: ch.label })),
      ...(faq ? [{ id: "faq", label: c.faq.label }] : []),
    ],
    faq,
    next: nextOf(p),
  };
}
