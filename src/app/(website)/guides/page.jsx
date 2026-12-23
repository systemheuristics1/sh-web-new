import Guides from "@/page-files/guides/Guides";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";

export const metadata = getPageMetadata("/guides");

export default function Page() {
  return (
    <>
      <StructuredData path="/guides" />
      <Guides />
    </>
  );
}
