import AppLink from "../app-link/AppLink";
import styles from "./pill-button.module.css";

const isExternal = (href = "") => /^(https?:)?\/\//i.test(href);

/**
 * Pill button with a round arrow. On hover a fill in the opposite colours
 * slides up from the bottom and the arrow turns -45deg. Colours: the --btn-*
 * variables in variables.css. Pass showArrow={false} for a plain pill.
 * Internal links go through AppLink (page-reveal transition); external links
 * open in a new tab.
 */
export default function PillButton({
  href,
  children,
  size = "md",
  showArrow = true,
  className = "",
  ...rest
}) {
  const external = isExternal(href);

  return (
    <AppLink
      href={href}
      className={`${styles.btn} ${styles[size] || ""} ${showArrow ? "" : styles.plain} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
      {showArrow && (
        <span className={styles.ar} aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      )}
    </AppLink>
  );
}
