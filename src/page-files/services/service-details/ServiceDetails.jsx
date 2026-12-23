"use client";

import dynamic from "next/dynamic";
import ServiceLandingMain from "../../../components/website/services/service-landing/ServiceLandingMain";
import { findServiceLanding } from "../../../data/pages/services/ServiceLandingDetailsData";

// The older service pages read the window size while rendering, so they are
// drawn in the browser only, as before the move to Next.js
const ServiceDetailsMain = dynamic(
  () => import("../../../components/website/services/service-details/ServiceDetailsMain"),
  { ssr: false },
);

// Services from the redesigned Services page open the new design; older slugs
// (such as /services/generative-ai) keep the previous page. Slugs of services
// that were merged are sent on to their replacement by the route
// (app/(website)/services/[id]/page.jsx).
const ServiceDetails = ({ id }) => {
  const service = findServiceLanding(id);

  return service ? <ServiceLandingMain service={service} /> : <ServiceDetailsMain />;
};

export default ServiceDetails;
