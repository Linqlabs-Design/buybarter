// Contact sheets of the BUILT site:
//   BASE_URL=http://localhost:3040 node work/shoot.mjs <out-dir> [label]
// Scrolls each route a screen at a time (so scroll-triggered timelines play), screenshots every step at
// 1440x900 and 390x844 @2x, plus the hero at 1280x720, and tiles them into review-desktop.jpg and
// review-mobile.jpg (one row per route). Open and read every sheet before calling a pass done.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const BASE = process.env.BASE_URL || 'http://localhost:3040';
const OUT = path.resolve(process.argv[2] || 'work/shots');
const LABEL = process.argv[3] || 'after';
const ROUTES = (process.env.ROUTES || '/,/explore,/item/5,/about-us,/design-system').split(',');
const MAX_STEPS = 10;
fs.mkdirSync(path.join(OUT, 'frames'), { recursive: true });

const slug = (r) => (r === '/' ? 'home' : r.replace(/^\//, '').replace(/[^a-z0-9]+/gi, '-'));
const browser = await chromium.launch({ headless: true });

async function frames(route, ctxOpts, kind) {
  const ctx = await browser.newContext(ctxOpts);
  const page = await ctx.newPage();
  await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1600);
  const vh = ctxOpts.viewport.height;
  const total = await page.evaluate(() => document.documentElement.scrollHeight);
  const steps = Math.min(MAX_STEPS, Math.ceil(total / vh));
  const files = [];
  for (let s = 0; s < steps; s++) {
    await page.evaluate((y) => window.scrollTo(0, y), Math.round((s * (total - vh)) / Math.max(1, steps - 1)));
    await page.waitForTimeout(1100);
    const f = path.join(OUT, 'frames', `${LABEL}-${kind}-${slug(route)}-${String(s).padStart(2, '0')}.png`);
    await page.screenshot({ path: f });
    files.push(f);
  }
  await ctx.close();
  return files;
}

const label = (text, w, h) => Buffer.from(
  `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#111"/>` +
  `<text x="12" y="${h - 10}" font-family="Helvetica" font-size="${h - 14}" fill="#fff">${text}</text></svg>`);

async function sheet(rows, cellW, cols, out) {
  const cells = [];
  let y = 0;
  let width = cellW * cols;
  for (const { name, files } of rows) {
    cells.push({ input: label(name, width, 34), top: y, left: 0 });
    y += 34;
    let rowH = 0;
    for (let i = 0; i < files.length; i++) {
      const buf = await sharp(files[i]).resize(cellW).toBuffer();
      const { height } = await sharp(buf).metadata();
      const c = i % cols;
      if (c === 0 && i > 0) { y += rowH + 6; rowH = 0; }
      cells.push({ input: buf, top: y, left: c * cellW });
      rowH = Math.max(rowH, height);
    }
    y += rowH + 12;
  }
  await sharp({ create: { width, height: y, channels: 3, background: '#2a2a2a' } }).composite(cells).jpeg({ quality: 78 }).toFile(out);
  console.log('wrote', out);
}

const desk = [], mob = [];
for (const r of ROUTES) {
  desk.push({ name: `${LABEL} 1440x900 ${r}`, files: await frames(r, { viewport: { width: 1440, height: 900 } }, 'desktop') });
  mob.push({ name: `${LABEL} 390x844 ${r}`, files: await frames(r, { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }, 'mobile') });
}
const hero = await frames('/', { viewport: { width: 1280, height: 720 } }, 'hero1280');
desk.unshift({ name: `${LABEL} 1280x720 hero`, files: hero.slice(0, 1) });

await sheet(desk, 480, 5, path.join(OUT, `${LABEL}-review-desktop.jpg`));
await sheet(mob, 240, 10, path.join(OUT, `${LABEL}-review-mobile.jpg`));
await browser.close();
