import timelineData from "@/data/v2/timeline.json";
import schoolsData from "@/data/v2/schools.json";
import glossaryData from "@/data/v2/glossary.json";
import galleryData from "@/data/v2/gallery.json";
import type { Locale } from "@/lib/i18n/locales";

export type TriText = {
  "zh-CN": string;
  "zh-TW": string;
  en: string;
  ja?: string;
};

export interface TimelineEra {
  id: string;
  order: number;
  name: TriText;
  yearRange: { startYear: number; endYear: number; display: TriText };
}

export interface TimelineNode {
  id: string;
  eraId: string;
  sortOrder: number;
  yearRange: { startYear: number; endYear: number; display: TriText };
  period: TriText;
  title: TriText;
  breakthrough: TriText;
  representativeArtifact: { name: TriText; provenanceOrCollection: TriText; description: TriText };
  suggestedImageSlotId: string | null;
  relatedSchoolIds: string[];
  relatedTermIds: string[];
  relatedArticleSlugs: string[];
}

export interface SchoolEntry {
  id: string;
  slug: string;
  name: TriText;
  region: { name: TriText; lat: number; lng: number };
  eraSpan: TriText;
  signatureTechniques: { items: { "zh-CN": string[]; "zh-TW": string[]; en: string[] }; relatedTermIds: string[] };
  styleCharacteristics: TriText;
  representativeForms: { "zh-CN": string[]; "zh-TW": string[]; en: string[] };
  heritageStatus: TriText;
  representativeMastersAndSources: {
    catalogMasterSlugs: string[];
    historicalMasters: { "zh-CN": string[]; "zh-TW": string[]; en: string[] };
  };
  relatedArticleSlugs: string[];
  suggestedImageSlotId: string | null;
}

export interface GlossaryGroup {
  id: string;
  order: number;
  name: TriText;
  description: TriText;
}

export interface GlossaryTerm {
  id: string;
  slug: string;
  groupId: string;
  "zh-CN": { term: string; definition: string };
  "zh-TW": { term: string; definition: string };
  en: { term: string; definition: string };
  ja: { term: string; definition: string };
  relatedTermIds: string[];
  relatedSchoolIds: string[];
  relatedArticleSlugs: string[];
  suggestedImageSlotId: string | null;
}

export interface GalleryTheme {
  id: string;
  order: number;
  title: TriText;
  description: TriText;
}

export interface GalleryItem {
  id: string;
  status: string;
  assetGroup: string;
  themeId: string;
  src: string | null;
  slotId: string | null;
  title: TriText;
  caption: TriText;
  aspectRatio: string;
  visualType: TriText;
  relatedTimelineIds: string[];
  relatedSchoolIds: string[];
  relatedTermIds: string[];
  relatedArticleSlugs: string[];
  credit: TriText;
}

/** 1-to-1 mapping of all 20 v2 slots onto the 20 new WebP files in /images/lacquer-pack-v2/ */
export const V2_SLOT_IMAGE_MAP: Record<string, string> = {
  "v2-slot-01": "/images/lacquer-pack-v2/gallery-mother-of-pearl-tray.webp",
  "v2-slot-02": "/images/lacquer-pack-v2/timeline-tang-pingtuo-qin.webp",
  "v2-slot-03": "/images/lacquer-pack-v2/gallery-black-floral-cup.webp",
  "v2-slot-04": "/images/lacquer-pack-v2/glossary-xipi-grinding.webp",
  "v2-slot-05": "/images/lacquer-pack-v2/timeline-ming-qing-carved.webp",
  "v2-slot-06": "/images/lacquer-pack-v2/school-fuzhou-bodiless.webp",
  "v2-slot-07": "/images/lacquer-pack-v2/glossary-yin-fang-curing.webp",
  "v2-slot-08": "/images/lacquer-pack-v2/glossary-raw-urushi-filter.webp",
  "v2-slot-09": "/images/lacquer-pack-v2/glossary-ramie-ash-coat.webp",
  "v2-slot-10": "/images/lacquer-pack-v2/timeline-chu-han-lacquer.webp",
  "v2-slot-11": "/images/lacquer-pack-v2/school-chengdu-yinfa.webp",
  "v2-slot-12": "/images/lacquer-pack-v2/gallery-qiangjin-sutra-box.webp",
  "v2-slot-13": "/images/lacquer-pack-v2/gallery-tixi-ruyi-tray.webp",
  "v2-slot-14": "/images/lacquer-pack-v2/gallery-cinnabar-peony-box.webp",
  "v2-slot-15": "/images/lacquer-pack-v2/timeline-song-monochrome.webp",
  "v2-slot-16": "/images/lacquer-pack-v2/school-pingyao-tuiguang.webp",
  "v2-slot-17": "/images/lacquer-pack-v2/timeline-hemudu-bowl.webp",
  "v2-slot-18": "/images/lacquer-pack-v2/school-yangzhou-inlay.webp",
  "v2-slot-19": "/images/lacquer-pack-v2/school-wajima-maki-e.webp",
  "v2-slot-20": "/images/lacquer-pack-v2/glossary-maki-e-sprinkle.webp",
};

