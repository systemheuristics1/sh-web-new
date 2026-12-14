import Link from "next/link";
import Eyebrow from "@/components/ui/eyebrow/Eyebrow";
import shared from "@/components/website/home/home-shared.module.css";
import styles from "./page-hero.module.css";

const pad = (n) => String(n).padStart(2, "0");

/**
 * Centered hero for overview pages (/services, /industries): breadcrumb,
 * eyebrow, heading with underlined accent, intro and numbered link chips.
 */
export default function PageHero({
  crumbs,
  eyebrow,
  headingLead,
  headingAccent,
  description,
  navLabel,
  links = [],
}) {
  return (
    <header className={`${shared.wrap} ${styles.hero}`}>
      <span className={styles.ring} aria-hidden="true" />
      <span className={styles.disc} aria-hidden="true" />
      <span className={styles.dots} aria-hidden="true" />

      <div className={`${shared.head} ${shared.headCenter} ${styles.inner}`}>
        <nav aria-label="Breadcrumb" className={styles.ld}>
          <ol className={styles.crumbs}>
            {crumbs.map((crumb, i) =>
              i < crumbs.length - 1 ? (
                <li key={crumb.label}>
                  <Link href={crumb.href}>{crumb.label}</Link>
                </li>
              ) : (
                <li key={crumb.label} aria-current="page">
                  {crumb.label}
                </li>
              ),
            )}
          </ol>
        </nav>

        <Eyebrow className={`${styles.eyebrow} ${styles.ld} ${styles.l2}`}>{eyebrow}</Eyebrow>
        <h1 className={`${shared.h2} ${styles.title} ${styles.ld} ${styles.l2}`}>
          {headingLead}{" "}
          <span className={shared.accent}>{headingAccent}</span>
        </h1>
        <p className={`${shared.muted} ${styles.lead} ${styles.ld} ${styles.l3}`}>
          {description}
        </p>

        {links.length > 0 && (
          <nav aria-label={navLabel} className={`${styles.ld} ${styles.l4}`}>
            <ul className={styles.links}>
              {links.map((link, i) => (
                <li key={link.href}>
                  <Link href={link.href}>
                    <span className={styles.num}>{pad(i + 1)}</span>
                    {link.label}
                    <span className={styles.arrow} aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
