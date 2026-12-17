// İçerik tipleri. Sitedeki tüm içerik bu tiplere uyan dosyalardan gelir;
// bileşenlerin içinde tekrar eden içerik yazılmaz.

export const locales = ["tr", "en"] as const;
export type Locale = (typeof locales)[number];

/** Türkçe + İngilizce metin */
export type L = { tr: string; en: string };

/** Görsel. `src` public/ klasörüne göredir. */
export type Img = {
  src: string;
  alt: L;
  caption?: L;
  /** Görselin gerçek oranı (genişlik / yükseklik). Yer tutucu kutular için. */
  ratio?: number;
};

export type ProjectCategory = "pcb" | "embedded" | "software" | "experiments";

/**
 * done        → Tasarım tamamlandı
 * in-progress → Devam ediyor
 * on-hold     → Beklemede
 * developing  → Geliştiriliyor
 * unspecified → Durum belirtilmedi (placeholder)
 */
export type ProjectStatus = "done" | "in-progress" | "on-hold" | "developing" | "unspecified";

export type Project = {
  slug: string;
  /** Eren'in kendi proje kodu (K2, U1, E1 …). Yoksa boş. */
  code?: string;
  title: L;
  category: ProjectCategory;
  status: ProjectStatus;
  /** Yıl (repo tarihinden). Bilinmiyorsa boş bırak. */
  year?: number;
  /** Ana sayfadaki kısa açıklama */
  summary: L;
  stack: string[];
  repo?: string;
  /** Ana sayfada büyük görselle gösterilsin mi? */
  featured: boolean;
  /** Grup projesiyse not */
  note?: L;
  cover?: Img;
  detail: {
    intro: L;
    /** null → sayfada "placeholder" olarak işaretlenir */
    problem: L | null;
    approach: L[] | null;
    process: L[] | null;
    result: L[] | null;
    lessons?: L[];
    specs?: { label: L; value: L }[];
    gallery: Img[];
  };
};

export type ExpertiseGroup = {
  id: "using" | "learning" | "next";
  title: L;
  items: { name: string; note?: L }[];
};

export type JourneyEntry = {
  /** Gösterilecek tarih ("2025", "Kas 2026" …) */
  date: L;
  /** Sıralama için ISO tarih (yyyy-mm) */
  sort: string;
  title: L;
  detail?: L;
  /** Gelecek / planlanan */
  upcoming?: boolean;
};

export type EducationEntry = {
  school: L;
  program: L;
  period: L;
  notes: L[];
};

export type Social = {
  id: "github" | "linkedin" | "instagram";
  label: string;
  /** Boşsa sitede görünmez */
  url: string;
  handle: string;
};
