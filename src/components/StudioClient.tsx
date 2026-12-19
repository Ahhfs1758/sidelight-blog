"use client";

import { useMemo, useRef, useState } from "react";
import { Check, Copy, Download } from "lucide-react";
import { useLocale } from "./LocaleProvider";
import { COLUMNS, TOPICS, type ColumnId, type TopicId } from "@/lib/site";
import { countWordsAndMinutes, renderMarkdown } from "@/lib/markdown";

type PreviewTheme = "light" | "sepia" | "dark";

const INITIAL_BODY = [
  "*True lacquer never shouts in direct light; it waits for an oblique beam to reveal its depth.*",
  "",
  "在这里直接用 Markdown 起草「大漆人生」新稿。右侧会按正文排版实时预览，包含英文导语、中文小节标题与斜体引文块。",
  "",
  "## 阴影里的观察",
  "",
  "不在正光里追逐浮艳，把版面留给胎骨、灰料、荫房固化与推光幽光。写完后可一键导出为带完整 Frontmatter 的 Markdown 文件，直接放入 content/posts/ 目录即可发布。",
  "",
  "> Clarity begins when the noise stops.",
  ">",
  "> 清晰始于噪音退场的那一刻。",
].join("\n");

export function StudioClient() {
  const { messages, fmt } = useLocale();
  const st = messages.studio;
  const [title, setTitle] = useState("荫房出漆后的第一道细炭推磨");
  const [enTitle, setEnTitle] = useState("First charcoal polish out of the curing room");
  const [subtitle, setSubtitle] = useState("当漆膜刚过指干，细炭与水如何在暗处磨出第一层温润。");
  const [slug, setSlug] = useState("charcoal-polish-draft");
  const [column, setColumn] = useState<ColumnId>("lacquer");
  const [topic, setTopic] = useState<TopicId | "">("luster");
  const [tagsText, setTagsText] = useState("大漆, 推光, 荫房");
  const [date, setDate] = useState("2026-12-18");
  const [body, setBody] = useState(INITIAL_BODY);
  const [previewTheme, setPreviewTheme] = useState<PreviewTheme>("light");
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
            Markdown Editorial Desk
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
            <label htmlFor="st-entitle">English Display Title</label>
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
                  {messages.columns[c.id].zh} · {c.en}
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
                  {messages.topics[t.id].zh} · {t.en}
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
              <span className="studio-counter-label">READY</span>
              <span>{fmt(st.words, { n: String(stats.words).padStart(4, "0") })}</span>
              <span className="studio-counter-sep">/</span>
              <span>≈ {String(stats.readingMinutes).padStart(2, "0")} MIN</span>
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
              {colMeta?.en} · {colMeta?.zh} · {date}
            </div>
            <h2 className="article-h1" style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.35rem)" }}>
              {enTitle || "Untitled"}
            </h2>
            <div className="article-zh-title" style={{ fontSize: "1.35rem" }}>
              {title || st.untitled}
            </div>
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
