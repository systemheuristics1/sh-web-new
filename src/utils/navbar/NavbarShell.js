"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./navbar.module.css";

const TOP_ZONE = 80; // always shown near the top of the page
const STEP = 4; // px of scroll that counts as a direction change

/**
 * Sticky header that hides while the page scrolls down and comes back as
 * soon as the visitor scrolls up. Stays visible while it has keyboard focus.
 */
export default function NavbarShell({ children }) {
  const ref = useRef(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      if (Math.abs(delta) < STEP) return;

      const focused = ref.current?.contains(document.activeElement);
      setHidden(delta > 0 && y > TOP_ZONE && !focused);
      lastY = y;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      ref={ref}
      className={`${styles.nav} ${hidden ? styles.hidden : ""}`}
      onFocus={() => setHidden(false)}
    >
      {children}
    </header>
  );
}
