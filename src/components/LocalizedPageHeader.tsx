"use client";

import Link from "next/link";
import { useLocale } from "./LocaleProvider";

type HeaderKind = "archive" | "search" | "notFound" | "columns" | "topics";

export function LocalizedPageHeader({ kind, count }: { kind: HeaderKind; count?: number }) {
  const { messages, fmt, href } = useLocale();

  if (kind === "notFound") {
    const t = messages.notFound;
    return (
      <div className="page-shell" style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className="page-kicker">{messages.ui.kicker404}</div>
        <h1 className="page-title">
          {messages.ui.pages.notFound}
        </h1>
        <p className="page-deck">{t.deck}</p>
        <div className="utility-actions" style={{ marginTop: "2rem" }}>
          <Link href={href("/")} className="btn btn-primary">
            {t.home}
          </Link>
          <Link href={href("/search")} className="btn btn-ghost">
            {t.search}
          </Link>
        </div>
      </div>
    );
  }

  const conf = {
    archive: { en: messages.ui.pages.archive, kicker: messages.archive.kicker, cjk: fmt(messages.archive.cjk, { n: count ?? 0 }), deck: messages.archive.deck },
    search: { en: messages.ui.pages.search, kicker: messages.search.kicker, cjk: messages.search.cjk, deck: messages.search.deck },
    columns: { en: messages.ui.pages.columns, kicker: messages.columnsPage.kicker, cjk: messages.columnsPage.cjk, deck: messages.columnsPage.deck },
    topics: { en: messages.ui.pages.topics, kicker: messages.topicsPage.kicker, cjk: messages.topicsPage.cjk, deck: messages.topicsPage.deck },
  }[kind];

  return (
    <div className="page-header">
      <div className="page-kicker">{conf.kicker}</div>
      <h1 className="page-title">
        {conf.en}
      </h1>
      <p className="page-deck">{conf.deck}</p>
    </div>
  );
}
