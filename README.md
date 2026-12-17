# erennnb.github.io

Eren Beşkaya'nın kişisel portföy sitesi: elektronik, gömülü sistemler ve PCB tasarımı projeleri.

**Site:** https://erennnb.github.io

## Teknolojiler

- Next.js (App Router, statik export) + TypeScript
- Tailwind CSS
- Motion (Framer Motion) — hafif animasyonlar
- lucide-react — ikonlar
- Geist Sans / Geist Mono — yazı tipleri
- gray-matter + marked — Notlar (blog)
- GitHub Actions → GitHub Pages

Tasarım kuralları: [`docs/DESIGN_BRIEF.md`](docs/DESIGN_BRIEF.md) · Tasarım B notları: [`docs/tasarim-b-notlari.md`](docs/tasarim-b-notlari.md)

## Klasör yapısı

```
app/                  sayfalar (app/[lang]/… → /tr/ ve /en/)
  [lang]/work/[slug]/ proje detay sayfaları
  [lang]/notes/       Notlar (blog)
components/           arayüz bileşenleri
content/              site içeriği (kişi, projeler, yetkinlik, yolculuk, eğitim, sosyal)
  notes/              blog yazıları (.md)
dictionaries/         arayüz metinleri (tr.ts, en.ts)
lib/                  yardımcılar (notlar, SEO, bölümler)
public/
  images/work/<slug>/ proje görselleri (.webp)
  cv/                 CV PDF'leri
scripts/              görsel hazırlama betiği
```

## Yerelde çalıştırma

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # out/ klasörüne statik site üretir
```

`main` dalına her push'ta GitHub Actions siteyi derleyip yayınlar.

## Yeni proje ekleme

1. Görselleri (`.png` / `.jpg`) `public/images/work/<slug>/` içine koy. Kapak görselinin adı `cover` ile başlasın.
2. `npm run images` çalıştır: görseller en fazla 1600 px genişliğe küçülür, `.webp` olur,
   KiCad'in lila arka planı koyulaşır, kapak 16:10'a oturur.
3. `content/projects.ts` dosyasına TR + EN alanlarıyla yeni bir kayıt ekle.
   Bilinmeyen detay alanlarını `null` bırak; sayfada "placeholder" olarak görünür.
4. İstersen `content/journey.ts` dosyasına bir satır ekle.
5. `npm run build` ile kontrol et, commit at, push et.

## Yeni yazı ekleme

1. `content/notes/<slug>.md` oluştur:

   ```md
   ---
   title: "Başlık"
   date: 2027-01-15
   lang: tr
   summary: "Kısa özet"
   tags: [stm32, not]
   draft: true
   ---

   Yazı metni (Markdown).
   ```

2. `draft: true` olan yazı sitede hiçbir yerde görünmez. Yayınlamak için `draft: false` yap.
3. Build al, commit at, push et.
