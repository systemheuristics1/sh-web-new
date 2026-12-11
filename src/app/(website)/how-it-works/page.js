import JsonLd from "@/utils/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/utils/seo/schemas";
import { buildPageMetadata, PRIMARY_KEYWORDS } from "@/utils/seo/siteSeo";

export const metadata = buildPageMetadata({
  title: "How It Works — From Tech Review to Ongoing Support",
  description:
    "How working with System Heuristics works: start with a tech review, agree a plan, then we take ownership of your systems and build what you need next.",
  path: "/how-it-works",
  keywords: [...PRIMARY_KEYWORDS, "how it works", "external tech team process"],
});

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: "/how-it-works",
            name: metadata.title,
            description: metadata.description,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "How It Works", path: "/how-it-works" },
          ]),
        ]}
      />
    </>
  );
}
