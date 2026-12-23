import TechReview from "@/page-files/tech-review/TechReview";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";

export const metadata = getPageMetadata("/tech-review");

export default function Page() {
  return (
    <>
      <StructuredData path="/tech-review" />
      <TechReview />
    </>
  );
}
