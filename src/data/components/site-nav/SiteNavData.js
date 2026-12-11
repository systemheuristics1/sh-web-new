/* Navbar for the redesigned site (Theme 11C). The previous NavbarData.js is kept unused. */
export const SiteNavData = {
  brand: {
    name: "System Heuristics",
    href: "/",
    logo: {
      src: "/images/logo.svg",
      alt: "",
      width: 26,
      height: 30,
    },
  },
  links: [
    { label: "What We Do", href: "/services" },
    { label: "How It Works", href: "/how-it-works" },
    { label: "Ownership & Security", href: "/ownership-security" },
    { label: "FAQ", href: "/faq" },
  ],
  cta: {
    label: "Book a 15-minute intro",
    href: "/discovery-call",
  },
};
