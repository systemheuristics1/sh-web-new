// Colour helpers for ColorPicker: parse HEX / rgb() / rgba(), convert
// between RGB and HSV, and format in the chosen mode.

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

/** "#fff", "#ffffff", "#ffffff80", "rgb(…)", "rgba(…)" → { r, g, b, a } or null */
export function parseColor(input) {
  if (!input) return null;
  const str = String(input).trim().toLowerCase();

  if (str === "transparent") return { r: 0, g: 0, b: 0, a: 0 };

  const hex = str.match(/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/);
  if (hex) {
    let h = hex[1];
    if (h.length <= 4) h = [...h].map((c) => c + c).join("");
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16),
      a: h.length === 8 ? +(parseInt(h.slice(6, 8), 16) / 255).toFixed(2) : 1,
    };
  }

  const fn = str.match(/^rgba?\(([^)]+)\)$/);
  if (fn) {
    const parts = fn[1].split(/[\s,/]+/).filter(Boolean);
    if (parts.length < 3) return null;
    const [r, g, b] = parts.slice(0, 3).map((p) =>
      p.endsWith("%") ? (parseFloat(p) / 100) * 255 : parseFloat(p),
    );
    let a = 1;
    if (parts[3] !== undefined) {
      a = parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
    }
    if ([r, g, b, a].some((n) => Number.isNaN(n))) return null;
    return {
      r: clamp(Math.round(r), 0, 255),
      g: clamp(Math.round(g), 0, 255),
      b: clamp(Math.round(b), 0, 255),
      a: clamp(+a.toFixed(2), 0, 1),
    };
  }

  return null;
}

export function rgbToHsv({ r, g, b, a = 1 }) {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  let h = 0;
  if (d) {
    if (max === rn) h = ((gn - bn) / d) % 6;
    else if (max === gn) h = (bn - rn) / d + 2;
    else h = (rn - gn) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s: max ? d / max : 0, v: max, a };
}

export function hsvToRgb({ h, s, v, a = 1 }) {
  const c = v * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = v - c;
  let rgb;
  if (h < 60) rgb = [c, x, 0];
  else if (h < 120) rgb = [x, c, 0];
  else if (h < 180) rgb = [0, c, x];
  else if (h < 240) rgb = [0, x, c];
  else if (h < 300) rgb = [x, 0, c];
  else rgb = [c, 0, x];
  const [r, g, b] = rgb.map((n) => Math.round((n + m) * 255));
  return { r, g, b, a };
}

const hex2 = (n) => n.toString(16).padStart(2, "0");

export function toHex({ r, g, b, a = 1 }) {
  const base = `#${hex2(r)}${hex2(g)}${hex2(b)}`;
  return a < 1 ? base + hex2(Math.round(a * 255)) : base;
}

/** Format for output: "hex" | "rgb" | "rgba" */
export function formatColor(rgba, mode) {
  const { r, g, b, a = 1 } = rgba;
  if (mode === "rgb") return `rgb(${r}, ${g}, ${b})`;
  if (mode === "rgba") return `rgba(${r}, ${g}, ${b}, ${+a.toFixed(2)})`;
  return toHex(rgba);
}

/** Best starting mode for a colour string */
export function detectMode(value) {
  const v = String(value || "").trim().toLowerCase();
  if (v.startsWith("rgba")) return "rgba";
  if (v.startsWith("rgb")) return "rgb";
  return "hex";
}
