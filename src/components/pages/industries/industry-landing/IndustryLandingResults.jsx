import { IndustryLandingCommon } from "../../../../data/pages/industries/IndustryLandingDetailsData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import styles from "./industry-landing.module.css";

/* Real results in this industry (from the home "Real results" or our
   case studies) */
export default function IndustryLandingResults({ industry }) {
  const common = IndustryLandingCommon.results;
  const { labels } = common;
  if (!industry.results?.length) return null;

  return (
    <section id="results" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
        <Eyebrow>{common.eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {common.headingLead}{" "}
          <span className={shared.accent}>{common.headingAccent}</span>
        </h2>
      </Reveal>

      <ul
        className={`${styles.results} ${industry.results.length === 1 ? styles.resultsOne : ""}`}
      >
        {industry.results.map((item, i) => (
          <Reveal
            as="li"
            key={item.result}
            delay={i + 1}
            className={styles.result}
          >
            <p className={styles.resultHead}>{item.industry}</p>
            <dl className={styles.resultBody}>
              <div>
                <dt>{labels.problem}</dt>
                <dd className={shared.muted}>{item.problem}</dd>
              </div>
              <div>
                <dt>{labels.solution}</dt>
                <dd className={shared.muted}>{item.solution}</dd>
              </div>
              <div className={styles.resultWin}>
                <dt>{labels.result}</dt>
                <dd>{item.result}</dd>
              </div>
            </dl>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
