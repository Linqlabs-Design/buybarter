// Keyboard path: Tab through the home page and report what takes focus and whether it shows a ring.
import { chromium } from 'playwright-core';
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.goto((process.env.BASE_URL || 'http://localhost:3040') + (process.argv[2] || '/'), { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
let noRing = 0, n = +(process.argv[3] || 14);
for (let i = 0; i < n; i++) {
  await p.keyboard.press('Tab');
  const f = await p.evaluate(() => { const e = document.activeElement; const cs = getComputedStyle(e); const ring = cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0; const r = e.getBoundingClientRect();
    return { t: (e.getAttribute('aria-label') || e.textContent || e.tagName).trim().slice(0, 28), ring, vis: r.width > 0 && r.top < innerHeight && r.bottom > 0 }; });
  if (!f.ring) noRing++;
  console.log(String(i + 1).padStart(2), f.ring ? 'ring' : 'NO RING', f.vis ? 'on-screen' : 'OFF-SCREEN', f.t);
}
console.log(noRing ? `${noRing} without a ring` : 'every focus stop shows a ring');
await b.close();
