import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import ChatVisual from "../landing/ChatVisual";
import styles from "./industry-landing.module.css";

/* Wide photo under the hero (or, without a photo, the example chat) */
export default function IndustryLandingBanner({ industry }) {
  return (
    <div className={`${shared.wrap} ${styles.bannerWrap}`}>
      <Reveal
        from="zoom"
        className={`${styles.banner} ${industry.image ? "" : styles.bannerChat}`}
      >
        {industry.image ? (
          <img
            src={industry.image.src}
            alt={industry.image.alt}
            decoding="async"
          />
        ) : (
          <ChatVisual chat={industry.chat} />
        )}
        <span className={styles.caption}>{industry.caption}</span>
      </Reveal>
    </div>
  );
}
