import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MasterChapter } from "@/components/MasterChapter";
import { MASTERS, getMaster } from "@/lib/masters";
import { isLocale } from "@/lib/i18n/locales";
import { MESSAGES } from "@/lib/i18n/messages";
import { localizeMaster } from "@/lib/i18n/content";
import { buildAlternates } from "@/lib/i18n/routing";

export function generateStaticParams() {
  return MASTERS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const m = getMaster(slug);
  if (!m || !isLocale(locale)) return { title: "Not Found" };
  const lm = localizeMaster(m, locale);
  return {
    title: lm.name + " · " + MESSAGES[locale].masters.monograph,
    description: lm.summary,
    alternates: buildAlternates(locale, "/masters/" + m.slug),
  };
}

export default async function MasterChapterPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { slug } = await params;
  const m = getMaster(slug);
  if (!m) notFound();

  const idx = MASTERS.findIndex((x) => x.slug === m.slug);
  const prev = idx > 0 ? MASTERS[idx - 1] : null;
  const next = idx < MASTERS.length - 1 ? MASTERS[idx + 1] : null;

  return <MasterChapter m={m} idx={idx} total={MASTERS.length} prev={prev} next={next} />;
}
