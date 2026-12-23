"use client";

// src/utils/layout/Layout.jsx
// Website layout (nav, footer, smooth scroll), used by app/(website)/layout.jsx.
// Page SEO is set per route through Next metadata (components/seo/Seo.jsx).
// Lenis is kept globally here so route changes and lazy section mounting do not
// recreate the scroll instance or leave ScrollTrigger pointing at stale scrollers.

import { useMemo } from "react";
import ReactLenis from "lenis/react";
import styles from "./layout.module.css";
import { Footer } from "../../components/ui/footer/Footer";
import Nav from "../../components/ui/nav/Nav";
import CalFloatButton from "../../components/ui/cal-float-button/CalFloatButton";
import LenisScrollSync from "../gsap/LenisScrollSync";

const getLenisOptions = () => {
  const isMobile =
    typeof window !== "undefined" &&
    (window.innerWidth < 1024 || "ontouchstart" in window);

  return {
    duration: isMobile ? 0 : 1.6,
    wheelMultiplier: isMobile ? 1 : 0.7,
    smoothWheel: !isMobile,
    smoothTouch: false,
    easing: (t) => 1 - Math.pow(1 - t, 4),
  };
};

const Layout = ({ children }) => {
  const lenisOptions = useMemo(() => getLenisOptions(), []);

  return (
    <ReactLenis root options={lenisOptions}>
      <LenisScrollSync />

      <div className={styles.main}>
        <Nav />
        {children}
        <Footer />
        <CalFloatButton />
      </div>
    </ReactLenis>
  );
};

export default Layout;
