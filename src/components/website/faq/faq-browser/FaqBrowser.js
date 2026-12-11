"use client";

import { useEffect, useMemo, useState } from "react";
import { FaqData } from "@/data/pages/faq/FaqData";
import PillButton from "@/components/ui/pill-button/PillButton";
import styles from "./faq-browser.module.css";

const pad = (n) => String(n).padStart(2, "0");

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/* Wraps search matches in <mark>. */
function highlight(text, query) {
  if (!query) return text;
  const parts = text.split(new RegExp(`(${escapeRegExp(query)})`, "ig"));
  return parts.map((part, i) =>
    i % 2 ? <mark key={i}>{part}</mark> : part,
  );
}

const GROUPS = FaqData.groups.map((group, g) => ({
  ...group,
  num: pad(g + 1),
  items: group.items.map((item) => ({ ...item, id: slugify(item.question) })),
}));

const FIRST_ID = GROUPS[0]?.items[0]?.id;

export default function FaqBrowser() {
  const { search, aside } = FaqData;
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(() => new Set(FIRST_ID ? [FIRST_ID] : []));
  const [active, setActive] = useState(GROUPS[0]?.id);
  // While searching every match starts open; this tracks the ones closed by hand.
  const [searchClosed, setSearchClosed] = useState(() => new Set());

  const updateQuery = (value) => {
    setQuery(value);
    setSearchClosed(new Set());
  };

  const q = query.trim().toLowerCase();

  const groups = useMemo(() => {
    if (!q) return GROUPS;
    return GROUPS.map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          item.question.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q),
      ),
    }));
  }, [q]);

  const total = groups.reduce((sum, group) => sum + group.items.length, 0);

  // Open the question named in the URL hash (e.g. /faq#do-you-build-custom-ai-agents).
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id || !GROUPS.some((g) => g.items.some((item) => item.id === id))) {
      return;
    }
    setOpen((prev) => new Set(prev).add(id));
    requestAnimationFrame(() =>
      document.getElementById(id)?.scrollIntoView({ block: "center" }),
    );
  }, []);

  // Highlight the topic currently in view.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    GROUPS.forEach((group) => {
      const el = document.getElementById(group.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [q]);

  const toggle = (id) =>
    (q ? setSearchClosed : setOpen)((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className={styles.layout}>
      <div className={styles.side}>
        <nav className={styles.nav} aria-label="FAQ topics">
          <p className={styles.navLabel}>Topics</p>
          <ol>
            {groups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className={active === group.id ? styles.navActive : ""}
                  aria-current={active === group.id ? "true" : undefined}
                >
                  <span className={styles.navNum}>{group.num}</span>
                  <span className={styles.navTitle}>{group.title}</span>
                  <span className={styles.navCount}>{group.items.length}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <aside className={styles.aside}>
          <span className={styles.asideIco} aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
              <path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.4" />
              <path d="M12 16.6h.01" />
            </svg>
          </span>
          <h2 className={styles.asideTitle}>{aside.title}</h2>
          <p className={styles.asideText}>{aside.text}</p>
          <PillButton
            href={aside.cta.href}
            prefetch={false}
            className={styles.asideBtn}
          >
            {aside.cta.label}
          </PillButton>
        </aside>
      </div>

      <div className={styles.main}>
        <div className={styles.search}>
          <svg
            className={styles.searchIco}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.6-3.6" />
          </svg>
          <label htmlFor="faq-search" className={styles.srOnly}>
            {search.label}
          </label>
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => updateQuery(e.target.value)}
            placeholder={search.placeholder}
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              className={styles.clear}
              onClick={() => updateQuery("")}
              aria-label={search.clear}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          )}
        </div>
        <p className={styles.srOnly} role="status" aria-live="polite">
          {q ? `${total} matching question${total === 1 ? "" : "s"}` : ""}
        </p>

        {total === 0 && (
          <div className={styles.empty}>
            <p>{search.empty}</p>
            <button type="button" onClick={() => updateQuery("")}>
              {search.clear}
            </button>
          </div>
        )}

        {groups.map((group) =>
          group.items.length ? (
            <section
              key={group.id}
              id={group.id}
              className={styles.group}
              aria-labelledby={`${group.id}-title`}
            >
              <header className={styles.groupHead}>
                <span className={styles.groupNum} aria-hidden="true">
                  {group.num}
                </span>
                <h2 id={`${group.id}-title`}>{group.title}</h2>
                <span className={styles.groupLine} aria-hidden="true" />
              </header>

              <ul className={styles.list}>
                {group.items.map((item) => {
                  const isOpen = q
                    ? !searchClosed.has(item.id)
                    : open.has(item.id);
                  return (
                    <li
                      key={item.id}
                      id={item.id}
                      className={`${styles.qa} ${isOpen ? styles.open : ""}`}
                    >
                      <h3 className={styles.q}>
                        <button
                          type="button"
                          id={`${item.id}-q`}
                          aria-expanded={isOpen}
                          aria-controls={`${item.id}-a`}
                          onClick={() => toggle(item.id)}
                        >
                          <span>{highlight(item.question, q)}</span>
                          <span className={styles.sign} aria-hidden="true" />
                        </button>
                      </h3>
                      <div
                        id={`${item.id}-a`}
                        role="region"
                        aria-labelledby={`${item.id}-q`}
                        className={styles.panel}
                        inert={!isOpen}
                      >
                        <div className={styles.panelInner}>
                          <p className={styles.ans}>
                            {highlight(item.answer, q)}
                          </p>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          ) : null,
        )}
      </div>
    </div>
  );
}
