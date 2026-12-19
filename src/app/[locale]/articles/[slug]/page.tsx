import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleReader } from "@/components/ArticleReader";
import { getAdjacentPosts, getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/posts";
import { getTopicMeta } from "@/lib/site";
import { getCraftSpec } from "@/lib/craft";
import { isLocale } from "@/lib/i18n/locales";
import { localizePost } from "@/lib/i18n/content";
import { buildAlternates } from "@/lib/i18n/routing";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || !isLocale(locale)) return { title: "Not Found" };
  const lp = localizePost(post, locale);
  return {
    title: lp.title,
    description: lp.subtitle,
    alternates: buildAlternates(locale, "/articles/" + post.slug),
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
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
