import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { isLocale, locales, t } from "@/dictionaries";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(lang) || !project) return {};
  return pageMeta({
    lang,
    path: `/work/${slug}/`,
    title: t(project.title, lang),
    description: t(project.summary, lang),
  });
}

export default async function WorkPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(lang) || !project) notFound();
  return (
    <main className="p-8">
      <h1>{t(project.title, lang)}</h1>
      <p>{t(project.detail.intro, lang)}</p>
    </main>
  );
}
