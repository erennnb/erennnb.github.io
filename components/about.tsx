import { education } from "@/content/education";
import { site } from "@/content/site";
import type { Locale } from "@/content/types";
import { t, type Dictionary } from "@/dictionaries";
import { Reveal } from "./reveal";
import { SectionHeader } from "./section-header";
import { Subhead } from "./subhead";

export function About({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const edu = education[0];
  const facts = [
    {
      term: dict.about.education,
      body: (
        <>
          <span className="text-fg">{t(edu.school, lang)}</span>
          <br />
          {t(edu.program, lang)}
          <br />
          <span className="font-mono text-[0.8125rem] text-accent">{t(edu.period, lang)}</span>
          {edu.notes.map((n) => (
            <span key={n.tr} className="mt-2 block">
              {t(n, lang)}
            </span>
          ))}
        </>
      ),
    },
    {
      term: dict.about.interests,
      body: (
        <ul className="flex flex-col gap-1">
          {site.about.interests[lang].map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      ),
    },
    { term: dict.about.direction, body: t(site.about.direction, lang) },
    { term: dict.about.hobby, body: t(site.about.hobby, lang) },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="mt-24 md:mt-36">
      <SectionHeader id="about" title={dict.sections.about} />
      <Reveal className="cells md:grid-cols-12">
        <div className="px-5 py-8 md:col-span-7 md:px-6 md:py-10">
          <p className="max-w-[26ch] text-title font-normal text-fg">{t(site.about.lead, lang)}</p>
          <div className="mt-10 flex max-w-[56ch] flex-col gap-5">
            {site.about.body.map((p) => (
              <p key={p.tr} className="text-[1rem] leading-relaxed text-fg-2">
                {t(p, lang)}
              </p>
            ))}
          </div>
        </div>
        <dl className="cells md:col-span-5">
          {facts.map((f, i) => (
            <div key={f.term} className="pad flex flex-col gap-3 py-6 md:py-7">
              <dt>
                <Subhead as="span" index={String(i + 1).padStart(2, "0")}>
                  {f.term}
                </Subhead>
              </dt>
              <dd className="text-[0.9375rem] leading-relaxed text-fg-2">{f.body}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
