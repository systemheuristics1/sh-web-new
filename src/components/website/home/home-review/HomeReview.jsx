import AppLink from "../../../ui/app-link/AppLink";
import { HomeLandingData } from "../../../../data/pages/home/HomeLandingData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import TiltCard from "../../../ui/tilt-card/TiltCard";
import shared from "../home-shared.module.css";
import styles from "./home-review.module.css";

const ICONS = {
  heart: (
    <path d="M12 21s-7-4.4-9.2-9A5.2 5.2 0 0 1 12 6.4 5.2 5.2 0 0 1 21.2 12C19 16.6 12 21 12 21z" />
  ),
  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="M11 12l9-9M17 6l3 3M15 8l2 2" />
    </>
  ),
  phone: (
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  ),
  doc: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  alert: <path d="M12 7v6M12 17h.01" />,
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
};

const Icon = ({ name, width = 2 }) => (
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

const pad = (n) => String(n).padStart(2, "0");

// Chip colour by timeframe: this week is urgent, later ones calmer
const CHIP = ["hot", "soon", "later"];

/* Rows inside the sample plan, styled per group type */
function PlanGroup({ group }) {
  if (group.type === "chips") {
    return (
      <ol className={styles.todo}>
        {group.rows.map((row, i) => (
          <li key={row.label}>
            <span className={styles.todoN}>{pad(i + 1)}</span>
            <span className={styles.todoLabel}>{row.label}</span>
            <span className={`${styles.chip} ${styles[CHIP[i]] || ""}`}>
              {row.value}
            </span>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ul className={styles.rows}>
      {group.rows.map((row) => {
        const icon = row.bad
          ? "alert"
          : group.title.startsWith("Who")
            ? "lock"
            : "check";
        return (
          <li key={row.label}>
            <span className={`${styles.st} ${row.bad ? styles.stBad : ""}`}>
              <Icon name={icon} width={2.4} />
            </span>
            <span className={styles.rowLabel}>{row.label}</span>
            <b className={row.bad ? styles.bad : ""}>{row.value}</b>
          </li>
        );
      })}
    </ul>
  );
}

// showLink: false hides the tech review link (on the tech review page itself)
export default function HomeReview({ showLink = true }) {
  const { review } = HomeLandingData;
  const { sample } = review;

  return (
    <section id="review" className={`${shared.wrap} ${shared.sec}`}>
      <div className={styles.layout}>
        {/* Left: pitch, the three steps, and what you can count on */}
        <Reveal stagger className={styles.copy}>
          <Eyebrow>{review.eyebrow}</Eyebrow>
          <h2 className={shared.h2}>
            {review.headingLead}{" "}
            <span className={shared.accent}>{review.headingAccent}</span>
          </h2>
          <p className={`${shared.muted} ${styles.sub}`}>
            {review.description}
          </p>

          <ol className={styles.steps}>
            {review.steps.map((step, i) => (
              <li key={step.title}>
                <span className={styles.stepN}>{i + 1}</span>
                <div>
                  <h3 className={styles.stepTitle}>{step.title}</h3>
                  <p className={`${shared.muted} ${styles.stepText}`}>
                    {step.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <ul className={styles.promises}>
            {review.pills.map((pill) => (
              <li key={pill.text}>
                <span className={styles.pi}>
                  <Icon name={pill.icon} />
                </span>
                {pill.text}
              </li>
            ))}
          </ul>

          {showLink && (
            <AppLink
              href={review.link.href}
              className={`${shared.tlink} ${styles.link}`}
            >
              {review.link.label}
            </AppLink>
          )}
        </Reveal>

        {/* Right: the sample plan as a report card */}
        <Reveal from="zoom" className={styles.stage}>
          <span className={styles.glow} aria-hidden="true" />
          <TiltCard
            className={styles.report}
            activeClassName={styles.tilting}
            max={5}
            role="img"
            aria-label="Sample tech review plan"
          >
            <header className={styles.rh}>
              <span className={styles.rhIco}>
                <Icon name="doc" width={1.9} />
              </span>
              <div className={styles.rhText}>
                <b>{sample.title}</b>
                <span>{sample.subtitle}</span>
              </div>
              <span className={styles.badge}>{sample.badge}</span>
            </header>

            <div className={styles.rb}>
              {sample.groups.map((group) => (
                <section key={group.title} className={styles.group}>
                  <h3 className={styles.gk}>{group.title}</h3>
                  <PlanGroup group={group} />
                </section>
              ))}
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
