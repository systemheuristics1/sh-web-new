// Guides list (/guides). Same look as the topic pages.
// Copy: data/pages/guides/GuidesData.jsx
import { Guides, GuidesIndexData } from "../../../data/pages/guides/GuidesData";
import HomeFinalCta from "../home/home-final-cta/HomeFinalCta";
import shared from "../home/home-shared.module.css";
import { TopicHero } from "../topics/TopicSections";
import { GuidesList } from "./GuideSections";

const GuidesIndexMain = () => {
  const data = GuidesIndexData;

  return (
    <div className={shared.page}>
      <TopicHero data={data.hero} compact />
      <GuidesList data={data.list} guides={Guides} />
      <HomeFinalCta />
    </div>
  );
};

export default GuidesIndexMain;
