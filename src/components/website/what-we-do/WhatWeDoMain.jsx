// What we do page (redesign). Same look as the home and Services pages.
// Copy: data/pages/topics/TopicPagesData.jsx (whatWeDo); the
// Run / Build board, results, team, and closing call to action are the home
// page sections.
import { TopicPagesData } from "../../../data/pages/topics/TopicPagesData";
import HomeFinalCta from "../home/home-final-cta/HomeFinalCta";
import HomeResults from "../home/home-results/HomeResults";
import HomeTeam from "../home/home-team/HomeTeam";
import HomeWhatWeDo from "../home/home-what-we-do/HomeWhatWeDo";
import shared from "../home/home-shared.module.css";
import { TopicHero, TopicPaths } from "../topics/TopicSections";

const WhatWeDoMain = () => {
  const data = TopicPagesData.whatWeDo;

  return (
    <div className={shared.page}>
      <TopicHero data={data.hero} />
      <HomeWhatWeDo />
      <TopicPaths id="start" data={data.start} />
      <HomeResults />
      <HomeTeam />
      <HomeFinalCta />
    </div>
  );
};

export default WhatWeDoMain;
