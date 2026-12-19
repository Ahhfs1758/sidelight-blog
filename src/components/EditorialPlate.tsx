import type { ColumnId } from "@/lib/site";

const PLATE_CAPTIONS: Record<ColumnId, { en: string; zh: string }> = {
  feel: { en: "PLATE I · CHAMFER & DAMPING", zh: "铝边缘上的一道侧光——倒角、阻尼与明暗交界。" },
  display: { en: "PLATE II · LUMINANCE & CONTRAST", zh: "棱镜折光与灰阶标尺——亮度之外的可读性秩序。" },
  audio: { en: "PLATE III · ACOUSTIC ARCHITECTURE", zh: "同心声波与近场边界——安静也有清晰的结构。" },
  software: { en: "PLATE IV · QUIET RETICLE", zh: "瑞士网格与隐形标尺——留给肌肉记忆的克制秩序。" },
  essay: { en: "PLATE V · OBLIQUE SUNDIAL", zh: "斜射日晷与桌面投影——偏心打光是一种观察方法。" },
};

export function getPlateCaption(column: ColumnId) {
  return PLATE_CAPTIONS[column] ?? PLATE_CAPTIONS.feel;
}

export function EditorialPlate({
  column,
  aspect = "wide",
  showCaption = false,
  customCaption,
}: {
  column: ColumnId;
  aspect?: "wide" | "card" | "compact";
  showCaption?: boolean;
  customCaption?: string;
}) {
  const caption = PLATE_CAPTIONS[column] ?? PLATE_CAPTIONS.feel;
  const uid = `plate-${column}-${aspect}`;

  return (
    <figure className={`editorial-plate is-${aspect}`}>

      <div className="editorial-plate-frame">
        <svg className="plate-drafting" viewBox="0 0 900 460" preserveAspectRatio="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id={`${uid}-rim`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#E8D7B8" stopOpacity="0.55" />
              <stop offset="55%" stopColor="#F4EFE4" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#A6D6FF" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          {/* specular rim */}
          <line x1="14" y1="1" x2="886" y2="1" stroke={`url(#${uid}-rim)`} strokeWidth="1.4" />
          {/* corner registration marks */}
          <g stroke="#E8D7B8" strokeOpacity="0.55" strokeWidth="1" fill="none">
            <path d="M14 34 V14 H34" />
            <path d="M866 14 H886 V34" />
            <path d="M886 426 V446 H866" />
            <path d="M34 446 H14 V426" />
          </g>
          {/* micro graduated scale along the bottom */}
          <g stroke="#E8D7B8">
            {Array.from({ length: 41 }).map((_, i) => {
              const x = 90 + i * 18;
              const major = i % 5 === 0;
              return <line key={i} x1={x} y1={major ? 424 : 432} x2={x} y2="440" strokeOpacity={major ? 0.5 : 0.24} strokeWidth="1" />;
            })}
            <line x1="90" y1="440" x2="810" y2="440" strokeOpacity="0.22" strokeWidth="1" />
          </g>
          {/* vertical tick scale on the right */}
          <g stroke="#A6D6FF">
            {Array.from({ length: 13 }).map((_, i) => {
              const y = 70 + i * 26;
              const major = i % 4 === 0;
              return <line key={i} x1={major ? 852 : 862} y1={y} x2="872" y2={y} strokeOpacity={major ? 0.34 : 0.16} strokeWidth="1" />;
            })}
          </g>
          {/* calibration reticle */}
          <g stroke="#E8D7B8" strokeOpacity="0.36" fill="none" strokeWidth="1">
            <circle cx="812" cy="72" r="16" strokeDasharray="1.5 4" />
            <path d="M812 48 V60 M812 84 V96 M788 72 H800 M824 72 H836" />
          </g>
          <text x="52" y="40" fill="#E8D7B8" fillOpacity="0.5" fontFamily="ui-monospace, Menlo, monospace" fontSize="11" letterSpacing="2">
            {`OPT // ${{ feel: "01", display: "02", audio: "03", software: "04", essay: "05" }[column]}`}
          </text>
        </svg>
        <span className="plate-sweep" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="plate-photo"
          src={`/images/plate-${column}.webp`}
          alt={caption.zh}
          width={1280}
          height={720}
          loading="lazy"
          decoding="async"
        />
      </div>

      {showCaption && (
        <figcaption className="editorial-plate-caption">
          <span className="plate-code">{caption.en}</span>
          <span>{customCaption ?? caption.zh}</span>
        </figcaption>
      )}
    </figure>
  );
}
