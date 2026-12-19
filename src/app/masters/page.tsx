import type { Metadata } from "next";
import { MastersCatalog } from "@/components/MastersCatalog";
import { MASTERS, MASTERS_STATS, getAllCraftTags } from "@/lib/masters";

export const metadata: Metadata = {
  title: "中国大漆名家作品册",
  description:
    "大漆人生 URUSHI LIFE 整理的中国大漆名家作品册：8 位已核实名家、100 条可查作品，每条均注明公开来源。",
};

export default function MastersPage() {
  const tags = getAllCraftTags();
  return (
    <>
      <section className="masters-hero">
        <div className="masters-hero-inner">
          <div className="masters-hero-kicker">
            <span className="master-seal-dot" aria-hidden="true" />
            VOL. 01 · MASTERS MONOGRAPH
          </div>
          <h1 className="masters-hero-title">
            Masters of Chinese Lacquer
            <span className="cjk">中国大漆名家作品册</span>
          </h1>
          <p className="masters-hero-preface">
            大漆生于漆树，经割取、炼制、髹涂、荫干、研磨与推光，层层积累成温润深沉的光泽。本册依据公开网络资料整理中国大漆名家的生平脉络与代表作品，收录宋西平、乔十光、甘而可、唐明修、沈克龙、尹呈忠、钟声、汤志义等艺术家与工艺传承人。每一条作品信息均注明出处；原文未载的项目以“—”标示，不作推测。
          </p>
          <div className="masters-telemetry">
            <div>
              <span className="mt-num">{MASTERS_STATS.artists}</span>
              <span className="mt-label">位大漆名家</span>
            </div>
            <div>
              <span className="mt-num">{MASTERS_STATS.works}</span>
              <span className="mt-label">条可查作品</span>
            </div>
            <div>
              <span className="mt-num">{MASTERS_STATS.sources}</span>
              <span className="mt-label">处权威来源</span>
            </div>
            <a className="masters-download" href="/downloads/urushi-life-masters-vol1.md" download>
              下载完整作品册 (.md) ↓
            </a>
          </div>
        </div>
      </section>

      <div className="masters-body">
        <MastersCatalog masters={MASTERS} tags={tags} />
      </div>
    </>
  );
}
