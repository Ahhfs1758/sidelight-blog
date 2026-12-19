import type { Metadata } from "next";
import { LocalizedPageHeader } from "@/components/LocalizedPageHeader";
import { SearchClient } from "@/components/SearchClient";
import { getSiteSearchIndex } from "@/lib/search";

export const metadata: Metadata = {
  title: "全文搜索 Search",
  description: "实时检索「大漆人生」全站文章标题、副标题、标签与正文内容。",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const docs = getSiteSearchIndex();

  return (
    <div className="page-shell">
      <LocalizedPageHeader kind="search" />

      <SearchClient docs={docs} initialQuery={q ?? ""} />
    </div>
  );
}
