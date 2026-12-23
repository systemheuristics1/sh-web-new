import { Navigate, useParams } from "react-router-dom";
import ServiceDetailsMain from "../../../components/pages/services/service-details/ServiceDetailsMain";
import ServiceLandingMain from "../../../components/pages/services/service-landing/ServiceLandingMain";
import {
  SERVICE_MOVED,
  findServiceLanding,
} from "../../../data/pages/services/ServiceLandingDetailsData";

// Services from the redesigned Services page open the new design; slugs of
// services that were merged forward to their replacement; older slugs (such
// as /services/generative-ai) keep the previous page.
const ServiceDetails = () => {
  const { id } = useParams();
  if (SERVICE_MOVED[id]) {
    return <Navigate to={`/services/${SERVICE_MOVED[id]}`} replace />;
  }
  const service = findServiceLanding(id);

  return service ? <ServiceLandingMain service={service} /> : <ServiceDetailsMain />;
};

export default ServiceDetails;
