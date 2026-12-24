import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import AppLink from "../../../ui/app-link/AppLink";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import PillButton from "../../../ui/pill-button/PillButton";
import Reveal from "../../../ui/reveal/Reveal";
import HeroBackdrop from "../../home/home-hero/HeroBackdrop";
import hero from "../../home/home-hero/home-hero.module.css";
import shared from "../../home/home-shared.module.css";
import { pad } from "../../services/landing/servicesUtils";
import { Icon, Tick } from "../../services/landing/servicesIcons";
import topics from "../../topics/topics.module.css";
import { Stage } from "../landing/CaseStudiesSections";
import styles from "./case-detail.module.css";

/* Case study page sections (redesign): a centred hero with a wide picture,
   then the story as numbered chapters beside a sticky sidebar (at a glance,
   "On this page", a call to action). The FAQ and closing call to action are
   the home page sections; see CaseDetailMain.jsx.
   Copy: data/pages/portfolio/CaseStudyDetailData.jsx (labels) and
   PortfolioData.jsx (each project's content). */

const ticked = (item) => (
  <li key={item}>
    <span className={topics.tick}>
      <Tick />
    </span>
    <span>{item}</span>
  </li>
);

/* ---------- Hero ---------- */
export function CaseHero({ data, back, book, liveLabel, demoLabel }) {
  return (
    <section className={`${hero.hero} ${styles.hero}`}>
      <HeroBackdrop />
      <div className={`${shared.wrap} ${hero.inner} ${styles.heroInner}`}>
        <div className={styles.heroText}>
          <AppLink
            href={back.href}
            className={`${styles.back} ${hero.ld}`}
            style={{ animationDelay: ".05s" }}
          >
            <Icon name="arrow" width={2.2} />
            {back.label}
          </AppLink>
          <Eyebrow className={hero.ld} style={{ animationDelay: ".1s" }}>
            {data.sector}
          </Eyebrow>
          <h1
            className={`${styles.heroName} ${hero.ld}`}
            style={{ animationDelay: ".15s" }}
          >
            {data.name}
          </h1>
          {data.title && (
            <p
              className={`${styles.heroTitle} ${hero.ld}`}
              style={{ animationDelay: ".22s" }}
            >
              {data.title}
            </p>
          )}
          <p
            className={`${shared.muted} ${styles.heroLead} ${hero.ld}`}
            style={{ animationDelay: ".3s" }}
          >
            {data.text}
          </p>
          <div
            className={`${styles.heroCta} ${hero.ld}`}
            style={{ animationDelay: ".4s" }}
          >
            {data.liveUrl ? (
              <PillButton href={data.liveUrl}>{liveLabel}</PillButton>
            ) : (
              <PillButton href={book.href}>{book.label}</PillButton>
            )}
            {data.demoUrl && (
              <a
                href={data.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={shared.tlink}
              >
                {demoLabel}
              </a>
            )}
          </div>
        </div>

        <div
          className={`${styles.showcase} ${hero.ld}`}
          style={{ animationDelay: ".5s" }}
        >
          <Stage
            src={data.image}
            className={styles.showcaseStage}
            eager
            alt={data.name ? `${data.name}: screens from the project` : ""}
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- Sidebar ---------- */

/* Smooth-scrolls to a chapter and keeps the "On this page" entry for the
   chapter being read highlighted (as on the legal pages) */
function useChapters(toc) {
  const [active, setActive] = useState(toc[0]?.id);
  const lenis = useLenis();
  const key = toc.map((t) => t.id).join(",");

  const go = (e, id) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: -110 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(id);
  };

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const els = key
      .split(",")
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting);
        if (seen.length) setActive(seen[0].target.id);
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);

  return { active, go };
}