export interface FeaturedPlate {
  src: string;
  code: string;
  title: TriText;
  caption: TriText;
}

export const TIMELINE_FEATURED_PLATES: FeaturedPlate[] = [
  {
    src: "/images/lacquer-pack-v2/timeline-hemudu-bowl.webp",
    code: "TL · 01",
    title: { "zh-CN": "河姆渡朱漆木碗", "zh-TW": "河姆渡朱漆木碗", en: "Hemudu Cinnabar Lacquer Bowl" },
    caption: {
      "zh-CN": "约七千年前的新石器时代朱漆木碗，朴拙手刳木胎覆天然生漆调朱砂，开启东方漆艺源流。",
      "zh-TW": "約七千年前的新石器時代朱漆木碗，樸拙手刳木胎覆天然生漆調朱砂，開啟東方漆藝源流。",
      en: "Neolithic wooden bowl coated in raw urushi mixed with cinnabar, marking the dawn of East Asian lacquerware.",
    },
  },
  {
    src: "/images/lacquer-pack-v2/timeline-chu-han-lacquer.webp",
    code: "TL · 02",
    title: { "zh-CN": "楚汉黑地朱绘云凤纹耳杯", "zh-TW": "楚漢黑地朱繪雲鳳紋耳杯", en: "Chu-Han Cloud-and-Phoenix Ear Cup" },
    caption: {
      "zh-CN": "战国至西汉深黑漆地上流转的朱砂云气纹，以红黑对比奠定秦汉漆器的浪漫气度。",
      "zh-TW": "戰國至西漢深黑漆地上流轉的朱砂雲氣紋，以紅黑對比奠定秦漢漆器的浪漫氣度。",
      en: "Sweeping vermilion cloud scrolls over deep black lacquer, defining the dramatic contrast of Warring States and Han craft.",
    },
  },
  {
    src: "/images/lacquer-pack-v2/timeline-tang-pingtuo-qin.webp",
    code: "TL · 03",
    title: { "zh-CN": "盛唐金银平脱与断纹漆面", "zh-TW": "盛唐金銀平脫與斷紋漆面", en: "Tang Gold-Silver Pingtuo & Craquelure" },
    caption: {
      "zh-CN": "温润金银箔片平嵌黑褐老漆之中，经罩明磨显与岁月断纹交织出盛唐华章。",
      "zh-TW": "溫潤金銀箔片平嵌黑褐老漆之中，經罩明磨顯與歲月斷紋交織出盛唐華章。",
      en: "Cut gold and silver foil set flush into dark aged urushi, veiled under translucent coats and fine age craquelure.",
    },
  },
  {
    src: "/images/lacquer-pack-v2/timeline-song-monochrome.webp",
    code: "TL · 04",
    title: { "zh-CN": "宋代一色漆六瓣葵口茶盏", "zh-TW": "宋代一色漆六瓣葵口茶盞", en: "Song Monochrome Six-Lobed Tea Bowl" },
    caption: {
      "zh-CN": "摒弃繁饰，唯以素髹弧线与暗室侧光勾勒宋代一色漆的极简骨相。",
      "zh-TW": "摒棄繁飾，唯以素髹弧線與暗室側光勾勒宋代一色漆的極簡骨相。",
      en: "Stripped of ornament, relying solely on foliate silhouette and grazing side-light to embody Song monochrome restraint.",
    },
  },
  {
    src: "/images/lacquer-pack-v2/timeline-ming-qing-carved.webp",
    code: "TL · 05",
    title: { "zh-CN": "明清御制剔红山水松云盘", "zh-TW": "明清御製剔紅山水松雲盤", en: "Ming-Qing Imperial Carved Cinnabar Tray" },
    caption: {
      "zh-CN": "髹漆百遍积厚成胎，深峻刀锋雕出层峦叠嶂与卷云松枝的立体光影。",
      "zh-TW": "髹漆百遍積厚成胎，深峻刀鋒雕出層巒疊嶂與卷雲松枝的立體光影。",
      en: "Built from over a hundred thin coats of cinnabar lacquer and carved in deep relief with pines, clouds, and mountain ridges.",
    },
  },
];

