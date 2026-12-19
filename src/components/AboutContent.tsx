"use client";

import Link from "next/link";
import { COLUMNS, SITE, TOPICS } from "@/lib/site";
import { useLocale } from "@/components/LocaleProvider";

const AND: Record<string, string> = { "zh-CN": "与", "zh-HK": "與", "zh-TW": "與", en: " and ", es: " y ", ja: "と", de: " und ", it: " e ", fr: " et ", ko: " 및 ", pt: " e ", ru: " и ", ar: " و" };
const SEP: Record<string, string> = { "zh-CN": "、", "zh-HK": "、", "zh-TW": "、", ja: "、", ko: ", ", ar: "، " };

export function AboutContent({ totalPosts }: { totalPosts: number }) {
  const { locale, messages, fmt } = useLocale();
  const a = messages.about;
  const cols = COLUMNS.map((c) => ({ zh: messages.columns[c.id].zh, en: c.en }));
  const cjkParens = locale.startsWith("zh") || locale === "ja";

  return (
    <div className="page-shell">
      <div className="page-header">
        <div className="page-kicker">About · Colophon</div>
        <h1 className="page-title">
          Reading lacquer in oblique light
          <span className="cjk">{a.cjk}</span>
        </h1>
      </div>

      <div className="about-grid">
        <div className="prose" style={{ marginTop: 0 }}>
          <p className="p-en">
            Direct light flattens lacquer into a mirror. Oblique light reveals its depth, its strata, and the quiet patience of the curing room.
          </p>
          <p className="p-zh">{a.intro}</p>
          <h2 className="prose-h2">{a.whyTitle}</h2>
          <p className="p-zh">
            {a.whyBefore}
            {cols.map((c, i) => (
              <span key={c.en}>
                <strong>
                  {c.zh}
                  {cjkParens ? "（" + c.en + "）" : " (" + c.en + ")"}
                </strong>
                {i < cols.length - 2 ? (SEP[locale] ?? ", ") : i === cols.length - 2 ? AND[locale] : ""}
              </span>
            ))}
            {a.whyAfter}
          </p>
          <h2 className="prose-h2">{a.readTitle}</h2>
          <p className="p-zh">
            {a.readBefore}
            <a href="/rss.xml" style={{ color: "var(--ember)", textDecoration: "underline", textUnderlineOffset: "4px" }}>
              /rss.xml
            </a>
            {a.readAfter}
          </p>
          <h2 className="prose-h2">{a.statementTitle}</h2>
          <p className="p-zh">
            {messages.footer.disclaimer} {a.statement}
          </p>
        </div>

        <aside className="about-side">
          <h3>Publication Info</h3>
          <dl>
            <div>
              <dt>{a.author}</dt>
              <dd>{SITE.author}</dd>
            </div>
            <div>
              <dt>{a.focus}</dt>
              <dd>{a.focusValue}</dd>
            </div>
            <div>
              <dt>{a.catalog}</dt>
              <dd>{fmt(a.catalogValue, { posts: totalPosts, columns: COLUMNS.length, topics: TOPICS.length })}</dd>
            </div>
            <div>
              <dt>{a.feed}</dt>
              <dd>
                <a href="/rss.xml" style={{ color: "var(--ember)" }}>
                  RSS 2.0 (/rss.xml)
                </a>
              </dd>
            </div>
            <div>
              <dt>{a.authoring}</dt>
              <dd>
                <Link href="/studio" style={{ color: "var(--ember)" }}>
                  {a.openStudio}
                </Link>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
