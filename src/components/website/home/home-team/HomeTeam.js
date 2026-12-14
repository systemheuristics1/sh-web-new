import Image from "next/image";
import { HomeLandingData } from "@/data/pages/home/HomeLandingData";
import Eyebrow from "@/components/ui/eyebrow/Eyebrow";
import Reveal from "@/components/ui/reveal/Reveal";
import shared from "../home-shared.module.css";
import styles from "./home-team.module.css";

const ICONS = {
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  moon: <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />,
  user: (
    <>
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </>
  ),
};

export default function HomeTeam() {
  const { team } = HomeLandingData;

  return (
    <section id="team" className={`${shared.wrap} ${shared.sec}`}>
      <div className={styles.team}>
        <Reveal from="zoom" className={styles.ph}>
          <span className={styles.blob} aria-hidden="true" />

          {/* Clock badge: sapphire = your morning, saffron = our overlap */}
          <span className={styles.clock} aria-hidden="true">
            <svg viewBox="0 0 80 80">
              <circle
                cx="40"
                cy="40"
                r="32"
                fill="none"
                stroke="#EDEFF4"
                strokeWidth="8"
              />
              <path
                d="M40 8a32 32 0 0 1 30.4 22"
                fill="none"
                stroke="#13294B"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <path
                d="M66 58a32 32 0 0 1-40 12"
                fill="none"
                stroke="#F2B705"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <circle cx="40" cy="40" r="4" fill="#0B1B2E" />
              <path
                d="M40 40V24M40 40l10 6"
                stroke="#0B1B2E"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </span>

          <div className={styles.photo}>
            <Image
              src={team.image.src}
              alt={team.image.alt}
              width={team.image.width}
              height={team.image.height}
              sizes="(max-width: 1000px) 100vw, 560px"
            />
          </div>
        </Reveal>

        <Reveal stagger className={styles.copy}>
          <Eyebrow>{team.eyebrow}</Eyebrow>
          <h2 className={`${shared.h2} ${styles.title}`}>
            {team.headingLead}{" "}
            <span className={shared.accent}>{team.headingAccent}</span>
          </h2>
          <p className={`${shared.muted} ${styles.lead}`}>{team.description}</p>

          <ul className={styles.list}>
            {team.items.map((item) => (
              <li key={item.title}>
                <span className={styles.ico} aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {ICONS[item.icon]}
                  </svg>
                </span>
                <h3 className={styles.itemTitle}>{item.title}</h3>
                <p className={`${shared.muted} ${styles.itemText}`}>
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
