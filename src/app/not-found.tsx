import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-shell" style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
      <div className="page-kicker">404 · Not Found</div>
      <h1 className="page-title">
        This page stepped into the shadow
        <span className="cjk">这一页暂时退进了阴影里</span>
      </h1>
      <p className="page-deck">
        你访问的路径不存在或已经归档，可以回到首页索引，或使用 ⌘K 在全站检索。
      </p>
      <div className="utility-actions" style={{ marginTop: "2rem" }}>
        <Link href="/" className="btn btn-primary">
          回到首页 Index
        </Link>
        <Link href="/search" className="btn btn-ghost">
          全文检索 Search
        </Link>
      </div>
    </div>
  );
}
