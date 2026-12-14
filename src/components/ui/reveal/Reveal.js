"use client";

import { useEffect, useRef } from "react";
import styles from "./reveal.module.css";

const DELAYS = { 2: styles.d2, 3: styles.d3, 4: styles.d4 };
const FROM = {
  left: styles.fromLeft,
  right: styles.fromRight,
  zoom: styles.zoom,
};

/**
 * Animates its content in once as it enters the viewport.
 *  - from: "up" (default, rise + unblur), "left" / "right" (slide in),
 *          "zoom" (scale up, for big blocks and photos)
 *  - stagger: animate the direct children one after another instead of
 *             the wrapper (for section headings: eyebrow, title, text)
 * Content is visible without JS and when the user prefers reduced motion.
 */
export default function Reveal({
  as: Tag = "div",
  delay = 1,
  from = "up",
  stagger = false,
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

    let timer;
    if (stagger) {
      Array.from(el.children).forEach((child, i) => {
        child.style.setProperty("--reveal-i", i);
      });
    }

    el.classList.add(styles.pending);
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        el.classList.add(styles.in);
        io.disconnect();

        // Staggered children: hand their transitions back once they land
        if (stagger) {
          const total = 1100 + el.children.length * 110;
          timer = window.setTimeout(() => {
            el.classList.remove(styles.pending, styles.in);
          }, total);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [stagger]);

  const motion = stagger ? styles.stagger : FROM[from] || "";

  return (
    <Tag
      ref={ref}
      className={`${DELAYS[delay] || ""} ${motion} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
