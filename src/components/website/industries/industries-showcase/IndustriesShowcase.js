import Image from "next/image";
import Link from "next/link";
import {
  IndustriesData,
  getIndustries,
} from "@/data/pages/industries/IndustriesData";
import { HomeLandingData } from "@/data/pages/home/HomeLandingData";
import { getProjectsByIndustry } from "@/data/pages/projects/ProjectsData";
import Eyebrow from "@/components/ui/eyebrow/Eyebrow";
import PillButton from "@/components/ui/pill-button/PillButton";
import Reveal from "@/components/ui/reveal/Reveal";
import shared from "@/components/website/home/home-shared.module.css";
import styles from "./industries-showcase.module.css";

const pad = (n) => String(n).padStart(2, "0");

/* /industries: one alternating feature row per industry, then the
   "Don't see your industry?" strip from the home Industries section. */
export default function IndustriesShowcase() {
  const { labels } = IndustriesData;
  const { note } = HomeLandingData.industries;

  const items = getIndustries().map((industry) => ({
    ...industry,
    projectCount: getProjectsByIndustry(industry.slug).filter((p) => !p.private)
      .length,
  }));

  return (
    <section className={`${shared.wrap} ${styles.section}`}>
      <div className={styles.rows}>
        {items.map((item, i) => {
          const flip = i % 2 === 1;
          const href = `/industries/${item.slug}`;

          return (
            <article
              key={item.slug}
              id={item.slug}
              className={`${styles.row} ${flip ? styles.flip : ""}`}
            >
              <Reveal from={flip ? "right" : "left"} className={styles.ph}>
                <span className={styles.blob} aria-hidden="true" />
                <Link href={href} className={styles.photo} tabIndex={-1}>
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    priority={i === 0}
                    sizes="(max-width: 1000px) 100vw, 560px"
                  />
                  <span className={styles.caption}>{item.caption}</span>
                  <span className={styles.num} aria-hidden="true">
                    {pad(i + 1)}
                  </span>
                </Link>
              </Reveal>

              <Reveal stagger className={styles.body}>
                <Eyebrow>{item.title}</Eyebrow>
                <h2 className={`${shared.h2} ${styles.title}`}>
                  <Link href={href}>
                    {item.headingLead}{" "}
                    <span className={shared.accent}>{item.headingAccent}</span>
                  </Link>
                </h2>
                <p className={`${shared.muted} ${styles.text}`}>
                  {item.description}
                </p>

                <div className={styles.block}>
                  <h3 className={styles.label}>
                    {labels.challenges.eyebrow}
                  </h3>
                  <ol className={styles.challenges}>
                    {item.challenges.map((challenge, k) => (
                      <li key={challenge.title}>
                        <span className={styles.idx} aria-hidden="true">
                          {pad(k + 1)}
                        </span>
                        {challenge.title}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className={styles.block}>
                  <h3 className={styles.label}>
                    {labels.capabilities.eyebrow}
                  </h3>
                  <ul className={styles.chips}>
                    {item.capabilities.map((capability) => (
                      <li key={capability}>{capability}</li>
                    ))}
                  </ul>
                </div>

                <div className={styles.actions}>
                  <PillButton href={href}>
                    {labels.overview.explore} {item.title.toLowerCase()}
                  </PillButton>
                  {item.projectCount > 0 && (
                    <Link href={`${href}#work`} className={styles.stat}>
                      <span className={styles.statNum}>
                        {item.projectCount}
                      </span>
                      {item.projectCount === 1
                        ? labels.overview.project
                        : labels.overview.projects}
                    </Link>
                  )}
                </div>
              </Reveal>
            </article>
          );
        })}
      </div>

      <Reveal from="zoom" className={styles.note}>
        <span className={styles.noteIco} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
          </svg>
        </span>
        <p>{note.text}</p>
        <PillButton
          href={note.cta.href}
          prefetch={false}
          className={styles.noteBtn}
        >
          {note.cta.label}
        </PillButton>
      </Reveal>
    </section>
  );
}
