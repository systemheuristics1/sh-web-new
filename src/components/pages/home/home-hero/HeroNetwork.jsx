import styles from "./hero-network.module.css";
import { ICONS } from "./heroIcons";

/* Each side: a neat column of four evenly spaced icons. Every icon links
   into one hub, and the hub links on toward the headline, like a fan.
   Coordinates are for the left side (viewBox 400 × 640, the hero's centre is
   off the right edge); the right side mirrors them with its own icons. */
const COLUMN_X = 96;
const ROWS = [110, 250, 390, 530];
const HUB = { x: 300, y: 320 };
const EXIT = { x: 420, y: 320 };

const SIDES = {
  left: ["database", "cloud", "users", "mail"],
  right: ["calendar", "chart", "cog", "file"],
};

const W = 400;

/** Smooth S-curve between two points */
const curve = (p, q) => {
  const mx = (p.x + q.x) / 2;
  return `M${p.x} ${p.y} C${mx} ${p.y}, ${mx} ${q.y}, ${q.x} ${q.y}`;
};

function Side({ side }) {
  // Right side: mirror horizontally so its links also point to the centre
  const fx = (x) => (side === "right" ? W - x : x);
  const nodes = SIDES[side].map((icon, i) => ({
    icon,
    x: fx(COLUMN_X),
    y: ROWS[i],
  }));
  const hub = { x: fx(HUB.x), y: HUB.y };
  const exit = { x: fx(EXIT.x), y: EXIT.y };

  // Icon → hub for each row (pulses run top to bottom, one after another),
  // then hub → headline
  const links = [
    ...nodes.map((n, i) => ({ d: curve(n, hub), delay: i * 0.6 })),
    { d: curve(hub, exit), delay: nodes.length * 0.6 },
  ];

  return (
    <svg
      className={`${styles.side} ${side === "right" ? styles.right : styles.left}`}
      viewBox={`0 0 ${W} 640`}
      fill="none"
    >
      {/* Spine joining the column */}
      <path
        className={styles.spine}
        d={`M${nodes[0].x} ${nodes[0].y} V${nodes[nodes.length - 1].y}`}
      />

      {links.map((link) => (
        <g key={link.d}>
          <path className={styles.link} d={link.d} />
          <path
            className={styles.pulse}
            d={link.d}
            pathLength="100"
            style={{ animationDelay: `${link.delay}s` }}
          />
        </g>
      ))}

      <circle className={styles.hubRing} cx={hub.x} cy={hub.y} r="11" />
      <circle className={styles.dot} cx={hub.x} cy={hub.y} r="5" />

      {nodes.map((n, i) => (
        <g key={n.icon} className={styles.node} style={{ "--i": i }}>
          <circle className={styles.ring} cx={n.x} cy={n.y} r="27" />
          <circle className={styles.nodeBg} cx={n.x} cy={n.y} r="27" />
          <g
            transform={`translate(${n.x - 12} ${n.y - 12})`}
            className={styles.icon}
          >
            {ICONS[n.icon]}
          </g>
        </g>
      ))}
    </svg>
  );
}

/**
 * "Connected systems" behind the hero: on each side, icons for everyday
 * software (database, CRM, email, cloud…) joined by faint lines, with soft
 * pulses of light running along them toward the headline. Decoration only.
 *  - --hero-network: always shown
 *  - --hero-reveal: "Hover network": faint until the mouse comes near a side,
 *    which then lights up (left: blue, right: warm yellow)
 */
export default function HeroNetwork() {
  return (
    <div className={styles.network} aria-hidden="true">
      {/* Hover network: a glow behind each side as the mouse comes near */}
      <span className={`${styles.glow} ${styles.glowLeft}`} />
      <span className={`${styles.glow} ${styles.glowRight}`} />
      <Side side="left" />
      <Side side="right" />
    </div>
  );
}
