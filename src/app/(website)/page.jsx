import Home from "@/page-files/home/Home";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";

export const metadata = getPageMetadata("/");

export default function Page() {
  return (
    <>
      <StructuredData path="/" />
      <Home />
    </>
  );
}
