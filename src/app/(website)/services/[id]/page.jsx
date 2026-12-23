import { notFound, permanentRedirect } from "next/navigation";
import ServiceDetails from "@/page-files/services/service-details/ServiceDetails";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";
import {
  SERVICE_MOVED,
  ServiceLandingDetails,
  findServiceLanding,
} from "@/data/pages/services/ServiceLandingDetailsData";
import { ServiceDetailsData } from "@/data/pages/services/service-details/ServiceDetailsData";

// Redesigned services first, then the older service pages still served
const legacySlugs = () =>
  (ServiceDetailsData?.eachServiceDetails || [])
    .map((item) => item.path?.replace(/^\//, ""))
    .filter(Boolean);

const exists = (id) => Boolean(findServiceLanding(id)) || legacySlugs().includes(id);

export function generateStaticParams() {
  const slugs = new Set([
    ...ServiceLandingDetails.map((service) => service.slug),
    ...legacySlugs(),
  ]);
  // Merged services only redirect, so they get no page of their own
  return [...slugs].filter((id) => !SERVICE_MOVED[id]).map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  return getPageMetadata(`/services/${id}`);
}

export default async function Page({ params }) {
  const { id } = await params;
  // Services that were merged go to their replacement
  if (SERVICE_MOVED[id]) permanentRedirect(`/services/${SERVICE_MOVED[id]}`);
  if (!exists(id)) notFound();

  return (
    <>
      <StructuredData path={`/services/${id}`} />
      <ServiceDetails id={id} />
    </>
  );
}
