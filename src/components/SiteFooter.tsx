import Link from "next/link";
import { COLUMNS, SITE, TOPICS } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-foot">
      <div className="foot-grid">
        <div>
          <div className="foot-brand">
            <em>{SITE.zhName}</em>
            {SITE.enName}
          </div>
          <p className="blurb">{SITE.tagline}</p>
        </div>

        <div className="foot-col">
          <h4>Columns</h4>
          {COLUMNS.map((col) => (
            <Link key={col.id} href={`/columns/${col.id}`}>
              {col.zh} · {col.en}
            </Link>
          ))}
        </div>

        <div className="foot-col">
          <h4>Topics</h4>
          {TOPICS.map((topic) => (
            <Link key={topic.id} href={`/topics/${topic.id}`}>
              {topic.zh}
            </Link>
          ))}
        </div>

        <div className="foot-col">
          <h4>Publication</h4>
          <Link href="/masters">名家作品册 Masters</Link>
          <Link href="/archive">年月归档 Archive</Link>
          <Link href="/search">全文检索 Search</Link>
          <Link href="/studio">写作台 Studio</Link>
          <Link href="/about">关于与版权 About</Link>
          <a href="/rss.xml">RSS 2.0 订阅</a>
        </div>
      </div>

      <div className="foot-note">
        <span>© {new Date().getFullYear()} {SITE.title} · Written by {SITE.author}</span>
        <span>{SITE.disclaimer}</span>
      </div>
    </footer>
  );
}