export const SCHOOL_FEATURED_PLATES: FeaturedPlate[] = [
  {
    src: "/images/lacquer-pack-v2/school-fuzhou-bodiless.webp",
    code: "SC · 01",
    title: { "zh-CN": "福州脱胎漆器花瓶", "zh-TW": "福州脫胎漆器花瓶", en: "Fuzhou Bodiless Lacquer Vase" },
    caption: {
      "zh-CN": "夏布夹纻脱去泥模，胎壁轻盈薄韧，深黑透明漆底流淌赤金与朱砂变涂云彩。",
      "zh-TW": "夏布夾紵脫去泥模，胎壁輕盈薄韌，深黑透明漆底流淌赤金與朱砂變塗雲彩。",
      en: "Ramie-cloth dry-lacquer body freed from its clay mold, glowing with cinnabar and gold-dusted translucent layers.",
    },
  },
  {
    src: "/images/lacquer-pack-v2/school-yangzhou-inlay.webp",
    code: "SC · 02",
    title: { "zh-CN": "扬州点螺黑漆小方盒", "zh-TW": "揚州點螺黑漆小方盒", en: "Yangzhou Dianluo Mother-of-Pearl Box" },
    caption: {
      "zh-CN": "细若秋毫的夜光螺片平嵌成锦地梅花，低照度下星点虹彩静谧微亮。",
      "zh-TW": "細若秋毫的夜光螺片平嵌成錦地梅花，低照度下星點虹彩靜謐微亮。",
      en: "Hair-thin iridescent shell slivers inlaid flush into black lacquer, shimmering quietly like starlight under raking light.",
    },
  },
  {
    src: "/images/lacquer-pack-v2/school-pingyao-tuiguang.webp",
    code: "SC · 03",
    title: { "zh-CN": "平遥推光黑漆描金圆盒", "zh-TW": "平遙推光黑漆描金圓盒", en: "Pingyao Palm-Polished Gold-Painted Box" },
    caption: {
      "zh-CN": "手掌蘸细粉反复推光成镜面温润黑漆，配淡雅古典描金山水亭台。",
      "zh-TW": "手掌蘸細粉反覆推光成鏡面溫潤黑漆，配淡雅古典描金山水亭臺。",
      en: "Mirror-soft black lacquer burnished by bare palm and fine mineral powder, accented with understated gold pavilion landscapes.",
    },
  },
  {
    src: "/images/lacquer-pack-v2/school-chengdu-yinfa.webp",
    code: "SC · 04",
    title: { "zh-CN": "成都漆艺银丝镶嵌茶罐", "zh-TW": "成都漆藝銀絲鑲嵌茶罐", en: "Chengdu Silver-Thread Inlaid Tea Caddy" },
    caption: {
      "zh-CN": "深墨漆面嵌入纤细如发的银丝几何回纹，承续蜀郡西工三千年雕银丝光气脉。",
      "zh-TW": "深墨漆面嵌入纖細如髮的銀絲幾何回紋，承續蜀郡西工三千年雕銀絲光氣脈。",
      en: "Ink-black lacquer inlaid with hair-fine silver fretwork, continuing Chengdu's three-millennium Shu lacquer lineage.",
    },
  },
  {
    src: "/images/lacquer-pack-v2/school-wajima-maki-e.webp",
    code: "SC · 05",
    title: { "zh-CN": "东亚漆艺对话·轮岛涂莳绘盖碗", "zh-TW": "東亞漆藝對話·輪島塗蒔繪蓋碗", en: "East Asian Dialogue: Wajima-nuri Maki-e Bowl" },
    caption: {
      "zh-CN": "深沉天然大漆外腹以克制金粉渐变勾勒秋草芒花，映照东亚漆艺同源异流的审美共鸣。",
      "zh-TW": "深沉天然大漆外腹以克制金粉漸變勾勒秋草芒花，映照東亞漆藝同源異流的審美共鳴。",
      en: "Deep black urushi dusted with restrained gold autumn grasses, reflecting the shared East Asian lacquer heritage.",
    },
  },
];

