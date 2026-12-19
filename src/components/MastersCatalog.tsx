"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Master } from "@/lib/masters";

export function MastersCatalog({ masters, tags }: { masters: Master[]; tags: { tag: string; count: number }[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return masters
      .map((m) => {
        if (tag && !m.craftFocus.includes(tag)) return null;
        if (!q) return { m, hits: [] as string[] };
        const artistHay = [m.name, m.englishName, m.eraOrGeneration, m.regionOrAffiliation, m.craftFocus.join(" "), m.summary]
          .join(" ")
          .toLowerCase();
        const hits = m.works
          .filter((w) =>
            [w.title, w.year, w.medium, w.exhibitionOrCollection, w.note, w.sourceName]
              .filter(Boolean)
              .join(" ")
              .toLowerCase()
              .includes(q)
          )
          .map((w) => w.title);
        if (artistHay.includes(q) || hits.length > 0) return { m, hits };
        return null;
      })
      .filter((x): x is { m: Master; hits: string[] } => Boolean(x));
  }, [masters, query, tag]);

  const lead = filtered.find((x) => x.m.featured);
  const rest = filtered.filter((x) => !x.m.featured);
  const workHits = filtered.reduce((n, x) => n + x.hits.length, 0);

  return (
    <div className="masters-catalog">
      <div className="masters-filter" role="search">
        <label className="masters-search">
          <Search size={15} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="检索名家、作品、工艺或收藏机构…"
            aria-label="检索名家或作品"
          />
        </label>
        <div className="masters-tags" role="group" aria-label="按工艺方向筛选">
          <button type="button" className={"masters-tag" + (tag === null ? " is-active" : "")} onClick={() => setTag(null)}>
            全部
          </button>
          {tags.map((t) => (
            <button
              key={t.tag}
              type="button"
              className={"masters-tag" + (tag === t.tag ? " is-active" : "")}
              onClick={() => setTag(tag === t.tag ? null : t.tag)}
              aria-pressed={tag === t.tag}
            >
              {t.tag}
            </button>
          ))}
        </div>
        <div className="masters-filter-meta" aria-live="polite">
          {filtered.length} 位名家
          {query.trim() && workHits > 0 ? " · " + workHits + " 条作品命中" : ""}
        </div>
      </div>

      {filtered.length === 0 && (
        <p className="masters-empty">没有找到匹配的名家或作品，换个关键词或清除工艺筛选试试。</p>
      )}

      {lead && (
        <Link href={"/masters/" + lead.m.slug} className="master-lead">
          <div className="master-lead-seal" aria-hidden="true">
            {lead.m.name.slice(0, 1)}
          </div>
          <div className="master-lead-body">
            <div className="master-kicker">
              <span className="master-seal-dot" aria-hidden="true" />
              FEATURED CHAPTER · 重点章节 · 01
            </div>
            <h2 className="master-lead-name">
              {lead.m.name}
              <span>{lead.m.englishName}</span>
            </h2>
            <div className="master-meta">
              {lead.m.eraOrGeneration} · {lead.m.regionOrAffiliation}
            </div>
            <p className="master-summary">{lead.m.summary}</p>
            <div className="master-chips">
              {lead.m.craftFocus.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
            {lead.hits.length > 0 && (
              <div className="master-hits">命中作品：{lead.hits.slice(0, 4).join("、")}{lead.hits.length > 4 ? " 等" : ""}</div>
            )}
            <div className="master-lead-foot">
              <span>{lead.m.works.length} 条可查作品</span>
              <span className="master-go">阅读本章 →</span>
            </div>
          </div>
        </Link>
      )}

      {rest.length > 0 && (
        <div className="masters-grid">
          {rest.map(({ m, hits }) => {
            const idx = masters.findIndex((x) => x.slug === m.slug) + 1;
            return (
              <Link key={m.slug} href={"/masters/" + m.slug} className="master-card">
                <div className="master-card-top">
                  <span className="master-card-no">{String(idx).padStart(2, "0")}</span>
                  <span className="master-card-count">{m.works.length} 条作品</span>
                </div>
                <h3 className="master-card-name">
                  {m.name}
                  <span>{m.englishName}</span>
                </h3>
                <div className="master-meta">{m.regionOrAffiliation}</div>
                <p className="master-summary">{m.summary}</p>
                <div className="master-chips">
                  {m.craftFocus.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                {hits.length > 0 && (
                  <div className="master-hits">命中作品：{hits.slice(0, 3).join("、")}{hits.length > 3 ? " 等" : ""}</div>
                )}
                <div className="master-card-foot">阅读本章 →</div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
