import Image from "next/image";
import Link from "next/link";
import Eyebrow from "@/components/ui/eyebrow/Eyebrow";
import PillButton from "@/components/ui/pill-button/PillButton";
import shared from "@/components/website/home/home-shared.module.css";
import styles from "./detail-hero.module.css";

/**
 * Hero for detail pages (industries, services): breadcrumb, eyebrow,
 * heading with underlined accent, intro, CTA + text link, framed photo.
 */
export default function DetailHero({
  crumbs,
  eyebrow,
  headingLead,
  headingAccent,
  description,
  cta,
  link,
  image,
  caption,
}) {
  return (
    <header className={`${shared.wrap} ${styles.hero}`}>
      <div className={styles.copy}>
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

        <Eyebrow className={`${styles.ld} ${styles.l2}`}>{eyebrow}</Eyebrow>

        <h1
          className={`${shared.h2} ${styles.title} ${styles.ld} ${styles.l2}`}
        >
          {headingLead} <span className={shared.accent}>{headingAccent}</span>
        </h1>

        <p
          className={`${shared.muted} ${styles.lead} ${styles.ld} ${styles.l3}`}
        >
          {description}
        </p>

        <div className={`${styles.actions} ${styles.ld} ${styles.l4}`}>
          <PillButton href={cta.href} size="lg" prefetch={false}>
            {cta.label}
          </PillButton>
          {link && (
            <a href={link.href} className={shared.tlink}>
              {link.label}
            </a>
          )}
        </div>
      </div>

      <div className={`${styles.ph} ${styles.ld} ${styles.l3}`}>
        <span className={styles.blob} aria-hidden="true" />
        <div className={styles.photo}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="(max-width: 1000px) 100vw, 560px"
          />
          {caption && <span className={styles.caption}>{caption}</span>}
        </div>
      </div>
    </header>
  );
}