export const GLOSSARY_FEATURED_PLATES: FeaturedPlate[] = [
  {
    src: "/images/lacquer-pack-v2/glossary-raw-urushi-filter.webp",
    code: "GL · 01",
    title: { "zh-CN": "滤漆 · 粗麻拧绞生漆", "zh-TW": "濾漆 · 粗麻擰絞生漆", en: "Filtering Raw Urushi Through Hemp" },
    caption: {
      "zh-CN": "粗麻布拧绞出乳白微黄的天然生漆，去除树皮木屑后缓落黑陶钵中。",
      "zh-TW": "粗麻布擰絞出乳白微黃的天然生漆，去除樹皮木屑後緩落黑陶鉢中。",
      en: "Twisting coarse hemp cloth to strain raw milky lacquer sap free of bark impurities into a dark ceramic bowl.",
    },
  },
  {
    src: "/images/lacquer-pack-v2/glossary-ramie-ash-coat.webp",
    code: "GL · 02",
    title: { "zh-CN": "裱布披灰 · 夏布与瓦灰腻子", "zh-TW": "裱布披灰 · 夏布與瓦灰膩子", en: "Ramie Wrapping & Tile-Ash Ground" },
    caption: {
      "zh-CN": "木胎外裱细夏布并批抹瓦灰生漆腻子，构筑器物抵御四季湿胀的底层筋骨。",
      "zh-TW": "木胎外裱細夏布並批抹瓦灰生漆膩子，構築器物抵禦四季濕脹的底層筋骨。",
      en: "Laminating fine ramie cloth and troweling tile-ash lacquer putty onto a wooden core for structural longevity.",
    },
  },
  {
    src: "/images/lacquer-pack-v2/glossary-yin-fang-curing.webp",
    code: "GL · 03",
    title: { "zh-CN": "荫房聚合 · 恒温恒湿固化", "zh-TW": "蔭房聚合 · 恆溫恆濕固化", en: "Yin-Fang Humidity Curing Chamber" },
    caption: {
      "zh-CN": "幽暗微湿的杉木格架上静置漆坯，借漆酶在 20–30°C、70–85% 湿度中缓慢聚合。",
      "zh-TW": "幽暗微濕的杉木格架上靜置漆坯，藉漆酵素在 20–30°C、70–85% 濕度中緩慢聚合。",
      en: "Freshly lacquered vessels resting on damp cedar shelves while laccase enzymes polymerize at 20–30°C and 70–85% RH.",
    },
  },
  {
    src: "/images/lacquer-pack-v2/glossary-xipi-grinding.webp",
    code: "GL · 04",
    title: { "zh-CN": "犀皮打磨 · 显露层叠流纹", "zh-TW": "犀皮打磨 · 顯露層疊流紋", en: "Xipi Marbled Lacquer Water-Grinding" },
    caption: {
      "zh-CN": "凹凸色漆层经水砂磨平，朱红、墨黑与暗金切面自然浮现如行云流水般的斑纹。",
      "zh-TW": "凹凸色漆層經水砂磨平，朱紅、墨黑與暗金切面自然浮現如行雲流水般的斑紋。",
      en: "Wet-sanding undulating colored lacquer layers flat to reveal swirling marbling of cinnabar, ink black, and dark gold.",
    },
  },
  {
    src: "/images/lacquer-pack-v2/glossary-maki-e-sprinkle.webp",
    code: "GL · 05",
    title: { "zh-CN": "撒金莳绘 · 竹筒轻倾金粉", "zh-TW": "撒金蒔繪 · 竹筒輕傾金粉", en: "Gold-Dust Sprinkling (Sajin / Maki-e)" },
    caption: {
      "zh-CN": "细竹粉筒轻倾，微尘金粉在暗室斜光中飘落并固着于黑漆湿纹之上。",
      "zh-TW": "細竹粉筒輕傾，微塵金粉在暗室斜光中飄落並固著於黑漆濕紋之上。",
      en: "Tapping fine gold powder from a bamboo tube onto wet lacquer lines so each grain binds as the film cures.",
    },
  },
];

