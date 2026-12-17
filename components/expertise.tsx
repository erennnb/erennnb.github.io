import { expertise } from "@/content/expertise";
import type { Locale } from "@/content/types";
import { t, type Dictionary } from "@/dictionaries";
import { Reveal } from "./reveal";
import { SectionHeader } from "./section-header";
import { Subhead } from "./subhead";

// Editoryal listeler; yüzde veya çubuk yok.
export function Expertise({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  return (
    <section id="expertise" aria-labelledby="expertise-title" className="mt-24 md:mt-36">
      <SectionHeader id="expertise" title={dict.sections.expertise} />
      <Reveal className="cells md:grid-cols-3">
        {expertise.map((group, gi) => (
          <div
            key={group.id}
            className={`flex flex-col gap-6 px-5 py-7 md:px-6 md:py-8 ${group.id === "next" ? "bg-bg-2!" : ""}`}
          >
            <Subhead index={String(gi + 1).padStart(2, "0")}>{t(group.title, lang)}</Subhead>
            <ul className="flex flex-col">
              {group.items.map((item) => (
                <li
                  key={item.name}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-t border-line py-3 last:border-b"
                >
                  <span className={`text-cell ${group.id === "next" ? "text-fg-2" : "text-fg"}`}>{item.name}</span>
                  {item.note && <span className="label text-fg-2">{t(item.note, lang)}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
