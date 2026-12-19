import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { COLUMNS, SITE, TOPICS } from "@/lib/site";
import { MASTERS } from "@/lib/masters";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE.url.replace(/\/$/, "");
  const posts = getAllPosts();

  const staticRoutes = ["", "/columns", "/topics", "/masters", "/archive", "/search", "/studio", "/about"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date("2026-12-18"),
    })
  );

  const columnRoutes = COLUMNS.map((c) => ({
    url: `${baseUrl}/columns/${c.id}`,
    lastModified: new Date("2026-12-18"),
  }));

  const topicRoutes = TOPICS.map((t) => ({
    url: `${baseUrl}/topics/${t.id}`,
    lastModified: new Date("2026-12-18"),
  }));

  const postRoutes = posts.map((p) => ({
    url: `${baseUrl}/articles/${p.slug}`,
    lastModified: new Date(p.date),
  }));

  const masterRoutes = MASTERS.map((m) => ({
    url: baseUrl + "/masters/" + m.slug,
    lastModified: new Date("2026-12-19"),
  }));

  return [...masterRoutes, ...staticRoutes, ...columnRoutes, ...topicRoutes, ...postRoutes];
}
