import tr from "@/dictionaries/tr";
import en from "@/dictionaries/en";

/** 404 içeriği (iki dilde). Hem global 404'te hem dil içi notFound() çağrılarında kullanılır. */
export function NotFoundContent() {
  return (
    <div className="cells md:grid-cols-2">
      {(
        [
          ["tr", tr],
          ["en", en],
        ] as const
      ).map(([code, d]) => {
        // Sayfada tek h1 olsun
        const Heading = code === "tr" ? "h1" : "h2";
        return (
        <section key={code} lang={code} className="flex min-h-[50svh] flex-col justify-between gap-12 px-5 py-10 md:px-6 md:py-14">
          <p className="label label-strong">404 · {code.toUpperCase()}</p>
          <div>
            <Heading className="text-hero font-medium text-fg">{d.notFound.title}</Heading>
            <p className="mt-6 max-w-[40ch] text-[1.0625rem] leading-relaxed text-fg-2">{d.notFound.text}</p>
          </div>
          <a href={`/${code}/`} className="subhead link-u w-fit">
            {d.notFound.home} →
          </a>
        </section>
        );
      })}
    </div>
  );
}
