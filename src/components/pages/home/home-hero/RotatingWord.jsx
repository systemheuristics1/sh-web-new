import { useEffect, useState } from "react";
import styles from "../../../ui/swap-text/swap-text.module.css";

const INTERVAL_MS = 2800;

/** Splits a word into letter spans; --i drives each letter's stagger delay. */
function Letters({ word, className }) {
  return (
    <span className={className}>
      {Array.from(`${word}.`).map((ch, i) => (
        <span key={i} className={styles.ch} style={{ "--i": i }}>
          {ch === " " ? " " : ch}
        </span>
      ))}
    </span>
  );
}

/**
 * Cycles through words letter by letter: the old word's letters lift and blur
 * away one after another while the new word's letters rise in with a slight
 * 3D flip. Keyed spans restart the CSS animations on every change.
 */
export default function RotatingWord({ words, className = "" }) {
  // step counts every change; the word shown is step % count
  const [step, setStep] = useState(0);
  const count = words.length;
  const index = step % count;
  const previous = step > 0 ? (step - 1) % count : null;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const timer = setInterval(() => setStep((s) => s + 1), INTERVAL_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <span className={`${styles.rot} ${className}`}>
      {previous !== null && (
        <Letters
          key={`out-${step}`}
          word={words[previous]}
          className={styles.out}
        />
      )}
      <Letters key={`in-${step}`} word={words[index]} className={styles.in} />
    </span>
  );
}
