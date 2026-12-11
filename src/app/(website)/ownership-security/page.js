import JsonLd from "@/utils/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/utils/seo/schemas";
import { buildPageMetadata, PRIMARY_KEYWORDS } from "@/utils/seo/siteSeo";

export const metadata = buildPageMetadata({
  title: "Ownership & Security — Your Code and Accounts Stay Yours",
  description:
    "How System Heuristics keeps your code, cloud accounts, and domains in your name, manages access safely, and keeps your systems secure and backed up.",
  path: "/ownership-security",
  keywords: [
    ...PRIMARY_KEYWORDS,
    "software ownership",
    "code ownership",
    "IT security for small business",
  ],
});

export default function OwnershipSecurityPage() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            path: "/ownership-security",
            name: metadata.title,
            description: metadata.description,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Ownership & Security", path: "/ownership-security" },
          ]),
        ]}
      />
    </>
  );
}
