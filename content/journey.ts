import type { JourneyEntry } from "./types";

// Yalnızca doğrulanmış kilometre taşları. Yarışma sonucu, sertifika vb. uydurma.
export const journey: JourneyEntry[] = [
  {
    date: { tr: "2025", en: "2025" },
    sort: "2025-09",
    title: {
      tr: "Aksaray Üniversitesi, Elektrik-Elektronik Mühendisliği",
      en: "Aksaray University, Electrical & Electronics Engineering",
    },
    detail: { tr: "Lisans eğitimine başladım.", en: "Started my bachelor's degree." },
  },
  {
    date: { tr: "Kas 2026", en: "Nov 2026" },
    sort: "2026-11a",
    title: { tr: "C ve PCB tasarımı", en: "C and PCB design" },
    detail: {
      tr: "C programlamayı ve KiCad ile PCB tasarımını kendi kendime öğrenmeye başladım.",
      en: "Started teaching myself C programming and PCB design in KiCad.",
    },
  },
  {
    date: { tr: "Kas 2026", en: "Nov 2026" },
    sort: "2026-11b",
    title: { tr: "İlk PCB projeleri GitHub'da", en: "First PCB projects on GitHub" },
    detail: {
      tr: "K2 USB-C 3.3 V güç kartı ve U1 ışıklı buton kartı.",
      en: "K2 USB-C 3.3 V power board and U1 backlit pushbutton board.",
    },
  },
  {
    date: { tr: "Ara 2026", en: "Dec 2026" },
    sort: "2026-12a",
    title: {
      tr: "TEKNOFEST 2027 Çip Tasarım Yarışması",
      en: "TEKNOFEST 2027 Chip Design Competition",
    },
    detail: { tr: "Yarışmaya hazırlanmaya başladım.", en: "Started preparing for the competition." },
  },
  {
    date: { tr: "Ara 2026", en: "Dec 2026" },
    sort: "2026-12b",
    title: { tr: "Bu portföy sitesi yayında", en: "This portfolio went live" },
  },
  {
    date: { tr: "Sırada", en: "Next" },
    sort: "2099",
    title: { tr: "STM32, ardından FPGA", en: "STM32, then FPGA" },
    upcoming: true,
  },
];
