import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight, ChevronDown, Palette, RotateCcw, X } from "lucide-react";
import ColorPicker from "../../color-picker/ColorPicker";
import {
  BORDER_WIDTH_VAR,
  BUTTON_PRESETS,
  BUTTON_VARS,
  BUTTON_WIDTH_VAR,
  CURSOR_PRESETS,
  CURSOR_VARS,
  CUSTOM_CURSOR,
  HERO_BG_PRESETS,
  HERO_BG_VARS,
  HOVER_PRESETS,
  HOVER_VARS,
  ICON_PRESETS,
  ICON_VARS,
  THEME_PRESETS,
  THEME_VARS,
  clearOverrides,
  readValues,
  setOverrides,
} from "../../../../utils/global/siteStyle";
import styles from "./style-panel.module.css";

const PANEL_WIDTH = 340;

/* One entry per panel section. Each gets presets, an optional preview, its
   colour rows, an optional border-width slider and its own Reset. */
const SECTIONS = [
  {
    id: "hero",
    title: "Hero background",
    presets: HERO_BG_PRESETS,
    dotVars: [],
    rows: [],
    vars: HERO_BG_VARS, // switched by the presets only
    preview: "hero",
  },
  {
    id: "icons",
    title: "Icons",
    presets: ICON_PRESETS,
    dotVars: ["--icon-bg", "--icon-color", "--icon-border-color"],
    rows: ICON_VARS,
    widthVar: BORDER_WIDTH_VAR,
    preview: "icons",
  },
  {
    id: "buttons",
    title: "Buttons",
    presets: BUTTON_PRESETS,
    dotVars: ["--btn-bg", "--btn-color", "--btn-hover-bg"],
    rows: BUTTON_VARS,
    widthVar: BUTTON_WIDTH_VAR,
    preview: "buttons",
  },
  {
    id: "theme",
    title: "Theme colours",
    presets: THEME_PRESETS,
    dotVars: THEME_VARS.map((v) => v.cssVar),
    rows: THEME_VARS,
  },
  CUSTOM_CURSOR && {
    id: "cursor",
    title: "Cursor",
    presets: CURSOR_PRESETS,
    dotVars: CURSOR_VARS.map((v) => v.cssVar),
    rows: CURSOR_VARS,
    preview: "cursor",
  },
  {
    id: "hover",
    title: "Hover borders",
    presets: HOVER_PRESETS,
    dotVars: ["--hover-border-color"],
    rows: HOVER_VARS,
    preview: "hover",
  },
].filter(Boolean);

const SECTION_VARS = (section) => [
  ...section.rows.map((r) => r.cssVar),
  ...(section.vars || []),
  ...(section.widthVar ? [section.widthVar] : []),
];

// Everything the panel shows, plus colours used for swatches
const SWATCH_VARS = [
  "--color-text",
  "--color-light",
  "--color-dark",
  "--color-blue",
];
const ALL_VARS = [...SECTIONS.flatMap(SECTION_VARS), ...SWATCH_VARS];

const same = (a = "", b = "") =>
  a.trim().toLowerCase() === b.trim().toLowerCase();

/** Preset values may be var(--x): resolve them against the current values */
const resolve = (value, values) => {
  const m = /^var\((--[\w-]+)\)$/.exec(value.trim());
  return m ? values[m[1]] || "" : value;
};

function buildSwatches(values) {
  return [
    { label: "White", value: "#ffffff" },
    { label: "Text navy", value: values["--color-text"] },
    { label: "Primary", value: values["--color-primary"] },
    { label: "Primary hover", value: values["--color-primary-hover"] },
    { label: "Primary light", value: values["--color-primary-light"] },
    { label: "Yellow", value: "#f2b705" },
    { label: "Blue (fixed)", value: values["--color-blue"] },
    { label: "Royal blue", value: "#3e6fd8" },
    { label: "Page background", value: values["--color-light"] },
    { label: "Dark", value: values["--color-dark"] },
    { label: "Transparent", value: "rgba(0, 0, 0, 0)" },
  ].filter(
    (s, i, list) =>
      s.value && list.findIndex((o) => same(o.value, s.value)) === i,
  );
}

/**
 * Navbar button + floating panel to restyle, live:
 *  - Hero background: the animated background behind the home hero
 *  - Icons: every icon tile on the home page
 *  - Buttons: every pill button, normal and hover colours
 *  - Theme colours: the four --color-primary* variables, site-wide
 *  - Cursor: pointer colour (splash-trail colour returns with the animation)
 *  - Hover borders: the border cards get on hover
 * Values are CSS variables from variables.css; changes are saved in this browser.
 */
