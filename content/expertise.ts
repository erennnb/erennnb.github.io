import type { ExpertiseGroup } from "./types";

// Yalnızca doğrulanmış içerik. Yüzde / çubuk yok.
export const expertise: ExpertiseGroup[] = [
  {
    id: "using",
    title: { tr: "Kullanıyorum", en: "Using" },
    items: [
      { name: "C" },
      { name: "KiCad", note: { tr: "şema + PCB yerleşimi", en: "schematic + PCB layout" } },
      { name: "Proteus" },
      { name: "Arduino" },
      { name: "Git / GitHub" },
    ],
  },
  {
    id: "learning",
    title: { tr: "Öğreniyorum", en: "Learning" },
    items: [
      { name: "STM32", note: { tr: "HAL / CubeMX", en: "HAL / CubeMX" } },
      { name: "İngilizce", note: { tr: "düzenli çalışıyorum", en: "studying regularly" } },
    ],
  },
  {
    id: "next",
    title: { tr: "Sırada", en: "Next" },
    items: [{ name: "FPGA" }],
  },
];
