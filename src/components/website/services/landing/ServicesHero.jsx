import { ServicesLandingData } from "../../../../data/pages/services/ServicesLandingData";
import AppLink from "../../../ui/app-link/AppLink";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import PillButton from "../../../ui/pill-button/PillButton";
import HeroBackdrop from "../../home/home-hero/HeroBackdrop";
import hero from "../../home/home-hero/home-hero.module.css";
import shared from "../../home/home-shared.module.css";
import styles from "./services-landing.module.css";

/* Services hero: same type and background as the home hero (the background
   follows the navbar Style panel's "Hero background" choice). */
export default function ServicesHero() {
  const data = ServicesLandingData.hero;

  return (
    <section id="top" className={`${hero.hero} ${styles.hero}`}>
      <HeroBackdrop />
      <div className={`${shared.wrap} ${hero.inner}`}>
        <div className={hero.hc}>
          <Eyebrow className={hero.ld} style={{ animationDelay: ".05s" }}>
            {data.eyebrow}
          </Eyebrow>

          <h1
            className={`${hero.h1} ${hero.ld}`}
            style={{ animationDelay: ".15s" }}
          >
            <span className="sr-only">{data.srHeading}</span>
            <span aria-hidden="true">
              <span className={`${hero.block} ${hero.lt}`}>
                {data.headingLead}
              </span>
              <span className={`${hero.block} ${styles.heroAccent}`}>
                {data.headingAccent}
              </span>
            </span>
          </h1>

          <p
            className={`${shared.muted} ${hero.lead} ${hero.ld}`}
            style={{ animationDelay: ".3s" }}
          >
            {data.description}
          </p>

          <div
            className={`${styles.heroCta} ${hero.ld}`}
            style={{ animationDelay: ".42s" }}
          >
            <PillButton href={data.cta.href} size="lg">
              {data.cta.label}
            </PillButton>
            <AppLink href={data.link.href} className={shared.tlink}>
              {data.link.label}
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