function Glance({ data, liveLabel, demoLabel }) {
  return (
    <div className={styles.glance}>
      <p className={styles.asideLabel}>{data.title}</p>
      <dl className={styles.glanceFacts}>
        {data.facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd className={f.long ? styles.glanceProse : undefined}>{f.value}</dd>
          </div>
        ))}
        {data.stack.length > 0 && (
          <div>
            <dt>{data.stackLabel}</dt>
            <dd className={styles.glanceStack}>
              {data.stack.map((name) => (
                <span key={name}>{name}</span>
              ))}
            </dd>
          </div>
        )}
      </dl>
      {(data.liveUrl || data.demoUrl) && (
        <div className={styles.glanceLinks}>
          {data.liveUrl && (
            <a href={data.liveUrl} target="_blank" rel="noopener noreferrer">
              {liveLabel}
              <Icon name="arrow" width={2.2} />
            </a>
          )}
          {data.demoUrl && (
            <a href={data.demoUrl} target="_blank" rel="noopener noreferrer">
              {demoLabel}
              <Icon name="arrow" width={2.2} />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export function CaseAside({ glance, toc, tocLabel, aside, book, labels }) {
  const { active, go } = useChapters(toc);

  return (
    <aside className={styles.aside}>
      <Glance
        data={glance}
        liveLabel={labels.liveLabel}
        demoLabel={labels.demoLabel}
      />
      <div className={styles.asideSticky}>
        <nav aria-label={tocLabel} className={styles.toc}>
          <p className={styles.asideLabel}>{tocLabel}</p>
          <ol>
            {toc.map((t, i) => (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  onClick={(e) => go(e, t.id)}
                  className={`${styles.tocLink} ${active === t.id ? styles.tocOn : ""}`}
                  aria-current={active === t.id ? "location" : undefined}
                >
                  <span className={styles.tocNum}>{pad(i + 1)}</span>
                  {t.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className={styles.asideCta}>
          <p className={styles.asideCtaTitle}>{aside.title}</p>
          <p className={styles.asideCtaText}>{aside.text}</p>
          <PillButton href={book.href}>{book.label}</PillButton>
        </div>
      </div>
    </aside>
  );
}

/* ---------- Chapters ---------- */

/* Number, label, and title above every chapter */
function ChapterHead({ n, label, title, titleId }) {
  return (
    <header className={styles.chHead}>
      <p className={styles.chLabel}>
        <span>{pad(n)}</span>
        {label}
      </p>
      {title && (
        <h2 id={titleId} className={styles.chTitle}>
          {title}
        </h2>
      )}
    </header>
  );
}

function Overview({ ch }) {
  return (
    <>
      {ch.text && <p className={styles.chLead}>{ch.text}</p>}
      {ch.services.length > 0 && (
        <div className={styles.services}>
          <p className={styles.subLabel}>{ch.servicesTitle}</p>
          <ul className={styles.chips}>
            {ch.services.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}

function Challenge({ ch }) {
  return (
    <ul className={styles.problems}>
      {ch.items.map((item) => (
        <li key={item}>
          <span className={styles.problemIco}>
            <Icon name="alert" />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Built({ ch }) {
  return (
    <>
      {ch.text && (
        <p className={`${shared.muted} ${styles.chText}`}>{ch.text}</p>
      )}
      <ul className={styles.features}>{ch.items.map(ticked)}</ul>
    </>
  );
}

function HardParts({ ch }) {
  return (
    <ol className={styles.hard}>
      {ch.items.map((item, i) => (
        <li key={item.title}>
          <span className={styles.hardNum}>{pad(i + 1)}</span>
          <div>
            <h3 className={styles.hardTitle}>{item.title}</h3>
            <p className={`${shared.muted} ${styles.hardText}`}>
              {item.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Solution({ ch }) {
  return (
    <>
      {ch.text && (
        <p className={`${shared.muted} ${styles.chText}`}>{ch.text}</p>
      )}
      {ch.image && <Stage src={ch.image} className={styles.solutionStage} />}
      {ch.items.length > 0 && (
        <ul className={styles.points}>{ch.items.map(ticked)}</ul>
      )}
    </>
  );
}

function StackGrid({ ch }) {
  return (
    <ul className={styles.stack}>
      {ch.items.map((tool) => {
        const inner = (
          <>
            <span className={styles.toolLogo}>
              {tool.image ? (
                <img
                  src={tool.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                tool.name.charAt(0)
              )}
            </span>
            <span className={styles.toolName}>{tool.name}</span>
          </>
        );
        return (
          <li key={tool.name}>
            {tool.url ? (
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.tool}
              >
                {inner}
              </a>
            ) : (
              <span className={styles.tool}>{inner}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

const BODIES = {
  overview: Overview,
  challenge: Challenge,
  built: Built,
  "hard-parts": HardParts,
  solution: Solution,
  stack: StackGrid,
};

/* The story: one chapter per part of the project, numbered */
export function CaseChapters({ chapters }) {
  return (
    <div className={styles.chapters}>
      {chapters.map((ch, i) => {
        const Body = BODIES[ch.id];
        return (
          <section
            key={ch.id}
            id={ch.id}
            className={styles.chapter}
            aria-labelledby={ch.title ? `${ch.id}-title` : undefined}
          >
            <Reveal>
              <ChapterHead
                n={i + 1}
                label={ch.label}
                title={ch.title}
                titleId={`${ch.id}-title`}
              />
            </Reveal>
            <Reveal className={styles.chBody}>
              <Body ch={ch} />
            </Reveal>
          </section>
        );
      })}
    </div>
  );
}

/* ---------- Next case study ---------- */
export function CaseNext({ data, back, labels, id }) {
  if (!data) return null;

  return (
    <section id={id} className={`${shared.wrap} ${shared.sec}`}>
      <Reveal from="zoom" className={styles.next}>
        <div className={styles.nextBody}>
          <div className={styles.nextTop}>
            <Eyebrow>{labels.label}</Eyebrow>
            <AppLink href={back.href} className={shared.tlink}>
              {back.label}
            </AppLink>
          </div>
          <span className={styles.nextSector}>{data.sector}</span>
          <AppLink href={data.href} className={styles.nextName}>
            {data.name}
            <span className={styles.nextArrow} aria-hidden="true">
              <Icon name="arrow" width={2.2} />
            </span>
          </AppLink>
          <p className={`${shared.muted} ${styles.nextText}`}>{data.text}</p>
          <PillButton href={data.href}>{labels.readLabel}</PillButton>
        </div>
        <AppLink
          href={data.href}
          className={styles.nextMedia}
          aria-hidden="true"
          tabIndex={-1}
        >
          <Stage src={data.image} className={styles.nextStage} />
        </AppLink>
      </Reveal>
    </section>
  );
}
