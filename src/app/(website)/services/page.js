import Services from "@/components/pages/services/Services";
import JsonLd from "@/utils/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/utils/seo/schemas";
import { buildPageMetadata, PRIMARY_KEYWORDS } from "@/utils/seo/siteSeo";

export const metadata = buildPageMetadata({
  title: "Services — AI Automation, Integrations & Custom Software",
  description:
    "Services from System Heuristics: AI agents, sales, marketing and business automation, integrations, and custom software for growing businesses.",
  path: "/services",
  keywords: [
    ...PRIMARY_KEYWORDS,
    "software services",
    "AI automation services",
    "custom software services",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: "/services",
            name: metadata.title,
            description: metadata.description,
            type: "CollectionPage",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
        ]}
      />
      <Services />
    </>
  );
}
