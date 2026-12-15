import { useEffect, useRef, useState } from "react";
import { HomeLandingData } from "../../../../data/pages/home/HomeLandingData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import SwapText from "../../../ui/swap-text/SwapText";
import shared from "../home-shared.module.css";
import styles from "./home-what-we-do.module.css";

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
  // Run: take over apps, fix bugs, security, clean up hosting
  apps: (
    <>
      <rect x="3" y="4" width="18" height="14" rx="2" />
      <path d="M8 21h8M12 18v3" />
    </>
  ),
  bug: (
    <>
      <rect x="8" y="6" width="8" height="14" rx="4" />
      <path d="M12 10v6M4 13h4M16 13h4M5 7l3 2M19 7l-3 2M5 19l3-2M19 19l-3-2M10 4l1 2M14 4l-1 2" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </>
  ),
  server: (
    <>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01" />
    </>
  ),
  // Build: internal tools, workflows, AI, spreadsheets → software
  tool: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <path d="M17.5 14v7M14 17.5h7" />
    </>
  ),
  flow: (
    <>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="M8.5 6H14a4 4 0 0 1 4 4v5.5M15.5 18H10a4 4 0 0 1-4-4V8.5" />
    </>
  ),
  ai: (
    <>
      <path d="M12 3l1.8 4.6L18.5 9.5l-4.7 1.9L12 16l-1.8-4.6L5.5 9.5l4.7-1.9z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2A6.5 6.5 0 0 1 21.5 20" />
    </>
  ),
  sheet: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18M3 15h18M9 3v18" />
    </>
  ),
};

// One icon per item, in the same order as the items in HomeLandingData
const ITEM_ICONS = {
  shield: ["apps", "bug", "lock", "server"],
  wrench: ["tool", "flow", "ai", "sheet"],
};

