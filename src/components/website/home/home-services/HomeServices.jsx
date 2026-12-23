import AppLink from "../../../ui/app-link/AppLink";
import { HomeLandingData } from "../../../../data/pages/home/HomeLandingData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../home-shared.module.css";
import styles from "./home-services.module.css";

const ICONS = {
  shield: (
    <>
      <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  sales: <path d="M3 17l6-6 4 4 8-8M14 7h7v7" />,
  marketing: (
    <>
      <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
    </>
  ),
  ai: (
    <>
      <path d="M12 3l1.8 4.6L18.5 9.5l-4.7 1.9L12 16l-1.8-4.6L5.5 9.5l4.7-1.9z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
    </>
  ),
  business: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
      <path d="M10 6.5h4a3 3 0 0 1 3 3V14M14 17.5h-4a3 3 0 0 1-3-3V10" />
    </>
  ),
  software: (
    <>
      <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
      <path d="M13.5 4l-3 16" />
    </>
  ),
};

const pad = (n) => String(n).padStart(2, "0");

/* Service cards. With head={false} a page hero already shows the heading.
   `items` shows some of the services instead of all of them. The grid fits
   the count: five as two wide cards over three, four as two by two, three
   in one row. */
export default function HomeServices({ head = true, items: only }) {
  const section = HomeLandingData.services;
  const items = only || section.items;
  const wide = (i) => items.length === 4 || (items.length === 5 && i < 2);
  const linked = section.linkCards;
  const Card = linked ? AppLink : "div";

  return (
    <section
      id="services"
      className={`${shared.wrap} ${head ? shared.sec : styles.headless}`}
    >
      {head ? (
        <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
          <Eyebrow>{section.eyebrow}</Eyebrow>
          <h2 className={shared.h2}>
            {section.headingLead}{" "}
            <span className={shared.accent}>{section.headingAccent}</span>
          </h2>
          <p className={`${shared.muted} ${styles.lead}`}>
            {section.description}
          </p>
        </Reveal>
      ) : (
        <h2 className={styles.srOnly}>{section.eyebrow}</h2>
      )}

      <ul className={styles.grid}>
        {items.map((item, i) => (
          <Reveal
            as="li"
            key={item.slug}
            delay={(i % 3) + 1}
            className={`${styles.slot} ${wide(i) ? styles.wide : ""}`}
          >
            <Card
              {...(linked ? { href: `/services/${item.slug}` } : {})}
              className={`${styles.card} ${linked ? "" : styles.static}`}
            >
              <div className={styles.top}>
                <span className={styles.ico} aria-hidden="true">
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
                <span className={styles.n} aria-hidden="true">
                  {pad(i + 1)}
                </span>
              </div>

              <h3 className={styles.title}>{item.title}</h3>
              <p className={`${shared.muted} ${styles.text}`}>
                {item.description}
              </p>

              <ul className={styles.points}>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              {linked && (
                <span className={styles.more}>
                  {section.linkLabel}
                  <span className={styles.srOnly}> about {item.title}</span>
                  <span className={styles.arrow} aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </span>
              )}
            </Card>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
