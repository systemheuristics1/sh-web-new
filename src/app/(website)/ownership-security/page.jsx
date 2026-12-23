import OwnershipSecurity from "@/page-files/ownership-security/OwnershipSecurity";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";

export const metadata = getPageMetadata("/ownership-security");

export default function Page() {
  return (
    <>
      <StructuredData path="/ownership-security" />
      <OwnershipSecurity />
    </>
  );
}
