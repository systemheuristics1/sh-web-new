"use client";

import { useEffect, useRef } from "react";
import styles from "./reveal.module.css";

const DELAYS = { 2: styles.d2, 3: styles.d3, 4: styles.d4 };
const FROM = { left: styles.fromLeft, right: styles.fromRight };

/**
 * Fades its content in once as it enters the viewport: up by default, or
 * sliding in sideways with from="left" / from="right".
 * Content is visible without JS and when the user prefers reduced motion.
 */
export default function Reveal({
  as: Tag = "div",
  delay = 1,
  from = "up",
  className = "",
  children,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    el.classList.add(styles.pending);
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.classList.add(styles.in);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);

    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`${DELAYS[delay] || ""} ${FROM[from] || ""} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
