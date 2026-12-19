import Link from "next/link";
import { CoverHero } from "@/components/CoverHero";
import { EditorialPlate } from "@/components/EditorialPlate";
import { StrataExplorer } from "@/components/StrataExplorer";
import { MastersBand } from "@/components/MastersBand";
import { getAllPosts, getLeadPost, getPostsByColumn, getPostsByTopic } from "@/lib/posts";
import { COLUMNS, TOPICS } from "@/lib/site";

export default function HomePage() {
  const posts = getAllPosts();
  const lead = getLeadPost();
  const issuePosts = [lead, ...posts.filter((p) => p.slug !== lead.slug)].slice(0, 7);

  return (
    <>
      <CoverHero leadSlug={lead.slug} totalPosts={posts.length} />

      <div className="home-body">
        {/* Asymmetric Lead Feature with Bespoke Editorial Plate */}
        <section id="lead-feature" className="feature is-registered">
          <div className="feature-grid">
            <div className="feature-copy">
              <div className="feature-label">
                Lead Essay · {lead.columnEn} · {lead.columnZh} · {lead.date}
              </div>
              <Link href={`/articles/${lead.slug}`} className="feature-title-link">
                <h2 className="feature-title">
                  Why polished urushi holds <em>light</em> beneath the surface
                  <span className="cjk">{lead.subtitle}</span>
                </h2>
              </Link>
              <p className="feature-deck">
                不谈浮艳高光。写漆膜在荫房湿热里凝成温润，又在掌心与细炭的反复推拭间，慢慢沉出入木三分的幽光。
              </p>
              <div className="feature-meta-row">
                <Link href={`/articles/${lead.slug}`} className="feature-go">
                  Read Essay <span />
                </Link>
                <span className="feature-stats">
                  {lead.words} 字 · 约 {lead.readingMinutes} 分钟阅读
                </span>
              </div>
            </div>

            <Link href={`/articles/${lead.slug}`} className="feature-plate-link" aria-label={lead.title}>
              <EditorialPlate column={lead.column} aspect="card" showCaption />
            </Link>
          </div>
        </section>

        {/* Numbered Editorial Index */}
        <section className="sec">
          <div className="sec-head">
            <h2>In this issue</h2>
            <span className="meta">SEVEN SELECTED NOTES</span>
          </div>
          <div className="stories is-telemetry">
            {issuePosts.map((post, i) => {
              const num = String(i + 1).padStart(2, "0");
              const isWide = i === 0;
              return (
                <Link
                  key={post.slug}
                  href={`/articles/${post.slug}`}
                  className={`story ${isWide ? "wide" : ""}`}
                >
                  <div className="story-num">{num}</div>
                  <div className="story-body">
                    <div className="story-cat">
                      {post.columnEn} · {post.columnZh} · {post.date}
                    </div>
                    <div className="story-title">
                      {post.enTitle}
                      <span className="cjk-t">{post.title}</span>
                    </div>
                    <p className="story-deck">{post.subtitle}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Five Columns Showcase */}
        <section className="sec">
          <div className="sec-head">
            <h2>Columns</h2>
            <Link href="/columns">All columns →</Link>
          </div>
          <div className="col-strip">
            {COLUMNS.map((col, idx) => {
              const count = getPostsByColumn(col.id).length;
              return (
                <Link key={col.id} href={`/columns/${col.id}`} className="col-card">
                  <div>
                    <div className="col-index">0{idx + 1}</div>
                    <div className="en">{col.en}</div>
                    <div className="zh">{col.zh}</div>
                    <p className="deck">{col.deck}</p>
                  </div>
                  <div className="count">{count} notes →</div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Interactive Lacquer Strata & Process Explorer */}
        <StrataExplorer />

        {/* Dark Obsidian Curated Topics Band (Dramatic Light–Dark–Light Magazine Pacing) */}
        <section id="topics-band" className="dark-band">
          <div className="dark-band-inner">
            <div className="sec-head">
              <div>
                <div className="cover-kicker" style={{ marginBottom: "0.45rem" }}>
                  CURATED READING PATHS
                </div>
                <h2>Topics in Shadow</h2>
              </div>
              <Link href="/topics">All topics →</Link>
            </div>

            <div className="dark-topics-grid">
              {TOPICS.map((topic, idx) => {
                const topicPosts = getPostsByTopic(topic.id);
                return (
                  <div key={topic.id} className="dark-topic-card">
                    <div className="dark-topic-head">
                      <span className="dark-topic-num">TOPIC // 0{idx + 1}</span>
                      <span className="dark-topic-count">{topicPosts.length} 篇</span>
                    </div>
                    <Link href={`/topics/${topic.id}`} className="dark-topic-title">
                      {topic.en}
                      <span className="cjk">{topic.zh}</span>
                    </Link>
                    <p className="dark-topic-deck">{topic.deck}</p>
                    <ul className="dark-topic-list">
                      {topicPosts.slice(0, 4).map((post) => (
                        <li key={post.slug}>
                          <Link href={`/articles/${post.slug}`}>
                            <span className="dt-zh">{post.title}</span>
                            <span className="dt-date">{post.date}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Masters Monograph Showcase */}
        <MastersBand />

        {/* Complete Index + RSS & Writing Studio Callout */}
        <section className="sec">
          <div className="sec-head">
            <h2>Complete Index</h2>
            <Link href="/archive">Full archive ({posts.length}) →</Link>
          </div>
          <div className="latest">
            {posts.slice(0, 8).map((post) => (
              <Link key={post.slug} href={`/articles/${post.slug}`} className="latest-row">
                <span className="d">{post.date}</span>
                <span className="c">{post.columnZh}</span>
                <span className="lt">
                  {post.title}
                  <span className="en-sub">{post.enTitle}</span>
                </span>
                <span className="rt">{post.readingMinutes} min</span>
              </Link>
            ))}
          </div>

          <div className="utility-band">
            <div>
              <div className="page-kicker" style={{ marginBottom: "0.35rem" }}>
                SUBSCRIBE & AUTHORING
              </div>
              <h3>订阅大漆人生，或直接起草下一篇笔记</h3>
              <p>支持标准 RSS 2.0 阅读器订阅，也内置了与本站排版一致的 Markdown 写作台。</p>
            </div>
            <div className="utility-actions">
              <a href="/rss.xml" className="btn btn-ghost">
                RSS 2.0 Feed
              </a>
              <Link href="/studio" className="btn btn-primary">
                Open Writing Studio →
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
