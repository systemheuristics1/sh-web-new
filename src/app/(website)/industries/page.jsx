import Industries from "@/page-files/industries/Industries";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";

export const metadata = getPageMetadata("/industries");

export default function Page() {
  return (
    <>
      <StructuredData path="/industries" />
      <Industries />
    </>
  );
}
