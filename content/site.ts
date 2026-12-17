import type { L } from "./types";

// Kişisel bilgiler. Gizlilik: telefon, açık adres, doğum tarihi, not ortalaması
// gibi bilgiler buraya EKLENMEZ.

export const site = {
  url: "https://erennnb.github.io",
  name: "Eren Beşkaya",
  /** Dosya adlarında ve monogramda kullanılan Türkçe karaktersiz yazım */
  asciiName: "Eren BESKAYA",
  initials: "EB",
  email: "ebeskaya06@gmail.com",

  role: {
    tr: "Elektrik-Elektronik Mühendisliği Öğrencisi",
    en: "Electrical & Electronics Engineering Student",
  } satisfies L,

  /** Hero'daki küçük kimlik etiketi */
  label: {
    tr: "Gömülü yazılım · PCB tasarımı",
    en: "Embedded software · PCB design",
  } satisfies L,

  location: { tr: "Ankara, Türkiye", en: "Ankara, Türkiye" } satisfies L,

  // TODO: Eren onaylasın — bu satırı Eren söylemedi, düzenlenebilir placeholder.
  availability: {
    tr: "Staj ve proje işbirliklerine açık",
    en: "Open to internships and project collaborations",
  } satisfies L,

  headline: {
    tr: ["Fikirleri tasarlamak.", "Geleceği inşa etmek."],
    en: ["Engineering ideas.", "Building the future."],
  },

  intro: {
    tr: "Elektronik, gömülü sistemler ve yazılımın kesiştiği yeri; tasarlayarak, geliştirerek ve deneyerek keşfediyorum.",
    en: "Exploring the intersection of electronics, embedded systems and software through design, development and experimentation.",
  } satisfies L,

  description: {
    tr: "Eren Beşkaya — Aksaray Üniversitesi Elektrik-Elektronik Mühendisliği öğrencisi. Gömülü yazılım, PCB tasarımı ve elektronik projeleri.",
    en: "Eren Beşkaya — Electrical & Electronics Engineering student at Aksaray University. Embedded software, PCB design and electronics projects.",
  } satisfies L,

  about: {
    lead: {
      tr: "Aksaray Üniversitesi'nde Elektrik-Elektronik Mühendisliği 2. sınıf öğrencisiyim. Gömülü yazılım ve PCB tasarımı üzerine çalışıyorum.",
      en: "I'm a second-year Electrical & Electronics Engineering student at Aksaray University, working on embedded software and PCB design.",
    } satisfies L,
    body: [
      {
        tr: "C'yi, KiCad'i ve şimdi de STM32'yi kendi kendime, proje yaparak öğreniyorum. Bir kart tasarlarken parçayı datasheet'ten seçiyor, kararı hesapla ve LTspice simülasyonuyla kontrol ediyorum. Örneğin E1 güç giriş katında ters polarite koruması için seri diyot yerine P-MOSFET kullanarak kaybı 1,4 W'tan 0,1 W'a indirdim.",
        en: "I'm teaching myself C, KiCad and now STM32 by building projects. When I design a board, I pick parts from the datasheet and check each decision with calculations and LTspice simulation. On the E1 power input stage, for example, I used a P-MOSFET instead of a series diode for reverse-polarity protection and cut the loss from 1.4 W to 0.1 W.",
      },
      {
        tr: "Her projeyi; hesaplarıyla, yaptığım hatalarla ve öğrendiklerimle birlikte GitHub'da belgeliyorum.",
        en: "I document every project on GitHub, together with the calculations, the mistakes I made and what I learned.",
      },
    ] satisfies L[],
    direction: {
      tr: "Hedefim Türkiye savunma sanayiinde gömülü sistemler ve donanım alanında mühendis olarak çalışmak.",
      en: "My goal is to work as an embedded systems and hardware engineer in Türkiye's defense industry.",
    } satisfies L,
    interests: {
      tr: ["Gömülü yazılım (C, Arduino, STM32)", "PCB tasarımı (KiCad)", "İleride: FPGA"],
      en: ["Embedded software (C, Arduino, STM32)", "PCB design (KiCad)", "Later on: FPGA"],
    },
    now: {
      tr: "STM32 (HAL / CubeMX) öğreniyorum ve TEKNOFEST 2027 Çip Tasarım Yarışması'na hazırlanıyorum.",
      en: "Learning STM32 (HAL / CubeMX) and preparing for the TEKNOFEST 2027 Chip Design Competition.",
    } satisfies L,
    hobby: {
      tr: "Boş zamanlarımda mobil uygulama geliştiriyorum.",
      en: "In my spare time I build mobile apps.",
    } satisfies L,
  },

  cv: {
    tr: "/cv/Eren_BESKAYA_CV_TR.pdf",
    en: "/cv/Eren_BESKAYA_CV_EN.pdf",
  },
};
