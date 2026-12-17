import { ServicesLandingData } from "../../../../data/pages/services/ServicesLandingData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import Swap, { SwapIcon } from "./Swap";
import { Icon, Tick } from "./servicesIcons";
import { pad } from "./servicesUtils";
import useSlideshow, { SLIDE_MS } from "./useSlideshow";
import styles from "./services-landing.module.css";

/* A small app window with an example of the service at work. The window
   and its rows stay put between services; only their text changes. */
function ExampleWindow({ items, active, label }) {
  const { demo, icon } = items[active];
  const demos = items.map((it) => it.demo);

  return (
    <figure className={styles.window}>
      <figcaption className={styles.winBar}>
        <span className={styles.winDots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={styles.winTitle}>
          <span className={styles.winIco}><SwapIcon name={icon} width={2} /></span>
          <span className="sr-only">{label}: </span>
          <Swap text={demo.window} all={demos.map((d) => d.window)} />
        </span>
        <span className={styles.winNote}>
          <Swap text={demo.note} all={demos.map((d) => d.note || "")} />
        </span>
      </figcaption>

      <ul className={styles.winRows}>
        {demo.rows.map((row, i) => (
          <li key={i} className={styles.winRow}>
            <span
              className={`${styles.mark} ${row.done ? styles.markDone : ""}`}
            >
              {row.done ? <Tick /> : <span className={styles.markDot} />}
            </span>
            <span className={styles.winLabel}>
              <Swap
                text={row.label}
                all={demos.map((d) => d.rows[i]?.label || "")}
                wrap
              />
            </span>
            <span
              className={`${styles.winValue} ${row.done ? styles.winValueDone : ""}`}
            >
              <Swap
                text={row.value}
                all={demos.map((d) => d.rows[i]?.value || "")}
                align="end"
              />
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/* Run: one card for the four services for software you already have.
   Tabs along the top; the card moves through them by itself (a line fills
   in the active tab, see useSlideshow) and only the text in it changes,
   letter by letter, as in the home "What we do" card. */
export default function ServicesRun() {
  const { run } = ServicesLandingData;
  const { items } = run;
  const show = useSlideshow(items.length);
  const { active, playing } = show;
  const item = items[active];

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

      <Reveal from="zoom">
        <div className={styles.runCard} {...show.boxProps}>
          <div className={styles.runHead}>
            <div
              role="tablist"
              aria-label={run.tabsLabel}
              className={styles.runTabs}
            >
              {items.map((tab, i) => {
                const selected = i === active;
                return (
                  <button
                    key={tab.title}
                    ref={show.tabRef(i)}
                    type="button"
                    role="tab"
                    id={`run-tab-${i}`}
                    aria-selected={selected}
                    aria-controls="run-panel"
                    tabIndex={selected ? 0 : -1}
                    className={`${styles.runTab} ${selected ? styles.runTabOn : ""}`}
                    onClick={() => show.setActive(i)}
                    onKeyDown={show.onTabKey}
                  >
                    <span className={styles.runTabIco}>
                      <Icon name={tab.icon} width={2} />
                    </span>
                    <span className={styles.runTabLabel}>{tab.title}</span>
                    <span className={styles.runTabNum} aria-hidden="true">
                      {pad(i + 1)}
                    </span>
                    {/* Fills over SLIDE_MS, then moves the card on */}
                    {selected && playing && (
                      <span
                        key={active}
                        className={styles.runTabBar}
                        style={{
                          animationDuration: `${SLIDE_MS}ms`,
                          animationPlayState: show.running ? "running" : "paused",
                        }}
                        onAnimationEnd={show.next}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className={styles.runPlay}
              onClick={show.toggle}
              aria-label={playing ? run.pauseLabel : run.playLabel}
              title={playing ? run.pauseLabel : run.playLabel}
            >
              <Icon name={playing ? "stop" : "play"} width={2.2} />
            </button>
          </div>

          {/* The card and its window stay put; only the text changes */}
          <div
            id="run-panel"
            role="tabpanel"
            aria-labelledby={`run-tab-${active}`}
            className={styles.runBody}
          >
            <div className={styles.runInfo}>
              <div className={styles.cardTop}>
                <span className={styles.cardIco}>
                  <SwapIcon name={item.icon} width={1.9} />
                </span>
                <span className={styles.cardNum} aria-hidden="true">
                  <Swap
                    text={pad(active + 1)}
                    all={items.map((_, i) => pad(i + 1))}
                    align="end"
                  />
                </span>
              </div>

              <h3 className={styles.cardTitle}>
                <Swap text={item.title} all={items.map((it) => it.title)} />
              </h3>
              <p className={`${shared.muted} ${styles.cardText}`}>
                <Swap text={item.text} all={items.map((it) => it.text)} wrap />
              </p>

              <p className={styles.label}>{run.includedLabel}</p>
              <ul className={styles.included}>
                {item.included.map((point, i) => (
                  <li key={i}>
                    <span className={styles.incTick}>
                      <Tick />
                    </span>
                    <span className={styles.incText}>
                      <Swap
                        text={point}
                        all={items.map((it) => it.included[i] || "")}
                        wrap
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.runStage}>
              <ExampleWindow
                items={items}
                active={active}
                label={run.exampleLabel}
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
