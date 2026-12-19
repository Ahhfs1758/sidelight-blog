import type { Metadata } from "next";
import { TopicsIndex } from "@/components/ListingViews";
import { getPostsByTopic } from "@/lib/posts";
import { TOPICS, type ColumnId } from "@/lib/site";

export const metadata: Metadata = {
  title: "专题 Topics",
  description: "跨栏目策展的长期工艺主题：荫房与时间、侧光与幽光、层叠与显影。",
};

const TOPIC_PLATE: Record<string, ColumnId> = {
  curing: "lacquer",
  luster: "inlay",
  layers: "carving",
};

export default function TopicsPage() {
  const lists = Object.fromEntries(TOPICS.map((t) => [t.id, getPostsByTopic(t.id)]));
  return <TopicsIndex lists={lists} />;
}
