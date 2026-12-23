import { HomeLandingData } from "../../../../data/pages/home/HomeLandingData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import HowTimeline from "./HowTimeline";
import shared from "../home-shared.module.css";
import styles from "./home-how-it-works.module.css";

export default function HomeHowItWorks() {
  const { howItWorks } = HomeLandingData;

  return (
    <section id="how" className={`${shared.wrap} ${shared.sec}`}>
      <div className={styles.how}>
        <Reveal stagger className={`${shared.head} ${styles.side}`}>
          <Eyebrow>{howItWorks.eyebrow}</Eyebrow>
          <h2 className={shared.h2}>
            {howItWorks.headingLead}{" "}
            <span className={shared.accent}>{howItWorks.headingAccent}</span>
          </h2>
        </Reveal>

        <HowTimeline>
          {howItWorks.steps.map((step, i) => (
            <Reveal
              as="li"
              key={step.title}
              delay={i + 1}
              className={styles.step}
            >
              <span className={styles.num}>{i + 1}</span>
              <div>
                <h3 className={styles.tt}>{step.title}</h3>
                <p className={`${shared.muted} ${styles.text}`}>
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </HowTimeline>
      </div>

      <Reveal from="zoom" className={styles.rev}>
        <div className={styles.revCopy}>
          <Eyebrow>{howItWorks.review.eyebrow}</Eyebrow>
          <h3 className={styles.revTitle}>{howItWorks.review.title}</h3>
          <p className={`${shared.muted} ${styles.text}`}>
            {howItWorks.review.description}
          </p>
        </div>
        <ul className={styles.chk}>
          {howItWorks.review.items.map((item) => (
            <li key={item}>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
