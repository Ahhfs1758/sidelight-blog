import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EditorialPlate } from "@/components/EditorialPlate";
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

export default async function ColumnDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const col = getColumnMeta(slug);
  if (!col) notFound();

  const posts = getPostsByColumn(col.id);

  return (
    <div className="page-shell">
      <Link href="/columns" className="back-link">
        ← All Columns
      </Link>
      <div className="page-header column-header-grid">
        <div>
          <div className="page-kicker">Column · {col.en} · {posts.length} 篇</div>
          <h1 className="page-title">
            {col.en}
            <span className="cjk">{col.zh}</span>
          </h1>
          <p className="page-deck">{col.longDeck}</p>
        </div>
        <div className="column-header-plate">
          <EditorialPlate column={col.id} aspect="card" showCaption />
        </div>
      </div>

      <div className="stories">
        {posts.map((post, idx) => (
          <Link
            key={post.slug}
            href={`/articles/${post.slug}`}
            className={`story ${idx === 0 ? "wide" : ""}`}
          >
            <div className="story-num">{String(idx + 1).padStart(2, "0")}</div>
            <div className="story-body">
              <div className="story-cat">
                {post.date} · {post.readingMinutes} min
              </div>
              <div className="story-title">
                {post.enTitle}
                <span className="cjk-t">{post.title}</span>
              </div>
              <p className="story-deck">{post.subtitle}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
