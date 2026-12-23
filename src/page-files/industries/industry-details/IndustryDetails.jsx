"use client";

import IndustryLandingMain from "../../../components/website/industries/industry-landing/IndustryLandingMain";
import { findIndustryLanding } from "../../../data/pages/industries/IndustryLandingDetailsData";

// An industry page. Earlier industry slugs are redirected by the route
// (app/(website)/industries/[id]/page.jsx).
const IndustryDetails = ({ id }) => {
  return <IndustryLandingMain industry={findIndustryLanding(id)} />;
};

export default IndustryDetails;
