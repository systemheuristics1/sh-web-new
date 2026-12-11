import { FaqData } from "@/data/pages/faq/FaqData";
import Eyebrow from "@/components/ui/eyebrow/Eyebrow";
import shared from "@/components/website/home/home-shared.module.css";
import styles from "./faq-hero.module.css";

const pad = (n) => String(n).padStart(2, "0");

export default function FaqHero() {
  const { hero, groups } = FaqData;

  return (
    <header className={`${shared.wrap} ${styles.hero}`}>
      <span className={styles.ring} aria-hidden="true" />
      <span className={styles.disc} aria-hidden="true" />

      <span className={`${styles.bubble} ${styles.bubbleLeft}`} aria-hidden="true">
        ?
      </span>
      <span className={`${styles.bubble} ${styles.bubbleRight}`} aria-hidden="true">
        <i />
        <i />
        <i />
      </span>

      <div className={`${shared.head} ${shared.headCenter} ${styles.inner}`}>
        <Eyebrow className={styles.ld}>{hero.eyebrow}</Eyebrow>
        <h1 className={`${shared.h2} ${styles.title} ${styles.ld} ${styles.l2}`}>
          {hero.headingLead}{" "}
          <span className={shared.accent}>{hero.headingAccent}</span>
        </h1>
        <p className={`${shared.muted} ${styles.lead} ${styles.ld} ${styles.l3}`}>
          {hero.description}
        </p>

        <nav aria-label="FAQ topics" className={`${styles.ld} ${styles.l4}`}>
          <ul className={styles.topics}>
            {groups.map((group, i) => (
              <li key={group.id}>
                <a href={`#${group.id}`}>
                  <span className={styles.topicNum}>{pad(i + 1)}</span>
                  {group.title}
                  <span className={styles.topicCount}>{group.items.length}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
