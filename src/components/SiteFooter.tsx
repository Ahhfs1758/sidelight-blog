"use client";

import Link from "next/link";
import { COLUMNS, SITE, TOPICS } from "@/lib/site";
import { useLocale } from "./LocaleProvider";

export function SiteFooter() {
  const { messages } = useLocale();
  const f = messages.footer;
  return (
    <footer className="site-foot">
      <div className="foot-grid">
        <div>
          <div className="foot-brand">
            <em>{messages.home.brandZh}</em>
            {SITE.enName}
          </div>
          <p className="blurb">{f.tagline}</p>
        </div>

        <div className="foot-col">
          <h4>{f.columns}</h4>
          {COLUMNS.map((col) => (
            <Link key={col.id} href={`/columns/${col.id}`}>
              {messages.columns[col.id].zh} · {col.en}
            </Link>
          ))}
        </div>

        <div className="foot-col">
          <h4>{f.topics}</h4>
          {TOPICS.map((topic) => (
            <Link key={topic.id} href={`/topics/${topic.id}`}>
              {messages.topics[topic.id].zh}
            </Link>
          ))}
        </div>

        <div className="foot-col">
          <h4>{f.publication}</h4>
          <Link href="/masters">{f.masters}</Link>
          <Link href="/archive">{f.archive}</Link>
          <Link href="/search">{f.search}</Link>
          <Link href="/studio">{f.studio}</Link>
          <Link href="/about">{f.about}</Link>
          <a href="/rss.xml">{f.rss}</a>
        </div>
      </div>

      <div className="foot-note">
        <span>© {new Date().getFullYear()} {SITE.title} · {f.writtenBy} {SITE.author}</span>
        <span>{f.disclaimer}</span>
      </div>
    </footer>
  );
}
