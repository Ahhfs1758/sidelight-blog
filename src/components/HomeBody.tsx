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
  const { locale, messages, fmt } = useLocale();
  const h = messages.home;
  const foreign = isForeignLocale(locale);
  const L = (p: PostSummary) => localizePost(p, locale);
  const leadL = L(lead);

  return (
    <div className="home-body">
      <section id="lead-feature" className="feature is-registered">
        <div className="feature-grid">
          <div className="feature-copy">
            <div className="feature-label">
              {h.leadEssay} · {lead.columnEn} · {columnName(messages, lead.column)} · {lead.date}
            </div>
            <Link href={`/articles/${lead.slug}`} className="feature-title-link">
              <h2 className="feature-title">
                {foreign ? leadL.title : lead.enTitle}
                <span className="cjk">{foreign ? lead.title : leadL.subtitle}</span>
              </h2>
            </Link>
            <p className="feature-deck">{h.leadDeck}</p>
            <div className="feature-meta-row">
              <Link href={`/articles/${lead.slug}`} className="feature-go">
                {h.readEssay} <span />
              </Link>
              <span className="feature-stats">
                {fmt(h.wordsMinutes, { words: lead.words, min: lead.readingMinutes })}
              </span>
            </div>
          </div>

          <Link href={`/articles/${lead.slug}`} className="feature-plate-link" aria-label={leadL.title}>
            {POST_HEROES[lead.slug] ? <PackPlate image={POST_HEROES[lead.slug]} aspect="card" showCaption /> : null}
          </Link>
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
                href={`/articles/${post.slug}`}
                className={`story ${isWide ? "wide" : ""}`}
              >
                <div className="story-num">{num}</div>
                <div className="story-body">
                  <div className="story-cat">
                    {post.columnEn} · {columnName(messages, post.column)} · {post.date}
                  </div>
                  <div className="story-title">
                    {foreign ? lp.title : post.enTitle}
                    <span className="cjk-t">{foreign ? post.title : lp.title}</span>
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
          <Link href="/columns">{h.allColumns}</Link>
        </div>
        <div className="col-strip">
          {COLUMNS.map((col, idx) => {
            const cm = messages.columns[col.id];
            return (
              <Link key={col.id} href={`/columns/${col.id}`} className="col-card">
                <div>
                  <div className="col-index">0{idx + 1}</div>
                  <div className="en">{col.en}</div>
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
            <Link href="/topics">{h.allTopics}</Link>
          </div>

          <div className="dark-topics-grid">
            {TOPICS.map((topic, idx) => {
              const list = topicPosts[topic.id] ?? [];
              const tm = messages.topics[topic.id];
              return (
                <div key={topic.id} className="dark-topic-card">
                  <div className="dark-topic-head">
                    <span className="dark-topic-num">TOPIC // 0{idx + 1}</span>
                    <span className="dark-topic-count">{fmt(h.pieces, { n: list.length })}</span>
                  </div>
                  <Link href={`/topics/${topic.id}`} className="dark-topic-title">
                    {topic.en}
                    <span className="cjk">{tm.zh}</span>
                  </Link>
                  <p className="dark-topic-deck">{tm.deck}</p>
                  <ul className="dark-topic-list">
                    {list.slice(0, 4).map((post) => (
                      <li key={post.slug}>
                        <Link href={`/articles/${post.slug}`}>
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
          <Link href="/archive">{fmt(h.fullArchive, { n: posts.length })}</Link>
        </div>
        <div className="latest">
          {posts.slice(0, 8).map((post) => {
            const lp = L(post);
            return (
              <Link key={post.slug} href={`/articles/${post.slug}`} className="latest-row">
                <span className="d">{post.date}</span>
                <span className="c">{columnName(messages, post.column)}</span>
                <span className="lt">
                  {lp.title}
                  <span className="en-sub">{foreign ? post.title : post.enTitle}</span>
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
              RSS 2.0 Feed
            </a>
            <Link href="/studio" className="btn btn-primary">
              {h.openStudio}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
