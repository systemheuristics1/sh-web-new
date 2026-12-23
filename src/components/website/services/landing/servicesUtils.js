// Helpers for the Services page sections

export const pad = (n) => String(n).padStart(2, "0");

/* Smooth scroll to a section on this page, leaving room for the navbar */
export function scrollToSection(event, id) {
  const el = document.getElementById(id);
  if (!el) return;
  event.preventDefault();
  const top = el.getBoundingClientRect().top + window.scrollY - 90;
  window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
  window.history.replaceState(null, "", `#${id}`);
}
