import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GalleryView } from "@/components/GalleryView";
import { LOCALES, isLocale } from "@/lib/i18n/locales";
import { buildAlternates } from "@/lib/i18n/routing";
import { localizePost } from "@/lib/i18n/content";
import { getAllPosts } from "@/lib/posts";
import { V2_UI, getGalleryData } from "@/lib/v2Content";

export function generateStaticParams() {
  return LOCALES.map((l) => ({ locale: l.code }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const ui = V2_UI[locale].gallery;
  return {
    title: ui.title,
    description: ui.deck,
    alternates: buildAlternates(locale, "/gallery"),
  };
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { themes, items } = getGalleryData();
  const posts = getAllPosts();

  const articleTitles: Record<string, string> = {};
  for (const p of posts) articleTitles[p.slug] = localizePost(p, locale).title;

  return (
    <GalleryView
      themes={themes}
      items={items}
      articleTitles={articleTitles}
    />
  );
}
