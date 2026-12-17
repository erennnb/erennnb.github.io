// Görsel hazırlama betiği
// ---------------------------------------------------------------
// public/images/work/ altındaki .png / .jpg / .jpeg dosyalarını:
//   1. en fazla 1600 px genişliğe küçültür,
//   2. .webp'ye çevirir (her dosya < 400 KB olacak şekilde kaliteyi ayarlar),
//   3. orijinal dosyayı siler.
//
// Ek işlemler:
//   - KiCad 3D görüntüleyicisinin lila-mavi gradyan arka planı algılanırsa
//     yalnızca arka plan sitenin koyu tonuna (#111111) çevrilir. Kartın kendisine
//     dokunulmaz.
//   - Adı "cover" ile başlayan dosyalar 16:10 orana, ortalanmış olarak oturtulur
//     (tüm projelerin kapak görselleri aynı oranda olsun diye).
//
// Kullanım:  npm run images
// ---------------------------------------------------------------
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve("public/images/work");
const MAX_WIDTH = 1600;
const MAX_BYTES = 400 * 1024;
const BG = { r: 17, g: 17, b: 17 }; // #111111
const COVER = { width: 1600, height: 1000, fill: 0.78 };

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  });
}

// KiCad arka planı: R ≈ G ve B, R'den ~26 fazla.
const isKicadBg = (r, g, b) => Math.abs(r - g) <= 3 && b - r >= 18 && b - r <= 34 && r > 60;

async function keyKicadBackground(input) {
  const { data, info } = await sharp(input)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const at = (x, y) => {
    const i = (y * w + x) * 3;
    return [data[i], data[i + 1], data[i + 2]];
  };

  const tl = at(1, 1);
  const bl = at(1, h - 2);
  if (!isKicadBg(...tl) || !isKicadBg(...bl)) return null; // KiCad arka planı değil

  const out = Buffer.alloc(w * h * 3);
  for (let y = 0; y < h; y++) {
    // Satırın beklenen arka plan rengi: kenar pikseli uyuyorsa o, değilse doğrusal model.
    let ref = at(1, y);
    if (!isKicadBg(...ref)) ref = at(w - 2, y);
    if (!isKicadBg(...ref)) {
      const t = y / (h - 1);
      ref = tl.map((c, k) => Math.round(c + (bl[k] - c) * t));
    }
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 3;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const d = Math.max(Math.abs(r - ref[0]), Math.abs(g - ref[1]), Math.abs(b - ref[2]));
      // d < 8: tamamen arka plan · d > 36: tamamen kart · arası yumuşak geçiş
      const a = Math.min(1, Math.max(0, (d - 8) / 28));
      out[i] = Math.round(BG.r * (1 - a) + r * a);
      out[i + 1] = Math.round(BG.g * (1 - a) + g * a);
      out[i + 2] = Math.round(BG.b * (1 - a) + b * a);
    }
  }
  return sharp(out, { raw: { width: w, height: h, channels: 3 } });
}

async function fitCover(img) {
  // Kenar boşluğunu kırp, sonra 16:10 tuvale ortala.
  const buf = await img.png().toBuffer();
  const trimmed = await sharp(buf)
    .trim({ background: { ...BG }, threshold: 12 })
    .toBuffer({ resolveWithObject: true });
  const { width: tw, height: th } = trimmed.info;
  const boxW = Math.round(COVER.width * COVER.fill);
  const boxH = Math.round(COVER.height * COVER.fill);
  const scale = Math.min(boxW / tw, boxH / th);
  const rw = Math.round(tw * scale);
  const rh = Math.round(th * scale);
  const resized = await sharp(trimmed.data).resize(rw, rh).toBuffer();
  return sharp({
    create: { width: COVER.width, height: COVER.height, channels: 3, background: BG },
  }).composite([
    { input: resized, left: Math.round((COVER.width - rw) / 2), top: Math.round((COVER.height - rh) / 2) },
  ]);
}

async function encode(img, target) {
  const base = await img.png().toBuffer();
  for (const quality of [86, 80, 74, 68, 60, 52]) {
    const out = await sharp(base)
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toBuffer();
    if (out.length < MAX_BYTES || quality === 52) {
      fs.writeFileSync(target, out);
      return out.length;
    }
  }
}

const files = walk(ROOT).filter((f) => /\.(png|jpe?g)$/i.test(f));
if (files.length === 0) {
  console.log("İşlenecek görsel yok.");
}
for (const file of files) {
  const name = path.basename(file).replace(/\.(png|jpe?g)$/i, "");
  const target = path.join(path.dirname(file), `${name}.webp`);
  const keyed = await keyKicadBackground(file);
  let img = keyed ?? sharp(file);
  if (name.startsWith("cover")) img = await fitCover(img);
  const bytes = await encode(img, target);
  fs.unlinkSync(file);
  console.log(
    `${path.relative(process.cwd(), target)}  ${(bytes / 1024).toFixed(0)} KB${keyed ? "  (KiCad arka planı koyulaştırıldı)" : ""}`
  );
}
