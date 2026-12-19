"use client";

import { createContext, useCallback, useContext, useEffect, useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  getLocaleMeta,
  type Locale,
} from "@/lib/i18n/locales";
import { LOCALE_COOKIE, localePath, stripLocale } from "@/lib/i18n/routing";
import { MESSAGES, type Messages } from "@/lib/i18n/messages";

interface LocaleContextValue {
  locale: Locale;
  messages: Messages;
  dir: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  /** Prefix an internal path with the active locale. */
  href: (path: string) => string;
  /** Fill {placeholders} in a message template. */
  fmt: (template: string, vars?: Record<string, string | number>) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

function applyDocumentLocale(locale: Locale) {
  const meta = getLocaleMeta(locale);
  const root = document.documentElement;
  root.lang = meta.htmlLang;
  root.dir = meta.dir;
  root.setAttribute("data-locale", locale);
}

export function LocaleProvider({
  initialLocale = DEFAULT_LOCALE,
  children,
}: {
  initialLocale?: Locale;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname() || "/";
  const locale = initialLocale;

  useEffect(() => {
    applyDocumentLocale(locale);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
      document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
    } catch {
      /* ignore */
    }
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      applyDocumentLocale(next);
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
        document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
      } catch {
        /* ignore */
      }
      const rest = stripLocale(pathname);
      const search = typeof window !== "undefined" ? window.location.search : "";
      const hash = typeof window !== "undefined" ? window.location.hash : "";
      // Remove any legacy ?lang= param when switching via path
      const sp = new URLSearchParams(search);
      sp.delete("lang");
      const qs = sp.toString();
      const target = localePath(next, rest) + (qs ? "?" + qs : "") + hash;
      router.push(target);
    },
    [locale, pathname, router]
  );

  const href = useCallback((path: string) => localePath(locale, path), [locale]);

  const fmt = useCallback((template: string, vars?: Record<string, string | number>) => {
    if (!vars) return template;
    return template.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
  }, []);

  const value = useMemo<LocaleContextValue>(() => {
    const meta = getLocaleMeta(locale);
    return {
      locale,
      messages: MESSAGES[locale],
      dir: meta.dir,
      setLocale,
      href,
      fmt,
    };
  }, [locale, setLocale, href, fmt]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
