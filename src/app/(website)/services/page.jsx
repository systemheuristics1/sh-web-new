import Services from "@/page-files/services/Services";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";

export const metadata = getPageMetadata("/services");

export default function Page() {
  return (
    <>
      <StructuredData path="/services" />
      <Services />
    </>
  );
}
