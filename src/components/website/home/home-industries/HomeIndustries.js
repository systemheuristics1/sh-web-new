import Image from "next/image";
import Link from "next/link";
import { HomeLandingData } from "@/data/pages/home/HomeLandingData";
import { getIndustryBySlug } from "@/data/pages/industries/IndustriesData";
import Eyebrow from "@/components/ui/eyebrow/Eyebrow";
import PillButton from "@/components/ui/pill-button/PillButton";
import Reveal from "@/components/ui/reveal/Reveal";
import shared from "../home-shared.module.css";
import styles from "./home-industries.module.css";

const pad = (n) => String(n).padStart(2, "0");

export default function HomeIndustries() {
  const { industries } = HomeLandingData;
  const linked = industries.linkCards;
  const Card = linked ? Link : "div";

  // Title and link come from IndustriesData so they match /industries/[slug].
  const items = industries.items
    .map((item) => ({ ...item, industry: getIndustryBySlug(item.slug) }))
    .filter((item) => item.industry);

  return (
    <section id="industries" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
        <Eyebrow>{industries.eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {industries.headingLead}{" "}
          <span className={shared.accent}>{industries.headingAccent}</span>
        </h2>
        <p className={`${shared.muted} ${styles.lead}`}>
          {industries.description}
        </p>
      </Reveal>

      <ul className={styles.grid}>
        {items.map((item, i) => (
          <Reveal as="li" key={item.slug} delay={i + 1} className={styles.slot}>
            <Card
              {...(linked ? { href: `/industries/${item.slug}` } : {})}
              className={`${styles.card} ${linked ? "" : styles.static}`}
            >
              <div className={styles.media}>
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(max-width: 1000px) 100vw, 620px"
                />
                <span className={styles.caption}>{item.caption}</span>
                <span className={styles.num} aria-hidden="true">
                  {pad(i + 1)}
                </span>
              </div>

              <div className={styles.body}>
                <h3 className={styles.title}>{item.industry.title}</h3>
                <p className={`${shared.muted} ${styles.text}`}>
                  {item.description}
                </p>
                <ul className={styles.tags}>
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                {linked && (
                  <span className={styles.more}>
                    {industries.linkLabel} {item.industry.title.toLowerCase()}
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
                  </span>
                )}
              </div>
            </Card>
          </Reveal>
        ))}
      </ul>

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
        <p>{industries.note.text}</p>
        <PillButton
          href={industries.note.cta.href}
          prefetch={false}
          className={styles.noteBtn}
        >
          {industries.note.cta.label}
        </PillButton>
      </Reveal>
    </section>
  );
}