/** Clean HK Traditional normalization to prevent any Simplified leaks */
function normalizeHK(text: string): string {
  return text
    .replaceAll("温", "溫")
    .replaceAll("脱", "脫")
    .replaceAll("説", "說")
    .replaceAll("干燥", "乾燥")
    .replaceAll("黒漆", "黑漆");
}

/** Pick strictly pure-language text from a TriText object without mixing Chinese into non-CJK locales */
export function pickV2Text(t: TriText, locale: Locale): string {
  if (locale === "zh-CN") return t["zh-CN"];
  if (locale === "zh-HK") return normalizeHK(t["zh-TW"]);
  if (locale === "zh-TW") return t["zh-TW"];
  if (locale === "ja" && t.ja) return t.ja;
  return t.en;
}

export function pickV2List(
  t: { "zh-CN": string[]; "zh-TW": string[]; en: string[] },
  locale: Locale
): string[] {
  if (locale === "zh-CN") return t["zh-CN"];
  if (locale === "zh-HK") return t["zh-TW"].map(normalizeHK);
  if (locale === "zh-TW") return t["zh-TW"];
  return t.en;
}

export function resolveSlotSrc(slotId: string | null | undefined, explicitSrc?: string | null): string {
  if (explicitSrc) return explicitSrc;
  if (slotId && V2_SLOT_IMAGE_MAP[slotId]) return V2_SLOT_IMAGE_MAP[slotId];
  return "/images/lacquer-pack-v2/gallery-black-floral-cup.webp";
}

export function getTimelineData() {
  return {
    eras: timelineData.eras as TimelineEra[],
    nodes: timelineData.nodes as TimelineNode[],
  };
}

export function getSchoolsData() {
  return schoolsData.schools as SchoolEntry[];
}

export function getGlossaryData() {
  return {
    groups: glossaryData.groups as GlossaryGroup[],
    terms: glossaryData.terms as GlossaryTerm[],
  };
}

export function getGalleryData() {
  const items = (galleryData.items as GalleryItem[]).map((it) => ({
    ...it,
    resolvedSrc: resolveSlotSrc(it.slotId, it.src),
  }));
  return {
    themes: galleryData.themes as GalleryTheme[],
    items,
  };
}

export interface V2UiCopy {
  nav: { timeline: string; schools: string; glossary: string; gallery: string };
  homeBand: { kicker: string; title: string; deck: string; enter: string };
  common: {
    all: string;
    relatedArticles: string;
    relatedSchools: string;
    relatedTerms: string;
    verifiedMasters: string;
    historicalLineage: string;
    featuredPlates: string;
    openLightbox: string;
  };
  timeline: {
    kicker: string;
    title: string;
    deck: string;
    breakthrough: string;
    artifact: string;
    erasUnit: string;
    milestonesUnit: string;
  };
  schools: {
    kicker: string;
    title: string;
    deck: string;
    techniques: string;
    forms: string;
    heritage: string;
    eraSpan: string;
    schoolsUnit: string;
  };
  glossary: {
    kicker: string;
    title: string;
    deck: string;
    searchPlaceholder: string;
    termsUnit: string;
    empty: string;
  };
  gallery: {
    kicker: string;
    title: string;
    deck: string;
    platesUnit: string;
    themesUnit: string;
  };
}

