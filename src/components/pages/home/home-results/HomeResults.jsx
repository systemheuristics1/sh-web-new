import { HomeLandingData } from "../../../../data/pages/home/HomeLandingData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../home-shared.module.css";
import styles from "./home-results.module.css";

const ICONS = {
  problem: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4M12 16h.01" />
    </>
  ),
  solution: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z" />
  ),
  result: <path d="M3 17l6-6 4 4 8-8M14 7h7v7" />,
};

// Header icon picked from the first word of the industry label
const INDUSTRY_ICONS = {
  healthcare: <path d="M3 12h4l2-5 4 10 2-5h6" />,
  hospitality: (
    <>
      <path d="M4 17a8 8 0 0 1 16 0" />
      <path d="M2 17h20M12 6V4M10 4h4" />
    </>
  ),
  default: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4" />
    </>
  ),
};

const STEPS = ["problem", "solution"];
const pad = (n) => String(n).padStart(2, "0");

const Icon = ({ children, width = 2 }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

export default function HomeResults() {
  const { results } = HomeLandingData;

  return (
    <section id="results" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
        <Eyebrow>{results.eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {results.headingLead}{" "}
          <span className={shared.accent}>{results.headingAccent}</span>
        </h2>
      </Reveal>

      <ul className={styles.grid}>
        {results.items.map((item, i) => {
          // "Healthcare · Team of 5–10" → name + team chip (same text)
          const [name, team] = item.industry.split(" · ");
          const icon =
            INDUSTRY_ICONS[name.toLowerCase()] || INDUSTRY_ICONS.default;

          return (
            <Reveal
              as="li"
              key={item.industry}
              delay={i + 1}
              className={styles.slot}
            >
              <article className={styles.card}>
                <header className={styles.top}>
                  <span className={styles.badge} aria-hidden="true">
                    <Icon width={1.9}>{icon}</Icon>
                  </span>
                  <span className={styles.num} aria-hidden="true">
                    {pad(i + 1)}
                  </span>
                  <h3 className={styles.ind}>
                    <span className={styles.name}>{name}</span>
                    {team && (
                      <>
                        <span className={styles.srOnly}> · </span>
                        <span className={styles.team}>
                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <circle cx="9" cy="8" r="3.2" />
                            <path d="M3 19a6 6 0 0 1 12 0M16 4.6a3.2 3.2 0 0 1 0 6.2M18 13.5a6 6 0 0 1 3 5.5" />
                          </svg>
                          {team}
                        </span>
                      </>
                    )}
                  </h3>
                </header>

                <dl className={styles.body}>
                  <div className={styles.steps}>
                    {STEPS.map((key) => (
                      <div
                        key={key}
                        className={`${styles.step} ${styles[key]}`}
                      >
                        <span className={styles.ico} aria-hidden="true">
                          <Icon>{ICONS[key]}</Icon>
                        </span>
                        <div>
                          <dt>{results.labels[key]}</dt>
                          <dd>{item[key]}</dd>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className={styles.res}>
                    <span className={styles.resIco} aria-hidden="true">
                      <Icon width={2.2}>{ICONS.result}</Icon>
                    </span>
                    <div>
                      <dt>{results.labels.result}</dt>
                      <dd>{item.result}</dd>
                    </div>
                  </div>
                </dl>
              </article>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
