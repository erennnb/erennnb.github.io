import { journey } from "@/content/journey";
import type { Locale } from "@/content/types";
import { t, type Dictionary } from "@/dictionaries";
import { Reveal } from "./reveal";
import { SectionHeader } from "./section-header";

// Dikey zaman çizelgesi; yalnızca doğrulanmış kilometre taşları.
export function Journey({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const entries = [...journey].sort((a, b) => a.sort.localeCompare(b.sort));
  return (
    <section id="journey" aria-labelledby="journey-title" className="mt-24 md:mt-36">
      <SectionHeader id="journey" title={dict.sections.journey} />
      <Reveal>
        <ol className="cells">
          {entries.map((e) => (
            <li key={e.sort} className="grid grid-cols-[5.5rem_1fr] md:grid-cols-[10rem_1fr]">
              <p
                className={`label border-r border-line px-5 py-6 md:px-6 ${
                  e.upcoming ? "text-fg-2" : "label-strong"
                }`}
              >
                <time>{t(e.date, lang)}</time>
              </p>
              <div className="flex flex-col gap-2 px-5 py-6 md:grid md:grid-cols-[minmax(0,5fr)_minmax(0,4fr)] md:gap-8 md:px-6">
                <h3 className={`subhead ${e.upcoming ? "text-fg-2!" : ""}`}>{t(e.title, lang)}</h3>
                {e.detail && <p className="text-[0.9375rem] leading-relaxed text-fg-2">{t(e.detail, lang)}</p>}
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
