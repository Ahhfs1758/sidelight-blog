import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostsByTopic } from "@/lib/posts";
import { getTopicMeta, TOPICS } from "@/lib/site";

export function generateStaticParams() {
  return TOPICS.map((t) => ({ slug: t.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopicMeta(slug);
  if (!topic) return { title: "未找到专题" };
  return {
    title: `专题：${topic.zh} · ${topic.en}`,
    description: topic.longDeck,
  };
}

export default async function TopicDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = getTopicMeta(slug);
  if (!topic) notFound();

  const posts = getPostsByTopic(topic.id);

  return (
    <div className="page-shell">
      <Link href="/topics" className="back-link">
        ← All Topics
      </Link>
      <div className="page-header">
        <div className="page-kicker">Curated Topic · {posts.length} 篇</div>
        <h1 className="page-title">
          {topic.en}
          <span className="cjk">{topic.zh}</span>
        </h1>
        <p className="page-deck">{topic.longDeck}</p>
      </div>

      <div className="latest">
        {posts.map((post) => (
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
    </div>
  );
}
