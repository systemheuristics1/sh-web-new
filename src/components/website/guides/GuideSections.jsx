import { GuidesCommon, guidesOn } from "../../../data/pages/guides/GuidesData";
import AppLink from "../../ui/app-link/AppLink";
import Eyebrow from "../../ui/eyebrow/Eyebrow";
import PillButton from "../../ui/pill-button/PillButton";
import Reveal from "../../ui/reveal/Reveal";
import HeroBackdrop from "../home/home-hero/HeroBackdrop";
import hero from "../home/home-hero/home-hero.module.css";
import shared from "../home/home-shared.module.css";
import { Icon, Tick } from "../services/landing/servicesIcons";
import { Head } from "../topics/TopicSections";
import topics from "../topics/topics.module.css";
import styles from "./guides.module.css";

/* Sections of a guide page (/guides/<slug>). Every guide is answer-first:
   the hero gives the short answer under the question, and each section
   opens with its own one- or two-sentence answer. Copy: GuidesData.jsx */

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/* Hero: breadcrumb (Guides / Guide), the question, the short answer */
export function GuideHero({ guide }) {
  const { breadcrumb, cta } = GuidesCommon;

  return (
    <section
      className={`${hero.hero} ${topics.hero} ${topics.heroCompact}`}
    >
      <HeroBackdrop />
      <div className={`${shared.wrap} ${hero.inner}`}>
        <div className={hero.hc}>
          <nav
            aria-label="Breadcrumb"
            className={hero.ld}
            style={{ animationDelay: ".05s" }}
          >
            <Eyebrow className={styles.crumbs}>
              <AppLink href={breadcrumb.href}>{breadcrumb.label}</AppLink>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Guide</span>
            </Eyebrow>
          </nav>
          <h1
            className={`${hero.h1} ${hero.ld}`}
            style={{ animationDelay: ".15s" }}
          >
            <span className={`${hero.block} ${hero.lt}`}>
              {guide.headingLead}
            </span>{" "}
            <span className={`${hero.block} ${topics.heroAccent}`}>
              {guide.headingAccent}
            </span>
          </h1>
          <p
            className={`${shared.muted} ${hero.lead} ${topics.heroLead} ${hero.ld}`}
            style={{ animationDelay: ".3s" }}
          >
            {guide.answer}
          </p>
          <div
            className={`${topics.heroCta} ${hero.ld}`}
            style={{ animationDelay: ".42s" }}
          >
            <PillButton href={cta.href} size="lg">
              {cta.label}
            </PillButton>
            {guide.link && (
              <AppLink href={guide.link.href} className={shared.tlink}>
                {guide.link.label}
              </AppLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Key facts, the comparison table (when the guide has one) and the
   question-by-question sections */
export function GuideArticle({ guide }) {
  return (
    <article className={`${shared.wrap} ${styles.factsWrap}`}>
      <Reveal>
        <p className={styles.factsLabel}>{GuidesCommon.factsLabel}</p>
        <dl className={styles.facts}>
          {guide.facts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      {guide.table && (
        <Reveal className={styles.tableWrap}>
          <table className={styles.table}>
            <caption>{guide.table.caption}</caption>
            <thead>
              <tr>
                {guide.table.columns.map((col, i) => (
                  <th key={col || i} scope="col">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {guide.table.rows.map(([label, ...cells]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  {cells.map((cell, i) => (
                    // data-label names the column when rows stack on phones
                    <td key={i} data-label={guide.table.columns[i + 1]}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      )}

      <div className={`${styles.article} ${styles.body}`}>
        {guide.sections.map((part) => (
          <Reveal as="section" key={part.heading} className={styles.part}>
            <h2 className={styles.partTitle}>{part.heading}</h2>
            <p className={styles.answer}>{part.answer}</p>
            {part.points && (
              <ul className={styles.points}>
                {part.points.map((point) => (
                  <li key={point}>
                    <span className={topics.tick}>
                      <Tick />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
            {part.text && (
              <p className={`${shared.muted} ${styles.text}`}>{part.text}</p>
            )}
            {part.link && (
              <AppLink
                href={part.link.href}
                className={`${topics.pathLink} ${styles.partLink}`}
              >
                {part.link.label}
                <Icon name="arrow" width={2.2} />
              </AppLink>
            )}
          </Reveal>
        ))}
        <p className={styles.updated}>
          <AppLink href={GuidesCommon.byline.href} rel="author">
            {GuidesCommon.byline.label}
          </AppLink>
          {guide.updated && (
            <>
              {" · "}
              {GuidesCommon.updatedLabel}:{" "}
              <time dateTime={guide.updated}>{formatDate(guide.updated)}</time>
            </>
          )}
        </p>
      </div>
    </article>
  );
}

/* Short questions and answers, all open (no accordion), so every answer
   is on the page */
export function GuideQuestions({ guide }) {
  if (!guide.faq?.length) return null;

  return (
    <section id="questions" className={`${shared.wrap} ${shared.sec}`}>
      <Head data={GuidesCommon.faq} />
      <Reveal className={styles.qa}>
        {guide.faq.map((item) => (
          <div key={item.question} className={styles.qaItem}>
            <h3>{item.question}</h3>
            <p className={shared.muted}>{item.answer}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

/* Links to the related service, topic pages and other guides */
export function GuideRelated({ guide }) {
  if (!guide.related?.length) return null;

  return (
    <section id="related" className={`${shared.wrap} ${shared.sec}`}>
      <Head data={GuidesCommon.related} />
      <ul className={styles.related}>
        {guide.related.map((item, i) => (
          <Reveal as="li" key={item.href} delay={i + 1}>
            <AppLink href={item.href} className={styles.relatedLink}>
              {item.label}
              <Icon name="arrow" width={2.2} />
            </AppLink>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* "Guides" block on a service or topic page: the guides listed for that
   page in GUIDES_ON, and a link to all guides */
export function GuideLinks({ page }) {
  const guides = guidesOn(page);
  if (!guides.length) return null;
  const { links } = GuidesCommon;

  return (
    <section id="guides" className={`${shared.wrap} ${shared.sec}`}>
      <Head data={links} />
      <ul className={styles.related}>
        {guides.map((guide, i) => (
          <Reveal as="li" key={guide.slug} delay={i + 1}>
            <AppLink
              href={`/guides/${guide.slug}`}
              className={styles.relatedLink}
            >
              {guide.question}
              <Icon name="arrow" width={2.2} />
            </AppLink>
          </Reveal>
        ))}
      </ul>
      <p className={styles.allGuides}>
        <AppLink href={GuidesCommon.breadcrumb.href} className={shared.tlink}>
          {links.allLabel}
        </AppLink>
      </p>
    </section>
  );
}

/* The list of guides on /guides: each question with its short answer */
export function GuidesList({ data, guides }) {
  return (
    <section id="guides" className={`${shared.wrap} ${shared.sec}`}>
      <Head data={data} />
      <ul className={styles.list}>
        {guides.map((guide, i) => (
          <Reveal as="li" key={guide.slug} delay={(i % 2) + 1}>
            <AppLink href={`/guides/${guide.slug}`} className={styles.listCard}>
              <h3 className={styles.listTitle}>{guide.question}</h3>
              <p className={`${shared.muted} ${styles.listText}`}>
                {guide.answer}
              </p>
              <span className={styles.listMore}>
                {GuidesCommon.readLabel}
                <Icon name="arrow" width={2.2} />
              </span>
            </AppLink>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
