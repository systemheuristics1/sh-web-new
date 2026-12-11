import Image from "next/image";
import { HomeLandingData } from "@/data/pages/home/HomeLandingData";
import Eyebrow from "@/components/ui/eyebrow/Eyebrow";
import Reveal from "@/components/ui/reveal/Reveal";
import shared from "../home-shared.module.css";
import styles from "./home-clients.module.css";

function LogoSet({ logos, hidden = false }) {
  return (
    <div className={styles.set} aria-hidden={hidden || undefined}>
      {logos.map((client) => (
        <div key={client.name} className={styles.item}>
          <div className={styles.slot}>
            <div className={styles.logo}>
              <Image
                src={client.logo}
                alt={hidden ? "" : client.name}
                fill
                sizes="210px"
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
    <section className={`${shared.wrap} ${styles.clients}`}>
      <Reveal className={styles.box}>
        <Eyebrow>{clients.eyebrow}</Eyebrow>

        {/* Two identical sets slide left forever; pauses on hover */}
        <div className={styles.marquee} aria-label="Clients">
          <div className={styles.track}>
            <LogoSet logos={clients.logos} />
            <LogoSet logos={clients.logos} hidden />
          </div>
        </div>

        <figure className={styles.quote}>
          <span className={styles.qm} aria-hidden="true">
            &ldquo;
          </span>
          <blockquote className={styles.qt}>
            {clients.quote.text}{" "}
            <figcaption className={styles.author}>{clients.quote.author}</figcaption>
          </blockquote>
        </figure>
      </Reveal>
    </section>
  );
}
