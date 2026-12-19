import type { Locale } from "../locales";
import { zhCN, type Messages } from "./zh-CN";
import { zh_HK } from "./zh-HK";
import { zh_TW } from "./zh-TW";
import { en } from "./en";
import { es } from "./es";
import { ja } from "./ja";
import { de } from "./de";
import { it } from "./it";
import { fr } from "./fr";
import { ko } from "./ko";
import { pt } from "./pt";
import { ru } from "./ru";
import { ar } from "./ar";

export type { Messages };

export const MESSAGES: Record<Locale, Messages> = {
  "zh-CN": zhCN,
  "zh-HK": zh_HK,
  "zh-TW": zh_TW,
  "en": en,
  "es": es,
  "ja": ja,
  "de": de,
  "it": it,
  "fr": fr,
  "ko": ko,
  "pt": pt,
  "ru": ru,
  "ar": ar,
};
