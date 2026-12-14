import Eyebrow from "@/components/ui/eyebrow/Eyebrow";
import Reveal from "@/components/ui/reveal/Reveal";
import shared from "@/components/website/home/home-shared.module.css";
import styles from "./numbered-cards.module.css";

const pad = (n) => String(n).padStart(2, "0");

/** Heading + 2-column grid of numbered cards ({ title, description }). */
export default function NumberedCards({
  eyebrow,
  headingLead,
  headingAccent,
  headingTail,
  items,
}) {
  return (
    <section className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={`${shared.head} ${styles.head}`}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {headingLead} <span className={shared.accent}>{headingAccent}</span>
          {headingTail ? ` ${headingTail}` : null}
        </h2>
      </Reveal>

      <ul className={styles.grid}>
        {items.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            delay={(i % 2) + 1}
            className={styles.slot}
          >
            <div className={styles.card}>
              <span className={styles.n} aria-hidden="true">
                {pad(i + 1)}
              </span>
              <div>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={`${shared.muted} ${styles.text}`}>
                  {item.description}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
