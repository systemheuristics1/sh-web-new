export const NotFoundData = {
  hero: {
    eyebrow: "Page not found",
    headingLead: "This page",
    headingAccent: "doesn't exist.",
    description:
      "The page you are looking for does not exist. You may have mistyped the URL or the page has been moved.",
    cta: { label: "Back to home", href: "/" },
    link: { label: "Contact us", href: "/contact" },
  },
  // Where people usually meant to go
  links: {
    label: "Or try one of these",
    items: [
      { title: "Services", text: "What we build and run", href: "/services" },
      { title: "Industries", text: "Who we work with", href: "/industries" },
      {
        title: "Case studies",
        text: "Work we've shipped",
        href: "/case-study",
      },
      { title: "Contact", text: "Talk to the team", href: "/contact" },
    ],
  },
};
