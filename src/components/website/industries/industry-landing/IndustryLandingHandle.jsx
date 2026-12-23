import { ServiceLandingCommon } from "../../../../data/pages/services/ServiceLandingDetailsData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import { TOOLS } from "../../home/home-hero/heroTools";
import shared from "../../home/home-shared.module.css";
import { Tick } from "../../services/landing/servicesIcons";
import { pad } from "../../services/landing/servicesUtils";
import styles from "./industry-landing.module.css";

/* What we usually handle, for an industry page:
   1. the four workflows as a numbered list in one panel, a large number,
      the name, then the detail on each row;
   2. below, the example as a light checklist next to the tools it uses.
   (The service pages show their parts as stairs instead.) */
export default function IndustryLandingHandle({ industry, copy }) {
  const common = ServiceLandingCommon;
  const tools = industry.tools
    .map((id) => TOOLS.find((tool) => tool.id === id))
    .filter(Boolean);
  const { example } = industry;
  const { demo } = example;
  const last = demo.rows.length - 1;

  return (
    <section id="what" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {industry.title},{" "}
          <span className={shared.accent}>{copy.headingAccent}</span>
        </h2>
        <p className={`${shared.muted} ${styles.handleLead}`}>
          {industry.summary}
        </p>
      </Reveal>

      {/* 1. The workflows, one row each */}
      <ol className={styles.ledger}>
        {industry.builds.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            delay={i}
            className={styles.ledgerRow}
          >
            <span className={styles.ledgerNum}>{pad(i + 1)}</span>
            <h3 className={styles.ledgerTitle}>{item.title}</h3>
            <p className={`${shared.muted} ${styles.ledgerText}`}>
              {item.description}
            </p>
          </Reveal>
        ))}
      </ol>

      {/* 2. The example as a checklist, and the tools it works with */}
      <Reveal from="up" className={styles.flow}>
        <div className={styles.flowInfo}>
          <span className={styles.flowKind}>
            {common.build.exampleLabel} · {example.kind}
          </span>
          <h3 className={styles.flowTitle}>{demo.window}</h3>
          {demo.note && <span className={styles.flowNote}>{demo.note}</span>}

          <div className={styles.flowTools}>
            <p className={styles.flowToolsLabel}>{common.tools.eyebrow}</p>
            <ul className={styles.flowLogos}>
              {tools.map((tool) => (
                <li
                  key={tool.id}
                  className={styles.flowLogo}
                  style={{ "--tool": tool.color }}
                  title={tool.name}
                >
                  {tool.path ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d={tool.path} fill="currentColor" />
                    </svg>
                  ) : (
                    <span className={styles.flowLogoText} aria-hidden="true">
                      {tool.text}
                    </span>
                  )}
                  <span className="sr-only">{tool.name}</span>
                </li>
              ))}
            </ul>
            <p className={`${shared.muted} ${styles.flowToolsNote}`}>
              {common.tools.note}
            </p>
          </div>
        </div>

        <Reveal as="ol" stagger className={styles.checks}>
          {demo.rows.map((row, i) => (
            <li
              key={row.label}
              className={`${styles.check} ${i === last ? styles.checkEnd : ""}`}
            >
              <span className={styles.checkMark}>
                {i === last ? <Tick /> : pad(i + 1)}
              </span>
              <span className={styles.checkLabel}>{row.label}</span>
              <span className={styles.checkValue}>{row.value}</span>
            </li>
          ))}
        </Reveal>
      </Reveal>
    </section>
  );
}
