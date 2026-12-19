import type { ColumnId } from "./site";

export interface CraftSpec {
  /** 工艺门类 */
  craft: string;
  /** 参考荫房温湿度 */
  curing: string;
  /** 关键工序 / 打磨目数 */
  process: string;
  /** 工序所在层位 */
  stratum: string;
}

const COLUMN_DEFAULT: Record<ColumnId, CraftSpec> = {
  lacquer: { craft: "大漆 · 髹涂与推光", curing: "24–28°C · 75–85% RH", process: "荫干固化 · 细炭水磨", stratum: "面漆层" },
  body: { craft: "胎骨 · 木胎与夹纻", curing: "20–26°C · 70–80% RH", process: "裱布披灰 · 逐层荫干", stratum: "胎骨与灰胎" },
  carving: { craft: "雕漆 · 堆漆与运刀", curing: "24–28°C · 75–85% RH", process: "数十至百余道堆漆 · 藏锋雕刻", stratum: "朱漆堆叠层" },
  inlay: { craft: "镶嵌 · 螺钿与金银", curing: "22–27°C · 75–85% RH", process: "平脱镶嵌 · 罩明磨显", stratum: "镶嵌与罩明层" },
  connoisseur: { craft: "器韵 · 观看与鉴赏", curing: "随器物而定", process: "斜光观察 · 器沿与断纹", stratum: "整体观看" },
};

const BY_SLUG: Record<string, Partial<CraftSpec>> = {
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

export function getCraftSpec(slug: string, column: ColumnId): CraftSpec {
  return { ...COLUMN_DEFAULT[column], ...(BY_SLUG[slug] ?? {}) };
}
