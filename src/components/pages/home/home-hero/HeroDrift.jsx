import { useEffect, useRef, useState } from "react";
import { TOOLS } from "./heroTools";
import useNearestDot from "./useNearestDot";
import styles from "./hero-drift.module.css";

const CYCLE_MS = 500; // how long each tool shows on an open dot

/* Small repeatable random numbers, so the dots land in the same places on
   every visit (and on the server and in the browser alike) */
const seeded = (seed) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

/* Dots scattered over the two sides, clear of the text in the middle. Each
   wanders on its own slow loop (--dx / --dy reach, --dur length). */
const DOTS = (() => {
  const rand = seeded(7);
  return Array.from({ length: 18 }, (_, i) => {
    const left = i % 2 === 0;
    const x = left ? 6 + rand() * 20 : 74 + rand() * 20;
    return {
      id: String(i),
      x,
      y: 8 + rand() * 80,
      size: 6 + Math.round(rand() * 4),
      // blue, dark navy and warm yellow in turn
      tone: ["blue", "navy", "warm"][i % 3],
      dx: Math.round((rand() - 0.5) * 120),
      dy: Math.round((rand() - 0.5) * 90),
      dur: 14 + Math.round(rand() * 12),
      delay: -Math.round(rand() * 20),
      tool: i % TOOLS.length,
    };
  });
})();

/** One tool's logo, or its lettermark when there is no logo shape */
function ToolLogo({ tool }) {
  return tool.path ? (
    <svg viewBox="0 0 24 24" className={styles.logoSvg}>
      <path d={tool.path} />
    </svg>
  ) : (
    <span className={styles.letters}>{tool.text}</span>
  );
}

/** An open dot: runs through the tools, one every half second */
function ToolCycle({ start }) {
  const [index, setIndex] = useState(start);
  useEffect(() => {
    const timer = window.setInterval(
      () => setIndex((i) => (i + 1) % TOOLS.length),
      CYCLE_MS,
    );
    return () => window.clearInterval(timer);
  }, []);
  const tool = TOOLS[index];

  return (
    <span className={styles.open} style={{ "--brand": tool.color }}>
      <span className={styles.chip}>
        {/* keyed, so the zoom plays again for every tool */}
        <span key={tool.id} className={styles.logo}>
          <ToolLogo tool={tool} />
        </span>
      </span>
      <span key={`name-${tool.id}`} className={styles.name}>
        {tool.name}
      </span>
    </span>
  );
}

/**
 * Floating dots behind the hero: small blue, navy and yellow dots drifting
 * slowly on both sides, no rings. Bringing the mouse to one holds them all
 * still and opens it into a chip that runs through the tools the team works with
 * (HubSpot, GoHighLevel, Zapier…), each zooming in and out, one every half
 * second. Shown with --hero-drift (Style panel). Decoration only.
 */
export default function HeroDrift() {
  const layerRef = useRef(null);
  const active = useNearestDot(layerRef, {
    selector: "[data-id]",
    pointSelector: "[data-core]",
    near: 30,
  });

  return (
    <div
      ref={layerRef}
      className={`${styles.drift} ${active ? styles.paused : ""}`}
      aria-hidden="true"
    >
      {DOTS.map((dot) => (
        <span
          key={dot.id}
          data-id={dot.id}
          className={`${styles.dot} ${styles[dot.tone] || ""} ${
            active === dot.id ? styles.active : ""
          }`}
          style={{
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            "--size": `${dot.size}px`,
            "--dx": `${dot.dx}px`,
            "--dy": `${dot.dy}px`,
            "--dur": `${dot.dur}s`,
            "--delay": `${dot.delay}s`,
          }}
        >
          <span data-core className={styles.core} />
          {active === dot.id && <ToolCycle start={dot.tool} />}
        </span>
      ))}
    </div>
  );
}
