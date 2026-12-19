"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { LOCALES, getLocaleMeta } from "@/lib/i18n/locales";
import { useLocale } from "./LocaleProvider";

export function LanguageSwitcher({ variant = "header" }: { variant?: "header" | "drawer" }) {
  const { locale, setLocale, messages } = useLocale();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const current = getLocaleMeta(locale);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`lang-switcher ${variant === "drawer" ? "is-drawer" : ""}`}>
      <button
        ref={buttonRef}
        type="button"
        className="lang-btn"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={messages.lang.choose + ": " + current.nativeName}
        onClick={() => setOpen((o) => !o)}
      >
        <Globe size={13} aria-hidden="true" />
        <span className="lang-btn-code">{current.shortLabel}</span>
        <ChevronDown size={11} aria-hidden="true" className="lang-btn-caret" />
      </button>
      {open && (
        <div id={menuId} className="lang-menu" role="listbox" aria-label={messages.lang.label}>
          <div className="lang-menu-kicker">{messages.lang.label}</div>
          <div className="lang-menu-grid">
            {LOCALES.map((l) => {
              const active = l.code === locale;
              return (
                <button
                  key={l.code}
                  type="button"
                  role="option"
                  aria-selected={active}
                  lang={l.htmlLang}
                  dir={l.dir}
                  className={`lang-option ${active ? "is-active" : ""}`}
                  onClick={() => {
                    setLocale(l.code);
                    setOpen(false);
                    buttonRef.current?.focus();
                  }}
                >
                  <span className="lang-option-dot" aria-hidden="true" />
                  <span className="lang-option-name">{l.nativeName}</span>
                  {active && <Check size={12} aria-hidden="true" className="lang-option-check" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
