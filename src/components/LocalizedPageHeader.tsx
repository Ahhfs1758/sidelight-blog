"use client";

import Link from "next/link";
import { useLocale } from "./LocaleProvider";

type HeaderKind = "archive" | "search" | "notFound" | "columns" | "topics";

export function LocalizedPageHeader({ kind, count }: { kind: HeaderKind; count?: number }) {
  const { messages, fmt } = useLocale();

  if (kind === "notFound") {
    const t = messages.notFound;
    return (
      <div className="page-shell" style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className="page-kicker">404 · Not Found</div>
        <h1 className="page-title">
          This page stepped into the shadow
          <span className="cjk">{t.cjk}</span>
        </h1>
        <p className="page-deck">{t.deck}</p>
        <div className="utility-actions" style={{ marginTop: "2rem" }}>
          <Link href="/" className="btn btn-primary">
            {t.home}
          </Link>
          <Link href="/search" className="btn btn-ghost">
            {t.search}
          </Link>
        </div>
      </div>
    );
  }

  const conf = {
    archive: { en: "Chronological index", kicker: messages.archive.kicker, cjk: fmt(messages.archive.cjk, { n: count ?? 0 }), deck: messages.archive.deck },
    search: { en: "Search the notes", kicker: messages.search.kicker, cjk: messages.search.cjk, deck: messages.search.deck },
    columns: { en: "Five ways into the craft", kicker: messages.columnsPage.kicker, cjk: messages.columnsPage.cjk, deck: messages.columnsPage.deck },
    topics: { en: "Curated craft paths", kicker: messages.topicsPage.kicker, cjk: messages.topicsPage.cjk, deck: messages.topicsPage.deck },
  }[kind];

  return (
    <div className="page-header">
      <div className="page-kicker">{conf.kicker}</div>
      <h1 className="page-title">
        {conf.en}
        <span className="cjk">{conf.cjk}</span>
      </h1>
      <p className="page-deck">{conf.deck}</p>
    </div>
  );
}
