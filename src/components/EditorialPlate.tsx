"use client";

import type { ColumnId } from "@/lib/site";
import { PlateLightbox } from "./PlateLightbox";
import { useLocale } from "./LocaleProvider";

const CAPTIONS: Record<ColumnId, { code: string; en: string; zh: string }> = {
  lacquer: { code: "01", en: "PLATE I · RAW URUSHI & LUSTER", zh: "生漆与推光——荫房湿热里凝成的温润暗光。" },
  body: { code: "02", en: "PLATE II · RAMIE & SUBSTRATE", zh: "夹纻麻布与瓦灰漆胎——藏在漆面之下的筋骨梯度。" },
  carving: { code: "03", en: "PLATE III · CARVED STRATA", zh: "剔红与剔犀断面——百层髹涂后以刀显影的朱黑云纹。" },
  inlay: { code: "04", en: "PLATE IV · SHELL & HAIRLINE GOLD", zh: "薄螺钿与描金——沉入黑漆镜面的微光色散。" },
  connoisseur: { code: "05", en: "PLATE V · FORM & PATINA", zh: "宋式葵口素漆——器沿比例与岁月留下的细密断纹。" },
};

export function EditorialPlate({
  column,
  aspect = "wide",
  showCaption = false,
  customCaption,
  lightbox = false,
}: {
  column: ColumnId;
  aspect?: "wide" | "card" | "compact";
  showCaption?: boolean;
  customCaption?: string;
  lightbox?: boolean;
}) {
  const { messages } = useLocale();
  const caption = CAPTIONS[column] ?? CAPTIONS.lacquer;
  const captionZh = messages.plates[column] ?? caption.zh;

  const figure = (
    <figure className={"editorial-plate is-" + aspect}>
      <div className="editorial-plate-frame">
        {/* Precision optical blueprint drafting overlay */}
        <svg className="plate-drafting" viewBox="0 0 900 460" preserveAspectRatio="none" aria-hidden="true">
          <g stroke="#E8D7B8" strokeOpacity="0.48" strokeWidth="1.2" fill="none">
            <path d="M22 42 V22 H42" />
            <path d="M858 22 H878 V42" />
            <path d="M22 418 V438 H42" />
            <path d="M858 438 H878 V418" />
          </g>
          <g stroke="#C94A34" strokeOpacity="0.72" strokeWidth="1.4" fill="none">
            <line x1="22" y1="22" x2="30" y2="22" />
            <line x1="870" y1="438" x2="878" y2="438" />
          </g>
          <g stroke="#E8D7B8">
            {Array.from({ length: 41 }).map((_, i) => {
              const x = 90 + i * 18;
              const major = i % 5 === 0;
              return <line key={i} x1={x} y1={major ? 424 : 432} x2={x} y2="440" strokeOpacity={major ? 0.5 : 0.24} strokeWidth="1" />;
            })}
            <line x1="90" y1="440" x2="810" y2="440" strokeOpacity="0.22" strokeWidth="1" />
          </g>
          <g stroke="#A6D6FF">
            {Array.from({ length: 13 }).map((_, i) => {
              const y = 70 + i * 26;
              const major = i % 4 === 0;
              return <line key={i} x1={major ? 852 : 862} y1={y} x2="872" y2={y} strokeOpacity={major ? 0.34 : 0.16} strokeWidth="1" />;
            })}
          </g>
          <g stroke="#E8D7B8" strokeOpacity="0.36" fill="none" strokeWidth="1">
            <circle cx="812" cy="72" r="16" strokeDasharray="1.5 4" />
            <path d="M812 48 V60 M812 84 V96 M788 72 H800 M824 72 H836" />
          </g>
          <text x="52" y="40" fill="#E8D7B8" fillOpacity="0.58" fontFamily="ui-monospace, Menlo, monospace" fontSize="11" letterSpacing="2">
            {messages.ui.optical + " " + caption.code}
          </text>
        </svg>
        <span className="plate-sweep" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="plate-photo"
          src={"/images/plate-" + column + ".webp"}
          alt={captionZh}
          width={1280}
          height={720}
          loading={lightbox ? "eager" : "lazy"}
          decoding="async"
        />
      </div>

      {showCaption && (
        <figcaption className="editorial-plate-caption">
          <span className="plate-code">{messages.ui.plate + " " + messages.ui.plateNo[Math.max(0, Number(caption.code) - 1)] + " · " + (messages.columns[column] ?? messages.columns.lacquer).zh}</span>
          <span>{customCaption ?? captionZh}</span>
        </figcaption>
      )}
    </figure>
  );

  if (!lightbox) return figure;

  return (
    <PlateLightbox
      src={"/images/plate-" + column + ".webp"}
      caption={customCaption ?? captionZh}
      code={messages.ui.plate + " " + messages.ui.plateNo[Math.max(0, Number(caption.code) - 1)]}
    >
      {figure}
    </PlateLightbox>
  );
}
