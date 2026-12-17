import type { Dictionary } from "@/dictionaries";
import type { Locale } from "@/content/types";

// Navigasyon sırası. "notes" ayrı bir sayfadır, diğerleri ana sayfadaki bölümler.
export const sectionIds = ["work", "about", "expertise", "journey", "notes", "contact"] as const;
export type SectionId = (typeof sectionIds)[number];

export function navItems(lang: Locale, dict: Dictionary) {
  return sectionIds.map((id) => ({
    id,
    label: dict.nav[id],
    href: id === "notes" ? `/${lang}/notes/` : `/${lang}/#${id}`,
    isPage: id === "notes",
  }));
}
