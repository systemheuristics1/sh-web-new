// Ownership & security page (redesign). Same look as the home and Services
// pages. Copy: data/pages/topics/TopicPagesData.jsx (ownership); the
// ownership register and closing call to action are the home page sections.
import { TopicPagesData } from "../../../data/pages/topics/TopicPagesData";
import HomeFinalCta from "../home/home-final-cta/HomeFinalCta";
import HomeOwnership from "../home/home-ownership/HomeOwnership";
import { GuideLinks } from "../guides/GuideSections";
import shared from "../home/home-shared.module.css";
import { TopicCards, TopicChecklist, TopicHero } from "../topics/TopicSections";

const OwnershipSecurityMain = () => {
  const data = TopicPagesData.ownership;

  return (
    <div className={shared.page}>
      <TopicHero data={data.hero} />
      <HomeOwnership />
      <TopicCards id="security" data={data.security} />
      <TopicChecklist id="leaving" data={data.leaving} />
      <GuideLinks page="/ownership-security" />
      <HomeFinalCta />
    </div>
  );
};

export default OwnershipSecurityMain;
