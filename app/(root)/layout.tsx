import type { Metadata } from "next";
import { site } from "@/content/site";

// Kök adres (/) için ayrı, çok küçük bir layout. Ziyaretçiyi /tr/ adresine gönderir.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.name,
  alternates: { canonical: "/tr/" },
  robots: { index: false, follow: true },
};

export default function RootRedirectLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr">
      <body style={{ background: "#080808", color: "#858585", fontFamily: "ui-monospace, monospace" }}>
        {children}
      </body>
    </html>
  );
}
