import { ServicesLandingData } from "../../../../data/pages/services/ServicesLandingData";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import { Icon } from "./servicesIcons";
import { scrollToSection } from "./servicesUtils";
import styles from "./services-landing.module.css";

/* The two halves of the page, Run and Build, as cards that jump to each */
export default function ServicesPaths() {
  const { paths } = ServicesLandingData;

  return (
    <div className={`${shared.wrap} ${styles.paths}`}>
      {paths.map((path, i) => (
        <Reveal key={path.id} delay={i + 1} className={styles.pathSlot}>
          <a
            href={`#${path.id}`}
            onClick={(e) => scrollToSection(e, path.id)}
            className={`${styles.path} ${i === 1 ? styles.pathBuild : ""}`}
          >
            <span className={styles.pathTop}>
              <span className={styles.pathIco}>
                <Icon name={path.icon} width={2} />
              </span>
              <span className={styles.kicker}>{path.kicker}</span>
            </span>

            <span className={styles.pathTitle}>{path.title}</span>
            <span className={styles.pathText}>{path.summary}</span>

            <span className={styles.chips}>
              {path.items.map((item) => (
                <span key={item} className={styles.chip}>
                  {item}
                </span>
              ))}
            </span>

            <span className={styles.pathMore}>
              {path.linkLabel}
              <span className={styles.pathArrow}>
                <Icon name="down" width={2.4} />
              </span>
            </span>
          </a>
        </Reveal>
      ))}
    </div>
  );
}
