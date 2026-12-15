import { useRef, useState } from "react";
import {
  detectMode,
  formatColor,
  hsvToRgb,
  parseColor,
  rgbToHsv,
  toHex,
} from "./colorUtils";
import styles from "./color-picker.module.css";

const MODES = [
  { id: "hex", label: "HEX" },
  { id: "rgb", label: "RGB" },
  { id: "rgba", label: "RGBA" },
];

const clamp01 = (n) => Math.min(1, Math.max(0, n));

/** Pointer drag inside an element, reporting x/y as 0–1 */
function useDrag(onMove) {
  const ref = useRef(null);

  const report = (e) => {
    const rect = ref.current.getBoundingClientRect();
    onMove(
      clamp01((e.clientX - rect.left) / rect.width),
      clamp01((e.clientY - rect.top) / rect.height),
    );
  };

  return {
    ref,
    onPointerDown: (e) => {
      e.preventDefault();
      ref.current.setPointerCapture(e.pointerId);
      report(e);
    },
    onPointerMove: (e) => {
      if (ref.current.hasPointerCapture(e.pointerId)) report(e);
    },
  };
}

/**
 * Colour picker with HEX, RGB and RGBA output.
 *  - value: starting colour (any of those formats). To load a new value from
 *    outside, remount with a new `key`.
 *  - onChange(colorString): called with the colour in the selected format.
 *  - presets: optional swatches.
 */
