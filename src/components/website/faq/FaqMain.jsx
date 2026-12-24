// FAQ page (redesign). Same look as the home and Services pages.
// Copy: data/pages/topics/TopicPagesData.jsx (faq); the questions and the
// closing call to action are the home page sections.
import { TopicPagesData } from "../../../data/pages/topics/TopicPagesData";
import HomeFaq from "../home/home-faq/HomeFaq";
import HomeFinalCta from "../home/home-final-cta/HomeFinalCta";
import { GuideLinks } from "../guides/GuideSections";
import shared from "../home/home-shared.module.css";
import { TopicHero, TopicPaths } from "../topics/TopicSections";

const FaqMain = () => {
  const data = TopicPagesData.faq;

  return (
    <div className={shared.page}>
      <TopicHero data={data.hero} />
      <HomeFaq data={data.questions} />
      <GuideLinks page="/faq" />
      <TopicPaths id="more" data={data.more} />
      <HomeFinalCta />
    </div>
  );
};

export default FaqMain;
