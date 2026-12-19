import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TimelineView } from "@/components/TimelineView";
import { LOCALES, isLocale } from "@/lib/i18n/locales";
import { buildAlternates } from "@/lib/i18n/routing";
import { localizePost } from "@/lib/i18n/content";
import { getAllPosts } from "@/lib/posts";
import {
  V2_UI,
  getGlossaryData,
  getSchoolsData,
  getTimelineData,
  pickV2Text,
} from "@/lib/v2Content";

export function generateStaticParams() {
  return LOCALES.map((l) => ({ locale: l.code }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const ui = V2_UI[locale].timeline;
  return {
    title: ui.title,
    description: ui.deck,
    alternates: buildAlternates(locale, "/timeline"),
  };
}

export default async function TimelinePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { eras, nodes } = getTimelineData();
  const schools = getSchoolsData();
  const { terms } = getGlossaryData();
  const posts = getAllPosts();

  const schoolTitles: Record<string, string> = {};
  for (const s of schools) schoolTitles[s.id] = pickV2Text(s.name, locale);

  const termTitles: Record<string, string> = {};
  for (const t of terms) {
    termTitles[t.id] =
      locale === "zh-CN"
        ? t["zh-CN"].term
        : locale === "zh-HK" || locale === "zh-TW"
          ? t["zh-TW"].term
          : locale === "ja"
            ? t.ja.term
            : t.en.term;
  }

  const articleTitles: Record<string, string> = {};
  for (const p of posts) articleTitles[p.slug] = localizePost(p, locale).title;

  return (
    <TimelineView
      eras={eras}
      nodes={nodes}
      schoolTitles={schoolTitles}
      termTitles={termTitles}
      articleTitles={articleTitles}
    />
  );
}
