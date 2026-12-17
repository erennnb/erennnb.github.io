# CLAUDE.md — Eren Beşkaya Portföy Sitesi (erennnb.github.io)

Bu dosya Claude Code için yazıldı. Bu klasörde çalışan Claude Code, aşağıdaki planı
**baştan sona kendisi uygular**. Kullanıcı (Eren) hiçbir adımı elle yapmak istemiyor:
kurulum, kod, git, GitHub'a yükleme ve yayına alma işlerinin hepsini sen yap.

**İki belge birlikte geçerli:**
1. **`docs/DESIGN_BRIEF.md`**: Eren'in tasarım ve UI/UX kuralları. Görünüm, yerleşim,
   tipografi, renk, hareket, sayfa yapısı ve teknoloji konusunda **bağlayıcıdır**. Koda
   başlamadan önce baştan sona oku.
2. **Bu dosya**: içerik (Eren hakkındaki gerçek bilgiler), gizlilik, dürüstlük, iş akışı ve
   yayınlama kuralları.

İki belge çelişirse Bölüm 4'teki "Çakışma kararları" geçerlidir.

---

## 0. Çalışma kuralları (önce bunları oku)

- **Dil:** Eren'le her zaman **Türkçe** konuş. Web geliştirmede yeni, o yüzden her büyük
  adımdan sonra ne yaptığını **1–2 cümleyle, basitçe** açıkla. Jargon kullanırsan kısaca anlat
  (ör. "build = kodu tarayıcının açabileceği hazır dosyalara çevirmek").
- **Özerklik:** Bütün adımları sen yap. Eren'e **sadece** şu durumlarda soru sor:
  1. **Tasarım seçimi** (Adım 3): iki tasarımı göster, birini seçsin.
  2. **Python kurulu değilse** (Adım 1): ui-ux-pro-max skill'i Python istiyor ve skill'in
     kendi talimatı Python'u ajanın değil kullanıcının kurmasını söylüyor. Eren'den bunu iste,
     kurulum komutunu hazır ver (`winget install -e --id Python.Python.3.12`).
  3. **GitHub girişi** (Adım 9): `gh` oturumu açık değilse tarayıcıdan bir kez onay vermesi
     gerekir.
  Bunların dışında "devam edeyim mi?" diye sorma, devam et.
- **Uydurma yok:** Sitede Eren hakkında sadece bu dosyada, CV'sinde veya GitHub repolarında
  yazan bilgileri kullan. Başarı, sertifika, yarışma derecesi, deneyim veya yetenek
  **uydurma**. Bilinmeyen bir şey için açıkça "placeholder" olarak işaretlenmiş düzenlenebilir
  içerik koy ve sonda bunu "Eksikler" listesine yaz. (Brief'in 5., 8. ve 13. bölümleri de aynı
  şeyi istiyor.)
- **Gizlilik (zorunlu):** Siteye **telefon numarası, açık adres, TC kimlik no, doğum tarihi
  ve not ortalaması (GPA) koyma.** CV PDF'inde bunlar varsa PDF'i yine de ekle ama sonda
  Eren'e bunu bildir. Konum olarak sadece "Ankara, Türkiye" yaz.
- **İşletim sistemi:** Windows. Komutları buna göre çalıştır (`python3` yerine `python` vb.).
- **Git:** Küçük ve anlamlı commit'ler at. Commit mesajları Türkçe olsun.
- **Brief'in iş akışına uy:** siteyi tek seferde üretme, brief'in 14. bölümündeki fazlarla
  ilerle.

---

## 1. Ortam kurulumu

Her şeyi kontrol et, eksik olanı kur (Python hariç, yukarıya bak):

- **Node.js LTS:** `node -v`. Yoksa `winget install -e --id OpenJS.NodeJS.LTS`.
- **Git:** `git --version`. Yoksa `winget install -e --id Git.Git`.
- **GitHub CLI:** `gh --version`. Yoksa `winget install -e --id GitHub.cli`.
- **Python 3:** `python --version`. Yoksa Eren'e sor (Adım 0).
- **ui-ux-pro-max skill:** proje içine kur:
  ```
  npx ui-ux-pro-max-cli init --ai claude
  ```
  (`.claude/skills/ui-ux-pro-max` oluşur.) Olmazsa alternatifi
  `gh skill install nextlevelbuilder/ui-ux-pro-max-skill .claude/skills/ui-ux-pro-max`.
  Kaynak: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

