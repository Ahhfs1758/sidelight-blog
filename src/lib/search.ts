import { getSearchIndex, type SearchDocument } from "./posts";
import { MASTERS } from "./masters";
import { V2_UI, getGlossaryData, getSchoolsData, getTimelineData, pickV2List, pickV2Text } from "./v2Content";
import { DEFAULT_LOCALE, type Locale } from "./i18n/locales";
import { MESSAGES } from "./i18n/messages";
import {
  columnName,
  isForeignLocale,
  localizeCraftTag,
  localizeMaster,
  localizePost,
  localizePostBody,
  localizeTags,
  localizeWork,
} from "./i18n/content";

export type SiteSearchDocument = Omit<SearchDocument, "column"> & {
  column: string;
  href: string;
  kind: "article" | "master" | "timeline" | "school" | "glossary";
};

export function getSiteSearchIndex(locale: Locale = DEFAULT_LOCALE): SiteSearchDocument[] {
  const messages = MESSAGES[locale];
  const prefix = "/" + locale;

  const articles: SiteSearchDocument[] = getSearchIndex().map((d) => {
    const lp = localizePost(d, locale);
    const ltags = localizeTags(d.slug, d.tags, locale);
    const colLabel = columnName(messages, d.column);
    // Include localized headings & HK/TW body text in plainText for full search coverage
    const bodyLoc = localizePostBody(d.slug, "", [], locale);
    const extraParts: string[] = [
      lp.title,
      lp.subtitle,
      lp.abstract ?? "",
      colLabel,
      ltags.join(" "),
    ];
    if (locale === "zh-HK" || locale === "zh-TW") {
      // Strip HTML from localized Traditional body so Traditional queries (e.g. 剔紅) match body text too
      const plainHant = bodyLoc.html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
      if (plainHant) extraParts.push(plainHant);
    } else if (isForeignLocale(locale)) {
      // Include localized section headings for foreign locales
      extraParts.push(d.enTitle, d.columnEn);
    }

    return {
      ...d,
      title: lp.title,
      subtitle: lp.subtitle,
      columnZh: colLabel,
      tags: ltags,
      plainText: [extraParts.join(" "), d.plainText].filter(Boolean).join(" "),
      href: prefix + "/articles/" + d.slug,
      kind: "article",
    };
  });

  const masters: SiteSearchDocument[] = MASTERS.map((m) => {
    const lm = localizeMaster(m, locale);
    const localizedTags = m.craftFocus.map((c) => localizeCraftTag(c, locale));
    const localizedWorks = m.works.map((w, i) => localizeWork(m.slug, i, w, locale));
    return {
      slug: "master-" + m.slug,
      title: lm.name + messages.masters.searchDocSuffix,
      enTitle: m.englishName,
      subtitle: lm.summary,
      date: "",
      column: "masters",
      columnZh: messages.masters.searchColumn,
      columnEn: "Masters",
      tags: localizedTags,
      readingMinutes: 0,
      plainText: [
        lm.name,
        m.name,
        m.englishName,
        lm.era,
        lm.region,
        localizedTags.join(" "),
        m.craftFocus.join(" "),
        lm.summary,
        lm.bio,
        localizedWorks
          .map((w) => [w.title, w.year, w.medium, w.dimensions, w.exhibitionOrCollection, w.note].filter(Boolean).join(" "))
          .join(" "),
      ].join(" "),
      href: prefix + "/masters/" + m.slug,
      kind: "master",
    };
  });

  return [...masters, ...articles];
}
