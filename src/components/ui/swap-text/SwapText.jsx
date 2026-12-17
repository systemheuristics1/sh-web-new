import { useState } from "react";
import styles from "./swap-text.module.css";

/** Splits text into letter spans; --i drives each letter's stagger delay.
    With `wrap`, letters are grouped by word so lines break between words. */
function Letters({ text, className, wrap }) {
  if (wrap) {
    let n = 0;
    return (
      <span className={className} aria-hidden="true">
        {text.split(/(\s+)/).map((part, w) =>
          /^\s+$/.test(part) ? (
            " "
          ) : (
            <span key={w} className={styles.word}>
              {Array.from(part).map((ch, i) => (
                <span key={i} className={styles.ch} style={{ "--i": n++ }}>
                  {ch}
                </span>
              ))}
            </span>
          ),
        )}
      </span>
    );
  }

  return (
    <span className={className} aria-hidden="true">
      {Array.from(text).map((ch, i) => (
        <span key={i} className={styles.ch} style={{ "--i": i }}>
          {ch === " " ? "\u00a0" : ch}
        </span>
      ))}
    </span>
  );
}

/**
 * Text that changes with the same letter animation as the hero's rotating
 * word: when `text` changes, the old letters lift and blur away while the
 * new ones flip up into place. The first text shows without animating.
 * Letters follow each other faster than in the hero (longer text), set by
 * --stagger-in / --stagger-out. Use align="end" in right-aligned text, and
 * `wrap` for text that may run over more than one line (a sentence, a list
 * point): it then fills the width and breaks between words.
 */
export default function SwapText({
  text,
  align = "start",
  wrap = false,
  className = "",
}) {
  const value = String(text ?? "");
  const [state, setState] = useState({ value, previous: null, step: 0 });
  if (state.value !== value) {
    setState({ value, previous: state.value, step: state.step + 1 });
  }

  if (state.step === 0) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span
      className={`${styles.rot} ${styles.swap} ${
        align === "end" ? styles.swapEnd : ""
      } ${wrap ? styles.swapWrap : ""} ${className}`}
      style={
        wrap
          ? { "--stagger-in": "9ms", "--stagger-out": "5ms" }
          : { "--stagger-in": "18ms", "--stagger-out": "10ms" }
      }
    >
      {/* Read once, as plain text, by screen readers */}
      <span className="sr-only">{value}</span>
      <Letters
        key={`out-${state.step}`}
        text={state.previous}
        className={styles.out}
        wrap={wrap}
      />
      <Letters
        key={`in-${state.step}`}
        text={value}
        className={styles.in}
        wrap={wrap}
      />
    </span>
  );
}
