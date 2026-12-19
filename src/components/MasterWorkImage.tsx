"use client";

import { useState } from "react";
import { useLocale } from "./LocaleProvider";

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
  const { messages } = useLocale();
  const t = messages.masters;
  const [failed, setFailed] = useState(false);

  return (
    <figure className="master-work-figure">
      {failed ? (
        <div className="master-work-fallback">
          <span>{t.imgFailed}</span>
          {sourcePage && (
            <a href={sourcePage} target="_blank" rel="noopener noreferrer">
              {t.imgViewSource}
            </a>
          )}
        </div>
      ) : (
        <a href={sourcePage ?? src} target="_blank" rel="noopener noreferrer" aria-label={alt + t.imgSourceAria}>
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
          {credit && <span>{t.imgCredit}{credit}</span>}
          {sourcePage && (
            <a href={sourcePage} target="_blank" rel="noopener noreferrer">
              {t.imgView}
            </a>
          )}
        </figcaption>
      )}
    </figure>
  );
}
