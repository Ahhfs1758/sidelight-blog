export type ColumnId = "feel" | "display" | "audio" | "software" | "essay";
export type TopicId = "lid" | "light" | "quiet";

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
  zhName: "侧光",
  enName: "SIDELIGHT",
  title: "侧光 SIDELIGHT",
  tagline: "不追发布会聚光灯——写阴影里才看得见的手感、取舍与经年细节。",
  description:
    "IVAN 的苹果生态与消费科技独立专栏。把聚光灯留给发布会，把版面留给手感、显示、声音、软件与经年观察。",
  author: "IVAN",
  authorBio:
    "独立科技专栏作者，长期关注苹果生态、硬件工艺、显示可读性与日常软件交互。",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://sidelight-blog.vercel.app"),
  disclaimer: "独立出版物，与 Apple Inc. 无隶属或官方合作关系。",
} as const;

export const COLUMNS: ColumnMeta[] = [
  {
    id: "feel",
    en: "Feel",
    zh: "手感",
    deck: "开合、阻尼、触控与经年磨损。",
    longDeck: "记录那些写不进规格表的机械公差、阻尼曲线、键帽油光与指尖在边缘停顿的半毫米。",
  },
  {
    id: "display",
    en: "Display",
    zh: "显示",
    deck: "可读性、反射、夜读与「看得清」。",
    longDeck: "在峰值尼特与参数竞赛之外，观察阳光斜射、纳米纹理玻璃与关灯之后的真实可读性。",
  },
  {
    id: "audio",
    en: "Audio",
    zh: "声音",
    deck: "空间音频、降噪与桌面听感。",
    longDeck: "承认书桌、木面与房间的存在——写声场在日常空间里的边界，以及安静本身的结构。",
  },
  {
    id: "software",
    en: "Software",
    zh: "软件",
    deck: "设置页、沉默改版与肌肉记忆。",
    longDeck: "追踪没有新闻稿的系统小版本、悄悄迁徙的开关层级，以及长期沉淀下来的键盘节奏。",
  },
  {
    id: "essay",
    en: "Essay",
    zh: "随笔",
    deck: "方法、光线与写作立场。",
    longDeck: "关于偏心打光的观察方法、书桌上的光线日记，以及在第二个秋天重新打量一台机器。",
  },
];

export const TOPICS: TopicMeta[] = [
  {
    id: "lid",
    en: "Open & Close",
    zh: "合上与打开",
    deck: "铰链、触控边缘、键帽磨损与设置路径——关于开合与触碰的一组笔记。",
    longDeck:
      "一台设备每天被你掀开、敲击、划过、合上几十次。本专题收录关于机械阻尼、玻璃边界、长期磨损与软件交互路径的连续观察。",
  },
  {
    id: "light",
    en: "Light & Legibility",
    zh: "光与可读",
    deck: "户外、夜读、纳米纹理与偏心打光——可读性在光线里的几种面貌。",
    longDeck:
      "光线既决定了屏幕能否被看清，也决定了作者的写作立场。从正午街边到午夜台灯，这一组文章讨论光与文字之间的关系。",
  },
  {
    id: "quiet",
    en: "Sound & Quiet",
    zh: "声音与安静",
    deck: "空间音频、主动降噪、近场扬声器与克制的更新——关于听觉与安静的秩序。",
    longDeck:
      "好的硬件与软件都懂得在恰当的时候保持安静。这一专题把声学观察与克制的产品设计放在同一张书桌上对照阅读。",
  },
];

export function getColumnMeta(id: string): ColumnMeta | undefined {
  return COLUMNS.find((c) => c.id === id);
}

export function getTopicMeta(id: string): TopicMeta | undefined {
  return TOPICS.find((t) => t.id === id);
}
