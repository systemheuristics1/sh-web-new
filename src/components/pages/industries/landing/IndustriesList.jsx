import { IndustriesLandingData } from "../../../../data/pages/industries/IndustriesLandingData";
import AppLink from "../../../ui/app-link/AppLink";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import Pipeline from "../../services/landing/Pipeline";
import ChatVisual from "./ChatVisual";
import { Icon, Tick } from "../../services/landing/servicesIcons";
import { pad } from "../../services/landing/servicesUtils";
import styles from "./industries-landing.module.css";

/* A real result: the problem, then what changed */
function Result({ result, list }) {
  return (
    <div className={styles.result}>
      <p className={styles.resultHead}>
        <span className={styles.resultLabel}>{list.resultLabel}</span>
        <span className={styles.resultMeta}>{result.industry}</span>
      </p>
      <dl className={styles.resultBody}>
        <div>
          <dt>{list.problemLabel}</dt>
          <dd className={shared.muted}>{result.problem}</dd>
        </div>
        <div className={styles.resultWin}>
          <dt>{list.outcomeLabel}</dt>
          <dd>{result.result}</dd>
        </div>
      </dl>
    </div>
  );
}

/* One row per industry: photo on one side (alternating), and on the other
   the description, the work we usually handle, and a result or example */
export default function IndustriesList() {
  const { list } = IndustriesLandingData;

  return (
    <section id="industries" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
        <Eyebrow>{list.eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {list.headingLead}{" "}
          <span className={shared.accent}>{list.headingAccent}</span>
        </h2>
      </Reveal>

      <div className={styles.rows}>
        {list.items.map((item, i) => (
          <article
            key={item.slug}
            id={item.slug}
            className={`${styles.row} ${i % 2 ? styles.rowFlip : ""}`}
          >
            <Reveal
              from={i % 2 ? "right" : "left"}
              className={styles.media}
            >
              {item.image ? (
                <img
                  src={item.image.src}
                  alt={item.image.alt}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <ChatVisual chat={item.chat} />
              )}
              <span className={styles.caption}>{item.caption}</span>
              <span className={styles.num} aria-hidden="true">
                {pad(i + 1)}
              </span>
            </Reveal>

            <Reveal delay={2} className={styles.body}>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={`${shared.muted} ${styles.text}`}>
                {item.description}
              </p>

              <p className={styles.label}>{list.workLabel}</p>
              <ul className={styles.work}>
                {item.workflows.map((work) => (
                  <li key={work.title} className={styles.workItem}>
                    <span className={styles.workTick}>
                      <Tick />
                    </span>
                    <span>
                      <span className={styles.workTitle}>{work.title}</span>
                      <span className={`${shared.muted} ${styles.workText}`}>
                        {work.text}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>

              {item.result && <Result result={item.result} list={list} />}
              {item.example && (
                <div className={styles.example}>
                  <p className={styles.exampleLabel}>{list.exampleLabel}</p>
                  <Pipeline item={item.example} />
                </div>
              )}

              <AppLink href={`/industries/${item.slug}`} className={styles.more}>
                {list.linkLabel}
                <span className="sr-only"> in {item.title.toLowerCase()}</span>
                <span className={styles.moreArrow}>
                  <Icon name="arrow" width={2.4} />
                </span>
              </AppLink>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}
