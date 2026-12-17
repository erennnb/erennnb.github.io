# Tasarım B — ui-ux-pro-max önerileri ve kararlar

Skill komutu:

```
python .claude/skills/ui-ux-pro-max/scripts/search.py "dark editorial swiss minimalism engineering portfolio electronics pcb embedded" --design-system --persist -p "EB Portfolio B"
```

Çıktı (`design-system/eb-portfolio-b/MASTER.md`, git'e girmez) özetle şunu önerdi:
**Brutalism** stili, **Scroll-Triggered Storytelling** sayfa deseni, açık arka planlı
monokrom + mavi vurgu paleti, Archivo / Space Grotesk fontları.

Kural: skill brief'e aykırı bir şey önerirse **brief kazanır** (`docs/DESIGN_BRIEF.md`).

## Alınanlar

| Öneri | Neden |
|---|---|
| Keskin köşeler (0 px) | Brief "aşırı yuvarlak kart yok" diyor; tam uyumlu. |
| Görünür ızgara, görünür kenarlıklar | Brief'in "ince ayraçlar" ve İsviçre ızgarası fikriyle uyumlu; B'nin kimliği bu: teknik çizim paftası gibi hücreli düzen. |
| Asimetrik, büyük bloklar | Sola hizalı, büyük editoryal tipografiyle uyumlu. |
| İlerleme göstergesi (storytelling deseninden) | Navigasyonun altında 1 px kaydırma çizgisi. Sürekli hareket eden bir öğe değil, sadece kaydırmaya bağlı. |
| Bölümleri "bölüm" gibi numaralamak | `01 / 06` gibi mono etiketler. |
| Kontrol listesi: görünür odak, `prefers-reduced-motion`, 150–300 ms geçişler, 4.5:1 kontrast, emoji yerine SVG ikon, yatay kaydırma yok | Brief'in erişilebilirlik şartlarıyla aynı. |

## Alınmayanlar

| Öneri | Neden almadım |
|---|---|
| Açık arka plan (#FAFAFA) ve renk paleti | Brief: siyah ağırlıklı arayüz, sabit palet. |
| Mavi vurgu rengi (#2563EB) | Brief: mavi/mor yok, gereksiz vurgu rengi yok. |
| Archivo / Space Grotesk | Brief ve CLAUDE.md: Geist Sans + Geist Mono. |
| Kalın tipografi (700+) | Brief: regular / medium ağırlık, aşırı kalın yazı yok. |
| Gölgeler, kart hover'da yukarı kalkma | Brief: aşırı gölge yok, SaaS kart kalıpları yok. |
| Anlık (geçişsiz) durum değişimleri | Skill'in kendi kontrol listesiyle de çelişiyor; brief kısa ve doğal geçiş istiyor. |
| Modal / blur overlay | Brief: glassmorphism yok; sitede modal gerekmiyor. |
| Bölüm başı "mini CTA"lar | Brief: SaaS açılış sayfası kalıbı yok. |
