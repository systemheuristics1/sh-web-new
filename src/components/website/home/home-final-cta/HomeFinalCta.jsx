import AppLink from "../../../ui/app-link/AppLink";
import { HomeLandingData } from "../../../../data/pages/home/HomeLandingData";
import PillButton from "../../../ui/pill-button/PillButton";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../home-shared.module.css";
import styles from "./home-final-cta.module.css";

/* Closing call to action at the bottom of the page. */
// showLink: false hides the tech review link (on the tech review page itself)
export default function HomeFinalCta({ showLink = true }) {
  const cta = HomeLandingData.finalCta;

  return (
    <section id="intro" className={`${shared.wrap} ${styles.cta}`}>
      <Reveal from="zoom" className={styles.box}>
        <span className={`${styles.sh} ${styles.s1}`} aria-hidden="true" />
        <span className={`${styles.sh} ${styles.s2}`} aria-hidden="true" />
        <span className={`${styles.sh} ${styles.s3}`} aria-hidden="true" />

        <div className={styles.inner}>
          <h2 className={`${shared.h2} ${styles.title}`}>
            {cta.headingLead}{" "}
            <span className={styles.it}>{cta.headingAccent}</span>
          </h2>
          <p className={styles.desc}>{cta.description}</p>
          <PillButton href={cta.button.href} size="lg" className={styles.btn}>
            {cta.button.label}
          </PillButton>
          <p className={styles.note}>{cta.note}</p>
          {showLink && (
            <AppLink href={cta.link.href} className={styles.link}>
              {cta.link.label}
            </AppLink>
          )}
        </div>
      </Reveal>
    </section>
  );
}
