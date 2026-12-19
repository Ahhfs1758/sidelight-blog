// 中国大漆名家作品册 · 资料数据
// 由 /workspace/lacquer-artists-catalog/catalog.json 生成，仅收录 8 位已核实名家。
// 所有作品信息与来源均保持原文，未作增补或推测。

export interface MasterWork {
  title: string;
  year: string | null;
  medium: string | null;
  dimensions: string | null;
  exhibitionOrCollection: string | null;
  note: string | null;
  sourceUrl: string;
  sourceName: string;
  imageUrl: string | null;
  imageSourcePage: string | null;
  imageCredit: string | null;
}

export interface MasterSource {
  label: string;
  url: string;
  n: number | null;
}

export interface Master {
  slug: string;
  name: string;
  englishName: string;
  eraOrGeneration: string;
  regionOrAffiliation: string;
  craftFocus: string[];
  featured: boolean;
  summary: string;
  biography: string;
  works: MasterWork[];
  sources: MasterSource[];
}

export const MASTERS: Master[] = [
  {
    "slug": "song-xiping",
    "name": "宋西平",
    "englishName": "Song Xiping",
    "eraOrGeneration": "当代（1951 年生），成都漆艺首批国家级代表性传承人",
    "regionOrAffiliation": "四川成都；成都致艺漆品大师工作室",
    "craftFocus": [
      "成都漆艺",
      "雕花填彩",
      "雕锡（雕银）丝光",
      "雕漆隐花",
      "拉刀针刻",
      "天然生漆"
    ],
    "featured": true,
    "summary": "宋西平是首批国家级非物质文化遗产项目“成都漆艺”代表性传承人、四川省工艺美术大师。她 1972 年进入成都工艺美术研究所漆器车间，师从陈春和，后受教于乔十光、李大树、胡开新等，以雕花填彩与雕锡丝光见长。其作品被中国工艺美术馆、国家图书馆、中国国家博物馆等机构收藏。",
    "biography": "女，汉族，1951 年 10 月 14 日生，四川成都人（工美集信息库称其祖籍河南）。1972 年在成都工艺美术研究所漆器车间拜工艺大师陈春和为师，学习成都漆器的装饰雕花工艺和制漆胎、髹漆、研磨等全套漆工技法；此后先后受教于中央工艺美术学院漆艺专业乔十光教授、四川美术学院漆艺专业李大树教授和四川工艺美术研究所漆艺家胡开新。擅长雕花填彩，雕锡片丝光基本功扎实。学艺初期对漆严重过敏，仍坚持下来。漆器厂改制后，她自筹资金创办漆艺工作室，继续创作并招收徒弟。1995 年被四川省人民政府授予“四川省工艺美术大师”称号；2007 年被国家文化部授予首批国家级非物质文化遗产（成都漆艺）代表性传承人。封面新闻报道称其作品已进入国家博物馆、上海博物馆等收藏行列；澎湃号文章称其带了几十个徒弟。四川在线报道称其女张丹为新生代传承人。",
    "works": [
      {
        "title": "文君听琴（雕漆针刻漆画）",
        "year": "1986 年被收藏（创作年份未见记载）",
        "medium": "漆画；雕漆针刻（据非遗网表述）",
        "dimensions": null,
        "exhibitionOrCollection": "中国工艺美术馆收藏（1986 年）",
        "note": "非遗网列为代表作品；澎湃号文章亦载漆画“文君听琴”于 1986 年被中国工艺美术馆收藏。",
        "sourceUrl": "https://www.ihchina.cn/ccr_detail/3026.html",
        "sourceName": "中国非物质文化遗产网·中国非物质文化遗产数字博物馆：宋西平（成都漆艺代表性传承人）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "雕锡片丝光凤纹大方盒",
        "year": null,
        "medium": "雕锡片丝光",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "非遗网所列代表作品。",
        "sourceUrl": "https://www.ihchina.cn/ccr_detail/3026.html",
        "sourceName": "中国非物质文化遗产网·中国非物质文化遗产数字博物馆：宋西平（成都漆艺代表性传承人）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "雕锡填彩仿古大攒盒",
        "year": null,
        "medium": "雕锡填彩",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "非遗网所列代表作品。",
        "sourceUrl": "https://www.ihchina.cn/ccr_detail/3026.html",
        "sourceName": "中国非物质文化遗产网·中国非物质文化遗产数字博物馆：宋西平（成都漆艺代表性传承人）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "朱红雕锡丝光凤纹宝盝盒",
        "year": "2018 年入藏（创作年份未见记载）",
        "medium": "朱红漆地，雕锡丝光",
        "dimensions": null,
        "exhibitionOrCollection": "中国国家博物馆永久馆藏（2018 年）",
        "note": "澎湃号文章载 2018 年被中国国家博物馆永久馆藏；《光明日报》文章配图题为“朱红雕锡丝光凤纹宝盝盒 宋西平”。",
        "sourceUrl": "https://www.thepaper.cn/newsDetail_forward_15262478",
        "sourceName": "澎湃新闻·澎湃号「了不起的匠人」：《没感受过漆艺的美，哪敢说了解传统文化？》（宋西平访谈，2021-11-08）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "雕漆隐花云气纹漆钫（一对）",
        "year": null,
        "medium": "雕漆隐花，雕好的纹饰中填漆、贴金银箔，再髹透明漆、打磨揩清",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "《光明日报》文章：以 20 世纪 70 年代长沙马王堆汉墓出土的云纹漆钫为灵感创作，成品呈红润玛瑙色，云纹在漆下浮动。",
        "sourceUrl": "https://cbgc.scol.com.cn/news/7595344",
        "sourceName": "川观新闻转载《光明日报》：《千髹万琢 漆耀天府——成都漆艺的基因图谱与时代新貌》（2026-05-17）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "十八礼佛图",
        "year": "2022 年首次展出（创作年份未见记载）",
        "medium": "漆画",
        "dimensions": "长 7.2 米",
        "exhibitionOrCollection": "《髹漆与共——中外名家漆艺联展》，成都市文化馆新馆（2022 年 4 月）",
        "note": "四川在线报道：宋西平花费多年时间精雕细琢的 7.2 米长的《十八礼佛图》，这是这幅漆画的首秀。",
        "sourceUrl": "https://sichuan.scol.com.cn/ggxw/202204/58508611.html",
        "sourceName": "四川在线：《成都首个漆器专题展来了 200余件作品高颜亮相》（2022-04-29）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "雕花填彩大漆圆盒",
        "year": "2012 年被收藏（创作年份未见记载）",
        "medium": "雕花填彩",
        "dimensions": null,
        "exhibitionOrCollection": "国家图书馆收藏（2012 年）",
        "note": "澎湃号文章与工美集信息库均提及。",
        "sourceUrl": "https://www.thepaper.cn/newsDetail_forward_15262478",
        "sourceName": "澎湃新闻·澎湃号「了不起的匠人」：《没感受过漆艺的美，哪敢说了解传统文化？》（宋西平访谈，2021-11-08）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "雕锡鲤鱼大攒盒",
        "year": null,
        "medium": "雕锡",
        "dimensions": null,
        "exhibitionOrCollection": "被中国工艺美术馆珍品馆和国家图书馆收藏（工美集信息库表述）",
        "note": "工美集信息库所列精品。",
        "sourceUrl": "http://www.zjaca.com/master_about_2410.html",
        "sourceName": "工美集·全国工美大师信息库：宋西平",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "四季花鸟屏风",
        "year": null,
        "medium": null,
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "工美集信息库所列代表作品。",
        "sourceUrl": "http://www.zjaca.com/master_about_2410.html",
        "sourceName": "工美集·全国工美大师信息库：宋西平",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "蜀宫伎乐图",
        "year": null,
        "medium": null,
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "工美集信息库所列代表作品。",
        "sourceUrl": "http://www.zjaca.com/master_about_2410.html",
        "sourceName": "工美集·全国工美大师信息库：宋西平",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "雕漆隐花双龙耳瓶",
        "year": null,
        "medium": "雕漆隐花",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "工美集信息库所列代表作品。",
        "sourceUrl": "http://www.zjaca.com/master_about_2410.html",
        "sourceName": "工美集·全国工美大师信息库：宋西平",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "春色满园大圆盘",
        "year": null,
        "medium": null,
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "工美集信息库所列代表作品。",
        "sourceUrl": "http://www.zjaca.com/master_about_2410.html",
        "sourceName": "工美集·全国工美大师信息库：宋西平",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "雕锡丝光凤纹方盒",
        "year": null,
        "medium": "雕锡丝光",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "工美集信息库所列代表作品；与非遗网“雕锡片丝光凤纹大方盒”可能为同一件，名称表述不同，未合并。",
        "sourceUrl": "http://www.zjaca.com/master_about_2410.html",
        "sourceName": "工美集·全国工美大师信息库：宋西平",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "雕锡丝光缠枝莲纹瓶",
        "year": null,
        "medium": "雕锡丝光",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "工美集信息库所列代表作品。",
        "sourceUrl": "http://www.zjaca.com/master_about_2410.html",
        "sourceName": "工美集·全国工美大师信息库：宋西平",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "雕花填彩汉风方盒",
        "year": null,
        "medium": "雕花填彩",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "澎湃号文章图注。",
        "sourceUrl": "https://www.thepaper.cn/newsDetail_forward_15262478",
        "sourceName": "澎湃新闻·澎湃号「了不起的匠人」：《没感受过漆艺的美，哪敢说了解传统文化？》（宋西平访谈，2021-11-08）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "雕锡填彩缠枝莲纹梅瓶",
        "year": null,
        "medium": "雕锡填彩",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "澎湃号文章图注。",
        "sourceUrl": "https://www.thepaper.cn/newsDetail_forward_15262478",
        "sourceName": "澎湃新闻·澎湃号「了不起的匠人」：《没感受过漆艺的美，哪敢说了解传统文化？》（宋西平访谈，2021-11-08）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "雕锡丝光凤纹八方盒",
        "year": null,
        "medium": "雕锡丝光",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "澎湃号文章图注。",
        "sourceUrl": "https://www.thepaper.cn/newsDetail_forward_15262478",
        "sourceName": "澎湃新闻·澎湃号「了不起的匠人」：《没感受过漆艺的美，哪敢说了解传统文化？》（宋西平访谈，2021-11-08）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "雕花填彩九龙大圆盘",
        "year": null,
        "medium": "雕花填彩",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "澎湃号文章图注“雕花填彩九龙大圆盘（上）”。",
        "sourceUrl": "https://www.thepaper.cn/newsDetail_forward_15262478",
        "sourceName": "澎湃新闻·澎湃号「了不起的匠人」：《没感受过漆艺的美，哪敢说了解传统文化？》（宋西平访谈，2021-11-08）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "雕花填彩藏八宝攒盒",
        "year": null,
        "medium": "雕花填彩",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "澎湃号文章图注“雕花填彩藏八宝攒盒（下）”。",
        "sourceUrl": "https://www.thepaper.cn/newsDetail_forward_15262478",
        "sourceName": "澎湃新闻·澎湃号「了不起的匠人」：《没感受过漆艺的美，哪敢说了解传统文化？》（宋西平访谈，2021-11-08）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "百花堆漆梅型大攒盒",
        "year": null,
        "medium": "百花堆漆",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "澎湃号文章图注。",
        "sourceUrl": "https://www.thepaper.cn/newsDetail_forward_15262478",
        "sourceName": "澎湃新闻·澎湃号「了不起的匠人」：《没感受过漆艺的美，哪敢说了解传统文化？》（宋西平访谈，2021-11-08）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "仿古彩绘漆斛",
        "year": null,
        "medium": "仿古彩绘",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "澎湃号文章图注。",
        "sourceUrl": "https://www.thepaper.cn/newsDetail_forward_15262478",
        "sourceName": "澎湃新闻·澎湃号「了不起的匠人」：《没感受过漆艺的美，哪敢说了解传统文化？》（宋西平访谈，2021-11-08）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "汉风彩绘云纹罐",
        "year": null,
        "medium": "彩绘",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "澎湃号文章图注。",
        "sourceUrl": "https://www.thepaper.cn/newsDetail_forward_15262478",
        "sourceName": "澎湃新闻·澎湃号「了不起的匠人」：《没感受过漆艺的美，哪敢说了解传统文化？》（宋西平访谈，2021-11-08）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "雕漆隐花朱雀纹瓶",
        "year": null,
        "medium": "雕漆隐花",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "澎湃号文章图注。",
        "sourceUrl": "https://www.thepaper.cn/newsDetail_forward_15262478",
        "sourceName": "澎湃新闻·澎湃号「了不起的匠人」：《没感受过漆艺的美，哪敢说了解传统文化？》（宋西平访谈，2021-11-08）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "黑底雕锡丝光凤纹宝盒",
        "year": null,
        "medium": "黑底，雕锡丝光",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "澎湃号文章图注。",
        "sourceUrl": "https://www.thepaper.cn/newsDetail_forward_15262478",
        "sourceName": "澎湃新闻·澎湃号「了不起的匠人」：《没感受过漆艺的美，哪敢说了解传统文化？》（宋西平访谈，2021-11-08）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      }
    ],
    "sources": [
      {
        "label": "中国非物质文化遗产网·中国非物质文化遗产数字博物馆：宋西平（成都漆艺代表性传承人）",
        "url": "https://www.ihchina.cn/ccr_detail/3026.html",
        "n": 1
      },
      {
        "label": "澎湃新闻·澎湃号「了不起的匠人」：《没感受过漆艺的美，哪敢说了解传统文化？》（宋西平访谈，2021-11-08）",
        "url": "https://www.thepaper.cn/newsDetail_forward_15262478",
        "n": 2
      },
      {
        "label": "封面新闻：《匠心｜宋西平的“漆艺人生”⑥：成都有个酸香的工作室 延续了千年的奇妙》（2022-07-03）",
        "url": "https://www.thecover.cn/news/9400799",
        "n": 6
      },
      {
        "label": "川观新闻转载《光明日报》：《千髹万琢 漆耀天府——成都漆艺的基因图谱与时代新貌》（2026-05-17）",
        "url": "https://cbgc.scol.com.cn/news/7595344",
        "n": 3
      },
      {
        "label": "工美集·全国工美大师信息库：宋西平",
        "url": "http://www.zjaca.com/master_about_2410.html",
        "n": 5
      },
      {
        "label": "四川在线：《成都首个漆器专题展来了 200余件作品高颜亮相》（2022-04-29）",
        "url": "https://sichuan.scol.com.cn/ggxw/202204/58508611.html",
        "n": 4
      }
    ]
  },
  {
    "slug": "qiao-shiguang",
    "name": "乔十光",
    "englishName": "Qiao Shiguang",
    "eraOrGeneration": "中国现代漆画开拓者、奠基人之一（1956 年考入中央工艺美术学院）",
    "regionOrAffiliation": "北京；清华大学美术学院（原中央工艺美术学院）教授",
    "craftFocus": [
      "现代漆画",
      "蛋壳镶嵌",
      "铝箔粉罩漆研磨法",
      "泼漆",
      "金银彩绘"
    ],
    "featured": false,
    "summary": "乔十光被誉为“中国漆画的一面旗帜”，是中国现代漆画的开拓者、奠基人之一。他研究生期间跟随导师庞熏琹专攻漆画，毕业后留校任教，对蛋壳镶嵌、泼漆、金银彩绘等技法作了新发掘，并创造了“铝箔粉罩漆研磨法”。",
    "biography": "1956 年考入中央工艺美术学院（现清华大学美术学院），研究生期间跟随导师庞熏琹先生专攻漆画艺术，毕业后留校任教。“漆墨春秋——乔十光漆画艺术五十年全国巡展”将其从艺历程分为求索探新（1961—1987）、拓展厚积（1988—2002）、多元交融（2002—2010）、混沌回归（2011 年至今）四个阶段。吴冠中评价其画“追求饱满、厚实”，造型基本功扎实。宋西平曾受教于乔十光。",
    "works": [
      {
        "title": "鱼米乡",
        "year": "1962 年",
        "medium": "漆画",
        "dimensions": "50×50cm",
        "exhibitionOrCollection": null,
        "note": "清华美院文章引乔十光自述：1962 年秋赴福州途中滞留杭州，在钱塘江大桥附近农村写生后组合而成。",
        "sourceUrl": "https://www.ad.tsinghua.edu.cn/info/1206/24504.htm",
        "sourceName": "清华大学美术学院：《【历代名师】乔十光漆画展·光之历程篇作品解读》（2022-04-01）",
        "imageUrl": "https://www.ad.tsinghua.edu.cn/__local/F/1E/4A/87EC45A5026B29A3889E53099A9_14582752_1E306.jpg",
        "imageSourcePage": "https://www.ad.tsinghua.edu.cn/info/1206/24504.htm",
        "imageCredit": "清华大学美术学院：《【历代名师】乔十光漆画展·光之历程篇作品解读》（2022-04-01）"
      },
      {
        "title": "广州农民运动讲习所",
        "year": "1977 年",
        "medium": "漆画",
        "dimensions": "320×160cm",
        "exhibitionOrCollection": "毛主席纪念堂美术组创作任务（据作者自述）",
        "note": "乔十光自述受命以漆画形式表现广州农民运动讲习所。",
        "sourceUrl": "https://www.ad.tsinghua.edu.cn/info/1206/24504.htm",
        "sourceName": "清华大学美术学院：《【历代名师】乔十光漆画展·光之历程篇作品解读》（2022-04-01）",
        "imageUrl": "https://www.ad.tsinghua.edu.cn/__local/C/A6/90/8249B94E06BC347691C2F0C45A2_C0352F06_190CF.jpg",
        "imageSourcePage": "https://www.ad.tsinghua.edu.cn/info/1206/24504.htm",
        "imageCredit": "清华大学美术学院：《【历代名师】乔十光漆画展·光之历程篇作品解读》（2022-04-01）"
      },
      {
        "title": "梳妆傣女",
        "year": "1978 年",
        "medium": "漆画",
        "dimensions": "45×60cm",
        "exhibitionOrCollection": null,
        "note": "西双版纳傣女系列之一。",
        "sourceUrl": "https://www.ad.tsinghua.edu.cn/info/1206/24504.htm",
        "sourceName": "清华大学美术学院：《【历代名师】乔十光漆画展·光之历程篇作品解读》（2022-04-01）",
        "imageUrl": "https://www.ad.tsinghua.edu.cn/__local/9/AD/4A/7BA89EFDCC82271F0C17434D340_8C0E0D51_3B4A4.jpg",
        "imageSourcePage": "https://www.ad.tsinghua.edu.cn/info/1206/24504.htm",
        "imageCredit": "清华大学美术学院：《【历代名师】乔十光漆画展·光之历程篇作品解读》（2022-04-01）"
      },
      {
        "title": "织毛衣的傣女",
        "year": "1978 年",
        "medium": "漆画",
        "dimensions": "45×90cm",
        "exhibitionOrCollection": "1989 年在日本展览时被收藏；2013 年在香港拍卖会上由立盈文化购回",
        "note": "取材自西双版纳傣族生活。",
        "sourceUrl": "https://www.ad.tsinghua.edu.cn/info/1206/24504.htm",
        "sourceName": "清华大学美术学院：《【历代名师】乔十光漆画展·光之历程篇作品解读》（2022-04-01）",
        "imageUrl": "https://www.ad.tsinghua.edu.cn/__local/1/64/06/12D2858FEF6EBFEB9230257C465_3C0BA819_7182D.jpg",
        "imageSourcePage": "https://www.ad.tsinghua.edu.cn/info/1206/24504.htm",
        "imageCredit": "清华大学美术学院：《【历代名师】乔十光漆画展·光之历程篇作品解读》（2022-04-01）"
      },
      {
        "title": "泼水节",
        "year": "图注作 2008—2009 年（重制展出版）；原作获第五届全国美展二等奖",
        "medium": "漆画；综合运用髹涂、镶嵌、贴金、罩染、研磨等技法，水面以泥银彩绘",
        "dimensions": "180×90cm",
        "exhibitionOrCollection": "原作被中国美术馆收藏",
        "note": "图注说明：原作被中国美术馆收藏，此为艺术家重制作品，专为展览展示普及漆画所用。",
        "sourceUrl": "https://www.ad.tsinghua.edu.cn/info/1206/24504.htm",
        "sourceName": "清华大学美术学院：《【历代名师】乔十光漆画展·光之历程篇作品解读》（2022-04-01）",
        "imageUrl": "https://www.ad.tsinghua.edu.cn/__local/D/C3/CF/FD565EE07E3035A9D39418C59FA_5886D9D8_1D404.jpg",
        "imageSourcePage": "https://www.ad.tsinghua.edu.cn/info/1206/24504.htm",
        "imageCredit": "清华大学美术学院：《【历代名师】乔十光漆画展·光之历程篇作品解读》（2022-04-01）"
      }
    ],
    "sources": [
      {
        "label": "清华大学美术学院：《【历代名师】乔十光漆画展·光之历程篇作品解读》（2022-04-01）",
        "url": "https://www.ad.tsinghua.edu.cn/info/1206/24504.htm",
        "n": 7
      },
      {
        "label": "清华大学新闻网：《“漆墨春秋——乔十光漆画艺术五十年全国巡展”在山东美术馆展出》（2021-08-11）",
        "url": "https://www.tsinghua.edu.cn/info/1181/86181.htm",
        "n": 8
      }
    ]
  },
  {
    "slug": "gan-erke",
    "name": "甘而可",
    "englishName": "Gan Erke",
    "eraOrGeneration": "当代（1955 年生），徽州漆器髹饰技艺传承人",
    "regionOrAffiliation": "安徽黄山屯溪；甘而可漆艺工作室（紫盖亭）",
    "craftFocus": [
      "徽州漆器髹饰技艺",
      "犀皮漆",
      "漆砂砚",
      "刻漆",
      "脱胎漆器"
    ],
    "featured": false,
    "summary": "甘而可是第三批国家级非物质文化遗产项目“漆器髹饰技艺（徽州漆器髹饰技艺）”代表性传承人、中国工艺美术大师。他致力于恢复濒临失传的徽州传统犀皮漆与漆砂砚，尝试以黄金入漆，作品崇尚宋元之美。",
    "biography": "男，1955 年 3 月生，安徽黄山屯溪人。14 岁开始学做木工；1979 年进入屯溪漆器工艺厂，师从汪福林、俞金海学习漆器工艺。此后在屯溪工艺美术研究所工作 3 年，辞职后在屯溪老街开设文房四宝店“集雅斋”。1996 年恩师俞金海离世；2001 年关店，在自家院中“紫盖亭”潜心钻研失传的犀皮漆。2012 年成立而可漆艺工作室；2015 年工作室被评为“安徽省非物质文化遗产传习基地”；被中国艺术研究院研究生院聘为硕士研究生导师。《人民日报海外版》称其多件作品被故宫博物院、中国国家博物馆、大英博物馆、美国大都会艺术博物馆等收藏。",
    "works": [
      {
        "title": "红金斑菠萝漆大捧盒",
        "year": null,
        "medium": "红金斑菠萝漆",
        "dimensions": null,
        "exhibitionOrCollection": "北京故宫博物院收藏",
        "note": "非遗网所列。",
        "sourceUrl": "https://www.ihchina.cn/ccr_detail/3137.html",
        "sourceName": "中国非物质文化遗产网·中国非物质文化遗产数字博物馆：甘而可（徽州漆器髹饰技艺代表性传承人）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "金绿斑犀皮漆天球瓶",
        "year": null,
        "medium": "犀皮漆",
        "dimensions": null,
        "exhibitionOrCollection": "中国国家博物馆收藏",
        "note": "非遗网所列；《人民日报海外版》称展厅中央陈列的“绿金斑犀皮漆天球瓶”曾在东京展出，名称表述略有差异。",
        "sourceUrl": "https://www.ihchina.cn/ccr_detail/3137.html",
        "sourceName": "中国非物质文化遗产网·中国非物质文化遗产数字博物馆：甘而可（徽州漆器髹饰技艺代表性传承人）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "红金斑犀皮漆天地盖盒",
        "year": null,
        "medium": "犀皮漆",
        "dimensions": null,
        "exhibitionOrCollection": "英国大英博物馆收藏",
        "note": "非遗网所列。",
        "sourceUrl": "https://www.ihchina.cn/ccr_detail/3137.html",
        "sourceName": "中国非物质文化遗产网·中国非物质文化遗产数字博物馆：甘而可（徽州漆器髹饰技艺代表性传承人）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "《群仙祝寿图》刻漆屏风（12 扇）",
        "year": null,
        "medium": "刻漆",
        "dimensions": "12 扇",
        "exhibitionOrCollection": null,
        "note": "《人民日报海外版》：甘而可创作的第一件漆艺作品，以任伯年《群仙祝寿图》为底本，倾注近一年心血。",
        "sourceUrl": "https://paper.people.com.cn/hwbwap/html/2021-04/27/content_3045715.htm",
        "sourceName": "人民日报海外版：《国家级非遗传承人甘而可：让世界看到中国漆器之美》（2021-04-27）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "红金斑犀皮漆荷叶盖罐",
        "year": null,
        "medium": "犀皮漆",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "《人民日报海外版》图片说明。",
        "sourceUrl": "https://paper.people.com.cn/hwbwap/html/2021-04/27/content_3045715.htm",
        "sourceName": "人民日报海外版：《国家级非遗传承人甘而可：让世界看到中国漆器之美》（2021-04-27）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "绿金斑犀皮漆菱花盒",
        "year": null,
        "medium": "犀皮漆",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "《人民日报海外版》图片说明及正文。",
        "sourceUrl": "https://paper.people.com.cn/hwbwap/html/2021-04/27/content_3045715.htm",
        "sourceName": "人民日报海外版：《国家级非遗传承人甘而可：让世界看到中国漆器之美》（2021-04-27）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "玳瑁斑犀皮漆碗",
        "year": null,
        "medium": "犀皮漆",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "《人民日报海外版》图片说明。",
        "sourceUrl": "https://paper.people.com.cn/hwbwap/html/2021-04/27/content_3045715.htm",
        "sourceName": "人民日报海外版：《国家级非遗传承人甘而可：让世界看到中国漆器之美》（2021-04-27）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "红金斑犀皮漆六方大瓶",
        "year": null,
        "medium": "犀皮漆",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "《人民日报海外版》正文提及。",
        "sourceUrl": "https://paper.people.com.cn/hwbwap/html/2021-04/27/content_3045715.htm",
        "sourceName": "人民日报海外版：《国家级非遗传承人甘而可：让世界看到中国漆器之美》（2021-04-27）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "红金斑犀皮漆大圆盒",
        "year": null,
        "medium": "犀皮漆",
        "dimensions": null,
        "exhibitionOrCollection": "故宫博物院收藏同款作品（据甘而可所述）",
        "note": "《人民日报海外版》：盒盖提起再盖上后缓缓沉降，接缝平滑如丝线。",
        "sourceUrl": "https://paper.people.com.cn/hwbwap/html/2021-04/27/content_3045715.htm",
        "sourceName": "人民日报海外版：《国家级非遗传承人甘而可：让世界看到中国漆器之美》（2021-04-27）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      }
    ],
    "sources": [
      {
        "label": "中国非物质文化遗产网·中国非物质文化遗产数字博物馆：甘而可（徽州漆器髹饰技艺代表性传承人）",
        "url": "https://www.ihchina.cn/ccr_detail/3137.html",
        "n": 9
      },
      {
        "label": "人民日报海外版：《国家级非遗传承人甘而可：让世界看到中国漆器之美》（2021-04-27）",
        "url": "https://paper.people.com.cn/hwbwap/html/2021-04/27/content_3045715.htm",
        "n": 10
      }
    ]
  },
  {
    "slug": "tang-mingxiu",
    "name": "唐明修",
    "englishName": "Tang Mingxiu",
    "eraOrGeneration": "当代（1958 年生），福建漆画与当代漆艺代表人物",
    "regionOrAffiliation": "福建福州（北峰“漆园”）；中国美术学院、福建省美术馆",
    "craftFocus": [
      "漆画",
      "脱胎漆器",
      "断纹",
      "漆立体",
      "大型漆壁画"
    ],
    "featured": false,
    "summary": "唐明修 1958 年生于福州，长期在福建省美术馆工作，2005 年应中国美术学院院长许江之邀，参与建立中国第一个本科和硕士漆艺专业。他在福州北峰山上营建“漆园”，以《断纹系列》《锦衣》系列等探索漆的时间性与物质性。",
    "biography": "1958 年生于中国福州；1978 年毕业于福建工艺美术学校；1978 年至 2005 年于福建省美术馆工作；1985 年至 1987 年结业于中央工艺美术学院。艺术中国（2015）介绍其时任福建省美术馆馆长、中国美术家协会漆画艺术委员会副主任、中国美术学院中国漆艺术研究中心主任。1984 年第六届全国美展获银奖。1994 年在福州北峰海拔 360 多米的山上修建工作室“漆园”，“漆园”二字为王世襄所题。2005 年到中国美术学院建立中国第一个本科和硕士的漆艺专业，十年间培养学生百余人。",
    "works": [
      {
        "title": "能盛水的钵",
        "year": null,
        "medium": null,
        "dimensions": null,
        "exhibitionOrCollection": "良渚博物院“不朽——大漆艺术五千年”临展",
        "note": "良渚博物院页面图注。",
        "sourceUrl": "https://www.lzmuseum.cn/MeiTiBaoDao/20249434399.html",
        "sourceName": "良渚博物院：《“漆人”唐明修》（2024-02-05）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "断纹系列",
        "year": null,
        "medium": "人为制造断纹",
        "dimensions": null,
        "exhibitionOrCollection": "良渚博物院“不朽——大漆艺术五千年”临展",
        "note": "凤凰网文章：唐明修的“断纹”是用人工的方法，制造出只有时间才能制造的痕迹。",
        "sourceUrl": "https://www.lzmuseum.cn/MeiTiBaoDao/20249434399.html",
        "sourceName": "良渚博物院：《“漆人”唐明修》（2024-02-05）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "花器",
        "year": null,
        "medium": null,
        "dimensions": null,
        "exhibitionOrCollection": "良渚博物院“不朽——大漆艺术五千年”临展",
        "note": "良渚博物院页面图注。",
        "sourceUrl": "https://www.lzmuseum.cn/MeiTiBaoDao/20249434399.html",
        "sourceName": "良渚博物院：《“漆人”唐明修》（2024-02-05）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "这里有你的影子",
        "year": null,
        "medium": null,
        "dimensions": null,
        "exhibitionOrCollection": "良渚博物院“不朽——大漆艺术五千年”临展",
        "note": "良渚博物院页面图注。",
        "sourceUrl": "https://www.lzmuseum.cn/MeiTiBaoDao/20249434399.html",
        "sourceName": "良渚博物院：《“漆人”唐明修》（2024-02-05）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "白云悠悠",
        "year": null,
        "medium": null,
        "dimensions": null,
        "exhibitionOrCollection": "良渚博物院“不朽——大漆艺术五千年”临展",
        "note": "良渚博物院页面图注。",
        "sourceUrl": "https://www.lzmuseum.cn/MeiTiBaoDao/20249434399.html",
        "sourceName": "良渚博物院：《“漆人”唐明修》（2024-02-05）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "卓玛",
        "year": null,
        "medium": null,
        "dimensions": null,
        "exhibitionOrCollection": "良渚博物院“不朽——大漆艺术五千年”临展",
        "note": "良渚博物院页面图注。",
        "sourceUrl": "https://www.lzmuseum.cn/MeiTiBaoDao/20249434399.html",
        "sourceName": "良渚博物院：《“漆人”唐明修》（2024-02-05）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "禅板",
        "year": null,
        "medium": null,
        "dimensions": null,
        "exhibitionOrCollection": "良渚博物院“不朽——大漆艺术五千年”临展",
        "note": "良渚博物院页面图注。艺术中国载作品《禅板·红/黑》于 2010 年被美国亚洲文化学院收藏，是否为同一作品未核实。",
        "sourceUrl": "https://www.lzmuseum.cn/MeiTiBaoDao/20249434399.html",
        "sourceName": "良渚博物院：《“漆人”唐明修》（2024-02-05）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "山水",
        "year": null,
        "medium": null,
        "dimensions": null,
        "exhibitionOrCollection": "良渚博物院“不朽——大漆艺术五千年”临展",
        "note": "良渚博物院页面图注。",
        "sourceUrl": "https://www.lzmuseum.cn/MeiTiBaoDao/20249434399.html",
        "sourceName": "良渚博物院：《“漆人”唐明修》（2024-02-05）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "《锦衣》系列",
        "year": null,
        "medium": "在麻布上直接让漆留下痕迹",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "凤凰网文章：灵感据说来自一批刚刚出土的织物。",
        "sourceUrl": "https://cci.ifeng.com/c/82SxT7AOiYQ",
        "sourceName": "凤凰网文化：《中国漆艺第一人：创办新院系，58岁被判脑死亡，活过来继续牛》",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "《敦煌》主题漆画（一批）",
        "year": "1986 年展出",
        "medium": "漆画",
        "dimensions": null,
        "exhibitionOrCollection": "1986 年日本展览",
        "note": "凤凰网文章：两次前往敦煌后创作。",
        "sourceUrl": "https://cci.ifeng.com/c/82SxT7AOiYQ",
        "sourceName": "凤凰网文化：《中国漆艺第一人：创办新院系，58岁被判脑死亡，活过来继续牛》",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "大碗（漆园中直径超过六米）",
        "year": "持续制作 20 多年",
        "medium": "福州传统脱胎漆器工艺，逐年层层上漆",
        "dimensions": "直径超过六米",
        "exhibitionOrCollection": "福州北峰“漆园”",
        "note": "凤凰网文章描述。",
        "sourceUrl": "https://cci.ifeng.com/c/82SxT7AOiYQ",
        "sourceName": "凤凰网文化：《中国漆艺第一人：创办新院系，58岁被判脑死亡，活过来继续牛》",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "云水间（漆屏风两组）",
        "year": "2010 年",
        "medium": "漆屏风",
        "dimensions": null,
        "exhibitionOrCollection": "上海世博会中国馆",
        "note": "艺术中国所列。",
        "sourceUrl": "http://art.china.cn/huodong/2015-07/09/content_8057687.htm",
        "sourceName": "艺术中国：唐明修 艺术家介绍（2015-07-09）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "福州古城（大型漆壁画）",
        "year": "2009 年",
        "medium": "漆壁画",
        "dimensions": null,
        "exhibitionOrCollection": "福州镇海楼",
        "note": "艺术中国所列。",
        "sourceUrl": "http://art.china.cn/huodong/2015-07/09/content_8057687.htm",
        "sourceName": "艺术中国：唐明修 艺术家介绍（2015-07-09）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      }
    ],
    "sources": [
      {
        "label": "艺术中国：唐明修 艺术家介绍（2015-07-09）",
        "url": "http://art.china.cn/huodong/2015-07/09/content_8057687.htm",
        "n": 13
      },
      {
        "label": "良渚博物院：《“漆人”唐明修》（2024-02-05）",
        "url": "https://www.lzmuseum.cn/MeiTiBaoDao/20249434399.html",
        "n": 11
      },
      {
        "label": "凤凰网文化：《中国漆艺第一人：创办新院系，58岁被判脑死亡，活过来继续牛》",
        "url": "https://cci.ifeng.com/c/82SxT7AOiYQ",
        "n": 12
      }
    ]
  },
  {
    "slug": "shen-kelong",
    "name": "沈克龙",
    "englishName": "Shen Kelong",
    "eraOrGeneration": "当代（1964 年生）",
    "regionOrAffiliation": "出生于江苏南京，现居福建福州；职业艺术家",
    "craftFocus": [
      "漆画",
      "大漆抽象",
      "木构件髹缮（《拾遗》系列）"
    ],
    "featured": false,
    "summary": "沈克龙 1964 年出生于江苏南京，1989 年从南京艺术学院壁画专业毕业后来到福州接触大漆。漆画《花事千年》获第十二届全国美展银奖；“漆彩天府”展览介绍称其多幅作品被中国美术馆收藏。",
    "biography": "1964 年出生于江苏南京，自幼研习书法。1989 年从南京艺术学院壁画专业毕业后，来到福州开始接触大漆工艺，初期饱受漆过敏困扰。职业艺术家，中国美术家协会会员。2002 年漆画《浮华》获全国首届漆画展优秀奖；2009 年漆画《谁家院》获第十一届全国美展提名奖；2014 年漆画《花事千年》获第十二届全国美展银奖。2025 年在福州悠美术馆与周雄波举办“近山”双个展。",
    "works": [
      {
        "title": "浮华",
        "year": "2002 年获奖",
        "medium": "漆画",
        "dimensions": null,
        "exhibitionOrCollection": "全国首届漆画展优秀奖",
        "note": "福州新闻网。",
        "sourceUrl": "http://news.fznews.com.cn/fzyw/20260115/R493M7LZ10.shtml",
        "sourceName": "福州新闻网（福州晚报）：《沈克龙：以漆为媒绘就东方韵》（2026-01-15）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "谁家院",
        "year": "2009 年",
        "medium": "漆画",
        "dimensions": null,
        "exhibitionOrCollection": "第十一届全国美展提名奖",
        "note": "福州新闻网。",
        "sourceUrl": "http://news.fznews.com.cn/fzyw/20260115/R493M7LZ10.shtml",
        "sourceName": "福州新闻网（福州晚报）：《沈克龙：以漆为媒绘就东方韵》（2026-01-15）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "花事千年",
        "year": "2014 年",
        "medium": "漆画",
        "dimensions": null,
        "exhibitionOrCollection": "第十二届全国美展银奖",
        "note": "福州新闻网。",
        "sourceUrl": "http://news.fznews.com.cn/fzyw/20260115/R493M7LZ10.shtml",
        "sourceName": "福州新闻网（福州晚报）：《沈克龙：以漆为媒绘就东方韵》（2026-01-15）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "汉赋",
        "year": null,
        "medium": "以黑红两种大漆为主色调",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "以楚汉艺术为创作背景，尝试融合西方抽象表现形式与东方精神内核。",
        "sourceUrl": "http://news.fznews.com.cn/fzyw/20260115/R493M7LZ10.shtml",
        "sourceName": "福州新闻网（福州晚报）：《沈克龙：以漆为媒绘就东方韵》（2026-01-15）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "《拾遗》系列",
        "year": null,
        "medium": "以木构件为基础，拆解后重新髹缮",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "福州新闻网称其为沈克龙解构传统、创新表达的代表之作。",
        "sourceUrl": "http://news.fznews.com.cn/fzyw/20260115/R493M7LZ10.shtml",
        "sourceName": "福州新闻网（福州晚报）：《沈克龙：以漆为媒绘就东方韵》（2026-01-15）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "派江吻海",
        "year": "2024 年受邀创作",
        "medium": "大型漆画",
        "dimensions": "长 12 米",
        "exhibitionOrCollection": "福州市文化馆",
        "note": "画中镇海楼、乌塔、白塔等福州地标在云气纹中铺展。",
        "sourceUrl": "http://news.fznews.com.cn/fzyw/20260115/R493M7LZ10.shtml",
        "sourceName": "福州新闻网（福州晚报）：《沈克龙：以漆为媒绘就东方韵》（2026-01-15）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "观自在",
        "year": null,
        "medium": "漆画",
        "dimensions": "50cm × 40cm",
        "exhibitionOrCollection": "漆彩天府——全国漆画邀请展",
        "note": "展览作品欣赏页图注。",
        "sourceUrl": "https://www.163.com/dy/article/LC3DAFAT0514FGQ7.html",
        "sourceName": "网易订阅·艺术与绘画：《漆彩天府——全国漆画邀请展作品欣赏》（2026-11-19）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "《松风》系列",
        "year": null,
        "medium": "大漆",
        "dimensions": null,
        "exhibitionOrCollection": "“近山——沈克龙&周雄波双个展”，福州悠美术馆（2025）",
        "note": "以武夷山为灵感。",
        "sourceUrl": "https://www.arthing.org/archives/2025/01/3328063.html",
        "sourceName": "ARThing艺术活：《福州｜近山——沈克龙&周雄波双个展》（展期 2025-01-19—04-18）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "武夷志",
        "year": "九十年代初入武夷之后",
        "medium": null,
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "ARThing 文章提及，未说明媒介是否为漆，仅作相关创作线索。",
        "sourceUrl": "https://www.arthing.org/archives/2025/01/3328063.html",
        "sourceName": "ARThing艺术活：《福州｜近山——沈克龙&周雄波双个展》（展期 2025-01-19—04-18）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      }
    ],
    "sources": [
      {
        "label": "福州新闻网（福州晚报）：《沈克龙：以漆为媒绘就东方韵》（2026-01-15）",
        "url": "http://news.fznews.com.cn/fzyw/20260115/R493M7LZ10.shtml",
        "n": 14
      },
      {
        "label": "ARThing艺术活：《福州｜近山——沈克龙&周雄波双个展》（展期 2025-01-19—04-18）",
        "url": "https://www.arthing.org/archives/2025/01/3328063.html",
        "n": 16
      },
      {
        "label": "网易订阅·艺术与绘画：《漆彩天府——全国漆画邀请展作品欣赏》（2026-11-19）",
        "url": "https://www.163.com/dy/article/LC3DAFAT0514FGQ7.html",
        "n": 15
      }
    ]
  },
  {
    "slug": "yin-chengzhong",
    "name": "尹呈忠",
    "englishName": "Yin Chengzhong",
    "eraOrGeneration": "20 世纪 80 年代漆画独立历程的同代画家",
    "regionOrAffiliation": "江西（早期）；上海，华东师范大学（原美术学系教授）",
    "craftFocus": [
      "漆画",
      "瓦灰与大漆抽象",
      "意象表现"
    ],
    "featured": false,
    "summary": "尹呈忠毕业于浙江美术学院（现中国美术学院）油画系，1982 年在江西省工艺美术研究所开始做漆画。《静静的鄱阳湖》获第六届全国美展优秀作品奖，此后从借鉴工笔花鸟的漆画走向以瓦灰与大漆为本体的意象、抽象表现。",
    "biography": "恢复高考后最早考进浙江美术学院的那批画家，油画系专业出身。1982 年刚从中国美院毕业分配到江西，江西省工艺美术研究所的陈圣谋邀其做漆画。原为华东师范大学美术学系教授，上海美协首任漆画艺委会主任。2021 年上海普陀区美术馆举办“国风——尹呈忠漆艺术展”，策展人张晓凌称其“既是传统漆画的破局者，又是当代漆艺术的开拓者”。",
    "works": [
      {
        "title": "锤炼",
        "year": "1982 年",
        "medium": "合成漆、综合材料",
        "dimensions": "45×45cm",
        "exhibitionOrCollection": null,
        "note": "尚辉文章图注。",
        "sourceUrl": "https://www.163.com/dy/article/GMJ7PRHQ0514FHED.html",
        "sourceName": "网易订阅·中国美术报网：尚辉《简朴图式中的漆语挑战——尹呈忠的漆艺术》（2021-10-18）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "百合",
        "year": "1983 年",
        "medium": "合成漆、综合材料",
        "dimensions": "47×56cm",
        "exhibitionOrCollection": null,
        "note": "尚辉文章图注。",
        "sourceUrl": "https://www.163.com/dy/article/GMJ7PRHQ0514FHED.html",
        "sourceName": "网易订阅·中国美术报网：尚辉《简朴图式中的漆语挑战——尹呈忠的漆艺术》（2021-10-18）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "静静的鄱阳湖",
        "year": "1984 年",
        "medium": "合成漆、综合材料",
        "dimensions": "66×100cm",
        "exhibitionOrCollection": "第六届全国美展优秀作品奖",
        "note": "尚辉文章。",
        "sourceUrl": "https://www.163.com/dy/article/GMJ7PRHQ0514FHED.html",
        "sourceName": "网易订阅·中国美术报网：尚辉《简朴图式中的漆语挑战——尹呈忠的漆艺术》（2021-10-18）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "赤裸的土地",
        "year": "1984 年",
        "medium": "合成漆、综合材料",
        "dimensions": "60×60cm",
        "exhibitionOrCollection": null,
        "note": "尚辉文章图注。",
        "sourceUrl": "https://www.163.com/dy/article/GMJ7PRHQ0514FHED.html",
        "sourceName": "网易订阅·中国美术报网：尚辉《简朴图式中的漆语挑战——尹呈忠的漆艺术》（2021-10-18）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "幽篁",
        "year": "1985 年",
        "medium": "合成漆、综合材料",
        "dimensions": "119×100cm",
        "exhibitionOrCollection": "首届中国漆画作品展（中国美术馆，1986 年）优秀作品奖",
        "note": "尚辉文章。",
        "sourceUrl": "https://www.163.com/dy/article/GMJ7PRHQ0514FHED.html",
        "sourceName": "网易订阅·中国美术报网：尚辉《简朴图式中的漆语挑战——尹呈忠的漆艺术》（2021-10-18）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "流年系列 No.9",
        "year": "1986 年",
        "medium": "合成漆、综合材料",
        "dimensions": "32×32cm",
        "exhibitionOrCollection": null,
        "note": "尚辉文章图注。",
        "sourceUrl": "https://www.163.com/dy/article/GMJ7PRHQ0514FHED.html",
        "sourceName": "网易订阅·中国美术报网：尚辉《简朴图式中的漆语挑战——尹呈忠的漆艺术》（2021-10-18）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "开拓者",
        "year": "1987 年",
        "medium": "合成漆、综合材料",
        "dimensions": "66×60cm",
        "exhibitionOrCollection": null,
        "note": "尚辉文章图注。",
        "sourceUrl": "https://www.163.com/dy/article/GMJ7PRHQ0514FHED.html",
        "sourceName": "网易订阅·中国美术报网：尚辉《简朴图式中的漆语挑战——尹呈忠的漆艺术》（2021-10-18）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "熵系列 No.10",
        "year": "1988 年",
        "medium": "合成漆、综合材料",
        "dimensions": "46×55cm",
        "exhibitionOrCollection": null,
        "note": "尚辉文章图注。",
        "sourceUrl": "https://www.163.com/dy/article/GMJ7PRHQ0514FHED.html",
        "sourceName": "网易订阅·中国美术报网：尚辉《简朴图式中的漆语挑战——尹呈忠的漆艺术》（2021-10-18）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "生成 No.1",
        "year": "1988 年",
        "medium": "合成漆、综合材料",
        "dimensions": "55×61cm",
        "exhibitionOrCollection": null,
        "note": "尚辉文章图注。",
        "sourceUrl": "https://www.163.com/dy/article/GMJ7PRHQ0514FHED.html",
        "sourceName": "网易订阅·中国美术报网：尚辉《简朴图式中的漆语挑战——尹呈忠的漆艺术》（2021-10-18）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "物语一号",
        "year": "2004 年",
        "medium": "合成漆、大漆、综合材料",
        "dimensions": "45×60cm",
        "exhibitionOrCollection": null,
        "note": "尚辉文章图注。",
        "sourceUrl": "https://www.163.com/dy/article/GMJ7PRHQ0514FHED.html",
        "sourceName": "网易订阅·中国美术报网：尚辉《简朴图式中的漆语挑战——尹呈忠的漆艺术》（2021-10-18）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "漆殇系列 No.2",
        "year": "2007 年",
        "medium": "合成漆、大漆、综合材料",
        "dimensions": "46×40cm",
        "exhibitionOrCollection": null,
        "note": "尚辉文章图注。",
        "sourceUrl": "https://www.163.com/dy/article/GMJ7PRHQ0514FHED.html",
        "sourceName": "网易订阅·中国美术报网：尚辉《简朴图式中的漆语挑战——尹呈忠的漆艺术》（2021-10-18）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "梦不周",
        "year": "2011 年",
        "medium": "合成漆、大漆、综合材料",
        "dimensions": "90×83cm",
        "exhibitionOrCollection": null,
        "note": "尚辉文章图注。",
        "sourceUrl": "https://www.163.com/dy/article/GMJ7PRHQ0514FHED.html",
        "sourceName": "网易订阅·中国美术报网：尚辉《简朴图式中的漆语挑战——尹呈忠的漆艺术》（2021-10-18）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "斫畲",
        "year": "2017 年",
        "medium": "大漆、瓦灰、麻",
        "dimensions": "160×120cm",
        "exhibitionOrCollection": null,
        "note": "尚辉文章图注。",
        "sourceUrl": "https://www.163.com/dy/article/GMJ7PRHQ0514FHED.html",
        "sourceName": "网易订阅·中国美术报网：尚辉《简朴图式中的漆语挑战——尹呈忠的漆艺术》（2021-10-18）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      }
    ],
    "sources": [
      {
        "label": "网易订阅·中国美术报网：尚辉《简朴图式中的漆语挑战——尹呈忠的漆艺术》（2021-10-18）",
        "url": "https://www.163.com/dy/article/GMJ7PRHQ0514FHED.html",
        "n": 17
      },
      {
        "label": "新民网：《看他的40年创作道路，了解浓缩版的漆艺术史》（2021-10-22）",
        "url": "http://newsxmwb.xinmin.cn/wentihui/wtsh/2021/10/22/32048757.html",
        "n": 18
      }
    ]
  },
  {
    "slug": "zhong-sheng",
    "name": "钟声",
    "englishName": "Zhong Sheng",
    "eraOrGeneration": "当代",
    "regionOrAffiliation": "生于辽宁鞍山；北京工业大学艺术设计学院工艺美术系教授、系主任",
    "craftFocus": [
      "当代漆艺",
      "古瓷片与大漆再造物",
      "大漆葫芦",
      "漆艺展览策划"
    ],
    "featured": false,
    "summary": "钟声毕业于清华美院（原中央工艺美术学院），硕士毕业于韩国培材大学漆艺专业，现任北京工业大学艺术设计学院工艺美术系主任、教授。他以古瓷残片与大漆结合的“再造物”系列著称，并策划了“东方精神”系列漆艺展。",
    "biography": "毕业于清华美院（原中央工艺美术学院），硕士毕业于韩国培材大学漆艺专业。现任北京工业大学艺术设计学院工艺美术系系主任、教授、硕士生导师，研究方向为漆艺创作、漆文物修复、传统漆工艺的当代转换。中国美术家协会会员，中国工艺美术学会漆文化委员会副主任，北京美协漆画艺委会副主任兼秘书长。新华网报道称 2012 年由钟声教授策划“东方精神漆艺学术提名展”。",
    "works": [
      {
        "title": "悠游",
        "year": null,
        "medium": "宋代古瓷片拼接与黑漆再造",
        "dimensions": null,
        "exhibitionOrCollection": null,
        "note": "雅昌文章：一半由古瓷片拼接再造，一条黑色的鱼游曳其上；另一半以黑漆再造。",
        "sourceUrl": "https://news.artron.net/20141223/n758294.html",
        "sourceName": "雅昌艺术网：《【欣赏】钟声：再造物》（2014-12-23）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "影青",
        "year": "2012 年",
        "medium": "古瓷片,生漆,亚光黑漆,麻,布",
        "dimensions": "三件：（1）直径 12.4cm 高 6.7cm；（2）直径 13.1cm 高 6.8cm；（3）直径 12.9cm 高 6.8cm",
        "exhibitionOrCollection": null,
        "note": "雅昌文章图注。",
        "sourceUrl": "https://news.artron.net/20141223/n758294.html",
        "sourceName": "雅昌艺术网：《【欣赏】钟声：再造物》（2014-12-23）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "解元",
        "year": "2012 年",
        "medium": "古瓷片,生漆,亚光黑漆,麻,布",
        "dimensions": "三件：（1）直径 10.7cm；（2）直径 10.5cm；（3）直径 10.8cm，高均 4.9cm",
        "exhibitionOrCollection": null,
        "note": "雅昌文章图注。",
        "sourceUrl": "https://news.artron.net/20141223/n758294.html",
        "sourceName": "雅昌艺术网：《【欣赏】钟声：再造物》（2014-12-23）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "语墨",
        "year": "2011 年",
        "medium": "宋代磁州窑瓷片,生漆,亚光黑漆,麻,布",
        "dimensions": "直径 16.1cm 高 5.4cm",
        "exhibitionOrCollection": null,
        "note": "雅昌文章图注。",
        "sourceUrl": "https://news.artron.net/20141223/n758294.html",
        "sourceName": "雅昌艺术网：《【欣赏】钟声：再造物》（2014-12-23）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "青心",
        "year": "2013 年",
        "medium": "瓷片,生漆,亚光黑漆,麻,布",
        "dimensions": "直径 23cm 高 11cm",
        "exhibitionOrCollection": null,
        "note": "雅昌文章图注。",
        "sourceUrl": "https://news.artron.net/20141223/n758294.html",
        "sourceName": "雅昌艺术网：《【欣赏】钟声：再造物》（2014-12-23）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "微漾",
        "year": "2013 年",
        "medium": "瓷片,生漆,亚光黑漆,麻,布",
        "dimensions": "直径 26cm 高 3cm",
        "exhibitionOrCollection": null,
        "note": "雅昌文章图注。",
        "sourceUrl": "https://news.artron.net/20141223/n758294.html",
        "sourceName": "雅昌艺术网：《【欣赏】钟声：再造物》（2014-12-23）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "无界",
        "year": "2012 年",
        "medium": "清代青花瓷片,生漆,亚光黑漆,麻,布",
        "dimensions": "直径 20.2cm 高 7.9cm",
        "exhibitionOrCollection": null,
        "note": "雅昌文章图注。",
        "sourceUrl": "https://news.artron.net/20141223/n758294.html",
        "sourceName": "雅昌艺术网：《【欣赏】钟声：再造物》（2014-12-23）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "掩映",
        "year": "2013 年",
        "medium": "瓷片,生漆,亚光黑漆,麻,布",
        "dimensions": "直径 9.1cm 高 9.5cm",
        "exhibitionOrCollection": null,
        "note": "雅昌文章图注。",
        "sourceUrl": "https://news.artron.net/20141223/n758294.html",
        "sourceName": "雅昌艺术网：《【欣赏】钟声：再造物》（2014-12-23）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "斜倚",
        "year": "2013 年",
        "medium": "瓷片,生漆,亚光黑漆,麻,布",
        "dimensions": "直径 36cm 高 6cm",
        "exhibitionOrCollection": null,
        "note": "雅昌文章图注。",
        "sourceUrl": "https://news.artron.net/20141223/n758294.html",
        "sourceName": "雅昌艺术网：《【欣赏】钟声：再造物》（2014-12-23）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "南渡",
        "year": "2013 年",
        "medium": "磁州窑瓷片、生漆、亚光黑漆、瓦灰、夏布",
        "dimensions": "直径 18cm 高 9cm",
        "exhibitionOrCollection": null,
        "note": "雅昌文章图注。",
        "sourceUrl": "https://news.artron.net/20141223/n758294.html",
        "sourceName": "雅昌艺术网：《【欣赏】钟声：再造物》（2014-12-23）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "禅风",
        "year": "2013 年",
        "medium": "汝窑瓷片、生漆、亚光黑漆、瓦灰、夏布",
        "dimensions": "直径 9.8cm 高 4.5cm",
        "exhibitionOrCollection": null,
        "note": "雅昌文章图注。",
        "sourceUrl": "https://news.artron.net/20141223/n758294.html",
        "sourceName": "雅昌艺术网：《【欣赏】钟声：再造物》（2014-12-23）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "磁韵",
        "year": "2013 年",
        "medium": "磁州窑瓷片,生漆,亚光黑漆,麻,布",
        "dimensions": "直径 21.4cm 高 11.8cm",
        "exhibitionOrCollection": null,
        "note": "雅昌文章图注。",
        "sourceUrl": "https://news.artron.net/20141223/n758294.html",
        "sourceName": "雅昌艺术网：《【欣赏】钟声：再造物》（2014-12-23）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "渡缘",
        "year": "2013 年",
        "medium": "磁州窑瓷片、生漆、亚光黑漆、瓦灰、夏布",
        "dimensions": "直径 18.5cm 高 15.5cm",
        "exhibitionOrCollection": null,
        "note": "雅昌文章图注。",
        "sourceUrl": "https://news.artron.net/20141223/n758294.html",
        "sourceName": "雅昌艺术网：《【欣赏】钟声：再造物》（2014-12-23）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "凡尘",
        "year": "2013 年",
        "medium": "磁州窑瓷片、生漆、亚光黑漆、瓦灰、夏布",
        "dimensions": "直径 22cm 高 15.7cm",
        "exhibitionOrCollection": null,
        "note": "雅昌文章图注。",
        "sourceUrl": "https://news.artron.net/20141223/n758294.html",
        "sourceName": "雅昌艺术网：《【欣赏】钟声：再造物》（2014-12-23）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      }
    ],
    "sources": [
      {
        "label": "雅昌艺术网：《【欣赏】钟声：再造物》（2014-12-23）",
        "url": "https://news.artron.net/20141223/n758294.html",
        "n": 19
      },
      {
        "label": "ARThing艺术活：《北京｜无一物中无尽藏——共同艺术中心三人展》（展期 2025-05-29—07-02）",
        "url": "https://www.arthing.org/archives/2025/05/0034727.html",
        "n": 20
      },
      {
        "label": "新华网书画：《“东方精神2026当代漆艺术作品展”在北京工业大学开幕》",
        "url": "https://www.news.cn/shuhua/20260921/bbbd0ccd6b1b48fabc851b80db48f88f/c.html",
        "n": 21
      }
    ]
  },
  {
    "slug": "tang-zhiyi",
    "name": "汤志义",
    "englishName": "Tang Zhiyi",
    "eraOrGeneration": "当代",
    "regionOrAffiliation": "福建；厦门大学艺术学院教授、博士生导师",
    "craftFocus": [
      "漆画",
      "惠安女系列",
      "《中华璧》系列",
      "瓦灰与金属箔"
    ],
    "featured": false,
    "summary": "汤志义是厦门大学艺术学院教授、博士生导师，中国美术家协会漆画艺委会副主任兼秘书长。2004 年漆画《渔舟飘至》获第十届全国美展金奖；此后创作《时间的尘埃》《锦灰》《撞击》《中华璧》等系列。",
    "biography": "厦门大学艺术学院教授、博士生导师，厦门大学艺术研究所常务副所长；中国美术家协会理事、中国国家画院研究员、中国美术家协会漆画艺委会副主任兼秘书长（据“漆彩天府”展览页与文化视界文章）。学画出身，初学壁画、漆画、油画，三十岁时重新画漆画。金奖之后，曾到中央美术学院胡伟教授的材料艺术工作室研究漆材料，并在福州脱胎漆器作坊跟随老师傅学习工序和技法。",
    "works": [
      {
        "title": "渔舟飘至",
        "year": "2004 年",
        "medium": "合成漆、金属箔、蛋壳、麻布",
        "dimensions": "180cm×135cm",
        "exhibitionOrCollection": "第十届全国美术作品展金奖",
        "note": "由此开启惠安女系列。",
        "sourceUrl": "https://www.culturechina.cn/art/271217.html",
        "sourceName": "文化视界：《汤志义·漆画 | 对创作者而言，比勤奋更高的是热爱和信仰》（2024-09-24）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "时间的尘埃-1",
        "year": "2015 年",
        "medium": "大漆,瓦灰,苎麻,金属箔",
        "dimensions": "180 x 200 cm",
        "exhibitionOrCollection": null,
        "note": "文化视界图注。",
        "sourceUrl": "https://www.culturechina.cn/art/271217.html",
        "sourceName": "文化视界：《汤志义·漆画 | 对创作者而言，比勤奋更高的是热爱和信仰》（2024-09-24）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "时间的尘埃-5",
        "year": "2018 年",
        "medium": "大漆、夏布、金属箔、瓦灰,木胎",
        "dimensions": "150cm×360cm",
        "exhibitionOrCollection": null,
        "note": "文化视界图注。",
        "sourceUrl": "https://www.culturechina.cn/art/271217.html",
        "sourceName": "文化视界：《汤志义·漆画 | 对创作者而言，比勤奋更高的是热爱和信仰》（2024-09-24）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "锦灰系列",
        "year": "2017 年",
        "medium": "大漆、夏布、金属箔、瓦灰,木胎",
        "dimensions": "150 x 250 cm",
        "exhibitionOrCollection": null,
        "note": "文化视界图注；另有 2021 年直径 120cm、2022 年立体版本。",
        "sourceUrl": "https://www.culturechina.cn/art/271217.html",
        "sourceName": "文化视界：《汤志义·漆画 | 对创作者而言，比勤奋更高的是热爱和信仰》（2024-09-24）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "撞击系列",
        "year": "2019 年",
        "medium": "大漆、夏布、金属箔、瓦灰,木胎",
        "dimensions": "150×400cm",
        "exhibitionOrCollection": null,
        "note": "文化视界图注。",
        "sourceUrl": "https://www.culturechina.cn/art/271217.html",
        "sourceName": "文化视界：《汤志义·漆画 | 对创作者而言，比勤奋更高的是热爱和信仰》（2024-09-24）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "盾-001",
        "year": "2019 年",
        "medium": "大漆、夏布、金属箔、瓦灰,木",
        "dimensions": "150X200cm",
        "exhibitionOrCollection": null,
        "note": "文化视界图注。",
        "sourceUrl": "https://www.culturechina.cn/art/271217.html",
        "sourceName": "文化视界：《汤志义·漆画 | 对创作者而言，比勤奋更高的是热爱和信仰》（2024-09-24）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "盾-003",
        "year": "2020 年",
        "medium": "大漆、夏布、金属箔、瓦灰,木",
        "dimensions": "150X200cm",
        "exhibitionOrCollection": null,
        "note": "文化视界图注。",
        "sourceUrl": "https://www.culturechina.cn/art/271217.html",
        "sourceName": "文化视界：《汤志义·漆画 | 对创作者而言，比勤奋更高的是热爱和信仰》（2024-09-24）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "中华璧-002",
        "year": "2021 年",
        "medium": "大漆、夏布、金属箔、瓦灰、木胎",
        "dimensions": "直径 150cm",
        "exhibitionOrCollection": "北京鼎元艺术中心展出《中华璧》新系列（2024 年春节期间）",
        "note": "由古玉璧生发的思考。",
        "sourceUrl": "https://www.culturechina.cn/art/271217.html",
        "sourceName": "文化视界：《汤志义·漆画 | 对创作者而言，比勤奋更高的是热爱和信仰》（2024-09-24）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "中华璧-12",
        "year": "2022 年",
        "medium": "大漆、夏布、金属箔、瓦灰、木胎",
        "dimensions": "直径 180cm",
        "exhibitionOrCollection": null,
        "note": "文化视界图注。",
        "sourceUrl": "https://www.culturechina.cn/art/271217.html",
        "sourceName": "文化视界：《汤志义·漆画 | 对创作者而言，比勤奋更高的是热爱和信仰》（2024-09-24）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "中华璧-018",
        "year": "2023 年",
        "medium": "大漆、夏布、金属箔、瓦灰、木胎",
        "dimensions": "直径 200cm",
        "exhibitionOrCollection": null,
        "note": "文化视界图注。",
        "sourceUrl": "https://www.culturechina.cn/art/271217.html",
        "sourceName": "文化视界：《汤志义·漆画 | 对创作者而言，比勤奋更高的是热爱和信仰》（2024-09-24）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "岁月留香",
        "year": "2023 年",
        "medium": "大漆、夏布、金属箔、瓦",
        "dimensions": "225cm×525cm",
        "exhibitionOrCollection": null,
        "note": "文化视界图注。",
        "sourceUrl": "https://www.culturechina.cn/art/271217.html",
        "sourceName": "文化视界：《汤志义·漆画 | 对创作者而言，比勤奋更高的是热爱和信仰》（2024-09-24）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "雨林",
        "year": "2023 年",
        "medium": "大漆、夏布、金属箔、瓦灰,木胎",
        "dimensions": "121cm×576cm",
        "exhibitionOrCollection": null,
        "note": "文化视界图注。",
        "sourceUrl": "https://www.culturechina.cn/art/271217.html",
        "sourceName": "文化视界：《汤志义·漆画 | 对创作者而言，比勤奋更高的是热爱和信仰》（2024-09-24）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      },
      {
        "title": "金色莲莲",
        "year": null,
        "medium": "漆画",
        "dimensions": "180cm X 100cm",
        "exhibitionOrCollection": "漆彩天府——全国漆画邀请展",
        "note": "展览作品欣赏页图注。",
        "sourceUrl": "https://www.163.com/dy/article/LC3DAFAT0514FGQ7.html",
        "sourceName": "网易订阅·艺术与绘画：《漆彩天府——全国漆画邀请展作品欣赏》（2026-11-19）",
        "imageUrl": null,
        "imageSourcePage": null,
        "imageCredit": null
      }
    ],
    "sources": [
      {
        "label": "文化视界：《汤志义·漆画 | 对创作者而言，比勤奋更高的是热爱和信仰》（2024-09-24）",
        "url": "https://www.culturechina.cn/art/271217.html",
        "n": 22
      },
      {
        "label": "网易订阅·艺术与绘画：《漆彩天府——全国漆画邀请展作品欣赏》（2026-11-19）",
        "url": "https://www.163.com/dy/article/LC3DAFAT0514FGQ7.html",
        "n": 15
      }
    ]
  }
];

export const MASTER_SOURCE_INDEX: { n: number; label: string; url: string }[] = [
  {
    "n": 1,
    "label": "中国非物质文化遗产网·中国非物质文化遗产数字博物馆：宋西平（成都漆艺代表性传承人）",
    "url": "https://www.ihchina.cn/ccr_detail/3026.html"
  },
  {
    "n": 2,
    "label": "澎湃新闻·澎湃号「了不起的匠人」：《没感受过漆艺的美，哪敢说了解传统文化？》（宋西平访谈，2021-11-08）",
    "url": "https://www.thepaper.cn/newsDetail_forward_15262478"
  },
  {
    "n": 3,
    "label": "川观新闻转载《光明日报》：《千髹万琢 漆耀天府——成都漆艺的基因图谱与时代新貌》（2026-05-17）",
    "url": "https://cbgc.scol.com.cn/news/7595344"
  },
  {
    "n": 4,
    "label": "四川在线：《成都首个漆器专题展来了 200余件作品高颜亮相》（2022-04-29）",
    "url": "https://sichuan.scol.com.cn/ggxw/202204/58508611.html"
  },
  {
    "n": 5,
    "label": "工美集·全国工美大师信息库：宋西平",
    "url": "http://www.zjaca.com/master_about_2410.html"
  },
  {
    "n": 6,
    "label": "封面新闻：《匠心｜宋西平的“漆艺人生”⑥：成都有个酸香的工作室 延续了千年的奇妙》（2022-07-03）",
    "url": "https://www.thecover.cn/news/9400799"
  },
  {
    "n": 7,
    "label": "清华大学美术学院：《【历代名师】乔十光漆画展·光之历程篇作品解读》（2022-04-01）",
    "url": "https://www.ad.tsinghua.edu.cn/info/1206/24504.htm"
  },
  {
    "n": 8,
    "label": "清华大学新闻网：《“漆墨春秋——乔十光漆画艺术五十年全国巡展”在山东美术馆展出》（2021-08-11）",
    "url": "https://www.tsinghua.edu.cn/info/1181/86181.htm"
  },
  {
    "n": 9,
    "label": "中国非物质文化遗产网·中国非物质文化遗产数字博物馆：甘而可（徽州漆器髹饰技艺代表性传承人）",
    "url": "https://www.ihchina.cn/ccr_detail/3137.html"
  },
  {
    "n": 10,
    "label": "人民日报海外版：《国家级非遗传承人甘而可：让世界看到中国漆器之美》（2021-04-27）",
    "url": "https://paper.people.com.cn/hwbwap/html/2021-04/27/content_3045715.htm"
  },
  {
    "n": 11,
    "label": "良渚博物院：《“漆人”唐明修》（2024-02-05）",
    "url": "https://www.lzmuseum.cn/MeiTiBaoDao/20249434399.html"
  },
  {
    "n": 12,
    "label": "凤凰网文化：《中国漆艺第一人：创办新院系，58岁被判脑死亡，活过来继续牛》",
    "url": "https://cci.ifeng.com/c/82SxT7AOiYQ"
  },
  {
    "n": 13,
    "label": "艺术中国：唐明修 艺术家介绍（2015-07-09）",
    "url": "http://art.china.cn/huodong/2015-07/09/content_8057687.htm"
  },
  {
    "n": 14,
    "label": "福州新闻网（福州晚报）：《沈克龙：以漆为媒绘就东方韵》（2026-01-15）",
    "url": "http://news.fznews.com.cn/fzyw/20260115/R493M7LZ10.shtml"
  },
  {
    "n": 15,
    "label": "网易订阅·艺术与绘画：《漆彩天府——全国漆画邀请展作品欣赏》（2026-11-19）",
    "url": "https://www.163.com/dy/article/LC3DAFAT0514FGQ7.html"
  },
  {
    "n": 16,
    "label": "ARThing艺术活：《福州｜近山——沈克龙&周雄波双个展》（展期 2025-01-19—04-18）",
    "url": "https://www.arthing.org/archives/2025/01/3328063.html"
  },
  {
    "n": 17,
    "label": "网易订阅·中国美术报网：尚辉《简朴图式中的漆语挑战——尹呈忠的漆艺术》（2021-10-18）",
    "url": "https://www.163.com/dy/article/GMJ7PRHQ0514FHED.html"
  },
  {
    "n": 18,
    "label": "新民网：《看他的40年创作道路，了解浓缩版的漆艺术史》（2021-10-22）",
    "url": "http://newsxmwb.xinmin.cn/wentihui/wtsh/2021/10/22/32048757.html"
  },
  {
    "n": 19,
    "label": "雅昌艺术网：《【欣赏】钟声：再造物》（2014-12-23）",
    "url": "https://news.artron.net/20141223/n758294.html"
  },
  {
    "n": 20,
    "label": "ARThing艺术活：《北京｜无一物中无尽藏——共同艺术中心三人展》（展期 2025-05-29—07-02）",
    "url": "https://www.arthing.org/archives/2025/05/0034727.html"
  },
  {
    "n": 21,
    "label": "新华网书画：《“东方精神2026当代漆艺术作品展”在北京工业大学开幕》",
    "url": "https://www.news.cn/shuhua/20260921/bbbd0ccd6b1b48fabc851b80db48f88f/c.html"
  },
  {
    "n": 22,
    "label": "文化视界：《汤志义·漆画 | 对创作者而言，比勤奋更高的是热爱和信仰》（2024-09-24）",
    "url": "https://www.culturechina.cn/art/271217.html"
  }
];

export const MASTERS_STATS = {
  artists: MASTERS.length,
  works: MASTERS.reduce((n, m) => n + m.works.length, 0),
  sources: MASTER_SOURCE_INDEX.length,
} as const;

export function getMaster(slug: string): Master | undefined {
  return MASTERS.find((m) => m.slug === slug);
}

export function getAllCraftTags(): { tag: string; count: number }[] {
  const map = new Map<string, number>();
  for (const m of MASTERS) for (const t of m.craftFocus) map.set(t, (map.get(t) ?? 0) + 1);
  return [...map.entries()].map(([tag, count]) => ({ tag, count }));
}
