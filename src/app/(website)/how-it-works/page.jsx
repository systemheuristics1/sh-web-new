import HowItWorks from "@/page-files/how-it-works/HowItWorks";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";

export const metadata = getPageMetadata("/how-it-works");

export default function Page() {
  return (
    <>
      <StructuredData path="/how-it-works" />
      <HowItWorks />
    </>
  );
}
