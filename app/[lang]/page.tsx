import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { getDictionary, isLocale, t } from "@/dictionaries";

// Ortak temel: tasarımsız, sadece veri bağlantısını gösteren geçici sayfa.
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  return (
    <main className="p-8">
      <h1>{site.name}</h1>
      <p>{t(site.intro, lang)}</p>
      <h2 className="mt-8">{dict.sections.work}</h2>
      <ul>
        {projects.map((p) => (
          <li key={p.slug}>
            <Link href={`/${lang}/work/${p.slug}/`}>{t(p.title, lang)}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
