import Link from "next/link";
import { CoverSidelightSvg } from "@/components/SidelightArt";
import { getAllPosts, getLeadPost, getPostsByColumn, getPostsByTopic } from "@/lib/posts";
import { COLUMNS, SITE, TOPICS } from "@/lib/site";

export default function HomePage() {
  const posts = getAllPosts();
  const lead = getLeadPost();
  const issuePosts = [lead, ...posts.filter((p) => p.slug !== lead.slug)].slice(0, 7);

  return (
    <>
      <section className="cover">
        <div className="cover-copy">
          <div className="cover-kicker">APPLE ECOSYSTEM · FIELD NOTES</div>
          <div className="cover-titles">
            <h1 className="cover-zh">侧光</h1>
            <div className="cover-en">
              SIDE<em>LIGHT</em>
            </div>
          </div>
          <p className="cover-deck">{SITE.tagline}</p>
          <div className="cover-actions">
            <Link href={`/articles/${lead.slug}`} className="cover-cta">
              Read the lead →
            </Link>
            <Link href="/archive" className="cover-cta cover-cta-muted">
              All {posts.length} Notes
            </Link>
          </div>
        </div>
        <div className="cover-art">
          <CoverSidelightSvg />
        </div>
      </section>

      <div className="home-body">
        <section className="feature">
          <div className="feature-label">Lead · {lead.columnEn} · {lead.columnZh}</div>
          <Link href={`/articles/${lead.slug}`}>
            <h2 className="feature-title">
              When the hinge <em>forgets</em> to announce itself
              <span className="cjk">{lead.subtitle}</span>
            </h2>
          </Link>
          <div className="feature-row">
            <p className="feature-deck">
              不写跑分。写金属与阻尼如何悄悄对齐呼吸——以及「好用」怎样藏进机械公差与经年手感。
            </p>
            <Link href={`/articles/${lead.slug}`} className="feature-go">
              Continue <span />
            </Link>
          </div>
        </section>

        <section className="sec">
          <div className="sec-head">
            <h2>In this issue</h2>
            <span className="meta">SEVEN SELECTED NOTES</span>
          </div>
          <div className="stories">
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
                      {post.columnEn} · {post.columnZh}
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

        <section className="sec">
          <div className="sec-head">
            <h2>Columns</h2>
            <Link href="/columns">All columns →</Link>
          </div>
          <div className="col-strip">
            {COLUMNS.map((col) => {
              const count = getPostsByColumn(col.id).length;
              return (
                <Link key={col.id} href={`/columns/${col.id}`} className="col-card">
                  <div>
                    <div className="en">{col.en}</div>
                    <div className="zh">{col.zh}</div>
                    <p className="deck">{col.deck}</p>
                  </div>
                  <div className="count">{count} notes</div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="sec">
          <div className="sec-head">
            <h2>Topics</h2>
            <Link href="/topics">All topics →</Link>
          </div>
          {TOPICS.map((topic) => {
            const topicPosts = getPostsByTopic(topic.id);
            return (
              <div key={topic.id} className="topic-band">
                <div>
                  <div className="topic-kicker">Curated Topic · {topicPosts.length} 篇</div>
                  <Link href={`/topics/${topic.id}`} className="topic-title">
                    {topic.en}
                    <span className="cjk">{topic.zh}</span>
                  </Link>
                  <p className="topic-deck">{topic.deck}</p>
                </div>
                <ul className="topic-list">
                  {topicPosts.map((post) => (
                    <li key={post.slug}>
                      <Link href={`/articles/${post.slug}`}>
                        {post.enTitle}
                        <span className="sm">{post.title} · {post.date}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </section>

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
              <h3>订阅侧光，或直接起草下一篇笔记</h3>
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
