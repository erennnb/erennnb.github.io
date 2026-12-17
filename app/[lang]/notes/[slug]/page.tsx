import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getDictionary, isLocale, locales } from "@/dictionaries";
import { getNote, getNotes } from "@/lib/notes";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;

// Taslaklar (draft: true) burada hiç üretilmez.
// Statik export boş liste kabul etmediği için yayınlanmış yazı yoksa tek bir
// yer tutucu üretilir; o adres 404 içeriği gösterir ve sitemap'e girmez.
const NO_NOTES = "_";

export function generateStaticParams() {
  const params = locales.flatMap((lang) => getNotes(lang).map((n) => ({ lang, slug: n.slug })));
  return params.length > 0 ? params : [{ lang: "tr", slug: NO_NOTES }];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/notes/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const note = getNote(slug);
  if (!isLocale(lang) || !note) return { robots: { index: false } };
  return {
    ...pageMeta({ lang, path: `/notes/${slug}/`, title: note.title, description: note.summary }),
    // Yazılar tek dilde; diğer dil karşılığı yok
    alternates: { canonical: `/${lang}/notes/${slug}/` },
  };
}

export default async function NotePage({ params }: PageProps<"/[lang]/notes/[slug]">) {
  const { lang, slug } = await params;
  const note = getNote(slug);
  if (!isLocale(lang) || !note || note.lang !== lang) notFound();
  const dict = getDictionary(lang);
  const date = new Date(note.date).toLocaleDateString(lang === "tr" ? "tr-TR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main id="main" className="sheet pt-14">
      <article aria-labelledby="note-title">
        <div className="cells grid-cols-[1fr_auto] border-b border-line">
          <Link
            href={`/${lang}/notes/`}
            className="group label pad flex items-center gap-2 text-fg-2 transition-colors duration-150 hover:bg-bg-2 hover:text-fg"
          >
            <ArrowLeft
              aria-hidden
              strokeWidth={1.5}
              className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transition-none"
            />
            {dict.notes.back}
          </Link>
          <time dateTime={note.date} className="label label-strong pad">
            {date}
          </time>
        </div>

        <header className="border-b border-line px-5 py-10 md:px-6 md:py-16">
          <h1 id="note-title" className="max-w-[22ch] text-hero font-medium text-fg">
            {note.title}
          </h1>
          {note.summary && (
            <p className="mt-6 max-w-[56ch] text-[1.0625rem] leading-relaxed text-fg-2 md:text-lg">{note.summary}</p>
          )}
          {note.tags.length > 0 && <p className="label mt-6 text-fg-2">{note.tags.join(" · ")}</p>}
        </header>

        <div className="grid md:grid-cols-12">
          <div
            className="prose-b px-5 py-10 md:col-span-8 md:col-start-3 md:px-6 md:py-16"
            dangerouslySetInnerHTML={{ __html: note.html }}
          />
        </div>
      </article>
    </main>
  );
}
