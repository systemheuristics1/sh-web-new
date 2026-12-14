import { HomeLandingData } from "@/data/pages/home/HomeLandingData";
import Eyebrow from "@/components/ui/eyebrow/Eyebrow";
import PillButton from "@/components/ui/pill-button/PillButton";
import Reveal from "@/components/ui/reveal/Reveal";
import shared from "../home-shared.module.css";
import styles from "./home-problems.module.css";

const ICONS = {
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M8 21h8M12 18v3M9 9l6 4M15 9l-6 4" />
    </>
  ),
  link: (
    <>
      <path d="M9 7H6a4 4 0 0 0 0 8h3M15 7h3a4 4 0 0 1 0 8h-3" />
      <path d="M11 11h-1M14 11h-1" />
    </>
  ),
  pause: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M10 9v6M14 9v6" />
    </>
  ),
  alert: (
    <>
      <path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
};

export default function HomeProblems() {
  const { problems } = HomeLandingData;

  return (
    <section
      id="problems"
      className={`${shared.wrap} ${shared.sec} ${styles.section}`}
    >
      <Reveal stagger className={`${shared.head} ${shared.headCenter} ${styles.head}`}>
        <Eyebrow>{problems.eyebrow}</Eyebrow>
        <h2 className={`${shared.h2} ${styles.title}`}>
          {problems.headingLead}{" "}
          <span className={styles.highlight}>{problems.headingHighlight}</span>
        </h2>
      </Reveal>

      {/* Chat-style thread: bubbles alternate sides, icon sits beside each one */}
      <ul className={styles.thread}>
        {problems.items.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            from={i % 2 ? "right" : "left"}
            className={`${styles.item} ${i % 2 ? styles.right : styles.left}`}
          >
            <div className={styles.card}>
              <span className={styles.icon} aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {ICONS[item.icon]}
                </svg>
              </span>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardText}>{item.description}</p>
            </div>
          </Reveal>
        ))}
      </ul>

      <Reveal className={styles.ctaRow}>
        <PillButton href={problems.cta.href} size="md" showArrow={false}>
          {problems.cta.label}
        </PillButton>
      </Reveal>
    </section>
  );
}
