import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SchoolsView } from "@/components/SchoolsView";
import { LOCALES, isLocale } from "@/lib/i18n/locales";
import { buildAlternates } from "@/lib/i18n/routing";
import { localizeMaster, localizePost } from "@/lib/i18n/content";
import { MASTERS } from "@/lib/masters";
import { getAllPosts } from "@/lib/posts";
import { V2_UI, getSchoolsData } from "@/lib/v2Content";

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
  const ui = V2_UI[locale].schools;
  return {
    title: ui.title,
    description: ui.deck,
    alternates: buildAlternates(locale, "/schools"),
  };
}

export default async function SchoolsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const schools = getSchoolsData();
  const posts = getAllPosts();

  const masterNames: Record<string, string> = {};
  for (const m of MASTERS) masterNames[m.slug] = localizeMaster(m, locale).name;

  const articleTitles: Record<string, string> = {};
  for (const p of posts) articleTitles[p.slug] = localizePost(p, locale).title;

  return (
    <SchoolsView
      schools={schools}
      masterNames={masterNames}
      articleTitles={articleTitles}
    />
  );
}
