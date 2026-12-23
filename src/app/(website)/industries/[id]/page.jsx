import { notFound, permanentRedirect } from "next/navigation";
import IndustryDetails from "@/page-files/industries/industry-details/IndustryDetails";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";
import {
  INDUSTRY_MOVED,
  IndustryLandingDetails,
  findIndustryLanding,
} from "@/data/pages/industries/IndustryLandingDetailsData";

export function generateStaticParams() {
  return IndustryLandingDetails.map((industry) => ({ id: industry.slug }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  return getPageMetadata(`/industries/${id}`);
}

export default async function Page({ params }) {
  const { id } = await params;
  // Earlier industry pages go to where that content lives now
  if (INDUSTRY_MOVED[id]) permanentRedirect(INDUSTRY_MOVED[id]);
  if (!findIndustryLanding(id)) notFound();

  return (
    <>
      <StructuredData path={`/industries/${id}`} />
      <IndustryDetails id={id} />
    </>
  );
}
