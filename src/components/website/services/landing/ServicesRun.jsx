import { ServicesLandingData } from "../../../../data/pages/services/ServicesLandingData";
import AppLink from "../../../ui/app-link/AppLink";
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
          <span className={styles.winIco}>
            <SwapIcon name={icon} width={2} />
          </span>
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
   It moves through them by itself; a row of thin bars under the text shows
   where it is (the current bar fills, see useSlideshow), with back, pause,
   and next buttons beside it. Only the text changes, letter by letter, as
   in the home "What we do" card. */
export default function ServicesRun() {
  const { run } = ServicesLandingData;
  const { items } = run;
  const count = items.length;
  const show = useSlideshow(count);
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
        <div
          className={styles.runCard}
          role="region"
          aria-roledescription="carousel"
          aria-label={run.label}
          {...show.boxProps}
        >
          {/* The service, then where we are and the controls */}
          <div className={styles.runInfo}>
            <div className={styles.cardTop}>
              <span className={styles.cardIco}>
                <SwapIcon name={item.icon} width={1.9} />
              </span>
              <span className={styles.runCount} aria-hidden="true">
                <Swap
                  text={pad(active + 1)}
                  all={items.map((_, i) => pad(i + 1))}
                />
                <span className={styles.runCountOf}>/ {pad(count)}</span>
              </span>
            </div>

            <h3 className={styles.cardTitle}>
              <Swap text={item.title} all={items.map((it) => it.title)} />
            </h3>
            <p className={`${shared.muted} ${styles.cardText}`}>
              <Swap text={item.text} all={items.map((it) => it.text)} wrap />
            </p>

            <div className={styles.runNav}>
              <ol className={styles.runSegs}>
                {items.map((it, i) => (
                  <li key={it.title}>
                    <button
                      type="button"
                      className={`${styles.runSeg} ${i < active ? styles.runSegDone : ""} ${
                        i === active ? styles.runSegOn : ""
                      }`}
                      aria-label={it.title}
                      aria-current={i === active ? "step" : undefined}
                      onClick={() => show.setActive(i)}
                    >
                      {/* Fills over SLIDE_MS, then moves the card on */}
                      {i === active && playing && (
                        <span
                          key={active}
                          className={styles.runSegFill}
                          style={{
                            animationDuration: `${SLIDE_MS}ms`,
                            animationPlayState: show.running
                              ? "running"
                              : "paused",
                          }}
                          onAnimationEnd={show.next}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </li>
                ))}
              </ol>

              <div className={styles.runBtns}>
                <button
                  type="button"
                  className={styles.runBtn}
                  onClick={() => show.setActive((active - 1 + count) % count)}
                  aria-label={run.prevLabel}
                  title={run.prevLabel}
                >
                  <span className={styles.runBack}>
                    <Icon name="arrow" width={2.2} />
                  </span>
                </button>
                <button
                  type="button"
                  className={styles.runBtn}
                  onClick={show.toggle}
                  aria-label={playing ? run.pauseLabel : run.playLabel}
                  title={playing ? run.pauseLabel : run.playLabel}
                >
                  <Icon name={playing ? "stop" : "play"} width={2.2} />
                </button>
                <button
                  type="button"
                  className={styles.runBtn}
                  onClick={show.next}
                  aria-label={run.nextLabel}
                  title={run.nextLabel}
                >
                  <Icon name="arrow" width={2.2} />
                </button>
              </div>
            </div>
          </div>

          {/* The window stays put; only its text changes */}
          <div className={styles.runStage}>
            <ExampleWindow
              items={items}
              active={active}
              label={run.exampleLabel}
            />
          </div>
        </div>
      </Reveal>

      {run.more && (
        <Reveal className={styles.runMore}>
          <AppLink href={run.more.href} className={styles.runMoreLink}>
            {run.more.label}
            <span className={styles.pathArrow}>
              <Icon name="arrow" width={2.4} />
            </span>
          </AppLink>
        </Reveal>
      )}
    </section>
  );
}
