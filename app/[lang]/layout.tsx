import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "../globals.css";
import { site } from "@/content/site";
import { getDictionary, isLocale, locales } from "@/dictionaries";
import { pageMeta } from "@/lib/seo";
import { MotionProvider } from "@/components/motion-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    metadataBase: new URL(site.url),
    ...pageMeta({ lang, path: "/", title: dict.meta.title, description: site.description[lang] }),
    title: { default: dict.meta.title, template: `%s — ${site.name}` },
    authors: [{ name: site.name, url: site.url }],
  };
}

export const viewport: Viewport = {
  themeColor: "#080808",
  colorScheme: "dark",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html lang={lang} className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-bg text-fg">
        <MotionProvider>
          <SiteHeader lang={lang} dict={getDictionary(lang)} name={site.name} initials={site.initials} />
          {children}
          <SiteFooter dict={getDictionary(lang)} />
        </MotionProvider>
      </body>
    </html>
  );
}
