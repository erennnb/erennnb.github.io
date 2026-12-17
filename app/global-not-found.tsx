import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import tr from "@/dictionaries/tr";
import en from "@/dictionaries/en";

export const metadata: Metadata = {
  title: "404",
  robots: { index: false },
};

// Hiçbir rotaya uymayan adresler için 404 (iki dilde).
export default function GlobalNotFound() {
  return (
    <html lang="tr" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <main className="p-8">
          <p>404</p>
          <h1>{tr.notFound.title}</h1>
          <p lang="en">{en.notFound.title}</p>
          <a href="/tr/">{tr.notFound.home}</a> / <a href="/en/">{en.notFound.home}</a>
        </main>
      </body>
    </html>
  );
}
