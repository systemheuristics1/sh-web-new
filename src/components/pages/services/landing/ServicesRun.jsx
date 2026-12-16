import { ServicesLandingData } from "../../../../data/pages/services/ServicesLandingData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import { Icon, Tick } from "./servicesIcons";
import { pad } from "./servicesUtils";
import styles from "./services-landing.module.css";

/* A small app window with an example of the service at work */
function ExampleWindow({ demo, icon, label }) {
  return (
    <figure className={styles.window}>
      <figcaption className={styles.winBar}>
        <span className={styles.winDots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={styles.winTitle}>
          <span className={styles.winIco}>
            <Icon name={icon} width={2} />
          </span>
          <span className="sr-only">{label}: </span>
          {demo.window}
        </span>
        {demo.note && <span className={styles.winNote}>{demo.note}</span>}
      </figcaption>

      <ul className={styles.winRows}>
        {demo.rows.map((row) => (
          <li key={row.label} className={styles.winRow}>
            <span
              className={`${styles.mark} ${row.done ? styles.markDone : ""}`}
            >
              {row.done ? <Tick /> : <span className={styles.markDot} />}
            </span>
            <span className={styles.winLabel}>{row.label}</span>
            <span
              className={`${styles.winValue} ${row.done ? styles.winValueDone : ""}`}
            >
              {row.value}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/* Run: the four services for software you already have, each with what's
   included and an example window */
export default function ServicesRun() {
  const { run } = ServicesLandingData;

  return (
    <section id="run" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
        <Eyebrow>{run.eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {run.headingLead}{" "}
          <span className={shared.accent}>{run.headingAccent}</span>
        </h2>
        <p className={`${shared.muted} ${styles.lead}`}>{run.description}</p>
      </Reveal>

      <ul className={styles.runGrid}>
        {run.items.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            delay={(i % 2) + 1}
            className={styles.runCard}
          >
            <div className={styles.cardTop}>
              <span className={styles.cardIco}>
                <Icon name={item.icon} />
              </span>
              <span className={styles.cardNum} aria-hidden="true">
                {pad(i + 1)}
              </span>
            </div>

            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={`${shared.muted} ${styles.cardText}`}>{item.text}</p>

            <p className={styles.label}>{run.includedLabel}</p>
            <ul className={styles.included}>
              {item.included.map((point) => (
                <li key={point}>
                  <span className={styles.incTick}>
                    <Tick />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <ExampleWindow
              demo={item.demo}
              icon={item.icon}
              label={run.exampleLabel}
            />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
