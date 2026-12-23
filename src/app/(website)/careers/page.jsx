import Careers from "@/page-files/careers/Careers";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";

export const metadata = getPageMetadata("/careers");

export default function Page() {
  return (
    <>
      <StructuredData path="/careers" />
      <Careers />
    </>
  );
}
