import AboutUs from "@/page-files/about-us/AboutUs";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";

export const metadata = getPageMetadata("/about-us");

export default function Page() {
  return (
    <>
      <StructuredData path="/about-us" />
      <AboutUs />
    </>
  );
}
