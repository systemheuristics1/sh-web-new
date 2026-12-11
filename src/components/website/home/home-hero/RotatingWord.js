"use client";

import { useEffect, useState } from "react";

const INTERVAL_MS = 2500;

/** Cycles through words in place: current fades in, previous lifts out. */
export default function RotatingWord({ words, className = "" }) {
  const [index, setIndex] = useState(0);
  const count = words.length;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, INTERVAL_MS);
    return () => clearInterval(timer);
  }, [count]);

  return (
    <span className={className}>
      {words.map((word, k) => {
        const isCurrent = k === index;
        const isPrevious = k === (index + count - 1) % count;
        return (
          <span
            key={word}
            style={{
              opacity: isCurrent ? 1 : 0,
              transform: `translateY(${isCurrent ? "0" : isPrevious ? "-0.6em" : "0.6em"})`,
            }}
          >
            {word}.
          </span>
        );
      })}
    </span>
  );
}
