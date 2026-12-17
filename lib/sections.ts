import type { Dictionary } from "@/dictionaries";
import type { Locale } from "@/content/types";

// Navigasyon ve sayfa sırası (Hakkımda, Çalışmalar'dan önce). "notes" ayrı bir sayfadır, diğerleri ana sayfadaki bölümler.
export const sectionIds = ["about", "work", "expertise", "journey", "notes", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];

export function navItems(lang: Locale, dict: Dictionary) {
  return sectionIds.map((id) => ({
    id,
    label: dict.nav[id],
    href: id === "notes" ? `/${lang}/notes/` : `/${lang}/#${id}`,
    isPage: id === "notes",
  }));
}

/** Bölüm numarası (navigasyondaki ile aynı): "01" … "06" */
export const sectionIndex = (id: SectionId) => String(sectionIds.indexOf(id) + 1).padStart(2, "0");
export const sectionTotal = String(sectionIds.length).padStart(2, "0");
