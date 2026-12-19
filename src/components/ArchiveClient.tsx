"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PostSummary } from "@/lib/posts";
import { COLUMNS } from "@/lib/site";
import { useLocale } from "./LocaleProvider";
import { columnName, isForeignLocale, localizePost, localizeTags } from "@/lib/i18n/content";

export function ArchiveClient({
  posts,
  tags,
  initialTag = "",
}: {
  posts: PostSummary[];
  tags: { tag: string; count: number }[];
  initialTag?: string;
}) {
  const { locale, messages, fmt } = useLocale();
  const t = messages.archive;
  const foreign = isForeignLocale(locale);
  const tagLabel = (tag: string) => {
    const owner = posts.find((p) => p.tags.includes(tag));
    if (!owner) return tag;
    const i = owner.tags.indexOf(tag);
    return localizeTags(owner.slug, owner.tags, locale)[i] ?? tag;
  };
  const [selectedColumn, setSelectedColumn] = useState<string>("all");
  const [selectedTag, setSelectedTag] = useState<string>(initialTag);

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      if (selectedColumn !== "all" && p.column !== selectedColumn) return false;
      if (selectedTag && !p.tags.includes(selectedTag)) return false;
      return true;
    });
  }, [posts, selectedColumn, selectedTag]);

  const groups = useMemo(() => {
    const map = new Map<string, PostSummary[]>();
    for (const post of filtered) {
      const list = map.get(post.ym) ?? [];
      list.push(post);
      map.set(post.ym, list);
    }
    return [...map.entries()];
  }, [filtered]);

  return (
    <div>
      <div style={{ marginBottom: "1.25rem" }}>
        <div style={{ fontFamily: "var(--sans)", fontSize: "10px", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--mute)", marginBottom: "0.55rem" }}>
          {t.byColumn}
        </div>
        <div className="pill-row">
          <button
            type="button"
            className={`pill ${selectedColumn === "all" ? "is-active" : ""}`}
            onClick={() => setSelectedColumn("all")}
          >
            {fmt(t.all, { n: posts.length })}
          </button>
          {COLUMNS.map((col) => (
            <button
              key={col.id}
              type="button"
              className={`pill ${selectedColumn === col.id ? "is-active" : ""}`}
              onClick={() => setSelectedColumn(col.id)}
            >
              {messages.columns[col.id].zh}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: "2.5rem" }}>
        <div style={{ fontFamily: "var(--sans)", fontSize: "10px", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--mute)", marginBottom: "0.55rem" }}>
          {t.byTag}
        </div>
        <div className="pill-row">
          {selectedTag && (
            <button type="button" className="pill is-active" onClick={() => setSelectedTag("")}>
              #{tagLabel(selectedTag)} ×
            </button>
          )}
          {tags.slice(0, 14).map(({ tag, count }) =>
            tag === selectedTag ? null : (
              <button
                key={tag}
                type="button"
                className="pill"
                onClick={() => setSelectedTag(tag)}
              >
                #{tagLabel(tag)} ({count})
              </button>
            )
          )}
        </div>
      </div>

      {groups.length === 0 ? (
        <p style={{ fontFamily: "var(--cjk)", color: "var(--mute)" }}>
          {t.empty}
        </p>
      ) : (
        groups.map(([ym, list]) => (
          <section key={ym} className="archive-group">
            <h2 className="archive-ym">
              {ym}
              <span>{fmt(t.count, { n: list.length })}</span>
            </h2>
            <div>
              {list.map((post) => (
                <Link key={post.slug} href={`/articles/${post.slug}`} className="latest-row">
                  <span className="d">{post.date}</span>
                  <span className="c">{columnName(messages, post.column)}</span>
                  <span className="lt">
                    {localizePost(post, locale).title}
                    <span className="en-sub">{foreign ? post.title : post.enTitle}</span>
                  </span>
                  <span className="rt">{fmt(messages.home.min, { n: post.readingMinutes })}</span>
                </Link>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
