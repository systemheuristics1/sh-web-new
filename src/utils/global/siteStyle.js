// Site style overrides from the navbar "Style" panel.
// Every value is a CSS variable from variables.css. The panel overrides
// individual variables on <html>; only the ones changed are saved (in this
// browser's localStorage), so edits to variables.css still apply to the rest.

import { parseColor } from "../../components/ui/color-picker/colorUtils";

const STORAGE_KEY = "sh-site-style";

// Inline script for <head> (app/layout.jsx): puts the saved overrides on
// <html> before the first paint, so there is no flash of the default colours
export const SAVED_STYLE_SCRIPT = `try{var o=JSON.parse(localStorage.getItem(${JSON.stringify(
  STORAGE_KEY,
)})||"{}")||{};for(var k in o)document.documentElement.style.setProperty(k,o[k])}catch(e){}`;
const LEGACY_KEY = "sh-icon-style"; // first version of the panel

export const ICON_VARS = [
  { cssVar: "--icon-bg", label: "Icon background" },
  { cssVar: "--icon-color", label: "Icon & text colour" },
  { cssVar: "--icon-border-color", label: "Border colour" },
];

export const BORDER_WIDTH_VAR = "--icon-border-width";

// Icon looks, one click each. "Transparent" matches variables.css.
export const ICON_PRESETS = [
  {
    label: "Transparent",
    values: {
      "--icon-bg": "#ffffff",
      "--icon-color": "#00213a",
      "--icon-border-color": "#00213a",
      "--icon-border-width": "1px",
    },
  },
  {
    label: "Blue",
    values: {
      "--icon-bg": "#00b3ff",
      "--icon-color": "#00213a",
      "--icon-border-color": "#00b3ff",
      "--icon-border-width": "1px",
    },
  },
  {
    label: "Yellow",
    values: {
      "--icon-bg": "#f2b705",
      "--icon-color": "#00213a",
      "--icon-border-color": "#f2b705",
      "--icon-border-width": "1px",
    },
  },
];

export const BUTTON_VARS = [
  { cssVar: "--btn-bg", label: "Background" },
  { cssVar: "--btn-color", label: "Text & arrow" },
  { cssVar: "--btn-border-color", label: "Border" },
  { cssVar: "--btn-hover-bg", label: "Hover background" },
  { cssVar: "--btn-hover-color", label: "Hover text & arrow" },
  { cssVar: "--btn-hover-border-color", label: "Hover border" },
];

export const BUTTON_WIDTH_VAR = "--btn-border-width";

// var(--color-primary) keeps a preset in step with the theme colours.
// "Primary" matches variables.css.
export const BUTTON_PRESETS = [
  {
    label: "Primary",
    values: {
      "--btn-bg": "var(--color-primary)",
      "--btn-color": "#ffffff",
      "--btn-border-color": "var(--color-primary)",
      "--btn-hover-bg": "rgba(0, 0, 0, 0)",
      "--btn-hover-color": "var(--color-primary)",
      "--btn-hover-border-color": "var(--color-primary)",
      "--btn-border-width": "1.5px",
    },
  },
  {
    label: "Navy",
    values: {
      "--btn-bg": "#00213a",
      "--btn-color": "#ffffff",
      "--btn-border-color": "#00213a",
      "--btn-hover-bg": "rgba(0, 0, 0, 0)",
      "--btn-hover-color": "#00213a",
      "--btn-hover-border-color": "#00213a",
      "--btn-border-width": "1.5px",
    },
  },
  {
    label: "Outline",
    values: {
      "--btn-bg": "rgba(0, 0, 0, 0)",
      "--btn-color": "var(--color-primary)",
      "--btn-border-color": "var(--color-primary)",
      "--btn-hover-bg": "var(--color-primary)",
      "--btn-hover-color": "#ffffff",
      "--btn-hover-border-color": "var(--color-primary)",
      "--btn-border-width": "1.5px",
    },
  },
];

export const THEME_VARS = [
  { cssVar: "--color-primary", label: "Primary" },
  { cssVar: "--color-primary-hover", label: "Primary hover" },
  { cssVar: "--color-primary-light", label: "Primary light" },
  { cssVar: "--color-primary-light-hover", label: "Primary light hover" },
];

// "Yellow" matches variables.css (the default theme)
export const THEME_PRESETS = [
  {
    label: "Yellow",
    values: {
      "--color-primary": "#f2b705",
      "--color-primary-hover": "#d9a300",
      "--color-primary-light": "#fff4cc",
      "--color-primary-light-hover": "#ffe89a",
    },
  },
  {
    label: "Blue",
    values: {
      "--color-primary": "#00b3ff",
      "--color-primary-hover": "#0092d0",
      "--color-primary-light": "#daedff",
      "--color-primary-light-hover": "#b3d9ff",
    },
  },
];

export const CURSOR_VARS = [
  { cssVar: "--cursor-color", label: "Pointer" },
  // Splash animation is turned off in App.jsx; restore this row with it
  // { cssVar: "--splash-color", label: "Splash trail" },
];

