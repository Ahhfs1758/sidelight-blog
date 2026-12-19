"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { SiteSearchDocument } from "@/lib/search";
import { COLUMNS } from "@/lib/site";

function buildSnippet(text: string, query: string): { before: string; match: string; after: string } | null {
  if (!query) return null;
  const lower = text.toLowerCase();
  const idx = lower.indexOf(query.toLowerCase());
  if (idx === -1) return null;
  const start = Math.max(0, idx - 34);
  const end = Math.min(text.length, idx + query.length + 68);
  return {
    before: (start > 0 ? "…" : "") + text.slice(start, idx),
    match: text.slice(idx, idx + query.length),
    after: text.slice(idx + query.length, end) + (end < text.length ? "…" : ""),
  };
}

export function SearchClient({ docs, initialQuery = "" }: { docs: SiteSearchDocument[]; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [column, setColumn] = useState<string>("all");

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const trimmed = query.trim();

  const matches = useMemo(() => {
    const q = trimmed.toLowerCase();
    return docs.filter((doc) => {
      if (column !== "all" && doc.column !== column) return false;
      if (!q) return true;
      const hay = [
        doc.title,
        doc.enTitle,
        doc.subtitle,
        doc.columnZh,
        doc.columnEn,
        doc.tags.join(" "),
        doc.plainText,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    }).sort((a, b) => {
      const score = (d: SiteSearchDocument) => {
        const t = d.title.toLowerCase();
        const e = d.enTitle.toLowerCase();
        if (t.startsWith(q) || e.startsWith(q)) return 3;
        if (t.includes(q) || e.includes(q)) return 2;
        if (d.tags.some((x) => x.toLowerCase().includes(q))) return 1;
        return 0;
      };
      return score(b) - score(a);
    });
  }, [docs, trimmed, column]);

  return (
    <div>
      <div className="search-input-wrap">
        <input
          type="search"
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="输入关键词检索标题、副标题、标签或全文内容（如：荫房、脱胎夹纻、剔红、薄螺钿、蛇腹断）…"
          aria-label="全文搜索"
        />
      </div>

      <div className="pill-row" style={{ marginBottom: "1.75rem" }}>
        <button
          type="button"
          className={`pill ${column === "all" ? "is-active" : ""}`}
          onClick={() => setColumn("all")}
        >
          全部栏目 ({docs.length})
        </button>
        <button
          type="button"
          className={column === "masters" ? "pill is-active" : "pill"}
          onClick={() => setColumn("masters")}
        >
          名家册 · Masters ({docs.filter((d) => d.kind === "master").length})
        </button>
        {COLUMNS.map((col) => {
          const count = docs.filter((d) => d.column === col.id).length;
          return (
            <button
              key={col.id}
              type="button"
              className={`pill ${column === col.id ? "is-active" : ""}`}
              onClick={() => setColumn(col.id)}
            >
              {col.zh} · {col.en} ({count})
            </button>
          );
        })}
      </div>

      <div style={{ fontFamily: "var(--sans)", fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--mute)", marginBottom: "0.75rem" }}>
        {trimmed ? `匹配到 ${matches.length} 篇文章` : `共 ${matches.length} 篇文章 · 支持按 ⌘K 随时呼出快速检索`}
      </div>

      <div style={{ borderTop: "1px solid var(--ink)" }}>
        {matches.length === 0 ? (
          <div style={{ padding: "3rem 0", fontFamily: "var(--cjk)", color: "var(--mute)" }}>
            没有找到包含「{trimmed}」的文章，可以尝试切换栏目筛选或更换关键词。
          </div>
        ) : (
          matches.map((doc) => {
            const snippet = buildSnippet(doc.plainText, trimmed);
            return (
              <Link key={doc.slug} href={doc.href} className="search-result-card">
                <div className="sr-meta">
                  {doc.kind === "master" ? "Masters · 名家册" : doc.columnEn + " · " + doc.columnZh + " · " + doc.date + " · " + doc.readingMinutes + " min"}
                </div>
                <div className="sr-title">
                  {doc.title}
                  <span className="sr-en">{doc.enTitle}</span>
                </div>
                <p className="sr-snippet">
                  {snippet ? (
                    <>
                      {snippet.before}
                      <mark>{snippet.match}</mark>
                      {snippet.after}
                    </>
                  ) : (
                    doc.subtitle
                  )}
                </p>
                <div className="article-tags" style={{ marginTop: "0.65rem" }}>
                  {doc.tags.map((t) => (
                    <span key={t} className="tag-chip">
                      #{t}
                    </span>
                  ))}
                </div>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
