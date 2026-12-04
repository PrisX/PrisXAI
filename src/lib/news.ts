import fs from "node:fs";
import path from "node:path";
import type { Motif } from "@/components/Art";
import type { Tone } from "./commitments";

/**
 * News posts live as Markdown files in `content/news/`. To publish one, add `<slug>.md` with this
 * front matter and rebuild:
 *
 *   ---
 *   title: Introducing PrisX AI
 *   date: 2026-11-29   (add a time, e.g. 2026-11-29T21:00, to order posts from the same day)
 *   category: Lab
 *   summary: One sentence for cards and the news index.
 *   motif: prism        (optional; any Motif from src/components/Art.tsx)
 *   tone: saffron       (optional; moss, saffron, sky, coral or lilac)
 *   ---
 *
 * The body supports paragraphs, `## ` headings, `- ` lists, **bold** and [links](https://…).
 */

export type Block =
  | { kind: "p" | "h2"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "figure"; id: string };

export type Post = {
  slug: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  motif: Motif;
  tone: Tone;
  body: Block[];
};

const DIR = path.join(process.cwd(), "content", "news");

function parse(slug: string, source: string): Post {
  const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(source);
  if (!match) throw new Error(`content/news/${slug}.md: missing front matter`);
  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  for (const key of ["title", "date", "category", "summary"]) {
    if (!meta[key]) throw new Error(`content/news/${slug}.md: front matter needs "${key}"`);
  }

  const body: Block[] = match[2]
    .trim()
    .split(/\r?\n\s*\r?\n/)
    .map((chunk) => {
      const lines = chunk.split(/\r?\n/).map((l) => l.trim());
      if (lines.every((l) => l.startsWith("- "))) return { kind: "ul", items: lines.map((l) => l.slice(2)) };
      if (lines.length === 1 && lines[0].startsWith("::figure ")) {
        return { kind: "figure", id: lines[0].slice(9).trim() };
      }
      if (lines[0].startsWith("## ")) return { kind: "h2", text: lines.join(" ").slice(3) };
      return { kind: "p", text: lines.join(" ") };
    });

  return {
    slug,
    title: meta.title,
    date: meta.date,
    category: meta.category,
    summary: meta.summary,
    motif: (meta.motif as Motif) || "prism",
    tone: (meta.tone as Tone) || "saffron",
    body,
  };
}

/** All posts, newest first. */
export function getAllNews(): Post[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parse(f.slice(0, -3), fs.readFileSync(path.join(DIR, f), "utf8")))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getNews(slug: string): Post | undefined {
  return getAllNews().find((p) => p.slug === slug);
}

/** "2026-11-29" or "2026-11-29T21:00" → "Nov 29, 2026", the way Anthropic dates its posts. */
export function formatDate(date: string): string {
  const [y, m, d] = date.slice(0, 10).split("-").map(Number);
  const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1];
  return `${month} ${d}, ${y}`;
}
