import { ServiceLandingCommon } from "../../../../data/pages/services/ServiceLandingDetailsData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import { Icon } from "../landing/servicesIcons";
import { pad } from "../landing/servicesUtils";
import styles from "./service-landing.module.css";

/* "Sound familiar?": the problems this service solves (industry pages
   use IndustryLandingProblems) */
export default function ServiceLandingProblems({
  service,
  common = ServiceLandingCommon.problems,
}) {
  return (
    <section id="problems" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
        <Eyebrow>{common.eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {common.headingLead}{" "}
          <span className={shared.accent}>{common.headingAccent}</span>
        </h2>
      </Reveal>

      <ul className={styles.problems}>
        {service.problems.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            delay={i + 1}
            className={styles.problem}
          >
            <div className={styles.problemTop}>
              <span className={styles.problemIco}>
                <Icon name="alert" />
              </span>
              <span className={styles.problemNum} aria-hidden="true">
                {pad(i + 1)}
              </span>
            </div>
            <h3 className={styles.problemTitle}>{item.title}</h3>
            <p className={`${shared.muted} ${styles.problemText}`}>
              {item.description}
            </p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
