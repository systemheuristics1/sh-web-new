"use client";

import { useEffect, useRef } from "react";
import styles from "./home-how-it-works.module.css";

/**
 * Timeline wrapper: draws a line from the first step circle to the last and
 * fills it in saffron as the section scrolls up the screen. Each circle turns
 * saffron once the fill reaches it. Only animates while on screen.
 */
export default function HowTimeline({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let cur = 0;
    let raf = 0;
    let visible = false;

    const frame = () => {
      raf = 0;
      const nums = el.querySelectorAll(`.${styles.num}`);
      if (nums.length < 2) return;

      const centre = (n) =>
        n.parentNode.offsetTop + n.offsetTop + n.offsetHeight / 2;
      const top = centre(nums[0]);
      const height = Math.max(centre(nums[nums.length - 1]) - top, 1);
      el.style.setProperty("--lt", `${top}px`);
      el.style.setProperty("--lh", `${height}px`);

      const rect = el.getBoundingClientRect();
      const target = Math.min(
        1,
        Math.max(0, (window.innerHeight * 0.72 - (rect.top + top)) / height),
      );
      cur = reduce ? target : cur + (target - cur) * 0.08;
      if (Math.abs(target - cur) < 0.0005) cur = target;
      el.style.setProperty("--p", cur.toFixed(4));

      nums.forEach((n) => {
        const reached = (centre(n) - top) / height <= cur + 0.001;
        n.classList.toggle(styles.reached, reached);
      });

      // Keep easing while on screen or until the fill settles.
      if (visible || cur !== target) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    io.observe(el);
    window.addEventListener("resize", start);
    start();

    return () => {
      io.disconnect();
      window.removeEventListener("resize", start);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ol ref={ref} className={styles.timeline}>
      {children}
    </ol>
  );
}