Kurulumdan sonra PATH yenilenmezse yeni bir terminal oturumunda devam et.

---

## 2. Site sahibi ve içerik

### Kişi
- **Ad:** Eren Beşkaya (dosya adlarında Türkçe karakter yok: `BESKAYA`)
- **Okul:** Aksaray Üniversitesi, Elektrik-Elektronik Mühendisliği, 2. sınıf (2025–2029)
- **Konum:** Ankara, Türkiye
- **İlgi alanları:** gömülü yazılım (C, Arduino, STM32), PCB tasarımı (KiCad), ileride FPGA
- **Hedef:** Türkiye savunma sanayiinde (ASELSAN, Roketsan, HAVELSAN, TEI gibi) gömülü
  sistemler / donanım alanında mühendis olmak
- **Öğrenme şekli:** kendi kendine, proje yaparak öğreniyor. "About" bölümünde bunu somut ve
  sade bir dille anlat. Brief'in yasakladığı türden klişe cümleler kullanma.
- **Hobi:** mobil uygulama geliştirme
- **GitHub:** https://github.com/erennnb
- **LinkedIn / Instagram:** henüz yok. Veri dosyasında boş alan olarak dursun, boşsa
  sitede görünmesin.
- **E-posta:** CV'den al. Yoksa placeholder bırak ve "Eksikler"e yaz.
- **Hero'daki "availability" satırı:** Eren böyle bir şey söylemedi. Düzenlenebilir bir
  placeholder koy (ör. `"Staj ve proje işbirliklerine açık"`). Veri dosyasında
  `// TODO: Eren onaylasın` yorumu olsun ve sonda "Eksikler"e yaz.

### Expertise (sadece doğrulanmış içerik)
Brief'in 4. bölümündeki listeler **örnektir**, doğrulanmış yetenek değildir. Sitede sadece
şunları göster ("Using / Learning / Next" ayrımıyla, yüzde veya çubuk olmadan):
- **Kullanıyor:** C, KiCad (şema + PCB yerleşimi), Proteus, Arduino, Git/GitHub
- **Öğreniyor:** STM32 (HAL/CubeMX), İngilizce
- **Sırada:** FPGA

TypeScript, Next.js, React, CAN gibi maddeleri Eren söylemedikçe **ekleme**.

### Projeler
Her proje için önce GitHub reposunu bul (Adım 2b) ve açıklamaları, görselleri oradan al.
Detay sayfasındaki alanlar (problem, yaklaşım, süreç, sonuç) README'de yoksa placeholder
bırak, uydurma.

| No | Proje | Kategori | Durum | Not |
|---|---|---|---|---|
| K2 | USB-C 3.3 V Güç Kartı | PCB Design & Electronics | Tamamlandı | Repo: `erennnb/k2-usbc-guc` |
| U1 | Işıklı Basmalı Buton Kartı (backlit pushbutton) | PCB Design & Electronics | Tamamlandı | Repo: `erennnb/backlit-switch`. Upwork'teki gerçek bir ilandan alınıp **pratik amaçlı** tasarlandı, müşteriye teslim edilmedi. 15 A anahtarlama kart dışında tutuldu, kart sadece "basıldı" sinyali gönderiyor. |
| E1 | Korumalı 12/24 V Güç Giriş Katı | PCB Design & Electronics | GitHub'dan kontrol et | |
| — | Op-amp gerilim seviye göstergesi | Engineering Experiments | Devam ediyor | Elektrik Devreleri Lab I **grup** projesi. TL072 op-amp, 3 potansiyometre, yeşil/sarı/kırmızı LED. Proteus simülasyonu + breadboard. |
| — | ESP32 AC beslemeli Wi-Fi kartı (izole güç kaynaklı) | PCB Design & Electronics | Beklemede | KiCad ile tam tasarım akışını öğrenme projesi |
| — | Kahya (mobil uygulama) | Software Development | Geliştiriliyor | Kişisel yaşam yönetimi: faturalar, abonelikler, garantiler, belgeler |

`gh repo list erennnb` ile çıkan ve tabloda olmayan herkese açık repolar varsa (ders ödevi gibi
görünmeyenler) onları da ekle. Yıl bilgisini repo tarihlerinden al.

