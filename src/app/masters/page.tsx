import type { Metadata } from "next";
import { MastersCatalog } from "@/components/MastersCatalog";
import { MastersHero } from "@/components/MastersHero";
import { MASTERS, getAllCraftTags } from "@/lib/masters";

export const metadata: Metadata = {
  title: "中国大漆名家作品册",
  description:
    "大漆人生 URUSHI LIFE 整理的中国大漆名家作品册：8 位已核实名家、100 条可查作品，每条均注明公开来源。",
};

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
