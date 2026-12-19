import type { Metadata } from "next";
import { LocalizedPageHeader } from "@/components/LocalizedPageHeader";
import { ArchiveClient } from "@/components/ArchiveClient";
import { getAllPosts, getAllTags } from "@/lib/posts";

export const metadata: Metadata = {
  title: "归档 Archive",
  description: "按年月整理的「大漆人生」全部文章，支持按栏目与标签筛选。",
};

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
