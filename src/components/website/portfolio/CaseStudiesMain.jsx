// Case studies page (redesign), at /case-study. Same look as the home and
// topic pages: a split hero with the track record, then every project as a
// filterable list of alternating rows with a "Load more" button, and the
// home page's closing call to action. Copy:
// data/pages/portfolio/CaseStudiesPageData.jsx; the projects come from
// PortfolioData.jsx. The project directory page (/private-portfolio) is
// directory/PrivatePortfolioMain.jsx.
import { CaseStudiesPageData } from "../../../data/pages/portfolio/CaseStudiesPageData";
import HomeFinalCta from "../home/home-final-cta/HomeFinalCta";
import shared from "../home/home-shared.module.css";
import { CaseList, CasesHero } from "./landing/CaseStudiesSections";

const CaseStudiesMain = () => {
  const data = CaseStudiesPageData;

  return (
    <div className={shared.page}>
      <CasesHero data={data.hero} />
      <CaseList id="work" data={data.work} />
      <HomeFinalCta />
    </div>
  );
};

export default CaseStudiesMain;
