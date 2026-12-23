// Entry point for the Services page (redesign).
// Same look as the redesigned home page: its shared layout and type
// (home-shared.module.css), hero background, and colours from the site theme.
// Copy lives in data/pages/services/ServicesLandingData.jsx.
// The previous page's sections (hero, intro-section, services-section,
// services-process-section, techs-section) are no longer shown here.

import HomeFinalCta from "../home/home-final-cta/HomeFinalCta";
import HomeHowItWorks from "../home/home-how-it-works/HomeHowItWorks";
import HomeServices from "../home/home-services/HomeServices";
import shared from "../home/home-shared.module.css";
import ServicesBuild from "./landing/ServicesBuild";
import ServicesHero from "./landing/ServicesHero";
import ServicesPaths from "./landing/ServicesPaths";
import ServicesPromise from "./landing/ServicesPromise";
import ServicesRun from "./landing/ServicesRun";
import ServicesTools from "./landing/ServicesTools";

const ServicesMain = () => {
  return (
    <div className={shared.page}>
      <ServicesHero />
      <ServicesPaths />
      {/* All four services as cards, each opening its page */}
      <HomeServices />
      <ServicesRun />
      <ServicesBuild />
      <ServicesTools />
      <ServicesPromise />
      <HomeHowItWorks />
      <HomeFinalCta />
    </div>
  );
};

export default ServicesMain;
