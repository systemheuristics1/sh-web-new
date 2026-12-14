import styles from "./eyebrow.module.css";

/** Small uppercase pill label with an accent dot. */
export default function Eyebrow({ children, className = "", ...rest }) {
  return (
    <div className={`${styles.eyebrow} ${className}`} {...rest}>
      {children}
    </div>
  );
}
