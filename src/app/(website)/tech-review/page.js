import JsonLd from "@/utils/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/utils/seo/schemas";
import { buildPageMetadata, PRIMARY_KEYWORDS } from "@/utils/seo/siteSeo";

export const metadata = buildPageMetadata({
  title: "Tech Review — Your Written Plan in 5 Working Days",
  description:
    "Start with a System Heuristics tech review: a written plan in 5 working days covering what to fix first, your security status, and who owns your code, servers, and domains.",
  path: "/tech-review",
  keywords: [
    ...PRIMARY_KEYWORDS,
    "tech review",
    "software audit",
    "IT systems review",
  ],
});

export default function TechReviewPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: "/tech-review",
            name: metadata.title,
            description: metadata.description,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Tech Review", path: "/tech-review" },
          ]),
        ]}
      />
    </>
  );
}
