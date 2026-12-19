import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { type ColumnId, type TopicId, getColumnMeta } from "./site";
import { countWordsAndMinutes, renderMarkdown, stripMarkdown, type TocItem } from "./markdown";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

export interface PostSummary {
  slug: string;
  title: string;
  enTitle: string;
  subtitle: string;
  date: string;
  ym: string;
  year: string;
  column: ColumnId;
  columnZh: string;
  columnEn: string;
  topic?: TopicId;
  tags: string[];
  lead: boolean;
  figure?: string;
  words: number;
  readingMinutes: number;
  excerpt: string;
}

export interface PostFull extends PostSummary {
  rawBody: string;
  plainText: string;
  html: string;
  toc: TocItem[];
}

export interface SearchDocument {
  slug: string;
  title: string;
  enTitle: string;
  subtitle: string;
  date: string;
  column: ColumnId;
  columnZh: string;
  columnEn: string;
  topic?: TopicId;
  tags: string[];
  readingMinutes: number;
  plainText: string;
}

function parsePostFile(filename: string): PostFull {
  const slug = filename.replace(/\.mdx?$/, "");
  const fullPath = path.join(POSTS_DIR, filename);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);

  const date = String(data.date ?? "2026-01-01");
  const ym = date.slice(0, 7);
  const year = date.slice(0, 4);
  const column = (data.column ?? "lacquer") as ColumnId;
  const colMeta = getColumnMeta(column);
  const tags: string[] = Array.isArray(data.tags) ? data.tags.map(String) : [];
  const { words, readingMinutes } = countWordsAndMinutes(content);
  const plainText = stripMarkdown(content);
  const excerpt = String(data.subtitle ?? plainText.slice(0, 96));
  const { html, toc } = renderMarkdown(content);

  return {
    slug,
    title: String(data.title ?? slug),
    enTitle: String(data.enTitle ?? data.title ?? slug),
    subtitle: String(data.subtitle ?? ""),
    date,
    ym,
    year,
    column,
    columnZh: colMeta?.zh ?? column,
    columnEn: colMeta?.en ?? column,
    topic: data.topic ? (String(data.topic) as TopicId) : undefined,
    tags,
    lead: Boolean(data.lead),
    figure: data.figure ? String(data.figure) : undefined,
    words,
    readingMinutes,
    excerpt,
    rawBody: content,
    plainText,
    html,
    toc,
  };
}

let cachedPosts: PostFull[] | null = null;

export function getAllPostsFull(): PostFull[] {
  if (cachedPosts && process.env.NODE_ENV === "production") {
    return cachedPosts;
  }
  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md") || f.endsWith(".mdx"));
  const posts = files
    .map(parsePostFile)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
  cachedPosts = posts;
  return posts;
}

export function getAllPosts(): PostSummary[] {
  return getAllPostsFull().map(({ rawBody: _r, plainText: _p, html: _h, toc: _t, ...summary }) => summary);
}

export function getPostBySlug(slug: string): PostFull | undefined {
  return getAllPostsFull().find((p) => p.slug === slug);
}

export function getLeadPost(): PostSummary {
  const posts = getAllPosts();
  return posts.find((p) => p.lead) ?? posts[0];
}

export function getPostsByColumn(column: string): PostSummary[] {
  return getAllPosts().filter((p) => p.column === column);
}

export function getPostsByTopic(topic: string): PostSummary[] {
  return getAllPosts().filter((p) => p.topic === topic);
}

export function getAllTags(): { tag: string; count: number }[] {
  const map = new Map<string, number>();
  for (const post of getAllPosts()) {
    for (const tag of post.tags) {
      map.set(tag, (map.get(tag) ?? 0) + 1);
    }
  }
  return [...map.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "zh-Hans"));
}

export function getSearchIndex(): SearchDocument[] {
  return getAllPostsFull().map((p) => ({
    slug: p.slug,
    title: p.title,
    enTitle: p.enTitle,
    subtitle: p.subtitle,
    date: p.date,
    column: p.column,
    columnZh: p.columnZh,
    columnEn: p.columnEn,
    topic: p.topic,
    tags: p.tags,
    readingMinutes: p.readingMinutes,
    plainText: p.plainText,
  }));
}

export function getAdjacentPosts(slug: string): { prev: PostSummary | null; next: PostSummary | null } {
  const posts = getAllPosts();
  const idx = posts.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? posts[idx - 1] : null,
    next: idx < posts.length - 1 ? posts[idx + 1] : null,
  };
}

export function getRelatedPosts(post: PostSummary, limit = 3): PostSummary[] {
  const others = getAllPosts().filter((p) => p.slug !== post.slug);
  const scored = others.map((candidate) => {
    let score = 0;
    if (candidate.column === post.column) score += 3;
    if (post.topic && candidate.topic === post.topic) score += 2;
    for (const tag of candidate.tags) {
      if (post.tags.includes(tag)) score += 1;
    }
    return { candidate, score };
  });
  return scored
    .sort((a, b) => b.score - a.score || (a.candidate.date < b.candidate.date ? 1 : -1))
    .slice(0, limit)
    .map((s) => s.candidate);
}
