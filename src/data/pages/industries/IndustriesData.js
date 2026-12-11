/* Industries for /industries and /industries/[slug]. */
export const IndustriesData = {
  items: [
    { slug: "healthcare", title: "Healthcare" },
    { slug: "construction", title: "Construction" },
  ],
};

export function getIndustries() {
  return IndustriesData.items;
}

export function getIndustryBySlug(slug) {
  return IndustriesData.items.find((item) => item.slug === slug) || null;
}