// "Theme" follows the theme colours; the others are fixed.
// (With the splash animation back on, add "--splash-color" to each preset.)
export const CURSOR_PRESETS = [
  {
    label: "Theme",
    values: {
      "--cursor-color": "var(--color-primary)",
    },
  },
  {
    label: "Yellow",
    values: { "--cursor-color": "#f2b705" },
  },
  {
    label: "Blue",
    values: { "--cursor-color": "#00b3ff" },
  },
];

export const HOVER_VARS = [
  { cssVar: "--hover-border-color", label: "Hover border" },
];

// "Blue" matches variables.css: the fixed blue, whatever the theme
export const HOVER_PRESETS = [
  { label: "Blue", values: { "--hover-border-color": "var(--color-blue)" } },
  { label: "Theme", values: { "--hover-border-color": "var(--color-primary)" } },
  { label: "Navy", values: { "--hover-border-color": "#00213a" } },
];

// Home hero background: each layer is 1 (shown) or 0 (hidden). --hero-spot
// lights the grid up around the mouse; --hero-follow makes the soft lights
// drift toward it; --hero-network shows the connected-systems network;
// --hero-reveal shows it faintly and lights each side up on hover;
// --hero-orbit shows rings with dots travelling round the headline;
// --hero-mesh shows a slowly shifting gradient mesh;
// --hero-globe shows a turning wireframe globe;
// --hero-drift shows floating dots that open into tool logos on hover.
// "Hover network" matches variables.css.
export const HERO_BG_VARS = [
  "--hero-grid",
  "--hero-spot",
  "--hero-lights",
  "--hero-follow",
  "--hero-network",
  "--hero-reveal",
  "--hero-orbit",
  "--hero-mesh",
  "--hero-globe",
  "--hero-drift",
];

const heroBg = (grid, spot, lights, follow, network = 0, reveal = 0, orbit = 0, mesh = 0, globe = 0, drift = 0) => ({
  "--hero-grid": String(grid),
  "--hero-spot": String(spot),
  "--hero-lights": String(lights),
  "--hero-follow": String(follow),
  "--hero-network": String(network),
  "--hero-reveal": String(reveal),
  "--hero-orbit": String(orbit),
  "--hero-mesh": String(mesh),
  "--hero-globe": String(globe),
  "--hero-drift": String(drift),
});

export const HERO_BG_PRESETS = [
  { label: "Floating dots", values: heroBg(0, 0, 0, 1, 0, 0, 0, 0, 0, 1) },
  { label: "Globe", values: heroBg(0, 0, 0, 1, 0, 0, 0, 0, 1) },
  { label: "Globe + mesh", values: heroBg(0, 0, 0, 1, 0, 0, 0, 1, 1) },
  { label: "Gradient mesh", values: heroBg(0, 0, 0, 1, 0, 0, 0, 1) },
  { label: "Mesh + orbit", values: heroBg(0, 0, 0, 1, 0, 0, 1, 1) },
  { label: "Orbit rings", values: heroBg(0, 0, 0, 1, 0, 0, 1) },
  { label: "Hover network", values: heroBg(0, 0, 0, 1, 0, 1) },
  { label: "Network", values: heroBg(0, 0, 1, 1, 1) },
  { label: "Mouse lights", values: heroBg(0, 0, 1, 1) },
  { label: "Soft lights", values: heroBg(0, 0, 1, 0) },
  { label: "Interactive", values: heroBg(1, 1, 0, 0) },
  { label: "Grid", values: heroBg(1, 0, 0, 0) },
  { label: "Grid + lights", values: heroBg(1, 0, 1, 0) },
  { label: "All", values: heroBg(1, 1, 1, 1, 1) },
  { label: "Off", values: heroBg(0, 0, 0, 0) },
];

const root = () => document.documentElement;

function readStore() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
  } catch {
    return {};
  }
}

function writeStore(overrides) {
  try {
    if (Object.keys(overrides).length) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    /* storage unavailable: changes still apply for this visit */
  }
}

/** Current (computed) values, overrides included */
export function readValues(cssVars) {
  const cs = getComputedStyle(root());
  return Object.fromEntries(
    cssVars.map((v) => [v, cs.getPropertyValue(v).trim()]),
  );
}

/**
 * The hand-drawn underline under highlighted heading words is an SVG in a
 * URL, which can't read CSS variables, so it is rebuilt here in the current
 * primary colour and handed to CSS as --accent-underline.
 */
export function syncAccentUnderline() {
  const primary =
    getComputedStyle(root()).getPropertyValue("--color-primary").trim() ||
    "#00b3ff";
  const svg =
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 14' preserveAspectRatio='none'>" +
    `<path d='M3 9.6C48 3.4 118 1.6 196 4.6c2.6.1 2.9 3 .4 3.3C128 5.6 62 7.4 5.2 12.6 1.4 13 .2 10.1 3 9.6Z' fill='${primary}'/>` +
    `<path d='M30 12.8c40-3 92-4.4 150-3.2 1.6 0 1.7 1.7.1 1.8-56-.4-106 .9-149.6 3-1.9.1-2.3-1.4-.5-1.6Z' fill='${primary}' opacity='.55'/>` +
    "</svg>";
  root().style.setProperty(
    "--accent-underline",
    `url("data:image/svg+xml,${encodeURIComponent(svg)}")`,
  );
}

