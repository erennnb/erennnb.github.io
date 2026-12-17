import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { projectNumber, projects } from "@/content/projects";
import type { Locale, Project } from "@/content/types";
import { t, type Dictionary } from "@/dictionaries";
import { ProjectImage } from "./project-image";
import { SectionHeader } from "./section-header";

function Sheet({ project, lang, dict, priority }: { project: Project; lang: Locale; dict: Dictionary; priority: boolean }) {
  return (
    <article>
      <Link
        href={`/${lang}/work/${project.slug}/`}
        className="group flex h-full flex-col transition-colors duration-150 hover:bg-bg-2"
      >
        <div className="label flex items-center justify-between border-b border-line px-5 py-3 text-fg-2 md:px-6">
          <span>
            <span className="text-fg">{projectNumber(project.slug)}</span>
            {project.code && <span>&nbsp;·&nbsp;{project.code}</span>}
          </span>
          <span>{project.year}</span>
        </div>
        <ProjectImage
          image={project.cover}
          lang={lang}
          placeholderLabel={dict.work.noImage}
          hover
          priority={priority}
        />
        <div className="flex grow flex-col gap-4 border-t border-line px-5 pb-5 pt-5 md:px-6 md:pb-6">
          <div className="flex items-start justify-between gap-6">
            <h3 className="text-cell font-medium text-fg">{t(project.title, lang)}</h3>
            <ArrowRight
              aria-hidden
              strokeWidth={1.5}
              className="mt-1 size-5 shrink-0 text-fg-2 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-fg motion-reduce:transition-none"
            />
          </div>
          <p className="max-w-[52ch] text-[0.9375rem] leading-relaxed text-fg-2">{t(project.summary, lang)}</p>
          <p className="label mt-auto pt-2 text-fg-2">
            {dict.categories[project.category]}
            {project.stack.length > 0 && <span className="text-muted"> — </span>}
            {project.stack.join(" · ")}
          </p>
        </div>
      </Link>
    </article>
  );
}

export function SelectedWork({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);
  return (
    <section id="work" aria-labelledby="work-title" className="mt-24 md:mt-36">
      <SectionHeader
        id="work"
        index="01"
        title={dict.sections.work}
        aside={`${String(projects.length).padStart(2, "0")} ${lang === "tr" ? "proje" : "projects"}`}
      />
      <div className="cells md:grid-cols-2">
        {featured.map((p, i) => (
          <Sheet key={p.slug} project={p} lang={lang} dict={dict} priority={i < 2} />
        ))}
      </div>

      {rest.length > 0 && (
        <div className="mt-16 border-t border-line md:mt-24">
          <h3 className="label pad border-b border-line text-fg-2">{dict.sections.workIndex}</h3>
          <table className="w-full border-collapse text-left">
            <thead className="label hidden text-fg-2 md:table-header-group">
              <tr className="border-b border-line">
                <th scope="col" className="w-[10rem] px-6 py-3 font-normal">
                  No
                </th>
                <th scope="col" className="px-6 py-3 font-normal">
                  {lang === "tr" ? "Proje" : "Project"}
                </th>
                <th scope="col" className="px-6 py-3 font-normal">
                  {dict.work.category}
                </th>
                <th scope="col" className="px-6 py-3 font-normal">
                  {dict.work.status}
                </th>
                <th scope="col" className="w-16 px-6 py-3">
                  <span className="sr-only">→</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rest.map((p) => {
                const href = `/${lang}/work/${p.slug}/`;
                return (
                  <tr
                    key={p.slug}
                    className="group relative grid grid-cols-[3.5rem_1fr] border-b border-line transition-colors duration-150 hover:bg-bg-2 md:table-row"
                  >
                    <td className="label row-span-3 px-5 pt-5 text-fg-2 md:px-6 md:py-5">{projectNumber(p.slug)}</td>
                    <td className="pr-5 pt-4 text-[1.0625rem] text-fg md:px-6 md:py-5">
                      <Link href={href} className="after:absolute after:inset-0">
                        {t(p.title, lang)}
                      </Link>
                    </td>
                    <td className="label pr-5 pt-2 text-fg-2 md:px-6 md:py-5">{dict.categories[p.category]}</td>
                    <td className="label pb-4 pr-5 pt-1 text-fg-2 md:px-6 md:py-5">{dict.status[p.status]}</td>
                    <td className="hidden px-6 py-5 md:table-cell">
                      <ArrowRight
                        aria-hidden
                        strokeWidth={1.5}
                        className="size-4 text-fg-2 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-fg motion-reduce:transition-none"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
