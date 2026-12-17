import AppLink from "../../ui/app-link/AppLink";
import Eyebrow from "../../ui/eyebrow/Eyebrow";
import PillButton from "../../ui/pill-button/PillButton";
import Reveal from "../../ui/reveal/Reveal";
import HeroBackdrop from "../home/home-hero/HeroBackdrop";
import hero from "../home/home-hero/home-hero.module.css";
import shared from "../home/home-shared.module.css";
import { pad } from "../services/landing/servicesUtils";
import { Icon, Tick } from "../services/landing/servicesIcons";
import styles from "./topics.module.css";

/* Sections shared by the topic pages (What we do, FAQ, Tech review, How it
   works, Ownership & security) and the About and Contact pages, in the redesign's look (home-shared layout and type, theme colours,
   --radius corners). Copy: data/pages/topics/TopicPagesData.jsx */

/* Page hero: the home hero's type and background, like the Services hero.
   `compact` makes it only as tall as its content; the buttons are optional. */
export function TopicHero({ data, compact = false }) {
  return (
    <section
      className={`${hero.hero} ${styles.hero} ${compact ? styles.heroCompact : ""}`}
    >
      <HeroBackdrop />
      <div className={`${shared.wrap} ${hero.inner}`}>
        <div className={hero.hc}>
          <Eyebrow className={hero.ld} style={{ animationDelay: ".05s" }}>
            {data.eyebrow}
          </Eyebrow>
          <h1
            className={`${hero.h1} ${hero.ld}`}
            style={{ animationDelay: ".15s" }}
          >
            <span className={`${hero.block} ${hero.lt}`}>
              {data.headingLead}
            </span>
            <span className={`${hero.block} ${styles.heroAccent}`}>
              {data.headingAccent}
            </span>
          </h1>
          <p
            className={`${shared.muted} ${hero.lead} ${styles.heroLead} ${hero.ld}`}
            style={{ animationDelay: ".3s" }}
          >
            {data.description}
          </p>
          {(data.cta || data.link) && (
            <div
              className={`${styles.heroCta} ${hero.ld}`}
              style={{ animationDelay: ".42s" }}
            >
              {data.cta && (
                <PillButton href={data.cta.href} size="lg">
                  {data.cta.label}
                </PillButton>
              )}
              {data.link && (
                <AppLink href={data.link.href} className={shared.tlink}>
                  {data.link.label}
                </AppLink>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* Section heading: eyebrow, title with an accent end, optional text */
export function Head({ data, center = true }) {
  return (
    <Reveal
      stagger
      className={`${shared.head} ${center ? shared.headCenter : ""}`}
    >
      <Eyebrow>{data.eyebrow}</Eyebrow>
      <h2 className={shared.h2}>
        {data.headingLead}{" "}
        <span className={shared.accent}>{data.headingAccent}</span>
      </h2>
      {data.description && (
        <p className={`${shared.muted} ${styles.lead}`}>{data.description}</p>
      )}
    </Reveal>
  );
}

/* Grid of icon cards, numbered. `data.columns: 2` for a 2 x 2 grid. */
export function TopicCards({ data, id }) {
  return (
    <section id={id} className={`${shared.wrap} ${shared.sec}`}>
      <Head data={data} />
      <ul
        className={`${styles.cards} ${data.columns === 2 ? styles.cards2 : ""}`}
      >
        {data.items.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            delay={(i % (data.columns || 3)) + 1}
            className={styles.card}
          >
            <div className={styles.cardTop}>
              <span className={styles.cardIco}>
                <Icon name={item.icon} />
              </span>
              <span className={styles.cardNum}>{pad(i + 1)}</span>
            </div>
            <h3 className={styles.cardTitle}>{item.title}</h3>
            <p className={`${shared.muted} ${styles.cardText}`}>{item.text}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* Heading on the left, a ticked checklist card on the right */
export function TopicChecklist({ data, id }) {
  return (
    <section id={id} className={`${shared.wrap} ${shared.sec}`}>
      <div className={styles.split}>
        <Head data={data} center={false} />
        <Reveal from="right" as="ul" stagger className={styles.checks}>
          {data.items.map((item) => (
            <li key={item} className={styles.check}>
              <span className={styles.tick}>
                <Tick />
              </span>
              {item}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* Two side-by-side paths, each with a link */
export function TopicPaths({ data, id }) {
  return (
    <section id={id} className={`${shared.wrap} ${shared.sec}`}>
      <Head data={data} />
      <div className={styles.paths}>
        {data.paths.map((path, i) => (
          <Reveal
            key={path.title}
            delay={i + 1}
            className={`${styles.path} ${i === 0 ? styles.pathMain : ""}`}
          >
            <span className={styles.cardIco}>
              <Icon name={path.icon} />
            </span>
            <h3 className={styles.pathTitle}>{path.title}</h3>
            <p className={`${shared.muted} ${styles.cardText}`}>{path.text}</p>
            <AppLink href={path.link.href} className={styles.pathLink}>
              {path.link.label}
              <Icon name="arrow" width={2.2} />
            </AppLink>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* The steps in detail: number and timing on the left, what happens on the
   right, joined by a line down the side */
export function TopicSteps({ data, id }) {
  return (
    <section id={id} className={`${shared.wrap} ${shared.sec}`}>
      <Head data={data} />
      <ol className={styles.steps}>
        {data.items.map((step, i) => (
          <Reveal as="li" key={step.title} className={styles.step}>
            <div className={styles.stepSide}>
              <span className={styles.stepNum}>{i + 1}</span>
              <span className={styles.stepMeta}>{step.meta}</span>
            </div>
            <div className={styles.stepBody}>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={`${shared.muted} ${styles.stepText}`}>
                {step.text}
              </p>
              <AppLink href={step.link.href} className={styles.pathLink}>
                {step.link.label}
                <Icon name="arrow" width={2.2} />
              </AppLink>
            </div>
            <div className={styles.stepPoints}>
              <p className={styles.pointsLabel}>{data.pointsLabel}</p>
              <ul>
                {step.points.map((point) => (
                  <li key={point}>
                    <span className={styles.tick}>
                      <Tick />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
