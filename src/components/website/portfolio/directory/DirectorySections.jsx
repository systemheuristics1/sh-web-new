import { useState } from "react";
import AppLink from "../../../ui/app-link/AppLink";
import Reveal from "../../../ui/reveal/Reveal";
import shared from "../../home/home-shared.module.css";
import { Icon } from "../../services/landing/servicesIcons";
import { Head } from "../../topics/TopicSections";
import cases from "../landing/case-studies.module.css";
import { Stage } from "../landing/CaseStudiesSections";
import styles from "./directory.module.css";

/* Project directory (/private-portfolio, redesign): every project as a card
   grid with a search box and the Case studies page's filter chips.
   Copy: data/pages/portfolio/CaseStudiesPageData.jsx (PrivatePortfolioPageData) */

// Lower case, accents and punctuation dropped, for forgiving search
const norm = (s = "") =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const haystack = (it) =>
  norm([it.name, it.client, it.sector, it.text, ...it.tools].join(" "));

function DirectoryCard({ item, index, readLabel }) {
  return (
    <Reveal as="li" delay={(index % 3) + 1} className={styles.card}>
      <Stage src={item.image} className={styles.cardStage} />
      <div className={styles.cardBody}>
        <p className={styles.cardSector}>{item.sector}</p>
        <h3 className={styles.cardName}>
          {/* The link covers the whole card */}
          <AppLink href={item.href} className={styles.cardLink}>
            {item.name}
          </AppLink>
        </h3>
        {item.client && <p className={styles.cardClient}>{item.client}</p>}
        <p className={`${shared.muted} ${styles.cardText}`}>{item.text}</p>
        {item.stack.length > 0 && (
          <ul className={styles.stack}>
            {item.stack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}
        <span className={styles.cardMore} aria-hidden="true">
          {readLabel}
          <Icon name="arrow" width={2.2} />
        </span>
      </div>
    </Reveal>
  );
}

export function ProjectDirectory({ id, data }) {
  const [filter, setFilter] = useState(data.filters[0]?.id || "all");
  const [query, setQuery] = useState("");

  const words = norm(query).split(" ").filter(Boolean);
  const shown = data.items.filter(
    (it) =>
      it.kinds.includes(filter) && words.every((w) => haystack(it).includes(w)),
  );

  const clear = () => {
    setQuery("");
    setFilter(data.filters[0]?.id || "all");
  };

  return (
    <section id={id} className={`${shared.wrap} ${shared.sec}`}>
      <Head data={data} />

      <Reveal className={styles.tools}>
        <label className={styles.search}>
          <span className={styles.srOnly}>{data.searchLabel}</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={data.searchPlaceholder}
            autoComplete="off"
          />
        </label>

        <div
          className={`${cases.filters} ${styles.filters}`}
          role="group"
          aria-label={data.filterLabel}
        >
          {data.filters.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`${cases.filter} ${filter === f.id ? cases.filterOn : ""}`}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
              <span className={cases.filterCount}>{f.count}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <p className={styles.count} aria-live="polite">
        {data.countLabel(shown.length)}
      </p>

      {shown.length > 0 ? (
        <ul className={styles.grid}>
          {shown.map((it, i) => (
            <DirectoryCard
              key={it.id}
              item={it}
              index={i}
              readLabel={data.readLabel}
            />
          ))}
        </ul>
      ) : (
        <div className={styles.empty}>
          <p className={shared.muted}>{data.emptyText}</p>
          <button type="button" className={styles.clear} onClick={clear}>
            {data.clearLabel}
          </button>
        </div>
      )}
    </section>
  );
}
