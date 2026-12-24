import { useEffect, useRef, useState } from "react";
import AppLink from "../../../ui/app-link/AppLink";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import PillButton from "../../../ui/pill-button/PillButton";
import Reveal from "../../../ui/reveal/Reveal";
import { CountTo } from "../../about-us/landing/AboutSections";
import HeroBackdrop from "../../home/home-hero/HeroBackdrop";
import hero from "../../home/home-hero/home-hero.module.css";
import shared from "../../home/home-shared.module.css";
import { pad } from "../../services/landing/servicesUtils";
import { Head } from "../../topics/TopicSections";
import styles from "./case-studies.module.css";

/* Case studies page sections (redesign): a split hero with the track record,
   then every project as a filterable list of alternating rows, a few at a
   time with a "Load more" button. The closing call to action is the home
   page section; see CaseStudiesMain.jsx.
   Copy: data/pages/portfolio/CaseStudiesPageData.jsx */

/* A project picture shown whole (the pictures are cut-out collages of
   different shapes), centred on a soft dotted backdrop. Hides itself if the
   picture fails to load. Also used by the case study page. */
// `alt` describes the picture where it stands alone (the case study hero);
// next to the project's name it stays empty, so it isn't read twice
export function Stage({ src, className = "", eager = false, alt = "" }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;

  return (
    <span className={`${styles.stage} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        onError={() => setFailed(true)}
      />
    </span>
  );
}

/* ---------- Hero: text on the left, the track record on the right ---------- */
export function CasesHero({ data }) {
  return (
    <section className={`${hero.hero} ${styles.hero}`}>
      <HeroBackdrop />
      <div className={`${shared.wrap} ${hero.inner} ${styles.heroInner}`}>
        <div className={styles.heroText}>
          <Eyebrow className={hero.ld} style={{ animationDelay: ".05s" }}>
            {data.eyebrow}
          </Eyebrow>
          <h1
            className={`${styles.heroTitle} ${hero.ld}`}
            style={{ animationDelay: ".15s" }}
          >
            <span>{data.headingLead}</span>
            <span className={styles.heroAccent}>{data.headingAccent}</span>
          </h1>
          <p
            className={`${shared.muted} ${styles.heroLead} ${hero.ld}`}
            style={{ animationDelay: ".3s" }}
          >
            {data.description}
          </p>
          <div
            className={`${styles.heroCta} ${hero.ld}`}
            style={{ animationDelay: ".42s" }}
          >
            <PillButton href={data.cta.href} size="lg">
              {data.cta.label}
            </PillButton>
            <AppLink href={data.link.href} className={shared.tlink}>
              {data.link.label}
            </AppLink>
          </div>
        </div>

        <div
          className={`${styles.record} ${hero.ld}`}
          style={{ animationDelay: ".35s" }}
        >
          <p className={styles.recordLabel}>{data.statsLabel}</p>
          <ul className={styles.recordGrid}>
            {data.stats.map((s) => (
              <li key={s.label} className={styles.recordItem}>
                <span className={styles.recordValue}>
                  <CountTo value={s.value} />
                  <span className={styles.recordSuffix}>{s.suffix}</span>
                </span>
                <span className={styles.recordText}>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Projects: filter chips, then one row per project ---------- */
function CaseRow({ item, index, total, labels }) {
  return (
    <li className={styles.row}>
      <Reveal from="zoom" className={styles.rowMedia}>
        <AppLink
          href={item.href}
          className={styles.rowMediaLink}
          aria-hidden="true"
          tabIndex={-1}
        >
          <Stage
            src={item.image}
            className={styles.rowStage}
            eager={index === 0}
          />
          {item.featured && (
            <span className={styles.badge}>{labels.featuredLabel}</span>
          )}
        </AppLink>
      </Reveal>

      <Reveal className={styles.rowBody}>
        <p className={styles.rowIndex}>
          <span className={styles.rowNum}>
            {pad(index + 1)} / {pad(total)}
          </span>
          <span className={styles.rowSector}>{item.sector}</span>
        </p>
        <h3 className={styles.rowName}>
          <AppLink href={item.href}>{item.name}</AppLink>
        </h3>
        <p className={`${shared.muted} ${styles.rowText}`}>{item.text}</p>

        <dl className={styles.rowFacts}>
          {item.client && (
            <div>
              <dt>{labels.clientLabel}</dt>
              <dd>{item.client}</dd>
            </div>
          )}
          {item.stack.length > 0 && (
            <div>
              <dt>{labels.stackLabel}</dt>
              <dd>{item.stack.join(", ")}</dd>
            </div>
          )}
        </dl>

        <PillButton href={item.href}>{labels.readLabel}</PillButton>
      </Reveal>
    </li>
  );
}

export function CaseList({ data, id }) {
  const [filter, setFilter] = useState(data.filters[0]?.id || "all");
  const [limit, setLimit] = useState(data.pageSize);
  const listRef = useRef(null);
  const focusFrom = useRef(-1);

  const matching = data.items.filter((it) => it.kinds.includes(filter));
  const shown = matching.slice(0, limit);
  const left = matching.length - shown.length;

  const pick = (next) => {
    setFilter(next);
    setLimit(data.pageSize);
  };

  const loadMore = () => {
    focusFrom.current = shown.length;
    setLimit((n) => n + data.pageSize);
  };

  // After "Load more", move keyboard focus to the first new project
  useEffect(() => {
    const at = focusFrom.current;
    if (at < 0) return;
    focusFrom.current = -1;
    listRef.current?.children[at]
      ?.querySelector("h3 a")
      ?.focus({ preventScroll: true });
  }, [limit]);

  return (
    <section id={id} className={`${shared.wrap} ${shared.sec}`}>
      <Head data={data} />

      <div
        className={styles.filters}
        role="group"
        aria-label={data.filterLabel}
      >
        {data.filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`${styles.filter} ${filter === f.id ? styles.filterOn : ""}`}
            aria-pressed={filter === f.id}
            onClick={() => pick(f.id)}
          >
            {f.label}
            <span className={styles.filterCount}>{f.count}</span>
          </button>
        ))}
      </div>

      {/* Keyed by filter, so the rows come in fresh after a change */}
      <ol className={styles.rows} key={filter} ref={listRef}>
        {shown.map((item, i) => (
          <CaseRow
            key={item.id}
            item={item}
            index={i}
            total={matching.length}
            labels={data}
          />
        ))}
      </ol>

      <div className={styles.more}>
        <p className={styles.moreCount} aria-live="polite">
          {data.shownLabel(shown.length, matching.length)}
        </p>
        <span className={styles.moreBar} aria-hidden="true">
          <span
            style={{
              width: `${(shown.length / Math.max(matching.length, 1)) * 100}%`,
            }}
          />
        </span>
        {left > 0 && (
          <button type="button" className={styles.moreBtn} onClick={loadMore}>
            {data.moreLabel}
            <span className={styles.moreLeft}>
              +{Math.min(left, data.pageSize)}
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
