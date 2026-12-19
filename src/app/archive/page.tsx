import type { Metadata } from "next";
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
      <div className="page-header">
        <div className="page-kicker">Archive · 全部归档</div>
        <h1 className="page-title">
          Chronological index
          <span className="cjk">按时间与标签回看全部 {posts.length} 篇笔记</span>
        </h1>
        <p className="page-deck">
          每一篇都标注了发布日期、所属栏目与关键词标签，可按栏目或标签即时筛选。
        </p>
      </div>

      <ArchiveClient posts={posts} tags={tags} initialTag={tag ?? ""} />
    </div>
  );
}
