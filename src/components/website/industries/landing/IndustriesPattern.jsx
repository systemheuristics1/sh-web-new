import { IndustriesLandingData } from "../../../../data/pages/industries/IndustriesLandingData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import { Icon } from "../../services/landing/servicesIcons";
import styles from "./industries-landing.module.css";

/* The four problems every industry shares, as a compact strip */
export default function IndustriesPattern() {
  const { pattern } = IndustriesLandingData;

  return (
    <section id="pattern" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
        <Eyebrow>{pattern.eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {pattern.headingLead}{" "}
          <span className={shared.accent}>{pattern.headingAccent}</span>
        </h2>
      </Reveal>

      <Reveal as="ul" from="zoom" className={styles.pattern}>
        {pattern.items.map((item) => (
          <li key={item.title} className={styles.patternItem}>
            <span className={styles.patternIco}>
              <Icon name={item.icon} />
            </span>
            <h3 className={styles.patternTitle}>{item.title}</h3>
            <p className={`${shared.muted} ${styles.patternText}`}>
              {item.description}
            </p>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
