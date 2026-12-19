"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "./LocaleProvider";

export interface LightboxSlide {
  src: string;
  caption: string;
  code?: string;
}

export function PlateLightbox({
  src,
  caption,
  code,
  gallery,
  initialIndex = 0,
  children,
}: {
  src: string;
  caption: string;
  code?: string;
  gallery?: LightboxSlide[];
  initialIndex?: number;
  children: React.ReactNode;
}) {
  const { messages, dir } = useLocale();
  const lb = messages.lightbox;
  const slides: LightboxSlide[] =
    gallery && gallery.length > 0 ? gallery : [{ src, caption, code }];
  const safeInitial = Math.max(0, Math.min(initialIndex, slides.length - 1));

  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(safeInitial);
  const [zoomed, setZoomed] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const hasMulti = slides.length > 1;
  const current = slides[index] ?? slides[0];

  const openModal = useCallback(() => {
    setIndex(safeInitial);
    setZoomed(false);
    setOpen(true);
  }, [safeInitial]);

  const close = useCallback(() => {
    setOpen(false);
    setZoomed(false);
    window.setTimeout(() => triggerRef.current?.focus({ preventScroll: true }), 0);
  }, []);

  const prev = useCallback(() => {
    setZoomed(false);
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const next = useCallback(() => {
    setZoomed(false);
    setIndex((i) => (i + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (hasMulti && e.key === "ArrowLeft") {
        e.preventDefault();
        if (dir === "rtl") next();
        else prev();
      } else if (hasMulti && e.key === "ArrowRight") {
        e.preventDefault();
        if (dir === "rtl") prev();
        else next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, hasMulti, prev, next, dir]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="plate-lightbox-trigger"
        onClick={openModal}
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
          aria-label={current.caption}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="lightbox-bar">
            <span className="lightbox-code">
              {current.code ?? lb.darkroom} · {lb.darkroom}
            </span>
            <div className="lightbox-actions">
              {hasMulti && (
                <span className="lightbox-counter" aria-live="polite">
                  {index + 1} / {slides.length}
                </span>
              )}
              <button type="button" className="lightbox-btn" onClick={() => setZoomed((z) => !z)}>
                {zoomed ? lb.reset : lb.zoom}
              </button>
              <button ref={closeRef} type="button" className="lightbox-btn" onClick={close} aria-label={lb.closeAria}>
                {lb.close}
              </button>
            </div>
          </div>

          {hasMulti && (
            <>
              <button
                type="button"
                className="lightbox-nav is-prev"
                onClick={prev}
                aria-label="Previous plate"
              >
                {dir === "rtl" ? "›" : "‹"}
              </button>
              <button
                type="button"
                className="lightbox-nav is-next"
                onClick={next}
                aria-label="Next plate"
              >
                {dir === "rtl" ? "‹" : "›"}
              </button>
            </>
          )}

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
                <img src={current.src} alt={current.caption} onClick={() => setZoomed((z) => !z)} />
              </div>
              <figcaption className="lightbox-caption">
                {current.code && <span>{current.code}</span>}
                {current.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      )}
    </>
  );
}
