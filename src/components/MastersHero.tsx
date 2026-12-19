"use client";

import { MASTERS_STATS } from "@/lib/masters";
import { isForeignLocale } from "@/lib/i18n/content";
import { useLocale } from "./LocaleProvider";

export function MastersHero() {
  const { locale, messages } = useLocale();
  const t = messages.masters;
  return (
    <section className="masters-hero">
      <div className="masters-hero-inner">
        <div className="masters-hero-kicker">
          <span className="master-seal-dot" aria-hidden="true" />
          VOL. 01 · MASTERS MONOGRAPH
        </div>
        <h1 className="masters-hero-title">
          Masters of Chinese Lacquer
          <span className="cjk">{t.monograph}</span>
        </h1>
        <p className="masters-hero-preface">{t.preface}</p>
        {isForeignLocale(locale) && (
          <p className="original-note" role="note">
            {t.originalNote}
          </p>
        )}
        <div className="masters-telemetry">
          <div>
            <span className="mt-num">{MASTERS_STATS.artists}</span>
            <span className="mt-label">{t.artists}</span>
          </div>
          <div>
            <span className="mt-num">{MASTERS_STATS.works}</span>
            <span className="mt-label">{t.works}</span>
          </div>
          <div>
            <span className="mt-num">{MASTERS_STATS.sources}</span>
            <span className="mt-label">{t.sources}</span>
          </div>
          <a className="masters-download" href="/downloads/urushi-life-masters-vol1.md" download>
            {t.download}
          </a>
        </div>
      </div>
    </section>
  );
}
