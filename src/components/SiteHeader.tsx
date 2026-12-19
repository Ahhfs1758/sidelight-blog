"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { Search } from "lucide-react";
import type { SiteSearchDocument } from "@/lib/search";
import { useLocale } from "./LocaleProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { columnName, isForeignLocale, localizeMaster, localizePost } from "@/lib/i18n/content";
import { stripLocale } from "@/lib/i18n/routing";
import { MASTERS } from "@/lib/masters";
import { V2_UI } from "@/lib/v2Content";

const NAV_ITEMS = [
  { href: "/", key: "index", v2: false },
  { href: "/columns", key: "columns", v2: false },
  { href: "/timeline", key: "timeline", v2: true },
  { href: "/schools", key: "schools", v2: true },
  { href: "/glossary", key: "glossary", v2: true },
  { href: "/gallery", key: "gallery", v2: true },
  { href: "/masters", key: "masters", v2: false },
  { href: "/about", key: "about", v2: false },
] as const;

const DRAWER_ITEMS = [
  { href: "/", key: "index", v2: false },
  { href: "/columns", key: "columns", v2: false },
  { href: "/topics", key: "topics", v2: false },
  { href: "/timeline", key: "timeline", v2: true },
  { href: "/schools", key: "schools", v2: true },
  { href: "/glossary", key: "glossary", v2: true },
  { href: "/gallery", key: "gallery", v2: true },
  { href: "/masters", key: "masters", v2: false },
  { href: "/archive", key: "archive", v2: false },
  { href: "/search", key: "search", v2: false },
  { href: "/studio", key: "studio", v2: false },
  { href: "/about", key: "about", v2: false },
] as const;

export function SiteHeader({ searchDocs }: { searchDocs: SiteSearchDocument[] }) {
  const pathname = usePathname();
  const { locale, messages, fmt, href } = useLocale();
  const t = messages.nav;
  const v2Nav = V2_UI[locale].nav;
  const navLabel = (item: { key: string; v2: boolean }) => (item.v2 ? v2Nav[item.key as keyof typeof v2Nav] : t[item.key as keyof typeof t]);
  const router = useRouter();
  const cleanPath = stripLocale(pathname);
  const isHome = cleanPath === "/";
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

  const docLabel = (doc: SiteSearchDocument) => {
    if (doc.kind === "master") {
      const m = MASTERS.find((x) => "master-" + x.slug === doc.slug);
      if (!m) return { title: doc.title, secondary: doc.enTitle, subtitle: doc.subtitle };
      const lm = localizeMaster(m, locale);
      return {
        title: lm.name,
        secondary: lm.secondaryName + messages.masters.searchDocSuffix,
        subtitle: lm.summary,
      };
    }
    const lp = localizePost({ ...doc, tags: doc.tags, columnZh: doc.columnZh }, locale);
    return { title: lp.title, secondary: isForeignLocale(locale) ? lp.secondary : doc.enTitle, subtitle: lp.subtitle };
  };

  const navIsCover = isHome && !scrolled && !drawerOpen;

  return (
    <>
      <header className={`nav ${navIsCover ? "is-cover" : ""}`}>
        <Link href={href("/")} className="nav-brand" aria-label={t.homeAria}>
          {messages.ui.brand}
        </Link>

        <div className="nav-right">
          <nav className="nav-links" aria-label={t.mainAria}>
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? cleanPath === "/"
                  : cleanPath === item.href || cleanPath.startsWith(`${item.href}/`);
              return (
                <Link key={item.href} href={href(item.href)} className={active ? "is-active" : undefined}>
                  {navLabel(item)}
                </Link>
              );
            })}
            <div className="lang-desktop"><LanguageSwitcher /></div>
            <button
              type="button"
              className="nav-cmdk"
              onClick={() => setCmdkOpen(true)}
              aria-label={t.openSearch}
            >
              <Search size={12} />
              <span>⌘K</span>
            </button>
          </nav>

          <div className="lang-mobile"><LanguageSwitcher /></div>
          <button
            type="button"
            className="nav-toggle"
            aria-label={drawerOpen ? t.closeMenu : t.openMenu}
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
        <div className="nav-drawer-kicker">{t.drawerKicker}</div>
        {DRAWER_ITEMS.map((item) => {
          const active =
            item.href === "/"
              ? cleanPath === "/"
              : cleanPath === item.href || cleanPath.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={href(item.href)}
              className={active ? "is-active" : undefined}
              onClick={() => setDrawerOpen(false)}
            >
              {navLabel(item)}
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
          <span>{t.quickSearch}</span>
        </button>
      </div>

      {cmdkOpen && (
        <div
          className="cmdk-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={messages.cmdk.label}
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
                placeholder={messages.cmdk.placeholder}
              />
              <span className="cmdk-kbd">{messages.ui.kbdEsc}</span>
            </div>
            <div className="cmdk-list">
              {results.length === 0 ? (
                <div style={{ padding: "1.5rem 1.15rem", color: "var(--mute)", fontFamily: "var(--cjk)", fontSize: "0.92rem" }}>
                  {fmt(messages.cmdk.empty, { q: query })}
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
                      {doc.kind === "master" ? messages.cmdk.masters : columnName(messages, doc.column)}{doc.date ? " · " + doc.date : ""}
                    </div>
                    <div className="sr-title" style={{ fontSize: "1rem" }}>
                      {docLabel(doc).title}
                    </div>
                    <div style={{ fontSize: "0.84rem", color: "var(--mute)", fontFamily: "var(--cjk)", marginTop: "0.2rem" }}>
                      {docLabel(doc).subtitle}
                    </div>
                  </button>
                ))
              )}
            </div>
            <div className="cmdk-foot">
              <span>{messages.cmdk.foot}</span>
              <Link
                href={href(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : "/search")}
                onClick={() => setCmdkOpen(false)}
                style={{ color: "var(--ember)" }}
              >
                {messages.cmdk.goto}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
