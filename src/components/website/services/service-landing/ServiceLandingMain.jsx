// Entry point for a redesigned service page (/services/<slug>).
// Same look as the redesigned home and Services pages. Copy lives in
// data/pages/services/ServiceLandingDetailsData.jsx.

import { ServiceLandingCommon } from "../../../../data/pages/services/ServiceLandingDetailsData";
import HomeFaq from "../../home/home-faq/HomeFaq";
import HomeFinalCta from "../../home/home-final-cta/HomeFinalCta";
import HomeHowItWorks from "../../home/home-how-it-works/HomeHowItWorks";
import { GuideLinks } from "../../guides/GuideSections";
import shared from "../../home/home-shared.module.css";
import ServiceLandingBuild from "./ServiceLandingBuild";
import ServiceLandingHero from "./ServiceLandingHero";
import ServiceLandingProblems from "./ServiceLandingProblems";
import ServiceLandingRelated from "./ServiceLandingRelated";

export default function ServiceLandingMain({ service }) {
  // faqTopic: how the FAQ heading names the service (else its title)
  const topic = service.faqTopic || service.title.toLowerCase();
  const faq = {
    eyebrow: ServiceLandingCommon.faq.eyebrow,
    headingLead: ServiceLandingCommon.faq.headingLead,
    headingAccent: `${topic}.`,
    description: `Straight answers about ${topic}, in plain English.`,
    items: service.faq,
  };

  return (
    // Keyed by service, so moving between service pages starts fresh
    <div className={shared.page} key={service.slug}>
      <ServiceLandingHero service={service} />
      <ServiceLandingProblems service={service} />
      <ServiceLandingBuild service={service} copy={service.buildCopy} />
      <HomeHowItWorks />
      <HomeFaq data={faq} />
      <GuideLinks page={`/services/${service.slug}`} />
      <ServiceLandingRelated service={service} />
      <HomeFinalCta />
    </div>
  );
}
