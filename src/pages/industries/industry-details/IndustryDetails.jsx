import { useParams } from "react-router-dom";
import IndustryDetailsMain from "../../../components/pages/industries/industry-details/IndustryDetailsMain";
import IndustryLandingMain from "../../../components/pages/industries/industry-landing/IndustryLandingMain";
import { findIndustryLanding } from "../../../data/pages/industries/IndustryLandingDetailsData";

// Industries from the redesigned Industries page open the new design; older
// slugs (such as /industries/fintech) keep the previous page.
const IndustryDetails = () => {
  const { id } = useParams();
  const industry = findIndustryLanding(id);

  return industry ? (
    <IndustryLandingMain industry={industry} />
  ) : (
    <IndustryDetailsMain />
  );
};

export default IndustryDetails;
