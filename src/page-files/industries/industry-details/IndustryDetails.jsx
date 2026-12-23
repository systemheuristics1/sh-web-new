"use client";

import IndustryLandingMain from "../../../components/website/industries/industry-landing/IndustryLandingMain";
import dynamic from "next/dynamic";
import { findIndustryLanding } from "../../../data/pages/industries/IndustryLandingDetailsData";

// The older industry pages read the window size while rendering, so they are
// drawn in the browser only, as before the move to Next.js
const IndustryDetailsMain = dynamic(
  () => import("../../../components/website/industries/industry-details/IndustryDetailsMain"),
  { ssr: false },
);

// Industries from the redesigned Industries page open the new design; older
// slugs (such as /industries/fintech) keep the previous page.
const IndustryDetails = ({ id }) => {
  const industry = findIndustryLanding(id);

  return industry ? (
    <IndustryLandingMain industry={industry} />
  ) : (
    <IndustryDetailsMain />
  );
};

export default IndustryDetails;
