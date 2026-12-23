import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import AppLink from "../../../ui/app-link/AppLink";
import Eyebrow from "../../../ui/eyebrow/Eyebrow";
import PillButton from "../../../ui/pill-button/PillButton";
import Reveal from "../../../ui/reveal/Reveal";
import { CountTo } from "../../about-us/landing/AboutSections";
import HeroBackdrop from "../../home/home-hero/HeroBackdrop";
import hero from "../../home/home-hero/home-hero.module.css";
import cta from "../../home/home-final-cta/home-final-cta.module.css";
import shared from "../../home/home-shared.module.css";
import { pad } from "../../services/landing/servicesUtils";
import { Icon, Tick } from "../../services/landing/servicesIcons";
import { Head } from "../../topics/TopicSections";
import styles from "./careers.module.css";

/* Careers page sections (redesign): hero with a "now hiring" card, the open
   roles with team filters and a window with each role's details, and a
   closing band for sending a resume. Copy: data/pages/careers/CareersData.jsx
   (CareersPageData) */

/* Smooth scroll to a section, clear of the fixed nav */
function useScrollTo() {
  const lenis = useLenis();
  return (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -100 });
    else el.scrollIntoView({ behavior: "smooth" });
  };
}

/* ---------- Hero: text left, "now hiring" card right ---------- */
export function CareersHero({ data, roles, onPick }) {
  const scrollTo = useScrollTo();
  const total = roles.items.length;
  const teams = roles.filters.filter((f) => f.id !== "All");
  const most = Math.max(1, ...teams.map((t) => t.count));

  // In-page links: scroll smoothly instead of jumping
  const jump = (href) => (e) => {
    e.preventDefault();
    scrollTo(href.slice(1));
  };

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
            <PillButton
              href={data.cta.href}
              size="lg"
              onClick={jump(data.cta.href)}
            >
              {data.cta.label}
            </PillButton>
            <AppLink
              href={data.link.href}
              className={shared.tlink}
              onClick={jump(data.link.href)}
            >
              {data.link.label}
            </AppLink>
          </div>
        </div>

        <div
          className={`${styles.hiring} ${hero.ld}`}
          style={{ animationDelay: ".35s" }}
        >
          <p className={styles.hiringLabel}>
            <span className={styles.pulse} aria-hidden="true" />
            {data.cardLabel}
          </p>
          <p className={styles.hiringCount}>
            <span className={styles.hiringNum}>
              <CountTo value={total} />
            </span>
            <span className={styles.hiringUnit}>{data.cardCount(total)}</span>
          </p>

          {/* One row per team: pick it to filter the roles below */}
          <ul className={styles.teams}>
            {teams.map((t) => (
              <li key={t.id}>
                <button
                  type="button"
                  className={styles.team}
                  onClick={() => {
                    onPick(t.id);
                    scrollTo("roles");
                  }}
                >
                  <span className={styles.teamName}>{t.label}</span>
                  <span className={styles.teamBar} aria-hidden="true">
                    <span style={{ width: `${(t.count / most) * 100}%` }} />
                  </span>
                  <span className={styles.teamNum}>{t.count}</span>
                  <Icon name="arrow" width={2.2} className={styles.teamArrow} />
                </button>
              </li>
            ))}
          </ul>

          <ul className={styles.facts}>
            {data.cardFacts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- Open roles ---------- */
const META_ICONS = {
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  building: (
    <>
      <path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M3 21h18" />
      <path d="M8 7h4M8 11h4M8 15h4" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
};

function MetaIcon({ name }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {META_ICONS[name]}
    </svg>
  );
}

function RoleMeta({ role }) {
  return (
    <ul className={styles.meta}>
      <li>
        <MetaIcon name="clock" />
        {role.employment}
      </li>
      <li>
        <MetaIcon name="building" />
        {role.type}
      </li>
      <li title={role.location}>
        <MetaIcon name="pin" />
        {role.city}
      </li>
    </ul>
  );
}

function RoleCard({ role, index, label, onOpen }) {
  return (
    <Reveal as="li" delay={(index % 2) + 1} className={styles.role}>
      <span className={styles.roleNum}>{pad(index + 1)}</span>
      <div className={styles.roleMain}>
        <p className={styles.roleCat}>{role.category}</p>
        <h3 className={styles.roleTitle}>
          {/* The whole card opens the role (this button covers it) */}
          <button
            type="button"
            className={styles.roleOpen}
            onClick={() => onOpen(role.slug)}
            aria-haspopup="dialog"
          >
            {role.title}
          </button>
        </h3>
        <p className={`${shared.muted} ${styles.roleText}`}>{role.text}</p>
        <RoleMeta role={role} />
      </div>
      <span className={styles.roleBtn} aria-hidden="true">
        {label}
        <Icon name="arrow" width={2.2} />
      </span>
    </Reveal>
  );
}

const slugFromHash = (items) => {
  if (typeof window === "undefined") return null;
  const hash = decodeURIComponent(window.location.hash.slice(1));
  return items.some((r) => r.slug === hash) ? hash : null;
};

/* Keep the open role in the address (#slug) so it can be shared; the
   router's own history state is kept */
const setHash = (slug) => {
  const { pathname, search } = window.location;
  window.history.replaceState(
    window.history.state,
    "",
    `${pathname}${search}${slug ? `#${slug}` : ""}`,
  );
};

export function CareerRoles({ id, data, labels, filter, setFilter }) {
  const [open, setOpen] = useState(null);
  // A shared link (#slug) opens its role; read after the first render, as the
  // server doesn't know the hash
  useEffect(() => {
    const slug = slugFromHash(data.items);
    // Syncing from the address bar, which only exists in the browser
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (slug) setOpen(slug);
  }, [data.items]);
  const matching =
    filter === "All"
      ? data.items
      : data.items.filter((r) => r.category === filter);
  const role = data.items.find((r) => r.slug === open) || null;

  const show = (slug) => {
    setOpen(slug);
    setHash(slug);
  };
  const hide = () => {
    setOpen(null);
    setHash(null);
  };

  return (
    <section id={id} className={`${shared.wrap} ${shared.sec}`}>
      <Head data={data} />

      <Reveal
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
            onClick={() => setFilter(f.id)}
          >
            {f.label}
            <span className={styles.filterCount}>{f.count}</span>
          </button>
        ))}
      </Reveal>

      {matching.length > 0 ? (
        <ol className={styles.roles} key={filter}>
          {matching.map((r, i) => (
            <RoleCard
              key={r.slug}
              role={r}
              index={i}
              label={data.viewLabel}
              onOpen={show}
            />
          ))}
        </ol>
      ) : (
        <p className={`${shared.muted} ${styles.empty}`}>{data.emptyText}</p>
      )}

      <p className={`${shared.muted} ${styles.eeo}`}>
        <Icon name="shield" />
        {data.eeo}
      </p>

      <RoleDialog role={role} labels={labels} onClose={hide} />
    </section>
  );
}

