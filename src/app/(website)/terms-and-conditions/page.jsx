import TermsAndConditions from "@/page-files/terms-and-conditions/TermsAndConditions";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";

export const metadata = getPageMetadata("/terms-and-conditions");

export default function Page() {
  return (
    <>
      <StructuredData path="/terms-and-conditions" />
      <TermsAndConditions />
    </>
  );
}
