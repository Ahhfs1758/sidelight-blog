import type { Metadata } from "next";
import { StudioClient } from "@/components/StudioClient";
import { isLocale } from "@/lib/i18n/locales";
import { MESSAGES } from "@/lib/i18n/messages";
import { buildAlternates } from "@/lib/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = MESSAGES[locale];
  return {
    title: m.nav.studio,
    description: m.home.subscribeDeck,
    alternates: buildAlternates(locale, "/studio"),
  };
}

export default function StudioPage() {
  return <StudioClient />;
}
