import type { Locale } from "./locales";
import type { Messages } from "./messages";
import { POST_TEXT, type ForeignLocale } from "./content/posts.i18n";
import { CRAFT_TEXT, type CraftText } from "./content/craft.i18n";
import { MASTERS_TEXT } from "./content/masters.i18n";
import { HANT_HK } from "./content/hant.zh-HK";
import { HANT_TW } from "./content/hant.zh-TW";
import { TAG_TEXT, HEADING_TEXT } from "./content/tags-headings.i18n";

export type HantLocale = "zh-HK" | "zh-TW";

export function isForeignLocale(locale: Locale): locale is ForeignLocale {
  return locale !== "zh-CN" && locale !== "zh-HK" && locale !== "zh-TW";
}

function hant(locale: HantLocale) {
  return locale === "zh-HK" ? HANT_HK : HANT_TW;
}

export interface PostLike {
  slug: string;
  title: string;
  enTitle: string;
  subtitle: string;
  tags: string[];
  column: string;
  columnZh: string;
  columnEn: string;
}

export interface LocalizedPostText {
  /** Primary display title in the current locale. */
  title: string;
  /** Secondary line (original Chinese title for foreign locales, English title for Chinese locales). */
  secondary: string;
  subtitle: string;
  /** Curatorial abstract, only for non-Chinese locales. */
  abstract: string | null;
  tags: string[];
}

export function localizePost(post: PostLike, locale: Locale): LocalizedPostText {
  if (locale === "zh-HK" || locale === "zh-TW") {
    const p = (hant(locale).posts as Record<string, { title: string; subtitle: string; tags: readonly string[] }>)[post.slug];
    return {
      title: p?.title ?? post.title,
      secondary: post.enTitle,
      subtitle: p?.subtitle ?? post.subtitle,
      abstract: null,
      tags: p ? [...p.tags] : post.tags,
    };
  }
  if (isForeignLocale(locale)) {
    const p = POST_TEXT[locale][post.slug];
    return {
      title: p?.title ?? post.enTitle,
      secondary: post.title,
      subtitle: p?.subtitle ?? post.subtitle,
      abstract: p?.abstract ?? null,
      tags: post.tags,
    };
  }
  return { title: post.title, secondary: post.enTitle, subtitle: post.subtitle, abstract: null, tags: post.tags };
}

export function localizePostBody(
  slug: string,
  html: string,
  toc: { id: string; text: string; level: 2 | 3 }[],
  locale: Locale
): { html: string; toc: { id: string; text: string; level: 2 | 3 }[] } {
  if (locale === "zh-HK" || locale === "zh-TW") {
    const p = (hant(locale).posts as Record<string, { html: string; toc: readonly { id: string; text: string; level: number }[] }>)[slug];
    if (p) return { html: p.html, toc: p.toc.map((t) => ({ id: t.id, text: t.text, level: t.level === 3 ? 3 : 2 })) };
  }
  if (isForeignLocale(locale)) {
    const tr = (text: string) => HEADING_TEXT[text.trim()]?.[locale] ?? text;
    const outHtml = html.replace(/(<h([23])\b[^>]*>)([\s\S]*?)(<\/h\2>)/g, (_m, open: string, _lvl: string, inner: string, close: string) => {
      const plain = inner.replace(/<[^>]+>/g, "").trim();
      const t = HEADING_TEXT[plain]?.[locale];
      return t ? open + t + close : open + inner + close;
    });
    return { html: outHtml, toc: toc.map((t) => ({ ...t, text: tr(t.text) })) };
  }
  return { html, toc };
}

type ColumnKey = "lacquer" | "body" | "carving" | "inlay" | "connoisseur";
type TopicKey = "curing" | "luster" | "layers";

/** Localized column name. */
export function columnName(messages: Messages, id: string): string {
  const c = messages.columns[id as ColumnKey];
  return c ? c.zh : id;
}

/** Localized topic name. */
export function topicName(messages: Messages, id: string): string {
  const t = messages.topics[id as TopicKey];
  return t ? t.zh : id;
}

/** Convert article tags for Traditional locales (lookup by slug+index is unnecessary: tags are stored per post). */
export function localizeTags(slug: string, tags: string[], locale: Locale): string[] {
  if (locale === "zh-HK" || locale === "zh-TW") {
    const p = (hant(locale).posts as Record<string, { tags: readonly string[] }>)[slug];
    return p ? [...p.tags] : tags;
  }
  if (isForeignLocale(locale)) return tags.map((tag) => TAG_TEXT[tag]?.[locale] ?? tag);
  return tags;
}

export interface CraftLike extends CraftText {}

