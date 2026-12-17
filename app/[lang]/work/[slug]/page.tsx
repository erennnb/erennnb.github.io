import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { ProjectImage } from "@/components/project-image";
import { Reveal } from "@/components/reveal";
import { ProjectSheet } from "@/components/selected-work";
import { Subhead } from "@/components/subhead";
import { getProject, projectNumber, projects, relatedProjects } from "@/content/projects";
import type { L, Locale } from "@/content/types";
import { getDictionary, isLocale, locales, t, type Dictionary } from "@/dictionaries";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(lang) || !project) return {};
  const meta = pageMeta({
    lang,
    path: `/work/${slug}/`,
    title: t(project.title, lang),
    description: t(project.summary, lang),
  });
  // Proje kapak görseli varsa paylaşım görseli o olsun
  if (project.cover && meta.openGraph) {
    meta.openGraph.images = [{ url: project.cover.src, width: 1600, height: 1000, alt: t(project.cover.alt, lang) }];
  }
  return meta;
}

/** Detay sayfasındaki bir satır: solda numaralı alt başlık, sağda içerik. */
function Row({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal className="cells md:grid-cols-12">
      <div className="px-5 pb-2 pt-7 md:col-span-4 md:px-6 md:py-9">
        <Subhead as="h2" index={index}>
          {title}
        </Subhead>
      </div>
      <div className="px-5 pb-8 pt-2 md:col-span-8 md:px-6 md:py-9">{children}</div>
    </Reveal>
  );
}

function Paragraphs({ items, lang, dict }: { items: L[] | null; lang: Locale; dict: Dictionary }) {
  if (!items || items.length === 0) return <Placeholder text={dict.detail.placeholder} />;
  return (
    <div className="prose-b max-w-[64ch]">
      {items.map((p) => (
        <p key={p.tr}>{t(p, lang)}</p>
      ))}
    </div>
  );
}

function Placeholder({ text }: { text: string }) {
  return <p className="label border border-dashed border-line px-4 py-3 text-fg-2">{text}</p>;
}

