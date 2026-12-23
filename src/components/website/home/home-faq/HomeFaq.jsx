import { useRef, useState } from "react";
import { HomeLandingData } from "../../../../data/pages/home/HomeLandingData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import PillButton from "../../../ui/pill-button/PillButton";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../home-shared.module.css";
import styles from "./home-faq.module.css";

const pad = (n) => String(n).padStart(2, "0");

const Arrow = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/**
 * FAQ as a question list + answer panel.
 * Desktop: picking a question on the left swaps the answer into the navy
 * panel on the right (tabs). Phones: the panel is hidden and the answer
 * opens right under the chosen question instead.
 * Pass `data` (same shape as HomeLandingData.faq) to show other questions,
 * as the service pages do; `items` may leave out the panel and heading.
 */
export default function HomeFaq({ data }) {
  const faq = { ...HomeLandingData.faq, ...data };
  const { items, panel } = faq;
  const [active, setActive] = useState(0);
  const tabsRef = useRef([]);

  // Up/Down/Home/End move between questions, like a tab list
  const onKeyDown = (e) => {
    const last = items.length - 1;
    const next = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  const current = items[active];

  return (
    <section id="faq" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
        <Eyebrow>{faq.eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {faq.headingLead}{" "}
          <span className={shared.accent}>{faq.headingAccent}</span>
        </h2>
        <p className={`${shared.muted} ${styles.lead}`}>{faq.description}</p>
      </Reveal>

      <div className={styles.layout}>
        <Reveal from="left" className={styles.listWrap}>
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label={faq.eyebrow}
            className={styles.list}
            onKeyDown={onKeyDown}
          >
            {items.map((item, i) => {
              const isActive = i === active;
              return (
                <div
                  key={item.question}
                  className={`${styles.item} ${isActive ? styles.active : ""}`}
                >
                  <button
                    type="button"
                    role="tab"
                    id={`faq-tab-${i}`}
                    aria-selected={isActive}
                    aria-controls="faq-panel"
                    tabIndex={isActive ? 0 : -1}
                    ref={(el) => {
                      tabsRef.current[i] = el;
                    }}
                    onClick={() => setActive(i)}
                    className={styles.q}
                  >
                    <span className={styles.n}>{pad(i + 1)}</span>
                    <span className={styles.qText}>{item.question}</span>
                    <span className={styles.go}>
                      <Arrow />
                    </span>
                  </button>

                  {/* Phones only: answer opens inline under the question */}
                  <div className={styles.inline}>
                    <div className={styles.inlineInner}>
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        <Reveal from="right" className={styles.panelWrap}>
          <div
            id="faq-panel"
            role="tabpanel"
            aria-labelledby={`faq-tab-${active}`}
            className={styles.panel}
          >
            <span className={`${styles.sh} ${styles.s1}`} aria-hidden="true" />
            <span className={`${styles.sh} ${styles.s2}`} aria-hidden="true" />

            {/* Keyed so the answer animates in each time it changes */}
            <div key={active} className={styles.answer}>
              <span className={styles.count}>
                {panel.label} {pad(active + 1)}
                <span className={styles.of}> / {pad(items.length)}</span>
              </span>
              <h3 className={styles.aTitle}>{current.question}</h3>
              <p className={styles.aText}>{current.answer}</p>
            </div>

            <div className={styles.help}>
              <div>
                <p className={styles.helpTitle}>{panel.helpTitle}</p>
                <p className={styles.helpText}>{panel.helpText}</p>
              </div>
              <PillButton href={panel.cta.href} className={styles.helpBtn}>
                {panel.cta.label}
              </PillButton>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