const EN_UI: V2UiCopy = {
  nav: { timeline: "Timeline", schools: "Schools", glossary: "Glossary", gallery: "Gallery" },
  homeBand: {
    kicker: "MUSEUM ARCHIVE · V2",
    title: "Four Curatorial Pillars of Lacquer",
    deck: "Trace eight millennia of urushi craft across chronology, regional schools, workshop terminology, and darkroom plates.",
    enter: "Explore",
  },
  common: {
    all: "All",
    relatedArticles: "Related Essays",
    relatedSchools: "Related Schools",
    relatedTerms: "Related Terms",
    verifiedMasters: "Featured Masters",
    historicalLineage: "Historical Lineage",
    featuredPlates: "Curated Darkroom Plates",
    openLightbox: "Inspect plate",
  },
  timeline: {
    kicker: "CHRONOLOGY · 8,000 YEARS",
    title: "Eight-Millennia Urushi Timeline",
    deck: "From Neolithic Kuahuqiao and Hemudu to Tang pingtuo, Song monochrome, Ming carved cinnabar, and contemporary revival.",
    breakthrough: "Craft Breakthrough",
    artifact: "Key Artifact",
    erasUnit: "Eras",
    milestonesUnit: "Milestones",
  },
  schools: {
    kicker: "REGIONAL TRADITIONS",
    title: "Regional Schools & Craft Lineages",
    deck: "Eight defining Chinese lacquer traditions — from Fuzhou bodiless dry-lacquer and Yangzhou dianluo to Beijing carved cinnabar and Pingyao palm-polishing.",
    techniques: "Signature Techniques",
    forms: "Representative Forms",
    heritage: "Heritage Status",
    eraSpan: "Historical Span",
    schoolsUnit: "Schools",
  },
  glossary: {
    kicker: "WORKSHOP LEXICON",
    title: "Craft Glossary",
    deck: "Forty-five foundational terms spanning raw sap harvesting, substrate building, humidity curing, carving, inlay, and antique craquelure.",
    searchPlaceholder: "Filter terms or definitions…",
    termsUnit: "Terms",
    empty: "No matching glossary entries.",
  },
  gallery: {
    kicker: "DARKROOM EXHIBITION",
    title: "Curated Lacquer Gallery",
    deck: "Fifty-three museum-lit plates across six curatorial themes. Select any plate to open the multi-image darkroom lightbox.",
    platesUnit: "Plates",
    themesUnit: "Themes",
  },
};

const ZH_CN_UI: V2UiCopy = {
  nav: { timeline: "年表", schools: "流派", glossary: "词典", gallery: "画廊" },
  homeBand: {
    kicker: "馆藏四柱 · V2",
    title: "四座大漆主题馆",
    deck: "按八千年工艺年表、八大产区流派、四十五条工坊术语与五十三帧暗室图版，系统进入中国大漆世界。",
    enter: "进入展厅",
  },
  common: {
    all: "全部",
    relatedArticles: "关联深读",
    relatedSchools: "关联流派",
    relatedTerms: "关联术语",
    verifiedMasters: "在册名家",
    historicalLineage: "历代名匠与谱系",
    featuredPlates: "精选暗室图版",
    openLightbox: "暗室详览",
  },
  timeline: {
    kicker: "八千年工艺脉络",
    title: "千年大漆年表",
    deck: "从跨湖桥与河姆渡的新石器漆器起步，历经楚汉云气、盛唐平脱、宋代一色漆、明清剔红直至当代非遗复兴。",
    breakthrough: "工艺突破",
    artifact: "代表器物",
    erasUnit: "个时代",
    milestonesUnit: "个节点",
  },
  schools: {
    kicker: "八大产区谱系",
    title: "产区与流派",
    deck: "巡礼福州脱胎、扬州点螺、北京剔红、徽州犀皮、平遥推光、成都漆艺、楚地漆器与天水雕填八大传统脉系。",
    techniques: "标志技法",
    forms: "代表器型",
    heritage: "非遗地位",
    eraSpan: "历史跨度",
    schoolsUnit: "大流派",
  },
  glossary: {
    kicker: "工坊术语总目",
    title: "工艺术语词典",
    deck: "收录四十五条核心大漆术语，涵盖原料固化、胎骨灰地、素髹打磨、雕漆镶嵌、变涂断纹与典籍名物七大类目。",
    searchPlaceholder: "检索术语名称或释义（如：荫房、夹纻、剔犀、薄螺钿）…",
    termsUnit: "条术语",
    empty: "未找到匹配的术语条目。",
  },
  gallery: {
    kicker: "暗室侧光常设展",
    title: "藏品画廊",
    deck: "精选五十三帧馆藏级暗室侧光图版，按六大策展主题归档。点击任意图版可开启多图暗室灯箱连续鉴赏。",
    platesUnit: "帧图版",
    themesUnit: "个主题",
  },
};

