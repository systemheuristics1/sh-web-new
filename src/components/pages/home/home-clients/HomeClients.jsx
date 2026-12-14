import { HomeLandingData } from "../../../../data/pages/home/HomeLandingData";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../home-shared.module.css";
import styles from "./home-clients.module.css";

function LogoSet({ logos, hidden = false }) {
  return (
    <div className={styles.set} aria-hidden={hidden || undefined}>
      {logos.map((client) => (
        <div key={client.name} className={styles.item}>
          <div className={styles.slot}>
            <div className={styles.logo}>
              <img
                src={client.logo}
                alt={hidden ? "" : client.name}
                loading="lazy"
                decoding="async"
                className={styles.img}
              />
            </div>
          </div>
          <div className={`${shared.muted} ${styles.cap}`}>{client.caption}</div>
        </div>
      ))}
    </div>
  );
}

export default function HomeClients() {
  const { clients } = HomeLandingData;

  return (
    <section className={styles.clients}>
      {/* Eyebrow centred above a full-width strip of logos */}
      <Reveal className={`${shared.wrap} ${styles.head}`}>
        <Eyebrow>{clients.eyebrow}</Eyebrow>
      </Reveal>

      {/* Two identical sets slide left forever, edge to edge; pauses on hover */}
      <Reveal className={styles.marquee} aria-label="Clients">
        <div className={styles.track}>
          <LogoSet logos={clients.logos} />
          <LogoSet logos={clients.logos} hidden />
        </div>
      </Reveal>

      {/* Review: a separate, centred line of text */}
      <Reveal className={shared.wrap}>
        <figure className={styles.quote}>
          <blockquote className={styles.qt}>
            &ldquo;{clients.quote.text}&rdquo;
          </blockquote>
          <figcaption className={styles.author}>
            {clients.quote.author}
          </figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
