"use client";

import Link from "next/link";
import { useState } from "react";
import { useLocale } from "./LocaleProvider";
import { localizePost } from "@/lib/i18n/content";

interface Stratum {
  id: string;
  no: string;
  zh: string;
  en: string;
  fill: string;
  stroke: string;
  accent: string;
  height: number;
  params: { label: string; value: string }[];
  note: string;
  links: { href: string; label: string }[];
}

const STRATA: Stratum[] = [
  {
    id: "topcoat",
    no: "L1",
    zh: "推光 / 罩明面漆",
    en: "Polished Topcoat & Luster",
    fill: "url(#st-top)",
    stroke: "#E8D7B8",
    accent: "#E8D7B8",
    height: 26,
    params: [
      { label: "荫房温湿度", value: "24–28°C · 75–85% RH" },
      { label: "打磨目数", value: "2000–5000 目细炭" },
      { label: "单道荫干", value: "约 12–24 小时" },
      { label: "工艺要点", value: "掌心推光，退贼亮为宝光" },
    ],
    note: "最薄却最决定观感的一层。细炭水磨之后，掌心蘸砖灰与菜油推拭，让光先沉入漆膜再缓缓浮出。",
    links: [{ href: "/articles/tuiguang-luster", label: "推光漆为何有入木三分的暗光" }],
  },
  {
    id: "decor",
    no: "L2",
    zh: "朱漆 / 雕漆 / 镶嵌层",
    en: "Cinnabar, Carving & Inlay",
    fill: "url(#st-red)",
    stroke: "#D4573F",
    accent: "#E0654C",
    height: 78,
    params: [
      { label: "荫房温湿度", value: "24–28°C · 75–85% RH" },
      { label: "堆漆道数", value: "数十至百余道" },
      { label: "单道荫干", value: "约 1–2 天" },
      { label: "工艺要点", value: "层层髹涂，或薄螺钿平脱" },
    ],
    note: "厚度在这里被耐心堆出来：朱漆一层层叠加，供刻刀雕出山水；或把薄螺钿、金银片平脱嵌入，再罩明磨显。",
    links: [
      { href: "/articles/cinnabar-hundred-coats", label: "剔红百层：从堆漆到运刀藏锋" },
      { href: "/articles/thin-mother-of-pearl", label: "薄螺钿在侧光里的色散与厚度极限" },
    ],
  },
  {
    id: "sealer",
    no: "L3",
    zh: "中涂 / 糙漆封固层",
    en: "Raw Urushi Sealer",
    fill: "url(#st-mid)",
    stroke: "#8C6A45",
    accent: "#B8956A",
    height: 30,
    params: [
      { label: "荫房温湿度", value: "25–28°C · 80–85% RH" },
      { label: "打磨目数", value: "400–800 目水磨" },
      { label: "单道荫干", value: "约 1 天" },
      { label: "工艺要点", value: "漆酶聚合固化，隔绝湿气" },
    ],
    note: "灰胎与面层之间的过渡。生漆渗入灰层孔隙后聚合固化，封住水分通道，让上下层牢固结合。",
    links: [{ href: "/articles/tapping-laccase", label: "割漆与漆酶固化：生漆为什么怕干燥" }],
  },
  {
    id: "ground",
    no: "L4",
    zh: "瓦灰 / 鹿角霜灰胎",
    en: "Tile Ash & Antler Ground",
    fill: "url(#st-ash)",
    stroke: "#9A958A",
    accent: "#C9C3B6",
    height: 62,
    params: [
      { label: "荫房温湿度", value: "20–26°C · 70–80% RH" },
      { label: "打磨目数", value: "180–800 目水磨" },
      { label: "单道荫干", value: "约 1–3 天" },
      { label: "工艺要点", value: "粗中细三道灰梯次找平" },
    ],
    note: "粗灰填平胎骨起伏，中灰过渡，细灰收面。灰料的粗细梯度决定了最终漆面是否平整如镜。",
    links: [{ href: "/articles/tile-ash-antler", label: "瓦灰与鹿角霜的粗细梯度" }],
  },
  {
    id: "core",
    no: "L5",
    zh: "木胎 / 干漆夹纻胎骨",
    en: "Wood Core & Ramie Substrate",
    fill: "url(#st-wood)",
    stroke: "#A9764A",
    accent: "#C99668",
    height: 84,
    params: [
      { label: "环境湿度", value: "相对稳定 · 避免骤干骤湿" },
      { label: "处理工序", value: "挖旋木胎 / 夏布夹纻" },
      { label: "单道荫干", value: "布漆约 1–2 天" },
      { label: "工艺要点", value: "裱布披灰，防裂抗变形" },
    ],
    note: "一切层叠的起点。木胎顺纹理挖旋后裱布，或直接以夏布夹纻脱胎，让器物在四季干湿变化中不裂不翘。",
    links: [
      { href: "/articles/dry-lacquer-ramie", label: "干漆夹纻：为什么脱胎器物轻得反直觉" },
      { href: "/articles/wood-core-linen", label: "木胎挖旋与裱布披灰的防裂逻辑" },
    ],
  },
];

