export function CoverSidelightSvg() {
  return (
    <svg viewBox="0 0 800 920" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="bgfade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0A0A09" />
          <stop offset="55%" stopColor="#121110" />
          <stop offset="100%" stopColor="#1A1816" />
        </linearGradient>
        <linearGradient id="alum" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3A3834" />
          <stop offset="18%" stopColor="#8A8680" />
          <stop offset="38%" stopColor="#D8D4CC" />
          <stop offset="52%" stopColor="#F2EDE4" />
          <stop offset="62%" stopColor="#B8B3AA" />
          <stop offset="78%" stopColor="#5C5954" />
          <stop offset="100%" stopColor="#2A2825" />
        </linearGradient>
        <linearGradient id="edgeHot" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E8D7B8" stopOpacity="0" />
          <stop offset="35%" stopColor="#F5E6C8" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#FFF8EC" stopOpacity="1" />
          <stop offset="70%" stopColor="#E8D7B8" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#B8956A" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="beam" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#E8D7B8" stopOpacity="0" />
          <stop offset="40%" stopColor="#E8D7B8" stopOpacity="0.09" />
          <stop offset="50%" stopColor="#F5E6C8" stopOpacity="0.16" />
          <stop offset="60%" stopColor="#E8D7B8" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#E8D7B8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8D7B8" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#E8D7B8" stopOpacity="0" />
        </linearGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id="softer" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
      </defs>
      <rect width="800" height="920" fill="url(#bgfade)" />
      <polygon points="420,-40 560,-40 280,960 120,960" fill="url(#beam)" />
      <ellipse cx="430" cy="430" rx="90" ry="220" fill="#E8D7B8" opacity="0.12" filter="url(#softer)" transform="rotate(-18 430 430)" />
      <g transform="translate(400 460) rotate(-18)">
        <path d="M-40 -260 L70 -260 L95 260 L-15 260 Z" fill="#1C1B19" />
        <path d="M-55 -270 L55 -270 L80 270 L-30 270 Z" fill="url(#alum)" />
        <path d="M50 -268 L58 -268 L83 268 L75 268 Z" fill="url(#edgeHot)" />
        <path d="M53 -250 L56 -250 L80 250 L77 250 Z" fill="#FFFCF5" opacity="0.85" />
        <g opacity="0.08" stroke="#0A0A09" strokeWidth="0.6">
          <line x1="-40" y1="-180" x2="48" y2="-180" />
          <line x1="-36" y1="-100" x2="52" y2="-100" />
          <line x1="-32" y1="-20" x2="56" y2="-20" />
          <line x1="-28" y1="60" x2="60" y2="60" />
          <line x1="-24" y1="140" x2="64" y2="140" />
          <line x1="-20" y1="210" x2="68" y2="210" />
        </g>
      </g>
      <ellipse cx="455" cy="780" rx="160" ry="28" fill="url(#floor)" filter="url(#soft)" />
      <circle cx="620" cy="180" r="3" fill="#E8D7B8" opacity="0.7" />
    </svg>
  );
}

export function ArticleFigureSvg() {
  return (
    <svg viewBox="0 0 900 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="铝边缘上的一道侧光">
      <defs>
        <linearGradient id="abg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0A0A09" />
          <stop offset="100%" stopColor="#161412" />
        </linearGradient>
        <linearGradient id="aalum" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2E2C29" />
          <stop offset="30%" stopColor="#9A968E" />
          <stop offset="48%" stopColor="#F0EBE2" />
          <stop offset="55%" stopColor="#FFF9F0" />
          <stop offset="65%" stopColor="#B0AAA2" />
          <stop offset="100%" stopColor="#3A3733" />
        </linearGradient>
        <linearGradient id="abeam" x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#E8D7B8" stopOpacity="0" />
          <stop offset="45%" stopColor="#E8D7B8" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#E8D7B8" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="900" height="420" fill="url(#abg)" />
      <polygon points="480,0 560,0 420,420 340,420" fill="url(#abeam)" />
      <g transform="translate(450 210) rotate(-8)">
        <rect x="-320" y="-24" width="640" height="48" rx="2" fill="url(#aalum)" />
        <rect x="-318" y="-8" width="636" height="2" fill="#FFFCF5" opacity="0.55" />
        <rect x="280" y="-24" width="8" height="48" fill="#E8D7B8" opacity="0.9" />
      </g>
      <circle cx="780" cy="80" r="2.5" fill="#E8D7B8" opacity="0.65" />
    </svg>
  );
}
