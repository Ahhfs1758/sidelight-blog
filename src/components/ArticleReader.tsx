"use client";

import Link from "next/link";
import { Fragment, useEffect, useState } from "react";
import { Check, Link2 } from "lucide-react";
import type { PostFull, PostSummary } from "@/lib/posts";
import { EditorialPlate } from "./EditorialPlate";
import { CopyLinkButton } from "./CopyLinkButton";
import type { CraftSpec } from "@/lib/craft";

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
          <Link href="/" className="back-link" style={{ marginBottom: 0 }}>
            ← Index
          </Link>

          <div className="prefs-bar" aria-label="阅读偏好设置">
            <div className="seg-control" role="group" aria-label="字号">
              {(["sm", "md", "lg"] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  className={`seg-btn ${fontSize === sz ? "is-active" : ""}`}
                  onClick={() => setFontSize(sz)}
                >
                  {sz === "sm" ? "S" : sz === "md" ? "M" : "L"}
                </button>
              ))}
            </div>

            <div className="seg-control" role="group" aria-label="阅读底色">
              {(
                [
                  { id: "light", label: "冷白" },
                  { id: "sepia", label: "纸暖" },
                  { id: "dark", label: "夜读" },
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
              <span>{copied ? "已复制" : "复制链接"}</span>
            </button>
          </div>
        </div>

        <div className="article-grid">
          <article className="article-main">
            <header>
              <div className="article-kicker">
                <Link href={`/columns/${post.column}`}>
                  {post.columnEn} · {post.columnZh}
                </Link>
                {topicLabel && (
                  <>
                    {" / "}
                    <Link href={`/topics/${topicLabel.id}`}>专题：{topicLabel.zh}</Link>
                  </>
                )}
              </div>
              <h1 className="article-h1">{post.enTitle}</h1>
              <div className="article-zh-title">{post.title}</div>
              <p className="article-deck">{post.subtitle}</p>

              <div className="article-meta">
                <div>
                  By <strong>IVAN</strong> · {post.date} · {post.words} 字 · 约 {post.readingMinutes} 分钟阅读
                </div>
                <div className="article-tags">
                  {post.tags.map((tag) => (
                    <Link key={tag} href={`/archive?tag=${encodeURIComponent(tag)}`} className="tag-chip">
                      #{tag}
                    </Link>
                  ))}
                </div>
              </div>
            </header>

            {spec && (
              <section className="craft-spec" aria-label="工艺参数笺注">
                <div className="craft-spec-head">
                  <span className="craft-spec-dot" aria-hidden="true" />
                  CRAFT SPEC · 工艺参数笺注
                </div>
                <dl className="craft-spec-grid">
                  <div>
                    <dt>工艺门类</dt>
                    <dd>{spec.craft}</dd>
                  </div>
                  <div>
                    <dt>参考荫房温湿度</dt>
                    <dd className="mono">{spec.curing.split(" · ").map((part, i, arr) => (<Fragment key={part}><span className="nowrap">{part}{i < arr.length - 1 ? " ·" : ""}</span>{i < arr.length - 1 ? " " : ""}</Fragment>))}</dd>
                  </div>
                  <div>
                    <dt>关键工序 / 目数</dt>
                    <dd>{spec.process}</dd>
                  </div>
                  <div>
                    <dt>层位 · 阅读</dt>
                    <dd>
                      {spec.stratum} · 约 {post.readingMinutes} 分钟
                    </dd>
                  </div>
                </dl>
              </section>
            )}

            <div className="article-plate-wrap">
              <EditorialPlate column={post.column} aspect="wide" showCaption lightbox />
            </div>

            <div
              className="prose"
              data-font-size={fontSize}
              dangerouslySetInnerHTML={{ __html: post.html }}
            />

            <nav className="article-nav" aria-label="上下篇导航">
              <div>
                {prev && (
                  <Link href={`/articles/${prev.slug}`}>
                    <div className="dir">← 上一篇</div>
                    <div className="t">{prev.title}</div>
                  </Link>
                )}
              </div>
              <div className="next">
                {next && (
                  <Link href={`/articles/${next.slug}`}>
                    <div className="dir">下一篇 →</div>
                    <div className="t">{next.title}</div>
                  </Link>
                )}
              </div>
            </nav>

            <div className="article-share">
              <div>
                <div className="article-share-kicker">SHARE · 分享本篇</div>
                <p>若这篇工艺笔记对你有所启发，欢迎把链接转给同样关心大漆的朋友。</p>
              </div>
              <CopyLinkButton />
            </div>

            {related.length > 0 && (
              <section className="related-sec" aria-label="相关阅读">
                <div className="sec-head" style={{ marginBottom: 0 }}>
                  <h2>Related Notes</h2>
                  <span className="meta">延伸阅读 · 相关工艺笔记</span>
                </div>
                <div className="related-grid">
                  {related.map((item) => (
                    <Link key={item.slug} href={`/articles/${item.slug}`} className="related-card">
                      <div>
                        <div className="rc-meta">
                          {item.columnEn} · {item.columnZh}
                        </div>
                        <div className="rc-title">{item.title}</div>
                        <p className="rc-sub">{item.subtitle}</p>
                      </div>
                      <div className="rc-meta" style={{ color: "var(--mute)" }}>
                        {item.date} · {item.readingMinutes} min
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </article>

          {post.toc.length > 0 && (
            <aside className="article-toc" aria-label="文章目录">
              <div className="article-toc-title">Contents 目录</div>
              <ul>
                {post.toc.map((item) => (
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
