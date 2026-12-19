import type { Metadata } from "next";
import { StudioClient } from "@/components/StudioClient";

export const metadata: Metadata = {
  title: "写作台 Studio",
  description: "内置「大漆人生」排版实时预览的 Markdown 写作台，支持一键导出 .md 稿件。",
};

export default function StudioPage() {
  return <StudioClient />;
}
