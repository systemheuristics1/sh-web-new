import SwapText from "../../../ui/swap-text/SwapText";
import { Icon } from "./servicesIcons";
import styles from "./services-landing.module.css";

/* Text that changes letter by letter, as in the home "What we do" card
   (Run card, In practice panel). `all` is the same slot's text in every
   slide: each sits invisibly in the same spot, so the slot is always the
   size of the longest one and nothing around it moves when it changes. */
export default function Swap({ text, all, wrap = false, align = "start" }) {
  return (
    <span
      className={`${styles.stable} ${wrap ? styles.stableWrap : ""} ${
        align === "end" ? styles.stableEnd : ""
      }`}
    >
      {all.map((v, i) => (
        <span key={i} className={styles.ghost} aria-hidden="true">
          {v}
        </span>
      ))}
      <SwapText text={text} wrap={wrap} align={align} />
    </span>
  );
}

/* An icon that fades in when it changes; the tile around it stays */
export function SwapIcon({ name, width }) {
  return (
    <span key={name} className={styles.icoSwap}>
      <Icon name={name} width={width} />
    </span>
  );
}
