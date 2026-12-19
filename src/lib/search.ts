import { getSearchIndex, type SearchDocument } from "./posts";
import { MASTERS } from "./masters";

export type SiteSearchDocument = Omit<SearchDocument, "column"> & {
  column: string;
  href: string;
  kind: "article" | "master";
};

export function getSiteSearchIndex(): SiteSearchDocument[] {
  const articles: SiteSearchDocument[] = getSearchIndex().map((d) => ({
    ...d,
    href: "/articles/" + d.slug,
    kind: "article",
  }));

  const masters: SiteSearchDocument[] = MASTERS.map((m) => ({
    slug: "master-" + m.slug,
    title: m.name + " · 中国大漆名家作品册",
    enTitle: m.englishName,
    subtitle: m.summary,
    date: "",
    column: "masters",
    columnZh: "名家册",
    columnEn: "Masters",
    tags: m.craftFocus,
    readingMinutes: 0,
    plainText: [
      m.name,
      m.englishName,
      m.eraOrGeneration,
      m.regionOrAffiliation,
      m.craftFocus.join(" "),
      m.summary,
      m.biography,
      m.works
        .map((w) => [w.title, w.year, w.medium, w.dimensions, w.exhibitionOrCollection, w.note].filter(Boolean).join(" "))
        .join(" "),
    ].join(" "),
    href: "/masters/" + m.slug,
    kind: "master",
  }));

  return [...masters, ...articles];
}
