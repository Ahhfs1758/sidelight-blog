import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "关于 About",
  description: "关于「大漆人生 URUSHI LIFE」中国传统漆器工艺研究专栏与作者 IVAN 的写作立场。",
};

export default function AboutPage() {
  const totalPosts = getAllPosts().length;
  return <AboutContent totalPosts={totalPosts} />;
}
