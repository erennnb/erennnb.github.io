import { ArrowUpRight, Download } from "lucide-react";
import { site } from "@/content/site";
import { activeSocials } from "@/content/socials";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/dictionaries";
import { Reveal } from "./reveal";
import { SectionHeader } from "./section-header";

type Row = { label: string; value: string; href: string; external?: boolean; download?: boolean; en?: boolean };

export function Contact({ dict }: { lang: Locale; dict: Dictionary }) {
  const rows: Row[] = [
    { label: dict.contact.email, value: site.email, href: `mailto:${site.email}` },
    ...activeSocials.map((s) => ({
      label: s.label,
      value: s.url.replace(/^https?:\/\//, ""),
      href: s.url,
      external: true,
      en: true,
    })),
    { label: "CV (TR)", value: "Eren_BESKAYA_CV_TR.pdf", href: site.cv.tr, download: true },
    { label: "CV (EN)", value: "Eren_BESKAYA_CV_EN.pdf", href: site.cv.en, download: true },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="mt-24 md:mt-36">
      <SectionHeader id="contact" title={dict.sections.contact} />
      <Reveal className="cells md:grid-cols-12">
        <div className="flex flex-col justify-between gap-10 px-5 py-10 md:col-span-7 md:px-6 md:py-12">
          <p className="max-w-[16ch] text-hero font-medium text-fg">{dict.contact.headline}</p>
          <p className="max-w-[44ch] text-[1rem] leading-relaxed text-fg-2">{dict.contact.text}</p>
        </div>
        <ul className="cells md:col-span-5">
          {rows.map((r) => (
            <li key={r.href}>
              <a
                href={r.href}
                {...(r.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                {...(r.download ? { download: true } : {})}
                className="group pad flex min-h-20 items-center justify-between gap-4 transition-colors duration-150 hover:bg-bg-2"
              >
                <span className="flex min-w-0 flex-col gap-1.5">
                  <span lang={r.en ? "en" : undefined} className="subhead">
                    {r.label}
                  </span>
                  <span className="truncate text-[0.9375rem] text-fg-2 group-hover:text-fg">{r.value}</span>
                </span>
                {r.download ? (
                  <Download
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-4 shrink-0 text-fg-2 transition-transform duration-200 group-hover:translate-y-0.5 group-hover:text-fg motion-reduce:transition-none"
                  />
                ) : (
                  <ArrowUpRight
                    aria-hidden
                    strokeWidth={1.5}
                    className="size-4 shrink-0 text-fg-2 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg motion-reduce:transition-none"
                  />
                )}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
