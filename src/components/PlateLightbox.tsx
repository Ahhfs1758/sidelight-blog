"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "./LocaleProvider";

export function PlateLightbox({
  src,
  caption,
  code,
  children,
}: {
  src: string;
  caption: string;
  code?: string;
  children: React.ReactNode;
}) {
  const { messages } = useLocale();
  const lb = messages.lightbox;
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setZoomed(false);
    window.setTimeout(() => triggerRef.current?.focus({ preventScroll: true }), 0);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="plate-lightbox-trigger"
        onClick={() => setOpen(true)}
        aria-label={lb.openAria}
      >
        {children}
        <span className="plate-lightbox-hint" aria-hidden="true">
          {lb.hint}
        </span>
      </button>

      {open && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={caption}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="lightbox-bar">
            <span className="lightbox-code">{code ?? lb.darkroom} · {lb.darkroom}</span>
            <div className="lightbox-actions">
              <button type="button" className="lightbox-btn" onClick={() => setZoomed((z) => !z)}>
                {zoomed ? lb.reset : lb.zoom}
              </button>
              <button ref={closeRef} type="button" className="lightbox-btn" onClick={close} aria-label={lb.closeAria}>
                {lb.close}
              </button>
            </div>
          </div>
          <div
            className="lightbox-stage"
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <figure className={`lightbox-figure ${zoomed ? "is-zoomed" : ""}`}>
              <div className="lightbox-frame">
                <span className="lb-corner tl" aria-hidden="true" />
                <span className="lb-corner tr" aria-hidden="true" />
                <span className="lb-corner bl" aria-hidden="true" />
                <span className="lb-corner br" aria-hidden="true" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={caption} onClick={() => setZoomed((z) => !z)} />
              </div>
              <figcaption className="lightbox-caption">
                {code && <span>{code}</span>}
                {caption}
              </figcaption>
            </figure>
          </div>
        </div>
      )}
    </>
  );
}
