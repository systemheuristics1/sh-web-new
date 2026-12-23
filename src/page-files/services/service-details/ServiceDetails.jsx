"use client";

import ServiceLandingMain from "../../../components/website/services/service-landing/ServiceLandingMain";
import { findServiceLanding } from "../../../data/pages/services/ServiceLandingDetailsData";

// A service page. Earlier service slugs are redirected to their replacement
// by the route (app/(website)/services/[id]/page.jsx).
const ServiceDetails = ({ id }) => {
  return <ServiceLandingMain service={findServiceLanding(id)} />;
};

export default ServiceDetails;
