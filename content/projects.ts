import type { Project } from "./types";

// Projeler. Açıklamalar GitHub README'lerinden ve CV'den alındı.
// Bilinmeyen alanlar `null` → sayfada açıkça "placeholder" olarak görünür.
// Yeni proje: README'yi oku, görselleri public/images/work/<slug>/ içine koy,
// `npm run images` çalıştır, buraya TR + EN alanlarıyla ekle.

const img = (slug: string, file: string, ratio: number, tr: string, en: string) => ({
  src: `/images/work/${slug}/${file}`,
  alt: { tr, en },
  ratio,
});

export const projects: Project[] = [
  // ---------------------------------------------------------------- E1
  {
    slug: "e1-guc-giris",
    code: "E1",
    title: { tr: "Korumalı 12/24 V Güç Giriş Katı", en: "Protected 12/24 V Power Input Stage" },
    category: "pcb",
    status: "done",
    year: 2026,
    summary: {
      tr: "Araç ve endüstri beslemeleri (9–32 V, 2 A) için ters bağlantı, gerilim darbesi ve aşırı akım koruma kartı.",
      en: "A protection board against reverse polarity, voltage surges and overcurrent for automotive and industrial supplies (9–32 V, 2 A).",
    },
    stack: ["KiCad 10", "LTspice", "P-MOSFET", "TVS"],
    repo: "https://github.com/erennnb/e1-guc-giris",
    featured: true,
    cover: img("e1-guc-giris", "cover.webp", 1.6, "E1 güç giriş kartının 3D görünümü", "3D view of the E1 power input board"),
    detail: {
      intro: {
        tr: "Kartın geri kalanını ters bağlantıya, gerilim darbelerine ve aşırı akıma karşı koruyan bir giriş bloğu. 12 V ve 24 V sistemler için tasarlandı.",
        en: "An input block that protects the rest of a board against reverse connection, voltage surges and overcurrent. Designed for 12 V and 24 V systems.",
      },
      problem: {
        tr: "Araç ve endüstri beslemeleri yanlış bağlanabilir ve gerilim darbeleri taşır. Arkadaki devreyi bunlardan korurken normal çalışmada mümkün olduğunca az güç kaybetmek gerekiyordu.",
        en: "Automotive and industrial supplies can be connected the wrong way round and carry voltage surges. The goal was to protect the circuit behind it while losing as little power as possible in normal operation.",
      },
      approach: [
        {
          tr: "Ters polarite: seri diyot 2 A'de 0,7 V × 2 A = 1,4 W harcar. P-MOSFET (Rds(on) 15 mΩ) ile kayıp 0,06 W, 125 °C'de bile 0,10 W. Kayıp yaklaşık 23 kat daha az.",
          en: "Reverse polarity: a series diode dissipates 0.7 V × 2 A = 1.4 W at 2 A. With a P-MOSFET (Rds(on) 15 mΩ) the loss is 0.06 W, and 0.10 W even at 125 °C — about 23 times less.",
        },
        {
          tr: "Gate koruması: 32 V girişte Vgs −32 V olur, MOSFET'in sınırı ±20 V. 12 V zener ve 20 kΩ direnç Vgs'yi −12 V'ta tutar.",
          en: "Gate protection: at 32 V input Vgs would reach −32 V, beyond the MOSFET's ±20 V limit. A 12 V zener and a 20 kΩ resistor hold Vgs at −12 V.",
        },
        {
          tr: "Darbe ve aşırı akım: çift yönlü 600 W TVS (SMBJ33CA) ve 3 A, 125 V hızlı sigorta.",
          en: "Surge and overcurrent: a bidirectional 600 W TVS (SMBJ33CA) and a 3 A, 125 V fast-acting fuse.",
        },
      ],
      process: [
        {
          tr: "Tasarım sırasında iki hata buldum: tek yönlü TVS ters bağlantıda normal bir diyot gibi iletip kısa devre oluşturuyordu → çift yönlü TVS'ye geçtim. Ters bağlantıdayken gelen bir darbe MOSFET üstünde 53 V'a kadar gerilim oluşturuyordu, ilk aday 40 V'luk MOSFET bunu taşıyamazdı → 60 V'luk SQD50P06-15L'ye geçtim.",
          en: "I found two mistakes during design: a unidirectional TVS would conduct like a normal diode under reverse connection and short the supply → switched to a bidirectional TVS. A surge while reverse-connected could put up to 53 V across the MOSFET, more than the first 40 V candidate could take → switched to the 60 V SQD50P06-15L.",
        },
        {
          tr: "LTspice'ta 12 Ω yükle (24 V'ta 2 A) üç durumu test ettim: +24 V'ta çıkış 23,87 V; +32 V'ta zener Vgs'yi −12,00 V'ta sınırlıyor; −24 V ters bağlantıda yük korunuyor.",
          en: "In LTspice, with a 12 Ω load (2 A at 24 V), I tested three cases: at +24 V the output is 23.87 V; at +32 V the zener limits Vgs to −12.00 V; at −24 V reverse connection the load is protected.",
        },
        {
          tr: "PCB: 2 katman, güç izleri 1,0 mm, sinyal izleri 0,25 mm. Arka yüzde GND dolgusu; TVS'nin GND pad'inde darbe akımının dönüş yolu için 3 via. TVS giriş klemensine yakın.",
          en: "PCB: 2 layers, 1.0 mm power traces, 0.25 mm signal traces. Ground pour on the back; three vias on the TVS ground pad for the surge return path. The TVS sits close to the input terminal.",
        },
      ],
      result: [
        {
          tr: "ERC 0 hata, DRC 0 hata. Çalışma LTspice'ta +24 V, +32 V ve ters bağlantı durumlarında doğrulandı.",
          en: "ERC 0 errors, DRC 0 errors. Operation verified in LTspice at +24 V, +32 V and reverse connection.",
        },
        {
          tr: "Bilinen sınırlama: darbe anında çıkış birkaç mikrosaniye ~53 V'a çıkabilir; arkaya bağlanacak regülatör en az 60 V girişe dayanmalı.",
          en: "Known limitation: during a surge the output can rise to ~53 V for a few microseconds, so the regulator behind it must tolerate at least 60 V input.",
        },
      ],
      specs: [
        { label: { tr: "Giriş", en: "Input" }, value: { tr: "9–32 V", en: "9–32 V" } },
        { label: { tr: "Ters bağlantı", en: "Reverse" }, value: { tr: "−32 V", en: "−32 V" } },
        { label: { tr: "Yük akımı", en: "Load" }, value: { tr: "en fazla 2 A", en: "up to 2 A" } },
        { label: { tr: "Kart", en: "Board" }, value: { tr: "2 katman", en: "2 layers" } },
      ],
      gallery: [
        img("e1-guc-giris", "schematic.webp", 1.864, "E1 şeması", "E1 schematic"),
        img("e1-guc-giris", "pcb-layout.webp", 1.574, "E1 PCB yerleşimi ve yolları", "E1 PCB placement and routing"),
        img("e1-guc-giris", "ltspice.webp", 1.552, "LTspice devresi ve +24 V sonucu", "LTspice circuit and the +24 V result"),
      ],
    },
  },

  // ---------------------------------------------------------------- K2
  {
    slug: "k2-usbc-guc",
    code: "K2",
    title: { tr: "USB-C 3.3 V Güç Kartı", en: "USB-C 3.3 V Power Board" },
    category: "pcb",
    status: "done",
    year: 2026,
    summary: {
      tr: "USB-C'den aldığı 5 V'u korumalı biçimde 3.3 V'a düşüren, iki katmanlı 51.5 × 16 mm güç kartı.",
      en: "A protected, two-layer 51.5 × 16 mm power board that steps 5 V from USB-C down to 3.3 V.",
    },
    stack: ["KiCad 10", "LTspice", "AMS1117-3.3", "JLCPCB"],
    repo: "https://github.com/erennnb/k2-usbc-guc",
    featured: true,
    cover: img("k2-usbc-guc", "cover.webp", 1.6, "K2 USB-C güç kartının açılı 3D görünümü", "Angled 3D view of the K2 USB-C power board"),
    detail: {
      intro: {
        tr: "Yol haritamdaki ilk “üretime hazır” kart: şema, PCB, üretim dosyaları ve doğrulama tek bir repoda. Tasarım tamamlandı, sipariş verilmedi.",
        en: "The first “ready for fabrication” board on my roadmap: schematic, PCB, fabrication files and verification in one repository. Design complete, not yet ordered.",
      },
      problem: {
        tr: "USB-C'den gelen 5 V'tan en az 500 mA verebilen, aşırı akıma ve gerilim darbesine karşı korumalı bir 3.3 V hattı elde etmek.",
        en: "To get a 3.3 V rail that can deliver at least 500 mA from USB-C's 5 V, protected against overcurrent and voltage surges.",
      },
      approach: [
        {
          tr: "Regülatörde harcanan güç: (5 − 3.3) × 0,5 = 0,85 W. AP2112K dropout'ta daha iyi ama küçük kılıfı bu gücü atamıyor (25 °C'de ~181 °C eklem sıcaklığı). Bu yüzden SOT-223 kılıflı AMS1117 seçildi; bedeli az dropout payı ve termal bakır alan.",
          en: "Power dissipated in the regulator: (5 − 3.3) × 0.5 = 0.85 W. The AP2112K has a better dropout, but its small package can't shed that heat (~181 °C junction at 25 °C ambient). So I chose the AMS1117 in SOT-223; the cost is a small dropout margin and the need for thermal copper.",
        },
        {
          tr: "Koruma: 0,75 A polyfuse ve SMAJ6.0A TVS. USB-C'de VBUS 5,5 V'a çıkabildiği için TVS'nin V_R değeri en az 5,5 V olmalıydı; 5.0A yerine 6.0A.",
          en: "Protection: a 0.75 A polyfuse and an SMAJ6.0A TVS. Since VBUS on USB-C can reach 5.5 V, the TVS needed V_R ≥ 5.5 V — so 6.0A instead of 5.0A.",
        },
        {
          tr: "Çıkışta 22 µF tantal kondansatör: AMS1117 kararlı çalışmak için belirli bir ESR ister. Güç LED'i kırmızı; yeşilin V_F değeri 3.3 V'a çok yakın.",
          en: "A 22 µF tantalum capacitor on the output, because the AMS1117 needs a certain ESR to stay stable. The power LED is red; a green LED's V_F is too close to 3.3 V.",
        },
      ],
      process: [
        {
          tr: "Yerleşim: güç hatları 0,5 mm, sinyal hatları 0,25 mm; alt katmanda kesintisiz GND düzlemi; TVS'nin GND via'sı pad'in dibinde; AMS1117'nin tab'ı termal soğutucu olarak bir bakır alana bağlı.",
          en: "Layout: 0.5 mm power traces, 0.25 mm signal traces; an unbroken ground plane on the bottom layer; the TVS ground via right at the pad; the AMS1117 tab tied to a copper area as a heatsink.",
        },
        {
          tr: "LTspice'ta 0 → 500 mA yük basamağı: çıkış kısa süreliğine 2,8 V'a düşüp 3,7 V'a çıkıyor ve yaklaşık 10 µs içinde 3,3 V'a oturuyor.",
          en: "A 0 → 500 mA load step in LTspice: the output briefly dips to 2.8 V, overshoots to 3.7 V and settles at 3.3 V in about 10 µs.",
        },
      ],
      result: [
        {
          tr: "ERC 0 hata, DRC 0 hata / 0 uyarı, şema ↔ PCB farkı 0. Gerber ve BOM dosyaları JLCPCB üretimine hazır.",
          en: "ERC 0 errors, DRC 0 errors / 0 warnings, schematic ↔ PCB parity 0. Gerber and BOM files are ready for JLCPCB fabrication.",
        },
      ],
      lessons: [
        {
          tr: "Özet bilgiler çelişebilir, geçerli olan datasheet.",
          en: "Summary listings can disagree; the datasheet is what counts.",
        },
        {
          tr: "3D görünüm hata yakalar: indirilen 3D model 180° ters ve kaymıştı.",
          en: "The 3D view catches mistakes: the downloaded 3D model was rotated 180° and offset.",
        },
        {
          tr: "AI'ın verdiği pin numarasını doğrula; KiCad'in hata mesajı yanlışı yakaladı.",
          en: "Verify pin numbers an AI gives you; KiCad's error message caught the wrong one.",
        },
      ],
      specs: [
        { label: { tr: "Giriş", en: "Input" }, value: { tr: "USB-C, 5 V", en: "USB-C, 5 V" } },
        { label: { tr: "Çıkış", en: "Output" }, value: { tr: "3.3 V, ≥ 500 mA", en: "3.3 V, ≥ 500 mA" } },
        { label: { tr: "Kart", en: "Board" }, value: { tr: "2 katman, 51.5 × 16 mm", en: "2 layers, 51.5 × 16 mm" } },
        { label: { tr: "Durum", en: "Status" }, value: { tr: "Gerber hazır · sipariş verilmedi", en: "Gerber ready · not ordered" } },
      ],
      gallery: [
        img("k2-usbc-guc", "schematic.webp", 1.415, "K2 şeması", "K2 schematic"),
        img("k2-usbc-guc", "pcb-top.webp", 2.332, "K2 PCB üst yüz yerleşimi", "K2 PCB top layer layout"),
        img("k2-usbc-guc", "3d-top.webp", 1.802, "K2 kartının üstten 3D görünümü", "Top 3D view of the K2 board"),
        img("k2-usbc-guc", "3d-bottom.webp", 1.802, "K2 kartının alttan 3D görünümü", "Bottom 3D view of the K2 board"),
        img("k2-usbc-guc", "ltspice-load-step.webp", 2.292, "LTspice yük basamağı simülasyonu", "LTspice load-step simulation"),
        img("k2-usbc-guc", "ltspice-zoom.webp", 2.263, "Yük basamağının yakın görünümü", "Close-up of the load step"),
      ],
    },
  },

  // ---------------------------------------------------------------- U1
  {
    slug: "backlit-switch",
    code: "U1",
    title: { tr: "Işıklı Basmalı Buton Kartı", en: "Backlit Pushbutton Board" },
    category: "pcb",
    status: "done",
    year: 2026,
    summary: {
      tr: "Kalıcı konumlu bir butonu köşelerdeki LED'lerle arkadan aydınlatan 18 × 18 mm, iki katmanlı kart. Gerçek bir Upwork ilanından, alıştırma amaçlı.",
      en: "An 18 × 18 mm two-layer board that backlights a latching pushbutton with corner LEDs. Practice work based on a real Upwork listing.",
    },
    stack: ["KiCad 10", "Fabrication Toolkit", "JLCPCB"],
    repo: "https://github.com/erennnb/backlit-switch",
    featured: true,
    note: {
      tr: "Pratik amaçlı tasarlandı, müşteriye teslim edilmedi.",
      en: "Designed as practice; not delivered to a client.",
    },
    cover: img("backlit-switch", "cover.webp", 1.6, "U1 buton kartının açılı 3D görünümü", "Angled 3D view of the U1 pushbutton board"),
    detail: {
      intro: {
        tr: "Buton bırakıkken beyaz, basılıyken yeşil LED'ler yanar; basılıyken kart dışarıya bir “basıldı” sinyali verir. Gerçek bir Upwork ilanındaki gereksinimlerden yola çıkarak pratik amaçlı tasarladım; müşteriye teslim edilmedi.",
        en: "White LEDs light while the button is released, green ones while it's pressed; when pressed, the board outputs a “pressed” signal. I designed it as practice from the requirements of a real Upwork listing; it was not delivered to a client.",
      },
      problem: {
        tr: "İlan: en fazla 18 × 18 mm kart, belirli bir E-Switch buton, 10–15 VDC besleme, her köşede bir beyaz ve bir yeşil LED, harici PWM dimmer ile kısma ve 15 A'lik güç anahtarlama.",
        en: "The listing: a board no larger than 18 × 18 mm, a specific E-Switch button, a 10–15 VDC supply, one white and one green LED in each corner, dimming via an external PWM dimmer, and 15 A power switching.",
      },
      approach: [
        {
          tr: "Butonun SPDT pin dizilimini datasheet'ten çıkardım: basılıyken pin 3'e gelen V+ hem yeşil LED'leri yakıyor hem de doğrudan SIG çıkışı oluyor. Ek mantık devresine gerek kalmadı.",
          en: "I worked out the button's SPDT pinout from the datasheet: when pressed, V+ on pin 3 both lights the green LEDs and becomes the SIG output directly. No extra logic was needed.",
        },
        {
          tr: "LED dirençleri: 15 V'ta 1,8 kΩ'luk 0603 direnç sınırının %80'inde çalışırdı. Parçaları sınırlarının yarısı civarında tutmak için 2,2 kΩ, 0805 seçtim (15 V'ta %52). Her LED'in kendi direnci var.",
          en: "LED resistors: at 15 V a 1.8 kΩ 0603 resistor would run at 80% of its rating. To keep parts near half their limit I chose 2.2 kΩ in 0805 (52% at 15 V). Every LED has its own resistor.",
        },
        {
          tr: "15 A anahtarlamayı kart dışında tuttum: 18 × 18 mm'de LED yolları 15 A için gereken geniş bakırın yolunu kesiyordu ve butonun kendisi 3 A'lik. Kart yalnızca SIG sinyalini veriyor; güç bir röle veya MOSFET modülünde anahtarlanıyor.",
          en: "I kept the 15 A switching off the board: at 18 × 18 mm the LED traces blocked the wide copper 15 A needs, and the button itself is rated 3 A. The board only outputs SIG; the power is switched in an external relay or MOSFET module.",
        },
      ],
      process: [
        {
          tr: "Buton için datasheet'teki PCB yerleşiminden sıfırdan özel footprint çizdim.",
          en: "I drew a custom footprint for the button from scratch, using the PCB layout in its datasheet.",
        },
        {
          tr: "Üst yüzde buton ve 8 LED, alt yüzde her LED'in arkasında kendi direnci. En zorlayan kısım küçük kartta yerleşim ve yol çizimiydi: LED'lerin yönünü yolların geçeceği boşluğa göre seçmem gerekti.",
          en: "The button and 8 LEDs on top, each LED's resistor directly behind it on the bottom. The hardest part was placement and routing on such a small board: I had to orient the LEDs around the space the traces needed.",
        },
      ],
      result: [
        {
          tr: "ERC 0 hata, DRC 0 ihlal. Gerber, BOM ve yerleşim (CPL) dosyaları Fabrication Toolkit ile JLCPCB formatında hazır. Sipariş verilmedi.",
          en: "ERC 0 errors, DRC 0 violations. Gerber, BOM and placement (CPL) files ready in JLCPCB format via Fabrication Toolkit. Not ordered.",
        },
      ],
      lessons: [
        {
          tr: "Önce güç yollarını çiz, sinyalleri sonra.",
          en: "Route the power paths first, signals after.",
        },
        {
          tr: "Footprint'i değiştirdikten sonra ped numaralarını tek tek kontrol et; bir S pedi yanlışlıkla D olarak numaralanmıştı.",
          en: "Check pad numbers one by one after editing a footprint; one S pad had been numbered as D by mistake.",
        },
        {
          tr: "İlan belirsizse tahmin etme, müşteriye sor.",
          en: "If a brief is ambiguous, don't guess — ask the client.",
        },
      ],
      specs: [
        { label: { tr: "Besleme", en: "Supply" }, value: { tr: "10–15 VDC", en: "10–15 VDC" } },
        { label: { tr: "Aydınlatma", en: "Lighting" }, value: { tr: "4 beyaz + 4 yeşil LED", en: "4 white + 4 green LEDs" } },
        { label: { tr: "Kart", en: "Board" }, value: { tr: "2 katman, 18 × 18 mm", en: "2 layers, 18 × 18 mm" } },
        { label: { tr: "Çıkış", en: "Output" }, value: { tr: "SIG: basılıyken V+", en: "SIG: V+ while pressed" } },
      ],
      gallery: [
        img("backlit-switch", "schematic.webp", 1.415, "U1 şeması", "U1 schematic"),
        img("backlit-switch", "pcb-top.webp", 1.802, "U1 PCB üst yüz", "U1 PCB top side"),
        img("backlit-switch", "pcb-bottom.webp", 1.802, "U1 PCB alt yüz", "U1 PCB bottom side"),
        img("backlit-switch", "3d-top.webp", 1.802, "U1 kartının üstten 3D görünümü", "Top 3D view of the U1 board"),
        img("backlit-switch", "jlcpcb-preview.webp", 2.297, "JLCPCB önizlemesi", "JLCPCB preview"),
      ],
    },
  },

  // ---------------------------------------------------------------- 555
  {
    slug: "555-timer-led-circuit",
    title: { tr: "NE555 LED Yakıp Söndürme Devresi", en: "NE555 Blinking LED Circuit" },
    category: "pcb",
    status: "done",
    year: 2026,
    summary: {
      tr: "NE555 zamanlayıcıyı astable modda kullanan LED yakıp söndürme devresi. KiCad'de şema, PCB yerleşimi ve Gerber.",
      en: "A blinking LED circuit using the NE555 timer in astable mode. Schematic, PCB layout and Gerber files in KiCad.",
    },
    stack: ["KiCad", "NE555"],
    repo: "https://github.com/erennnb/555-timer-led-circuit",
    featured: true,
    cover: img("555-timer-led-circuit", "cover.webp", 1.6, "NE555 devre kartının 3D görünümü", "3D view of the NE555 circuit board"),
    detail: {
      intro: {
        tr: "Zamanlama devrelerinin temelini anlamak ve PCB tasarımında ilk adımları atmak için yaptığım küçük bir kart.",
        en: "A small board I made to understand the basics of timing circuits and take my first steps in PCB design.",
      },
      problem: {
        tr: "Tek bir yanıp sönen LED üzerinden şema çizimini, parça seçimini, PCB yerleşimini ve üretim dosyası hazırlamayı baştan sona denemek.",
        en: "To practise schematic capture, component selection, PCB layout and preparing fabrication files end to end, around a single blinking LED.",
      },
      approach: [
        {
          tr: "NE555 astable modda: kondansatör direnç ağı üzerinden dolar, üst eşikte çıkış durum değiştirir, kondansatör boşalır, alt eşikte çıkış yeniden değişir. Yanıp sönme frekansını direnç ve kondansatör değerleri belirler.",
          en: "The NE555 runs in astable mode: the capacitor charges through the resistor network, the output flips at the upper threshold, the capacitor discharges, and the output flips back at the lower threshold. The resistor and capacitor values set the blink rate.",
        },
      ],
      process: [
        {
          tr: "Şema, parça seçimi, PCB yerleşimi ve yol çizimi, DRC ve Gerber dosyaları.",
          en: "Schematic, component selection, PCB placement and routing, DRC and Gerber files.",
        },
      ],
      result: [
        {
          tr: "Şema, PCB ve Gerber dosyaları hazır. Kart henüz üretilmedi ve donanım testi yapılmadı.",
          en: "Schematic, PCB and Gerber files are done. The board has not been fabricated or tested in hardware yet.",
        },
      ],
      gallery: [
        img("555-timer-led-circuit", "schematic.webp", 1.305, "NE555 devre şeması", "NE555 circuit schematic"),
        img("555-timer-led-circuit", "pcb-layout.webp", 1.088, "NE555 PCB yerleşimi", "NE555 PCB layout"),
      ],
    },
  },

  // ---------------------------------------------------------------- Op-amp
  {
    slug: "op-amp-seviye-gostergesi",
    title: { tr: "Op-amp Gerilim Seviye Göstergesi", en: "Op-amp Voltage Level Indicator" },
    category: "experiments",
    status: "in-progress",
    year: 2026,
    summary: {
      tr: "TL072 op-amp, 3 potansiyometre ve yeşil / sarı / kırmızı LED'lerle gerilim seviyesi göstergesi. Proteus simülasyonu ve breadboard.",
      en: "A voltage level indicator with a TL072 op-amp, three potentiometers and green / yellow / red LEDs. Proteus simulation and breadboard.",
    },
    stack: ["Proteus", "TL072", "Breadboard"],
    featured: false,
    note: {
      tr: "Elektrik Devreleri Lab I dersi kapsamında grup projesi.",
      en: "Group project for the Electric Circuits Lab I course.",
    },
    detail: {
      intro: {
        tr: "Elektrik Devreleri Lab I dersinde grup olarak yürüttüğümüz bir proje. Devre önce Proteus'ta simüle ediliyor, ardından breadboard üzerinde kuruluyor.",
        en: "A group project for the Electric Circuits Lab I course. The circuit is first simulated in Proteus, then built on a breadboard.",
      },
      problem: null,
      approach: null,
      process: null,
      result: null,
      gallery: [],
    },
  },

  // ---------------------------------------------------------------- ESP32
  {
    slug: "esp32-ac-wifi-karti",
    title: { tr: "ESP32 AC Beslemeli Wi-Fi Kartı", en: "ESP32 AC-Powered Wi-Fi Board" },
    category: "pcb",
    status: "on-hold",
    summary: {
      tr: "İzole güç kaynaklı, AC şebekeden beslenen bir ESP32 Wi-Fi kartı. KiCad ile tam tasarım akışını öğrenme projesi.",
      en: "An ESP32 Wi-Fi board powered from AC mains through an isolated supply. A project for learning the full design flow in KiCad.",
    },
    stack: ["KiCad", "ESP32"],
    featured: false,
    detail: {
      intro: {
        tr: "KiCad'de şemadan üretim dosyalarına kadar tüm tasarım akışını öğrenmek için planladığım bir kart. Şu an beklemede.",
        en: "A board I planned in order to learn the full KiCad design flow, from schematic to fabrication files. Currently on hold.",
      },
      problem: null,
      approach: null,
      process: null,
      result: null,
      gallery: [],
    },
  },

  // ---------------------------------------------------------------- Mini DevBoard
  {
    slug: "mini-devboard-5v-3v3",
    title: { tr: "Mini Geliştirme Kartı 5 V / 3.3 V", en: "Mini Dev Board 5 V / 3.3 V" },
    category: "pcb",
    status: "unspecified",
    year: 2026,
    summary: {
      // Repoda README yok. Aşağıdaki bilgi KiCad dosyalarından okundu.
      tr: "5 V ve 3.3 V hatları olan küçük bir KiCad kartı: AMS1117-3.3 regülatör, iki buton, LED ve iki adet 4 pinli konnektör.",
      en: "A small KiCad board with 5 V and 3.3 V rails: an AMS1117-3.3 regulator, two buttons, an LED and two 4-pin connectors.",
    },
    stack: ["KiCad", "AMS1117-3.3"],
    repo: "https://github.com/erennnb/Mini_DevBoard_5V_3V3",
    featured: false,
    detail: {
      intro: {
        tr: "Repoda henüz README ve görsel yok; buradaki kısa açıklama KiCad dosyalarından çıkarıldı.",
        en: "The repository has no README or images yet; the short description here was taken from the KiCad files.",
      },
      problem: null,
      approach: null,
      process: null,
      result: null,
      gallery: [],
    },
  },

  // ---------------------------------------------------------------- Kahya
  {
    slug: "kahya",
    title: { tr: "Kahya", en: "Kahya" },
    category: "software",
    status: "developing",
    summary: {
      tr: "Kişisel yaşam yönetimi için mobil uygulama: faturalar, abonelikler, garantiler ve belgeler tek yerde.",
      en: "A mobile app for personal life admin: bills, subscriptions, warranties and documents in one place.",
    },
    stack: [],
    featured: false,
    detail: {
      intro: {
        tr: "Hobi olarak geliştirdiğim bir mobil uygulama. Faturaları, abonelikleri, garantileri ve belgeleri takip etmek için.",
        en: "A mobile app I'm building as a hobby, for keeping track of bills, subscriptions, warranties and documents.",
      },
      problem: null,
      approach: null,
      process: null,
      result: null,
      gallery: [],
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Aynı kategoriden (yoksa herhangi) en fazla `n` ilgili proje */
export function relatedProjects(slug: string, n = 2) {
  const current = getProject(slug);
  const others = projects.filter((p) => p.slug !== slug);
  const same = others.filter((p) => p.category === current?.category);
  const rest = others.filter((p) => p.category !== current?.category);
  return [...same, ...rest].slice(0, n);
}

/** İki haneli proje numarası: 01, 02 … */
export const projectNumber = (slug: string) =>
  String(projects.findIndex((p) => p.slug === slug) + 1).padStart(2, "0");
