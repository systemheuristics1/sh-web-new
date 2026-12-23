import styles from "./hero-mesh.module.css";

/**
 * Animated gradient mesh behind the hero: soft fields of blue, a little navy
 * and a touch of warm yellow, each drifting on its own slow loop so the
 * colours keep blending into new shapes. A pale wash in the middle keeps the
 * headline crisp, and the whole mesh fades out toward the bottom of the hero.
 * Shown with --hero-mesh (Style panel). Decoration only.
 */
export default function HeroMesh() {
  return (
    <div className={styles.mesh} aria-hidden="true">
      <div className={styles.field}>
        <span className={`${styles.blob} ${styles.blue}`} />
        <span className={`${styles.blob} ${styles.sky}`} />
        <span className={`${styles.blob} ${styles.navy}`} />
        <span className={`${styles.blob} ${styles.warm}`} />
        <span className={`${styles.blob} ${styles.deep}`} />
      </div>
      <span className={styles.wash} />
    </div>
  );
}
