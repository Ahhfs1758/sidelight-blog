"use client";

import Link from "next/link";
import { Fragment, useEffect, useState } from "react";
import { Check, Link2 } from "lucide-react";
import type { PostFull, PostSummary } from "@/lib/posts";
import { PackPlate, packCaption } from "./PackPlate";
import type { LightboxSlide } from "./PlateLightbox";
import { POST_HEROES, POST_INLINE } from "@/lib/lacquerPack";
import { CopyLinkButton } from "./CopyLinkButton";
import type { CraftSpec } from "@/lib/craft";
import { useLocale } from "./LocaleProvider";
import {
  columnName,
  isForeignLocale,
  localizeCraft,
  localizePost,
  localizePostBody,
  localizeTags,
  topicName,
} from "@/lib/i18n/content";

/** Split rendered article HTML into the intro and one chunk per ## (h2) section. */
function splitSections(html: string): string[] {
  return html.split(/(?=<h2[\s>])/);
}

/**
 * Language purity inside article bodies:
 * - Chinese locales drop the English epigraph (<p class="p-en">) and English-only quote lines.
 * - Non-Chinese locales keep their own text; the English epigraph stays only for English.
 */
function purifyBodyHtml(html: string, locale: string): string {
  const han = /[\u3400-\u9fff]/;
  if (locale.startsWith("zh")) {
    let out = html.replace(/<p class="p-en">[\s\S]*?<\/p>\n?/g, "");
    out = out.replace(/<blockquote class="pull">([\s\S]*?)<\/blockquote>/g, (_m, inner: string) => {
      const kept = inner.replace(/<p[^>]*>([\s\S]*?)<\/p>\n?/g, (pm: string, txt: string) => (han.test(txt) ? pm : ""));
      return `<blockquote class="pull">${kept}</blockquote>`;
    });
    return out;
  }
  if (locale !== "en") {
    return html.replace(/<p class="p-en">[\s\S]*?<\/p>\n?/g, "");
  }
  return html;
}

type ReadingTheme = "light" | "sepia" | "dark";
type FontSize = "sm" | "md" | "lg";

const THEME_KEY = "sidelight-reading-theme";
const SIZE_KEY = "sidelight-font-size";

