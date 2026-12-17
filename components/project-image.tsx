import Image from "next/image";
import type { Img, Locale } from "@/content/types";

/** Proje görseli; yoksa açıkça "placeholder" olduğu belli olan bir alan. */
export function ProjectImage({
  image,
  lang,
  placeholderLabel,
  ratio = 1.6,
  sizes = "(min-width: 768px) 50vw, 100vw",
  hover = false,
  priority = false,
}: {
  image?: Img;
  lang: Locale;
  placeholderLabel: string;
  ratio?: number;
  sizes?: string;
  hover?: boolean;
  priority?: boolean;
}) {
  return (
    <div className="relative w-full overflow-hidden bg-bg-2" style={{ aspectRatio: ratio }}>
      {image ? (
        <Image
          src={image.src}
          alt={image.alt[lang]}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover ${
            hover
              ? "transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              : ""
          }`}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          {/* İnce çapraz çizgiler: boş çizim alanı */}
          <svg aria-hidden className="absolute inset-0 size-full text-line" preserveAspectRatio="none">
            <line x1="0" y1="0" x2="100%" y2="100%" stroke="currentColor" strokeWidth="1" />
            <line x1="100%" y1="0" x2="0" y2="100%" stroke="currentColor" strokeWidth="1" />
          </svg>
          <span className="label relative bg-bg-2 px-2 py-1 text-fg-2">{placeholderLabel}</span>
        </div>
      )}
    </div>
  );
}
