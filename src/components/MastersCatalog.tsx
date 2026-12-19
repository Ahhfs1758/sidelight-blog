"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Master } from "@/lib/masters";
import { useLocale } from "./LocaleProvider";
import { localizeCraftTag, localizeMaster, localizeWork } from "@/lib/i18n/content";

export function MastersCatalog({ masters, tags }: { masters: Master[]; tags: { tag: string; count: number }[] }) {
  const { locale, messages, fmt } = useLocale();
  const t = messages.masters;
  const hitTitle = (m: Master, title: string) => {
    const i = m.works.findIndex((w) => w.title === title);
    return i >= 0 ? localizeWork(m.slug, i, m.works[i], locale).title : title;
  };
  const sep = locale === "en" || locale === "es" || locale === "de" || locale === "it" || locale === "fr" || locale === "pt" || locale === "ru" ? ", " : "、";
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
            placeholder={t.searchPlaceholder}
            aria-label={t.searchAria}
          />
        </label>
        <div className="masters-tags" role="group" aria-label={t.tagsAria}>
          <button type="button" className={"masters-tag" + (tag === null ? " is-active" : "")} onClick={() => setTag(null)}>
            {t.all}
          </button>
          {tags.map((t) => (
            <button
              key={t.tag}
              type="button"
              className={"masters-tag" + (tag === t.tag ? " is-active" : "")}
              onClick={() => setTag(tag === t.tag ? null : t.tag)}
              aria-pressed={tag === t.tag}
            >
              {localizeCraftTag(t.tag, locale)}
            </button>
          ))}
        </div>
        <div className="masters-filter-meta" aria-live="polite">
          {fmt(t.mastersCount, { n: filtered.length })}
          {query.trim() && workHits > 0 ? " · " + fmt(t.workHits, { n: workHits }) : ""}
        </div>
      </div>

      {filtered.length === 0 && (
        <p className="masters-empty">{t.empty}</p>
      )}

      {lead && (
        <Link href={"/masters/" + lead.m.slug} className="master-lead">
          <div className="master-lead-seal" aria-hidden="true">
            {lead.m.name.slice(0, 1)}
          </div>
          <div className="master-lead-body">
            <div className="master-kicker">
              <span className="master-seal-dot" aria-hidden="true" />
              {t.featured}
            </div>
            <h2 className="master-lead-name">
              {localizeMaster(lead.m, locale).name}
              <span>{localizeMaster(lead.m, locale).secondaryName}</span>
            </h2>
            <div className="master-meta">
              {localizeMaster(lead.m, locale).era} · {localizeMaster(lead.m, locale).region}
            </div>
            <p className="master-summary">{localizeMaster(lead.m, locale).summary}</p>
            <div className="master-chips">
              {lead.m.craftFocus.map((c) => (
                <span key={c}>{localizeCraftTag(c, locale)}</span>
              ))}
            </div>
            {lead.hits.length > 0 && (
              <div className="master-hits">{t.hits}{lead.hits.slice(0, 4).map((h) => hitTitle(lead.m, h)).join(sep)}{lead.hits.length > 4 ? t.hitsMore : ""}</div>
            )}
            <div className="master-lead-foot">
              <span>{fmt(t.worksCount, { n: lead.m.works.length })}</span>
              <span className="master-go">{t.readChapter}</span>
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
                  <span className="master-card-count">{fmt(t.worksShort, { n: m.works.length })}</span>
                </div>
                <h3 className="master-card-name">
                  {localizeMaster(m, locale).name}
                  <span>{localizeMaster(m, locale).secondaryName}</span>
                </h3>
                <div className="master-meta">{localizeMaster(m, locale).region}</div>
                <p className="master-summary">{localizeMaster(m, locale).summary}</p>
                <div className="master-chips">
                  {m.craftFocus.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                {hits.length > 0 && (
                  <div className="master-hits">{t.hits}{hits.slice(0, 3).map((h) => hitTitle(m, h)).join(sep)}{hits.length > 3 ? t.hitsMore : ""}</div>
                )}
                <div className="master-card-foot">{t.readChapter}</div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
