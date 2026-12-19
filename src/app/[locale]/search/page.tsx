import type { Metadata } from "next";
import { LocalizedPageHeader } from "@/components/LocalizedPageHeader";
import { SearchClient } from "@/components/SearchClient";
import { getSiteSearchIndex } from "@/lib/search";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n/locales";
import { MESSAGES } from "@/lib/i18n/messages";
import { buildAlternates } from "@/lib/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = MESSAGES[locale];
  return {
    title: m.nav.search,
    description: m.search.deck,
    alternates: buildAlternates(locale, "/search"),
  };
}

export default async function SearchPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
}) {
  const { locale } = await params;
  const { q } = await searchParams;
  const loc = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const docs = getSiteSearchIndex(loc);

  return (
    <div className="page-shell">
      <LocalizedPageHeader kind="search" />
      <SearchClient docs={docs} initialQuery={q ?? ""} />
    </div>
  );
}
