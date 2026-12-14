import Link from "next/link";
import Reveal from "@/components/ui/reveal/Reveal";
import shared from "@/components/website/home/home-shared.module.css";
import styles from "./explore-other.module.css";

/** Strip of pill links to sibling pages ({ href, title }). */
export default function ExploreOther({ label, items }) {
  if (!items.length) return null;

  return (
    <section className={`${shared.wrap} ${styles.section}`}>
      <Reveal className={styles.strip}>
        <p className={styles.label}>{label}</p>
        <ul className={styles.links}>
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>
                <span>{item.title}</span>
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
      </Reveal>
    </section>
  );
}