const ZH_CRAFT_DEFAULTS: Record<string, CraftText> = {
  lacquer: { craft: "大漆 · 髹涂与推光", curing: "24–28°C · 75–85% RH", process: "荫干固化 · 细炭水磨", stratum: "面漆层" },
  body: { craft: "胎骨 · 木胎与夹纻", curing: "20–26°C · 70–80% RH", process: "裱布披灰 · 逐层荫干", stratum: "胎骨与灰胎" },
  carving: { craft: "雕漆 · 堆漆与运刀", curing: "24–28°C · 75–85% RH", process: "数十至百余道堆漆 · 藏锋雕刻", stratum: "朱漆堆叠层" },
  inlay: { craft: "镶嵌 · 螺钿与金银", curing: "22–27°C · 75–85% RH", process: "平脱镶嵌 · 罩明磨显", stratum: "镶嵌与罩明层" },
  connoisseur: { craft: "器韵 · 观看与鉴赏", curing: "随器物而定", process: "斜光观察 · 器沿与断纹", stratum: "整体观看" },
};

const ZH_CRAFT_BY_SLUG: Record<string, Partial<CraftText>> = {
  "tuiguang-luster": { craft: "推光 · 罩明面漆", process: "2000–5000 目细炭与掌心推光", stratum: "L1 推光面漆" },
  "tapping-laccase": { craft: "割漆 · 漆酶固化", process: "漆酚氧化聚合 · 避干燥", stratum: "生漆原料" },
  "shadow-room-humidity": { craft: "荫房 · 温湿度控制", process: "逐道荫干 · 温湿平衡", stratum: "全层固化" },
  "dry-lacquer-ramie": { craft: "干漆夹纻 · 脱胎", process: "夏布夹纻 · 脱胎成形", stratum: "L5 夹纻胎骨" },
  "wood-core-linen": { craft: "木胎 · 挖旋与裱布", process: "挖旋木胎 · 裱布披灰防裂", stratum: "L5 木胎" },
  "tile-ash-antler": { craft: "灰胎 · 瓦灰与鹿角霜", process: "粗中细三道灰 · 180–800 目水磨", stratum: "L4 灰胎" },
  "cinnabar-hundred-coats": { craft: "剔红 · 朱漆堆叠", process: "百余道堆漆 · 运刀藏锋", stratum: "L2 朱漆雕漆层" },
  "tixi-cloud-strata": { craft: "剔犀 · 乌间朱线", process: "黑朱相间髹涂 · 斜刀断面", stratum: "L2 雕漆层" },
  "qiangjin-incised-gold": { craft: "戗金 · 填漆", process: "阴刻浅槽 · 填金填彩", stratum: "L2 纹饰层" },
  "thin-mother-of-pearl": { craft: "薄螺钿 · 镶嵌", process: "薄贝片嵌贴 · 磨显见色散", stratum: "L2 镶嵌层" },
  "pingtuo-gold-glaze": { craft: "平脱 · 描金罩明", process: "金银片平脱 · 透明漆罩明", stratum: "L2 镶嵌层" },
  "xipi-marbled-lacquer": { craft: "犀皮 · 起皱肌理", process: "色漆堆起皱纹 · 磨平揭晓", stratum: "L2 纹饰层" },
  "song-monochrome-rim": { craft: "宋式素漆 · 一色漆", process: "素面推光 · 器沿比例", stratum: "器形整体" },
  "craquelure-time-scale": { craft: "断纹 · 时间刻度", process: "蛇腹断 · 冰裂断 · 迎侧光细看", stratum: "漆膜老化" },
  "urushi-daily-vessel": { craft: "当代漆器 · 日常器物", process: "使用与养护 · 避烈日干燥", stratum: "整体器物" },
};

// OpenCC converters are generated server-side; for craft specs we precompute HK/TW below at module load
// using the same converted strings stored in HANT craft table (generated alongside posts).
const RH_ZH: Record<string, string> = { "zh-CN": "相对湿度 ", "zh-HK": "相對濕度 ", "zh-TW": "相對濕度 " };
function localizeRh(text: CraftText, locale: Locale): CraftText {
  const rh = RH_ZH[locale];
  if (!rh) return text;
  return { ...text, curing: text.curing.replace(/(\d+–\d+)% RH/g, rh + "$1%") };
}

export function localizeCraft(slug: string, column: string, locale: Locale, fallback: CraftText): CraftText {
  if (locale === "zh-CN") return localizeRh(fallback, locale);
  if (locale === "zh-HK" || locale === "zh-TW") {
    const table = HANT_CRAFT[locale];
    const base = { ...(table.defaults[column] ?? fallback), ...(table.bySlug[slug] ?? {}) };
    return localizeRh(base, locale);
  }
  const data = CRAFT_TEXT[locale];
  return { ...(data.defaults[column as keyof typeof data.defaults] ?? fallback), ...(data.bySlug[slug] ?? {}) };
}

