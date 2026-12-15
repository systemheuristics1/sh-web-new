import { useEffect, useRef } from "react";
import { parseColor } from "../../../ui/color-picker/colorUtils";
import styles from "./hero-globe.module.css";

/* A few cities joined by arcs, as [latitude, longitude] */
const CITIES = {
  sanFrancisco: [37.8, -122.4],
  newYork: [40.7, -74],
  london: [51.5, -0.1],
  dubai: [25.2, 55.3],
  singapore: [1.35, 103.8],
  sydney: [-33.9, 151.2],
};

const ARCS = [
  ["sanFrancisco", "newYork"],
  ["newYork", "london"],
  ["london", "dubai"],
  ["dubai", "singapore"],
  ["singapore", "sydney"],
  ["london", "singapore"],
];

const DOTS = 700; // points spread evenly over the sphere
const SPIN = 0.07; // turn speed, radians per second
const TILT = 0.42; // tips the north pole toward the viewer

const rad = (d) => (d * Math.PI) / 180;

/** A CSS colour at the given opacity, as rgba() for the canvas */
const fade = (color, alpha) => {
  const c = parseColor(color) || { r: 0, g: 179, b: 255 };
  return `rgba(${c.r}, ${c.g}, ${c.b}, ${alpha})`;
};

const fromLatLon = ([lat, lon]) => {
  const a = rad(lat);
  const b = rad(lon);
  return [Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)];
};

/* Evenly spread points (Fibonacci sphere) */
const SPHERE = Array.from({ length: DOTS }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / DOTS;
  const r = Math.sqrt(1 - y * y);
  const t = i * Math.PI * (3 - Math.sqrt(5));
  return [Math.cos(t) * r, y, Math.sin(t) * r];
});

/* Lines of latitude and longitude, each as a list of points */
const GRID = [
  ...[-60, -30, 0, 30, 60].map((lat) =>
    Array.from({ length: 73 }, (_, i) => fromLatLon([lat, i * 5])),
  ),
  ...Array.from({ length: 12 }, (_, m) =>
    Array.from({ length: 37 }, (_, i) => fromLatLon([-90 + i * 5, m * 30])),
  ),
];

/* Points along the great circle between two cities, lifted off the surface
   in the middle */
const arcPoints = (from, to, steps = 48) => {
  const p = fromLatLon(CITIES[from]);
  const q = fromLatLon(CITIES[to]);
  const dot = Math.min(1, Math.max(-1, p[0] * q[0] + p[1] * q[1] + p[2] * q[2]));
  const omega = Math.acos(dot);
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const a = Math.sin((1 - t) * omega) / Math.sin(omega);
    const b = Math.sin(t * omega) / Math.sin(omega);
    const lift = 1 + 0.18 * Math.sin(Math.PI * t) * omega;
    return [0, 1, 2].map((k) => (a * p[k] + b * q[k]) * lift);
  });
};

const ARC_POINTS = ARCS.map(([a, b]) => arcPoints(a, b));
const CITY_POINTS = Object.values(CITIES).map(fromLatLon);

/**
 * Wireframe globe rising from the bottom of the hero: a dotted sphere with
 * faint lines of latitude and longitude, turning slowly, with arcs between a
 * few cities and small lights travelling along them. Drawn on a 2D canvas;
 * it only runs while the hero is on screen and the layer is switched on
 * (--hero-globe, Style panel), and stays still for reduced motion.
 */
