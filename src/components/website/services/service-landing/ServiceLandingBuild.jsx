import { ServiceLandingCommon } from "../../../../data/pages/services/ServiceLandingDetailsData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import { TOOLS } from "../../home/home-hero/heroTools";
import shared from "../../home/home-shared.module.css";
import { Icon, Tick } from "../landing/servicesIcons";
import { pad } from "../landing/servicesUtils";
import styles from "./service-landing.module.css";

/* What we build, in two parts:
   1. the heading on the left, and on the right the service's parts as
      cards set out like stairs, each one stepping down and to the right,
      sliding in as it is scrolled to;
   2. below, a navy example: the steps as a ribbon of arrows pointing to
      the result, then the tools it works with.
   `copy` overrides the heading words ({ eyebrow, headingAccent }).
   The industry pages use IndustryLandingHandle instead. */
export default function ServiceLandingBuild({ service, copy }) {
  const common = {
    ...ServiceLandingCommon,
    build: { ...ServiceLandingCommon.build, ...copy },
  };
  const tools = service.tools
    .map((id) => TOOLS.find((tool) => tool.id === id))
    .filter(Boolean);
  const { example } = service;
  const { demo } = example;
  const steps = service.builds.length;
  const last = demo.rows.length - 1;

  return (
    <section id="what" className={`${shared.wrap} ${shared.sec}`}>
      <div className={styles.buildTop}>
        <Reveal stagger className={`${shared.head} ${styles.buildHead}`}>
          <Eyebrow>{common.build.eyebrow}</Eyebrow>
          <h2 className={shared.h2}>
            {service.title},{" "}
            <span className={shared.accent}>{common.build.headingAccent}</span>
          </h2>
          <p className={`${shared.muted} ${styles.lead}`}>{service.summary}</p>
        </Reveal>

        {/* 1. Stairs: --i sets each card's step, --n how many steps */}
        <ol className={styles.stairs} style={{ "--n": steps }}>
          {service.builds.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              from="left"
              className={styles.stair}
              style={{ "--i": i }}
            >
              <span className={styles.stairNum}>{pad(i + 1)}</span>
              <div className={styles.stairBody}>
                <h3 className={styles.stairTitle}>{item.title}</h3>
                <p className={`${shared.muted} ${styles.stairText}`}>
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      {/* 2. The example, then the tools it works with */}
      <Reveal from="zoom" className={styles.example}>
        <div className={styles.exampleHead}>
          <span className={styles.exampleIco}>
            <Icon name={example.icon} width={2} />
          </span>
          <div className={styles.exampleName}>
            <span className={styles.exampleKind}>
              {common.build.exampleLabel} · {example.kind}
            </span>
            <h3 className={styles.exampleTitle}>{demo.window}</h3>
          </div>
          {demo.note && <span className={styles.exampleNote}>{demo.note}</span>}
        </div>

        {/* The steps as arrows, the result last and lit */}
        <Reveal
          as="ol"
          stagger
          className={styles.ribbon}
          style={{ "--n": demo.rows.length }}
        >
          {demo.rows.map((row, i) => (
            <li
              key={row.label}
              className={`${styles.arrow} ${i === 0 ? styles.arrowFirst : ""} ${
                i === last ? styles.arrowEnd : ""
              }`}
            >
              <span className={styles.arrowNum}>
                {i === last ? <Tick /> : pad(i + 1)}
              </span>
              <span className={styles.arrowLabel}>{row.label}</span>
              <span className={styles.arrowValue}>{row.value}</span>
            </li>
          ))}
        </Reveal>

        <div className={styles.works}>
          <p className={styles.worksLabel}>{common.tools.eyebrow}</p>
          <ul className={styles.logos}>
            {tools.map((tool) => (
              <li
                key={tool.id}
                className={styles.logo}
                style={{ "--tool": tool.color }}
                title={tool.name}
              >
                {tool.path ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={tool.path} fill="currentColor" />
                  </svg>
                ) : (
                  <span className={styles.logoText} aria-hidden="true">
                    {tool.text}
                  </span>
                )}
                <span className="sr-only">{tool.name}</span>
              </li>
            ))}
          </ul>
          <p className={styles.worksNote}>{common.tools.note}</p>
        </div>
      </Reveal>
    </section>
  );
}
