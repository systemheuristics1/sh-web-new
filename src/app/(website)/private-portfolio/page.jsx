import PrivatePortfolio from "@/page-files/private-portfolio/PrivatePortfolio";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";

export const metadata = getPageMetadata("/private-portfolio");

export default function Page() {
  return (
    <>
      <StructuredData path="/private-portfolio" />
      <PrivatePortfolio />
    </>
  );
}
