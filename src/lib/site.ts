export type ColumnId = "lacquer" | "body" | "carving" | "inlay" | "connoisseur";
export type TopicId = "curing" | "luster" | "layers";

export interface ColumnMeta {
  id: ColumnId;
  en: string;
  zh: string;
  deck: string;
  longDeck: string;
}

export interface TopicMeta {
  id: TopicId;
  en: string;
  zh: string;
  deck: string;
  longDeck: string;
}

export const SITE = {
  zhName: "大漆人生",
  enName: "URUSHI LIFE",
  title: "大漆人生 URUSHI LIFE",
  author: "IVAN",
  tagline: "不在正光里看浮艳——在斜射的侧光里，端详中国传统大漆的胎骨、层叠与幽光。",
  description:
    "IVAN 主理的中国传统漆器工艺研究专栏。围绕大漆、胎骨、雕漆、镶嵌与器韵五个维度，记录荫房固化、脱胎夹纻、剔红剔犀、薄螺钿与宋元素漆的工艺细节。",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sidelight-blog-pi.vercel.app",
  disclaimer: "独立工艺研究出版物，所有田野笔记、器物观察与技法拆解均为原创整理。",
} as const;

export const COLUMNS: ColumnMeta[] = [
  {
    id: "lacquer",
    en: "Raw Urushi",
    zh: "大漆",
    deck: "割漆、漆酶固化、荫房温湿度与推光暗光。",
    longDeck: "回到漆树汁液本身：记录漆酚聚合、荫房温湿博弈、滤漆精制与推光工艺如何造就入木三分的温润幽光。",
  },
  {
    id: "body",
    en: "Substrate",
    zh: "胎骨",
    deck: "干漆夹纻、木胎挖旋、裱布披灰与灰料梯度。",
    longDeck: "拆解看不见的底层秩序：脱胎夹纻为何轻而坚韧，木胎如何对抗四季湿胀，瓦灰与鹿角霜怎样逐层托住漆面。",
  },
  {
    id: "carving",
    en: "Carved Lacquer",
    zh: "雕漆",
    deck: "剔红百层、剔犀断面、戗金阴刻与填漆。",
    longDeck: "以刀代笔的厚度美学：从数十乃至百余道髹涂的堆漆耐心，到剔红藏锋、剔犀乌间朱线与戗金勾勒的刀路秩序。",
  },
  {
    id: "inlay",
    en: "Inlay & Gold",
    zh: "镶嵌",
    deck: "薄螺钿色散、平脱描金、罩明与犀皮肌理。",
    longDeck: "当贝壳、金银与色漆沉入同一平面：观察薄螺钿在斜光里的折射、平脱与描金罩明的纵深，以及犀皮漆打磨后的偶然纹理。",
  },
  {
    id: "connoisseur",
    en: "Connoisseurship",
    zh: "器韵",
    deck: "宋代一色漆、断纹时间刻度与当代漆器日常。",
    longDeck: "超越单一技法的长期观看：端详宋代素漆的器沿比例、蛇腹断与冰裂断的时间印记，以及大漆器物在当代书桌上的呼吸。",
  },
];

export const TOPICS: TopicMeta[] = [
  {
    id: "curing",
    en: "Shadow & Curing",
    zh: "荫房与时间",
    deck: "漆酶、湿热荫房、木胎防裂与经年断纹——漆器与时间签下的契约。",
    longDeck:
      "大漆不是风干，而是在温暖潮湿的暗处借漆酶缓慢氧化聚合。本专题串联割漆、荫房控制、胎骨防裂与百年断纹，记录时间如何参与每一件漆器的成形与老去。",
  },
  {
    id: "luster",
    en: "Grazing Luster",
    zh: "侧光与幽光",
    deck: "推光暗光、薄螺钿色散、描金罩明与宋漆器沿——只在斜光里显形的层次。",
    longDeck:
      "正光只照出表面反光，斜射的侧光才显出大漆深处的温润、螺钿的薄片色散与器沿收束的弧度。这组笔记讨论光线如何成为观看漆器的标尺。",
  },
  {
    id: "layers",
    en: "Strata & Reveal",
    zh: "层叠与显影",
    deck: "夹纻麻布、瓦灰梯度、剔红百层、剔犀断面与犀皮打磨——层层叠加后的显影。",
    longDeck:
      "漆器是耐心的地层学：麻布、灰料、朱漆、黑漆逐层覆上，再由刻刀或砥石切开显影。本专题记录那些靠层叠与减法共同完成的工艺结构。",
  },
];

export function getColumnMeta(id: string): ColumnMeta | undefined {
  return COLUMNS.find((c) => c.id === id);
}

export function getTopicMeta(id: string): TopicMeta | undefined {
  return TOPICS.find((t) => t.id === id);
}
