import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getDictionary, isLocale } from "@/dictionaries";
import { getNotes } from "@/lib/notes";
import { sectionIndex, sectionTotal } from "@/lib/sections";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/notes">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMeta({ lang, path: "/notes/", title: dict.meta.notesTitle, description: dict.meta.notesDescription });
}

const fmt = (date: string, lang: string) =>
  new Date(date).toLocaleDateString(lang === "tr" ? "tr-TR" : "en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export default async function NotesPage({ params }: PageProps<"/[lang]/notes">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const notes = getNotes(lang);

  return (
    <main id="main" className="sheet min-h-[75svh] pt-14">
      <div className="cells grid-cols-[4.5rem_1fr] border-b border-line md:grid-cols-[10rem_1fr]">
        <p className="label pad text-fg-2">
          <span className="text-fg">{sectionIndex("notes")}</span>
          <span className="text-muted">&nbsp;/&nbsp;{sectionTotal}</span>
        </p>
        <div className="flex flex-col gap-6 px-5 py-10 md:px-6 md:py-14">
          <h1 className="text-hero font-medium text-fg">{dict.sections.notes}</h1>
          <p className="max-w-[48ch] text-[1.0625rem] leading-relaxed text-fg-2">{dict.notes.intro}</p>
        </div>
      </div>

      {notes.length === 0 ? (
        <p className="label pad border-b border-line py-10 text-fg-2">{dict.notes.empty}</p>
      ) : (
        <ol className="cells border-b border-line">
          {notes.map((n) => (
            <li key={n.slug}>
              <Link
                href={`/${lang}/notes/${n.slug}/`}
                className="group grid grid-cols-[4.5rem_1fr] transition-colors duration-150 hover:bg-bg-2 md:grid-cols-[10rem_1fr_auto]"
              >
                <time dateTime={n.date} className="label label-strong border-r border-line px-5 py-6 md:px-6">
                  {fmt(n.date, lang)}
                </time>
                <span className="flex flex-col gap-2 px-5 py-6 md:px-6">
                  <span className="subhead">{n.title}</span>
                  {n.summary && <span className="max-w-[60ch] text-[0.9375rem] leading-relaxed text-fg-2">{n.summary}</span>}
                  {n.tags.length > 0 && <span className="label mt-1 text-fg-2">{n.tags.join(" · ")}</span>}
                </span>
                <span className="hidden items-center px-6 md:flex">
                  <ArrowRight
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-4 text-fg-2 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-fg motion-reduce:transition-none"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
}
