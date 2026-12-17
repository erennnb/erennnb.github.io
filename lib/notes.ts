import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { Locale } from "@/content/types";

// Blog yazıları: content/notes/<slug>.md
// Frontmatter: title, date (yyyy-mm-dd), lang (tr | en), summary, tags, draft
// draft: true olan yazılar hiçbir yerde görünmez (liste, sitemap, statik sayfa).

const DIR = path.join(process.cwd(), "content", "notes");

export type Note = {
  slug: string;
  title: string;
  date: string;
  lang: Locale;
  summary: string;
  tags: string[];
  draft: boolean;
};

function readAll(): (Note & { body: string })[] {
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
      const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? "");
      return {
        slug: file.replace(/\.md$/, ""),
        title: String(data.title ?? ""),
        date,
        lang: data.lang === "en" ? "en" : "tr",
        summary: String(data.summary ?? ""),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        draft: data.draft !== false, // emin değilsek taslak say
        body: content,
      } satisfies Note & { body: string };
    });
}

/** Yayınlanmış yazılar (yeniden eskiye). lang verilirse o dildekiler. */
export function getNotes(lang?: Locale): Note[] {
  return readAll()
    .filter((n) => !n.draft && (!lang || n.lang === lang))
    .sort((a, b) => b.date.localeCompare(a.date))
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    .map(({ body, ...note }) => note);
}

export function getNote(slug: string) {
  const note = readAll().find((n) => n.slug === slug && !n.draft);
  if (!note) return null;
  const { body, ...meta } = note;
  return { ...meta, html: marked.parse(body, { async: false }) as string };
}
