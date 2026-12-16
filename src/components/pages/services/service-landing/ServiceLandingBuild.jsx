import { ServiceLandingCommon } from "../../../../data/pages/services/ServiceLandingDetailsData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import { TOOLS } from "../../home/home-hero/heroTools";
import shared from "../../home/home-shared.module.css";
import Pipeline from "../landing/Pipeline";
import { Icon } from "../landing/servicesIcons";
import { pad } from "../landing/servicesUtils";
import styles from "./service-landing.module.css";

/* What we build: the service's parts on the left; on the right a navy
   panel with an example pipeline and the tools it works with.
   `copy` overrides the heading words ({ eyebrow, headingAccent }). */
export default function ServiceLandingBuild({ service, copy }) {
  const common = {
    ...ServiceLandingCommon,
    build: { ...ServiceLandingCommon.build, ...copy },
  };
  const tools = service.tools
    .map((id) => TOOLS.find((tool) => tool.id === id))
    .filter(Boolean);

  return (
    <section id="what" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
        <Eyebrow>{common.build.eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {service.title},{" "}
          <span className={shared.accent}>{common.build.headingAccent}</span>
        </h2>
        <p className={`${shared.muted} ${styles.lead}`}>{service.summary}</p>
      </Reveal>

      <div className={styles.board}>
        <Reveal as="ol" className={styles.builds}>
          {service.builds.map((item, i) => (
            <li key={item.title} className={styles.buildItem}>
              <span className={styles.buildNum}>{pad(i + 1)}</span>
              <div>
                <h3 className={styles.buildTitle}>{item.title}</h3>
                <p className={`${shared.muted} ${styles.buildText}`}>
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </Reveal>

        <Reveal from="zoom" delay={2} className={styles.panelSlot}>
          <div className={styles.panel}>
            <p className={styles.panelLabel}>
              <span className={styles.panelIco}>
                <Icon name={service.icon} width={2} />
              </span>
              {common.build.exampleLabel}
            </p>

            <Pipeline
              item={{
                title: service.example.kind,
                icon: service.example.icon,
                demo: service.example.demo,
              }}
            />

            <div className={styles.works}>
              <p className={styles.panelLabel}>{common.tools.eyebrow}</p>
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
