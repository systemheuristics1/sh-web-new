// Entry point for a redesigned service page (/services/<slug>).
// Same look as the redesigned home and Services pages. Copy lives in
// data/pages/services/ServiceLandingDetailsData.jsx.

import { ServiceLandingCommon } from "../../../../data/pages/services/ServiceLandingDetailsData";
import HomeFaq from "../../home/home-faq/HomeFaq";
import HomeFinalCta from "../../home/home-final-cta/HomeFinalCta";
import HomeHowItWorks from "../../home/home-how-it-works/HomeHowItWorks";
import shared from "../../home/home-shared.module.css";
import ServiceLandingBuild from "./ServiceLandingBuild";
import ServiceLandingHero from "./ServiceLandingHero";
import ServiceLandingProblems from "./ServiceLandingProblems";
import ServiceLandingRelated from "./ServiceLandingRelated";

export default function ServiceLandingMain({ service }) {
  const faq = {
    eyebrow: ServiceLandingCommon.faq.eyebrow,
    headingLead: ServiceLandingCommon.faq.headingLead,
    headingAccent: `${service.title.toLowerCase()}.`,
    description: `Straight answers about ${service.title.toLowerCase()}, in plain English.`,
    items: service.faq,
  };

  return (
    // Keyed by service, so moving between service pages starts fresh
    <div className={shared.page} key={service.slug}>
      <ServiceLandingHero service={service} />
      <ServiceLandingProblems service={service} />
      <ServiceLandingBuild service={service} />
      <HomeHowItWorks />
      <HomeFaq data={faq} />
      <ServiceLandingRelated service={service} />
      <HomeFinalCta />
    </div>
  );
}