/* ---------- Role details window ---------- */
function TickList({ items, plain = false }) {
  return (
    <ul className={`${styles.ticks} ${plain ? styles.ticksPlain : ""}`}>
      {items.map((item) => (
        <li key={item}>
          <span className={styles.tick}>
            {plain ? <span className={styles.dot} /> : <Tick />}
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function RoleDialog({ role, labels, onClose }) {
  const ref = useRef(null);
  const bodyRef = useRef(null);
  const downOnBackdrop = useRef(false);
  const lenis = useLenis();

  // Open as a modal (focus kept inside, Esc closes, focus goes back after)
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (role) {
      if (!d.open) d.showModal();
      if (bodyRef.current) bodyRef.current.scrollTop = 0;
    } else if (d.open) {
      d.close();
    }
  }, [role]);

  // The page behind stays still while the window is open
  useEffect(() => {
    if (!role) return undefined;
    const html = document.documentElement;
    const before = html.style.overflow;
    html.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      html.style.overflow = before;
      lenis?.start();
    };
  }, [role, lenis]);

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-labelledby="role-title"
      data-lenis-prevent
      onClose={() => role && onClose()}
      // A click on the dimmed area (not a drag that ends there) closes it
      onMouseDown={(e) => {
        downOnBackdrop.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (downOnBackdrop.current && e.target === e.currentTarget) onClose();
      }}
    >
      {role && (
        <div className={styles.dlg}>
          <header className={styles.dlgHead}>
            <div className={styles.dlgHeadText}>
              <p className={styles.roleCat}>{role.category}</p>
              <h2 id="role-title" className={styles.dlgTitle}>
                {role.title}
              </h2>
              <RoleMeta role={role} />
            </div>
            <button
              type="button"
              className={styles.close}
              onClick={onClose}
              aria-label={labels.closeLabel}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </header>

          <div className={styles.dlgBody} ref={bodyRef}>
            <section className={styles.part}>
              <h3 className={styles.partTitle}>{labels.summary}</h3>
              <p className={styles.partText}>{role.summary}</p>
            </section>

            {role.responsibilities.length > 0 && (
              <section className={styles.part}>
                <h3 className={styles.partTitle}>{labels.responsibilities}</h3>
                <TickList items={role.responsibilities} />
              </section>
            )}

            <div className={styles.partCols}>
              {role.required.length > 0 && (
                <section className={styles.part}>
                  <h3 className={styles.partTitle}>{labels.required}</h3>
                  <TickList items={role.required} />
                </section>
              )}
              {role.preferred.length > 0 && (
                <section className={styles.part}>
                  <h3 className={styles.partTitle}>{labels.preferred}</h3>
                  <TickList items={role.preferred} plain />
                </section>
              )}
            </div>

            {role.attributes && (
              <section className={styles.part}>
                <h3 className={styles.partTitle}>{labels.attributes}</h3>
                <p className={styles.partText}>{role.attributes}</p>
              </section>
            )}

            {role.offer.length > 0 && (
              <section className={styles.part}>
                <h3 className={styles.partTitle}>{labels.offer}</h3>
                <ul className={styles.offer}>
                  {role.offer.map((o) => (
                    <li key={o}>
                      <span className={styles.tick}>
                        <Tick />
                      </span>
                      {o}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {role.about && (
              <section className={`${styles.part} ${styles.about}`}>
                <h3 className={styles.partTitle}>{labels.about}</h3>
                <p className={styles.partText}>{role.about}</p>
              </section>
            )}
          </div>

          <footer className={styles.dlgFoot}>
            <div>
              <p className={styles.applyTitle}>{labels.applyTitle}</p>
              <p className={styles.applyText}>{labels.applyText(role)}</p>
            </div>
            <div className={styles.mail} title={labels.applyHint}>
              {labels.email}
            </div>
          </footer>
        </div>
      )}
    </dialog>
  );
}

/* ---------- Closing band: send a resume ---------- */
export function CareerResume({ id, data }) {
  return (
    <section id={id} className={`${shared.wrap} ${cta.cta}`}>
      <Reveal from="zoom" className={cta.box}>
        <span className={`${cta.sh} ${cta.s1}`} aria-hidden="true" />
        <span className={`${cta.sh} ${cta.s2}`} aria-hidden="true" />
        <span className={`${cta.sh} ${cta.s3}`} aria-hidden="true" />

        <div className={cta.inner}>
          <h2 className={`${shared.h2} ${cta.title} ${styles.bandTitle}`}>
            {data.headingLead}{" "}
            <span className={cta.it}>{data.headingAccent}</span>
          </h2>
          <p className={cta.desc}>{data.description}</p>
          <div className={`${styles.mail} ${styles.mailBand}`}>
            <span className={styles.mailLabel}>{data.emailLabel}</span>
            {data.email}
          </div>
          <p className={cta.note}>{data.note}</p>
        </div>
      </Reveal>
    </section>
  );
}
