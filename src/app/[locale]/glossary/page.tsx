import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GlossaryView } from "@/components/GlossaryView";
import { LOCALES, isLocale } from "@/lib/i18n/locales";
import { buildAlternates } from "@/lib/i18n/routing";
import { localizePost } from "@/lib/i18n/content";
import { getAllPosts } from "@/lib/posts";
import {
  V2_UI,
  getGlossaryData,
  getSchoolsData,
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
  const ui = V2_UI[locale].glossary;
  return {
    title: ui.title,
    description: ui.deck,
    alternates: buildAlternates(locale, "/glossary"),
  };
}

export default async function GlossaryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { groups, terms } = getGlossaryData();
  const schools = getSchoolsData();
  const posts = getAllPosts();

  const schoolTitles: Record<string, string> = {};
  for (const s of schools) schoolTitles[s.id] = pickV2Text(s.name, locale);

  const articleTitles: Record<string, string> = {};
  for (const p of posts) articleTitles[p.slug] = localizePost(p, locale).title;

  return (
    <GlossaryView
      groups={groups}
      terms={terms}
      schoolTitles={schoolTitles}
      articleTitles={articleTitles}
    />
  );
}
