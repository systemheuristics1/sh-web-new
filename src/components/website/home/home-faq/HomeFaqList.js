"use client";

import { useState } from "react";
// Same accordion look as the /faq page.
import styles from "@/components/website/faq/faq-browser/faq-browser.module.css";

/** Accordion list; the first answer starts open. */
export default function HomeFaqList({ items }) {
  const [open, setOpen] = useState(() => new Set([0]));

  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <ul className={styles.list}>
      {items.map((item, i) => {
        const isOpen = open.has(i);
        const id = `home-faq-${i}`;
        return (
          <li
            key={item.question}
            className={`${styles.qa} ${isOpen ? styles.open : ""}`}
          >
            <h3 className={styles.q}>
              <button
                type="button"
                id={`${id}-q`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a`}
                onClick={() => toggle(i)}
              >
                <span>{item.question}</span>
                <span className={styles.sign} aria-hidden="true" />
              </button>
            </h3>
            <div
              id={`${id}-a`}
              role="region"
              aria-labelledby={`${id}-q`}
              className={styles.panel}
              inert={!isOpen}
            >
              <div className={styles.panelInner}>
                <p className={styles.ans}>{item.answer}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
