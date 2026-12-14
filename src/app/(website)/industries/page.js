import Industries from "@/components/pages/industries/Industries";
import JsonLd from "@/utils/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/utils/seo/schemas";
import { buildPageMetadata, PRIMARY_KEYWORDS } from "@/utils/seo/siteSeo";

export const metadata = buildPageMetadata({
  title: "Industries — Healthcare, Construction & More",
  description:
    "Industries System Heuristics builds for, including healthcare and construction: AI automation, integrations, and custom software for industry workflows.",
  path: "/industries",
  keywords: [
    ...PRIMARY_KEYWORDS,
    "healthcare software",
    "construction software",
    "industry software solutions",
  ],
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: "/industries",
            name: metadata.title,
            description: metadata.description,
            type: "CollectionPage",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
          ]),
        ]}
      />
      <Industries />
    </>
  );
}
