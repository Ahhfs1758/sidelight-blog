import type { Metadata } from "next";
import { TopicsIndex } from "@/components/ListingViews";
import { getPostsByTopic } from "@/lib/posts";
import { TOPICS } from "@/lib/site";
import { isLocale } from "@/lib/i18n/locales";
import { MESSAGES } from "@/lib/i18n/messages";
import { buildAlternates } from "@/lib/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = MESSAGES[locale];
  return {
    title: m.nav.topics,
    description: m.topicsPage.deck,
    alternates: buildAlternates(locale, "/topics"),
  };
}

export default function TopicsPage() {
  const lists = Object.fromEntries(TOPICS.map((t) => [t.id, getPostsByTopic(t.id)]));
  return <TopicsIndex lists={lists} />;
}
