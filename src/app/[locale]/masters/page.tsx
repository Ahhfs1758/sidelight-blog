import type { Metadata } from "next";
import { MastersCatalog } from "@/components/MastersCatalog";
import { MastersHero } from "@/components/MastersHero";
import { MASTERS, getAllCraftTags } from "@/lib/masters";
import { isLocale } from "@/lib/i18n/locales";
import { MESSAGES } from "@/lib/i18n/messages";
import { buildAlternates } from "@/lib/i18n/routing";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const m = MESSAGES[locale];
  return {
    title: m.masters.monograph,
    description: m.masters.preface,
    alternates: buildAlternates(locale, "/masters"),
  };
}

export default function MastersPage() {
  const tags = getAllCraftTags();
  return (
    <>
      <MastersHero />
      <div className="masters-body">
        <MastersCatalog masters={MASTERS} tags={tags} />
      </div>
    </>
  );
}
