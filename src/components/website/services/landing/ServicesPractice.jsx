import { ServicesLandingData } from "../../../../data/pages/services/ServicesLandingData";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import Swap, { SwapIcon } from "./Swap";
import { Icon, Tick } from "./servicesIcons";
import { pad } from "./servicesUtils";
import useSlideshow, { SLIDE_MS } from "./useSlideshow";
import styles from "./services-landing.module.css";

/* In practice: finished Build work, one example at a time, drawn as a
   journey from left to right on a navy blueprint. Pills under the heading
   pick the example and move on by themselves (see useSlideshow); on each
   change a line runs through the steps, lighting each one up in turn, and
   the result glows at the end. The panel stays put: only its text changes.
   On phones the journey runs top to bottom. */
export default function ServicesPractice() {
  const { practice } = ServicesLandingData.build;
  const { items } = practice;
  const show = useSlideshow(items.length);
  const { active, playing } = show;
  const { demo } = items[active];
  const demos = items.map((it) => it.demo);
  const last = demo.rows.length - 1;

  return (
    <section
      className={`${shared.wrap} ${styles.practiceSec}`}
      aria-labelledby="practice-title"
    >
      <Reveal from="zoom" className={styles.practice}>
        <div {...show.boxProps}>
          <div className={styles.practiceHead}>
            <span className={styles.practiceEyebrow}>{practice.eyebrow}</span>
            <h3 id="practice-title" className={styles.practiceTitle}>
              {practice.title}
            </h3>
            <p className={styles.practiceText}>{practice.description}</p>
          </div>

          {/* Example picker: pills on a glass rail, with play/pause */}
          <div className={styles.prxRail}>
            <div
              role="tablist"
              aria-label={practice.tabsLabel}
              className={styles.prxTabs}
            >
              {items.map((it, i) => {
                const selected = i === active;
                return (
                  <button
                    key={it.title}
                    ref={show.tabRef(i)}
                    type="button"
                    role="tab"
                    id={`practice-tab-${i}`}
                    aria-selected={selected}
                    aria-controls="practice-panel"
                    tabIndex={selected ? 0 : -1}
                    className={`${styles.prxTab} ${selected ? styles.prxTabOn : ""}`}
                    onClick={() => show.setActive(i)}
                    onKeyDown={show.onTabKey}
                  >
                    <Icon name={it.icon} width={2} />
                    <span className={styles.prxTabName}>{it.title}</span>
                    {/* Fills over SLIDE_MS, then moves on */}
                    {selected && playing && (
                      <span
                        key={active}
                        className={styles.prxBar}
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
                );
              })}
            </div>
            <button
              type="button"
              className={styles.prxPlay}
              onClick={show.toggle}
              aria-label={playing ? practice.pauseLabel : practice.playLabel}
              title={playing ? practice.pauseLabel : practice.playLabel}
            >
              <Icon name={playing ? "stop" : "play"} width={2.2} />
            </button>
          </div>

          {/* The example on show: stays put, its text changes */}
          <figure
            id="practice-panel"
            role="tabpanel"
            aria-labelledby={`practice-tab-${active}`}
            className={styles.journey}
          >
            <figcaption className={styles.journeyHead}>
              <span className={styles.journeyIco}>
                <SwapIcon name={items[active].icon} width={2} />
              </span>
              <span className={styles.journeyTitle}>
                <Swap
                  text={demo.window}
                  all={demos.map((d) => d.window)}
                  wrap
                />
              </span>
              <span className={styles.journeyNote}>
                <Swap text={demo.note} all={demos.map((d) => d.note || "")} />
              </span>
            </figcaption>

            <div className={styles.track}>
              {/* The line through the steps, filled on each change */}
              <span
                key={active}
                className={styles.trackFill}
                aria-hidden="true"
              />
              <ol className={styles.nodes}>
                {demo.rows.map((row, i) => (
                  <li
                    key={i}
                    className={`${styles.node} ${i === last ? styles.nodeEnd : ""}`}
                  >
                    <span className={styles.nodeDot}>
                      {/* Lights the step up as the line reaches it */}
                      <span
                        key={active}
                        className={styles.nodeLit}
                        style={{ "--i": i }}
                        aria-hidden="true"
                      />
                      <span className={styles.nodeMark}>
                        {i === last ? <Tick /> : pad(i + 1)}
                      </span>
                    </span>
                    <span className={styles.nodeText}>
                      <span className={styles.nodeLabel}>
                        <Swap
                          text={row.label}
                          all={demos.map((d) => d.rows[i]?.label || "")}
                          wrap
                        />
                      </span>
                      <span className={styles.nodeValue}>
                        <Swap
                          text={row.value}
                          all={demos.map((d) => d.rows[i]?.value || "")}
                          wrap
                        />
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </figure>
        </div>
      </Reveal>
    </section>
  );
}
