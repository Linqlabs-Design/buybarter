import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const DIR = path.resolve(new URL("../public/img/listings", import.meta.url).pathname);
const WIDTHS = [256, 390, 640, 828, 1080, 1280, 1600];
const WEBP_QUALITY = 74;
const JPEG_QUALITY = 76;

const files = fs
  .readdirSync(DIR)
  .filter((f) => f.endsWith(".jpg"))
  .sort();

let totalJpgBefore = 0;
let totalJpgAfter = 0;
let totalWebp390 = 0;
let totalWebp640 = 0;
let totalWebpAll = 0;
let webpCount = 0;

console.log(`${"File".padEnd(28)} ${"Orig KB".padStart(9)} ${"New JPG".padStart(9)} ${"256w".padStart(8)} ${"390w".padStart(8)} ${"640w".padStart(8)} ${"828w".padStart(8)}`);
console.log("-".repeat(84));

for (const file of files) {
  const fullPath = path.join(DIR, file);
  const stem = file.slice(0, -4);
  const inputBuf = fs.readFileSync(fullPath);
  const origBytes = inputBuf.byteLength;
  totalJpgBefore += origBytes;

  const meta = await sharp(inputBuf).metadata();
  const origW = meta.width || 1600;

  const sizeByW = {};
  for (const w of WIDTHS) {
    const targetW = Math.min(w, origW);
    const outPath = path.join(DIR, `${stem}-${w}.webp`);
    const webpBuf = await sharp(inputBuf)
      .rotate()
      .resize({ width: targetW, withoutEnlargement: true })
      .webp({ quality: WEBP_QUALITY, effort: 6, smartSubsample: true })
      .toBuffer();
    fs.writeFileSync(outPath, webpBuf);
    sizeByW[w] = webpBuf.byteLength;
    totalWebpAll += webpBuf.byteLength;
    webpCount++;
  }

  totalWebp390 += sizeByW[390];
  totalWebp640 += sizeByW[640];

  // Re-encode fallback JPEG as progressive mozjpeg (only overwrite if smaller)
  const jpgBuf = await sharp(inputBuf)
    .rotate()
    .resize({ width: Math.min(1600, origW), withoutEnlargement: true })
    .jpeg({ quality: JPEG_QUALITY, progressive: true, mozjpeg: true })
    .toBuffer();

  if (jpgBuf.byteLength < origBytes) {
    fs.writeFileSync(fullPath, jpgBuf);
    totalJpgAfter += jpgBuf.byteLength;
  } else {
    totalJpgAfter += origBytes;
  }

  const finalJpgBytes = fs.statSync(fullPath).size;
  console.log(
    `${file.padEnd(28)} ${(origBytes / 1024).toFixed(1).padStart(8)}K ${(finalJpgBytes / 1024).toFixed(1).padStart(8)}K ${(sizeByW[256] / 1024).toFixed(1).padStart(7)}K ${(sizeByW[390] / 1024).toFixed(1).padStart(7)}K ${(sizeByW[640] / 1024).toFixed(1).padStart(7)}K ${(sizeByW[828] / 1024).toFixed(1).padStart(7)}K`,
  );
}

console.log("-".repeat(84));
console.log(
  `TOTAL (${files.length} source photos): JPG ${(totalJpgBefore / 1024).toFixed(1)} KB -> ${(totalJpgAfter / 1024).toFixed(1)} KB | All 15 @ 390w WebP: ${(totalWebp390 / 1024).toFixed(1)} KB | All 15 @ 640w WebP: ${(totalWebp640 / 1024).toFixed(1)} KB | ${webpCount} WebPs total: ${(totalWebpAll / 1024).toFixed(1)} KB`,
);
