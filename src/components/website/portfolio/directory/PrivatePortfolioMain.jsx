// Project directory page (/private-portfolio, redesign). Same look as the
// Case studies page; every project as a searchable card grid. Copy:
// data/pages/portfolio/CaseStudiesPageData.jsx (PrivatePortfolioPageData).
import { PrivatePortfolioPageData } from "../../../../data/pages/portfolio/CaseStudiesPageData";
import HomeFinalCta from "../../home/home-final-cta/HomeFinalCta";
import shared from "../../home/home-shared.module.css";
import { TopicHero } from "../../topics/TopicSections";
import { ProjectDirectory } from "./DirectorySections";

const PrivatePortfolioMain = () => {
  const data = PrivatePortfolioPageData;

  return (
    <div className={shared.page}>
      <TopicHero data={data.hero} compact />
      <ProjectDirectory id="projects" data={data.directory} />
      <HomeFinalCta />
    </div>
  );
};

export default PrivatePortfolioMain;
