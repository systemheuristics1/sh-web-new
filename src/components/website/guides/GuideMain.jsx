// A guide page (/guides/<slug>). Same look as the topic pages.
// Copy: data/pages/guides/GuidesData.jsx; the closing call to action is the
// home page section.
import HomeFinalCta from "../home/home-final-cta/HomeFinalCta";
import shared from "../home/home-shared.module.css";
import {
  GuideArticle,
  GuideHero,
  GuideQuestions,
  GuideRelated,
} from "./GuideSections";

const GuideMain = ({ guide }) => {
  return (
    <div className={shared.page}>
      <GuideHero guide={guide} />
      <GuideArticle guide={guide} />
      <GuideQuestions guide={guide} />
      <GuideRelated guide={guide} />
      <HomeFinalCta />
    </div>
  );
};

export default GuideMain;
