import { HomeLandingData } from "../../../../data/pages/home/HomeLandingData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import TiltCard from "../../../ui/tilt-card/TiltCard";
import shared from "../home-shared.module.css";
import styles from "./home-ownership.module.css";

const ICONS = {
  code: <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />,
  building: <path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" />,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  shieldCheck: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  exit: (
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </>
  ),
  cloud: <path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8H7z" />,
  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="M11 12l9-9M17 6l3 3M15 8l2 2" />
    </>
  ),
  doc: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
};

function Icon({ name, width = 1.9 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}

const pad = (n) => String(n).padStart(2, "0");

export default function HomeOwnership() {
  const { ownership } = HomeLandingData;
  const { register } = ownership;

  return (
    <section id="ownership" className={`${shared.wrap} ${shared.sec}`}>
      <div className={styles.scene}>
        {/* Soft halo around the panel */}
        <span className={`${styles.orb} ${styles.orbA}`} aria-hidden="true" />
        <span className={`${styles.orb} ${styles.orbB}`} aria-hidden="true" />
        <div className={styles.vault}>
          {/* Lights drifting under the frosted surface */}
          <span
            className={`${styles.light} ${styles.lightA}`}
            aria-hidden="true"
          />
          <span
            className={`${styles.light} ${styles.lightB}`}
            aria-hidden="true"
          />
          <span
            className={`${styles.light} ${styles.lightC}`}
            aria-hidden="true"
          />
          <div className={styles.grid} aria-hidden="true" />
          <div className={styles.glow} aria-hidden="true" />
          <svg
            className={styles.watermark}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {ICONS.key}
          </svg>

          <div className={styles.top}>
            <Reveal from="left" className={styles.copy}>
              <Eyebrow className={styles.eyebrow}>{ownership.eyebrow}</Eyebrow>
              <h2 className={`${shared.h2} ${styles.h2}`}>
                {ownership.headingLead}{" "}
                <span className={shared.accent}>{ownership.headingAccent}</span>{" "}
                {ownership.headingTail}
              </h2>
              <p className={styles.lead}>{ownership.description}</p>

              <p className={styles.rule}>
                <span className={styles.ruleIco}>
                  <Icon name="shieldCheck" width={2} />
                </span>
                <span>
                  <span className={styles.ruleLabel}>Our rule</span>
                  {ownership.rule}
                </span>
              </p>
            </Reveal>

            <Reveal from="right" delay={1} className={styles.stage}>
              <TiltCard
                className={styles.register}
                activeClassName={styles.tilting}
                max={5}
              >
                <header className={styles.rh}>
                  <span className={styles.rhIco}>
                    <Icon name="key" width={1.9} />
                  </span>
                  <span className={styles.rhText}>
                    <span className={styles.rhTitle}>{register.title}</span>
                    <span className={styles.rhSub}>{register.subtitle}</span>
                  </span>
                  <span className={styles.live}>
                    <span className={styles.liveDot} aria-hidden="true" />
                    All yours
                  </span>
                </header>

                <ul className={styles.rows}>
                  {register.rows.map((row, i) => (
                    <li
                      key={row.label}
                      className={styles.row}
                      style={{ "--i": i }}
                    >
                      <span className={styles.rowIco}>
                        <Icon name={row.icon} />
                      </span>
                      <span className={styles.rowText}>
                        <span className={styles.rowLabel}>{row.label}</span>
                        <span className={styles.rowValue}>{row.value}</span>
                      </span>
                      <span className={styles.owner}>
                        <Icon name="check" width={2.6} />
                        {register.owner}
                      </span>
                    </li>
                  ))}
                </ul>

                <footer className={styles.rf}>
                  <span>{register.footer.label}</span>
                  <strong className={styles.zero}>
                    {register.footer.value}
                  </strong>
                </footer>
              </TiltCard>
            </Reveal>
          </div>

          <ul className={styles.promises}>
            {ownership.items.map((item, i) => (
              <Reveal
                as="li"
                key={item.title}
                delay={i + 1}
                className={styles.promise}
              >
                <div className={styles.pTop}>
                  <span className={styles.pIco}>
                    <Icon name={item.icon} />
                  </span>
                  <span className={styles.pNum}>{pad(i + 1)}</span>
                </div>
                <h3 className={styles.pTitle}>{item.title}</h3>
                <p className={styles.pText}>{item.description}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
