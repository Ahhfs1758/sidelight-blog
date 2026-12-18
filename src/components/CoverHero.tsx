"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE } from "@/lib/site";

export function CoverHero({
  leadSlug,
  totalPosts,
}: {
  leadSlug: string;
  totalPosts: number;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx, y: ny });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const beamShiftX = Math.round(tilt.x * 26);
  const slabShiftX = Math.round(tilt.x * 10);
  const slabShiftY = Math.round(tilt.y * 8);

  return (
    <section
      className="cover"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Continuous full-bleed ambient glow + subtle darkroom film grain */}
      <div className="cover-atmosphere" aria-hidden="true" />
      <svg className="cover-grain" aria-hidden="true">
        <filter id="sidelight-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#sidelight-grain)" />
      </svg>

      <div className="cover-copy">
        <div className="cover-masthead">
          <span>VOL. 01 · INDEPENDENT APPLE JOURNAL · BY {SITE.author}</span>
          <span className="cover-masthead-rule" />
          <span>{String(totalPosts).padStart(2, "0")} ESSAYS</span>
        </div>

        <div className="cover-bottom">
          <div className="cover-kicker">APPLE ECOSYSTEM · FIELD NOTES</div>
          <div className="cover-titles">
            <h1 className="cover-zh">侧光</h1>
            <div className="cover-en">
              SIDE<em>LIGHT</em>
            </div>
          </div>
          <p className="cover-deck">{SITE.tagline}</p>
          <div className="cover-actions">
            <Link href={`/articles/${leadSlug}`} className="cover-cta">
              Read the lead →
            </Link>
            <Link href="/archive" className="cover-cta cover-cta-muted">
              All {totalPosts} Notes
            </Link>
          </div>
        </div>
      </div>

      <div className="cover-art">
        <svg viewBox="0 0 800 920" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="alum-v2" x1="0" y1="0" x2="0.15" y2="1">
              <stop offset="0%" stopColor="#2F2D29" />
              <stop offset="16%" stopColor="#7E7A73" />
              <stop offset="36%" stopColor="#D8D3CA" />
              <stop offset="50%" stopColor="#F6F1E8" />
              <stop offset="60%" stopColor="#B8B2A8" />
              <stop offset="78%" stopColor="#585550" />
              <stop offset="100%" stopColor="#23211E" />
            </linearGradient>
            <linearGradient id="edgeHot-v2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#E8D7B8" stopOpacity="0" />
              <stop offset="30%" stopColor="#F5E6C8" stopOpacity="0.95" />
              <stop offset="52%" stopColor="#FFFBF2" stopOpacity="1" />
              <stop offset="72%" stopColor="#E8D7B8" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#B8956A" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="beam-v2" x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#E8D7B8" stopOpacity="0" />
              <stop offset="38%" stopColor="#E8D7B8" stopOpacity="0.08" />
              <stop offset="50%" stopColor="#F7E9CE" stopOpacity="0.18" />
              <stop offset="62%" stopColor="#E8D7B8" stopOpacity="0.07" />
              <stop offset="100%" stopColor="#E8D7B8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="floor-v2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E8D7B8" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#E8D7B8" stopOpacity="0" />
            </linearGradient>
            <filter id="soft-v2" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
            <filter id="softer-v2" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="28" />
            </filter>
          </defs>

          {/* Grazing ambient beam with gentle parallax */}
          <g style={{ transform: `translateX(${beamShiftX}px)`, transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)" }}>
            <polygon points="410,-40 570,-40 270,960 105,960" fill="url(#beam-v2)" />
            <ellipse cx="430" cy="435" rx="105" ry="240" fill="#E8D7B8" opacity="0.13" filter="url(#softer-v2)" transform="rotate(-18 430 435)" />
          </g>

          {/* Main chamfered aluminum slab */}
          <g style={{ transform: `translate(${slabShiftX}px, ${slabShiftY}px)`, transition: "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)" }}>
            <g transform="translate(405 455) rotate(-18)">
              {/* Shadow underside */}
              <path d="M-40 -264 L72 -264 L98 264 L-14 264 Z" fill="#171614" />
              {/* Primary anodized face */}
              <path d="M-56 -274 L56 -274 L82 274 L-30 274 Z" fill="url(#alum-v2)" />
              {/* Chamfer specular edge */}
              <path d="M51 -272 L59 -272 L85 272 L77 272 Z" fill="url(#edgeHot-v2)" className="cover-edge-sheen" />
              {/* Razor catch-light */}
              <path d="M54 -255 L56.5 -255 L81.5 255 L79 255 Z" fill="#FFFDF8" opacity="0.92" />
              {/* Subtle left bevel rim */}
              <path d="M-56 -274 L-53 -274 L-27 274 L-30 274 Z" fill="#FFF8EB" opacity="0.18" />
              {/* Micro brushed lines */}
              <g opacity="0.09" stroke="#0A0A09" strokeWidth="0.6">
                <line x1="-42" y1="-210" x2="48" y2="-210" />
                <line x1="-38" y1="-130" x2="52" y2="-130" />
                <line x1="-34" y1="-50" x2="56" y2="-50" />
                <line x1="-30" y1="30" x2="60" y2="30" />
                <line x1="-26" y1="110" x2="64" y2="110" />
                <line x1="-22" y1="190" x2="68" y2="190" />
              </g>
            </g>
          </g>

          {/* Soft floor reflection */}
          <ellipse cx="458" cy="785" rx="168" ry="26" fill="url(#floor-v2)" filter="url(#soft-v2)" />
          {/* Precision registration dot */}
          <circle cx="630" cy="176" r="2.8" fill="#E8D7B8" opacity="0.72" />
        </svg>

        <a href="#lead-feature" className="cover-scroll-cue" aria-label="向下滚动阅读">
          <span>SCROLL</span>
          <span className="scroll-arrow">↓</span>
        </a>
      </div>
    </section>
  );
}
