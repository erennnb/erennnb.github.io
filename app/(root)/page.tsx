/* eslint-disable @next/next/no-html-link-for-pages -- Bu sayfa Next yönlendiricisinin dışında; düz <a> bilinçli. */
// Statik export'ta sunucu yönlendirmesi yok: meta refresh + JS ile /tr/'ye gönder.
export default function RootRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/tr/" />
      <script dangerouslySetInnerHTML={{ __html: `location.replace("/tr/")` }} />
      <p style={{ padding: 32, fontSize: 13 }}>
        <a href="/tr/" style={{ color: "#f2f2f2" }}>
          erennnb.github.io/tr/
        </a>
      </p>
    </>
  );
}
