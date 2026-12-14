import { HomeLandingData } from "@/data/pages/home/HomeLandingData";
import Eyebrow from "@/components/ui/eyebrow/Eyebrow";
import Reveal from "@/components/ui/reveal/Reveal";
import shared from "@/components/website/home/home-shared.module.css";
import styles from "./services-offer.module.css";

const ICONS = {
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ),
  wrench: (
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9l-3.8 3.8z" />
  ),
};

const pad = (n) => String(n).padStart(2, "0");

/* "What we do" section, shared by the home page and the services page. */
export default function ServicesOffer() {
  const { whatWeDo } = HomeLandingData;

  return (
    <section id="what" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={styles.head}>
        <div className={styles.headMain}>
          <Eyebrow>{whatWeDo.eyebrow}</Eyebrow>
          <h2 className={`${shared.h2} ${styles.title}`}>
            {whatWeDo.headingLead}{" "}
            <span className={shared.accent}>{whatWeDo.headingAccent}</span>
          </h2>
        </div>

        <ol className={styles.legend}>
          {whatWeDo.cards.map((card, i) => (
            <li key={card.title}>
              <a href={`#offer-${i + 1}`}>
                <span className={styles.legendNum}>{pad(i + 1)}</span>
                <span>{card.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </Reveal>

      <div className={styles.bands}>
        {whatWeDo.cards.map((card, i) => (
          <Reveal
            as="article"
            key={card.title}
            id={`offer-${i + 1}`}
            className={`${styles.band} ${card.variant === "dark" ? styles.dark : styles.light} ${i % 2 ? styles.flip : ""}`}
          >
            <div className={styles.intro}>
              <span className={styles.num} aria-hidden="true">
                {pad(i + 1)}
              </span>
              <span className={styles.ico} aria-hidden="true">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {ICONS[card.icon]}
                </svg>
              </span>
              <h3>{card.title}</h3>
            </div>

            <ol className={styles.tiles}>
              {card.items.map((item, k) => (
                <li key={item}>
                  <span className={styles.idx} aria-hidden="true">
                    {pad(k + 1)}
                  </span>
                  <p>{item}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
