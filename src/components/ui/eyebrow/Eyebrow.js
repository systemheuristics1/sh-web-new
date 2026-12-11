import styles from "./eyebrow.module.css";

/** Small uppercase pill label with a saffron dot. */
export default function Eyebrow({ children, className = "", ...rest }) {
  return (
    <div className={`${styles.eyebrow} ${className}`} {...rest}>
      {children}
    </div>
  );
}