/* ---- Cursor ----
   The cursor is a PNG, which CSS can't recolour. The PNGs in /cursor/ are
   drawn in CURSOR_PNG_COLOR; for any other colour the blue originals in
   /cursor/base/ (pure blue, lightened towards white) are redrawn on a canvas
   in the new colour and handed to CSS as --cursor / --hover-cursor. */
// Off: the site uses the simple browser cursor (see variables.css), so the
// colour option is hidden in the panel and saved cursor colours are ignored.
export const CUSTOM_CURSOR = false;
const CURSOR_PNG_COLOR = { r: 242, g: 183, b: 5, a: 1 };
const CURSOR_IMAGES = [
  { cssVar: "--cursor", src: "/images/pages/cursor/base/cursor.png" },
  { cssVar: "--hover-cursor", src: "/images/pages/cursor/base/cursor-hover.png" },
];
const CURSOR_HOTSPOT = "8 8";
const imageCache = {};
let cursorJob = 0;

function loadImage(src) {
  imageCache[src] ||= new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
  return imageCache[src];
}

function tintImage(img, { r, g, b, a }) {
  const canvas = document.createElement("canvas");
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(img, 0, 0);
  const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const px = data.data;
  for (let i = 0; i < px.length; i += 4) {
    const white = px[i] / 255; // red is 0 in the base blue, 255 at white
    px[i] = r + (255 - r) * white;
    px[i + 1] = g + (255 - g) * white;
    px[i + 2] = b + (255 - b) * white;
    px[i + 3] *= a;
  }
  ctx.putImageData(data, 0, 0);
  return canvas.toDataURL("image/png");
}

/** Point --cursor / --hover-cursor at images in the current --cursor-color */
export function syncCursor() {
  const job = ++cursorJob;
  const color = parseColor(
    getComputedStyle(root()).getPropertyValue("--cursor-color").trim(),
  );
  const isDefault =
    !CUSTOM_CURSOR ||
    !color ||
    ["r", "g", "b", "a"].every((k) => color[k] === CURSOR_PNG_COLOR[k]);

  if (isDefault) {
    CURSOR_IMAGES.forEach(({ cssVar }) => root().style.removeProperty(cssVar));
    return;
  }

  Promise.all(CURSOR_IMAGES.map(({ src }) => loadImage(src)))
    .then((imgs) => {
      if (job !== cursorJob) return; // a newer colour was picked meanwhile
      imgs.forEach((img, i) => {
        root().style.setProperty(
          CURSOR_IMAGES[i].cssVar,
          `url("${tintImage(img, color)}") ${CURSOR_HOTSPOT}, auto`,
        );
      });
    })
    .catch(() => {
      /* base images missing: keep the default cursor */
    });
}

// Values derived from others (underline, cursor images) are rebuilt when
// one of their inputs changes
function syncDerived(cssVars) {
  if (cssVars.includes("--color-primary")) syncAccentUnderline();
  if (cssVars.includes("--color-primary") || cssVars.includes("--cursor-color")) {
    syncCursor();
  }
}

/** Override several variables at once and save them */
export function setOverrides(values) {
  const overrides = readStore();
  Object.entries(values).forEach(([cssVar, value]) => {
    root().style.setProperty(cssVar, value);
    overrides[cssVar] = value;
  });
  writeStore(overrides);
  syncDerived(Object.keys(values));
}

/** Drop overrides so variables.css applies again */
export function clearOverrides(cssVars) {
  const overrides = readStore();
  cssVars.forEach((cssVar) => {
    root().style.removeProperty(cssVar);
    delete overrides[cssVar];
  });
  writeStore(overrides);
  syncDerived(cssVars);
}

/** Call once at startup, before the first render */
export function applySavedStyle() {
  if (typeof window === "undefined") return;

  // Carry over a style saved by the first version of the panel
  try {
    const legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || "null");
    if (legacy) {
      const map = {
        bg: "--icon-bg",
        color: "--icon-color",
        borderColor: "--icon-border-color",
      };
      const migrated = { ...readStore() };
      Object.entries(map).forEach(([k, v]) => {
        if (legacy[k]) migrated[v] = legacy[k];
      });
      if (legacy.borderWidth !== undefined) {
        migrated[BORDER_WIDTH_VAR] = `${legacy.borderWidth}px`;
      }
      writeStore(migrated);
      localStorage.removeItem(LEGACY_KEY);
    }
  } catch {
    /* ignore */
  }

  Object.entries(readStore()).forEach(([cssVar, value]) => {
    root().style.setProperty(cssVar, value);
  });
  syncAccentUnderline();
  syncCursor();
}