const Icon = ({ name, width = 1.9 }) => (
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

const pad = (n) => String(n).padStart(2, "0");

const Tick = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

/* Example screen for the selected service: a small app window */
function Demo({ demo, icon }) {
  return (
    <div className={styles.window}>
      <div className={styles.winBar}>
        <span className={styles.winDots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={styles.winTitle}>
          <span className={styles.winIco}>
            <Icon name={icon} width={2} />
          </span>
          <SwapText text={demo.window} />
        </span>
        {demo.note && (
          <span className={styles.winNote}>
            <SwapText text={demo.note} />
          </span>
        )}
      </div>

      <ul className={styles.winRows}>
        {demo.rows.map((row, i) => (
          // Rows stay put between examples; only their text changes
          <li key={i} className={styles.winRow} style={{ "--i": i }}>
            <span
              className={`${styles.mark} ${row.done ? styles.markDone : ""}`}
            >
              {row.done ? <Tick /> : <span className={styles.markDot} />}
            </span>
            <span className={styles.winLabel}>
              <SwapText text={row.label} />
            </span>
            <span
              className={`${styles.winValue} ${row.done ? styles.winValueDone : ""}`}
            >
              <SwapText text={row.value} align="end" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Build example: a pipeline from where work starts to the result */
function Pipeline({ demo, icon }) {
  const last = demo.rows.length - 1;
  return (
    <div className={styles.pipe}>
      <div className={styles.pipeHead}>
        <span className={styles.pipeIco}>
          <Icon name={icon} width={2} />
        </span>
        <span className={styles.pipeTitle}>
          <SwapText text={demo.window} />
        </span>
        {demo.note && (
          <span className={styles.pipeNote}>
            <SwapText text={demo.note} />
          </span>
        )}
      </div>

      <ol className={styles.steps}>
        {demo.rows.map((row, i) => (
          <li
            key={i}
            className={`${styles.step} ${i === last ? styles.stepEnd : ""}`}
            style={{ "--i": i }}
          >
            <span className={styles.stepN}>
              {i === last ? <Tick /> : pad(i + 1)}
            </span>
            <span className={styles.stepLabel}>
              <SwapText text={row.label} />
            </span>
            <span className={styles.stepValue}>
              <SwapText text={row.value} align="end" />
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* "What we do": a Run / Build switch over one board. The left lists the four
   services of the chosen side (they advance on their own, pausing on hover);
   the other side shows an example for the selected one: an app window for
   Run, and (mirrored, on a navy blueprint) a pipeline for Build. */
export default function HomeWhatWeDo() {
  const { whatWeDo } = HomeLandingData;
  const tabs = whatWeDo.cards;

  const boardRef = useRef(null);
  const [tab, setTab] = useState(0);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);

  const card = tabs[tab];
  const icons = ITEM_ICONS[card.icon] || [];
  const item = card.items[active];
  const build = card.variant !== "dark";

  // Only advance while the board is on screen
  useEffect(() => {
    const el = boardRef.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      {
        threshold: 0.35,
      },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const selectTab = (i) => {
    setTab(i);
    setActive(0);
  };

  const onTabKey = (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next =
      (tab + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    selectTab(next);
    e.currentTarget.parentElement.children[next]?.focus();
  };

  // The progress bar's animation ending moves to the next service
  const next = () => setActive((a) => (a + 1) % card.items.length);

  return (
    <section id="what" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
        <Eyebrow>{whatWeDo.eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {whatWeDo.headingLead}{" "}
          <span className={shared.accent}>{whatWeDo.headingAccent}</span>
        </h2>
        <p className={`${shared.muted} ${styles.lead}`}>
          {whatWeDo.description}
        </p>
      </Reveal>

      <Reveal className={styles.tabsWrap}>
        <div
          className={styles.tabs}
          role="tablist"
          aria-label={whatWeDo.eyebrow}
          style={{ "--tab": tab, "--tabs": tabs.length }}
        >
          <span className={styles.thumb} aria-hidden="true" />
          {tabs.map((t, i) => (
            <button
              key={t.label}
              type="button"
              role="tab"
              id={`what-tab-${i}`}
              aria-selected={tab === i}
              aria-controls="what-panel"
              tabIndex={tab === i ? 0 : -1}
              className={`${styles.tab} ${tab === i ? styles.tabOn : ""}`}
              onClick={() => selectTab(i)}
              onKeyDown={onTabKey}
            >
              <span className={styles.tabIco}>
                <Icon name={t.icon} width={2} />
              </span>
              {t.tab || t.label}
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal from="zoom">
        <div
          ref={boardRef}
          id="what-panel"
          role="tabpanel"
          aria-labelledby={`what-tab-${tab}`}
          className={`${styles.board} ${build ? styles.boardBuild : ""} ${inView ? styles.playing : ""}`}
        >
          <div className={styles.side} key={`side-${tab}`}>
            <p className={styles.kicker}>
              {pad(tab + 1)} · {card.label}
            </p>
            <h3 className={styles.title}>{card.title}</h3>
            <p className={styles.summary}>{card.summary}</p>

            <ul className={styles.list}>
              {card.items.map((it, k) => {
                const on = k === active;
                return (
                  <li key={it.title}>
                    <button
                      type="button"
                      className={`${styles.item} ${on ? styles.itemOn : ""}`}
                      aria-expanded={on}
                      onClick={() => setActive(k)}
                    >
                      <span className={styles.itemIco}>
                        <Icon name={icons[k] || card.icon} />
                      </span>
                      <span className={styles.itemBody}>
                        <span className={styles.itemHead}>
                          <span className={styles.itemTitle}>{it.title}</span>
                          <span className={styles.itemNum}>{pad(k + 1)}</span>
                        </span>
                        <span className={styles.itemText}>
                          <span className={styles.itemTextIn}>{it.text}</span>
                        </span>
                      </span>
                      {on && (
                        <span
                          key={`${tab}-${k}`}
                          className={styles.progress}
                          onAnimationEnd={next}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className={`${styles.stage} ${build ? styles.stageBuild : ""}`}>
            <span className={styles.stageNum} aria-hidden="true">
              <SwapText text={pad(active + 1)} />
            </span>
            <span className={styles.ghost} aria-hidden="true" />
            {/* The card stays; only the text in it changes (SwapText). It is
                keyed by tab, so switching Run / Build brings a fresh card. */}
            <div className={styles.demo} key={tab}>
              {build ? (
                <Pipeline demo={item.demo} icon={icons[active] || card.icon} />
              ) : (
                <Demo demo={item.demo} icon={icons[active] || card.icon} />
              )}
            </div>
            <p className={styles.caption}>
              Example · <SwapText text={item.title} />
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
