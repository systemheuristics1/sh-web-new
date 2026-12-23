import CaseStudy from "@/page-files/case-study/CaseStudy";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";

export const metadata = getPageMetadata("/case-study");

export default function Page() {
  return (
    <>
      <StructuredData path="/case-study" />
      <CaseStudy />
    </>
  );
}
