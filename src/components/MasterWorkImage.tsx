"use client";

import { useState } from "react";

export function MasterWorkImage({
  src,
  alt,
  credit,
  sourcePage,
}: {
  src: string;
  alt: string;
  credit?: string | null;
  sourcePage?: string | null;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="master-work-figure">
      {failed ? (
        <div className="master-work-fallback">
          <span>图版暂未能加载</span>
          {sourcePage && (
            <a href={sourcePage} target="_blank" rel="noopener noreferrer">
              前往来源页面查看 →
            </a>
          )}
        </div>
      ) : (
        <a href={sourcePage ?? src} target="_blank" rel="noopener noreferrer" aria-label={alt + "（来源页面）"}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
          />
        </a>
      )}
      {(credit || sourcePage) && (
        <figcaption>
          {credit && <span>图版来源：{credit}</span>}
          {sourcePage && (
            <a href={sourcePage} target="_blank" rel="noopener noreferrer">
              查看来源页面 ↗
            </a>
          )}
        </figcaption>
      )}
    </figure>
  );
}
