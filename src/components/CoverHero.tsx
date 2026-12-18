"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";

export function CoverHero({
  leadSlug,
  totalPosts,
}: {
  leadSlug: string;
  totalPosts: number;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [angle, setAngle] = useState(24);
  const [coord, setCoord] = useState({ x: 0.5, y: 0.5 });
  const raf = useRef<number | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    if (raf.current) cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      setTilt({ x: px - 0.5, y: py - 0.5 });
      setCoord({ x: px, y: py });
      setAngle(Math.round((18 + (px - 0.5) * 12) * 10) / 10);
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setCoord({ x: 0.62, y: 0.48 });
    setAngle(24);
  };

  useEffect(() => () => {
    if (raf.current) cancelAnimationFrame(raf.current);
  }, []);

  const beamShiftX = tilt.x * 34;
  const slabShiftX = tilt.x * 14;
  const slabShiftY = tilt.y * 10;
  const rotDelta = tilt.x * 1.6;
  const sheenX = 18 + coord.x * 64;

  return (
    <section className="cover" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <div className="cover-atmosphere" aria-hidden="true" />

      {/* Architectural optical coordinate grid */}
      <svg className="cover-grid" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="cover-grid-pattern" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M 56 0 L 0 0 0 56" fill="none" stroke="#E8D7B8" strokeWidth="0.6" />
          </pattern>
          <radialGradient id="cover-grid-fade" cx="62%" cy="48%" r="72%">
            <stop offset="0%" stopColor="#fff" stopOpacity="1" />
            <stop offset="62%" stopColor="#fff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <mask id="cover-grid-mask">
            <rect width="100%" height="100%" fill="url(#cover-grid-fade)" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#cover-grid-pattern)" mask="url(#cover-grid-mask)" opacity="0.05" />
        <g stroke="#E8D7B8" strokeOpacity="0.34" strokeWidth="0.8" fill="none">
          <path d="M 28 84 h 18 M 37 75 v 18" />
          <path d="M 28 0 h 0" />
        </g>
        <g stroke="#E8D7B8" strokeOpacity="0.3" strokeWidth="0.8">
          <path d="M 60 96 h 16 M 68 88 v 16" />
        </g>
      </svg>

      <svg className="cover-grain" aria-hidden="true">
        <filter id="sidelight-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#sidelight-grain)" />
      </svg>

      <span className="cover-reticle cover-reticle-tr" aria-hidden="true" />
      <span className="cover-reticle cover-reticle-br" aria-hidden="true" />
      <span className="cover-reticle cover-reticle-bl" aria-hidden="true" />

      <div className="cover-copy">
        <div className="cover-masthead">
          <span>VOL. 01 · INDEPENDENT APPLE JOURNAL · BY {SITE.author}</span>
          <span className="cover-masthead-rule" />
          <span>{String(totalPosts).padStart(2, "0")} ESSAYS</span>
        </div>

        <div className="cover-bottom">
          <div className="cover-kicker">
            <span className="status-dot" aria-hidden="true" />
            OPTICAL INDEX · {String(totalPosts).padStart(2, "0")} ESSAYS · 05 CHANNELS
          </div>
          <div className="cover-titles">
            <h1 className="cover-zh">侧光</h1>
            <div className="cover-en">
              SIDE<em>LIGHT</em>
            </div>
          </div>
          <p className="cover-deck">{SITE.tagline}</p>
          <div className="cover-actions">
            <Link href={`/articles/${leadSlug}`} className="cover-glass-btn is-primary">
              <span>Read the lead</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/archive" className="cover-glass-btn">
              <span>All {totalPosts} Notes</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="cover-art">
        <svg viewBox="0 0 800 920" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="alum-v3" x1="0" y1="0" x2="0.15" y2="1">
              <stop offset="0%" stopColor="#2A2926" />
              <stop offset="16%" stopColor="#76736D" />
              <stop offset="36%" stopColor="#D4D0C8" />
              <stop offset="50%" stopColor="#F4F1EA" />
              <stop offset="60%" stopColor="#B2AEA6" />
              <stop offset="78%" stopColor="#54514C" />
              <stop offset="100%" stopColor="#201F1C" />
            </linearGradient>
            <linearGradient id="prism-edge-v3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E8D7B8" stopOpacity="0.15" />
              <stop offset="22%" stopColor="#F6E7C9" stopOpacity="0.95" />
              <stop offset="40%" stopColor="#FFFDF7" stopOpacity="1" />
              <stop offset="56%" stopColor="#DCEBFA" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#A6D6FF" stopOpacity="0.62" />
              <stop offset="86%" stopColor="#E8D7B8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#B8956A" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="beam-v3" x1="0.2" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#E8D7B8" stopOpacity="0" />
              <stop offset="36%" stopColor="#E8D7B8" stopOpacity="0.09" />
              <stop offset="50%" stopColor="#F3EAD6" stopOpacity="0.19" />
              <stop offset="58%" stopColor="#C7DEF2" stopOpacity="0.07" />
              <stop offset="100%" stopColor="#E8D7B8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="floor-v3" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E8D7B8" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#E8D7B8" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="specular-v3" cx={`${sheenX}%`} cy="42%" r="34%">
              <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.55" />
              <stop offset="45%" stopColor="#E8D7B8" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#E8D7B8" stopOpacity="0" />
            </radialGradient>
            <filter id="soft-v3" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="9" />
            </filter>
            <filter id="softer-v3" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="28" />
            </filter>
          </defs>

          {/* Optical calibration rings behind the monolith */}
          <g className="cover-rings" fill="none" stroke="#E8D7B8">
            <circle cx="418" cy="452" r="318" strokeOpacity="0.07" strokeWidth="1" />
            <circle cx="418" cy="452" r="252" strokeOpacity="0.09" strokeWidth="1" strokeDasharray="2 7" />
            <circle cx="418" cy="452" r="190" strokeOpacity="0.06" strokeWidth="1" />
            <g strokeOpacity="0.28" strokeWidth="1">
              {Array.from({ length: 36 }).map((_, i) => {
                const a = (i * 10 * Math.PI) / 180;
                const r1 = i % 3 === 0 ? 306 : 312;
                const x1 = 418 + Math.cos(a) * r1;
                const y1 = 452 + Math.sin(a) * r1;
                const x2 = 418 + Math.cos(a) * 318;
                const y2 = 452 + Math.sin(a) * 318;
                return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} />;
              })}
            </g>
          </g>

          <g style={{ transform: `translateX(${beamShiftX}px)`, transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)" }}>
            <polygon points="410,-40 575,-40 265,960 95,960" fill="url(#beam-v3)" />
            <ellipse cx="432" cy="435" rx="108" ry="246" fill="#E8D7B8" opacity="0.13" filter="url(#softer-v3)" transform="rotate(-18 432 435)" />
            <ellipse cx="470" cy="500" rx="70" ry="180" fill="#A6D6FF" opacity="0.035" filter="url(#softer-v3)" transform="rotate(-18 470 500)" />
          </g>

          <g
            style={{
              transform: `translate(${slabShiftX}px, ${slabShiftY}px)`,
              transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <g transform={`translate(405 455) rotate(${-18 + rotDelta})`} style={{ transition: "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)" }}>
              <path d="M-40 -264 L72 -264 L98 264 L-14 264 Z" fill="#151412" />
              <path d="M-56 -274 L56 -274 L82 274 L-30 274 Z" fill="url(#alum-v3)" />
              <path d="M-56 -274 L56 -274 L82 274 L-30 274 Z" fill="url(#specular-v3)" className="cover-specular" />
              {/* Prismatic bevel: champagne → ice-cyan whisper */}
              <path d="M51 -272 L60 -272 L86 272 L77 272 Z" fill="url(#prism-edge-v3)" className="cover-edge-sheen" />
              <path d="M54 -255 L56.4 -255 L81.4 255 L79 255 Z" fill="#FFFDF8" opacity="0.94" />
              <path d="M-56 -274 L-53 -274 L-27 274 L-30 274 Z" fill="#DCEBFA" opacity="0.16" />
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

          <ellipse cx="458" cy="785" rx="168" ry="26" fill="url(#floor-v3)" filter="url(#soft-v3)" />
          <circle cx="630" cy="176" r="2.6" fill="#DCEBFA" opacity="0.7" />
        </svg>

        <div className="cover-telemetry" aria-hidden="true">
          <span>θ {angle.toFixed(1)}°</span>
          <span className="cover-telemetry-sep" />
          <span>
            X {coord.x.toFixed(3)} · Y {coord.y.toFixed(3)}
          </span>
        </div>

        <a href="#lead-feature" className="cover-scroll-cue" aria-label="向下滚动阅读">
          <span>SCROLL</span>
          <span className="scroll-arrow">↓</span>
        </a>
      </div>
    </section>
  );
}
