"use client";

import { useEffect, useRef } from "react";

const MAX_TILT = 8; // degrees

/**
 * Tilts toward the pointer in 3D. Sets --rx / --ry (rotation) on the element
 * and toggles `activeClassName` while hovered;
 * the styling lives in the caller's CSS. Mouse/trackpad only, and off for
 * prefers-reduced-motion.
 */
export default function TiltCard({
  as: Tag = "div",
  className = "",
  activeClassName = "",
  max = MAX_TILT,
  children,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const canTilt = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    ).matches;
    if (!canTilt) return undefined;

    let raf = 0;
    let point = null;

    const apply = () => {
      raf = 0;
      if (!point) return;
      const rect = el.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (point.x - rect.left) / rect.width));
      const py = Math.min(1, Math.max(0, (point.y - rect.top) / rect.height));
      el.style.setProperty("--rx", `${((0.5 - py) * max).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${((px - 0.5) * max).toFixed(2)}deg`);
    };

    const onEnter = () => {
      if (activeClassName) el.classList.add(activeClassName);
    };
    const onMove = (e) => {
      point = { x: e.clientX, y: e.clientY };
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      point = null;
      cancelAnimationFrame(raf);
      raf = 0;
      if (activeClassName) el.classList.remove(activeClassName);
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [activeClassName, max]);

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