export default function StylePanel() {
  const buttonRef = useRef(null);
  const panelRef = useRef(null);

  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 80, right: 16, width: PANEL_WIDTH });
  const [values, setValues] = useState({});
  const [expanded, setExpanded] = useState(null);
  const [pickerKey, setPickerKey] = useState(0);

  const toggle = () => {
    if (!open) {
      const rect = buttonRef.current.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      const width = Math.min(PANEL_WIDTH, vw - 24);
      const right = Math.max(12, vw - rect.right);
      setPos({
        top: rect.bottom + 12,
        right: Math.max(12, Math.min(right, vw - width - 12)),
        width,
      });
      setValues(readValues(ALL_VARS));
    }
    setOpen((v) => !v);
  };

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (panelRef.current?.contains(e.target)) return;
      if (buttonRef.current?.contains(e.target)) return;
      setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Theme colours feed other values (var(--color-primary)), so re-read all
  const refresh = () => {
    setValues(readValues(ALL_VARS));
    setPickerKey((k) => k + 1);
  };

  const update = (cssVar, value) => {
    setOverrides({ [cssVar]: value });
    if (cssVar.startsWith("--color-")) setValues(readValues(ALL_VARS));
    else setValues((prev) => ({ ...prev, [cssVar]: value }));
  };

  const applyPreset = (preset) => {
    setOverrides(preset.values);
    refresh();
  };

  const reset = (section) => {
    clearOverrides(SECTION_VARS(section));
    refresh();
  };

  const swatches = buildSwatches(values);

  const renderPresets = (section) => (
    <div
      className={`${styles.presets} ${section.presets.length === 3 ? styles.presets3 : ""}`}
    >
      {section.presets.map((preset) => {
        const active = Object.entries(preset.values).every(([cssVar, v]) =>
          same(values[cssVar], resolve(v, values)),
        );
        return (
          <button
            key={preset.label}
            type="button"
            className={`${styles.preset} ${active ? styles.presetOn : ""}`}
            aria-pressed={active}
            onClick={() => applyPreset(preset)}
          >
            <span className={styles.dots} aria-hidden="true">
              {section.dotVars.map((cssVar) => (
                <span
                  key={cssVar}
                  style={{ background: preset.values[cssVar] }}
                />
              ))}
            </span>
            {preset.label}
          </button>
        );
      })}
    </div>
  );

  const renderRow = ({ cssVar, label }) => {
    const isOpen = expanded === cssVar;
    return (
      <div key={cssVar} className={styles.row}>
        <button
          type="button"
          className={styles.rowHead}
          aria-expanded={isOpen}
          onClick={() => setExpanded(isOpen ? null : cssVar)}
        >
          <span className={styles.swatch}>
            <span style={{ background: values[cssVar] }} />
          </span>
          <span className={styles.rowText}>
            <span className={styles.rowLabel}>{label}</span>
            <span className={styles.rowValue}>{values[cssVar]}</span>
          </span>
          <ChevronDown
            size={16}
            className={`${styles.chev} ${isOpen ? styles.chevOn : ""}`}
          />
        </button>

        {isOpen && (
          <div className={styles.rowBody}>
            <ColorPicker
              key={`${cssVar}-${pickerKey}`}
              value={values[cssVar]}
              presets={swatches}
              onChange={(v) => update(cssVar, v)}
            />
          </div>
        )}
      </div>
    );
  };

  const renderWidth = (cssVar) => {
    const width = parseFloat(values[cssVar]) || 0;
    return (
      <label className={styles.width}>
        <span className={styles.rowLabel}>Border width</span>
        <input
          type="range"
          min={0}
          max={4}
          step={0.5}
          value={width}
          onChange={(e) => update(cssVar, `${e.target.value}px`)}
          className={styles.range}
        />
        <span className={styles.widthValue}>{width}px</span>
      </label>
    );
  };

  const renderPreview = (kind) =>
    kind === "hero" ? (
      <div
        className={`${styles.previewRow} ${styles.heroPreview}`}
        aria-hidden="true"
      >
        <span className={styles.heroMesh} />
        <span className={styles.heroGrid} />
        <span className={styles.heroSpot} />
        <svg className={styles.heroNet} viewBox="0 0 280 78" fill="none">
          <path d="M18 18 C40 18, 40 46, 62 46 M18 62 C40 62, 40 46, 62 46 M262 22 C240 22, 240 50, 218 50 M262 64 C244 64, 238 50, 218 50" />
          <circle cx="18" cy="18" r="6" />
          <circle cx="18" cy="62" r="6" />
          <circle cx="262" cy="22" r="6" />
          <circle cx="262" cy="64" r="6" />
        </svg>
        <svg className={styles.heroOrbit} viewBox="0 0 280 78" fill="none">
          <ellipse cx="140" cy="39" rx="78" ry="24" />
          <ellipse cx="140" cy="39" rx="118" ry="34" />
          <circle cx="62" cy="39" r="3" />
          <circle cx="232" cy="25" r="3" />
          <circle cx="170" cy="72" r="3" />
        </svg>
        <svg className={styles.heroGlobe} viewBox="0 0 280 78" fill="none">
          <circle cx="140" cy="120" r="78" />
          <ellipse cx="140" cy="120" rx="30" ry="78" />
          <ellipse cx="140" cy="120" rx="60" ry="78" />
          <path d="M66 96 Q140 84 214 96" />
          <path className={styles.heroGlobeArc} d="M100 62 Q130 30 176 56" />
        </svg>
        <svg className={styles.heroDrift} viewBox="0 0 280 78" fill="none">
          <circle cx="24" cy="18" r="3" />
          <circle cx="52" cy="50" r="2.5" />
          <circle cx="16" cy="64" r="2" />
          <circle cx="256" cy="24" r="2.5" />
          <circle cx="232" cy="58" r="3" />
          <circle cx="264" cy="66" r="2" />
        </svg>
        <span className={styles.heroLights} />
        <span className={styles.heroLine} />
        <span className={`${styles.heroLine} ${styles.heroLineShort}`} />
      </div>
    ) : kind === "hover" ? (
      <div className={styles.previewRow} aria-hidden="true">
        <span className={styles.hoverCard}>Card</span>
        <span className={`${styles.hoverCard} ${styles.hoverCardOn}`}>
          Hovered
        </span>
      </div>
    ) : kind === "cursor" ? (
      <div className={`${styles.previewRow} ${styles.cursorPreview}`}>
        <span className={styles.pointerDot} />
        <span className={styles.tryIt}>Hover here to try it</span>
      </div>
    ) : kind === "icons" ? (
      <div className={styles.previewRow} aria-hidden="true">
        <span className={styles.tile}>
          <Palette size={18} />
        </span>
        <span className={`${styles.tile} ${styles.round}`}>
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <span className={`${styles.tile} ${styles.num}`}>01</span>
      </div>
    ) : (
      <div
        className={`${styles.previewRow} ${styles.btnPreview}`}
        aria-hidden="true"
      >
        <span className={styles.btnSample}>
          Button
          <span className={styles.btnArrow}>
            <ArrowRight size={12} strokeWidth={2.6} />
          </span>
        </span>
        <span className={`${styles.btnSample} ${styles.btnSampleHover}`}>
          Hover
          <span className={styles.btnArrow}>
            <ArrowRight size={12} strokeWidth={2.6} />
          </span>
        </span>
      </div>
    );

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className={`${styles.trigger} ${open ? styles.triggerOn : ""}`}
        aria-label="Style"
        aria-expanded={open}
        aria-haspopup="dialog"
        title="Icon, button, theme and hover colours"
        onClick={toggle}
      >
        <Palette size={18} strokeWidth={2} />
      </button>

      {open &&
        createPortal(
          <div
            ref={panelRef}
            className={styles.panel}
            style={{ top: pos.top, right: pos.right, width: pos.width }}
            role="dialog"
            aria-label="Style"
            data-lenis-prevent
          >
            <header className={styles.head}>
              <div>
                <p className={styles.title}>Style</p>
                <p className={styles.sub}>
                  Icons, buttons, theme and hover colours, applied live
                </p>
              </div>
              <button
                type="button"
                className={styles.close}
                aria-label="Close"
                onClick={() => setOpen(false)}
              >
                <X size={16} />
              </button>
            </header>

            {SECTIONS.map((section) => (
              <section key={section.id} className={styles.section}>
                <div className={styles.sectionHead}>
                  <h3 className={styles.sectionTitle}>{section.title}</h3>
                  <button
                    type="button"
                    className={styles.resetLink}
                    onClick={() => reset(section)}
                  >
                    <RotateCcw size={12} />
                    Reset
                  </button>
                </div>

                {renderPresets(section)}
                {section.preview && renderPreview(section.preview)}

                <div className={styles.rows}>
                  {section.rows.map(renderRow)}
                  {section.widthVar && renderWidth(section.widthVar)}
                </div>
              </section>
            ))}

            <footer className={styles.foot}>
              Saved in this browser. To make it the default for everyone, copy
              the values into variables.css.
            </footer>
          </div>,
          document.body,
        )}
    </>
  );
}
