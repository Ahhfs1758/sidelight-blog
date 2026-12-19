import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { COLUMNS, SITE, TOPICS } from "@/lib/site";

export const metadata: Metadata = {
  title: "关于 About",
  description: "关于「大漆人生 URUSHI LIFE」中国传统漆器工艺研究专栏与作者 IVAN 的写作立场。",
};

export default function AboutPage() {
  const totalPosts = getAllPosts().length;

  return (
    <div className="page-shell">
      <div className="page-header">
        <div className="page-kicker">About · Colophon</div>
        <h1 className="page-title">
          Reading lacquer in oblique light
          <span className="cjk">关于「大漆人生」与大漆工艺笔记</span>
        </h1>
      </div>

      <div className="about-grid">
        <div className="prose" style={{ marginTop: 0 }}>
          <p className="p-en">
            Direct light flattens lacquer into a mirror. Oblique light reveals its depth, its strata, and the quiet patience of the curing room.
          </p>
          <p className="p-zh">
            「大漆人生 URUSHI LIFE」是 IVAN 主理的中国传统漆器工艺独立研究专栏。这里不把漆器简化为展柜里的华丽装饰，而是用偏心打光的方式，把版面留给真正决定一件器物寿命与气质的底层工序：割漆与漆酶固化、荫房里的温湿度控制、脱胎夹纻与木胎防裂、瓦灰与鹿角霜的粗细梯度、剔红百层与剔犀断面、薄螺钿的微光色散，以及宋代一色漆器的素雅比例。
          </p>
          <h2 className="prose-h2">为什么这样分栏目</h2>
          <p className="p-zh">
            全站围绕五个固定栏目展开：<strong>大漆（Raw Urushi）</strong>、<strong>胎骨（Substrate）</strong>、<strong>雕漆（Carved Lacquer）</strong>、<strong>镶嵌（Inlay &amp; Gold）</strong>与<strong>器韵（Connoisseurship）</strong>，并以跨栏目的三个专题串联长期研究。所有文章均以纯 Markdown 文件存放在代码仓库的 <code>content/posts/</code> 目录中，结构清晰、便于长期归档与修订。
          </p>
          <h2 className="prose-h2">阅读与订阅</h2>
          <p className="p-zh">
            每篇长文页都内置了阅读进度条、交互目录、字号切换（S / M / L）以及冷白 / 纸暖 / 夜读三种底色，偏好保存在本地浏览器。如果你习惯使用 RSS 阅读器，可以直接订阅 <a href="/rss.xml" style={{ color: "var(--ember)", textDecoration: "underline", textUnderlineOffset: "4px" }}>/rss.xml</a>。
          </p>
          <h2 className="prose-h2">独立声明</h2>
          <p className="p-zh">
            {SITE.disclaimer} 本站文字结合文献研读、博物馆器物观摩与作坊工艺梳理而成，旨在为中国传统漆器建立一份清晰可读的中文技术笔记。
          </p>
        </div>

        <aside className="about-side">
          <h3>Publication Info</h3>
          <dl>
            <div>
              <dt>Author 作者</dt>
              <dd>{SITE.author}</dd>
            </div>
            <div>
              <dt>Focus 关注领域</dt>
              <dd>中国传统漆器工艺、生漆固化、脱胎夹纻、雕漆镶嵌与宋元素漆</dd>
            </div>
            <div>
              <dt>Catalog 当前收录</dt>
              <dd>{totalPosts} 篇长文 · {COLUMNS.length} 个栏目 · {TOPICS.length} 个专题</dd>
            </div>
            <div>
              <dt>Feed 订阅</dt>
              <dd>
                <a href="/rss.xml" style={{ color: "var(--ember)" }}>
                  RSS 2.0 (/rss.xml)
                </a>
              </dd>
            </div>
            <div>
              <dt>Authoring 写作台</dt>
              <dd>
                <Link href="/studio" style={{ color: "var(--ember)" }}>
                  打开 Markdown 写作台 →
                </Link>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}
