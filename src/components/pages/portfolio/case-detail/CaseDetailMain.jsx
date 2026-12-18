// Case study page (redesign), at /case-study/<id>. Same look as the home and
// topic pages: a centred hero with a wide picture, then the story as numbered
// chapters beside a sticky sidebar, the project's FAQ, the next case study,
// and the closing call to action. Each project's content comes from
// PortfolioData.jsx, shaped by getCaseStudy() in
// data/pages/portfolio/CaseStudyDetailData.jsx. An unknown id shows the 404
// page. The previous design's sections are in ../project-details/.
import { useParams } from "react-router-dom";
import {
  CaseStudyCommon,
  getCaseStudy,
} from "../../../../data/pages/portfolio/CaseStudyDetailData";
import HomeFaq from "../../home/home-faq/HomeFaq";
import HomeFinalCta from "../../home/home-final-cta/HomeFinalCta";
import shared from "../../home/home-shared.module.css";
import NotFoundMain from "../../not-found/NotFoundMain";
import {
  CaseAside,
  CaseChapters,
  CaseHero,
  CaseNext,
} from "./CaseDetailSections";
import styles from "./case-detail.module.css";

const CaseDetailMain = () => {
  const { id } = useParams();
  const data = getCaseStudy(id);

  if (!data) return <NotFoundMain />;

  const common = CaseStudyCommon;

  return (
    // Keyed by project, so moving to the next case study starts fresh
    <div className={shared.page} key={data.id}>
      <CaseHero
        data={data.hero}
        back={data.back}
        book={common.book}
        liveLabel={common.liveLabel}
        demoLabel={common.demoLabel}
      />

      <div className={`${shared.wrap} ${styles.body}`}>
        <CaseAside
          glance={data.glance}
          toc={data.toc}
          tocLabel={common.tocLabel}
          aside={common.aside}
          book={common.book}
          labels={common}
        />
        <CaseChapters chapters={data.chapters} />
      </div>

      {data.faq && <HomeFaq data={data.faq} />}
      <CaseNext
        id="next"
        data={data.next}
        back={data.back}
        labels={common.next}
      />
      <HomeFinalCta />
    </div>
  );
};

export default CaseDetailMain;
