// Entry point for the Industries page (redesign).
// Same look as the redesigned home and Services pages: their shared layout and
// type (home-shared.module.css), hero background, and colours from the site
// theme. Copy lives in data/pages/industries/IndustriesLandingData.jsx.
// The previous page's sections (hero, industries-section, how-we-work) are no
// longer shown here; the industry pages (/industries/<slug>) are unchanged.

import HomeFinalCta from "../home/home-final-cta/HomeFinalCta";
import HomeHowItWorks from "../home/home-how-it-works/HomeHowItWorks";
import shared from "../home/home-shared.module.css";
import IndustriesHero from "./landing/IndustriesHero";
import IndustriesList from "./landing/IndustriesList";
import IndustriesOthers from "./landing/IndustriesOthers";
import IndustriesPattern from "./landing/IndustriesPattern";

const IndustriesMain = () => {
  return (
    <div className={shared.page}>
      <IndustriesHero />
      <IndustriesPattern />
      <IndustriesList />
      <IndustriesOthers />
      <HomeHowItWorks />
      <HomeFinalCta />
    </div>
  );
};

export default IndustriesMain;
