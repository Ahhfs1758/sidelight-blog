import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPostsByTopic } from "@/lib/posts";
import { getTopicMeta, TOPICS } from "@/lib/site";
import { TopicDetail } from "@/components/ListingViews";
import { isLocale } from "@/lib/i18n/locales";
import { MESSAGES } from "@/lib/i18n/messages";
import { buildAlternates } from "@/lib/i18n/routing";

export function generateStaticParams() {
  return TOPICS.map((t) => ({ slug: t.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const topic = getTopicMeta(slug);
  if (!topic || !isLocale(locale)) return { title: "Not Found" };
  const tm = MESSAGES[locale].topics[topic.id];
  return {
    title: tm.zh,
    description: tm.longDeck,
    alternates: buildAlternates(locale, "/topics/" + topic.id),
  };
}

export default async function TopicDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { slug } = await params;
  const topic = getTopicMeta(slug);
  if (!topic) notFound();
  return <TopicDetail topicId={topic.id} topicEn={topic.en} posts={getPostsByTopic(topic.id)} />;
}
