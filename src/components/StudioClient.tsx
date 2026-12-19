"use client";

import { useMemo, useRef, useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { COLUMNS, TOPICS, type ColumnId, type TopicId } from "@/lib/site";
import { countWordsAndMinutes, renderMarkdown } from "@/lib/markdown";

type PreviewTheme = "light" | "sepia" | "dark";

function getDefaultDraft(locale: string) {
  if (locale === "zh-HK" || locale === "zh-TW") {
    return {
      title: "蔭房出漆後的第一道細炭推磨",
      enTitle: "First charcoal polish out of the curing room",
      subtitle: "當漆膜剛過指乾，細炭與水如何在暗處磨出第一層溫潤。",
      tags: "大漆, 推光, 蔭房",
      body: [
        "在這裏直接用 Markdown 起草「大漆人生」新稿。右側會按正文排版即時預覽，包含小節標題與引文區塊。",
        "",
        "## 陰影裏的觀察",
        "",
        "不在正光裏追逐浮豔，把版面留給胎骨、灰料、蔭房固化與推光幽光。寫完後可一鍵匯出為附帶完整標頭的 Markdown 檔案。",
        "",
        "> 清晰始於噪音退場的那一刻。",
      ].join("\n"),
    };
  }
  if (locale === "zh-CN") {
    return {
      title: "荫房出漆后的第一道细炭推磨",
      enTitle: "First charcoal polish out of the curing room",
      subtitle: "当漆膜刚过指干，细炭与水如何在暗处磨出第一层温润。",
      tags: "大漆, 推光, 荫房",
      body: [
        "在这里直接用 Markdown 起草「大漆人生」新稿。右侧会按正文排版实时预览，包含小节标题与引文块。",
        "",
        "## 阴影里的观察",
        "",
        "不在正光里追逐浮艳，把版面留给胎骨、灰料、荫房固化与推光幽光。写完后可一键导出为带完整文件头的 Markdown 文件。",
        "",
        "> 清晰始于噪音退场的那一刻。",
      ].join("\n"),
    };
  }
  return {
    title: "First charcoal polish out of the curing room",
    enTitle: "First charcoal polish out of the curing room",
    subtitle: "How fine charcoal and water coax the first quiet sheen from a newly cured urushi film.",
    tags: "raw lacquer, polishing, curing room",
    body: [
      "Draft a new Urushi Life essay here in Markdown. The live preview pane on the right mirrors the article layout, headings, and pull quotes.",
      "",
      "## Notes from the shadow room",
      "",
      "Skip the glare of frontal light and leave the page to substrate, mineral ash, curing humidity, and palm-polished depth. Export the finished file with frontmatter in one click.",
      "",
      "> Clarity begins when the noise stops.",
    ].join("\n"),
  };
}

export function StudioClient() {
  const { locale, messages, fmt } = useLocale();
  const st = messages.studio;
  const init = getDefaultDraft(locale);
  const [title, setTitle] = useState(init.title);
  const [enTitle, setEnTitle] = useState(init.enTitle);
  const [subtitle, setSubtitle] = useState(init.subtitle);
  const [slug, setSlug] = useState("charcoal-polish-draft");
  const [column, setColumn] = useState<ColumnId>("lacquer");
  const [topic, setTopic] = useState<TopicId | "">("luster");
  const [tagsText, setTagsText] = useState(init.tags);
  const [date, setDate] = useState("2026-12-20");
  const [body, setBody] = useState(init.body);
  const [previewTheme, setPreviewTheme] = useState<"light" | "sepia" | "dark">("light");
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const stats = useMemo(() => countWordsAndMinutes(body), [body]);
  const rendered = useMemo(() => renderMarkdown(body), [body]);
  const colMeta = COLUMNS.find((c) => c.id === column);

  const insertSnippet = (snippet: string) => {
    const el = textareaRef.current;
    if (!el) {
      setBody((prev) => `${prev}\n\n${snippet}`);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next = body.slice(0, start) + snippet + body.slice(end);
    setBody(next);
    setTimeout(() => {
      el.focus();
      const pos = start + snippet.length;
      el.setSelectionRange(pos, pos);
    }, 10);
  };

  const fullMarkdown = useMemo(() => {
    const tagList = tagsText
      .split(/[,，]/)
      .map((s) => s.trim())
      .filter(Boolean);
    const lines = [
      "---",
      `title: "${title.replace(/"/g, '\\"')}"`,
      `enTitle: "${enTitle.replace(/"/g, '\\"')}"`,
      `subtitle: "${subtitle.replace(/"/g, '\\"')}"`,
      `date: "${date}"`,
      `column: "${column}"`,
      ...(topic ? [`topic: "${topic}"`] : []),
      `tags: [${tagList.map((t) => `"${t.replace(/"/g, '\\"')}"`).join(", ")}]`,
      "---",
      "",
      body.trim(),
      "",
    ];
    return lines.join("\n");
  }, [title, enTitle, subtitle, date, column, topic, tagsText, body]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullMarkdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const safeSlug = (slug.trim() || "urushi-life-draft").replace(/[^a-zA-Z0-9-_]/g, "-");
    const blob = new Blob([fullMarkdown], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${safeSlug}.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="studio-shell">
      <div className="studio-bar">
        <div>
          <div className="page-kicker" style={{ marginBottom: "0.3rem" }}>
            {st.kicker}
          </div>
          <h1 style={{ fontFamily: "var(--display)", fontSize: "2.05rem", fontWeight: 600, letterSpacing: "-0.025em" }}>
            {messages.ui.studioTitle}
          </h1>
        </div>
        <div className="utility-actions">
          <button type="button" className="btn btn-ghost" onClick={handleCopy}>
            {copied ? <Check size={13} /> : <Copy size={13} />}
            <span>{copied ? st.copied : st.copy}</span>
          </button>
          <button type="button" className="btn btn-primary" onClick={handleDownload}>
            <Download size={13} />
            <span>{st.export}</span>
          </button>
        </div>
      </div>

      <div className="studio-meta-card">
        <div className="studio-meta-grid">
          <div className="field-box">
            <label htmlFor="st-title">{st.title}</label>
            <input id="st-title" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div className="field-box">
            <label htmlFor="st-entitle">{st.enTitleLabel}</label>
            <input id="st-entitle" value={enTitle} onChange={(e) => setEnTitle(e.target.value)} />
          </div>
          <div className="field-box">
            <label htmlFor="st-sub">{st.subtitle}</label>
            <input id="st-sub" value={subtitle} onChange={(e) => setSubtitle(e.target.value)} />
          </div>
          <div className="field-box">
            <label htmlFor="st-slug">{st.slug}</label>
            <input id="st-slug" value={slug} onChange={(e) => setSlug(e.target.value)} />
          </div>
          <div className="field-box">
            <label htmlFor="st-col">{st.column}</label>
            <select id="st-col" value={column} onChange={(e) => setColumn(e.target.value as ColumnId)}>
              {COLUMNS.map((c) => (
                <option key={c.id} value={c.id}>
                  {messages.columns[c.id].zh}
                </option>
              ))}
            </select>
          </div>
          <div className="field-box">
            <label htmlFor="st-topic">{st.topic}</label>
            <select id="st-topic" value={topic} onChange={(e) => setTopic(e.target.value as TopicId | "")}>
              <option value="">{st.noTopic}</option>
              {TOPICS.map((t) => (
                <option key={t.id} value={t.id}>
                  {messages.topics[t.id].zh}
                </option>
              ))}
            </select>
          </div>
          <div className="field-box">
            <label htmlFor="st-tags">{st.tags}</label>
            <input id="st-tags" value={tagsText} onChange={(e) => setTagsText(e.target.value)} />
          </div>
          <div className="field-box">
            <label htmlFor="st-date">{st.date}</label>
            <input id="st-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="studio-split">
        <div className="studio-pane">
          <div className="studio-pane-head">
            <div className="studio-format-bar" role="toolbar" aria-label={st.toolbarAria}>
              <button type="button" className="fmt-btn" onClick={() => insertSnippet("\n## " + st.heading + "\n\n")}>
                H2
              </button>
              <button type="button" className="fmt-btn" onClick={() => insertSnippet("\n*English italic epigraph.*\n\n")}>
                {st.italic}
              </button>
              <button
                type="button"
                className="fmt-btn"
                onClick={() => insertSnippet("\n> Pull-quote in English.\n>\n> 中文引文释义。\n\n")}
              >
                {st.quote}
              </button>
              <button type="button" className="fmt-btn" onClick={() => insertSnippet("\n---\n\n")}>
                {st.divider}
              </button>
            </div>
            <span className="studio-counter">
              <span className="status-dot" aria-hidden="true" />
              <span className="studio-counter-label">{st.ready}</span>
              <span>{fmt(st.words, { n: String(stats.words).padStart(4, "0") })}</span>
              <span className="studio-counter-sep">/</span>
              <span>≈ {String(stats.readingMinutes).padStart(2, "0")} {st.minutesShort}</span>
            </span>
          </div>
          <textarea
            ref={textareaRef}
            className="studio-textarea"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            aria-label={st.bodyAria}
          />
        </div>

        <div className={`studio-pane studio-preview-pane is-${previewTheme}`}>
          <div className="studio-pane-head">
            <span>{st.preview} · {colMeta?.zh}</span>
            <div className="seg-control seg-compact" role="group" aria-label={st.previewThemeAria}>
              {(
                [
                  { id: "light", label: messages.article.light },
                  { id: "sepia", label: messages.article.sepia },
                  { id: "dark", label: messages.article.dark },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`seg-btn ${previewTheme === t.id ? "is-active" : ""}`}
                  onClick={() => setPreviewTheme(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div className="studio-preview">
            <div className="article-kicker">
              {colMeta ? messages.columns[colMeta.id].zh : ""} · {date}
            </div>
            <h2 className="article-h1" style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.35rem)" }}>
              {locale.startsWith("zh") ? title || st.untitled : enTitle || messages.ui.untitled}
            </h2>
            <p className="article-deck" style={{ fontSize: "0.95rem" }}>
              {subtitle}
            </p>
            <div className="prose" data-font-size="md" dangerouslySetInnerHTML={{ __html: rendered.html }} />
          </div>
        </div>
      </div>
    </div>
  );
}
