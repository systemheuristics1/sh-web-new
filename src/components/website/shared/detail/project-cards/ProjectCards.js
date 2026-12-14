import Image from "next/image";
import Link from "next/link";
import Eyebrow from "@/components/ui/eyebrow/Eyebrow";
import Reveal from "@/components/ui/reveal/Reveal";
import shared from "@/components/website/home/home-shared.module.css";
import styles from "./project-cards.module.css";

/** Portfolio project cards (projects from ProjectsData). Hidden when empty. */
export default function ProjectCards({
  eyebrow,
  headingLead,
  headingAccent,
  linkLabel,
  projects,
}) {
  if (!projects.length) return null;

  return (
    <section
      id="work"
      className={`${shared.wrap} ${shared.sec} ${styles.section}`}
    >
      <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {headingLead} <span className={shared.accent}>{headingAccent}</span>
        </h2>
      </Reveal>

      <ul
        className={`${styles.grid} ${projects.length === 1 ? styles.single : ""}`}
      >
        {projects.map((project, i) => (
          <Reveal
            as="li"
            key={project.slug}
            delay={(i % 3) + 1}
            className={styles.slot}
          >
            <Link href={project.href} className={styles.card}>
              <div className={styles.media}>
                {project.image && (
                  <Image
                    src={project.image}
                    alt=""
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 400px"
                  />
                )}
              </div>
              <div className={styles.body}>
                <ul className={styles.tags}>
                  {project.tags.slice(0, 3).map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
                <h3 className={styles.name}>{project.name}</h3>
                <p className={`${shared.muted} ${styles.text}`}>
                  {project.raw?.display?.description || project.shortSolution}
                </p>
                <span className={styles.more}>
                  {linkLabel}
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
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
