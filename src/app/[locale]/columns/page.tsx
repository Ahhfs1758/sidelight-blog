import type { Metadata } from "next";
import { ColumnsIndex } from "@/components/ListingViews";
import { getPostsByColumn } from "@/lib/posts";
import { COLUMNS } from "@/lib/site";
import { isLocale } from "@/lib/i18n/locales";
import { MESSAGES } from "@/lib/i18n/messages";
import { buildAlternates } from "@/lib/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = MESSAGES[locale];
  return {
    title: m.nav.columns,
    description: m.columnsPage.deck,
    alternates: buildAlternates(locale, "/columns"),
  };
}

export default function ColumnsPage() {
  const lists = Object.fromEntries(COLUMNS.map((c) => [c.id, getPostsByColumn(c.id)]));
  return <ColumnsIndex lists={lists} />;
}
