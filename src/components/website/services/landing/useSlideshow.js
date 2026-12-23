import { useEffect, useRef, useState } from "react";

// How long each slide stays up before moving on (ms); the same as the home
// "What we do" board
export const SLIDE_MS = 3600;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * A set of tabs that moves on by itself (Run card, In practice panel).
 * The active tab shows a line that fills over SLIDE_MS; when its animation
 * ends, call `next`. It pauses while the mouse or keyboard focus is on the
 * box, while the box is mostly off screen, and after the pause button.
 * Visitors who ask for reduced motion get plain tabs.
 *
 * Spread `boxProps` on the box, give each tab `tabRef(i)` and `onTabKey`.
 */
export default function useSlideshow(count) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  // Without IntersectionObserver (very old browsers) it just plays
  const [inView, setInView] = useState(
    () => typeof window !== "undefined" && !("IntersectionObserver" in window),
  );
  const [stopped, setStopped] = useState(prefersReducedMotion);
  const boxRef = useRef(null);
  const tabRefs = useRef([]);

  // Only play while at least a third of the box is on screen
  useEffect(() => {
    const box = boxRef.current;
    if (!box || !("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 },
    );
    io.observe(box);
    return () => io.disconnect();
  }, []);

  const playing = !stopped;

  // Arrow keys, Home and End move along the tabs (and select)
  const onTabKey = (event) => {
    const keys = {
      ArrowRight: (active + 1) % count,
      ArrowDown: (active + 1) % count,
      ArrowLeft: (active - 1 + count) % count,
      ArrowUp: (active - 1 + count) % count,
      Home: 0,
      End: count - 1,
    };
    if (!(event.key in keys)) return;
    event.preventDefault();
    setActive(keys[event.key]);
    tabRefs.current[keys[event.key]]?.focus();
  };

  return {
    active,
    setActive,
    next: () => setActive((i) => (i + 1) % count),
    playing,
    running: playing && inView && !hovered && !focused,
    toggle: () => setStopped((s) => !s),
    onTabKey,
    tabRef: (i) => (el) => {
      tabRefs.current[i] = el;
    },
    boxProps: {
      ref: boxRef,
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
      // Keyboard focus pauses it; a mouse click on a tab doesn't
      onFocus: (e) => {
        if (e.target.matches(":focus-visible")) setFocused(true);
      },
      onBlur: (e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      },
    },
  };
}
