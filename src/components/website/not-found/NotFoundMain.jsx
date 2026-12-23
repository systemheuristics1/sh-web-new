import { NotFoundData } from "../../../data/not-found/NotFoundData";
import AppLink from "../../ui/app-link/AppLink";
import Eyebrow from "../../ui/eyebrow/Eyebrow";
import PillButton from "../../ui/pill-button/PillButton";
import HeroBackdrop from "../home/home-hero/HeroBackdrop";
import hero from "../home/home-hero/home-hero.module.css";
import shared from "../home/home-shared.module.css";
import styles from "./not-found.module.css";

/* 404 (redesign): the home hero with a large "404", a way home, and the
   pages people usually meant to reach. Copy: data/not-found/NotFoundData.jsx */
const NotFoundMain = () => {
  const { hero: data, links } = NotFoundData;

  return (
    <div className={`${shared.page} ${styles.page}`}>
      <section className={`${hero.hero} ${styles.hero}`}>
        <HeroBackdrop />
        <div className={`${shared.wrap} ${hero.inner}`}>
          <div className={hero.hc}>
            <p
              className={`${styles.code} ${hero.ld}`}
              aria-hidden="true"
              style={{ animationDelay: ".05s" }}
            >
              4<span>0</span>4
            </p>

            <Eyebrow
              className={`${styles.eyebrow} ${hero.ld}`}
              style={{ animationDelay: ".15s" }}
            >
              {data.eyebrow}
            </Eyebrow>

            <h1
              className={`${hero.h1} ${styles.h1} ${hero.ld}`}
              style={{ animationDelay: ".25s" }}
            >
              <span className={`${hero.block} ${hero.lt}`}>
                {data.headingLead}
              </span>
              <span className={`${hero.block} ${styles.accent}`}>
                {data.headingAccent}
              </span>
            </h1>

            <p
              className={`${shared.muted} ${hero.lead} ${styles.lead} ${hero.ld}`}
              style={{ animationDelay: ".35s" }}
            >
              {data.description}
            </p>

            <div
              className={`${styles.cta} ${hero.ld}`}
              style={{ animationDelay: ".45s" }}
            >
              <PillButton href={data.cta.href} size="lg">
                {data.cta.label}
              </PillButton>
              <AppLink href={data.link.href} className={shared.tlink}>
                {data.link.label}
              </AppLink>
            </div>

            <nav
              className={`${styles.links} ${hero.ld}`}
              aria-label={links.label}
              style={{ animationDelay: ".6s" }}
            >
              <p className={styles.linksLabel}>{links.label}</p>
              <ul className={styles.linkList}>
                {links.items.map((item) => (
                  <li key={item.href}>
                    <AppLink href={item.href} className={styles.link}>
                      <span className={styles.linkTitle}>{item.title}</span>
                      <span className={styles.linkText}>{item.text}</span>
                      <span className={styles.linkArrow} aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path
                            d="M7 17L17 7M9 7h8v8"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </AppLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NotFoundMain;
