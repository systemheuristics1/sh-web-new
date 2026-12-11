import Link from "next/link";
import styles from "./pill-button.module.css";

/**
 * Saffron pill button with a round arrow. On hover a sapphire fill slides up
 * from the bottom and the arrow turns -45deg. Pass showArrow={false} for a
 * plain text pill.
 */
export default function PillButton({
  href,
  children,
  size = "md",
  showArrow = true,
  className = "",
  prefetch,
  ...rest
}) {
  return (
    <Link
      href={href}
      prefetch={prefetch}
      className={`${styles.btn} ${styles[size] || ""} ${showArrow ? "" : styles.plain} ${className}`}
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
    </Link>
  );
}
