import { useEffect, useState } from "react";

/**
 * Hero background dots sit behind the hero text, so they can't take mouse
 * events themselves. This watches the mouse over the whole hero section and
 * returns the `data-id` of the dot under it (or null).
 *  - layerRef: the background layer; nothing opens while it's switched off
 *  - selector: the dots inside it, each with a data-id
 *  - pointSelector: optional part of a dot to measure (its centre)
 *  - near: how close (px) the mouse must be
 *  - side: how far from the middle (share of the width) a dot must be;
 *    nearer the middle it is faded out behind the text
 * Checked every frame while the mouse is in, as the dots keep moving.
 */
export default function useNearestDot(
  layerRef,
  { selector, pointSelector, near = 34, side = 0.27 },
) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    const layer = layerRef.current;
    const section = layer?.closest("section");
    if (!layer || !section) return undefined;
    let frame = 0;
    let mouse = null;
    let current = null;

    const open = (id) => {
      if (id === current) return;
      current = id;
      setActive(id);
    };

    const check = () => {
      frame = 0;
      if (!mouse) return;
      const box = layer.getBoundingClientRect();
      const shown =
        box.width > 0 && Number(getComputedStyle(layer).opacity) > 0.5;
      let found = null;
      if (shown) {
        let best = near;
        layer.querySelectorAll(selector).forEach((el) => {
          const target = (pointSelector && el.querySelector(pointSelector)) || el;
          const r = target.getBoundingClientRect();
          const x = r.left + r.width / 2;
          const y = r.top + r.height / 2;
          const fromMiddle = Math.abs(x - (box.left + box.width / 2)) / box.width;
          const d = Math.hypot(x - mouse.x, y - mouse.y);
          if (fromMiddle > side && d < best) {
            best = d;
            found = el.dataset.id;
          }
        });
      }
      open(found);
      // Keep checking while the mouse is in: the dots move toward it
      if (!found) frame = requestAnimationFrame(check);
    };

    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      mouse = { x: e.clientX, y: e.clientY };
      if (!frame) frame = requestAnimationFrame(check);
    };
    const onLeave = () => {
      mouse = null;
      cancelAnimationFrame(frame);
      frame = 0;
      open(null);
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, [layerRef, selector, pointSelector, near, side]);

  return active;
}
