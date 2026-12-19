"use client";

import Link from "next/link";
import { MasterWorkImage } from "./MasterWorkImage";
import { useLocale } from "./LocaleProvider";
import {
  isForeignLocale,
  localizeCraftTag,
  localizeMaster,
  localizeSourceLabel,
  localizeWork,
} from "@/lib/i18n/content";
import type { Master } from "@/lib/masters";

const dash = (v: string | null) => (v && v.trim() ? v : "—");

export function MasterChapter({
  m,
  idx,
  total,
  prev,
  next,
}: {
  m: Master;
  idx: number;
  total: number;
  prev: Master | null;
  next: Master | null;
}) {
  const { locale, messages, fmt } = useLocale();
  const t = messages.masters;
  const lm = localizeMaster(m, locale);
  const foreign = isForeignLocale(locale);
  const works = m.works.map((w, i) => localizeWork(m.slug, i, w, locale));

  return (
    <>
      <section className="master-hero">
        <div className="master-hero-inner">
          <div className="master-hero-top">
            <Link href="/masters" className="master-back">
              {t.back}
            </Link>
            <span className="master-hero-no">
              CHAPTER {String(idx + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>
          <div className="master-hero-grid">
            <div>
              {m.featured && (
                <div className="master-kicker">
                  <span className="master-seal-dot" aria-hidden="true" />
                  {t.featuredChapter}
                </div>
              )}
              <h1 className="master-hero-name">
                {lm.name}
                <span>{lm.secondaryName}</span>
              </h1>
              <p className="master-hero-summary">{lm.summary}</p>
            </div>
            <dl className="master-facts">
              <div>
                <dt>{t.era}</dt>
                <dd>{lm.era}</dd>
              </div>
              <div>
                <dt>{t.region}</dt>
                <dd>{lm.region}</dd>
              </div>
              <div>
                <dt>{t.craft}</dt>
                <dd className="master-chips">
                  {m.craftFocus.map((c, i) => (
                    <span key={c}>{lm.craftFocus[i] ?? localizeCraftTag(c, locale)}</span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>{t.verified}</dt>
                <dd>{fmt(t.items, { n: m.works.length })}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="master-chapter">
        {foreign && (
          <p className="original-note" role="note">
            {t.originalNote}
          </p>
        )}
        <section className="master-bio">
          <div className="master-sec-head">
            <h2>Biography &amp; Lineage</h2>
            <span>{t.bio}</span>
          </div>
          <p>{lm.bio}</p>
        </section>

        <section className="master-works" aria-labelledby="works-title">
          <div className="master-sec-head">
            <h2 id="works-title">Selected Works</h2>
            <span>{fmt(t.worksTitle, { n: m.works.length })}</span>
          </div>
          <ol className="master-work-list">
            {works.map((w, i) => (
              <li key={i} className={"master-work" + (w.imageUrl ? " has-image" : "")}>
                <div className="master-work-no">{String(i + 1).padStart(2, "0")}</div>
                <div className="master-work-main">
                  <h3 className="master-work-title">{w.title}</h3>
                  <dl className="master-work-specs">
                    <div>
                      <dt>{t.year}</dt>
                      <dd>{dash(w.year)}</dd>
                    </div>
                    <div>
                      <dt>{t.medium}</dt>
                      <dd>{dash(w.medium)}</dd>
                    </div>
                    {w.dimensions && (
                      <div>
                        <dt>{t.dimensions}</dt>
                        <dd>{w.dimensions}</dd>
                      </div>
                    )}
                    {w.exhibitionOrCollection && (
                      <div>
                        <dt>{t.exhibition}</dt>
                        <dd>{w.exhibitionOrCollection}</dd>
                      </div>
                    )}
                  </dl>
                  {w.note && <p className="master-work-note">{w.note}</p>}
                  <a className="master-work-source" href={w.sourceUrl} target="_blank" rel="noopener noreferrer">
                    <span className="mws-label">{t.source}</span>
                    <span>{w.sourceName}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
                {w.imageUrl && (
                  <MasterWorkImage
                    src={w.imageUrl}
                    alt={lm.name + "《" + w.title + "》"}
                    credit={w.imageCredit}
                    sourcePage={w.imageSourcePage}
                  />
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="master-sources" aria-labelledby="sources-title">
          <div className="master-sec-head">
            <h2 id="sources-title">Sources</h2>
            <span id="sources-title-zh">{t.sourcesTitle}</span>
          </div>
          <ol className="master-source-list">
            {m.sources.map((s, i) => (
              <li key={s.url}>
                <span className="ms-no">{String(i + 1).padStart(2, "0")}</span>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {localizeSourceLabel(m.slug, i, s.label, locale)}
                </a>
                {s.n && <span className="ms-index">{fmt(t.indexNo, { n: s.n })}</span>}
              </li>
            ))}
          </ol>
        </section>

        <nav className="master-nav" aria-label={t.navAria}>
          <div>
            {prev && (
              <Link href={"/masters/" + prev.slug}>
                <span className="dir">{t.prev}</span>
                <span className="t">{localizeMaster(prev, locale).name}</span>
              </Link>
            )}
          </div>
          <Link href="/masters" className="master-nav-index">
            {t.backIndex}
          </Link>
          <div className="next">
            {next && (
              <Link href={"/masters/" + next.slug}>
                <span className="dir">{t.next}</span>
                <span className="t">{localizeMaster(next, locale).name}</span>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </>
  );
}
