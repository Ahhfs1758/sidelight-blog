import type { Metadata } from "next";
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
      <div className="page-header">
        <div className="page-kicker">Full-Text Search · 全站检索</div>
        <h1 className="page-title">
          Search the notes
          <span className="cjk">在标题、标签与正文中即时查找</span>
        </h1>
        <p className="page-deck">
          支持中英文关键词匹配，自动摘录命中上下文，也可在任意页面按 ⌘K（或 Ctrl+K）快速呼出检索窗。
        </p>
      </div>

      <SearchClient docs={docs} initialQuery={q ?? ""} />
    </div>
  );
}
