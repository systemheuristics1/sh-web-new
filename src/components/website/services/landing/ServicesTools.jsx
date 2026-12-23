import { ServicesLandingData } from "../../../../data/pages/services/ServicesLandingData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import { TOOLS } from "../../home/home-hero/heroTools";
import shared from "../../home/home-shared.module.css";
import { Icon } from "./servicesIcons";
import styles from "./services-landing.module.css";

/* The tools we connect and build on: the same logos as the hero orbit */
export default function ServicesTools() {
  const { tools } = ServicesLandingData;

  return (
    <section id="tools" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
        <Eyebrow>{tools.eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {tools.headingLead}{" "}
          <span className={shared.accent}>{tools.headingAccent}</span>
        </h2>
        <p className={`${shared.muted} ${styles.lead}`}>{tools.description}</p>
      </Reveal>

      <Reveal as="ul" className={styles.tools}>
        {TOOLS.map((tool) => (
          <li
            key={tool.id}
            className={styles.tool}
            style={{ "--tool": tool.color }}
          >
            <span className={styles.toolLogo} aria-hidden="true">
              {tool.path ? (
                <svg viewBox="0 0 24 24">
                  <path d={tool.path} fill="currentColor" />
                </svg>
              ) : (
                <span className={styles.toolText}>{tool.text}</span>
              )}
            </span>
            <span className={styles.toolName}>{tool.name}</span>
          </li>
        ))}
      </Reveal>

      <p className={`${shared.muted} ${styles.toolsNote}`}>
        <span className={styles.toolsNoteIco}>
          <Icon name="plug" width={2} />
        </span>
        {tools.note}
      </p>
    </section>
  );
}