export default function ColorPicker({ value, onChange, presets = [] }) {
  const [hsv, setHsv] = useState(() =>
    rgbToHsv(parseColor(value) || { r: 0, g: 0, b: 0, a: 1 }),
  );
  const [mode, setMode] = useState(() => detectMode(value));
  const [hexDraft, setHexDraft] = useState(null);

  const rgb = hsvToRgb(hsv);
  const showAlpha = mode !== "rgb";

  const commit = (next, nextMode = mode) => {
    const fixed = nextMode === "rgb" ? { ...next, a: 1 } : next;
    setHsv(fixed);
    onChange?.(formatColor(hsvToRgb(fixed), nextMode));
  };

  // Keep hue/saturation when brightness or saturation hits zero
  const commitRgb = (nextRgb) => {
    const next = rgbToHsv(nextRgb);
    if (next.s === 0 || next.v === 0) next.h = hsv.h;
    if (next.v === 0) next.s = hsv.s;
    commit(next);
  };

  const area = useDrag((x, y) => commit({ ...hsv, s: x, v: 1 - y }));
  const hue = useDrag((x) => commit({ ...hsv, h: Math.min(359.9, x * 360) }));
  const alpha = useDrag((x) => commit({ ...hsv, a: +x.toFixed(2) }));

  const nudge = (key, step) => (e) => {
    const dir = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!dir) return;
    e.preventDefault();
    const max = key === "h" ? 359.9 : 1;
    commit({ ...hsv, [key]: Math.min(max, Math.max(0, hsv[key] + dir * step)) });
  };

  const setChannel = (channel, raw) => {
    const n = parseFloat(raw);
    if (Number.isNaN(n)) return;
    const limit = channel === "a" ? 1 : 255;
    const val = Math.min(limit, Math.max(0, channel === "a" ? n : Math.round(n)));
    commitRgb({ ...rgb, [channel]: val });
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    commit(hsv, nextMode);
  };

  const solid = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
  const hueColor = `hsl(${hsv.h}, 100%, 50%)`;

  return (
    <div className={styles.picker}>
      {/* Saturation (x) and brightness (y) */}
      <div
        {...area}
        className={styles.area}
        style={{ backgroundColor: hueColor }}
        role="slider"
        tabIndex={0}
        aria-label="Saturation and brightness"
        aria-valuetext={`Saturation ${Math.round(hsv.s * 100)}%, brightness ${Math.round(hsv.v * 100)}%`}
        onKeyDown={(e) => {
          const map = {
            ArrowRight: ["s", 0.02],
            ArrowLeft: ["s", -0.02],
            ArrowUp: ["v", 0.02],
            ArrowDown: ["v", -0.02],
          };
          const hit = map[e.key];
          if (!hit) return;
          e.preventDefault();
          const [key, step] = hit;
          commit({ ...hsv, [key]: clamp01(hsv[key] + step) });
        }}
      >
        <span
          className={styles.areaThumb}
          style={{
            left: `${hsv.s * 100}%`,
            top: `${(1 - hsv.v) * 100}%`,
            background: solid,
          }}
        />
      </div>

      <div className={styles.sliders}>
        <div className={styles.preview}>
          <span style={{ background: formatColor(rgb, "rgba") }} />
        </div>

        <div className={styles.tracks}>
          <div
            {...hue}
            className={`${styles.track} ${styles.hue}`}
            role="slider"
            tabIndex={0}
            aria-label="Hue"
            aria-valuemin={0}
            aria-valuemax={360}
            aria-valuenow={Math.round(hsv.h)}
            onKeyDown={nudge("h", 4)}
          >
            <span
              className={styles.trackThumb}
              style={{ left: `${(hsv.h / 360) * 100}%`, background: hueColor }}
            />
          </div>

          {showAlpha && (
            <div
              {...alpha}
              className={`${styles.track} ${styles.alpha}`}
              role="slider"
              tabIndex={0}
              aria-label="Opacity"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(hsv.a * 100)}
              onKeyDown={nudge("a", 0.05)}
            >
              <span
                className={styles.alphaFill}
                style={{
                  background: `linear-gradient(90deg, transparent, ${solid})`,
                }}
              />
              <span
                className={styles.trackThumb}
                style={{
                  left: `${hsv.a * 100}%`,
                  background: formatColor(rgb, "rgba"),
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Format + values */}
      <div className={styles.modes} role="tablist" aria-label="Colour format">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={mode === m.id}
            className={`${styles.mode} ${mode === m.id ? styles.modeOn : ""}`}
            onClick={() => switchMode(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode === "hex" ? (
        <label className={styles.field}>
          <span className={styles.fieldLabel}>Hex</span>
          <input
            className={styles.input}
            value={hexDraft ?? toHex(rgb)}
            spellCheck={false}
            onFocus={() => setHexDraft(toHex(rgb))}
            onBlur={() => setHexDraft(null)}
            onChange={(e) => {
              setHexDraft(e.target.value);
              const parsed = parseColor(e.target.value);
              if (parsed && /^#?[0-9a-f]{3,8}$/i.test(e.target.value.trim())) {
                commitRgb(parsed);
              }
            }}
          />
        </label>
      ) : (
        <div className={styles.channels}>
          {["r", "g", "b", ...(mode === "rgba" ? ["a"] : [])].map((ch) => (
            <label key={ch} className={styles.field}>
              <span className={styles.fieldLabel}>{ch.toUpperCase()}</span>
              <input
                className={styles.input}
                type="number"
                min={0}
                max={ch === "a" ? 1 : 255}
                step={ch === "a" ? 0.05 : 1}
                value={ch === "a" ? +hsv.a.toFixed(2) : rgb[ch]}
                onChange={(e) => setChannel(ch, e.target.value)}
              />
            </label>
          ))}
        </div>
      )}

      {presets.length > 0 && (
        <div className={styles.presets}>
          {presets.map((p) => (
            <button
              key={p.value}
              type="button"
              className={styles.preset}
              title={p.label}
              aria-label={`Use ${p.label}`}
              onClick={() => {
                const parsed = parseColor(p.value);
                if (!parsed) return;
                const nextMode = parsed.a < 1 && mode === "rgb" ? "rgba" : mode;
                if (nextMode !== mode) setMode(nextMode);
                const next = rgbToHsv(parsed);
                if (next.s === 0) next.h = hsv.h;
                commit(next, nextMode);
              }}
            >
              <span style={{ background: p.value }} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
