// Entry point for the Home page sections (redesign).
// Colours, background and the splash-cursor animation come from the site-wide
// theme (variables.css / globals.css / App.jsx); these sections only lay out
// content on top of it. Copy lives in data/pages/home/HomeLandingData.jsx.

import HomeHero from "./home-hero/HomeHero";
import HomeClients from "./home-clients/HomeClients";
import HomeReview from "./home-review/HomeReview";
import HomeProblems from "./home-problems/HomeProblems";
import HomeWhatWeDo from "./home-what-we-do/HomeWhatWeDo";
import HomeServices from "./home-services/HomeServices";
import HomeIndustries from "./home-industries/HomeIndustries";
import HomeOwnership from "./home-ownership/HomeOwnership";
import HomeHowItWorks from "./home-how-it-works/HomeHowItWorks";
import HomeResults from "./home-results/HomeResults";
import HomeTeam from "./home-team/HomeTeam";
import HomeFaq from "./home-faq/HomeFaq";
import HomeFinalCta from "./home-final-cta/HomeFinalCta";
import shared from "./home-shared.module.css";

const HomeMain = () => {
  return (
    <div className={shared.page}>
      <HomeHero />
      <HomeClients />
      <HomeReview />
      <HomeProblems />
      <HomeWhatWeDo />
      {/* Hidden for now */}
      {/* <HomeServices /> */}
      {/* <HomeIndustries /> */}
      <HomeOwnership />
      <HomeHowItWorks />
      <HomeResults />
      <HomeTeam />
      <HomeFaq />
      <HomeFinalCta />
    </div>
  );
};

export default HomeMain;