### Journey (zaman çizelgesi, sadece doğrulanmış bilgiler)
- 2025: Aksaray Üniversitesi EEM'e başladı
- Kasım 2026: C ve PCB tasarımı öğrenmeye başladı
- Kasım 2026: ilk PCB projeleri GitHub'da (K2, U1)
- Aralık 2026: TEKNOFEST Çip Tasarım 2027 hazırlığına başladı (yarışma sonucu **yazma**,
  sadece "hazırlık")
- Aralık 2026: bu portföy sitesi yayına girdi
- Sırada: STM32, FPGA

### 2b. İçeriği topla
1. Eren'in herkese açık repolarının README'lerini oku. Gerekirse repoları **bu klasörün
   dışında** geçici bir yere klonla.
2. Repolardaki gerçek görselleri (3D render, şema, PCB yerleşimi, fotoğraf) bul ve
   `public/images/work/<slug>/` içine kopyala. Bir `sharp` betiğiyle (devDependency) en fazla
   1600 px genişliğe küçült ve `.webp` yap. Her dosya < 400 KB olsun. Oranları tutarlı tut
   (brief 8).
3. **CV:** `C:\Users\ebesk\Desktop` altında (alt klasörler dahil) adında `CV`, `cv`,
   `BESKAYA` veya `Beskaya` geçen PDF'leri ara. Türkçe ve İngilizce sürümleri
   `public/cv/Eren_BESKAYA_CV_TR.pdf` ve `public/cv/Eren_BESKAYA_CV_EN.pdf` olarak kopyala.
   Hangi dosyayı seçtiğini bir cümleyle söyle. CV'den e-postayı ve sitede kullanılabilecek
   diğer doğrulanmış bilgileri al, gizlilik kuralına uy.
4. Görsel yoksa brief'in istediği gibi **açıkça placeholder olduğu belli** sade bir alan
   kullan (ör. ince çerçeve + mono etiket "IMAGE — PLACEHOLDER"). Sahte ekran görüntüsü üretme.

---

## 3. İki tasarım ve Eren'in seçimi

Eren **iki ayrı tasarım** görmek ve aralarından seçmek istiyor. **İkisi de
`docs/DESIGN_BRIEF.md` kurallarına uyacak.** Aralarındaki fark tasarım yöntemi:

- **Tasarım A — Claude Code'un kendi yorumu:** brief'i kendi sanat yönetmeni gözünle yorumla.
  ui-ux-pro-max skill'ini **kullanma**.
- **Tasarım B — ui-ux-pro-max skill'i ile:** önce skill'in tasarım sistemi üreticisini çalıştır,
  örneğin:
  ```
  python .claude/skills/ui-ux-pro-max/scripts/search.py "dark editorial swiss minimalism engineering portfolio electronics pcb embedded" --design-system --persist -p "EB Portfolio B"
  ```
  Çıkan `design-system/.../MASTER.md` önerilerini brief'le birleştir. Skill brief'e aykırı bir
  şey önerirse (renk, gradient, glassmorphism vb.) **brief kazanır**. Hangi öneriyi neden
  aldığını veya almadığını kısaca not et.

**Nasıl yapılır:**
1. Önce ortak temeli kur: Next.js projesi, içerik veri katmanı (Bölüm 4) ve görseller.
   Bunları `main` dalına commit'le.
2. `tasarim-a` ve `tasarim-b` adında iki git dalı aç. Her dalda brief'in **Faz 1 ve Faz 2**'sini
   yap: tasarım token'ları, fontlar, navigasyon, Hero, Selected Work. Ayrıca About bölümünün
   kaba bir hâlini ekle ki ritim görülsün. İki tasarım da aynı veri dosyalarını kullansın.
