import { useEffect, useRef } from "react";
import { HomeLandingData } from "../../../../data/pages/home/HomeLandingData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import PillButton from "../../../ui/pill-button/PillButton";
import shared from "../home-shared.module.css";
import HeroDrift from "./HeroDrift";
import HeroGlobe from "./HeroGlobe";
import HeroMesh from "./HeroMesh";
import HeroNetwork from "./HeroNetwork";
import HeroOrbit from "./HeroOrbit";
import RotatingWord from "./RotatingWord";
import styles from "./home-hero.module.css";

export default function HomeHero() {
  const { hero } = HomeLandingData;
  const heroRef = useRef(null);
  const spotRef = useRef(null);

  // Follow the mouse (mouse only): moves the grid spotlight and gives the
  // soft lights a target to drift toward. Each only shows when switched on
  // (--hero-spot / --hero-follow).
  useEffect(() => {
    const section = heroRef.current;
    const spot = spotRef.current;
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
    <section id="top" ref={heroRef} className={styles.hero}>
      {/* Background decoration: a fading grid and/or soft drifting lights,
          switched with --hero-grid / --hero-spot / --hero-lights
          (navbar Style panel) */}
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
      <div className={`${shared.wrap} ${styles.inner}`}>
        <div className={styles.hc}>
          <Eyebrow className={styles.ld} style={{ animationDelay: ".05s" }}>
            {hero.eyebrow}
          </Eyebrow>

          <h1
            className={`${styles.h1} ${styles.ld}`}
            style={{ animationDelay: ".15s" }}
          >
            <span className="sr-only">{hero.srHeading}</span>
            <span aria-hidden="true" className={styles.block}>
              <span className={styles.block}>
                <span className={styles.lt}>{hero.headingLead}</span>{" "}
                <RotatingWord
                  words={hero.rotatingWords}
                  className={styles.rot}
                />
              </span>
              <span className={styles.block}>{hero.headingTail}</span>
            </span>
          </h1>

          <p
            className={`${shared.muted} ${styles.lead} ${styles.ld}`}
            style={{ animationDelay: ".3s" }}
          >
            {hero.description}
          </p>

          <div
            className={`${styles.ctaRow} ${styles.ld}`}
            style={{ animationDelay: ".42s" }}
          >
            <div className={styles.bw}>
              <div className={styles.doodle} aria-hidden="true">
                <svg className={styles.ln} viewBox="0 0 90 100">
                  <path
                    className={styles.dl}
                    pathLength="1"
                    d="M80 79 C 60 86, 38 84, 31 71 C 25 59, 40 51, 46 61 C 52 72, 30 76, 22 62 C 13 46, 28 28, 73 24"
                  />
                </svg>
                <svg className={styles.ah} viewBox="0 0 14 20">
                  <path d="M2.5 1.5 C 5.5 4.5, 8.5 7.2, 12 10 C 8.5 12.6, 5.5 15.4, 2.5 18.5" />
                </svg>
              </div>
              <PillButton href={hero.cta.href} size="lg" className={styles.hit}>
                {hero.cta.label}
              </PillButton>
            </div>
            <div className={`${shared.muted} ${styles.note}`}>{hero.note}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
