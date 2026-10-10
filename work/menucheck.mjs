// The gate's mobile-menu check on its own, for a quick fail-then-pass proof.
import { chromium } from 'playwright-core';
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })).newPage();
await p.goto('http://localhost:3040/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1200); if (process.argv[3]) { await p.evaluate((y) => scrollTo(0, y), +process.argv[3]); await p.waitForTimeout(800); }
await p.getByRole('button', { name: /toggle menu/i }).tap(); await p.waitForTimeout(700);
const m = await p.evaluate(() => {
  const hb = document.querySelector('header').getBoundingClientRect().bottom;
  const panel = document.getElementById('mobile-menu').getBoundingClientRect();
  const hit = (el) => { const r = el.getBoundingClientRect(); const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!t && (el === t || el.contains(t)); };
  return { headerBottom: Math.round(hb), panelTop: Math.round(panel.top), closeClear: hit(document.querySelector('button[aria-controls="mobile-menu"]')), logoClear: hit(document.querySelector('header a[aria-label="BuyBarter home"]')) };
});
console.log((m.panelTop >= m.headerBottom - 1 && m.closeClear && m.logoClear ? 'PASS ' : 'FAIL ') + JSON.stringify(m));
await p.screenshot({ path: process.argv[2] || 'work/shots/menu.png' });
await b.close();
