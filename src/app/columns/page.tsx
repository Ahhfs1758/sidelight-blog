import type { Metadata } from "next";
import Link from "next/link";
import { EditorialPlate } from "@/components/EditorialPlate";
import { getPostsByColumn } from "@/lib/posts";
import { COLUMNS } from "@/lib/site";

export const metadata: Metadata = {
  title: "栏目总览 Columns",
  description: "大漆、胎骨、雕漆、镶嵌、器韵五个固定工艺栏目。",
};

export default function ColumnsPage() {
  return (
    <div className="page-shell">
      <div className="page-header">
        <div className="page-kicker">Columns · 栏目总览</div>
        <h1 className="page-title">
          Five lenses on Chinese lacquerware
          <span className="cjk">五个栏目，五道进入大漆工艺的切口</span>
        </h1>
        <p className="page-deck">
          按一件传统漆器从树汁、胎骨到饰面与经年包浆的真实工序归档：大漆、胎骨、雕漆、镶嵌与器韵。
        </p>
      </div>

      {COLUMNS.map((col) => {
        const list = getPostsByColumn(col.id);
        return (
          <section key={col.id} className="topic-band">
            <div>
              <div className="topic-kicker">{col.en} · {list.length} 篇</div>
              <Link href={`/columns/${col.id}`} className="topic-title">
                {col.en}
                <span className="cjk">{col.zh}</span>
              </Link>
              <p className="topic-deck">{col.longDeck}</p>
              <div style={{ marginTop: "1.35rem", maxWidth: "24rem" }}>
                <Link href={`/columns/${col.id}`} aria-label={`进入 ${col.zh} 栏目`}>
                  <EditorialPlate column={col.id} aspect="compact" />
                </Link>
              </div>
            </div>
            <ul className="topic-list">
              {list.map((post) => (
                <li key={post.slug}>
                  <Link href={`/articles/${post.slug}`}>
                    {post.enTitle}
                    <span className="sm">{post.title} · {post.date}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
