// Navbar links. Each one is its own page. A "/#id" link would instead be a
// section of the home page (see Nav.jsx), going to the home page first and
// then scrolling to it.
export const NavData = {
  navItems: [
    { label: "What We Do", id: "what", href: "/what-we-do" },
    { label: "How It Works", id: "how", href: "/how-it-works" },
    {
      label: "Ownership & Security",
      id: "ownership",
      href: "/ownership-security",
    },
    { label: "FAQ", id: "faq", href: "/faq" },
  ],
  cta: { label: "Book a 15-minute intro" },
};
