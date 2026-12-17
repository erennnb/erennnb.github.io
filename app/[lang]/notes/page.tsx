import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isLocale } from "@/dictionaries";
import { getNotes } from "@/lib/notes";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/notes">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return pageMeta({ lang, path: "/notes/", title: dict.meta.notesTitle, description: dict.meta.notesDescription });
}

export default async function NotesPage({ params }: PageProps<"/[lang]/notes">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const notes = getNotes(lang);
  return (
    <main className="p-8">
      <h1>{dict.sections.notes}</h1>
      {notes.length === 0 ? (
        <p>{dict.notes.empty}</p>
      ) : (
        <ul>
          {notes.map((n) => (
            <li key={n.slug}>
              <Link href={`/${lang}/notes/${n.slug}/`}>{n.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
