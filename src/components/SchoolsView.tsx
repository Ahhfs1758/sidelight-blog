"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useLocale } from "./LocaleProvider";
import { PlateLightbox, type LightboxSlide } from "./PlateLightbox";
import {
  SCHOOL_FEATURED_PLATES,
  V2_UI,
  pickV2List,
  pickV2Text,
  resolveSlotSrc,
  type SchoolEntry,
} from "@/lib/v2Content";

export function SchoolsView({
  schools,
  masterNames,
  articleTitles,
}: {
  schools: SchoolEntry[];
  masterNames: Record<string, string>;
  articleTitles: Record<string, string>;
}) {
  const { locale, href } = useLocale();
  const ui = V2_UI[locale];

  const featuredSlides: LightboxSlide[] = useMemo(
    () =>
      SCHOOL_FEATURED_PLATES.map((p) => ({
        src: p.src,
        code: p.code,
        caption: `${pickV2Text(p.title, locale)} — ${pickV2Text(p.caption, locale)}`,
      })),
    [locale]
  );

  return (
    <div className="v2-page">
      <header className="v2-hero">
        <div className="v2-kicker">{ui.schools.kicker}</div>
        <h1 className="v2-title">{ui.schools.title}</h1>
        <p className="v2-deck">{ui.schools.deck}</p>
        <div className="v2-stats">
          <span>
            <strong>{schools.length}</strong> {ui.schools.schoolsUnit}
          </span>
        </div>
      </header>

      <section className="v2-plates-section" aria-label={ui.common.featuredPlates}>
        <div className="v2-section-kicker">{ui.common.featuredPlates}</div>
        <div className="v2-plates-strip">
          {SCHOOL_FEATURED_PLATES.map((plate, idx) => (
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

      <div className="v2-schools-grid">
        {schools.map((school, idx) => {
          const name = pickV2Text(school.name, locale);
          const region = pickV2Text(school.region.name, locale);
          const imgSrc = resolveSlotSrc(school.suggestedImageSlotId);
          const techniques = pickV2List(school.signatureTechniques.items, locale);
          const forms = pickV2List(school.representativeForms, locale);
          const historical = pickV2List(school.representativeMastersAndSources.historicalMasters, locale);
          const catalogSlugs = school.representativeMastersAndSources.catalogMasterSlugs;

          return (
            <article key={school.id} id={school.id} className="v2-school-card">
              <div className="v2-school-media">
                <PlateLightbox
                  src={imgSrc}
                  code={`SC · ${String(idx + 1).padStart(2, "0")}`}
                  caption={`${name} · ${region}`}
                >
                  <div className="v2-school-frame">
                    <img src={imgSrc} alt={name} loading="lazy" decoding="async" />
                    <span className="v2-region-badge">{region}</span>
                  </div>
                </PlateLightbox>
              </div>

              <div className="v2-school-body">
                <div className="v2-school-head">
                  <span className="v2-school-num">{String(idx + 1).padStart(2, "0")}</span>
                  <h2 className="v2-school-title">{name}</h2>
                </div>
                <p className="v2-school-desc">{pickV2Text(school.styleCharacteristics, locale)}</p>

                <div className="v2-meta-row">
                  <div className="v2-meta-label">{ui.schools.eraSpan}</div>
                  <div className="v2-meta-val">{pickV2Text(school.eraSpan, locale)}</div>
                </div>

                <div className="v2-meta-row">
                  <div className="v2-meta-label">{ui.schools.heritage}</div>
                  <div className="v2-meta-val">{pickV2Text(school.heritageStatus, locale)}</div>
                </div>

                <div className="v2-meta-row">
                  <div className="v2-meta-label">{ui.schools.techniques}</div>
                  <div className="v2-tag-list">
                    {techniques.map((t) => (
                      <span key={t} className="v2-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="v2-meta-row">
                  <div className="v2-meta-label">{ui.schools.forms}</div>
                  <div className="v2-meta-val">{forms.join(" · ")}</div>
                </div>

                {historical.length > 0 && (
                  <div className="v2-meta-row">
                    <div className="v2-meta-label">{ui.common.historicalLineage}</div>
                    <ul className="v2-lineage-list">
                      {historical.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {(catalogSlugs.length > 0 || school.relatedArticleSlugs.length > 0) && (
                  <div className="v2-crosslinks">
                    {catalogSlugs.map((ms) => (
                      <Link key={ms} href={href(`/masters/${ms}`)} className="v2-chip is-master">
                        {masterNames[ms] || ms}
                      </Link>
                    ))}
                    {school.relatedArticleSlugs.map((slug) => (
                      <Link key={slug} href={href(`/articles/${slug}`)} className="v2-chip is-article">
                        {articleTitles[slug] || slug} →
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
