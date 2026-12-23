import Media from "@/page-files/media/Media";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";

export const metadata = getPageMetadata("/media");

export default function Page() {
  return (
    <>
      <StructuredData path="/media" />
      <Media />
    </>
  );
}
