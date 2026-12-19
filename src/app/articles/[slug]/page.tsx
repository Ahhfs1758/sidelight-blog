import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleReader } from "@/components/ArticleReader";
import { getAdjacentPosts, getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/posts";
import { getTopicMeta } from "@/lib/site";
import { getCraftSpec } from "@/lib/craft";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "未找到文章" };
  return {
    title: `${post.title} · ${post.enTitle}`,
    description: post.subtitle,
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { prev, next } = getAdjacentPosts(post.slug);
  const related = getRelatedPosts(post, 3);
  const topicMeta = post.topic ? getTopicMeta(post.topic) : undefined;

  return (
    <ArticleReader
      post={post}
      prev={prev}
      next={next}
      related={related}
      spec={getCraftSpec(post.slug, post.column)}
      topicLabel={topicMeta ? { id: topicMeta.id, zh: topicMeta.zh, en: topicMeta.en } : undefined}
    />
  );
}
