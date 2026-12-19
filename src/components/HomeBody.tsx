"use client";

import Link from "next/link";
import { PackPlate } from "@/components/PackPlate";
import { POST_HEROES } from "@/lib/lacquerPack";
import { StrataExplorer } from "@/components/StrataExplorer";
import { MastersBand } from "@/components/MastersBand";
import { useLocale } from "@/components/LocaleProvider";
import { columnName, isForeignLocale, localizePost } from "@/lib/i18n/content";
import type { PostSummary } from "@/lib/posts";
import { COLUMNS, TOPICS } from "@/lib/site";
import { V2_UI } from "@/lib/v2Content";

export function HomeBody({
  posts,
  lead,
  issuePosts,
  columnCounts,
  topicPosts,
}: {
  posts: PostSummary[];
  lead: PostSummary;
  issuePosts: PostSummary[];
  columnCounts: Record<string, number>;
  topicPosts: Record<string, PostSummary[]>;
}) {
  const { locale, messages, fmt, href } = useLocale();
  const h = messages.home;
  const v2 = V2_UI[locale];
  const foreign = isForeignLocale(locale);
  const L = (p: PostSummary) => localizePost(p, locale);
  const leadL = L(lead);

  return (
    <div className="home-body">
      <section id="lead-feature" className="feature is-registered">
        <div className="feature-grid">
          <div className="feature-copy">
            <div className="feature-label">
              {h.leadEssay} · {columnName(messages, lead.column)} · {lead.date}
            </div>
            <Link href={href(`/articles/${lead.slug}`)} className="feature-title-link">
              <h2 className="feature-title">
                {leadL.title}
                {!foreign && <span className="cjk">{leadL.subtitle}</span>}
              </h2>
            </Link>
            <p className="feature-deck">{h.leadDeck}</p>
            <div className="feature-meta-row">
              <Link href={href(`/articles/${lead.slug}`)} className="feature-go">
                {h.readEssay} <span />
              </Link>
              <span className="feature-stats">
                {fmt(h.wordsMinutes, { words: lead.words, min: lead.readingMinutes })}
              </span>
            </div>
          </div>

          <Link href={href(`/articles/${lead.slug}`)} className="feature-plate-link" aria-label={leadL.title}>
            {POST_HEROES[lead.slug] ? <PackPlate image={POST_HEROES[lead.slug]} aspect="card" showCaption /> : null}
          </Link>
        </div>
      </section>
      <section className="v2-home-band" aria-label={v2.homeBand.title}>
        <div className="v2-home-head">
          <div className="v2-kicker">{v2.homeBand.kicker}</div>
          <h2 className="v2-home-title">{v2.homeBand.title}</h2>
          <p className="v2-home-deck">{v2.homeBand.deck}</p>
        </div>
        <div className="v2-home-grid">
          {[
            {
              path: "/timeline",
              code: "01",
              src: "/images/lacquer-pack-v2/timeline-hemudu-bowl.webp",
              title: v2.timeline.title,
              desc: v2.timeline.deck,
              stat: `8 ${v2.timeline.erasUnit} · 20 ${v2.timeline.milestonesUnit}`,
            },
            {
              path: "/schools",
              code: "02",
              src: "/images/lacquer-pack-v2/school-fuzhou-bodiless.webp",
              title: v2.schools.title,
              desc: v2.schools.deck,
              stat: `8 ${v2.schools.schoolsUnit}`,
            },
            {
              path: "/glossary",
              code: "03",
              src: "/images/lacquer-pack-v2/glossary-raw-urushi-filter.webp",
              title: v2.glossary.title,
              desc: v2.glossary.deck,
              stat: `45 ${v2.glossary.termsUnit}`,
            },
            {
              path: "/gallery",
              code: "04",
              src: "/images/lacquer-pack-v2/gallery-cinnabar-peony-box.webp",
              title: v2.gallery.title,
              desc: v2.gallery.deck,
              stat: `53 ${v2.gallery.platesUnit}`,
            },
          ].map((pillar) => (
            <Link key={pillar.path} href={href(pillar.path)} className="v2-pillar-card">
              <div className="v2-pillar-media">
                <img src={pillar.src} alt={pillar.title} loading="lazy" decoding="async" />
                <span className="v2-plate-code">{pillar.code}</span>
              </div>
              <div className="v2-pillar-body">
                <div className="v2-pillar-stat">{pillar.stat}</div>
                <h3 className="v2-pillar-title">{pillar.title}</h3>
                <p className="v2-pillar-desc">{pillar.desc}</p>
                <span className="v2-pillar-cta">{v2.homeBand.enter} →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>


      <section className="sec">
        <div className="sec-head">
          <h2>{h.inThisIssue}</h2>
          <span className="meta">{h.sevenNotes}</span>
        </div>
        <div className="stories is-telemetry">
          {issuePosts.map((post, i) => {
            const num = String(i + 1).padStart(2, "0");
            const isWide = i === 0;
            const lp = L(post);
            return (
              <Link
                key={post.slug}
                href={href(`/articles/${post.slug}`)}
                className={`story ${isWide ? "wide" : ""}`}
              >
                <div className="story-num">{num}</div>
                <div className="story-body">
                  <div className="story-cat">
                    {columnName(messages, post.column)} · {post.date}
                  </div>
                  <div className="story-title">
                    {lp.title}
                  </div>
                  <p className="story-deck">{lp.subtitle}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="sec">
        <div className="sec-head">
          <h2>{h.columns}</h2>
          <Link href={href("/columns")}>{h.allColumns}</Link>
        </div>
        <div className="col-strip">
          {COLUMNS.map((col, idx) => {
            const cm = messages.columns[col.id];
            return (
              <Link key={col.id} href={href(`/columns/${col.id}`)} className="col-card">
                <div>
                  <div className="col-index">0{idx + 1}</div>
                  <div className="zh">{cm.zh}</div>
                  <p className="deck">{cm.deck}</p>
                </div>
                <div className="count">{fmt(h.notes, { n: columnCounts[col.id] ?? 0 })}</div>
              </Link>
            );
          })}
        </div>
      </section>

      <StrataExplorer />

      <section id="topics-band" className="dark-band">
        <div className="dark-band-inner">
          <div className="sec-head">
            <div>
              <div className="cover-kicker" style={{ marginBottom: "0.45rem" }}>
                {h.topicsKicker}
              </div>
              <h2>{h.topicsTitle}</h2>
            </div>
            <Link href={href("/topics")}>{h.allTopics}</Link>
          </div>

          <div className="dark-topics-grid">
            {TOPICS.map((topic, idx) => {
              const list = topicPosts[topic.id] ?? [];
              const tm = messages.topics[topic.id];
              return (
                <div key={topic.id} className="dark-topic-card">
                  <div className="dark-topic-head">
                    <span className="dark-topic-num">{messages.ui.topicNo} 0{idx + 1}</span>
                    <span className="dark-topic-count">{fmt(h.pieces, { n: list.length })}</span>
                  </div>
                  <Link href={href(`/topics/${topic.id}`)} className="dark-topic-title">
                    {tm.zh}
                  </Link>
                  <p className="dark-topic-deck">{tm.deck}</p>
                  <ul className="dark-topic-list">
                    {list.slice(0, 4).map((post) => (
                      <li key={post.slug}>
                        <Link href={href(`/articles/${post.slug}`)}>
                          <span className="dt-zh">{L(post).title}</span>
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

      <MastersBand />

      <section className="sec">
        <div className="sec-head">
          <h2>{h.completeIndex}</h2>
          <Link href={href("/archive")}>{fmt(h.fullArchive, { n: posts.length })}</Link>
        </div>
        <div className="latest">
          {posts.slice(0, 8).map((post) => {
            const lp = L(post);
            return (
              <Link key={post.slug} href={href(`/articles/${post.slug}`)} className="latest-row">
                <span className="d">{post.date}</span>
                <span className="c">{columnName(messages, post.column)}</span>
                <span className="lt">
                  {lp.title}
                </span>
                <span className="rt">{fmt(h.min, { n: post.readingMinutes })}</span>
              </Link>
            );
          })}
        </div>

        <div className="utility-band">
          <div>
            <div className="page-kicker" style={{ marginBottom: "0.35rem" }}>
              {h.subscribeKicker}
            </div>
            <h3>{h.subscribeTitle}</h3>
            <p>{h.subscribeDeck}</p>
          </div>
          <div className="utility-actions">
            <a href="/rss.xml" className="btn btn-ghost">
              {messages.footer.rss}
            </a>
            <Link href={href("/studio")} className="btn btn-primary">
              {h.openStudio}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