3. İki tasarımı aynı anda yerelde çalıştır (ör. dalları ayrı klasörlere `git worktree` ile aç,
   biri `localhost:3000`, diğeri `localhost:3001`). Eren'e **iki linki** ve 3–4 satırlık sade
   bir karşılaştırma ver (tipografi, yerleşim, hareket farkı). Bir de ekran görüntüsü alabiliyorsan
   1440 px ve 390 px genişlikte al ve `_tasarim-onerileri/` klasörüne kaydet (git'e girmesin).
4. **Eren'e tek soru sor:** "A mı B mi?" Eren karışık bir şey isterse (ör. "A'nın yazı tipi,
   B'nin proje listesi") onu uygula.
5. Seçilen dalı `main`'e birleştir, worktree'leri kapat, diğer dalı sil. Sonra **hiç soru
   sormadan** brief'in Faz 3–6'sını ve bu dosyanın Adım 5–10'unu bitir.

---

## 4. Teknik yapı

Brief'in 10. bölümündeki teknolojiyi kullan:
**Next.js (App Router) + TypeScript + Tailwind CSS + Framer Motion (`motion` paketi) + lucide-react.**
Bağımlılıkları az tut.

- **GitHub Pages için statik çıktı:** `next.config` içinde `output: 'export'`,
  `images: { unoptimized: true }`, `trailingSlash: true`. Repo adı `erennnb.github.io` olduğu
  için `basePath` gerekmez. Görsel optimizasyonunu Adım 2b'deki `sharp` betiği yapar.
- **Fontlar:** `geist` paketi (Geist Sans + Geist Mono), `next/font` ile.
- **İçerik ayrı dursun (brief 11):** `content/` klasöründe tipli TS dosyaları:
  `site.ts` (kişi, linkler, availability), `projects.ts`, `expertise.ts`, `journey.ts`,
  `education.ts`, `socials.ts`. Bileşenlerin içinde tekrarlanan içerik olmasın.
- **Dil (TR + EN):** `app/[lang]/...` yapısı, `generateStaticParams` ile `tr` ve `en`.
  Kök `/` adresi `/tr/`'ye yönlendirsin (statik export'ta meta refresh + JS ile). Arayüz
  metinleri `dictionaries/tr.ts` ve `dictionaries/en.ts` dosyalarında, içerik alanları TR/EN
  olsun. Navigasyonda sade bir `TR / EN` geçişi olsun (mono, küçük). Brief'teki İngilizce
  başlıkların ("Engineering ideas. Building the future." vb.) Türkçe karşılıklarını yaz.
