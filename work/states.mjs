// Screenshots of interactive states: trade sheet (390, 1440), mobile menu, signup validation.
import { chromium } from 'playwright-core';
const BASE = process.env.BASE_URL || 'http://localhost:3040';
const out = process.argv[2] || 'work/shots';
const b = await chromium.launch();
const m = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true };
const d = { viewport: { width: 1440, height: 900 } };
async function shot(opts, route, act, file) {
  const p = await (await b.newContext(opts)).newPage();
  await p.goto(BASE + route, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
  await act(p); await p.waitForTimeout(1300);
  await p.screenshot({ path: `${out}/${file}` }); console.log('saved', file);
}
const tap = (p, loc) => (p.context()._options?.hasTouch ? loc.tap() : loc.click());
await shot(m, '/item/5', async (p) => { const btn = p.getByRole('button', { name: /propose a trade/i }).first(); await btn.scrollIntoViewIfNeeded(); await btn.tap(); }, 'state-trade-sheet-390.png');
await shot(d, '/item/5', async (p) => { await p.getByRole('button', { name: /propose a trade/i }).first().click(); await p.waitForTimeout(400); await p.getByRole('button', { name: /send offer/i }).click(); }, 'state-trade-validation-1440.png');
await shot(m, '/', async (p) => { await p.getByRole('button', { name: /toggle menu/i }).tap(); }, 'state-mobile-menu-390.png');
await shot(m, '/auth/signup', async (p) => { const s = p.getByRole('button', { name: 'Continue' }); await s.scrollIntoViewIfNeeded(); await s.tap(); }, 'state-signup-validation-390.png');
await b.close();
