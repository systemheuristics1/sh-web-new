import { HomeLandingData } from "../../../../data/pages/home/HomeLandingData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import PillButton from "../../../ui/pill-button/PillButton";
import shared from "../home-shared.module.css";
import HeroBackdrop from "./HeroBackdrop";
import RotatingWord from "./RotatingWord";
import styles from "./home-hero.module.css";

export default function HomeHero() {
  const { hero } = HomeLandingData;

  return (
    <section id="top" className={styles.hero}>
      {/* Background: the option chosen in the navbar Style panel */}
      <HeroBackdrop />
      <div className={`${shared.wrap} ${styles.inner}`}>
        <div className={styles.hc}>
          <Eyebrow className={styles.ld} style={{ animationDelay: ".05s" }}>
            {hero.eyebrow}
          </Eyebrow>

          <h1
            className={`${styles.h1} ${styles.ld}`}
            style={{ animationDelay: ".15s" }}
          >
            <span className="sr-only">{hero.srHeading}</span>
            <span aria-hidden="true" className={styles.block}>
              <span className={styles.block}>
                <span className={styles.lt}>{hero.headingLead}</span>{" "}
                <RotatingWord
                  words={hero.rotatingWords}
                  className={styles.rot}
                />
              </span>
              <span className={styles.block}>{hero.headingTail}</span>
            </span>
          </h1>

          <p
            className={`${shared.muted} ${styles.lead} ${styles.ld}`}
            style={{ animationDelay: ".3s" }}
          >
            {hero.description}
          </p>

          <div
            className={`${styles.ctaRow} ${styles.ld}`}
            style={{ animationDelay: ".42s" }}
          >
            <div className={styles.bw}>
              <div className={styles.doodle} aria-hidden="true">
                <svg className={styles.ln} viewBox="0 0 90 100">
                  <path
                    className={styles.dl}
                    pathLength="1"
                    d="M80 79 C 60 86, 38 84, 31 71 C 25 59, 40 51, 46 61 C 52 72, 30 76, 22 62 C 13 46, 28 28, 73 24"
                  />
                </svg>
                <svg className={styles.ah} viewBox="0 0 14 20">
                  <path d="M2.5 1.5 C 5.5 4.5, 8.5 7.2, 12 10 C 8.5 12.6, 5.5 15.4, 2.5 18.5" />
                </svg>
              </div>
              <PillButton href={hero.cta.href} size="lg" className={styles.hit}>
                {hero.cta.label}
              </PillButton>
            </div>
            <div className={`${shared.muted} ${styles.note}`}>{hero.note}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
