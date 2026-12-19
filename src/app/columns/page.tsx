import type { Metadata } from "next";
import { ColumnsIndex } from "@/components/ListingViews";
import { getPostsByColumn } from "@/lib/posts";
import { COLUMNS } from "@/lib/site";

export const metadata: Metadata = {
  title: "栏目总览 Columns",
  description: "大漆、胎骨、雕漆、镶嵌、器韵五个固定工艺栏目。",
};

export default function ColumnsPage() {
  const lists = Object.fromEntries(COLUMNS.map((c) => [c.id, getPostsByColumn(c.id)]));
  return <ColumnsIndex lists={lists} />;
}
