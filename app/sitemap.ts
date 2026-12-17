import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { locales } from "@/content/types";
import { getNotes } from "@/lib/notes";

export const dynamic = "force-static";

// Taslak yazılar getNotes() tarafından zaten dışarıda bırakılır.
export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (path: string, lastModified?: string) => ({
    url: `${site.url}/tr${path}`,
    lastModified: lastModified ? new Date(lastModified) : undefined,
    alternates: {
      languages: Object.fromEntries(locales.map((l) => [l, `${site.url}/${l}${path}`])),
    },
  });

  const pages = ["/", "/notes/", ...projects.map((p) => `/work/${p.slug}/`)].map((p) => entry(p));

  const notes = locales.flatMap((lang) =>
    getNotes(lang).map((n) => ({
      url: `${site.url}/${lang}/notes/${n.slug}/`,
      lastModified: new Date(n.date),
    }))
  );

  return [...pages, ...notes];
}