export function ArticleReader({
  post,
  prev,
  next,
  related,
  topicLabel,
  spec,
}: {
  post: PostFull;
  prev: PostSummary | null;
  next: PostSummary | null;
  related: PostSummary[];
  topicLabel?: { id: string; zh: string; en: string };
  spec?: CraftSpec;
}) {
  const { locale, messages, fmt, href } = useLocale();
  const a = messages.article;
  const foreign = isForeignLocale(locale);
  const lp = localizePost(post, locale);
  const localizedBody = localizePostBody(post.slug, post.html, post.toc, locale);
  const body = { ...localizedBody, html: purifyBodyHtml(localizedBody.html, locale) };
  const tags = localizeTags(post.slug, post.tags, locale);
  const specL = spec ? localizeCraft(post.slug, post.column, locale, spec) : undefined;
  const titleOf = (x: PostSummary) => localizePost(x, locale).title;
  const [theme, setTheme] = useState<ReadingTheme>("light");
  const [fontSize, setFontSize] = useState<FontSize>("md");
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState<string>(post.toc[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramTheme = params.get("theme");
    if (paramTheme === "light" || paramTheme === "sepia" || paramTheme === "dark") {
      setTheme(paramTheme);
    } else {
      const savedTheme = window.localStorage.getItem(THEME_KEY);
      if (savedTheme === "light" || savedTheme === "sepia" || savedTheme === "dark") {
        setTheme(savedTheme);
      }
    }

    const savedSize = window.localStorage.getItem(SIZE_KEY);
    if (savedSize === "sm" || savedSize === "md" || savedSize === "lg") {
      setFontSize(savedSize);
    }
  }, []);

  useEffect(() => {
    if (theme === "light") {
      document.documentElement.removeAttribute("data-reading-theme");
    } else {
      document.documentElement.setAttribute("data-reading-theme", theme);
    }
    window.localStorage.setItem(THEME_KEY, theme);
    return () => {
      document.documentElement.removeAttribute("data-reading-theme");
    };
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem(SIZE_KEY, fontSize);
  }, [fontSize]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (post.toc.length === 0) return;
    const headings = post.toc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-100px 0px -65% 0px", threshold: 0.01 }
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [post.toc]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <div className="reading-progress" style={{ width: `${progress}%` }} aria-hidden="true" />

      <div className="article-wrap">
        <div className="article-sticky-bar">
          <Link href={href("/")} className="back-link" style={{ marginBottom: 0 }}>
            {a.back}
          </Link>

          <div className="prefs-bar" aria-label={a.prefsAria}>
            <div className="seg-control" role="group" aria-label={a.sizeAria}>
              {(["sm", "md", "lg"] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  className={`seg-btn ${fontSize === sz ? "is-active" : ""}`}
                  onClick={() => setFontSize(sz)}
                >
                  {sz === "sm" ? messages.ui.sizeSmall : sz === "md" ? messages.ui.sizeMedium : messages.ui.sizeLarge}
                </button>
              ))}
            </div>

            <div className="seg-control" role="group" aria-label={a.themeAria}>
              {(
                [
                  { id: "light", label: a.light },
                  { id: "sepia", label: a.sepia },
                  { id: "dark", label: a.dark },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`seg-btn ${theme === t.id ? "is-active" : ""}`}
                  onClick={() => setTheme(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <button type="button" className="copy-pill" onClick={handleCopyLink}>
              {copied ? <Check size={12} /> : <Link2 size={12} />}
              <span>{copied ? a.copied : a.copy}</span>
            </button>
          </div>
        </div>

        <div className="article-grid">
          <article className="article-main">
            <header>
              <div className="article-kicker">
                <Link href={href(`/columns/${post.column}`)}>
                  {columnName(messages, post.column)}
                </Link>
                {topicLabel && (
                  <>
                    {" / "}
                    <Link href={href(`/topics/${topicLabel.id}`)}>{a.topicPrefix}{topicName(messages, topicLabel.id)}</Link>
                  </>
                )}
              </div>
              <h1 className="article-h1">{foreign ? lp.title : lp.title}</h1>
              <p className="article-deck">{lp.subtitle}</p>

              <div className="article-meta">
                <div>
                  {a.by} <strong>IVAN</strong> · {post.date} · {fmt(a.wordsMinutes, { words: post.words, min: post.readingMinutes })}
                </div>
                <div className="article-tags">
                  {tags.map((tag, ti) => (
                    <Link key={tag} href={href(`/archive?tag=${encodeURIComponent(post.tags[ti])}`)} className="tag-chip">
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>
            </header>

            {specL && spec && (
              <section className="craft-spec" aria-label={a.specTitle}>
                <div className="craft-spec-head">
                  <span className="craft-spec-dot" aria-hidden="true" />
                  {a.specTitle}
                </div>
                <dl className="craft-spec-grid">
                  <div>
                    <dt>{a.specCraft}</dt>
                    <dd>{specL.craft}</dd>
                  </div>
                  <div>
                    <dt>{a.specCuring}</dt>
                    <dd className="mono">{specL.curing.split(" · ").map((part, i, arr) => (<Fragment key={part}><span className="nowrap">{part}{i < arr.length - 1 ? " ·" : ""}</span>{i < arr.length - 1 ? " " : ""}</Fragment>))}</dd>
                  </div>
                  <div>
                    <dt>{a.specProcess}</dt>
                    <dd>{specL.process}</dd>
                  </div>
                  <div>
                    <dt>{a.specStratum}</dt>
                    <dd>
                      {specL.stratum} · {fmt(a.specMinutes, { n: post.readingMinutes })}
                    </dd>
                  </div>
                </dl>
              </section>
            )}

            {foreign && lp.abstract && (
              <section className="curatorial-abstract" aria-label={a.abstractKicker}>
                <div className="curatorial-abstract-kicker">{a.abstractKicker}</div>
                <p>{lp.abstract}</p>
              </section>
            )}
            {foreign && (
              <p className="original-note" role="note">
                {a.originalNote}
              </p>
            )}

            {(() => {
              const hero = POST_HEROES[post.slug];
              const inlineList = POST_INLINE[post.slug] ?? [];
              const heroCode = messages.ui.plate + " · " + columnName(messages, post.column);
              const gallery: LightboxSlide[] = [
                ...(hero ? [{ src: hero.src, caption: packCaption(hero, locale), code: heroCode }] : []),
                ...inlineList.map((f, idx) => ({
                  src: f.src,
                  caption: packCaption(f, locale),
                  code: `${messages.ui.fig} ${String(idx + 1).padStart(2, "0")}`,
                })),
              ];
              return hero ? (
                <div className="article-plate-wrap">
                  <PackPlate image={hero} aspect="wide" lightbox eager code={heroCode} gallery={gallery} galleryIndex={0} />
                </div>
              ) : null;
            })()}

            {(() => {
              const chunks = splitSections(body.html);
              const hero = POST_HEROES[post.slug];
              const inline = POST_INLINE[post.slug] ?? [];
              const heroCode = messages.ui.plate + " · " + columnName(messages, post.column);
              const gallery: LightboxSlide[] = [
                ...(hero ? [{ src: hero.src, caption: packCaption(hero, locale), code: heroCode }] : []),
                ...inline.map((f, idx) => ({
                  src: f.src,
                  caption: packCaption(f, locale),
                  code: `${messages.ui.fig} ${String(idx + 1).padStart(2, "0")}`,
                })),
              ];
              const offset = hero ? 1 : 0;
              const sectionChunks = chunks.filter((c) => c.startsWith("<h2"));
              const lead = chunks.length && !chunks[0].startsWith("<h2") ? chunks[0] : "";
              let figNo = 0;
              return (
                <div className="prose" data-font-size={fontSize}>
                  {lead && <div dangerouslySetInnerHTML={{ __html: lead }} />}
                  {sectionChunks.map((chunk, k) => {
                    const figs = inline.filter((f) => f.afterSectionIndex === k);
                    return (
                      <Fragment key={k}>
                        <div dangerouslySetInnerHTML={{ __html: chunk }} />
                        {figs.map((f) => {
                          figNo += 1;
                          return (
                            <div key={f.src + k} className="inline-figure">
                              <PackPlate image={f} aspect="inline" lightbox index={figNo} gallery={gallery} galleryIndex={offset + figNo - 1} />
                            </div>
                          );
                        })}
                      </Fragment>
                    );
                  })}
                  {inline
                    .filter((f) => f.afterSectionIndex >= sectionChunks.length)
                    .map((f) => (
                      <div key={f.src} className="inline-figure">
                        <PackPlate image={f} aspect="inline" lightbox gallery={gallery} galleryIndex={offset + inline.indexOf(f)} />
                      </div>
                    ))}
                </div>
              );
            })()}

            <nav className="article-nav" aria-label={a.navAria}>
              <div>
                {prev && (
                  <Link href={href(`/articles/${prev.slug}`)}>
                    <div className="dir">{a.prev}</div>
                    <div className="t">{titleOf(prev)}</div>
                  </Link>
                )}
              </div>
              <div className="next">
                {next && (
                  <Link href={href(`/articles/${next.slug}`)}>
                    <div className="dir">{a.next}</div>
                    <div className="t">{titleOf(next)}</div>
                  </Link>
                )}
              </div>
            </nav>

            <div className="article-share">
              <div>
                <div className="article-share-kicker">{a.shareKicker}</div>
                <p>{a.shareText}</p>
              </div>
              <CopyLinkButton />
            </div>

            {related.length > 0 && (
              <section className="related-sec" aria-label={a.relatedAria}>
                <div className="sec-head" style={{ marginBottom: 0 }}>
                  <h2>{a.related}</h2>
                  <span className="meta">{a.relatedMeta}</span>
                </div>
                <div className="related-grid">
                  {related.map((item) => (
                    <Link key={item.slug} href={href(`/articles/${item.slug}`)} className="related-card">
                      <div>
                        <div className="rc-meta">
                          {columnName(messages, item.column)}
                        </div>
                        <div className="rc-title">{localizePost(item, locale).title}</div>
                        <p className="rc-sub">{localizePost(item, locale).subtitle}</p>
                      </div>
                      <div className="rc-meta" style={{ color: "var(--mute)" }}>
                        {item.date} · {fmt(messages.home.min, { n: item.readingMinutes })}
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </article>

          {post.toc.length > 0 && (
            <aside className="article-toc" aria-label={a.tocAria}>
              <div className="article-toc-title">{a.toc}</div>
              <ul>
                {body.toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`${item.level === 3 ? "is-sub" : ""} ${activeId === item.id ? "is-active" : ""}`}
                    >
                      {item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </div>
    </>
  );
}
