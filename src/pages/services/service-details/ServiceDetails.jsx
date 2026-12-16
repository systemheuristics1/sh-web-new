import { useParams } from "react-router-dom";
import ServiceDetailsMain from "../../../components/pages/services/service-details/ServiceDetailsMain";
import ServiceLandingMain from "../../../components/pages/services/service-landing/ServiceLandingMain";
import { findServiceLanding } from "../../../data/pages/services/ServiceLandingDetailsData";

// Services from the redesigned Services page open the new design; older
// slugs (such as /services/generative-ai) keep the previous page.
const ServiceDetails = () => {
  const { id } = useParams();
  const service = findServiceLanding(id);

  return service ? <ServiceLandingMain service={service} /> : <ServiceDetailsMain />;
};

export default ServiceDetails;
