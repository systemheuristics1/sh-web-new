import {
  ServiceLandingCommon,
  ServiceLandingDetails,
} from "../../../../data/pages/services/ServiceLandingDetailsData";
import AppLink from "../../../ui/app-link/AppLink";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import { Icon } from "../landing/servicesIcons";
import styles from "./service-landing.module.css";

/* Service pages as link cards: by default every service but this one.
   `slugs` picks the services instead (industry pages); `copy` overrides the
   heading words. */
export default function ServiceLandingRelated({ service, slugs, copy }) {
  const common = { ...ServiceLandingCommon.related, ...copy };
  const others = slugs
    ? slugs
        .map((slug) => ServiceLandingDetails.find((s) => s.slug === slug))
        .filter(Boolean)
    : ServiceLandingDetails.filter((s) => s.slug !== service?.slug);

  return (
    <section id="more" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
        <Eyebrow>{common.eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {common.headingLead}{" "}
          <span className={shared.accent}>{common.headingAccent}</span>
        </h2>
      </Reveal>

      <ul
        className={`${styles.related} ${others.length === 3 ? styles.related3 : ""}`}
      >
        {others.map((item, i) => (
          <Reveal as="li" key={item.slug} delay={(i % 4) + 1}>
            <AppLink href={`/services/${item.slug}`} className={styles.relCard}>
              <span className={styles.relIco}>
                <Icon name={item.icon} />
              </span>
              <span className={styles.relTitle}>{item.title}</span>
              <span className={`${shared.muted} ${styles.relText}`}>
                {item.summary}
              </span>
              <span className={styles.relMore}>
                {common.linkLabel}
                <span className="sr-only"> about {item.title}</span>
                <span className={styles.relArrow}>
                  <Icon name="arrow" width={2.4} />
                </span>
              </span>
            </AppLink>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