export default async function WorkPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(lang) || !project) notFound();
  const dict = getDictionary(lang);
  const d = project.detail;
  const related = relatedProjects(slug, 2);
  const sparse = !d.problem && !d.approach && !d.process && !d.result;

  const meta: { term: string; value: React.ReactNode }[] = [
    { term: dict.work.category, value: dict.categories[project.category] },
    { term: dict.work.status, value: dict.status[project.status] },
  ];
  if (project.year) meta.push({ term: dict.work.year, value: String(project.year) });
  if (project.repo)
    meta.push({
      term: dict.work.repo,
      value: (
        <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link-u">
          {project.repo.replace("https://github.com/", "")}
          <ArrowUpRight aria-hidden strokeWidth={1.5} className="ml-1 inline size-3.5 align-[-0.1em]" />
        </a>
      ),
    });

  return (
    <main id="main" className="sheet pt-14">
      <article aria-labelledby="project-title">
        {/* Üst şerit: geri dön + numara */}
        <div className="cells grid-cols-[1fr_auto] border-b border-line">
          <Link
            href={`/${lang}/#work`}
            className="group label pad flex items-center gap-2 text-fg-2 transition-colors duration-150 hover:bg-bg-2 hover:text-fg"
          >
            <ArrowLeft
              aria-hidden
              strokeWidth={1.5}
              className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5 motion-reduce:transition-none"
            />
            {dict.detail.back}
          </Link>
          <p className="label pad text-fg-2">
            <span className="text-fg">{projectNumber(slug)}</span>
            <span className="text-muted">&nbsp;/&nbsp;{String(projects.length).padStart(2, "0")}</span>
            {project.code && <span>&nbsp;·&nbsp;{project.code}</span>}
          </p>
        </div>

        {/* 1. Başlık · 2. Kısa giriş */}
        <div className="cells md:grid-cols-12">
          <div className="flex flex-col gap-8 px-5 py-10 md:col-span-8 md:px-6 md:py-14">
            <h1 id="project-title" className="text-hero font-medium text-fg">
              {t(project.title, lang)}
            </h1>
            <p className="max-w-[56ch] text-[1.0625rem] leading-relaxed text-fg-2 md:text-lg">{t(d.intro, lang)}</p>
            {project.note && <p className="label label-strong">{t(project.note, lang)}</p>}
          </div>
          <dl className="cells md:col-span-4">
            {meta.map((m) => (
              <div key={m.term} className="pad flex min-w-0 flex-col justify-between gap-2">
                <dt className="label label-strong">{m.term}</dt>
                <dd className="text-[0.9375rem] text-fg [overflow-wrap:anywhere]">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* 3. Kapak görseli */}
        <div className="border-t border-line">
          <ProjectImage
            image={project.cover}
            lang={lang}
            placeholderLabel={dict.work.noImage}
            ratio={1.6}
            sizes="(min-width: 1440px) 1440px, 100vw"
            priority
          />
        </div>

        {/* Teknik özellikler */}
        {d.specs && d.specs.length > 0 && (
          <dl className="cells grid-cols-2 border-t border-line md:grid-cols-4" aria-label={dict.detail.specs}>
            {d.specs.map((s) => (
              <div key={s.label.tr} className="pad flex flex-col gap-2">
                <dt className="label label-strong">{t(s.label, lang)}</dt>
                <dd className="text-[0.9375rem] text-fg">{t(s.value, lang)}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-16 border-t border-line md:mt-24">
          {sparse ? (
            <>
              {/* Ayrıntısı henüz yazılmamış proje: tek satırda placeholder */}
              <Row index="01" title={`${dict.detail.problem} · ${dict.detail.approach}`}>
                <Placeholder text={dict.detail.placeholder} />
              </Row>
              {/* 6. Kullanılan teknolojiler */}
          <Row index="02" title={dict.detail.technologies}>
            {project.stack.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s} className="label border border-line px-3 py-2 text-fg">
                    {s}
                  </li>
                ))}
              </ul>
            ) : (
              <Placeholder text={dict.detail.placeholder} />
            )}
          </Row>
              <Row index="03" title={`${dict.detail.process} · ${dict.detail.result}`}>
                <Placeholder text={dict.detail.placeholder} />
              </Row>
            </>
          ) : (
            <>
          {/* 4. Problem / motivasyon */}
          <Row index="01" title={dict.detail.problem}>
            {d.problem ? (
              <p className="prose-b max-w-[64ch]">{t(d.problem, lang)}</p>
            ) : (
              <Placeholder text={dict.detail.placeholder} />
            )}
          </Row>
          {/* 5. Tasarım yaklaşımı */}
          <Row index="02" title={dict.detail.approach}>
            <Paragraphs items={d.approach} lang={lang} dict={dict} />
          </Row>
          {/* 6. Kullanılan teknolojiler */}
          <Row index="03" title={dict.detail.technologies}>
            {project.stack.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <li key={s} className="label border border-line px-3 py-2 text-fg">
                    {s}
                  </li>
                ))}
              </ul>
            ) : (
              <Placeholder text={dict.detail.placeholder} />
            )}
          </Row>
          {/* 7. Geliştirme süreci */}
          <Row index="04" title={dict.detail.process}>
            <Paragraphs items={d.process} lang={lang} dict={dict} />
          </Row>
          {/* 8. Sonuç */}
          <Row index="05" title={dict.detail.result}>
            <Paragraphs items={d.result} lang={lang} dict={dict} />
            {d.lessons && d.lessons.length > 0 && (
              <div className="mt-10">
                <h3 className="subhead">{dict.detail.lessons}</h3>
                <div className="prose-b mt-4 max-w-[64ch]">
                  <ul>
                    {d.lessons.map((l) => (
                      <li key={l.tr}>{t(l, lang)}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </Row>
            </>
          )}
        </div>

        {/* 9. Ek görseller */}
        <section aria-labelledby="gallery-title" className="mt-16 border-t border-line md:mt-24">
          <div className="pad border-b border-line py-6 md:py-7">
            <Subhead as="h2" index={sparse ? "04" : "06"}>
              <span id="gallery-title">{dict.detail.gallery}</span>
            </Subhead>
          </div>
          {d.gallery.length > 0 ? (
            <div className="cells md:grid-cols-2">
              {d.gallery.map((g) => (
                <figure key={g.src} className="flex flex-col">
                  <a href={g.src} target="_blank" rel="noopener noreferrer" className="group block">
                    <div className="relative aspect-[1.6] w-full overflow-hidden bg-bg-2">
                      {/* Farklı oranlı görseller aynı çerçevede, kırpılmadan */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={g.src}
                        alt={t(g.alt, lang)}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 size-full object-contain p-4 transition-transform duration-500 group-hover:scale-[1.02] motion-reduce:transition-none md:p-6"
                      />
                    </div>
                  </a>
                  <figcaption className="label border-t border-line px-5 py-3 text-fg-2 md:px-6">
                    {t(g.caption ?? g.alt, lang)}
                  </figcaption>
                </figure>
              ))}
              {d.gallery.length % 2 === 1 && <div aria-hidden className="hidden md:block" />}
            </div>
          ) : (
            <div className="pad">
              <Placeholder text={dict.detail.noGallery} />
            </div>
          )}
        </section>

        {/* 10. İlgili projeler */}
        {related.length > 0 && (
          <section aria-labelledby="related-title" className="mt-16 border-t border-line md:mt-24">
            <div className="pad flex items-baseline justify-between border-b border-line py-6 md:py-7">
              <Subhead as="h2" index={sparse ? "05" : "07"}>
                <span id="related-title">{dict.detail.related}</span>
              </Subhead>
              <Link href={`/${lang}/#work`} className="label link-u text-fg-2 hover:text-fg">
                {dict.work.allWork}
              </Link>
            </div>
            <div className="cells md:grid-cols-2">
              {related.map((p) => (
                <ProjectSheet key={p.slug} project={p} lang={lang} dict={dict} />
              ))}
            </div>
          </section>
        )}
      </article>
    </main>
  );
}
