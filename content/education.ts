import type { EducationEntry } from "./types";

// Not ortalaması gizlilik gereği yazılmaz.
export const education: EducationEntry[] = [
  {
    school: { tr: "Aksaray Üniversitesi", en: "Aksaray University" },
    program: {
      tr: "Elektrik-Elektronik Mühendisliği, Lisans · 2. sınıf",
      en: "BSc Electrical & Electronics Engineering · 2nd year",
    },
    period: { tr: "2025 – 2029 (beklenen)", en: "2025 – 2029 (expected)" },
    notes: [
      {
        tr: "Bireysel çalışma: C programlama ve STM32F4 ile gömülü yazılım (HAL / CubeMX), devam ediyor",
        en: "Self-study: C programming and embedded software with STM32F4 (HAL / CubeMX), ongoing",
      },
    ],
  },
];
