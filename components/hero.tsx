import Link from "next/link";
import { ArrowDown } from "lucide-react";
import { site } from "@/content/site";
import { activeSocials } from "@/content/socials";
import type { Locale } from "@/content/types";
import { t, type Dictionary } from "@/dictionaries";

export function Hero({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const github = activeSocials.find((s) => s.id === "github");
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
        {/* Başlık bloğu */}
        <div className="flex min-h-[min(78svh,46rem)] flex-col justify-between gap-16 px-5 pb-6 pt-10 md:col-span-8 md:px-6 md:pb-8 md:pt-12">
          <p className="label flex flex-col gap-1 text-fg-2">
            <span className="text-fg">{t(site.role, lang)}</span>
            <span>{t(site.label, lang)}</span>
          </p>
          <h1 id="hero-title" className="text-display font-medium text-fg">
            <span className="sr-only">{site.name} — </span>
            {site.headline[lang].map((line, i) => (
              <span key={line} className={`block ${i === 1 ? "text-fg-2" : ""}`}>
                {line}
              </span>
            ))}
          </h1>
        </div>

        {/* Bilgi sütunu: teknik çizimdeki antet gibi */}
        <dl className="cells md:col-span-4">
          {facts.map((f) => (
            <div key={f.term} className="pad flex min-h-24 flex-col justify-between gap-3">
              <dt lang={f.en ? "en" : undefined} className="label text-fg-2">
                {f.term}
              </dt>
              <dd className="text-[0.9375rem] text-fg">{f.value}</dd>
            </div>
          ))}
        </dl>

        <p className="pad text-[1.0625rem] leading-relaxed text-fg-2 md:col-span-8 md:py-6 md:text-lg">
          <span className="block max-w-[52ch]">{t(site.intro, lang)}</span>
        </p>
        <Link
          href={`/${lang}/#work`}
          className="group pad flex items-center justify-between gap-4 text-[0.9375rem] text-fg transition-colors duration-150 hover:bg-bg-2 md:col-span-4"
        >
          {dict.hero.explore}
          <ArrowDown
            aria-hidden
            strokeWidth={1.5}
            className="size-4 transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transition-none"
          />
        </Link>
      </div>
    </section>
  );
}
