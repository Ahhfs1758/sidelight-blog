"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { SiteSearchDocument } from "@/lib/search";
import { COLUMNS } from "@/lib/site";
import { useLocale } from "./LocaleProvider";
import { MASTERS } from "@/lib/masters";
import { columnName, isForeignLocale, localizeCraftTag, localizeMaster, localizePost, localizeTags } from "@/lib/i18n/content";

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
  const { locale, messages, fmt } = useLocale();
  const t = messages.search;
  const foreign = isForeignLocale(locale);
  const label = (doc: SiteSearchDocument) => {
    if (doc.kind === "master") {
      const m = MASTERS.find((x) => "master-" + x.slug === doc.slug);
      if (!m) return { title: doc.title, secondary: doc.enTitle, subtitle: doc.subtitle, tags: doc.tags };
      const lm = localizeMaster(m, locale);
      return { title: lm.name, secondary: lm.secondaryName + messages.masters.searchDocSuffix, subtitle: lm.summary, tags: m.craftFocus.map((c) => localizeCraftTag(c, locale)) };
    }
    const lp = localizePost(doc, locale);
    return { title: lp.title, secondary: foreign ? doc.title : doc.enTitle, subtitle: lp.subtitle, tags: localizeTags(doc.slug, doc.tags, locale) };
  };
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
          placeholder={t.placeholder}
          aria-label={t.aria}
        />
      </div>

      <div className="pill-row" style={{ marginBottom: "1.75rem" }}>
        <button
          type="button"
          className={`pill ${column === "all" ? "is-active" : ""}`}
          onClick={() => setColumn("all")}
        >
          {fmt(t.allColumns, { n: docs.length })}
        </button>
        <button
          type="button"
          className={column === "masters" ? "pill is-active" : "pill"}
          onClick={() => setColumn("masters")}
        >
          {fmt(t.masters, { n: docs.filter((d) => d.kind === "master").length })}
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
              {messages.columns[col.id].zh} ({count})
            </button>
          );
        })}
      </div>

      <div style={{ fontFamily: "var(--sans)", fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--mute)", marginBottom: "0.75rem" }}>
        {trimmed ? fmt(t.matched, { n: matches.length }) : fmt(t.total, { n: matches.length })}
      </div>

      <div style={{ borderTop: "1px solid var(--ink)" }}>
        {matches.length === 0 ? (
          <div style={{ padding: "3rem 0", fontFamily: "var(--cjk)", color: "var(--mute)" }}>
            {fmt(t.empty, { q: trimmed })}
          </div>
        ) : (
          matches.map((doc) => {
            const rawSnippet = buildSnippet(doc.plainText, trimmed);
            // Language purity: drop snippets whose excerpt is written in the other language.
            const snippetText = rawSnippet ? rawSnippet.before + rawSnippet.match + rawSnippet.after : "";
            const hanRe = /[\u3400-\u9fff]/;
            const latinRe = /[A-Za-z]{3,}/;
            const snippet =
              rawSnippet && (foreign ? !hanRe.test(snippetText) : !latinRe.test(snippetText))
                ? rawSnippet
                : null;
            return (
              <Link key={doc.slug} href={doc.href} className="search-result-card">
                <div className="sr-meta">
                  {doc.kind === "master" ? t.mastersMeta : columnName(messages, doc.column) + " · " + doc.date + " · " + fmt(messages.home.min, { n: doc.readingMinutes })}
                </div>
                <div className="sr-title">
                  {label(doc).title}
                </div>
                <p className="sr-snippet">
                  {snippet ? (
                    <>
                      {snippet.before}
                      <mark>{snippet.match}</mark>
                      {snippet.after}
                    </>
                  ) : (
                    label(doc).subtitle
                  )}
                </p>
                <div className="article-tags" style={{ marginTop: "0.65rem" }}>
                  {label(doc).tags.map((tg) => (
                    <span key={tg} className="tag-chip">
                      #{tg}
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
