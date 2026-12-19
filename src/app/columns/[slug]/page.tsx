import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ColumnDetail } from "@/components/ListingViews";
import { getPostsByColumn } from "@/lib/posts";
import { COLUMNS, getColumnMeta } from "@/lib/site";

export function generateStaticParams() {
  return COLUMNS.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const col = getColumnMeta(slug);
  if (!col) return { title: "未找到栏目" };
  return {
    title: `${col.zh} · ${col.en}`,
    description: col.longDeck,
  };
}

export default async function ColumnDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const col = getColumnMeta(slug);
  if (!col) notFound();
  return <ColumnDetail colId={col.id} colEn={col.en} posts={getPostsByColumn(col.id)} />;
}
