import { IndustryLandingCommon } from "../../../../data/pages/industries/IndustryLandingDetailsData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import { Tick } from "../../services/landing/servicesIcons";
import ChatVisual from "../landing/ChatVisual";
import styles from "./industry-landing.module.css";

/* Under the hero: what working with us looks like for this industry.
   The words on the left, and on the right the industry's example chat,
   playing inside a phone. */
export default function IndustryLandingBanner({ industry }) {
  const common = IndustryLandingCommon.showcase;
  const { showcase } = industry;

  return (
    <section className={`${shared.wrap} ${shared.sec} ${styles.show}`}>
      <Reveal stagger className={`${shared.head} ${styles.showText}`}>
        <Eyebrow>{common.eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {showcase.headingLead}{" "}
          <span className={shared.accent}>{showcase.headingAccent}</span>
        </h2>
        <p className={`${shared.muted} ${styles.showLead}`}>
          {showcase.description}
        </p>
        <ul className={styles.showPoints}>
          {showcase.points.map((point) => (
            <li key={point}>
              <span className={styles.showTick}>
                <Tick />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal from="right" className={styles.showStage}>
        <ChatVisual chat={industry.chat} phone />
        <span className={styles.showCaption}>
          {common.captionLead} {industry.caption.toLowerCase()}
        </span>
      </Reveal>
    </section>
  );
}
