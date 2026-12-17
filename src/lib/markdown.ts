import { Marked, type Tokens } from "marked";

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface RenderedMarkdown {
  html: string;
  toc: TocItem[];
}

export function slugifyHeading(text: string, index: number): string {
  const clean = text
    .replace(/<[^>]+>/g, "")
    .trim()
    .toLowerCase()
    .replace(/[^\u4e00-\u9fff\w\s-]/g, "")
    .replace(/\s+/g, "-");
  return clean ? `sec-${clean}` : `sec-${index + 1}`;
}

export function renderMarkdown(source: string): RenderedMarkdown {
  const toc: TocItem[] = [];
  const usedIds = new Map<string, number>();

  const instance = new Marked({
    gfm: true,
    breaks: false,
  });

  const renderer = {
    heading(this: { parser: { parseInline: (tokens: Tokens.Generic[]) => string } }, token: Tokens.Heading) {
      const htmlText = this.parser.parseInline(token.tokens);
      const plainText = token.text.replace(/[*_`~]/g, "").trim();
      const baseId = slugifyHeading(plainText, toc.length);
      const count = usedIds.get(baseId) ?? 0;
      usedIds.set(baseId, count + 1);
      const id = count === 0 ? baseId : `${baseId}-${count + 1}`;

      if (token.depth === 2 || token.depth === 3) {
        toc.push({ id, text: plainText, level: token.depth });
      }
      return `<h${token.depth} id="${id}" class="prose-h${token.depth}">${htmlText}</h${token.depth}>\n`;
    },
    blockquote(this: { parser: { parse: (tokens: Tokens.Generic[]) => string } }, token: Tokens.Blockquote) {
      const inner = this.parser.parse(token.tokens);
      return `<blockquote class="pull">${inner}</blockquote>\n`;
    },
    paragraph(this: { parser: { parseInline: (tokens: Tokens.Generic[]) => string } }, token: Tokens.Paragraph) {
      const inner = this.parser.parseInline(token.tokens);
      // Detect pure English italic epigraph paragraph (*...*)
      const trimmed = token.text.trim();
      const isEnglishEpigraph =
        trimmed.startsWith("*") &&
        trimmed.endsWith("*") &&
        !trimmed.slice(1, -1).includes("*") &&
        !/[\u4e00-\u9fff]/.test(trimmed);
      if (isEnglishEpigraph) {
        const stripped = inner.replace(/^<em>([\s\S]*)<\/em>$/, "$1");
        return `<p class="p-en">${stripped}</p>\n`;
      }
      return `<p class="p-zh">${inner}</p>\n`;
    },
  };

  instance.use({ renderer });
  const html = instance.parse(source) as string;
  return { html, toc };
}

export function stripMarkdown(source: string): string {
  return source
    .replace(/^---[\s\S]*?---/m, "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#+\s+/gm, "")
    .replace(/^>\s?/gm, "")
    .replace(/[*_~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function countWordsAndMinutes(source: string): { words: number; readingMinutes: number } {
  const plain = stripMarkdown(source);
  const cjkChars = (plain.match(/[\u4e00-\u9fff]/g) || []).length;
  const latinWords = (plain.replace(/[\u4e00-\u9fff]/g, " ").match(/[A-Za-z0-9_'-]+/g) || []).length;
  const words = cjkChars + latinWords;
  const readingMinutes = Math.max(1, Math.round(cjkChars / 380 + latinWords / 220));
  return { words, readingMinutes };
}
