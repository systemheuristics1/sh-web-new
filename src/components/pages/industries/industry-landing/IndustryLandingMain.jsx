// Entry point for a redesigned industry page (/industries/<slug>).
// Same look as the redesigned home, Services, and service pages; it reuses
// the service page sections with industry wording. Copy lives in
// data/pages/industries/IndustryLandingDetailsData.jsx.

import { IndustryLandingCommon } from "../../../../data/pages/industries/IndustryLandingDetailsData";
import HomeFaq from "../../home/home-faq/HomeFaq";
import HomeFinalCta from "../../home/home-final-cta/HomeFinalCta";
import HomeHowItWorks from "../../home/home-how-it-works/HomeHowItWorks";
import shared from "../../home/home-shared.module.css";
import ServiceLandingBuild from "../../services/service-landing/ServiceLandingBuild";
import ServiceLandingHero from "../../services/service-landing/ServiceLandingHero";
import ServiceLandingProblems from "../../services/service-landing/ServiceLandingProblems";
import ServiceLandingRelated from "../../services/service-landing/ServiceLandingRelated";
import IndustryLandingBanner from "./IndustryLandingBanner";
import IndustryLandingResults from "./IndustryLandingResults";

export default function IndustryLandingMain({ industry }) {
  const common = IndustryLandingCommon;
  const name = industry.title.toLowerCase();

  const faq = {
    eyebrow: common.faq.eyebrow,
    headingLead: common.faq.headingLead,
    headingAccent: `${name} teams.`,
    description: `Straight answers for ${name} businesses, in plain English.`,
    items: industry.faq,
  };

  return (
    // Keyed by industry, so moving between industry pages starts fresh
    <div className={shared.page} key={industry.slug}>
      <ServiceLandingHero service={industry} common={common} />
      <IndustryLandingBanner industry={industry} />
      <ServiceLandingProblems service={industry} />
      <ServiceLandingBuild service={industry} copy={common.build} />
      <IndustryLandingResults industry={industry} />
      <ServiceLandingRelated
        slugs={industry.services}
        copy={{
          eyebrow: common.related.eyebrow,
          headingLead: common.related.headingLead,
          headingAccent: `${name} teams.`,
          linkLabel: common.related.linkLabel,
        }}
      />
      <HomeHowItWorks />
      <HomeFaq data={faq} />
      <HomeFinalCta />
    </div>
  );
}
