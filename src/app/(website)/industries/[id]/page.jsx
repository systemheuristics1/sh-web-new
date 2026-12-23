import { notFound } from "next/navigation";
import IndustryDetails from "@/page-files/industries/industry-details/IndustryDetails";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";
import {
  IndustryLandingDetails,
  findIndustryLanding,
} from "@/data/pages/industries/IndustryLandingDetailsData";
import { IndustryDetailsData } from "@/data/pages/industries/industry-details/IndustryDetailsData";

// Redesigned industries first, then the older industry pages still served
const legacySlugs = () =>
  (IndustryDetailsData?.industries || [])
    .map((item) => item.path?.replace(/^\//, ""))
    .filter(Boolean);

const exists = (id) => Boolean(findIndustryLanding(id)) || legacySlugs().includes(id);

export function generateStaticParams() {
  const slugs = new Set([
    ...IndustryLandingDetails.map((industry) => industry.slug),
    ...legacySlugs(),
  ]);
  return [...slugs].map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  return getPageMetadata(`/industries/${id}`);
}

export default async function Page({ params }) {
  const { id } = await params;
  if (!exists(id)) notFound();

  return (
    <>
      <StructuredData path={`/industries/${id}`} />
      <IndustryDetails id={id} />
    </>
  );
}
