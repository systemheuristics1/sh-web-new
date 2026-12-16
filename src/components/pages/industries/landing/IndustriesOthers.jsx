import { IndustriesLandingData } from "../../../../data/pages/industries/IndustriesLandingData";
import PillButton from "../../../ui/pill-button/PillButton";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import { Icon } from "../../services/landing/servicesIcons";
import styles from "./industries-landing.module.css";

/* Other industries, and the "don't see yours?" note */
export default function IndustriesOthers() {
  const { others } = IndustriesLandingData;

  return (
    <section
      id="other-industries"
      className={`${shared.wrap} ${shared.sec}`}
      aria-labelledby="others-title"
    >
      <Reveal from="zoom" className={styles.others}>
        <div className={styles.othersTop}>
          <p id="others-title" className={styles.othersTitle}>
            {others.title}
          </p>
          <ul className={styles.othersList}>
            {others.items.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>

        <div className={styles.othersNote}>
          <span className={styles.othersIco}>
            <Icon name="globe" />
          </span>
          <p className={shared.muted}>{others.note.text}</p>
          <PillButton href={others.note.cta.href} className={styles.othersBtn}>
            {others.note.cta.label}
          </PillButton>
        </div>
      </Reveal>
    </section>
  );
}
