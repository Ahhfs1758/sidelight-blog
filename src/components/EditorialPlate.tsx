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
        {column === "feel" && (
          <svg viewBox="0 0 900 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={caption.zh}>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#090908" />
                <stop offset="60%" stopColor="#121110" />
                <stop offset="100%" stopColor="#181613" />
              </linearGradient>
              <linearGradient id={`${uid}-alum`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#262421" />
                <stop offset="28%" stopColor="#7C7870" />
                <stop offset="47%" stopColor="#EDE8DF" />
                <stop offset="53%" stopColor="#FFFBF2" />
                <stop offset="66%" stopColor="#A9A39A" />
                <stop offset="100%" stopColor="#2E2C28" />
              </linearGradient>
              <linearGradient id={`${uid}-beam`} x1="0.4" y1="0" x2="0.6" y2="1">
                <stop offset="0%" stopColor="#E8D7B8" stopOpacity="0" />
                <stop offset="45%" stopColor="#E8D7B8" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#E8D7B8" stopOpacity="0" />
              </linearGradient>
              <filter id={`${uid}-glow`} x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="16" />
              </filter>
            </defs>
            <rect width="900" height="460" fill={`url(#${uid}-bg)`} />
            <polygon points="490,0 595,0 415,460 310,460" fill={`url(#${uid}-beam)`} />
            <ellipse cx="460" cy="230" rx="180" ry="42" fill="#E8D7B8" opacity="0.1" filter={`url(#${uid}-glow)`} transform="rotate(-7 460 230)" />
            <g transform="translate(450 230) rotate(-7)">
              <rect x="-330" y="-26" width="660" height="52" rx="2" fill="#171614" transform="translate(0 7)" />
              <rect x="-330" y="-26" width="660" height="52" rx="2" fill={`url(#${uid}-alum)`} />
              <rect x="-328" y="-25" width="656" height="2" fill="#FFFDF8" opacity="0.72" />
              <rect x="-328" y="-9" width="656" height="1" fill="#FFFCF5" opacity="0.35" />
              <rect x="278" y="-26" width="7" height="52" fill="#E8D7B8" opacity="0.92" />
              <line x1="-220" y1="-26" x2="-220" y2="26" stroke="#0A0A09" strokeOpacity="0.16" strokeWidth="1" />
              <line x1="180" y1="-26" x2="180" y2="26" stroke="#0A0A09" strokeOpacity="0.16" strokeWidth="1" />
            </g>
            <line x1="48" y1="418" x2="852" y2="418" stroke="#E8D7B8" strokeOpacity="0.16" strokeWidth="1" />
            <circle cx="792" cy="76" r="2.5" fill="#E8D7B8" opacity="0.7" />
          </svg>
        )}

        {column === "display" && (
          <svg viewBox="0 0 900 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={caption.zh}>
            <defs>
              <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#0A0A09" />
                <stop offset="100%" stopColor="#161513" />
              </linearGradient>
              <linearGradient id={`${uid}-prism`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFBF0" stopOpacity="0.95" />
                <stop offset="45%" stopColor="#E8D7B8" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#B8956A" stopOpacity="0.08" />
              </linearGradient>
              <linearGradient id={`${uid}-ray`} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#E8D7B8" stopOpacity="0" />
                <stop offset="50%" stopColor="#FFF8EB" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#E8D7B8" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect width="900" height="460" fill={`url(#${uid}-bg)`} />
            {/* Tonal luminance calibration bars */}
            <g transform="translate(88 86)">
              {[0.08, 0.14, 0.22, 0.34, 0.5, 0.72, 0.92].map((op, i) => (
                <rect key={i} x={i * 22} y="0" width="14" height="280" fill="#E8D7B8" opacity={op} />
              ))}
            </g>
            {/* Grazing light prism */}
            <polygon points="440,68 690,230 440,392" fill="none" stroke="#E8D7B8" strokeOpacity="0.45" strokeWidth="1.2" />
            <polygon points="440,68 585,230 440,392" fill={`url(#${uid}-prism)`} opacity="0.5" />
            <polygon points="295,180 795,212 795,248 295,205" fill={`url(#${uid}-ray)`} />
            <line x1="440" y1="42" x2="440" y2="418" stroke="#FFF8EB" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="3 5" />
            <circle cx="690" cy="230" r="3" fill="#FFF8EB" />
          </svg>
        )}

        {column === "audio" && (
          <svg viewBox="0 0 900 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={caption.zh}>
            <defs>
              <radialGradient id={`${uid}-rad`} cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#E8D7B8" stopOpacity="0.22" />
                <stop offset="55%" stopColor="#B8956A" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#0A0A09" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="900" height="460" fill="#0B0B0A" />
            <circle cx="450" cy="230" r="240" fill={`url(#${uid}-rad)`} />
            {[38, 72, 108, 146, 186, 228, 272].map((r, i) => (
              <circle
                key={r}
                cx="450"
                cy="230"
                r={r}
                fill="none"
                stroke="#E8D7B8"
                strokeOpacity={Math.max(0.1, 0.72 - i * 0.09)}
                strokeWidth={i === 1 ? "1.6" : "1"}
              />
            ))}
            {/* Horizontal acoustic axis */}
            <line x1="110" y1="230" x2="790" y2="230" stroke="#E8D7B8" strokeOpacity="0.22" strokeWidth="1" />
            <line x1="450" y1="54" x2="450" y2="406" stroke="#E8D7B8" strokeOpacity="0.14" strokeWidth="1" />
            <circle cx="450" cy="230" r="6" fill="#FFF8EB" />
            <circle cx="636" cy="230" r="2.5" fill="#E8D7B8" opacity="0.8" />
            <circle cx="264" cy="230" r="2.5" fill="#E8D7B8" opacity="0.8" />
          </svg>
        )}

        {column === "software" && (
          <svg viewBox="0 0 900 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={caption.zh}>
            <rect width="900" height="460" fill="#0B0B0A" />
            {/* Swiss architectural grid */}
            <g stroke="#E8D7B8" strokeOpacity="0.1" strokeWidth="1">
              {[150, 300, 450, 600, 750].map((x) => (
                <line key={x} x1={x} y1="36" x2={x} y2="424" />
              ))}
              {[92, 161, 230, 299, 368].map((y) => (
                <line key={y} x1="60" y1={y} x2="840" y2={y} />
              ))}
            </g>
            {/* Precision reticle & active switch block */}
            <rect x="300" y="161" width="300" height="138" fill="#171614" stroke="#E8D7B8" strokeOpacity="0.55" strokeWidth="1.2" />
            <rect x="318" y="179" width="118" height="102" fill="#E8D7B8" fillOpacity="0.14" stroke="#E8D7B8" strokeOpacity="0.35" />
            <circle cx="525" cy="230" r="34" fill="none" stroke="#E8D7B8" strokeOpacity="0.78" strokeWidth="1.2" />
            <circle cx="525" cy="230" r="5" fill="#FFF8EB" />
            <line x1="470" y1="230" x2="580" y2="230" stroke="#E8D7B8" strokeOpacity="0.45" strokeWidth="1" />
            <line x1="525" y1="175" x2="525" y2="285" stroke="#E8D7B8" strokeOpacity="0.45" strokeWidth="1" />
            <rect x="336" y="218" width="82" height="24" rx="12" fill="#E8D7B8" fillOpacity="0.88" />
            <circle cx="406" cy="230" r="8" fill="#0B0B0A" />
          </svg>
        )}

        {column === "essay" && (
          <svg viewBox="0 0 900 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label={caption.zh}>
            <defs>
              <linearGradient id={`${uid}-stone`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1B1A17" />
                <stop offset="100%" stopColor="#0D0D0C" />
              </linearGradient>
              <linearGradient id={`${uid}-sun`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF8EB" stopOpacity="0.92" />
                <stop offset="45%" stopColor="#E8D7B8" stopOpacity="0.36" />
                <stop offset="100%" stopColor="#E8D7B8" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect width="900" height="460" fill={`url(#${uid}-stone)`} />
            {/* Oblique sundial light triangle */}
            <polygon points="180,0 480,0 740,460 360,460" fill={`url(#${uid}-sun)`} opacity="0.26" />
            {/* Sundial arc & gnomon */}
            <path d="M 220 340 A 230 230 0 0 1 680 340" fill="none" stroke="#E8D7B8" strokeOpacity="0.35" strokeWidth="1" />
            <path d="M 275 340 A 175 175 0 0 1 625 340" fill="none" stroke="#E8D7B8" strokeOpacity="0.18" strokeWidth="1" strokeDasharray="2 6" />
            <line x1="140" y1="340" x2="760" y2="340" stroke="#E8D7B8" strokeOpacity="0.4" strokeWidth="1" />
            <line x1="450" y1="340" x2="565" y2="118" stroke="#FFF8EB" strokeOpacity="0.88" strokeWidth="1.8" />
            <line x1="450" y1="340" x2="660" y2="275" stroke="#E8D7B8" strokeOpacity="0.35" strokeWidth="1" />
            <circle cx="450" cy="340" r="4" fill="#FFF8EB" />
            <circle cx="565" cy="118" r="3" fill="#E8D7B8" />
          </svg>
        )}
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