const ZH_HANT_UI: V2UiCopy = {
  nav: { timeline: "年表", schools: "流派", glossary: "詞典", gallery: "畫廊" },
  homeBand: {
    kicker: "館藏四柱 · V2",
    title: "四座大漆主題館",
    deck: "按八千年工藝年表、八大產區流派、四十五條工坊術語與五十三幀暗室圖版，系統進入中國大漆世界。",
    enter: "進入展廳",
  },
  common: {
    all: "全部",
    relatedArticles: "關聯深讀",
    relatedSchools: "關聯流派",
    relatedTerms: "關聯術語",
    verifiedMasters: "在冊名家",
    historicalLineage: "歷代名匠與譜系",
    featuredPlates: "精選暗室圖版",
    openLightbox: "暗室詳覽",
  },
  timeline: {
    kicker: "八千年工藝脈絡",
    title: "千年大漆年表",
    deck: "從跨湖橋與河姆渡的新石器漆器起步，歷經楚漢雲氣、盛唐平脫、宋代一色漆、明清剔紅直至當代非遺復興。",
    breakthrough: "工藝突破",
    artifact: "代表器物",
    erasUnit: "個時代",
    milestonesUnit: "個節點",
  },
  schools: {
    kicker: "八大產區譜系",
    title: "產區與流派",
    deck: "巡禮福州脫胎、揚州點螺、北京剔紅、徽州犀皮、平遙推光、成都漆藝、楚地漆器與天水雕填八大傳統脈系。",
    techniques: "標誌技法",
    forms: "代表器型",
    heritage: "非遺地位",
    eraSpan: "歷史跨度",
    schoolsUnit: "大流派",
  },
  glossary: {
    kicker: "工坊術語總目",
    title: "工藝術語詞典",
    deck: "收錄四十五條核心大漆術語，涵蓋原料固化、胎骨灰地、素髹打磨、雕漆鑲嵌、變塗斷紋與典籍名物七大類目。",
    searchPlaceholder: "檢索術語名稱或釋義（如：蔭房、夾紵、剔犀、薄螺鈿）…",
    termsUnit: "條術語",
    empty: "未找到符合條件的術語條目。",
  },
  gallery: {
    kicker: "暗室側光常設展",
    title: "藏品畫廊",
    deck: "精選五十三幀館藏級暗室側光圖版，按六大策展主題歸檔。點擊任意圖版可開啟多圖暗室燈箱連續鑑賞。",
    platesUnit: "幀圖版",
    themesUnit: "個主題",
  },
};

const JA_UI: V2UiCopy = {
  ...EN_UI,
  nav: { timeline: "年表", schools: "産地・流派", glossary: "用語辞典", gallery: "ギャラリー" },
  homeBand: {
    kicker: "アーカイブ四柱 · V2",
    title: "漆芸の四つの常設展示",
    deck: "八千年の漆芸年表、八大産地と流派、四十五の工房用語、五十三点の暗室図版から漆の世界を辿ります。",
    enter: "展示を見る",
  },
  common: {
    all: "すべて",
    relatedArticles: "関連記事",
    relatedSchools: "関連流派",
    relatedTerms: "関連用語",
    verifiedMasters: "収録名匠",
    historicalLineage: "歴代名工・系譜",
    featuredPlates: "厳選暗室図版",
    openLightbox: "図版を拡大",
  },
  timeline: { ...EN_UI.timeline, kicker: "八千年の漆芸史", title: "漆芸八千年年表", breakthrough: "技法の革新", artifact: "代表作品", erasUnit: "時代", milestonesUnit: "節目" },
  schools: { ...EN_UI.schools, kicker: "八大産地と流派", title: "産地と流派", techniques: "代表技法", forms: "代表器形", heritage: "文化遺産", eraSpan: "歴史的背景", schoolsUnit: "流派" },
  glossary: { ...EN_UI.glossary, kicker: "工房用語集", title: "漆芸用語辞典", searchPlaceholder: "用語や解説を検索…", termsUnit: "語", empty: "該当する用語がありません。" },
  gallery: { ...EN_UI.gallery, kicker: "暗室側光展示", title: "収蔵ギャラリー", platesUnit: "点", themesUnit: "テーマ" },
};

