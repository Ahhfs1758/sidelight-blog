import type { Metadata } from "next";
import { LocalizedPageHeader } from "@/components/LocalizedPageHeader";
import { ArchiveClient } from "@/components/ArchiveClient";
import { getAllPosts, getAllTags } from "@/lib/posts";
import { isLocale } from "@/lib/i18n/locales";
import { MESSAGES } from "@/lib/i18n/messages";
import { buildAlternates } from "@/lib/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = MESSAGES[locale];
  return {
    title: m.nav.archive,
    description: m.archive.deck,
    alternates: buildAlternates(locale, "/archive"),
  };
}

export default async function ArchivePage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;
  const posts = getAllPosts();
  const tags = getAllTags();

  return (
    <div className="page-shell">
      <LocalizedPageHeader kind="archive" count={posts.length} />
      <ArchiveClient posts={posts} tags={tags} initialTag={tag ?? ""} />
    </div>
  );
}
