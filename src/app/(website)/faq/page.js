import Faq from "@/components/pages/faq/Faq";
import { getFaqItems } from "@/data/pages/faq/FaqData";
import JsonLd from "@/utils/seo/JsonLd";
import {
  breadcrumbSchema,
  faqPageSchema,
  webPageSchema,
} from "@/utils/seo/schemas";
import { buildPageMetadata, PRIMARY_KEYWORDS } from "@/utils/seo/siteSeo";

export const metadata = buildPageMetadata({
  title: "FAQ — Working With Your External Tech Team",
  description:
    "Answers to common questions about working with System Heuristics: tech reviews, ownership of your code and accounts, security, pricing, and how ongoing support works.",
  path: "/faq",
  keywords: [
    ...PRIMARY_KEYWORDS,
    "System Heuristics FAQ",
    "external tech team questions",
  ],
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: "/faq",
            name: metadata.title,
            description: metadata.description,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: "/faq" },
          ]),
          faqPageSchema(getFaqItems()),
        ]}
      />
      <Faq />
    </>
  );
}
