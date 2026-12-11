/* Services for /services and /services/[slug]. Seeded from the footer's
   "What We Offer" list; add or rename entries here. */
export const ServicesData = {
  items: [
    { slug: "sales-automation", title: "Sales Automation" },
    { slug: "marketing-automation", title: "Marketing Automation" },
    { slug: "ai-agents", title: "AI Agents" },
    { slug: "business-automation", title: "Business Automation" },
    { slug: "custom-software", title: "Custom Software" },
  ],
};

export function getServices() {
  return ServicesData.items;
}

export function getServiceBySlug(slug) {
  return ServicesData.items.find((item) => item.slug === slug) || null;
}
