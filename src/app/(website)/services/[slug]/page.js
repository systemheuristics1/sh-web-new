import { notFound } from "next/navigation";
import ServiceDetail from "@/components/pages/services/ServiceDetail";
import {
  getServices,
  getServiceBySlug,
} from "@/data/pages/services/ServicesData";
import JsonLd from "@/utils/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/utils/seo/schemas";
import { buildPageMetadata, PRIMARY_KEYWORDS } from "@/utils/seo/siteSeo";

/* Only slugs listed in the data file exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return getServices().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = getServiceBySlug(slug);

  if (!item) {
    return { title: "Services Not Found" };
  }

  return buildPageMetadata({
    title: `${item.title} — Services`,
    description: `${item.title} from System Heuristics: ${item.description}`,
    path: `/services/${item.slug}`,
    keywords: [...PRIMARY_KEYWORDS, item.title, "software services"],
  });
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const item = getServiceBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: `/services/${item.slug}`,
            name: item.title,
            description: `${item.title} from System Heuristics: ${item.description}`,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: item.title, path: `/services/${item.slug}` },
          ]),
        ]}
      />
      <ServiceDetail service={item} />
    </>
  );
}
