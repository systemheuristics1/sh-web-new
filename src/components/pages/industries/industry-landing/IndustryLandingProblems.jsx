import { useEffect, useRef, useState } from "react";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import { pad } from "../../services/landing/servicesUtils";
import styles from "./industry-landing.module.css";

/* "Sound familiar?" for an industry page: the industry's problems as
   paper notes, each with a light theme colour on its tape and folded corner.
   When they come into view they drop on one after another. (The service
   pages show their problems as cards instead.) */
export default function IndustryLandingProblems({ industry, copy }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSeen(true);
        io.disconnect();
      },
      { threshold: 0.25 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <section id="problems" className={`${shared.wrap} ${shared.sec}`}>
      <Reveal stagger className={`${shared.head} ${shared.headCenter}`}>
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <h2 className={shared.h2}>
          {copy.headingLead}{" "}
          <span className={shared.accent}>{copy.headingAccent}</span>
        </h2>
        <p className={`${shared.muted} ${styles.notesLead}`}>{copy.note}</p>
      </Reveal>

      <ul
        ref={ref}
        className={`${styles.notes} ${seen ? styles.notesSeen : ""}`}
      >
        {industry.problems.map((item, i) => (
          <li key={item.title} className={styles.note} style={{ "--i": i }}>
            <span className={styles.noteTape} aria-hidden="true" />
            <span className={styles.noteNum} aria-hidden="true">
              {pad(i + 1)}
            </span>
            <h3 className={styles.noteTitle}>{item.title}</h3>
            <p className={styles.noteText}>{item.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
