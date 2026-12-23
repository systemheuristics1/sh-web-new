import { Fragment, useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { pad } from "../services/landing/servicesUtils";
import Eyebrow from "../../ui/eyebrow/Eyebrow";
import PillButton from "../../ui/pill-button/PillButton";
import Reveal from "../../ui/reveal/Reveal";
import AppLink from "../../ui/app-link/AppLink";
import HeroBackdrop from "../home/home-hero/HeroBackdrop";
import hero from "../home/home-hero/home-hero.module.css";
import shared from "../home/home-shared.module.css";
import styles from "./legal.module.css";

/* Shared layout for the Privacy policy and Terms & conditions pages, in the
   redesign's look: the home hero (shorter), then a sticky "On this page"
   list beside one white document card, and a contact card at the end.
   Each page maps its own data into `sections`:
   { heading, text?, subsections?: [{ title, text }], list?: [], note? } */

const URL_RE = /(https?:\/\/[^\s]+[^\s.,)])/g;

// Plain text from the data files: trims the template-literal indentation and
// turns any web address into a link.
function Text({ children }) {
  const text = (children || "").replace(/\s+/g, " ").trim();
  return text.split(URL_RE).map((part, i) =>
    i % 2 ? (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer">
        {part}
      </a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

const Tick = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M5 12.5l4.5 4.5L19 7.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function LegalPage({
  eyebrow,
  headingLead,
  headingAccent,
  description,
  updated,
  sections,
  contact,
  related,
  idPrefix,
}) {
  const ids = sections.map((_, i) => `${idPrefix}-${i + 1}`);
  const [active, setActive] = useState(ids[0]);
  const lenis = useLenis();

  // Smooth-scroll to a section, clear of the fixed navbar
  const go = (e, id) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: -110 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(id);
  };

  // Highlight the section being read in the "On this page" list
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting);
        if (seen.length) setActive(seen[0].target.id);
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idPrefix]);

  return (
    <div className={shared.page}>
      <section className={`${hero.hero} ${styles.hero}`}>
        <HeroBackdrop />
        <div className={`${shared.wrap} ${hero.inner}`}>
          <div className={hero.hc}>
            <Eyebrow className={hero.ld} style={{ animationDelay: ".05s" }}>
              {eyebrow}
            </Eyebrow>
            <h1
              className={`${hero.h1} ${hero.ld}`}
              style={{ animationDelay: ".15s" }}
            >
              <span className={`${hero.block} ${hero.lt}`}>{headingLead}</span>
              <span className={`${hero.block} ${styles.heroAccent}`}>
                {headingAccent}
              </span>
            </h1>
            <p
              className={`${shared.muted} ${hero.lead} ${styles.heroLead} ${hero.ld}`}
              style={{ animationDelay: ".3s" }}
            >
              {description}
            </p>
            <p
              className={`${styles.meta} ${hero.ld}`}
              style={{ animationDelay: ".42s" }}
            >
              <span>
                Last updated <strong>{updated}</strong>
              </span>
              <span className={styles.metaDot} aria-hidden="true" />
              <span>{sections.length} sections</span>
            </p>
          </div>
        </div>
      </section>

      <div className={`${shared.wrap} ${styles.body}`}>
        <aside className={styles.toc}>
          <nav aria-label="On this page" className={styles.tocInner}>
            <p className={styles.tocLabel}>On this page</p>
            <ol className={styles.tocList}>
              {sections.map((s, i) => (
                <li key={ids[i]}>
                  <a
                    href={`#${ids[i]}`}
                    onClick={(e) => go(e, ids[i])}
                    className={`${styles.tocLink} ${active === ids[i] ? styles.tocOn : ""}`}
                    aria-current={active === ids[i] ? "location" : undefined}
                  >
                    <span className={styles.tocNum}>{pad(i + 1)}</span>
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className={styles.main}>
          {/* Each section animates in on its own: the whole card is too tall
              to ever be 12% on screen at once, so a single reveal on it
              would never start and the card would stay hidden. */}
          <article className={styles.doc}>
            {sections.map((s, i) => (
              <Reveal
                as="section"
                key={ids[i]}
                id={ids[i]}
                className={styles.part}
                aria-labelledby={`${ids[i]}-h`}
              >
                <span className={styles.partNum} aria-hidden="true">
                  {pad(i + 1)}
                </span>
                <div className={styles.partBody}>
                  <h2 id={`${ids[i]}-h`} className={styles.partTitle}>
                    {s.heading}
                  </h2>

                  {s.text && (
                    <p className={styles.para}>
                      <Text>{s.text}</Text>
                    </p>
                  )}

                  {s.subsections && (
                    <div className={styles.subs}>
                      {s.subsections.map((sub) => (
                        <div key={sub.title} className={styles.sub}>
                          <h3 className={styles.subTitle}>{sub.title}</h3>
                          <p className={styles.para}>
                            <Text>{sub.text}</Text>
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                  {s.list && (
                    <ul className={styles.list}>
                      {s.list.map((item) => (
                        <li key={item}>
                          <span className={styles.tick}>
                            <Tick />
                          </span>
                          <Text>{item}</Text>
                        </li>
                      ))}
                    </ul>
                  )}

                  {s.note && (
                    <p className={`${styles.para} ${styles.note}`}>
                      <Text>{s.note}</Text>
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </article>

          <Reveal className={styles.contact}>
            <div className={styles.contactText}>
              <h2 className={styles.contactTitle}>{contact.heading}</h2>
              <p className={`${shared.muted} ${styles.para}`}>
                <Text>{contact.text}</Text>
              </p>
            </div>
            <dl className={styles.contactList}>
              <div>
                <dt>Email</dt>
                <dd>{contact.email}</dd>
              </div>
              <div>
                <dt>Address</dt>
                <dd>{contact.address}</dd>
              </div>
            </dl>
            <div className={styles.contactCta}>
              <PillButton href="/contact">Contact us</PillButton>
              {related && (
                <AppLink href={related.href} className={shared.tlink}>
                  {related.label}
                </AppLink>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
