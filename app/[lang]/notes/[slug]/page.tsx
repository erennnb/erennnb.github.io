import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/dictionaries";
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
  return pageMeta({ lang, path: `/notes/${slug}/`, title: note.title, description: note.summary });
}

export default async function NotePage({ params }: PageProps<"/[lang]/notes/[slug]">) {
  const { lang, slug } = await params;
  const note = getNote(slug);
  if (!isLocale(lang) || !note || note.lang !== lang) notFound();
  return (
    <main className="p-8">
      <h1>{note.title}</h1>
      <div dangerouslySetInnerHTML={{ __html: note.html }} />
    </main>
  );
}
