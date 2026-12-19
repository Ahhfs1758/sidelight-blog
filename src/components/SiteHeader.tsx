"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import type { SiteSearchDocument } from "@/lib/search";

const NAV_ITEMS = [
  { href: "/", label: "Index" },
  { href: "/columns", label: "Columns" },
  { href: "/topics", label: "Topics" },
  { href: "/masters", label: "名家册" },
  { href: "/archive", label: "Archive" },
  { href: "/search", label: "Search" },
  { href: "/studio", label: "Studio" },
  { href: "/about", label: "About" },
];

export function SiteHeader({ searchDocs }: { searchDocs: SiteSearchDocument[] }) {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cmdkOpen, setCmdkOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    setDrawerOpen(false);
    setCmdkOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdkOpen((open) => !open);
      } else if (e.key === "Escape") {
        setCmdkOpen(false);
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (cmdkOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [cmdkOpen]);

  const rank = (doc: SiteSearchDocument, q: string) => {
    const title = doc.title.toLowerCase();
    const en = doc.enTitle.toLowerCase();
    if (title.startsWith(q) || en.startsWith(q)) return 3;
    if (title.includes(q) || en.includes(q)) return 2;
    if (doc.tags.some((t) => t.toLowerCase().includes(q))) return 1;
    return 0;
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return searchDocs.slice(0, 6);
    return searchDocs
      .filter((doc) => {
        const hay = [
          doc.title,
          doc.enTitle,
          doc.subtitle,
          doc.columnZh,
          doc.columnEn,
          doc.tags.join(" "),
          doc.plainText,
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => rank(b, q) - rank(a, q))
      .slice(0, 8);
  }, [query, searchDocs]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  const handleModalKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter" && results[selectedIndex]) {
      e.preventDefault();
      router.push(results[selectedIndex].href);
      setCmdkOpen(false);
    }
  };

  const navIsCover = isHome && !scrolled && !drawerOpen;

  return (
    <>
      <header className={`nav ${navIsCover ? "is-cover" : ""}`}>
        <Link href="/" className="nav-brand" aria-label="大漆人生 URUSHI LIFE 首页">
          <em>大漆人生</em>URUSHI LIFE
        </Link>

        <div className="nav-right">
          <nav className="nav-links" aria-label="主导航">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link key={item.href} href={item.href} className={active ? "is-active" : undefined}>
                  {item.label}
                </Link>
              );
            })}
            <button
              type="button"
              className="nav-cmdk"
              onClick={() => setCmdkOpen(true)}
              aria-label="打开全站快速检索 (⌘K)"
            >
              <Search size={12} />
              <span>⌘K</span>
            </button>
          </nav>

          <button
            type="button"
            className="nav-toggle"
            aria-label={drawerOpen ? "关闭菜单" : "打开菜单"}
            aria-expanded={drawerOpen}
            onClick={() => setDrawerOpen((o) => !o)}
          >
            <div>
              <span />
              <span />
            </div>
          </button>
        </div>
      </header>

      <div className={`nav-drawer ${drawerOpen ? "is-open" : ""}`} aria-hidden={!drawerOpen}>
        <div className="nav-drawer-kicker">URUSHI LIFE · NAVIGATION</div>
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={active ? "is-active" : undefined}
              onClick={() => setDrawerOpen(false)}
            >
              {item.label}
            </Link>
          );
        })}
        <button
          type="button"
          className="nav-drawer-search"
          onClick={() => {
            setDrawerOpen(false);
            setCmdkOpen(true);
          }}
        >
          <Search size={15} />
          <span>Quick Search (⌘K)</span>
        </button>
      </div>

      {cmdkOpen && (
        <div
          className="cmdk-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="全站快速检索"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCmdkOpen(false);
          }}
        >
          <div className="cmdk-modal" onKeyDown={handleModalKeyDown}>
            <div className="cmdk-top">
              <Search size={16} style={{ opacity: 0.55 }} />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="检索文章、名家、作品或工艺关键词…"
              />
              <span className="cmdk-kbd">ESC</span>
            </div>
            <div className="cmdk-list">
              {results.length === 0 ? (
                <div style={{ padding: "1.5rem 1.15rem", color: "var(--mute)", fontFamily: "var(--cjk)", fontSize: "0.92rem" }}>
                  没有找到匹配「{query}」的文章。
                </div>
              ) : (
                results.map((doc, idx) => (
                  <button
                    key={doc.slug}
                    type="button"
                    className={`cmdk-item ${idx === selectedIndex ? "is-selected" : ""}`}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => {
                      router.push(doc.href);
                      setCmdkOpen(false);
                    }}
                  >
                    <div className="sr-meta">
                      {doc.columnEn} · {doc.columnZh}{doc.date ? " · " + doc.date : ""}
                    </div>
                    <div className="sr-title" style={{ fontSize: "1rem" }}>
                      {doc.title}
                      <span className="sr-en">{doc.enTitle}</span>
                    </div>
                    <div style={{ fontSize: "0.84rem", color: "var(--mute)", fontFamily: "var(--cjk)", marginTop: "0.2rem" }}>
                      {doc.subtitle}
                    </div>
                  </button>
                ))
              )}
            </div>
            <div className="cmdk-foot">
              <span>↑↓ 切换 · ↵ 打开 · ESC 关闭</span>
              <Link
                href={query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : "/search"}
                onClick={() => setCmdkOpen(false)}
                style={{ color: "var(--ember)" }}
              >
                前往全文搜索页 →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
