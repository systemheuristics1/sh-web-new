import Faq from "@/page-files/faq/Faq";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";

export const metadata = getPageMetadata("/faq");

export default function Page() {
  return (
    <>
      <StructuredData path="/faq" />
      <Faq />
    </>
  );
}
