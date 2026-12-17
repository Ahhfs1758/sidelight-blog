import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { COLUMNS, SITE, TOPICS } from "@/lib/site";

export const metadata: Metadata = {
  title: "关于 About",
  description: "关于「侧光 SIDELIGHT」与作者 IVAN 的写作立场与刊物说明。",
};

export default function AboutPage() {
  const totalPosts = getAllPosts().length;

  return (
    <div className="page-shell">
      <div className="page-header">
        <div className="page-kicker">About · Colophon</div>
        <h1 className="page-title">
          Writing from the side light
          <span className="cjk">关于「侧光」与作者 IVAN</span>
        </h1>
      </div>

      <div className="about-grid">
        <div className="prose" style={{ marginTop: 0 }}>
          <p className="p-en">
            Spotlight writing flatters the announcement. Side light writing asks what remains after the applause.
          </p>
          <p className="p-zh">
            「侧光 SIDELIGHT」是 IVAN 主理的独立消费科技与苹果生态专栏。这里不追逐发布会当晚的通稿与跑分榜单，而是把版面留给长期使用之后才显露的细节：一条铰链的阻尼、正午户外的屏幕反射、关灯后 OLED 的灰阶、没有新闻稿的系统小版本，以及一台设备陪伴你进入第二个秋天时的真实状态。
          </p>
          <h2 className="prose-h2">为什么这样分栏目</h2>
          <p className="p-zh">
            全站围绕五个固定栏目展开：<strong>手感（Feel）</strong>、<strong>显示（Display）</strong>、<strong>声音（Audio）</strong>、<strong>软件（Software）</strong>与<strong>随笔（Essay）</strong>，并以跨栏目的「专题」串联长期观察。所有文章均以纯 Markdown 文件存放在代码仓库的 <code>content/posts/</code> 目录中，结构清晰、便于长期归档与迁移。
          </p>
          <h2 className="prose-h2">阅读与订阅</h2>
          <p className="p-zh">
            每篇长文页都内置了阅读进度条、交互目录、字号切换（S / M / L）以及冷白 / 纸暖 / 夜读三种底色，偏好保存在本地浏览器。如果你习惯使用 RSS 阅读器，可以直接订阅 <a href="/rss.xml" style={{ color: "var(--ember)", textDecoration: "underline", textUnderlineOffset: "4px" }}>/rss.xml</a>。
          </p>
          <h2 className="prose-h2">独立声明</h2>
          <p className="p-zh">
            {SITE.disclaimer} 本站观点仅代表作者个人长期使用后的主观观察与技术笔记。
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
              <dd>苹果生态、消费硬件工艺、显示与声学体验、日常软件交互</dd>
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
