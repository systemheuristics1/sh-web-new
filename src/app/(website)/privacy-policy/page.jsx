import PrivacyPolicy from "@/page-files/privacy-policy/PrivacyPolicy";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";

export const metadata = getPageMetadata("/privacy-policy");

export default function Page() {
  return (
    <>
      <StructuredData path="/privacy-policy" />
      <PrivacyPolicy />
    </>
  );
}
