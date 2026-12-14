import Link from "next/link";
import { HomeLandingData } from "@/data/pages/home/HomeLandingData";
import Eyebrow from "@/components/ui/eyebrow/Eyebrow";
import Reveal from "@/components/ui/reveal/Reveal";
import TiltCard from "@/components/ui/tilt-card/TiltCard";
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
};

const PILL_POSITIONS = [styles.f1, styles.f2, styles.f3];

export default function HomeReview() {
  const { review } = HomeLandingData;
  const { sample } = review;

  return (
    <section id="review" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
        <Eyebrow>{review.eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {review.headingLead}{" "}
          <span className={shared.accent}>{review.headingAccent}</span>
        </h2>
        <p className={`${shared.muted} ${styles.sub}`}>{review.description}</p>
      </Reveal>

      <Reveal from="zoom" className={styles.trv}>
        <TiltCard
          className={styles.win}
          activeClassName={styles.tilting}
          role="img"
          aria-label="Sample tech review plan"
        >
          <div className={styles.dots} aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className={styles.pane}>
            <div className={styles.ph}>
              <b>{sample.title}</b>
              <span>{sample.badge}</span>
            </div>
            <div className={styles.sheet}>
              {sample.groups.map((group) => (
                <div key={group.title} className={styles.g}>
                  <div className={styles.gk}>{group.title}</div>
                  {group.rows.map((row) => (
                    <div key={row.label} className={styles.rw}>
                      <span>{row.label}</span>
                      {group.type === "chips" ? (
                        <span
                          className={`${styles.chip} ${row.hot ? styles.hot : ""}`}
                        >
                          {row.value}
                        </span>
                      ) : (
                        <b className={row.bad ? styles.bad : ""}>{row.value}</b>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </TiltCard>

        <div className={styles.pills}>
          {review.pills.map((pill, i) => (
            <div
              key={pill.text}
              className={`${styles.fp} ${PILL_POSITIONS[i] || ""}`}
            >
              <span className={styles.fi}>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {ICONS[pill.icon]}
                </svg>
              </span>
              {pill.text}
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className={styles.cap}>
        <Link href={review.link.href} className={shared.tlink}>
          {review.link.label}
        </Link>
      </Reveal>
    </section>
  );
}
