import { ServicesLandingData } from "../../../../data/pages/services/ServicesLandingData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import { Icon } from "./servicesIcons";
import styles from "./services-landing.module.css";

/* What comes with every service, Run or Build */
export default function ServicesPromise() {
  const { promise } = ServicesLandingData;

  return (
    <section id="promise" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
        <Eyebrow>{promise.eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {promise.headingLead}{" "}
          <span className={shared.accent}>{promise.headingAccent}</span>
        </h2>
      </Reveal>

      <ul className={styles.promise}>
        {promise.items.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            delay={(i % 3) + 1}
            className={styles.promiseItem}
          >
            <span className={styles.promiseIco}>
              <Icon name={item.icon} />
            </span>
            <h3 className={styles.promiseTitle}>{item.title}</h3>
            <p className={`${shared.muted} ${styles.promiseText}`}>
              {item.description}
            </p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
