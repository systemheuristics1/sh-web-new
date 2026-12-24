// /sitemap.xml, built from the same data as the pages, so new services,
// industries and case studies are listed without editing this file.
// SH Media is kept off the menus on purpose, so it is left out.

import { ServiceLandingDetails } from "../data/pages/services/ServiceLandingDetailsData";
import { IndustryLandingDetails } from "../data/pages/industries/IndustryLandingDetailsData";
import { getCaseStudy } from "../data/pages/portfolio/CaseStudyDetailData";
import { PortfolioData } from "../data/pages/portfolio/PortfolioData";
import { Guides } from "../data/pages/guides/GuidesData";

const SITE_URL = "https://www.systemheuristics.com";

// Date of the last content update; change it when pages change
const LAST_UPDATED = new Date("2026-12-23");

const page = (path, priority, changeFrequency = "monthly") => ({
  url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
  lastModified: LAST_UPDATED,
  changeFrequency,
  priority,
});

export default function sitemap() {
  return [
    page("/", 1.0, "weekly"),
    page("/what-we-do", 0.9),
    page("/services", 0.9, "weekly"),
    page("/industries", 0.9, "weekly"),
    page("/case-study", 0.9, "weekly"),
    page("/how-it-works", 0.8),
    page("/ownership-security", 0.8),
    page("/tech-review", 0.8),
    page("/about-us", 0.8),
    page("/careers", 0.5),
    page("/faq", 0.7),
    page("/guides", 0.7),
    page("/contact", 0.8),
    page("/private-portfolio", 0.6),
    page("/privacy-policy", 0.3, "yearly"),
    page("/terms-and-conditions", 0.3, "yearly"),

    ...ServiceLandingDetails.map((s) => page(`/services/${s.slug}`, 0.8)),
    ...IndustryLandingDetails.map((i) => page(`/industries/${i.slug}`, 0.8)),
    ...Guides.map((g) => ({ ...page(`/guides/${g.slug}`, 0.7), lastModified: new Date(g.updated) })),
    ...(PortfolioData.projectsSection || [])
      .filter((p) => getCaseStudy(p.id))
      .map((p) => page(`/case-study/${p.id}`, 0.7)),
  ];
}
