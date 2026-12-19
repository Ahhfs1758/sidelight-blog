import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { COLUMNS, SITE, TOPICS } from "@/lib/site";
import { MASTERS } from "@/lib/masters";
import { DEFAULT_LOCALE, LOCALES } from "@/lib/i18n/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE.url.replace(/\/$/, "");
  const posts = getAllPosts();

  const routeDefs: { path: string; lastModified: Date }[] = [
    ...["", "/columns", "/topics", "/timeline", "/schools", "/glossary", "/gallery", "/masters", "/archive", "/search", "/studio", "/about"].map((path) => ({
      path,
      lastModified: new Date("2026-12-20"),
    })),
    ...COLUMNS.map((c) => ({ path: `/columns/${c.id}`, lastModified: new Date("2026-12-20") })),
    ...TOPICS.map((t) => ({ path: `/topics/${t.id}`, lastModified: new Date("2026-12-20") })),
    ...posts.map((p) => ({ path: `/articles/${p.slug}`, lastModified: new Date(p.date) })),
    ...MASTERS.map((m) => ({ path: `/masters/${m.slug}`, lastModified: new Date("2026-12-20") })),
  ];

  const entries: MetadataRoute.Sitemap = [];
  for (const { path, lastModified } of routeDefs) {
    const languages: Record<string, string> = {};
    for (const l of LOCALES) {
      languages[l.code] = `${baseUrl}/${l.code}${path}`;
    }
    languages["x-default"] = `${baseUrl}/${DEFAULT_LOCALE}${path}`;

    for (const l of LOCALES) {
      entries.push({
        url: `${baseUrl}/${l.code}${path}`,
        lastModified,
        alternates: { languages },
      });
    }
  }

  return entries;
}
