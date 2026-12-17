// Nav.js
// - Renders the website navigation bar for desktop and mobile.
// - Handles scroll-based shrinking and hiding/showing of navbar.
// - Manages mobile menu open/close state with GSAP animations.
// - Data sources:
//    - NavData.navItems: home page sections (label, id, href "/#id") or
//      pages (label, id, href "/page"), shown as active on their page
//    - NavData.cta: saffron "Book a 15-minute intro" button (BOOKING_URL)
//    - Constants?.company?.name: used for logo text
// - Refs used for:
//    - navRef: main nav element (for scroll and width animations)
//    - mobileMenuRef: mobile menu container (for open/close animations)
// - Effects:
//    - setupNavbarScroll: shrinks/expands and hides/shows navbar on scroll
//    - body scroll lock/unlock when mobile menu is open
// - Utility functions:
//    - toggleMobileMenuGsap: animates mobile menu open/close
//    - setupNavbarScroll: animates navbar based on scroll and resize

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocation } from "react-router-dom";
import styles from "./nav.module.css";
import { toggleMobileMenuGsap, setupNavbarScroll } from "./NavUtils";
import { Container } from "@mui/material";
import { NavData } from "../../../data/components/nav/NavData";
import { Constants } from "../../../utils/global/Constants";
import LazyImage from "../lazy-image/LazyImage";
import AppLink from "../app-link/AppLink";
import StylePanel from "./components/StylePanel";
import PillButton from "../pill-button/PillButton";
import { BOOKING_URL } from "../../../data/pages/home/HomeLandingData";

// Room left above a section for the fixed navbar
const SECTION_OFFSET = 90;

const scrollToSection = (id, behavior = "smooth") => {
  const el = document.getElementById(id);
  if (!el) return false;
  const top = el.getBoundingClientRect().top + window.scrollY - SECTION_OFFSET;
  window.scrollTo({ top: Math.max(top, 0), behavior });
  return true;
};

const Nav = () => {
  const navRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const location = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const { navItems, cta } = NavData;
  const onHome = location.pathname.replace(/\/$/, "") === "";
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const cleanup = setupNavbarScroll(navRef, setIsScrolled);
    return cleanup;
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const scrollY = window.scrollY;

    // lock background scroll (works on iOS + Android)
    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
    document.body.style.overflow = "hidden";

    return () => {
      // restore
      const top = document.body.style.top; // "-123px"
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";
      document.body.style.overflow = "";

      window.scrollTo(0, parseInt(top || "0") * -1);
    };
  }, [isMobileMenuOpen]);

  // Arriving on the home page with a hash (from another page): scroll to the
  // section once the page has rendered and the page reveal has finished.
  useEffect(() => {
    if (!onHome || !location.hash) return;
    const id = decodeURIComponent(location.hash.slice(1));
    const timer = window.setTimeout(() => scrollToSection(id), 450);
    return () => window.clearTimeout(timer);
  }, [onHome, location.hash, location.key]);

  // Underline the section in view while on the home page
  useEffect(() => {
    if (!onHome) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = "";
      navItems.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return;
        const box = el.getBoundingClientRect();
        if (box.top <= line && box.bottom > line) current = id;
      });
      setActiveId(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [onHome, navItems]);

  const closeMobileMenu = () => {
    if (!isMobileMenuOpen) return;
    toggleMobileMenuGsap(mobileMenuRef, true, setIsMobileMenuOpen, styles);
  };

  // On the home page: scroll to the section. Elsewhere AppLink goes to "/#id"
  // and the effect above scrolls once the home page is shown.
  const handleSectionClick = (event, id) => {
    if (!onHome || event.button !== 0 || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    window.history.replaceState(null, "", `#${id}`);
    if (isMobileMenuOpen) {
      // Wait for the menu to close and the body scroll lock to be released
      closeMobileMenu();
      window.setTimeout(() => scrollToSection(id), 800);
    } else {
      scrollToSection(id);
    }
  };

  const renderLinks = (itemClass) =>
    navItems?.map(({ label, id, href }) => {
      const isSection = href.startsWith("/#");
      const active = isSection
        ? onHome && activeId === id
        : location.pathname === href;
      return (
        <li key={id} className={itemClass}>
          <AppLink
            href={href}
            className={active ? styles.activeLink : ""}
            aria-current={
              active ? (isSection ? "location" : "page") : undefined
            }
            onClick={(event) => {
              if (isSection) handleSectionClick(event, id);
              if (!onHome || !isSection) closeMobileMenu();
            }}
          >
            {label}
          </AppLink>
        </li>
      );
    });

  return (
    <Container maxWidth="xl">
      <nav
        ref={navRef}
        className={`${styles.navbar} ${isScrolled ? styles.scrolled : ""}`}
      >
        <div className={`${styles.navContainer} bgGlassWGlow`}>
          <p className={styles.logo}>
            <AppLink href="/">
              <LazyImage
                src="/logo.svg"
                alt="System Heuristics logo"
                width={36}
                height={36}
              />
              {Constants?.company?.name}
            </AppLink>
          </p>

          <ul className={styles.navLinks}>{renderLinks()}</ul>

          <div className={styles.navRight}>
            {/* Icon and theme colours, applied live */}
            <StylePanel />

            <PillButton href={BOOKING_URL} size="sm" className={styles.cta}>
              {cta.label}
            </PillButton>

            <button
              className={styles.mobileMenuButton}
              aria-label="Menu"
              onClick={() =>
                toggleMobileMenuGsap(
                  mobileMenuRef,
                  isMobileMenuOpen,
                  setIsMobileMenuOpen,
                  styles,
                )
              }
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      <div ref={mobileMenuRef} className={`${styles.mobileMenu} bgGlassWGlow`}>
        <ul className={styles.mobileNavLinks}>
          {renderLinks(styles.mobileNavLink)}
        </ul>
        <PillButton
          href={BOOKING_URL}
          size="md"
          className={`${styles.cta} ${styles.mobileCta}`}
          onClick={closeMobileMenu}
        >
          {cta.label}
        </PillButton>
      </div>
    </Container>
  );
};

export default Nav;
