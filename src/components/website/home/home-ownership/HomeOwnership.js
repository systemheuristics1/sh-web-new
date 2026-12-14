import { HomeLandingData } from "@/data/pages/home/HomeLandingData";
import Eyebrow from "@/components/ui/eyebrow/Eyebrow";
import Reveal from "@/components/ui/reveal/Reveal";
import shared from "../home-shared.module.css";
import styles from "./home-ownership.module.css";

const ICONS = {
  code: <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />,
  building: <path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" />,
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  exit: (
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
  ),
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

/* Satellites circling the key: code, company, protection. Each one pairs with a card below. */
const ORBITS = [
  { className: styles.o1, icon: "code" },
  { className: styles.o2, icon: "building" },
  { className: styles.o3, icon: "shield" },
];

export default function HomeOwnership() {
  const { ownership } = HomeLandingData;

  return (
    <section id="ownership" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal className={styles.own}>
        <div className={`${shared.head} ${styles.head}`}>
          <Eyebrow>{ownership.eyebrow}</Eyebrow>
          <h2 className={shared.h2}>
            {ownership.headingLead}{" "}
            <span className={shared.accent}>{ownership.headingAccent}</span>{" "}
            {ownership.headingTail}
          </h2>
          <p className={`${shared.muted} ${styles.lead}`}>
            {ownership.description}
          </p>
        </div>

        <div className={styles.keys} aria-hidden="true">
          <div className={styles.c} />
          <div className={`${styles.c} ${styles.c2}`} />
          <div className={`${styles.c} ${styles.c3}`} />
          <svg
            className={styles.key}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="8" cy="15" r="4" />
            <path d="M11 12l9-9M17 6l3 3M15 8l2 2" />
          </svg>
          {ORBITS.map((orbit) => (
            <div
              key={orbit.icon}
              className={`${styles.orb} ${orbit.className}`}
            >
              <div className={styles.dot}>
                <Icon name={orbit.icon} width={2} />
              </div>
            </div>
          ))}
        </div>

        <ul className={styles.cards}>
          {ownership.items.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={i + 1}
              className={styles.slot}
            >
              <div className={styles.card}>
                <div className={styles.top}>
                  <span className={styles.n}>{pad(i + 1)}</span>
                  <span className={styles.ico}>
                    <Icon name={item.icon} />
                  </span>
                </div>
                <h3 className={styles.tt}>{item.title}</h3>
                <p className={`${shared.muted} ${styles.text}`}>
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