const SHORT: Record<string, string> = { topcoat: "面漆", decor: "雕漆镶嵌", sealer: "中涂", ground: "灰胎", core: "胎骨" };

const X0 = 70;
const X1 = 470;
const TOP = 46;
const GAP = 3;

type LayerKey = "topcoat" | "decor" | "sealer" | "ground" | "core";

export function StrataExplorer() {
  const { locale, messages } = useLocale();
  const st = messages.strata;
  const layerText = (id: string) => st.layers[id as LayerKey];
  const linkLabel = (href: string, fallback: string) => {
    const slug = href.replace("/articles/", "");
    // Titles are resolved from the localized post table; fallback keeps the original label.
    const t = localizePost({ slug, title: fallback, enTitle: fallback, subtitle: "", tags: [], column: "", columnZh: "", columnEn: "" }, locale);
    return locale === "zh-CN" ? fallback : t.title;
  };
  const [active, setActive] = useState(0);
  const cur = STRATA[active];
  const curText = layerText(cur.id);

  let y = TOP;
  const bands = STRATA.map((s) => {
    const top = y;
    y += s.height + GAP;
    return { ...s, top, mid: top + s.height / 2 };
  });
  const bottom = y - GAP;

  return (
    <section id="strata" className="strata-band" aria-labelledby="strata-title">
      <div className="strata-inner">
        <div className="strata-head">
          <div>
            <div className="strata-kicker">
              <span className="strata-dot" aria-hidden="true" />
              {st.kicker}
            </div>
            <h2 id="strata-title" className="strata-title">
              Lacquer Strata <em>&amp; Process</em>
              <span className="cjk">{st.titleZh}</span>
            </h2>
          </div>
          <p className="strata-intro">
            {st.intro}
          </p>
        </div>

        <div className="strata-grid">
          <div className="strata-figure">
            <svg
              viewBox={`0 0 640 ${bottom + 44}`}
              role="img"
              aria-label={st.svgAria}
              className="strata-svg"
            >
              <defs>
                <linearGradient id="st-top" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#1A1815" />
                  <stop offset="0.55" stopColor="#2A2620" />
                  <stop offset="0.8" stopColor="#6B5A40" />
                  <stop offset="1" stopColor="#2A2620" />
                </linearGradient>
                <linearGradient id="st-red" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#A8351F" />
                  <stop offset="0.5" stopColor="#8E2A1B" />
                  <stop offset="1" stopColor="#6E2016" />
                </linearGradient>
                <linearGradient id="st-mid" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#3A2A1E" />
                  <stop offset="1" stopColor="#2A1F17" />
                </linearGradient>
                <pattern id="st-ash" width="9" height="9" patternUnits="userSpaceOnUse">
                  <rect width="9" height="9" fill="#4A4741" />
                  <circle cx="2" cy="3" r="0.9" fill="#6A665D" />
                  <circle cx="6.5" cy="6" r="0.7" fill="#34322E" />
                  <circle cx="5" cy="1.5" r="0.5" fill="#8A857A" />
                </pattern>
                <pattern id="st-wood" width="40" height="14" patternUnits="userSpaceOnUse">
                  <rect width="40" height="14" fill="#6B472B" />
                  <path d="M0 4 Q10 2 20 4 T40 4 M0 10 Q12 12 22 10 T40 10" stroke="#553722" strokeWidth="1" fill="none" />
                </pattern>
              </defs>

              {/* ruler */}
              <g stroke="#E8D7B8" strokeOpacity="0.35">
                <line x1="40" y1={TOP} x2="40" y2={bottom} />
                {bands.map((b) => (
                  <line key={b.id} x1="34" y1={b.top} x2="40" y2={b.top} />
                ))}
                <line x1="34" y1={bottom} x2="40" y2={bottom} />
              </g>
              <text x="26" y={TOP - 14} fill="#E8D7B8" fillOpacity="0.55" fontSize="11" fontFamily="ui-monospace, Menlo, monospace" letterSpacing="2">
                SURFACE
              </text>
              <text x="26" y={bottom + 26} fill="#E8D7B8" fillOpacity="0.55" fontSize="11" fontFamily="ui-monospace, Menlo, monospace" letterSpacing="2">
                CORE
              </text>

              {bands.map((b, i) => {
                const on = i === active;
                return (
                  <g
                    key={b.id}
                    className={`strata-layer ${on ? "is-active" : ""}`}
                    onMouseEnter={() => setActive(i)}
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    tabIndex={0}
                    role="button"
                    aria-pressed={on}
                    aria-label={`${b.no} ${layerText(b.id).zh}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActive(i);
                      }
                    }}
                  >
                    <rect
                      x={on ? X0 - 8 : X0}
                      y={b.top}
                      width={on ? X1 - X0 + 16 : X1 - X0}
                      height={b.height}
                      fill={b.fill}
                      stroke={on ? b.stroke : "rgba(232,215,184,0.18)"}
                      strokeWidth={on ? 1.4 : 1}
                      style={{ transition: "all 220ms ease" }}
                    />
                    {/* carving grooves hint on decor layer */}
                    {b.id === "decor" &&
                      [0, 1, 2, 3, 4].map((k) => (
                        <path
                          key={k}
                          d={`M${130 + k * 62} ${b.top} q 10 ${b.height * 0.55} 0 ${b.height}`}
                          stroke="#3A0F0A"
                          strokeOpacity="0.55"
                          strokeWidth="2"
                          fill="none"
                          pointerEvents="none"
                        />
                      ))}
                    {b.id === "topcoat" && (
                      <line x1={X0 + 10} y1={b.top + 5} x2={X1 - 10} y2={b.top + 5} stroke="#F6EFE3" strokeOpacity="0.45" strokeWidth="1" pointerEvents="none" />
                    )}
                    <text
                      x={X0 + 18}
                      y={b.mid + 5}
                      fill={on ? "#FBF7EF" : "rgba(246,246,244,0.78)"}
                      fontSize="15"
                      fontFamily="'Noto Serif SC', serif"
                      pointerEvents="none"
                    >
                      {layerText(b.id).zh}
                    </text>
                    <text
                      x={X1 - 16}
                      y={b.mid + 4}
                      textAnchor="end"
                      fill={on ? b.accent : "rgba(232,215,184,0.5)"}
                      fontSize="11"
                      letterSpacing="2"
                      fontFamily="ui-monospace, Menlo, monospace"
                      pointerEvents="none"
                    >
                      {b.no}
                    </text>

                    {/* callout */}
                    <g className="strata-callout" pointerEvents="none" opacity={on ? 1 : 0.0} style={{ transition: "opacity 220ms ease" }}>
                      <line x1={X1 + 8} y1={b.mid} x2="520" y2={b.mid} stroke={b.accent} strokeWidth="1" />
                      <circle cx={X1 + 8} cy={b.mid} r="2.5" fill={b.accent} />
                      <text x="526" y={b.mid - 4} fill="#F6F6F4" fontSize="12" fontFamily="ui-monospace, Menlo, monospace" letterSpacing="1.5">
                        {b.no} · ACTIVE
                      </text>
                      <text x="526" y={b.mid + 13} fill={b.accent} fontSize="11" fontFamily="ui-monospace, Menlo, monospace">
                        {b.en.split(",")[0].toUpperCase()}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="strata-panel">
            <div className="strata-tabs" role="tablist" aria-label={st.tabsAria}>
              {STRATA.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  className={`strata-tab ${i === active ? "is-active" : ""}`}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                >
                  <span className="st-no">{s.no}</span>
                  <span className="st-zh">{layerText(s.id).short}</span>
                </button>
              ))}
            </div>

            <div className="strata-detail" role="tabpanel" aria-live="polite">
              <div className="strata-detail-no" style={{ color: cur.accent }}>
                {cur.no} / 05 · STRATUM
              </div>
              <h3 className="strata-detail-title">
                {curText.zh}
                <span>{cur.en}</span>
              </h3>
              <p className="strata-note">{curText.note}</p>
              <dl className="strata-params">
                {curText.params.map((p) => (
                  <div key={p[0]}>
                    <dt>{p[0]}</dt>
                    <dd>{p[1]}</dd>
                  </div>
                ))}
              </dl>
              <div className="strata-links">
                <div className="strata-links-label">{st.linksLabel}</div>
                {cur.links.map((l) => (
                  <Link key={l.href} href={l.href} className="strata-link">
                    <span>{linkLabel(l.href, l.label)}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
