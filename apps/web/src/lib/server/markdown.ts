import { Marked } from "marked";

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Markdown → HTML for blog articles. Raw HTML in the article is shown as text, never executed. */
const md = new Marked({
  gfm: true,
  renderer: {
    html({ text }) {
      return escape(text);
    },
    link({ href, tokens }) {
      const text = this.parser.parseInline(tokens);
      const safe = /^(https?:|mailto:|tel:|\/|#)/i.test(href) ? href : "#";
      const external = /^https?:/i.test(safe) && !/^https?:\/\/(www\.)?thehindguru\.com/i.test(safe);
      return `<a href="${escape(safe)}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${text}</a>`;
    },
    image({ href, text }) {
      return /^https?:|^\//i.test(href) ? `<img src="${escape(href)}" alt="${escape(text)}" loading="lazy" />` : "";
    },
  },
});

export function renderMarkdown(src: string) {
  return md.parse(src, { async: false }) as string;
}

export function readingMinutes(src: string) {
  return Math.max(1, Math.round(src.split(/\s+/).length / 200));
}
