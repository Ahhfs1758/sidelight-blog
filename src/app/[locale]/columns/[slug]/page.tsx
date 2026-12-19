import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ColumnDetail } from "@/components/ListingViews";
import { getPostsByColumn } from "@/lib/posts";
import { COLUMNS, getColumnMeta } from "@/lib/site";
import { isLocale } from "@/lib/i18n/locales";
import { MESSAGES } from "@/lib/i18n/messages";
import { buildAlternates } from "@/lib/i18n/routing";

export function generateStaticParams() {
  return COLUMNS.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const col = getColumnMeta(slug);
  if (!col || !isLocale(locale)) return { title: "Not Found" };
  const cm = MESSAGES[locale].columns[col.id];
  return {
    title: cm.zh,
    description: cm.longDeck,
    alternates: buildAlternates(locale, "/columns/" + col.id),
  };
}

export default async function ColumnDetailPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { slug } = await params;
  const col = getColumnMeta(slug);
  if (!col) notFound();
  return <ColumnDetail colId={col.id} colEn={col.en} posts={getPostsByColumn(col.id)} />;
}
