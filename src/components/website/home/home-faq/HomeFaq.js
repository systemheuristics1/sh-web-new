import { HomeLandingData } from "@/data/pages/home/HomeLandingData";
import { getFaqItems } from "@/data/pages/faq/FaqData";
import Eyebrow from "@/components/ui/eyebrow/Eyebrow";
import Reveal from "@/components/ui/reveal/Reveal";
import HomeFaqList from "./HomeFaqList";
import shared from "../home-shared.module.css";
import styles from "./home-faq.module.css";

export default function HomeFaq() {
  const { faq } = HomeLandingData;
  const all = getFaqItems();
  const items = faq.questions
    .map((question) => all.find((item) => item.question === question))
    .filter(Boolean);

  return (
    <section id="faq" className={`${shared.wrap} ${shared.sec}`}>
      <div className={styles.fq}>
        <Reveal stagger className={`${shared.head} ${styles.side}`}>
          <Eyebrow>{faq.eyebrow}</Eyebrow>
          <h2 className={shared.h2}>
            {faq.headingLead}{" "}
            <span className={shared.accent}>{faq.headingAccent}</span>
          </h2>
        </Reveal>

        <Reveal delay={2} className={styles.main}>
          <HomeFaqList items={items} />
        </Reveal>
      </div>
    </section>
  );
}
