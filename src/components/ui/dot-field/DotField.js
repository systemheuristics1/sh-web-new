"use client";

import { useEffect, useRef } from "react";
import styles from "./dot-field.module.css";

const GAP = 26;
const REACH = 150;
const NAVY = "19, 41, 75";
const NAVY_ALPHA = 0.08; // base grey dots: kept faint so they sit in the background
const SAFFRON = "242, 183, 5";

/* Stable pseudo-random value per grid point, so the pattern doesn't jump on resize. */
function hash(x, y) {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

/**
 * Site-wide dot field, fixed behind all content. A CSS dot grid shows until the
 * canvas takes over; the canvas adds scattered saffron dots that pulse, and dots
 * near the cursor turn saffron, grow and drift away from it.
 */
export default function DotField() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!wrap || !ctx) return undefined;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dots = [];
    let raf = 0;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          const r = hash(Math.round(x / GAP), Math.round(y / GAP));
          dots.push({ x, y, accent: r < 0.05, phase: r * 100 });
        }
      }
    };

    const draw = (now) => {
      ctx.clearRect(0, 0, width, height);
      for (const d of dots) {
        let x = d.x;
        let y = d.y;
        let radius = 1.2;
        let color = `rgba(${NAVY}, ${NAVY_ALPHA})`;

        if (d.accent) {
          const pulse = reduce ? 1 : 0.6 + 0.4 * Math.sin(now / 1400 + d.phase);
          radius = 1.4 + pulse * 0.6;
          color = `rgba(${SAFFRON}, ${0.45 + pulse * 0.4})`;
        }

        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < REACH) {
          const near = 1 - dist / REACH;
          if (dist > 0.01) {
            x += (dx / dist) * near * 6;
            y += (dy / dist) * near * 6;
          }
          radius += near * 1.6;
          color = `rgba(${SAFFRON}, ${0.35 + near * 0.6})`;
        }

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
    };

    // requestAnimationFrame already pauses while the tab is hidden
    const loop = (now) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      cancelAnimationFrame(raf);
      if (reduce) draw(0);
      else raf = requestAnimationFrame(loop);
    };

    // The canvas is fixed to the viewport, so client coordinates map directly
    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    resize();
    wrap.classList.add(styles.dotsLive);
    start();

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(0);
    });
    ro.observe(canvas);

    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={wrapRef} className={styles.dots} aria-hidden="true">
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}
