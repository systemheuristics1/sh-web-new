/* =========================
   Design tokens
========================= */

/* Loaded with next/font in app/layout.js */
export const fonts = {
  primary: 'var(--font-inter), Inter, system-ui, sans-serif',
  display: 'var(--font-jakarta), "Plus Jakarta Sans", Inter, sans-serif',
  serif: 'var(--font-instrument), "Instrument Serif", Georgia, serif',
};

export const fontSize = {
  xxs: "10px",
  xs: "12px",
  sm: "14px",
  md: "16px",
  mdLg: "18px",
  standard: "20px",
  lg: "24px",
  xl: "28px",
  xxl: "32px",
};

export const heading = {
  xs: "20px",
  sm: "26px",
  default: "32px",
  lg: "38px",
  xl: "48px",
  xxl: "58px",
  xxxl: "68px",
  xxxxl: "80px",
};

export const description = "16px";

export const fontWeight = {
  light: 400,
  regular: 500,
  medium: 600,
  bold: 700,
};

export const layout = {
  paddingCard: "16px 24px",
  paddingLayout: "32px 64px",
  radius: "8px",
  rounded: "100px",
  boxShadow: "0px 4px 6px rgba(0, 0, 0, 0.1)",
};

/* Theme 11C — Sapphire & Saffron (light). Mirrors the CSS variables in
   globals.css; use these only where JS needs a value (e.g. Ant Design). */
export const colors = {
  bg: "#F7F5F0",
  surface: "#FFFFFF",
  tint: "#EDEFF4",
  border: "#DEDCD4",
  text: "#0B1B2E",
  muted: "#5A6577",
  primary: "#13294B",
  primaryHover: "#0B1B2E",
  onPrimary: "#FFFFFF",
  accent: "#F2B705",

  success: "#1E8E5A",
  warning: "#C77A0A",
  danger: "#C93A3A",
  info: "#2A6FD6",

  dark: "#0A1424",
};

/* Theme 11C — dark mode, applied via [data-theme="dark"] in globals.css */
export const darkColors = {
  bg: "#0A1424",
  surface: "#101D33",
  tint: "#172742",
  border: "rgba(242, 183, 5, 0.18)",
  text: "#F3F1EA",
  muted: "#A3A9BC",
  primary: "#F2B705",
  primaryHover: "#F7CA3A",
  onPrimary: "#0A1424",
  accent: "#F7CA3A",
};

export const primaryScale = {
  50: "#F3F4F6",
  100: "#E3E5E9",
  200: "#C2C7D0",
  300: "#97A1B0",
  400: "#637288",
  500: "#344764",
  600: "#13294B",
  700: "#0F213C",
  800: "#0B192D",
  900: "#081120",
};

export const cursor = {
  default: 'url("/images/pages/cursor/cursor.png") 8 8, auto',
  hover: 'url("/images/pages/cursor/cursor-hover.png") 8 8, auto',
};

/** Apply once on :root / <html> — do not redeclare in components.
 *  Colour variables are defined in globals.css (:root + [data-theme="dark"]). */
export const cssVariables = {
  "--font-family-primary": fonts.primary,
  "--font-display": fonts.display,
  "--font-serif": fonts.serif,
  "--font-size-xxs": fontSize.xxs,
  "--font-size-xs": fontSize.xs,
  "--font-size-sm": fontSize.sm,
  "--font-size-md": fontSize.md,
  "--font-size-md-lg": fontSize.mdLg,
  "--font-size-standard": fontSize.standard,
  "--font-size-lg": fontSize.lg,
  "--font-size-xl": fontSize.xl,
  "--font-size-2xl": fontSize.xxl,
  "--heading-xs": heading.xs,
  "--heading-sm": heading.sm,
  "--heading": heading.default,
  "--heading-lg": heading.lg,
  "--heading-xl": heading.xl,
  "--heading-2xl": heading.xxl,
  "--heading-3xl": heading.xxxl,
  "--heading-4xl": heading.xxxxl,
  "--font-weight-light": String(fontWeight.light),
  "--font-weight-regular": String(fontWeight.regular),
  "--font-weight-medium": String(fontWeight.medium),
  "--font-weight-bold": String(fontWeight.bold),
  "--radius": layout.radius,
  "--rounded": layout.rounded,
  "--padding-card": layout.paddingCard,
  "--padding-layout": layout.paddingLayout,
  "--box-shadow": layout.boxShadow,
};
