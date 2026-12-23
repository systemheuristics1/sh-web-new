import { useEffect, useRef } from "react";
import HeroDrift from "./HeroDrift";
import HeroGlobe from "./HeroGlobe";
import HeroMesh from "./HeroMesh";
import HeroNetwork from "./HeroNetwork";
import HeroOrbit from "./HeroOrbit";
import styles from "./home-hero.module.css";

/* The hero background: every option of the navbar Style panel's "Hero
   background" (grid, spotlight, lights, network, globe, orbit, mesh,
   floating dots), each shown or hidden by its --hero-* variable.
   Put it first inside a hero <section> with position: relative; it follows
   the mouse over that section. Used by the home and services heroes. */
export default function HeroBackdrop() {
  const spotRef = useRef(null);

  // Follow the mouse (mouse only): moves the grid spotlight and gives the
  // soft lights a target to drift toward. Each only shows when switched on
  // (--hero-spot / --hero-follow).
  useEffect(() => {
    const spot = spotRef.current;
    const section = spot?.closest("section");
    if (!section || !spot) return undefined;
    let frame = 0;
    let last = null;

    const paint = () => {
      frame = 0;
      const box = spot.getBoundingClientRect();
      spot.style.setProperty("--mx", `${last.clientX - box.left}px`);
      spot.style.setProperty("--my", `${last.clientY - box.top}px`);
      spot.style.setProperty("--spot-on", "1");

      // -1…1 from the hero's centre: the lights ease toward it, the network
      // shifts slightly away
      const area = section.getBoundingClientRect();
      const px = ((last.clientX - area.left) / area.width) * 2 - 1;
      const py = ((last.clientY - area.top) / area.height) * 2 - 1;
      section.style.setProperty("--px", px.toFixed(3));
      section.style.setProperty("--py", py.toFixed(3));

      // Hover network: how close the mouse is to each side (0…1)
      const reach = (v) => Math.min(1, Math.max(0, (v - 0.15) / 0.55));
      section.style.setProperty("--reveal-l", reach(-px).toFixed(3));
      section.style.setProperty("--reveal-r", reach(px).toFixed(3));
    };
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const onLeave = () => {
      spot.style.setProperty("--spot-on", "0");
      section.style.setProperty("--px", "0");
      section.style.setProperty("--py", "0");
      section.style.setProperty("--reveal-l", "0");
      section.style.setProperty("--reveal-r", "0");
    };

    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    return () => {
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <HeroMesh />
      <div className={styles.grid} aria-hidden="true" />
      <div ref={spotRef} className={styles.spot} aria-hidden="true" />
      <div className={styles.lights} aria-hidden="true">
        <span className={`${styles.follow} ${styles.followBlue}`}>
          <span className={`${styles.light} ${styles.lightBlue}`} />
        </span>
        <span className={`${styles.follow} ${styles.followSaffron}`}>
          <span className={`${styles.light} ${styles.lightSaffron}`} />
        </span>
        <span className={`${styles.follow} ${styles.followRoyal}`}>
          <span className={`${styles.light} ${styles.lightRoyal}`} />
        </span>
      </div>
      <HeroNetwork />
      <HeroGlobe />
      <HeroOrbit />
      <HeroDrift />
    </>
  );
}
