import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPostsByTopic } from "@/lib/posts";
import { getTopicMeta, TOPICS } from "@/lib/site";
import { TopicDetail } from "@/components/ListingViews";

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

export default async function TopicDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = getTopicMeta(slug);
  if (!topic) notFound();
  return <TopicDetail topicId={topic.id} topicEn={topic.en} posts={getPostsByTopic(topic.id)} />;
}
