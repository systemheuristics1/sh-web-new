import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import { Icon } from "../../services/landing/servicesIcons";
import { pad } from "../../services/landing/servicesUtils";
import { Head } from "../../topics/TopicSections";
import styles from "./about.module.css";

/* About page sections (redesign), in the topic pages' look. The hero,
   principles, and closing call to action are shared sections; see
   AboutUsMain.jsx. Copy: data/pages/about-us/AboutUsData.jsx (AboutPageData) */

/* Four numbers in one white band */
export function AboutStats({ data }) {
  return (
    <section className={`${shared.wrap} ${styles.statsSec}`}>
      <Reveal as="ul" stagger className={styles.stats}>
        {data.map((s) => (
          <li key={s.label} className={styles.stat}>
            <span className={styles.statValue}>
              {s.value}
              <span className={styles.statSuffix}>{s.suffix}</span>
            </span>
            <span className={styles.statLabel}>{s.label}</span>
          </li>
        ))}
      </Reveal>
    </section>
  );
}

/* Heading on the left, the disciplines on the team as a numbered list */
export function AboutWho({ data, id }) {
  return (
    <section id={id} className={`${shared.wrap} ${shared.sec}`}>
      <div className={styles.split}>
        <div className={styles.splitHead}>
          <Head data={data} center={false} />
        </div>
        <Reveal as="ol" from="right" className={styles.roles}>
          {data.items.map((item, i) => (
            <li key={item.title} className={styles.role}>
              <span className={styles.roleNum}>{pad(i + 1)}</span>
              <div>
                <h3 className={styles.roleTitle}>{item.title}</h3>
                <p className={`${shared.muted} ${styles.roleText}`}>
                  {item.text}
                </p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

/* Team photos with name and role */
export function AboutPeople({ data, id }) {
  return (
    <section id={id} className={`${shared.wrap} ${shared.sec}`}>
      <Head data={data} />
      <ul className={styles.people}>
        {data.members.map((m, i) => (
          <Reveal
            as="li"
            key={m.name}
            delay={(i % 4) + 1}
            className={styles.person}
          >
            <div className={styles.photo}>
              <img
                src={m.profile}
                alt={`${m.name}, ${m.role}`}
                width="400"
                height="400"
                loading="lazy"
                decoding="async"
              />
            </div>
            <h3 className={styles.personName}>{m.name}</h3>
            <p className={styles.personRole}>{m.role}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* Why choose us: one white panel split into four columns by hairlines */
export function AboutWhy({ data, id }) {
  return (
    <section id={id} className={`${shared.wrap} ${shared.sec}`}>
      <Head data={data} />
      <Reveal as="ul" stagger className={styles.whyPanel}>
        {data.items.map((item) => (
          <li key={item.title} className={styles.why}>
            <span className={styles.whyIco}>
              <Icon name={item.icon} />
            </span>
            <h3 className={styles.whyTitle}>{item.title}</h3>
            <p className={`${shared.muted} ${styles.whyText}`}>{item.text}</p>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