const AR_UI: V2UiCopy = {
  ...EN_UI,
  nav: { timeline: "الجدول الزمني", schools: "المدارس", glossary: "المعجم", gallery: "المعرض" },
  homeBand: {
    kicker: "أركان المتحف · V2",
    title: "أربعة أركان لفن الورنيش",
    deck: "استكشف ثمانية آلاف عام من فن اللك الطبيعي عبر الجدول الزمني، المدارس الإقليمية، معجم الحرفة، ومعرض اللوحات.",
    enter: "استكشف",
  },
  common: {
    all: "الكل",
    relatedArticles: "مقالات ذات صلة",
    relatedSchools: "مدارس مرتبطة",
    relatedTerms: "مصطلحات مرتبطة",
    verifiedMasters: "الأساتذة الموثقون",
    historicalLineage: "السلالة التاريخية",
    featuredPlates: "لوحات الغرفة المظلمة",
    openLightbox: "معاينة اللوحة",
  },
  timeline: { ...EN_UI.timeline, kicker: "تسلسل زمني · ٨٠٠٠ عام", title: "الجدول الزمني لفن الورنيش", breakthrough: "الابتكار الحرفي", artifact: "الأثر المرجعي", erasUnit: "عصور", milestonesUnit: "محطات" },
  schools: { ...EN_UI.schools, kicker: "التقاليد الإقليمية", title: "المدارس والتقاليد الإقليمية", techniques: "التقنيات المميزة", forms: "الأشكال النموذجية", heritage: "مكانة التراث", eraSpan: "الامتداد التاريخي", schoolsUnit: "مدارس" },
  glossary: { ...EN_UI.glossary, kicker: "معجم الورشة", title: "معجم مصطلحات الحرفة", searchPlaceholder: "ابحث في المصطلحات والتعاريف…", termsUnit: "مصطلحاً", empty: "لا توجد مصطلحات مطابقة." },
  gallery: { ...EN_UI.gallery, kicker: "معرض الغرفة المظلمة", title: "معرض المقتنيات", platesUnit: "لوحة", themesUnit: "محاور" },
};

const KO_UI: V2UiCopy = {
  ...EN_UI,
  nav: { timeline: "연표", schools: "유파", glossary: "용어사전", gallery: "갤러리" },
  homeBand: { ...EN_UI.homeBand, title: "옻칠 아카이브 네 기둥", enter: "둘러보기" },
  common: { ...EN_UI.common, all: "전체" },
  timeline: { ...EN_UI.timeline, title: "8천 년 옻칠 연표" },
  schools: { ...EN_UI.schools, title: "산지와 유파" },
  glossary: { ...EN_UI.glossary, title: "공예 용어사전", searchPlaceholder: "용어 또는 설명 검색…" },
  gallery: { ...EN_UI.gallery, title: "암실 도판 갤러리" },
};

const ES_UI: V2UiCopy = { ...EN_UI, nav: { timeline: "Cronología", schools: "Escuelas", glossary: "Glosario", gallery: "Galería" }, common: { ...EN_UI.common, all: "Todo" } };
const DE_UI: V2UiCopy = { ...EN_UI, nav: { timeline: "Zeitleiste", schools: "Schulen", glossary: "Glossar", gallery: "Galerie" }, common: { ...EN_UI.common, all: "Alle" } };
const IT_UI: V2UiCopy = { ...EN_UI, nav: { timeline: "Cronologia", schools: "Scuole", glossary: "Glossario", gallery: "Galleria" }, common: { ...EN_UI.common, all: "Tutti" } };
const FR_UI: V2UiCopy = { ...EN_UI, nav: { timeline: "Chronologie", schools: "Écoles", glossary: "Glossaire", gallery: "Galerie" }, common: { ...EN_UI.common, all: "Tout" } };
const PT_UI: V2UiCopy = { ...EN_UI, nav: { timeline: "Cronologia", schools: "Escolas", glossary: "Glossário", gallery: "Galeria" }, common: { ...EN_UI.common, all: "Todos" } };
const RU_UI: V2UiCopy = { ...EN_UI, nav: { timeline: "Хронология", schools: "Школы", glossary: "Глоссарий", gallery: "Галерея" }, common: { ...EN_UI.common, all: "Все" } };

export const V2_UI: Record<Locale, V2UiCopy> = {
  "zh-CN": ZH_CN_UI,
  "zh-HK": ZH_HANT_UI,
  "zh-TW": ZH_HANT_UI,
  en: EN_UI,
  ja: JA_UI,
  ar: AR_UI,
  ko: KO_UI,
  es: ES_UI,
  de: DE_UI,
  it: IT_UI,
  fr: FR_UI,
  pt: PT_UI,
  ru: RU_UI,
};
