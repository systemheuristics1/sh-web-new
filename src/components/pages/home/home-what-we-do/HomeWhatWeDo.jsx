import { Fragment } from "react";
import { HomeLandingData } from "../../../../data/pages/home/HomeLandingData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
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

/* Run visual: a small monitoring panel with a heartbeat line and status bars */
function Monitor({ status }) {
  return (
    <div className={styles.monitor} aria-hidden="true">
      <div className={styles.monTop}>
        <span className={styles.monLabel}>Monitoring</span>
        <span className={styles.status}>
          <span className={styles.statusDot} />
          {status}
        </span>
      </div>
      <svg className={styles.pulse} viewBox="0 0 400 60" preserveAspectRatio="none">
        <path
          className={styles.pulseBase}
          d="M0 34 H70 L82 14 L94 52 L106 34 H170 L180 22 L188 44 L196 34 H270 L282 8 L294 56 L306 34 H400"
        />
        <path
          className={styles.pulseRun}
          d="M0 34 H70 L82 14 L94 52 L106 34 H170 L180 22 L188 44 L196 34 H270 L282 8 L294 56 L306 34 H400"
          pathLength="100"
        />
      </svg>
      <div className={styles.bars}>
        {Array.from({ length: 28 }, (_, i) => (
          <span key={i} style={{ "--i": i }} />
        ))}
      </div>
    </div>
  );
}

/* Build visual: data flowing through an automation to the team */
const FLOW_ICONS = ["sheet", "ai", "users"];

function Flow({ steps }) {
  return (
    <div className={styles.flow} aria-hidden="true">
      {steps.map((step, i) => (
        <Fragment key={step}>
          {i > 0 && <span className={styles.wire} />}
          <span className={`${styles.node} ${i === 1 ? styles.nodeMain : ""}`}>
            <span className={styles.nodeIco}>
              <Icon name={FLOW_ICONS[i] || "flow"} width={2} />
            </span>
            {step}
          </span>
        </Fragment>
      ))}
    </div>
  );
}

/* "What we do": a bento grid. Each side gets a large feature tile (Run on the
   left, Build on the right) with its four services as smaller tiles beside it. */
export default function HomeWhatWeDo() {
  const { whatWeDo } = HomeLandingData;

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

      <div className={styles.bento}>
        {whatWeDo.cards.map((card, i) => {
          const dark = card.variant === "dark";
          const icons = ITEM_ICONS[card.icon] || [];
          return (
            <div
              key={card.title}
              className={`${styles.group} ${dark ? "" : styles.flip}`}
            >
              <Reveal
                from={dark ? "left" : "right"}
                className={`${styles.slot} ${styles.featureSlot}`}
              >
                <article
                  id={`offer-${i + 1}`}
                  className={`${styles.feature} ${dark ? styles.dark : styles.blue}`}
                >
                  <header className={styles.top}>
                    <span className={styles.ico}>
                      <Icon name={card.icon} />
                    </span>
                    <span className={styles.tag}>
                      {pad(i + 1)} · {card.label}
                    </span>
                  </header>

                  <h3 className={styles.title}>{card.title}</h3>
                  <p className={styles.summary}>{card.summary}</p>

                  {dark ? (
                    <Monitor status={card.status} />
                  ) : (
                    <Flow steps={card.flow || []} />
                  )}
                </article>
              </Reveal>

              {card.items.map((item, k) => (
                <Reveal key={item.title} delay={k + 1} className={styles.slot}>
                  <div className={styles.tile}>
                    <div className={styles.tileTop}>
                      <span className={styles.tileIco}>
                        <Icon name={icons[k] || card.icon} />
                      </span>
                      <span className={styles.tileTag}>
                        {card.label} · {pad(k + 1)}
                      </span>
                    </div>
                    <h4 className={styles.tileTitle}>{item.title}</h4>
                    <p className={styles.tileText}>{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