// Filled by generated HK/TW craft conversions.
import { HANT_CRAFT } from "./content/craft.hant";
void ZH_CRAFT_DEFAULTS;
void ZH_CRAFT_BY_SLUG;

export interface MasterLike {
  slug: string;
  name: string;
  englishName: string;
  eraOrGeneration: string;
  regionOrAffiliation: string;
  craftFocus: string[];
  summary: string;
  biography: string;
}

export interface LocalizedMaster {
  /** Display name in current locale (romanization / transliteration for foreign locales). */
  name: string;
  /** Secondary name line: Chinese name for foreign locales, romanization for Chinese locales. */
  secondaryName: string;
  era: string;
  region: string;
  craftFocus: string[];
  summary: string;
  bio: string;
}

type HantMaster = {
  name: string; era: string; region: string; summary: string; bio: string; craftFocus: readonly string[];
  works: readonly { title: string; year: string | null; medium: string | null; dimensions: string | null; exhibitionOrCollection: string | null; note: string | null; sourceName: string; imageCredit: string | null }[];
  sources: readonly string[];
};

export function localizeMaster(m: MasterLike, locale: Locale): LocalizedMaster {
  if (locale === "zh-HK" || locale === "zh-TW") {
    const h = (hant(locale).masters as Record<string, HantMaster>)[m.slug];
    return {
      name: h?.name ?? m.name,
      secondaryName: m.englishName,
      era: h?.era ?? m.eraOrGeneration,
      region: h?.region ?? m.regionOrAffiliation,
      craftFocus: h ? [...h.craftFocus] : m.craftFocus,
      summary: h?.summary ?? m.summary,
      bio: h?.bio ?? m.biography,
    };
  }
  if (isForeignLocale(locale)) {
    const t = MASTERS_TEXT[locale];
    const h = t.masters[m.slug];
    return {
      name: h?.name ?? m.englishName,
      secondaryName: m.name,
      era: h?.era ?? m.eraOrGeneration,
      region: h?.region ?? m.regionOrAffiliation,
      craftFocus: m.craftFocus.map((tag) => t.tags[tag] ?? tag),
      summary: h?.summary ?? m.summary,
      bio: h?.bio ?? m.biography,
    };
  }
  return {
    name: m.name,
    secondaryName: m.englishName,
    era: m.eraOrGeneration,
    region: m.regionOrAffiliation,
    craftFocus: m.craftFocus,
    summary: m.summary,
    bio: m.biography,
  };
}

export function localizeCraftTag(tag: string, locale: Locale): string {
  if (locale === "zh-HK" || locale === "zh-TW") {
    // Tags are converted through the master entries; fall back to scanning.
    const masters = hant(locale).masters as Record<string, HantMaster>;
    return TAG_HANT[locale][tag] ?? (Object.keys(masters).length ? tag : tag);
  }
  if (isForeignLocale(locale)) return MASTERS_TEXT[locale].tags[tag] ?? tag;
  return tag;
}

export interface WorkLike {
  title: string;
  year: string | null;
  medium: string | null;
  dimensions: string | null;
  exhibitionOrCollection: string | null;
  note: string | null;
  sourceName: string;
  imageCredit: string | null;
}

export function localizeWork<T extends WorkLike>(masterSlug: string, index: number, w: T, locale: Locale): T {
  if (locale === "zh-HK" || locale === "zh-TW") {
    const h = (hant(locale).masters as Record<string, HantMaster>)[masterSlug]?.works[index];
    if (h) {
      return {
        ...w,
        title: h.title,
        year: h.year,
        medium: h.medium,
        dimensions: h.dimensions,
        exhibitionOrCollection: h.exhibitionOrCollection,
        note: h.note,
        sourceName: h.sourceName,
        imageCredit: h.imageCredit,
      };
    }
  }
  return w;
}

export function localizeSourceLabel(masterSlug: string, index: number, label: string, locale: Locale): string {
  if (locale === "zh-HK" || locale === "zh-TW") {
    return (hant(locale).masters as Record<string, HantMaster>)[masterSlug]?.sources[index] ?? label;
  }
  return label;
}

export function localizeSourceIndexLabel(index: number, label: string, locale: Locale): string {
  if (locale === "zh-HK" || locale === "zh-TW") {
    return (hant(locale).sourceIndex as readonly string[])[index] ?? label;
  }
  return label;
}

// Tag conversion table is generated into craft.hant.ts as TAG_HANT.
import { TAG_HANT } from "./content/craft.hant";
