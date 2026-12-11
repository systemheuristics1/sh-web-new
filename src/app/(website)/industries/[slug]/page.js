import { notFound } from "next/navigation";
import {
  getIndustries,
  getIndustryBySlug,
} from "@/data/pages/industries/IndustriesData";
import JsonLd from "@/utils/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/utils/seo/schemas";
import { buildPageMetadata, PRIMARY_KEYWORDS } from "@/utils/seo/siteSeo";

/* Only slugs listed in the data file exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getIndustries().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = getIndustryBySlug(slug);

  if (!item) {
    return { title: "Industries Not Found" };
  }

  return buildPageMetadata({
    title: `${item.title} Software & Automation`,
    description: `${item.title} software, AI automation, and integrations from System Heuristics.`,
    path: `/industries/${item.slug}`,
    keywords: [...PRIMARY_KEYWORDS, item.title, "industry software"],
  });
}

export default async function IndustryDetailPage({ params }) {
  const { slug } = await params;
  const item = getIndustryBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: `/industries/${item.slug}`,
            name: item.title,
            description: `${item.title} software, AI automation, and integrations from System Heuristics.`,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
            { name: item.title, path: `/industries/${item.slug}` },
          ]),
        ]}
      />
    </>
  );
}
