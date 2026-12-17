"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import type { Locale } from "@/content/types";
import type { Dictionary } from "@/dictionaries";
import { navItems, sectionIds } from "@/lib/sections";
import { useActiveSection } from "@/lib/use-active-section";
import { useLangHref } from "@/lib/use-lang-href";

function Lang({ lang, label }: { lang: Locale; label: string }) {
  const tr = useLangHref("tr");
  const en = useLangHref("en");
  return (
    <div role="group" aria-label={label} className="label flex h-full">
      {(
        [
          ["tr", tr],
          ["en", en],
        ] as const
      ).map(([code, href]) =>
        code === lang ? (
          <span key={code} aria-current="true" className="flex items-center px-3 text-fg">
            {code.toUpperCase()}
          </span>
        ) : (
          <Link
            key={code}
            href={href}
            hrefLang={code}
            lang={code}
            className="flex items-center px-3 text-fg-2 transition-colors duration-150 hover:text-fg"
          >
            {code.toUpperCase()}
          </Link>
        )
      )}
    </div>
  );
}

export function SiteHeader({
  lang,
  dict,
  name,
  initials,
}: {
  lang: Locale;
  dict: Dictionary;
  name: string;
  initials: string;
}) {
  const pathname = usePathname();
  const onNotes = pathname?.includes("/notes");
  const items = navItems(lang, dict);
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (id: string) => (id === "notes" ? onNotes : !onNotes && active === id);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg">
      <a
        href="#main"
        className="label sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-10 focus:bg-fg focus:px-3 focus:py-2 focus:text-bg"
      >
        {dict.nav.skip}
      </a>
      <div className="sheet flex h-14 items-stretch">
        <Link
          href={`/${lang}/`}
          onClick={() => setOpen(false)}
          aria-label={name}
          className="flex w-14 shrink-0 items-center justify-center border-r border-line font-mono text-[0.8125rem] font-medium tracking-tight text-fg"
        >
          {initials}
        </Link>
        <Link
          href={`/${lang}/`}
          onClick={() => setOpen(false)}
          className="flex items-center border-r border-line px-4 text-[0.875rem] font-medium tracking-[-0.01em] text-fg md:px-5"
        >
          {name}
        </Link>

        <nav aria-label="Ana" className="ml-auto hidden h-full lg:block">
          <ul className="flex h-full">
            {items.map((item, i) => (
              <li key={item.id} className="h-full border-l border-line">
                <Link
                  href={item.href}
                  aria-current={isActive(item.id) ? "true" : undefined}
                  className={`label relative flex h-full items-center gap-2 px-4 transition-colors duration-150 xl:px-5 ${
                    isActive(item.id) ? "bg-bg-2 text-fg" : "text-fg-2 hover:bg-bg-2 hover:text-fg"
                  }`}
                >
                  <span className="text-muted">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                  {isActive(item.id) && <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-fg" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex h-full border-l border-line lg:ml-0">
          <Lang lang={lang} label={dict.nav.language} />
          <button
            type="button"
            className="label flex h-full cursor-pointer items-center border-l border-line px-4 text-fg lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? dict.nav.close : dict.nav.menu}
          </button>
        </div>
      </div>

      {/* Kaydırma ilerleme çizgisi */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="absolute inset-x-0 -bottom-px h-px origin-left bg-accent"
          style={{ scaleX: scrollYProgress }}
        />
      )}

      <nav id="mobile-nav" aria-label="Ana" hidden={!open} className="border-t border-line lg:hidden">
        <ul className="sheet cells grid-cols-2">
          {items.map((item, i) => (
            <li key={item.id}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.id) ? "true" : undefined}
                className={`flex min-h-16 flex-col justify-between gap-2 p-4 ${isActive(item.id) ? "bg-bg-2" : ""}`}
              >
                <span className="label text-fg-2">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-base text-fg">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
