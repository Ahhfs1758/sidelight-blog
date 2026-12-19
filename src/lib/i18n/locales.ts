export const LOCALE_CODES = [
  "zh-CN",
  "zh-HK",
  "zh-TW",
  "en",
  "es",
  "ja",
  "de",
  "it",
  "fr",
  "ko",
  "pt",
  "ru",
  "ar",
] as const;

export type Locale = (typeof LOCALE_CODES)[number];

export interface LocaleMeta {
  code: Locale;
  nativeName: string;
  shortLabel: string;
  dir: "ltr" | "rtl";
  htmlLang: string;
}

export const LOCALES: LocaleMeta[] = [
  { code: "zh-CN", nativeName: "简体中文", shortLabel: "简", dir: "ltr", htmlLang: "zh-Hans" },
  { code: "zh-HK", nativeName: "繁體中文（香港）", shortLabel: "繁·港", dir: "ltr", htmlLang: "zh-Hant-HK" },
  { code: "zh-TW", nativeName: "繁體中文（台灣）", shortLabel: "繁·台", dir: "ltr", htmlLang: "zh-Hant-TW" },
  { code: "en", nativeName: "English", shortLabel: "EN", dir: "ltr", htmlLang: "en" },
  { code: "es", nativeName: "Español", shortLabel: "ES", dir: "ltr", htmlLang: "es" },
  { code: "ja", nativeName: "日本語", shortLabel: "日本語", dir: "ltr", htmlLang: "ja" },
  { code: "de", nativeName: "Deutsch", shortLabel: "DE", dir: "ltr", htmlLang: "de" },
  { code: "it", nativeName: "Italiano", shortLabel: "IT", dir: "ltr", htmlLang: "it" },
  { code: "fr", nativeName: "Français", shortLabel: "FR", dir: "ltr", htmlLang: "fr" },
  { code: "ko", nativeName: "한국어", shortLabel: "한국어", dir: "ltr", htmlLang: "ko" },
  { code: "pt", nativeName: "Português", shortLabel: "PT", dir: "ltr", htmlLang: "pt" },
  { code: "ru", nativeName: "Русский", shortLabel: "RU", dir: "ltr", htmlLang: "ru" },
  { code: "ar", nativeName: "العربية", shortLabel: "العربية", dir: "rtl", htmlLang: "ar" },
];

export const DEFAULT_LOCALE: Locale = "zh-CN";
export const LOCALE_STORAGE_KEY = "urushi-life-locale";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALE_CODES as readonly string[]).includes(value);
}

export function getLocaleMeta(code: Locale): LocaleMeta {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0];
}

/** Map a BCP-47 browser language tag onto one of the 13 supported locales. */
export function matchBrowserLanguage(tag: string | undefined | null): Locale | null {
  if (!tag) return null;
  const t = tag.toLowerCase();
  if (t.startsWith("zh")) {
    if (t.includes("hk") || t.includes("mo")) return "zh-HK";
    if (t.includes("tw") || t.includes("hant")) return "zh-TW";
    return "zh-CN";
  }
  const base = t.split("-")[0];
  const map: Record<string, Locale> = {
    en: "en",
    es: "es",
    ja: "ja",
    de: "de",
    it: "it",
    fr: "fr",
    ko: "ko",
    pt: "pt",
    ru: "ru",
    ar: "ar",
  };
  return map[base] ?? "en";
}

export function isChineseLocale(locale: Locale): boolean {
  return locale === "zh-CN" || locale === "zh-HK" || locale === "zh-TW";
}
