/* eslint-disable @next/next/no-html-link-for-pages -- Bu sayfa Next yönlendiricisinin dışında; düz <a> bilinçli. */
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { NotFoundContent } from "@/components/not-found-content";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `404 — ${site.name}`,
  robots: { index: false },
};

// Hiçbir rotaya uymayan adresler için 404 (out/404.html).
export default function GlobalNotFound() {
  return (
    <html lang="tr" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="bg-bg text-fg">
        <header className="border-b border-line">
          <div className="sheet flex h-14 items-stretch">
            <a
              href="/tr/"
              aria-label={site.name}
              className="flex w-14 items-center justify-center border-r border-line font-mono text-[0.8125rem] font-medium text-fg"
            >
              {site.initials}
            </a>
            <a href="/tr/" className="flex items-center border-r border-line px-4 text-[0.875rem] font-medium text-fg md:px-5">
              {site.name}
            </a>
          </div>
        </header>
        <main className="sheet border-b border-line">
          <NotFoundContent />
        </main>
      </body>
    </html>
  );
}
