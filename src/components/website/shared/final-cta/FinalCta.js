import Link from "next/link";
import { FinalCtaData } from "@/data/components/final-cta/FinalCtaData";
import PillButton from "@/components/ui/pill-button/PillButton";
import Reveal from "@/components/ui/reveal/Reveal";
import shared from "@/components/website/home/home-shared.module.css";
import styles from "./final-cta.module.css";

/* Closing CTA from Main.dc.html, shared by every page that ends with it. */
export default function FinalCta() {
  const cta = FinalCtaData;

  return (
    <section id="intro" className={`${shared.wrap} ${styles.cta}`}>
      <Reveal from="zoom" className={styles.box}>
        <span className={`${styles.sh} ${styles.s1}`} aria-hidden="true" />
        <span className={`${styles.sh} ${styles.s2}`} aria-hidden="true" />
        <span className={`${styles.sh} ${styles.s3}`} aria-hidden="true" />

        <div className={styles.inner}>
          <h2 className={`${shared.h2} ${styles.title}`}>
            {cta.headingLead}{" "}
            <span className={styles.it}>{cta.headingAccent}</span>
          </h2>
          <p className={styles.desc}>{cta.description}</p>
          <PillButton
            href={cta.button.href}
            size="lg"
            prefetch={false}
            className={styles.btn}
          >
            {cta.button.label}
          </PillButton>
          <p className={styles.note}>{cta.note}</p>
          <Link href={cta.link.href} className={styles.link}>
            {cta.link.label}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
