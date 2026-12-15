import { useEffect, useRef, useState } from "react";
import { TOOLS } from "./heroTools";
import useNearestDot from "./useNearestDot";
import styles from "./hero-orbit.module.css";

/* Three flat rings around the headline (viewBox 1600 × 760, centre 800 × 380).
   Small coloured dots travel slowly along them; neighbouring rings turn
   opposite ways. Each dot stands for a tool (heroTools.js): with the mouse
   on it, it opens into that tool's logo and name. `at` is where along the
   ring (0…1) each dot starts. */
const VIEW = { w: 1600, h: 760 };
const CENTRE = { x: 800, y: 380 };

const RINGS = [
  {
    rx: 480,
    ry: 175,
    dur: 90,
    dots: [
      { tool: "hubspot", at: 0.08 },
      { tool: "stripe", at: 0.42 },
      { tool: "gmail", at: 0.7 },
    ],
  },
  {
    rx: 630,
    ry: 250,
    dur: 120,
    reverse: true,
    dots: [
      { tool: "gohighlevel", at: 0.02 },
      { tool: "zapier", at: 0.24 },
      { tool: "quickbooks", at: 0.46 },
      { tool: "whatsapp", at: 0.64 },
      { tool: "airtable", at: 0.84 },
    ],
  },
  {
    rx: 750,
    ry: 320,
    dur: 150,
    dots: [
      { tool: "zoho", at: 0.1 },
      { tool: "make", at: 0.27 },
      { tool: "shopify", at: 0.44 },
      { tool: "n8n", at: 0.6 },
      { tool: "googlesheets", at: 0.77 },
      { tool: "xero", at: 0.93 },
    ],
  },
];

const TOOL_BY_ID = Object.fromEntries(TOOLS.map((t) => [t.id, t]));

// Every dot with its ring; every third one is warm yellow, the rest blue
const DOTS = RINGS.flatMap((ring) => ring.dots.map((dot) => ({ ...dot, ring }))).map(
  (dot, i) => ({ ...dot, warm: i % 3 === 2 }),
);

/** Full ellipse as a path, starting at its left end and going clockwise */
const ellipsePath = ({ rx, ry }) => {
  const { x, y } = CENTRE;
  return `M${x - rx} ${y} a${rx} ${ry} 0 1 1 ${rx * 2} 0 a${rx} ${ry} 0 1 1 ${-rx * 2} 0`;
};

/** Point `at` (0…1) along that path, for the still version */
const pointOn = ({ rx, ry }, at) => {
  const t = Math.PI + at * Math.PI * 2;
  return { x: CENTRE.x + rx * Math.cos(t), y: CENTRE.y + ry * Math.sin(t) };
};

function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

/** Moves its children along a ring, or places them still with reduced motion */
function Traveller({ ring, at, still, children, ...rest }) {
  if (still) {
    const p = pointOn(ring, at);
    return (
      <g transform={`translate(${p.x} ${p.y})`} {...rest}>
        {children}
      </g>
    );
  }
  // Start part-way round (negative begin), and run backwards on reverse rings
  return (
    <g {...rest}>
      {children}
      <animateMotion
        path={ellipsePath(ring)}
        dur={`${ring.dur}s`}
        begin={`${-(ring.reverse ? 1 - at : at) * ring.dur}s`}
        repeatCount="indefinite"
        calcMode="linear"
        keyPoints={ring.reverse ? "1;0" : "0;1"}
        keyTimes="0;1"
      />
    </g>
  );
}

/** A dot that opens into a tool's logo and name */
function ToolDot({ tool, warm, active }) {
  const labelWidth = tool.name.length * 7.4 + 22;
  return (
    <g
      className={`${styles.tool} ${warm ? styles.warm : ""} ${
        active ? styles.active : ""
      }`}
      style={{ "--brand": tool.color }}
    >
      <circle className={styles.dot} r="5" />
      <g className={styles.chip}>
        <circle className={styles.chipBg} r="30" />
        {tool.path ? (
          <path
            className={styles.logo}
            d={tool.path}
            transform="translate(-12.6 -12.6) scale(1.05)"
          />
        ) : (
          <text className={styles.letters} dy="0.35em">
            {tool.text}
          </text>
        )}
      </g>
      <g className={styles.label}>
        <rect
          x={-labelWidth / 2}
          y="40"
          width={labelWidth}
          height="24"
          rx="12"
        />
        <text y="52" dy="0.35em">
          {tool.name}
        </text>
      </g>
    </g>
  );
}

/**
 * Orbit rings behind the hero: thin rings around the headline with small
 * coloured dots travelling slowly along them. Bringing the mouse to a dot
 * opens it into a tool the team works with (HubSpot, GoHighLevel, Zapier…)
 * and holds the orbit still until the mouse moves on. The dots fade out in
 * the middle so the text stays clear. Shown with --hero-orbit (Style panel).
 */
export default function HeroOrbit() {
  const still = useReducedMotion();
  const orbitRef = useRef(null);
  const moversRef = useRef(null);
  const active = useNearestDot(orbitRef, {
    selector: "[data-id]",
    pointSelector: "circle",
  });

  // Hold the orbit still while a dot is open
  useEffect(() => {
    const movers = moversRef.current;
    if (!movers || typeof movers.pauseAnimations !== "function") return;
    if (active) movers.pauseAnimations();
    else movers.unpauseAnimations();
  }, [active]);

  const svgProps = {
    viewBox: `0 0 ${VIEW.w} ${VIEW.h}`,
    preserveAspectRatio: "xMidYMid meet",
    fill: "none",
  };

  return (
    <div ref={orbitRef} className={styles.orbit} aria-hidden="true">
      <svg className={`${styles.svg} ${styles.rings}`} {...svgProps}>
        {RINGS.map((ring, r) => (
          <ellipse
            key={ring.rx}
            className={`${styles.ring} ${r === 1 ? styles.ringDashed : ""}`}
            cx={CENTRE.x}
            cy={CENTRE.y}
            rx={ring.rx}
            ry={ring.ry}
          />
        ))}
      </svg>

      {/* Separate layer so it can fade out fully behind the text */}
      <svg
        ref={moversRef}
        className={`${styles.svg} ${styles.travellers}`}
        {...svgProps}
      >
        {DOTS.map(({ tool, at, ring, warm }) => (
          <Traveller
            key={tool}
            ring={ring}
            at={at}
            still={still}
            data-id={tool}
          >
            <ToolDot
              tool={TOOL_BY_ID[tool]}
              warm={warm}
              active={active === tool}
            />
          </Traveller>
        ))}
      </svg>
    </div>
  );
}
