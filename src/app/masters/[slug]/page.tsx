import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MasterWorkImage } from "@/components/MasterWorkImage";
import { MASTERS, getMaster } from "@/lib/masters";

export function generateStaticParams() {
  return MASTERS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const m = getMaster(slug);
  if (!m) return { title: "未找到名家" };
  return {
    title: m.name + " · " + m.englishName + " · 中国大漆名家作品册",
    description: m.summary,
  };
}

const dash = (v: string | null) => (v && v.trim() ? v : "—");

export default async function MasterChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const m = getMaster(slug);
  if (!m) notFound();

  const idx = MASTERS.findIndex((x) => x.slug === m.slug);
  const prev = idx > 0 ? MASTERS[idx - 1] : null;
  const next = idx < MASTERS.length - 1 ? MASTERS[idx + 1] : null;

  return (
    <>
      <section className="master-hero">
        <div className="master-hero-inner">
          <div className="master-hero-top">
            <Link href="/masters" className="master-back">
              ← 中国大漆名家作品册
            </Link>
            <span className="master-hero-no">
              CHAPTER {String(idx + 1).padStart(2, "0")} / {String(MASTERS.length).padStart(2, "0")}
            </span>
          </div>
          <div className="master-hero-grid">
            <div>
              {m.featured && (
                <div className="master-kicker">
                  <span className="master-seal-dot" aria-hidden="true" />
                  FEATURED CHAPTER · 重点章节
                </div>
              )}
              <h1 className="master-hero-name">
                {m.name}
                <span>{m.englishName}</span>
              </h1>
              <p className="master-hero-summary">{m.summary}</p>
            </div>
            <dl className="master-facts">
              <div>
                <dt>时代 / 世代</dt>
                <dd>{m.eraOrGeneration}</dd>
              </div>
              <div>
                <dt>地域 / 机构</dt>
                <dd>{m.regionOrAffiliation}</dd>
              </div>
              <div>
                <dt>工艺方向</dt>
                <dd className="master-chips">
                  {m.craftFocus.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </dd>
              </div>
              <div>
                <dt>可查作品</dt>
                <dd>{m.works.length} 条</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <div className="master-chapter">
        <section className="master-bio">
          <div className="master-sec-head">
            <h2>Biography &amp; Lineage</h2>
            <span>生平与师承</span>
          </div>
          <p>{m.biography}</p>
        </section>

        <section className="master-works" aria-labelledby="works-title">
          <div className="master-sec-head">
            <h2 id="works-title">Selected Works</h2>
            <span>代表作品名录 · {m.works.length} 条</span>
          </div>
          <ol className="master-work-list">
            {m.works.map((w, i) => (
              <li key={i} className={"master-work" + (w.imageUrl ? " has-image" : "")}>
                <div className="master-work-no">{String(i + 1).padStart(2, "0")}</div>
                <div className="master-work-main">
                  <h3 className="master-work-title">{w.title}</h3>
                  <dl className="master-work-specs">
                    <div>
                      <dt>年代</dt>
                      <dd>{dash(w.year)}</dd>
                    </div>
                    <div>
                      <dt>材质 / 技法</dt>
                      <dd>{dash(w.medium)}</dd>
                    </div>
                    {w.dimensions && (
                      <div>
                        <dt>尺寸</dt>
                        <dd>{w.dimensions}</dd>
                      </div>
                    )}
                    {w.exhibitionOrCollection && (
                      <div>
                        <dt>展览 / 收藏</dt>
                        <dd>{w.exhibitionOrCollection}</dd>
                      </div>
                    )}
                  </dl>
                  {w.note && <p className="master-work-note">{w.note}</p>}
                  <a className="master-work-source" href={w.sourceUrl} target="_blank" rel="noopener noreferrer">
                    <span className="mws-label">来源</span>
                    <span>{w.sourceName}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
                {w.imageUrl && (
                  <MasterWorkImage
                    src={w.imageUrl}
                    alt={m.name + "《" + w.title + "》"}
                    credit={w.imageCredit}
                    sourcePage={w.imageSourcePage}
                  />
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="master-sources" aria-labelledby="sources-title">
          <div className="master-sec-head">
            <h2 id="sources-title">Sources</h2>
            <span id="sources-title-zh">文献与公开来源</span>
          </div>
          <ol className="master-source-list">
            {m.sources.map((s, i) => (
              <li key={s.url}>
                <span className="ms-no">{String(i + 1).padStart(2, "0")}</span>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
                {s.n && <span className="ms-index">索引 [{s.n}]</span>}
              </li>
            ))}
          </ol>
        </section>

        <nav className="master-nav" aria-label="名家章节导航">
          <div>
            {prev && (
              <Link href={"/masters/" + prev.slug}>
                <span className="dir">← 上一章</span>
                <span className="t">{prev.name}</span>
              </Link>
            )}
          </div>
          <Link href="/masters" className="master-nav-index">
            返回名家册
          </Link>
          <div className="next">
            {next && (
              <Link href={"/masters/" + next.slug}>
                <span className="dir">下一章 →</span>
                <span className="t">{next.name}</span>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </>
  );
}
