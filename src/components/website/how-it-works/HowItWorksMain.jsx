// How it works page (redesign). Same look as the home and Services pages.
// Copy: data/pages/topics/TopicPagesData.jsx (howItWorks); the working rules,
// FAQ, and closing call to action are the Services and home page sections.
import { TopicPagesData } from "../../../data/pages/topics/TopicPagesData";
import HomeFaq from "../home/home-faq/HomeFaq";
import HomeFinalCta from "../home/home-final-cta/HomeFinalCta";
import { GuideLinks } from "../guides/GuideSections";
import shared from "../home/home-shared.module.css";
import ServicesPromise from "../services/landing/ServicesPromise";
import { TopicHero, TopicSteps } from "../topics/TopicSections";

const HowItWorksMain = () => {
  const data = TopicPagesData.howItWorks;

  return (
    <div className={shared.page}>
      <TopicHero data={data.hero} />
      <TopicSteps id="steps" data={data.steps} />
      <ServicesPromise />
      <HomeFaq />
      <GuideLinks page="/how-it-works" />
      <HomeFinalCta />
    </div>
  );
};

export default HowItWorksMain;
