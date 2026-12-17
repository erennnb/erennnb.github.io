import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { projectNumber, projects } from "@/content/projects";
import { site } from "@/content/site";
import { activeSocials } from "@/content/socials";
import type { Locale } from "@/content/types";
import { t, type Dictionary } from "@/dictionaries";

export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const github = activeSocials.find((s) => s.id === "github");
  const latest = projects.find((p) => p.featured && p.cover);

  const facts: { term: string; value: React.ReactNode; en?: boolean }[] = [
    { term: dict.hero.location, value: t(site.location, lang) },
    { term: dict.hero.availability, value: t(site.availability, lang) },
    {
      term: dict.hero.cv,
      value: (
        <span className="flex gap-4">
          <a href={site.cv.tr} download hrefLang="tr" className="link-u">
            CV (TR)
          </a>
          <a href={site.cv.en} download hrefLang="en" className="link-u">
            CV (EN)
          </a>
        </span>
      ),
    },
  ];
  if (github)
    facts.push({
      term: github.label,
      en: true,
      value: (
        <a href={github.url} target="_blank" rel="noopener noreferrer" className="link-u">
          github.com/{github.handle}
        </a>
      ),
    });

  return (
    <section id="top" aria-labelledby="hero-title" className="pt-14">
      <div className="cells md:grid-cols-12">
        {/* Kimlik + başlık + tanıtım */}
        <div className="flex flex-col justify-between gap-12 px-5 pb-8 pt-10 md:col-span-7 md:px-6 md:pb-10 md:pt-14 lg:col-span-8">
          <p className="label flex flex-wrap gap-x-3 gap-y-1">
            <span className="text-fg">{t(site.role, lang)}</span>
            <span aria-hidden className="text-muted">
              /
            </span>
            <span className="label-strong">{t(site.label, lang)}</span>
          </p>
          <div>
            <h1 id="hero-title" className="text-hero font-medium text-fg">
              <span className="sr-only">{site.name} — </span>
              {site.headline[lang].map((line, i) => (
                <span key={line} className={`block ${i === 1 ? "text-fg-2" : ""}`}>
                  {line}
                </span>
              ))}
            </h1>
            <p className="mt-8 max-w-[50ch] text-[1.0625rem] leading-relaxed text-fg-2 md:text-lg">
              {t(site.intro, lang)}
            </p>
          </div>
        </div>

        {/* Bilgi sütunu: teknik çizimdeki antet gibi */}
        <dl className="cells md:col-span-5 lg:col-span-4">
          {facts.map((f) => (
            <div key={f.term} className="pad flex flex-col justify-between gap-3">
              <dt lang={f.en ? "en" : undefined} className="label label-strong">
                {f.term}
              </dt>
              <dd className="text-[0.9375rem] text-fg">{f.value}</dd>
            </div>
          ))}
        </dl>

        {/* Alt sıra: şu an · son çalışma · keşfet */}
        <div className="pad flex flex-col gap-3 md:col-span-6 lg:col-span-4">
          <h2 className="subhead">{dict.hero.now}</h2>
          <p className="text-[0.9375rem] leading-relaxed text-fg-2">{t(site.about.now, lang)}</p>
        </div>

        {latest && (
          <Link
            href={`/${lang}/work/${latest.slug}/`}
            className="group pad flex items-center gap-5 transition-colors duration-150 hover:bg-bg-2 md:col-span-6 lg:col-span-4"
          >
            <span className="relative block aspect-[1.6] w-28 shrink-0 overflow-hidden bg-bg-2 md:w-32">
              <Image
                src={latest.cover!.src}
                alt=""
                fill
                sizes="128px"
                className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
            </span>
            <span className="flex min-w-0 flex-col gap-2">
              <span className="subhead">{dict.hero.latest}</span>
              <span className="text-[0.9375rem] leading-snug text-fg-2">
                <span className="font-mono text-[0.8125rem] text-fg-2">
                  {projectNumber(latest.slug)}
                  {latest.code && ` · ${latest.code}`}
                </span>{" "}
                {t(latest.title, lang)}
              </span>
            </span>
            <ArrowRight
              aria-hidden
              strokeWidth={1.5}
              className="ml-auto size-4 shrink-0 text-fg-2 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-fg motion-reduce:transition-none"
            />
          </Link>
        )}

        <Link
          href={`/${lang}/#work`}
          className="group pad flex items-center justify-between gap-4 transition-colors duration-150 hover:bg-bg-2 md:col-span-12 lg:col-span-4"
        >
          <span className="subhead">{dict.hero.explore}</span>
          <ArrowDown
            aria-hidden
            strokeWidth={1.5}
            className="size-4 text-fg-2 transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-fg motion-reduce:transition-none"
          />
        </Link>
      </div>
    </section>
  );
}
