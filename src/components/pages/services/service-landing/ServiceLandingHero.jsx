import { ServiceLandingCommon } from "../../../../data/pages/services/ServiceLandingDetailsData";
import AppLink from "../../../ui/app-link/AppLink";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import PillButton from "../../../ui/pill-button/PillButton";
import HeroBackdrop from "../../home/home-hero/HeroBackdrop";
import hero from "../../home/home-hero/home-hero.module.css";
import shared from "../../home/home-shared.module.css";
import landing from "../landing/services-landing.module.css";
import styles from "./service-landing.module.css";

/* Service hero: breadcrumb (Services / name), a two-line heading and the
   booking button, on the same background as the home hero.
   `common` (breadcrumb, cta, backLink) lets the industry pages reuse it. */
export default function ServiceLandingHero({
  service,
  common = ServiceLandingCommon,
}) {
  const { hero: data } = service;

  return (
    <section id="top" className={`${hero.hero} ${landing.hero}`}>
      <HeroBackdrop />
      <div className={`${shared.wrap} ${hero.inner}`}>
        <div className={hero.hc}>
          {/* Breadcrumb, in the eyebrow pill */}
          <nav
            aria-label="Breadcrumb"
            className={hero.ld}
            style={{ animationDelay: ".05s" }}
          >
            <Eyebrow className={styles.crumbs}>
              <AppLink href={common.breadcrumb.href}>
                {common.breadcrumb.label}
              </AppLink>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{service.title}</span>
            </Eyebrow>
          </nav>

          <h1
            className={`${hero.h1} ${hero.ld}`}
            style={{ animationDelay: ".15s" }}
          >
            <span className="sr-only">
              {service.title}: {data.headingLead} {data.headingAccent}
            </span>
            <span aria-hidden="true">
              <span className={`${hero.block} ${hero.lt}`}>
                {data.headingLead}
              </span>
              <span className={`${hero.block} ${landing.heroAccent}`}>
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
            className={`${landing.heroCta} ${hero.ld}`}
            style={{ animationDelay: ".42s" }}
          >
            <PillButton href={common.cta.href} size="lg">
              {common.cta.label}
            </PillButton>
            <AppLink href={common.backLink.href} className={shared.tlink}>
              {common.backLink.label}
            </AppLink>
          </div>
        </div>
      </div>
    </section>
  );
}
