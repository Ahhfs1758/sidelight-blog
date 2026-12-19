"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLocale } from "./LocaleProvider";
import { PlateLightbox, type LightboxSlide } from "./PlateLightbox";
import {
  TIMELINE_FEATURED_PLATES,
  V2_UI,
  pickV2Text,
  resolveSlotSrc,
  type TimelineEra,
  type TimelineNode,
} from "@/lib/v2Content";

export function TimelineView({
  eras,
  nodes,
  schoolTitles,
  termTitles,
  articleTitles,
}: {
  eras: TimelineEra[];
  nodes: TimelineNode[];
  schoolTitles: Record<string, string>;
  termTitles: Record<string, string>;
  articleTitles: Record<string, string>;
}) {
  const { locale, href } = useLocale();
  const ui = V2_UI[locale];
  const [activeEra, setActiveEra] = useState<string>("all");

  const filtered = useMemo(
    () => (activeEra === "all" ? nodes : nodes.filter((n) => n.eraId === activeEra)),
    [activeEra, nodes]
  );

  const eraMap = useMemo(() => {
    const m: Record<string, TimelineEra> = {};
    for (const e of eras) m[e.id] = e;
    return m;
  }, [eras]);

  const featuredSlides: LightboxSlide[] = useMemo(
    () =>
      TIMELINE_FEATURED_PLATES.map((p) => ({
        src: p.src,
        code: p.code,
        caption: `${pickV2Text(p.title, locale)} — ${pickV2Text(p.caption, locale)}`,
      })),
    [locale]
  );

  return (
    <div className="v2-page">
      <header className="v2-hero">
        <div className="v2-kicker">{ui.timeline.kicker}</div>
        <h1 className="v2-title">{ui.timeline.title}</h1>
        <p className="v2-deck">{ui.timeline.deck}</p>
        <div className="v2-stats">
          <span>
            <strong>{eras.length}</strong> {ui.timeline.erasUnit}
          </span>
          <span className="v2-sep">·</span>
          <span>
            <strong>{nodes.length}</strong> {ui.timeline.milestonesUnit}
          </span>
        </div>
      </header>

      <section className="v2-plates-section" aria-label={ui.common.featuredPlates}>
        <div className="v2-section-kicker">{ui.common.featuredPlates}</div>
        <div className="v2-plates-strip">
          {TIMELINE_FEATURED_PLATES.map((plate, idx) => (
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

      <div className="v2-filter-bar" role="tablist" aria-label={ui.timeline.title}>
        <button
          type="button"
          role="tab"
          aria-selected={activeEra === "all"}
          className={`v2-pill ${activeEra === "all" ? "is-active" : ""}`}
          onClick={() => setActiveEra("all")}
        >
          {ui.common.all} ({nodes.length})
        </button>
        {eras.map((era) => {
          const count = nodes.filter((n) => n.eraId === era.id).length;
          return (
            <button
              key={era.id}
              type="button"
              role="tab"
              aria-selected={activeEra === era.id}
              className={`v2-pill ${activeEra === era.id ? "is-active" : ""}`}
              onClick={() => setActiveEra(era.id)}
            >
              {pickV2Text(era.name, locale)} ({count})
            </button>
          );
        })}
      </div>

      <ol className="v2-timeline-list">
        {filtered.map((node) => {
          const era = eraMap[node.eraId];
          const imgSrc = resolveSlotSrc(node.suggestedImageSlotId);
          const nodeTitle = pickV2Text(node.title, locale);
          const artName = pickV2Text(node.representativeArtifact.name, locale);
          const artProv = pickV2Text(node.representativeArtifact.provenanceOrCollection, locale);
          const artDesc = pickV2Text(node.representativeArtifact.description, locale);
          const nodeCap = `${artName}（${artProv}）`;
          return (
            <li key={node.id} id={node.id} className="v2-tl-card">
              <div className="v2-tl-rail">
                <span className="v2-tl-order">{String(node.sortOrder).padStart(2, "0")}</span>
                <span className="v2-tl-year">{pickV2Text(node.yearRange.display, locale)}</span>
                {era && <span className="v2-tl-era">{pickV2Text(era.name, locale)}</span>}
              </div>

              <div className="v2-tl-body">
                <div className="v2-tl-period">{pickV2Text(node.period, locale)}</div>
                <h2 className="v2-tl-title">{nodeTitle}</h2>

                <div className="v2-tl-meta-grid">
                  <div className="v2-tl-block">
                    <div className="v2-tl-label">{ui.timeline.breakthrough}</div>
                    <p>{pickV2Text(node.breakthrough, locale)}</p>
                  </div>
                  <div className="v2-tl-block">
                    <div className="v2-tl-label">{ui.timeline.artifact}</div>
                    <p><strong>{artName}</strong> · {artProv} — {artDesc}</p>
                  </div>
                </div>

                {(node.relatedSchoolIds.length > 0 ||
                  node.relatedTermIds.length > 0 ||
                  node.relatedArticleSlugs.length > 0) && (
                  <div className="v2-crosslinks">
                    {node.relatedSchoolIds.map((sid) => (
                      <Link key={sid} href={href(`/schools#${sid}`)} className="v2-chip">
                        {schoolTitles[sid] || sid}
                      </Link>
                    ))}
                    {node.relatedTermIds.map((tid) => (
                      <Link key={tid} href={href(`/glossary#${tid}`)} className="v2-chip is-term">
                        {termTitles[tid] || tid}
                      </Link>
                    ))}
                    {node.relatedArticleSlugs.map((slug) => (
                      <Link key={slug} href={href(`/articles/${slug}`)} className="v2-chip is-article">
                        {articleTitles[slug] || slug} →
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="v2-tl-thumb">
                <PlateLightbox
                  src={imgSrc}
                  code={`TL · ${String(node.sortOrder).padStart(2, "0")}`}
                  caption={`${nodeTitle} — ${nodeCap}`}
                >
                  <div className="v2-thumb-box">
                    <img src={imgSrc} alt={nodeTitle} loading="lazy" decoding="async" />
                  </div>
                </PlateLightbox>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
