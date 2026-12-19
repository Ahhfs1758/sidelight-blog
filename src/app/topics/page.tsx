import type { Metadata } from "next";
import Link from "next/link";
import { EditorialPlate } from "@/components/EditorialPlate";
import { getPostsByTopic } from "@/lib/posts";
import { TOPICS, type ColumnId } from "@/lib/site";

export const metadata: Metadata = {
  title: "专题 Topics",
  description: "跨栏目策展的长期工艺主题：荫房与时间、侧光与幽光、层叠与显影。",
};

const TOPIC_PLATE: Record<string, ColumnId> = {
  curing: "lacquer",
  luster: "inlay",
  layers: "carving",
};

export default function TopicsPage() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <div className="page-kicker">Topics · 专题策展</div>
        <h1 className="page-title">
          Curated craft paths
          <span className="cjk">把跨工序的连续观察，收进同一张案头</span>
        </h1>
        <p className="page-deck">
          每个专题串联来自不同栏目的长文，方便围绕时间、光线或层叠结构连续阅读。
        </p>
      </div>

      {TOPICS.map((topic) => {
        const list = getPostsByTopic(topic.id);
        return (
          <section key={topic.id} className="topic-band">
            <div>
              <div className="topic-kicker">Topic · {list.length} 篇</div>
              <Link href={`/topics/${topic.id}`} className="topic-title">
                {topic.en}
                <span className="cjk">{topic.zh}</span>
              </Link>
              <p className="topic-deck">{topic.longDeck}</p>
              <div style={{ marginTop: "1.35rem", maxWidth: "24rem" }}>
                <Link href={`/topics/${topic.id}`} aria-label={`进入专题 ${topic.zh}`}>
                  <EditorialPlate column={TOPIC_PLATE[topic.id] ?? "connoisseur"} aspect="compact" />
                </Link>
              </div>
            </div>
            <ul className="topic-list">
              {list.map((post) => (
                <li key={post.slug}>
                  <Link href={`/articles/${post.slug}`}>
                    {post.enTitle}
                    <span className="sm">{post.title} · {post.columnZh} · {post.date}</span>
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
