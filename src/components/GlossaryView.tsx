"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { PlateLightbox, type LightboxSlide } from "./PlateLightbox";
import {
  GLOSSARY_FEATURED_PLATES,
  V2_UI,
  pickV2Text,
  type GlossaryGroup,
  type GlossaryTerm,
} from "@/lib/v2Content";

function pickTermEntry(term: GlossaryTerm, locale: string) {
  if (locale === "zh-CN") return term["zh-CN"];
  if (locale === "zh-HK") {
    const clean = (s: string) =>
      s
        .replaceAll("温", "溫")
        .replaceAll("脱", "脫")
        .replaceAll("説", "說")
        .replaceAll("干燥", "乾燥")
        .replaceAll("黒漆", "黑漆");
    return { term: clean(term["zh-TW"].term), definition: clean(term["zh-TW"].definition) };
  }
  if (locale === "zh-TW") return term["zh-TW"];
  if (locale === "ja") return term.ja;
  return term.en;
}

export function GlossaryView({
  groups,
  terms,
  schoolTitles,
  articleTitles,
}: {
  groups: GlossaryGroup[];
  terms: GlossaryTerm[];
  schoolTitles: Record<string, string>;
  articleTitles: Record<string, string>;
}) {
  const { locale, href } = useLocale();
  const ui = V2_UI[locale];
  const [activeGroup, setActiveGroup] = useState<string>("all");
  const [query, setQuery] = useState("");

  const groupMap = useMemo(() => {
    const m: Record<string, GlossaryGroup> = {};
    for (const g of groups) m[g.id] = g;
    return m;
  }, [groups]);

  const termNameMap = useMemo(() => {
    const m: Record<string, string> = {};
    for (const t of terms) m[t.id] = pickTermEntry(t, locale).term;
    return m;
  }, [terms, locale]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return terms.filter((t) => {
      if (activeGroup !== "all" && t.groupId !== activeGroup) return false;
      if (!q) return true;
      const e = pickTermEntry(t, locale);
      return (
        e.term.toLowerCase().includes(q) ||
        e.definition.toLowerCase().includes(q) ||
        t.slug.toLowerCase().includes(q)
      );
    });
  }, [terms, activeGroup, query, locale]);

  const featuredSlides: LightboxSlide[] = useMemo(
    () =>
      GLOSSARY_FEATURED_PLATES.map((p) => ({
        src: p.src,
        code: p.code,
        caption: `${pickV2Text(p.title, locale)} — ${pickV2Text(p.caption, locale)}`,
      })),
    [locale]
  );

  return (
    <div className="v2-page">
      <header className="v2-hero">
        <div className="v2-kicker">{ui.glossary.kicker}</div>
        <h1 className="v2-title">{ui.glossary.title}</h1>
        <p className="v2-deck">{ui.glossary.deck}</p>
        <div className="v2-stats">
          <span>
            <strong>{terms.length}</strong> {ui.glossary.termsUnit}
          </span>
        </div>
      </header>

      <section className="v2-plates-section" aria-label={ui.common.featuredPlates}>
        <div className="v2-section-kicker">{ui.common.featuredPlates}</div>
        <div className="v2-plates-strip">
          {GLOSSARY_FEATURED_PLATES.map((plate, idx) => (
            <PlateLightbox
              key={plate.src}
              src={plate.src}
              code={plate.code}
              caption={featuredSlides[idx].caption}
              gallery={featuredSlides}
              initialIndex={idx}
            >
              <figure className="v2-plate-card">
                <div className="v2-plate-frame">
                  <img
                    src={plate.src}
                    alt={pickV2Text(plate.title, locale)}
                    loading={idx < 2 ? "eager" : "lazy"}
                    decoding="async"
                  />
                  <span className="v2-plate-code">{plate.code}</span>
                </div>
                <figcaption>
                  <div className="v2-plate-title">{pickV2Text(plate.title, locale)}</div>
                  <p className="v2-plate-cap">{pickV2Text(plate.caption, locale)}</p>
                </figcaption>
              </figure>
            </PlateLightbox>
          ))}
        </div>
      </section>

      <div className="v2-glossary-controls">
        <div className="v2-search-box">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={ui.glossary.searchPlaceholder}
            aria-label={ui.glossary.searchPlaceholder}
          />
        </div>

        <div className="v2-filter-bar" role="tablist" aria-label={ui.glossary.title}>
          <button
            type="button"
            role="tab"
            aria-selected={activeGroup === "all"}
            className={`v2-pill ${activeGroup === "all" ? "is-active" : ""}`}
            onClick={() => setActiveGroup("all")}
          >
            {ui.common.all} ({terms.length})
          </button>
          {groups.map((g) => {
            const count = terms.filter((t) => t.groupId === g.id).length;
            return (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={activeGroup === g.id}
                className={`v2-pill ${activeGroup === g.id ? "is-active" : ""}`}
                onClick={() => setActiveGroup(g.id)}
              >
                {pickV2Text(g.name, locale)} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="v2-empty">{ui.glossary.empty}</div>
      ) : (
        <div className="v2-glossary-grid">
          {filtered.map((t) => {
            const entry = pickTermEntry(t, locale);
            const grp = groupMap[t.groupId];
            return (
              <article key={t.id} id={t.id} className="v2-term-card">
                <div className="v2-term-head">
                  <h2 className="v2-term-title">{entry.term}</h2>
                  {grp && <span className="v2-term-group">{pickV2Text(grp.name, locale)}</span>}
                </div>
                <p className="v2-term-def">{entry.definition}</p>
                {(t.relatedTermIds.length > 0 ||
                  t.relatedSchoolIds.length > 0 ||
                  t.relatedArticleSlugs.length > 0) && (
                  <div className="v2-crosslinks">
                    {t.relatedTermIds.map((rid) => (
                      <a key={rid} href={`#${rid}`} className="v2-chip is-term">
                        {termNameMap[rid] || rid}
                      </a>
                    ))}
                    {t.relatedSchoolIds.map((sid) => (
                      <Link key={sid} href={href(`/schools#${sid}`)} className="v2-chip">
                        {schoolTitles[sid] || sid}
                      </Link>
                    ))}
                    {t.relatedArticleSlugs.map((slug) => (
                      <Link key={slug} href={href(`/articles/${slug}`)} className="v2-chip is-article">
                        {articleTitles[slug] || slug} →
                      </Link>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
