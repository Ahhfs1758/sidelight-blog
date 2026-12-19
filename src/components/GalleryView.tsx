"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useLocale } from "./LocaleProvider";
import { PlateLightbox, type LightboxSlide } from "./PlateLightbox";
import {
  V2_UI,
  pickV2Text,
  type GalleryItem,
  type GalleryTheme,
} from "@/lib/v2Content";

export type ResolvedGalleryItem = GalleryItem & { resolvedSrc: string };

export function GalleryView({
  themes,
  items,
  articleTitles,
}: {
  themes: GalleryTheme[];
  items: ResolvedGalleryItem[];
  articleTitles: Record<string, string>;
}) {
  const { locale, href } = useLocale();
  const ui = V2_UI[locale];
  const [activeTheme, setActiveTheme] = useState<string>("all");

  const filtered = useMemo(
    () => (activeTheme === "all" ? items : items.filter((it) => it.themeId === activeTheme)),
    [activeTheme, items]
  );

  const themeMap = useMemo(() => {
    const m: Record<string, GalleryTheme> = {};
    for (const th of themes) m[th.id] = th;
    return m;
  }, [themes]);

  const lightboxSlides: LightboxSlide[] = useMemo(
    () =>
      filtered.map((it, idx) => ({
        src: it.resolvedSrc,
        code: `PL · ${String(idx + 1).padStart(2, "0")}`,
        caption: `${pickV2Text(it.title, locale)} — ${pickV2Text(it.caption, locale)}`,
      })),
    [filtered, locale]
  );

  return (
    <div className="v2-page">
      <header className="v2-hero">
        <div className="v2-kicker">{ui.gallery.kicker}</div>
        <h1 className="v2-title">{ui.gallery.title}</h1>
        <p className="v2-deck">{ui.gallery.deck}</p>
        <div className="v2-stats">
          <span>
            <strong>{items.length}</strong> {ui.gallery.platesUnit}
          </span>
          <span className="v2-sep">·</span>
          <span>
            <strong>{themes.length}</strong> {ui.gallery.themesUnit}
          </span>
        </div>
      </header>

      <div className="v2-filter-bar" role="tablist" aria-label={ui.gallery.title}>
        <button
          type="button"
          role="tab"
          aria-selected={activeTheme === "all"}
          className={`v2-pill ${activeTheme === "all" ? "is-active" : ""}`}
          onClick={() => setActiveTheme("all")}
        >
          {ui.common.all} ({items.length})
        </button>
        {themes.map((th) => {
          const count = items.filter((it) => it.themeId === th.id).length;
          return (
            <button
              key={th.id}
              type="button"
              role="tab"
              aria-selected={activeTheme === th.id}
              className={`v2-pill ${activeTheme === th.id ? "is-active" : ""}`}
              onClick={() => setActiveTheme(th.id)}
            >
              {pickV2Text(th.title, locale)} ({count})
            </button>
          );
        })}
      </div>

      <div className="v2-gallery-grid">
        {filtered.map((item, idx) => {
          const title = pickV2Text(item.title, locale);
          const cap = pickV2Text(item.caption, locale);
          const th = themeMap[item.themeId];
          const code = `PL · ${String(idx + 1).padStart(2, "0")}`;
          return (
            <article key={item.id} className="v2-gal-card">
              <PlateLightbox
                src={item.resolvedSrc}
                code={code}
                caption={`${title} — ${cap}`}
                gallery={lightboxSlides}
                initialIndex={idx}
              >
                <div className="v2-gal-frame">
                  <img
                    src={item.resolvedSrc}
                    alt={title}
                    loading={idx < 6 ? "eager" : "lazy"}
                    decoding="async"
                  />
                  <span className="v2-plate-code">{code}</span>
                </div>
              </PlateLightbox>
              <div className="v2-gal-meta">
                {th && <div className="v2-gal-theme">{pickV2Text(th.title, locale)}</div>}
                <h2 className="v2-gal-title">{title}</h2>
                <p className="v2-gal-cap">{cap}</p>
                {item.relatedArticleSlugs.length > 0 && (
                  <div className="v2-crosslinks">
                    {item.relatedArticleSlugs.slice(0, 2).map((slug) => (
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
