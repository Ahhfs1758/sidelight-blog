import type { Metadata } from "next";
import { DEFAULT_LOCALE, LOCALES, isLocale, type Locale } from "./locales";
import { SITE } from "@/lib/site";

export const LOCALE_COOKIE = "urushi-life-locale";

/** Prefix an internal path with the given locale: localePath("en", "/") -> "/en", localePath("en", "/masters") -> "/en/masters". */
export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith("/") ? path : "/" + path;
  if (clean === "/") return "/" + locale;
  // Avoid double-prefixing if path already starts with a valid locale segment
  const seg = clean.split("/")[1];
  if (isLocale(seg)) return clean;
  return "/" + locale + clean;
}

/** Strip a leading /[locale] segment from a pathname: "/en/masters" -> "/masters", "/zh-CN" -> "/". */
export function stripLocale(pathname: string): string {
  const parts = pathname.split("/");
  if (isLocale(parts[1])) {
    const rest = "/" + parts.slice(2).join("/");
    return rest === "/" ? "/" : rest.replace(/\/+$/, "");
  }
  return pathname || "/";
}

/** Build canonical + 13-locale hreflang alternates (+ x-default) for Next.js Metadata. */
export function buildAlternates(locale: Locale, routePath: string = "/"): NonNullable<Metadata["alternates"]> {
  const base = SITE.url.replace(/\/$/, "");
  const suffix = routePath === "/" ? "" : routePath.startsWith("/") ? routePath : "/" + routePath;
  const languages: Record<string, string> = {};
  for (const l of LOCALES) {
    languages[l.code] = `${base}/${l.code}${suffix}`;
  }
  languages["x-default"] = `${base}/${DEFAULT_LOCALE}${suffix}`;
  return {
    canonical: `${base}/${locale}${suffix}`,
    languages,
    types: {
      "application/rss+xml": `${base}/rss.xml`,
    },
  };
}
