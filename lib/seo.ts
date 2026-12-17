import type { Metadata } from "next";
import { site } from "@/content/site";
import { locales, type Locale } from "@/content/types";

/** Bir yolun iki dildeki adresleri. path: "/work/k2-usbc-guc/" gibi (dil öneki olmadan). */
export function alternates(lang: Locale, path = "/"): Metadata["alternates"] {
  const languages = Object.fromEntries(locales.map((l) => [l, `/${l}${path}`]));
  return {
    canonical: `/${lang}${path}`,
    languages: { ...languages, "x-default": `/tr${path}` },
  };
}

export const ogImage = {
  url: "/og.jpg",
  width: 1200,
  height: 630,
  alt: "K2 — USB-C 3.3 V güç kartı, 3D render",
};

export function pageMeta({
  lang,
  path,
  title,
  description,
}: {
  lang: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  return {
    title,
    description,
    alternates: alternates(lang, path),
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: `/${lang}${path}`,
      locale: lang === "tr" ? "tr_TR" : "en_US",
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage.url] },
  };
}
