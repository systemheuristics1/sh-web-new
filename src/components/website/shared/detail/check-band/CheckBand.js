import Eyebrow from "@/components/ui/eyebrow/Eyebrow";
import Reveal from "@/components/ui/reveal/Reveal";
import shared from "@/components/website/home/home-shared.module.css";
import styles from "./check-band.module.css";

/** Dark sapphire band: heading on the left, ticked list on the right. */
export default function CheckBand({
  id,
  eyebrow,
  headingLead,
  headingAccent,
  headingTail,
  items,
}) {
  return (
    <section
      id={id}
      className={`${shared.wrap} ${shared.sec} ${styles.section}`}
    >
      <Reveal from="zoom" className={styles.band}>
        <div className={styles.head}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className={`${shared.h2} ${styles.title}`}>
            {headingLead} <span className={styles.it}>{headingAccent}</span>
            {headingTail ? ` ${headingTail}` : null}
          </h2>
        </div>

        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
