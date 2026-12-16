import { Icon, Tick } from "./servicesIcons";
import { pad } from "./servicesUtils";
import styles from "./services-landing.module.css";

/* An example drawn as a pipeline: where the work starts → the result.
   item: { title (small label), icon, demo: { window, note, rows } }.
   Styled for a navy panel. */
export default function Pipeline({ item }) {
  const { demo } = item;
  const last = demo.rows.length - 1;

  return (
    <figure className={styles.pipe}>
      <figcaption className={styles.pipeHead}>
        <span className={styles.pipeIco}>
          <Icon name={item.icon} width={2} />
        </span>
        <span className={styles.pipeName}>
          <span className={styles.pipeKind}>{item.title}</span>
          <span className={styles.pipeTitle}>{demo.window}</span>
        </span>
        {demo.note && <span className={styles.pipeNote}>{demo.note}</span>}
      </figcaption>

      <ol className={styles.steps}>
        {demo.rows.map((row, i) => (
          <li
            key={row.label}
            className={`${styles.step} ${i === last ? styles.stepEnd : ""}`}
          >
            <span className={styles.stepN}>
              {i === last ? <Tick /> : pad(i + 1)}
            </span>
            <span className={styles.stepLabel}>{row.label}</span>
            <span className={styles.stepValue}>{row.value}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
