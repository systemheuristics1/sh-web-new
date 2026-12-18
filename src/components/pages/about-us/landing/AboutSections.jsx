import { useEffect, useRef } from "react";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import { Icon } from "../../services/landing/servicesIcons";
import { pad } from "../../services/landing/servicesUtils";
import { Head } from "../../topics/TopicSections";
import styles from "./about.module.css";

/* About page sections (redesign), in the topic pages' look. The hero,
   principles, and closing call to action are shared sections; see
   AboutUsMain.jsx. Copy: data/pages/about-us/AboutUsData.jsx (AboutPageData) */

/* Counts from 0 to `value` the first time the number scrolls into view.
   An invisible copy of the final value holds the width so nothing shifts
   while the digits change; screen readers read that copy, not the
   moving digits. Shows the final value straight away for
   reduced motion or when IntersectionObserver is missing. Also used by
   the Case studies hero. */
export function CountTo({ value, duration = 1600 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce || !("IntersectionObserver" in window)) {
      el.textContent = value;
      return undefined;
    }

    let frame = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3); // ease-out cubic
        el.textContent = Math.round(value * eased);
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        run();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span className={styles.count}>
      <span className={styles.countGhost}>{value}</span>
      <span ref={ref} className={styles.countLive} aria-hidden="true">
        0
      </span>
    </span>
  );
}

/* Four numbers in one white band */
export function AboutStats({ data }) {
  return (
    <section className={`${shared.wrap} ${styles.statsSec}`}>
      <Reveal as="ul" stagger className={styles.stats}>
        {data.map((s) => (
          <li key={s.label} className={styles.stat}>
            <span className={styles.statValue}>
              <CountTo value={s.value} />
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
