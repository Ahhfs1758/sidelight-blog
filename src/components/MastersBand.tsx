"use client";

import Link from "next/link";
import { MASTERS, MASTERS_STATS } from "@/lib/masters";
import { localizeMaster } from "@/lib/i18n/content";
import { useLocale } from "./LocaleProvider";

export function MastersBand() {
  const { locale, messages, fmt } = useLocale();
  const t = messages.masters;
  const leadRaw = MASTERS.find((m) => m.featured) ?? MASTERS[0];
  const lead = { ...leadRaw, l: localizeMaster(leadRaw, locale) };
  const others = MASTERS.filter((m) => m.slug !== lead.slug)
    .slice(0, 4)
    .map((m) => ({ ...m, l: localizeMaster(m, locale) }));

  return (
    <section className="masters-band" aria-labelledby="masters-band-title">
      <div className="masters-band-inner">
        <div className="masters-band-head">
          <div>
            <div className="masters-hero-kicker">
              <span className="master-seal-dot" aria-hidden="true" />
              VOL. 01 · MASTERS MONOGRAPH
            </div>
            <h2 id="masters-band-title" className="masters-band-title">
              Chinese Lacquer <em>Masters</em>
              <span className="cjk">{t.bandTitle}</span>
            </h2>
          </div>
          <div className="masters-band-side">
            <p>
              {fmt(t.bandText, {
                artists: MASTERS_STATS.artists,
                works: MASTERS_STATS.works,
                sources: MASTERS_STATS.sources,
              })}
            </p>
            <div className="masters-band-actions">
              <Link href="/masters" className="masters-band-btn">
                {t.bandEnter}
              </Link>
              <a href="/downloads/urushi-life-masters-vol1.md" download className="masters-band-link">
                {t.bandDownload}
              </a>
            </div>
          </div>
        </div>

        <div className="masters-band-grid">
          <Link href={"/masters/" + lead.slug} className="mb-lead">
            <div className="mb-seal" aria-hidden="true">{lead.name.slice(0, 1)}</div>
            <div className="mb-kicker">{t.bandFeatured}</div>
            <div className="mb-name">
              {lead.l.name}
              <span>{lead.l.secondaryName}</span>
            </div>
            <div className="mb-meta">{lead.l.region}</div>
            <p className="mb-summary">{lead.l.summary}</p>
            <div className="mb-foot">{fmt(t.bandWorks, { n: lead.works.length })}</div>
          </Link>
          <div className="mb-list">
            {others.map((m) => (
              <Link key={m.slug} href={"/masters/" + m.slug} className="mb-item">
                <div>
                  <div className="mb-item-name">
                    {m.l.name}
                    <span>{m.l.secondaryName}</span>
                  </div>
                  <div className="mb-item-tags">{m.l.craftFocus.slice(0, 3).join(" · ")}</div>
                </div>
                <div className="mb-item-count">{fmt(t.bandItems, { n: m.works.length })}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
