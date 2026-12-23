import Contact from "@/page-files/contact/Contact";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";

export const metadata = getPageMetadata("/contact");

export default function Page() {
  return (
    <>
      <StructuredData path="/contact" />
      <Contact />
    </>
  );
}
