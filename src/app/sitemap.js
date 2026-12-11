import { getProjects } from "@/data/pages/projects/ProjectsData";
import { getServices } from "@/data/pages/services/ServicesData";
import { getIndustries } from "@/data/pages/industries/IndustriesData";
import { SITE_URL } from "@/utils/seo/siteSeo";

export default function sitemap() {
  const now = new Date();

  const staticRoutes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/about", priority: 0.9, changeFrequency: "monthly" },
    { path: "/case-studies", priority: 0.9, changeFrequency: "weekly" },
    { path: "/projects", priority: 0.9, changeFrequency: "weekly" },
    {
      path: "/projects?industry=healthcare",
      priority: 0.85,
      changeFrequency: "weekly",
    },
    {
      path: "/projects?industry=construction",
      priority: 0.85,
      changeFrequency: "weekly",
    },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/industries", priority: 0.85, changeFrequency: "monthly" },
    { path: "/tech-review", priority: 0.85, changeFrequency: "monthly" },
    { path: "/how-it-works", priority: 0.8, changeFrequency: "monthly" },
    { path: "/ownership-security", priority: 0.8, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.85, changeFrequency: "monthly" },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
    {
      path: "/terms-and-conditions",
      priority: 0.3,
      changeFrequency: "yearly",
    },
  ];

  const projectRoutes = getProjects()
    .filter((project) => project.slug && !project.private)
    .map((project) => ({
      path: `/projects/${project.slug}`,
      priority: project.featured ? 0.8 : 0.7,
      changeFrequency: "monthly",
    }));

  const serviceRoutes = getServices().map((item) => ({
    path: `/services/${item.slug}`,
    priority: 0.8,
    changeFrequency: "monthly",
  }));

  const industryRoutes = getIndustries().map((item) => ({
    path: `/industries/${item.slug}`,
    priority: 0.8,
    changeFrequency: "monthly",
  }));

  return [
    ...staticRoutes,
    ...projectRoutes,
    ...serviceRoutes,
    ...industryRoutes,
  ].map((route) => ({
    url: `${SITE_URL}${route.path === "/" ? "" : route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
