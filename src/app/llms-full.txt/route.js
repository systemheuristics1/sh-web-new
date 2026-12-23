// /llms-full.txt: the site's main content as plain text, for AI assistants
// and answer engines (llms.txt is the short index). Built from the same data
// as the pages, so it stays in step with them.

import { HomeLandingData } from "../../data/pages/home/HomeLandingData";
import { TopicPagesData } from "../../data/pages/topics/TopicPagesData";
import { ServiceLandingDetails } from "../../data/pages/services/ServiceLandingDetailsData";
import { IndustryLandingDetails } from "../../data/pages/industries/IndustryLandingDetailsData";
import { getCaseStudy } from "../../data/pages/portfolio/CaseStudyDetailData";
import { PortfolioData } from "../../data/pages/portfolio/PortfolioData";
import { Guides } from "../../data/pages/guides/GuidesData";

export const dynamic = "force-static";

const SITE_URL = "https://www.systemheuristics.com";

// Copy still holding a design placeholder ("[your response time]") is left out
const usable = (value) =>
  typeof value === "string" && value.trim() && !/\[[^\]]+\]/.test(value);

const join = (...parts) => parts.filter(usable).join(" ");

/** A heading made of the site's two-part headings */
const heading = (obj = {}) => join(obj.headingLead, obj.headingAccent) || obj.title;

/** Bullet list from items like { title, text } or { question, answer } */
const bullets = (items = []) =>
  (Array.isArray(items) ? items : [])
    .map((item) => {
      if (usable(item)) return `- ${item}`;
      if (!item || typeof item !== "object") return "";
      const title = item.title || item.question || item.label || item.name;
      const text = item.text || item.description || item.answer;
      if (!usable(title)) return "";
      return usable(text) ? `- ${title}: ${text}` : `- ${title}`;
    })
    .filter(Boolean)
    .join("\n");

/** One section of a topic page: heading, description and its list */
const section = (obj = {}) => {
  if (!obj || typeof obj !== "object") return "";
  const list = bullets(obj.items || obj.paths || obj.steps?.items || []);
  return [heading(obj) && `### ${heading(obj)}`, usable(obj.description) && obj.description, list]
    .filter(Boolean)
    .join("\n\n");
};

const faqBlock = (items = []) =>
  (items || [])
    .filter((f) => usable(f?.question) && usable(f?.answer))
    .map((f) => `Q: ${f.question}\nA: ${f.answer}`)
    .join("\n\n");

const topicPage = (title, path, page) =>
  [
    `## ${title}\n\nURL: ${SITE_URL}${path}`,
    ...Object.values(page || {}).map(section),
  ]
    .filter(Boolean)
    .join("\n\n");

const detailPage = (kind, base, item) =>
  [
    `### ${item.title}\n\nURL: ${SITE_URL}${base}/${item.slug}`,
    usable(item.summary) && item.summary,
    item.hero && join(item.hero.headingLead, item.hero.headingAccent),
    usable(item.hero?.description) && item.hero.description,
    (item.problems || []).length && `Problems it solves:\n${bullets(item.problems)}`,
    (item.builds || []).length && `${kind}:\n${bullets(item.builds)}`,
    faqBlock(item.faq) && `Questions:\n\n${faqBlock(item.faq)}`,
  ]
    .filter(Boolean)
    .join("\n\n");

// A guide: the question, the short answer, then each section answer-first
const guidePage = (g) =>
  [
    `### ${g.question}\n\nURL: ${SITE_URL}/guides/${g.slug}\nLast updated: ${g.updated}`,
    `Short answer: ${g.answer}`,
    bullets(g.facts.map((f) => ({ title: f.label, text: f.value }))) &&
      `Key facts:\n${bullets(g.facts.map((f) => ({ title: f.label, text: f.value })))}`,
    g.table &&
      `${g.table.caption}:\n${g.table.rows
        .map(([label, ...cells]) =>
          `- ${label}: ${cells.map((c, i) => `${g.table.columns[i + 1]}: ${c}`).join("; ")}`,
        )
        .join("\n")}`,
    ...g.sections.map((part) =>
      [`#### ${part.heading}`, part.answer, bullets(part.points), usable(part.text) && part.text]
        .filter(Boolean)
        .join("\n\n"),
    ),
    faqBlock(g.faq) && `Questions:\n\n${faqBlock(g.faq)}`,
  ]
    .filter(Boolean)
    .join("\n\n");

const caseStudies = () =>
  (PortfolioData.projectsSection || [])
    .map((project) => getCaseStudy(project.id))
    .filter(Boolean)
    .map((c) =>
      [
        `### ${c.hero.name}${c.hero.sector ? ` (${c.hero.sector})` : ""}`,
        `URL: ${SITE_URL}/case-study/${c.id}`,
        usable(c.hero.text) && c.hero.text,
        usable(c.inShort?.problem) && `The problem: ${c.inShort.problem}`,
        usable(c.inShort?.built) && `What we built: ${c.inShort.built}`,
      ]
        .filter(Boolean)
        .join("\n"),
    )
    .join("\n\n");

export function GET() {
  const body = [
    `# System Heuristics: full site content`,
    `> System Heuristics is an external tech team for growing businesses. It takes ownership of the software a business already runs on, and builds the tools, automations, and AI systems it needs next. It fixes what breaks and keeps everything secure, while the client keeps their code, their accounts, and the final say.`,
    `Short index: ${SITE_URL}/llms.txt. Book a 15-minute intro: ${SITE_URL}/book. Contact: ${SITE_URL}/contact.`,
    topicPage("What we do", "/what-we-do", TopicPagesData.whatWeDo),
    `## Services\n\nURL: ${SITE_URL}/services`,
    ...ServiceLandingDetails.map((s) => detailPage("What's included", "/services", s)),
    `## Industries\n\nURL: ${SITE_URL}/industries`,
    ...IndustryLandingDetails.map((i) => detailPage("What we usually handle", "/industries", i)),
    topicPage("How it works", "/how-it-works", TopicPagesData.howItWorks),
    topicPage("Ownership & security", "/ownership-security", TopicPagesData.ownership),
    topicPage("Tech review", "/tech-review", TopicPagesData.techReview),
    `## Frequently asked questions\n\nURL: ${SITE_URL}/faq\n\n${faqBlock(HomeLandingData.faq?.items)}`,
    `## Guides\n\nURL: ${SITE_URL}/guides`,
    ...Guides.map(guidePage),
    `## Case studies\n\nURL: ${SITE_URL}/case-study\n\n${caseStudies()}`,
  ]
    .filter(Boolean)
    .join("\n\n");

  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
