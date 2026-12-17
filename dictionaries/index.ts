import { locales, type Locale, type L } from "@/content/types";
import tr, { type Dictionary } from "./tr";
import en from "./en";

const dictionaries: Record<Locale, Dictionary> = { tr, en };

export { locales };
export type { Locale, Dictionary };

export const defaultLocale: Locale = "tr";

export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

export const getDictionary = (lang: Locale) => dictionaries[lang];

/** Çift dilli alandan istenen dili seç */
export const t = (value: L, lang: Locale) => value[lang];

export const otherLocale = (lang: Locale): Locale => (lang === "tr" ? "en" : "tr");
