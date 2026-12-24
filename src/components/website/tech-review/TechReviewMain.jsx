// Tech review page (redesign). Same look as the home and Services pages.
// Copy: data/pages/topics/TopicPagesData.jsx (techReview); the sample plan
// and closing call to action are the home page sections.
import { TopicPagesData } from "../../../data/pages/topics/TopicPagesData";
import HomeFinalCta from "../home/home-final-cta/HomeFinalCta";
import HomeReview from "../home/home-review/HomeReview";
import { GuideLinks } from "../guides/GuideSections";
import shared from "../home/home-shared.module.css";
import {
  TopicCards,
  TopicChecklist,
  TopicHero,
  TopicPaths,
} from "../topics/TopicSections";

const TechReviewMain = () => {
  const data = TopicPagesData.techReview;

  return (
    <div className={shared.page}>
      <TopicHero data={data.hero} />
      <HomeReview showLink={false} />
      <TopicCards id="areas" data={data.areas} />
      <TopicChecklist id="deliverables" data={data.deliverables} />
      <TopicPaths id="after" data={data.after} />
      <GuideLinks page="/tech-review" />
      <HomeFinalCta showLink={false} />
    </div>
  );
};

export default TechReviewMain;
