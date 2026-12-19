import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, isLocale } from "@/lib/i18n/locales";
import { LOCALE_COOKIE } from "@/lib/i18n/routing";

const STATIC_PREFIXES = [
  "/_next",
  "/api",
  "/images",
  "/fonts",
  "/downloads",
  "/opengraph-image",
];

const STATIC_EXACT = new Set([
  "/rss.xml",
  "/sitemap.xml",
  "/robots.txt",
  "/icon.svg",
  "/apple-icon.png",
  "/favicon.ico",
]);

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (
    STATIC_EXACT.has(pathname) ||
    STATIC_PREFIXES.some((p) => pathname.startsWith(p)) ||
    /\.[a-zA-Z0-9]{2,6}$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  const firstSeg = pathname.split("/")[1];
  const langParam = searchParams.get("lang");

  if (isLocale(firstSeg)) {
    // If legacy ?lang=<other> query param is present, redirect to that locale's path
    if (isLocale(langParam) && langParam !== firstSeg) {
      const rest = pathname.slice(1 + firstSeg.length) || "";
      const url = request.nextUrl.clone();
      url.pathname = "/" + langParam + rest;
      url.searchParams.delete("lang");
      const res = NextResponse.redirect(url, 307);
      res.cookies.set(LOCALE_COOKIE, langParam, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
      return res;
    }
    const res = NextResponse.next();
    if (request.cookies.get(LOCALE_COOKIE)?.value !== firstSeg) {
      res.cookies.set(LOCALE_COOKIE, firstSeg, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    }
    return res;
  }

  // Root "/" or legacy unprefixed path ("/masters", "/articles/...", etc.)
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const targetLocale = isLocale(langParam)
    ? langParam
    : isLocale(cookieLocale)
    ? cookieLocale
    : DEFAULT_LOCALE;

  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? "/" + targetLocale : "/" + targetLocale + pathname;
  url.searchParams.delete("lang");
  const res = NextResponse.redirect(url, 307);
  res.cookies.set(LOCALE_COOKIE, targetLocale, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
