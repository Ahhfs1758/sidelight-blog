import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";
import { getAllPosts } from "@/lib/posts";
import { isLocale } from "@/lib/i18n/locales";
import { MESSAGES } from "@/lib/i18n/messages";
import { buildAlternates } from "@/lib/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = MESSAGES[locale];
  return {
    title: m.nav.about,
    description: m.about.intro,
    alternates: buildAlternates(locale, "/about"),
  };
}

export default function AboutPage() {
  const totalPosts = getAllPosts().length;
  return <AboutContent totalPosts={totalPosts} />;
}
