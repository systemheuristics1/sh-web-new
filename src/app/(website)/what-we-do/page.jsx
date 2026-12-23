import WhatWeDo from "@/page-files/what-we-do/WhatWeDo";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";

export const metadata = getPageMetadata("/what-we-do");

export default function Page() {
  return (
    <>
      <StructuredData path="/what-we-do" />
      <WhatWeDo />
    </>
  );
}
