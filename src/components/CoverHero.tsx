"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/site";
import { useLocale } from "./LocaleProvider";

export function CoverHero({
  leadSlug,
  totalPosts,
}: {
  leadSlug: string;
  totalPosts: number;
}) {
  const { messages, fmt } = useLocale();
  const h = messages.home;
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
      <div
          className="cover-photo"
          style={{
            transform: `translate3d(${(tilt.x * 18).toFixed(2)}px, ${(tilt.y * 12).toFixed(2)}px, 0) scale(1.04)`,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/cover-hero.webp"
            alt={h.coverAlt}
            width={1280}
            height={720}
            fetchPriority="high"
            decoding="async"
          />
        </div>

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
          <span>{fmt(h.masthead, { author: SITE.author })}</span>
          <span className="cover-masthead-rule" />
          <span>{fmt(h.essays, { n: String(totalPosts).padStart(2, "0") })}</span>
        </div>

        <div className="cover-bottom">
          <div className="cover-kicker">
            <span className="status-dot" aria-hidden="true" />
            {fmt(h.kicker, { n: String(totalPosts).padStart(2, "0") })}
          </div>
          <div className="cover-titles">
            <h1 className="cover-zh">{h.brandZh}</h1>
            <div className="cover-en">
              URUSHI <em>LIFE</em>
            </div>
          </div>
          <p className="cover-deck">{messages.footer.tagline}</p>
          <div className="cover-actions">
            <Link href={`/articles/${leadSlug}`} className="cover-glass-btn is-primary">
              <span>{h.readLead}</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link href="/archive" className="cover-glass-btn">
              <span>{fmt(h.allNotes, { n: totalPosts })}</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="cover-art">
        <div className="cover-telemetry" aria-hidden="true">
          <span>θ {angle.toFixed(1)}°</span>
          <span className="cover-telemetry-sep" />
          <span>
            X {coord.x.toFixed(3)} · Y {coord.y.toFixed(3)}
          </span>
        </div>

        <a href="#lead-feature" className="cover-scroll-cue" aria-label={h.scrollAria}>
          <span>SCROLL</span>
          <span className="scroll-arrow">↓</span>
        </a>
      </div>
    </section>
  );
}
