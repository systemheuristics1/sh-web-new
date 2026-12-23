import { notFound, permanentRedirect } from "next/navigation";
import ServiceDetails from "@/page-files/services/service-details/ServiceDetails";
import { StructuredData, getPageMetadata } from "@/components/seo/Seo";
import {
  SERVICE_MOVED,
  ServiceLandingDetails,
  findServiceLanding,
} from "@/data/pages/services/ServiceLandingDetailsData";

export function generateStaticParams() {
  return ServiceLandingDetails.map((service) => ({ id: service.slug }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  return getPageMetadata(`/services/${id}`);
}

export default async function Page({ params }) {
  const { id } = await params;
  // Earlier and merged services go to the page that replaced them
  if (SERVICE_MOVED[id]) permanentRedirect(`/services/${SERVICE_MOVED[id]}`);
  if (!findServiceLanding(id)) notFound();

  return (
    <>
      <StructuredData path={`/services/${id}`} />
      <ServiceDetails id={id} />
    </>
  );
}