export default function HeroGlobe() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.closest("section");
    if (!canvas || !section) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let frame = 0;
    let poll = 0;
    let visible = true;
    let last = 0;
    let spin = 0;
    let colors = { blue: "#00b3ff", navy: "#00213a", warm: "#f2b705" };

    const readColors = () => {
      const css = getComputedStyle(document.documentElement);
      colors = {
        blue: css.getPropertyValue("--color-blue").trim() || colors.blue,
        navy: css.getPropertyValue("--color-text").trim() || colors.navy,
        warm: colors.warm,
      };
    };

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = box.width;
      h = box.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Is the layer switched on? (opacity from --hero-globe)
    const switchedOn = () => Number(getComputedStyle(canvas).opacity) > 0.01;

    const draw = (time) => {
      const narrow = w < 700;
      const R = narrow ? Math.max(w * 0.62, 220) : Math.min(Math.max(w * 0.3, 320), 600);
      const cx = w / 2;
      const top = h * (narrow ? 0.72 : 0.5);
      const cy = top + R;

      // Mouse (--px / --py, -1…1) turns and tips it a little
      const css = getComputedStyle(section);
      const follow = Number(css.getPropertyValue("--hero-follow")) || 0;
      const px = (Number(css.getPropertyValue("--px")) || 0) * follow;
      const py = (Number(css.getPropertyValue("--py")) || 0) * follow;

      const yaw = spin + px * 0.35;
      const tilt = TILT + py * 0.08;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);

      // Rotate, then project straight on: [screen x, screen y, depth]
      const project = ([x, y, z]) => {
        const x1 = x * cosY + z * sinY;
        const z1 = -x * sinY + z * cosY;
        const y2 = y * cosT - z1 * sinT;
        const z2 = y * sinT + z1 * cosT;
        return [cx + x1 * R, cy - y2 * R, z2];
      };

      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = "round";

      // Soft blue halo around the rim
      const halo = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.18);
      halo.addColorStop(0, "rgba(0, 0, 0, 0)");
      halo.addColorStop(0.35, fade(colors.blue, 0.1));
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(cx - R * 1.2, cy - R * 1.2, R * 2.4, R * 2.4);

      // Grid lines: back half very faint, front half a little stronger
      const back = new Path2D();
      const front = new Path2D();
      GRID.forEach((line) => {
        let prev = project(line[0]);
        for (let i = 1; i < line.length; i += 1) {
          const p = project(line[i]);
          const path = prev[2] + p[2] > 0 ? front : back;
          path.moveTo(prev[0], prev[1]);
          path.lineTo(p[0], p[1]);
          prev = p;
        }
      });
      ctx.lineWidth = 1;
      ctx.strokeStyle = fade(colors.navy, 0.05);
      ctx.stroke(back);
      ctx.strokeStyle = fade(colors.navy, 0.13);
      ctx.stroke(front);

      // Dots, brighter toward the viewer (three steps, so few colour changes)
      const levels = [new Path2D(), new Path2D(), new Path2D()];
      SPHERE.forEach((pt) => {
        const [x, y, z] = project(pt);
        if (z < -0.2) return;
        const level = z > 0.55 ? 2 : z > 0.15 ? 1 : 0;
        const r = 0.9 + level * 0.45;
        levels[level].moveTo(x + r, y);
        levels[level].arc(x, y, r, 0, Math.PI * 2);
      });
      [0.18, 0.38, 0.7].forEach((alpha, i) => {
        ctx.fillStyle = fade(colors.blue, alpha);
        ctx.fill(levels[i]);
      });

      // Arcs between cities, each with a light running along it
      ARC_POINTS.forEach((points, a) => {
        const projected = points.map(project);
        ctx.beginPath();
        projected.forEach(([x, y, z], i) => {
          if (i === 0 || z < -0.05) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = fade(colors.blue, 0.45);
        ctx.stroke();

        const t = ((time / 1000) * 0.22 + a * 0.37) % 1;
        const head = Math.floor(t * (projected.length - 1));
        const tail = Math.max(0, head - 8);
        const seg = projected.slice(tail, head + 1).filter((p) => p[2] > -0.05);
        if (seg.length > 1) {
          ctx.beginPath();
          seg.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
          ctx.lineWidth = 2.4;
          ctx.strokeStyle = a % 2 ? colors.warm : colors.blue;
          ctx.shadowColor = ctx.strokeStyle;
          ctx.shadowBlur = 8;
          ctx.stroke();
          ctx.shadowBlur = 0;
        }
      });

      // City markers
      CITY_POINTS.forEach((pt, i) => {
        const [x, y, z] = project(pt);
        if (z < 0) return;
        ctx.beginPath();
        ctx.arc(x, y, 3.2, 0, Math.PI * 2);
        const tone = i % 2 ? colors.warm : colors.blue;
        ctx.fillStyle = tone;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.lineWidth = 1;
        ctx.strokeStyle = fade(tone, 0.45);
        ctx.stroke();
      });
    };

    // Look again in a second (switched off, or still for reduced motion)
    const later = () => {
      poll = window.setTimeout(() => {
        poll = 0;
        frame = requestAnimationFrame(tick);
      }, 1000);
    };

    const tick = (time) => {
      frame = 0;
      if (!visible) return;
      if (!switchedOn()) {
        last = 0;
        later();
        return;
      }
      const dt = last ? Math.min(time - last, 100) : 0;
      last = time;
      if (!still) spin += (dt / 1000) * SPIN;
      draw(time);
      if (still) later();
      else frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (!frame && !poll) frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(poll);
      frame = 0;
      poll = 0;
      last = 0;
    };
    const restart = () => {
      stop();
      start();
    };

    readColors();
    resize();
    const sizer = new ResizeObserver(() => {
      resize();
      readColors();
    });
    sizer.observe(canvas);

    // Only run while the hero is on screen and the tab is shown
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && !document.hidden;
      if (visible) restart();
      else stop();
    });
    seen.observe(section);
    const onVisibility = () => {
      visible = !document.hidden;
      if (visible) restart();
      else stop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      sizer.disconnect();
      seen.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.globe} aria-hidden="true" />;
}