- **Sayfalar:**
  - `/[lang]/`: tek sayfa portföy. Brief'teki bölümler: Hero, Selected Work, About,
    Expertise, Journey, Contact, Footer.
  - `/[lang]/work/[slug]/`: proje detay sayfaları (brief 5'teki 10 maddelik yapı).
  - `/[lang]/notes/` ve `/[lang]/notes/[slug]/`: blog (Bölüm 5).
  - `404` sayfası (brief tarzında).
- **SEO:** sayfa başına metadata, Open Graph görseli (gerçek bir PCB render'ı), `sitemap.xml`,
  `robots.txt`, favicon (sade "EB" monogram, brief paletinde), `lang` niteliği, hreflang.
- **Erişilebilirlik:** semantik HTML, klavyeyle gezinme, görünür odak stili, `alt` metinleri,
  `prefers-reduced-motion` desteği.

### Çakışma kararları (brief ↔ önceki istekler)
- **Tema:** brief siyah ağırlıklı bir arayüz istiyor, bu yüzden **sadece koyu tema** olsun.
  Açık/koyu tema düğmesi **yok**.
- **Blog:** Eren istedi, brief'te yok. Navigasyona `JOURNEY`'den sonra **`NOTES`** ekle. Aynı
  editoryal dille tasarla.
- **CV indirme:** Hero'da veya Contact'ta sade metin linki olarak "CV (TR) / CV (EN)" ekle.
  Buton olmasın.
- **Expertise:** Bölüm 2'deki doğrulanmış liste, brief'teki örnek listenin yerine geçer.

---

## 5. Blog (Notes)

- Yazılar `content/notes/<slug>.md` içinde, frontmatter ile dursun:
  `title, date, lang, summary, tags, draft`. Build sırasında okunsun (`gray-matter` + `marked`
  yeterli, başka kütüphane ekleme).
- `draft: true` olan yazılar sitede **hiçbir yerde görünmesin** (liste, sitemap, statik sayfa).
- Liste sayfası: tarih (mono), başlık, kısa özet, ince ayraçlar. Brief'in editoryal dili.
- **İlk yazı:** "Bu siteyi neden kurdum" konulu kısa bir **taslak** (`draft: true`). Eren'in
  ağzından ve sadece doğrulanmış bilgilerle yaz. Eren onaylamadan yayınlanmasın. Sonda yerini
  söyle.

---

## 6. Kalite kontrolü

Brief'in 12. bölümündeki genişliklerde (1440, 1280, 1024, 768, 390, 375) ve 13. bölümündeki
kontrol listesiyle test et. Ek olarak şunları kontrol et:
- `npm run build` hatasız bitiyor mu, `out/` klasörü oluşuyor mu?
- TR/EN geçişi her sayfada çalışıyor mu?
- Taslak yazı gerçekten gizli mi?
- CV PDF'leri iniyor mu, tüm linkler çalışıyor mu?
- Konsolda hata var mı, yatay taşma var mı?
- Sitede uydurma bilgi var mı? (Son bir kez tüm metinleri bu dosyaya göre tara.)

Bulduğun sorunları düzelt, sonra devam et.

---

## 7. README.md

Kısa, Türkçe bir README yaz: site linki, teknolojiler, klasör yapısı, yerelde çalıştırma
(`npm install`, `npm run dev`), "yeni proje / yeni yazı nasıl eklenir" (Adım 11'in kısa hali).

---

## 8. Git

- Commit'ten önce `git config user.name` / `user.email` ayarlı mı kontrol et. Ayarlı değilse
  bu repo için **yerel** olarak `user.name` = "Eren Beşkaya" ayarla. E-posta olarak GitHub'ın
  gizli adresini kullan: `<id>+erennnb@users.noreply.github.com` (`id`'yi `gh api user --jq .id`
  ile al, bunun için önce Adım 9'daki giriş gerekebilir).
- `.gitignore`: Next.js standartları + `out/`, `_tasarim-onerileri/`, `design-system/`
  (B'nin skill çıktısı. İstersen `docs/` altına bir özetini koy), `Thumbs.db`.
- `.claude/skills/` klasörünü repoya **ekleme** (`.gitignore`'a koy).

---

## 9. GitHub'a yükle

1. `gh auth status`. Giriş yoksa `gh auth login --web` komutunu sen başlat. Eren sadece
   tarayıcıdaki onayı versin.
2. Repo yoksa:
   `gh repo create erennnb/erennnb.github.io --public --source=. --remote=origin --push`
   Varsa `origin` ekleyip `git push -u origin main` yap.

---

## 10. GitHub Pages (GitHub Actions ile) ve doğrulama

1. `.github/workflows/deploy.yml` oluştur: Node LTS kurulumu, `npm ci`, `npm run build`,
   `actions/configure-pages`, `actions/upload-pages-artifact` (`path: out`),
   `actions/deploy-pages`. Tetikleyici `main`'e push olsun ve `workflow_dispatch` de ekle.
2. Pages kaynağını **GitHub Actions** yap:
   - Pages yoksa: `gh api -X POST repos/erennnb/erennnb.github.io/pages -f build_type=workflow`
   - Varsa: `gh api -X PUT repos/erennnb/erennnb.github.io/pages -f build_type=workflow`
3. Push et, `gh run watch` ile workflow'u izle. Hata olursa düzelt ve tekrar dene.
4. https://erennnb.github.io adresinin açıldığını doğrula (`curl -I`, 200 dönmeli). `/tr/` ve
   `/en/` adreslerini de kontrol et.
5. **Bitiş mesajı (Türkçe, kısa):** site linki, neler yapıldığı (3–5 madde), **Eksikler**
   listesi (placeholder'lar, availability satırı, e-posta, CV'deki gizli bilgi uyarısı, taslak
   yazı vb.) ve bir sonraki adım için tek bir öneri.

---

## 11. İleride: yeni içerik nasıl eklenir (gelecekteki Claude Code oturumları için)

Eren "K3'ü portföye ekle" veya "şu konuda yazı ekle" dediğinde:

**Yeni proje:**
1. GitHub reposunu bul, README'yi oku, görselleri `public/images/work/<slug>/`'a koy
   (sharp betiğiyle küçült).
2. `content/projects.ts`'e TR + EN alanlarıyla ekle. Bilinmeyen alanlar placeholder kalsın.
3. Gerekirse `content/journey.ts`'e bir satır ekle.
4. `npm run build` ile kontrol et, commit at (ör. `K3 projesi eklendi`), push et. Actions
   bitince siteyi kontrol et.

**Yeni yazı:**
1. `content/notes/<slug>.md` oluştur.
2. Eren kendisi yazmadıysa `draft: true` yap ve onayını iste. Onay gelince `false` yap.
3. Build al, commit at, push et, kontrol et.

Her değişiklikte `docs/DESIGN_BRIEF.md` kuralları geçerlidir.
