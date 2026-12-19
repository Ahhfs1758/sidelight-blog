import Link from "next/link";
import { MASTERS, MASTERS_STATS } from "@/lib/masters";

export function MastersBand() {
  const lead = MASTERS.find((m) => m.featured) ?? MASTERS[0];
  const others = MASTERS.filter((m) => m.slug !== lead.slug).slice(0, 4);

  return (
    <section className="masters-band" aria-labelledby="masters-band-title">
      <div className="masters-band-inner">
        <div className="masters-band-head">
          <div>
            <div className="masters-hero-kicker">
              <span className="master-seal-dot" aria-hidden="true" />
              VOL. 01 · MASTERS MONOGRAPH
            </div>
            <h2 id="masters-band-title" className="masters-band-title">
              Chinese Lacquer <em>Masters</em>
              <span className="cjk">中国大漆名家作品册</span>
            </h2>
          </div>
          <div className="masters-band-side">
            <p>
              依据公开资料整理的名家专章：生平师承、代表作品与逐条来源。{MASTERS_STATS.artists} 位大漆名家 · {MASTERS_STATS.works} 条可查作品 · {MASTERS_STATS.sources} 处权威来源。
            </p>
            <div className="masters-band-actions">
              <Link href="/masters" className="masters-band-btn">
                进入名家册 →
              </Link>
              <a href="/downloads/urushi-life-masters-vol1.md" download className="masters-band-link">
                下载作品册 (.md)
              </a>
            </div>
          </div>
        </div>

        <div className="masters-band-grid">
          <Link href={"/masters/" + lead.slug} className="mb-lead">
            <div className="mb-seal" aria-hidden="true">{lead.name.slice(0, 1)}</div>
            <div className="mb-kicker">FEATURED · 重点章节</div>
            <div className="mb-name">
              {lead.name}
              <span>{lead.englishName}</span>
            </div>
            <div className="mb-meta">{lead.regionOrAffiliation}</div>
            <p className="mb-summary">{lead.summary}</p>
            <div className="mb-foot">{lead.works.length} 条可查作品 →</div>
          </Link>
          <div className="mb-list">
            {others.map((m) => (
              <Link key={m.slug} href={"/masters/" + m.slug} className="mb-item">
                <div>
                  <div className="mb-item-name">
                    {m.name}
                    <span>{m.englishName}</span>
                  </div>
                  <div className="mb-item-tags">{m.craftFocus.slice(0, 3).join(" · ")}</div>
                </div>
                <div className="mb-item-count">{m.works.length} 条 →</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
