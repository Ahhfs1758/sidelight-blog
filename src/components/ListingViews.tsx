"use client";

import Link from "next/link";
import { EditorialPlate } from "./EditorialPlate";
import { PackPlate } from "./PackPlate";
import { TOPIC_PLATES } from "@/lib/lacquerPack";
import { LocalizedPageHeader } from "./LocalizedPageHeader";
import { useLocale } from "./LocaleProvider";
import { columnName, isForeignLocale, localizePost } from "@/lib/i18n/content";
import type { PostSummary } from "@/lib/posts";
import { COLUMNS, TOPICS, type ColumnId } from "@/lib/site";

type ColKey = "lacquer" | "body" | "carving" | "inlay" | "connoisseur";
type TopKey = "curing" | "luster" | "layers";

const TOPIC_PLATE: Record<string, ColumnId> = {
  curing: "lacquer",
  luster: "inlay",
  layers: "carving",
};

function useL() {
  const ctx = useLocale();
  const foreign = isForeignLocale(ctx.locale);
  const L = (p: PostSummary) => localizePost(p, ctx.locale);
  return { ...ctx, foreign, L };
}

export function ColumnsIndex({ lists }: { lists: Record<string, PostSummary[]> }) {
  const { messages, fmt, foreign, L } = useL();
  return (
    <div className="page-shell">
      <LocalizedPageHeader kind="columns" />
      {COLUMNS.map((col) => {
        const list = lists[col.id] ?? [];
        const cm = messages.columns[col.id as ColKey];
        return (
          <section key={col.id} className="topic-band">
            <div>
              <div className="topic-kicker">
                {col.en} · {fmt(messages.columnsPage.pieces, { n: list.length })}
              </div>
              <Link href={`/columns/${col.id}`} className="topic-title">
                {col.en}
                <span className="cjk">{cm.zh}</span>
              </Link>
              <p className="topic-deck">{cm.longDeck}</p>
              <div style={{ marginTop: "1.35rem", maxWidth: "24rem" }}>
                <Link href={`/columns/${col.id}`} aria-label={fmt(messages.columnsPage.enterAria, { name: cm.zh })}>
                  <EditorialPlate column={col.id} aspect="compact" />
                </Link>
              </div>
            </div>
            <ul className="topic-list">
              {list.map((post) => (
                <li key={post.slug}>
                  <Link href={`/articles/${post.slug}`}>
                    {foreign ? L(post).title : post.enTitle}
                    <span className="sm">
                      {foreign ? post.title : L(post).title} · {post.date}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

export function TopicsIndex({ lists }: { lists: Record<string, PostSummary[]> }) {
  const { messages, fmt, foreign, L } = useL();
  return (
    <div className="page-shell">
      <LocalizedPageHeader kind="topics" />
      {TOPICS.map((topic) => {
        const list = lists[topic.id] ?? [];
        const tm = messages.topics[topic.id as TopKey];
        return (
          <section key={topic.id} className="topic-band">
            <div>
              <div className="topic-kicker">Topic · {fmt(messages.topicsPage.pieces, { n: list.length })}</div>
              <Link href={`/topics/${topic.id}`} className="topic-title">
                {topic.en}
                <span className="cjk">{tm.zh}</span>
              </Link>
              <p className="topic-deck">{tm.longDeck}</p>
              <div style={{ marginTop: "1.35rem", maxWidth: "24rem" }}>
                <Link href={`/topics/${topic.id}`} aria-label={fmt(messages.topicsPage.enterAria, { name: tm.zh })}>
                  {TOPIC_PLATES[topic.id] ? <PackPlate image={TOPIC_PLATES[topic.id]} aspect="compact" showCaption={false} /> : <EditorialPlate column={TOPIC_PLATE[topic.id] ?? "connoisseur"} aspect="compact" />}
                </Link>
              </div>
            </div>
            <ul className="topic-list">
              {list.map((post) => (
                <li key={post.slug}>
                  <Link href={`/articles/${post.slug}`}>
                    {foreign ? L(post).title : post.enTitle}
                    <span className="sm">
                      {foreign ? post.title : L(post).title} · {columnName(messages, post.column)} · {post.date}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

export function ColumnDetail({ colId, colEn, posts }: { colId: ColumnId; colEn: string; posts: PostSummary[] }) {
  const { messages, fmt, foreign, L } = useL();
  const cm = messages.columns[colId as ColKey];
  return (
    <div className="page-shell">
      <Link href="/columns" className="back-link">
        {messages.columnsPage.back}
      </Link>
      <div className="page-header column-header-grid">
        <div>
          <div className="page-kicker">{fmt(messages.columnsPage.detailKicker, { en: colEn, n: posts.length })}</div>
          <h1 className="page-title">
            {colEn}
            <span className="cjk">{cm.zh}</span>
          </h1>
          <p className="page-deck">{cm.longDeck}</p>
        </div>
        <div className="column-header-plate">
          <EditorialPlate column={colId} aspect="card" showCaption />
        </div>
      </div>

      <div className="stories">
        {posts.map((post, idx) => (
          <Link key={post.slug} href={`/articles/${post.slug}`} className={`story ${idx === 0 ? "wide" : ""}`}>
            <div className="story-num">{String(idx + 1).padStart(2, "0")}</div>
            <div className="story-body">
              <div className="story-cat">
                {post.date} · {fmt(messages.home.min, { n: post.readingMinutes })}
              </div>
              <div className="story-title">
                {foreign ? L(post).title : post.enTitle}
                <span className="cjk-t">{foreign ? post.title : L(post).title}</span>
              </div>
              <p className="story-deck">{L(post).subtitle}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function TopicDetail({ topicId, topicEn, posts }: { topicId: string; topicEn: string; posts: PostSummary[] }) {
  const { messages, fmt, foreign, L } = useL();
  const tm = messages.topics[topicId as TopKey];
  return (
    <div className="page-shell">
      <Link href="/topics" className="back-link">
        {messages.home.allTopics.replace(" →", "").replace(/^/, "← ")}
      </Link>
      <div className="page-header">
        <div className="page-kicker">{fmt(messages.topicsPage.detailKicker, { n: posts.length })}</div>
        <h1 className="page-title">
          {topicEn}
          <span className="cjk">{tm.zh}</span>
        </h1>
        <p className="page-deck">{tm.longDeck}</p>
      </div>

      {TOPIC_PLATES[topicId] && (
        <div className="topic-detail-plate">
          <PackPlate image={TOPIC_PLATES[topicId]} aspect="wide" lightbox code={"TOPIC · " + topicEn.toUpperCase()} />
        </div>
      )}

      <div className="latest">
        {posts.map((post) => (
          <Link key={post.slug} href={`/articles/${post.slug}`} className="latest-row">
            <span className="d">{post.date}</span>
            <span className="c">{columnName(messages, post.column)}</span>
            <span className="lt">
              {L(post).title}
              <span className="en-sub">{foreign ? post.title : post.enTitle}</span>
            </span>
            <span className="rt">{fmt(messages.home.min, { n: post.readingMinutes })}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
