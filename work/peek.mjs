// Quick look: BASE_URL=... node work/peek.mjs <route> <out.png> [width] [height] [scrollY] [reduce]
import { chromium } from 'playwright-core';
const [route = '/', out = 'work/shots/peek.png', w = '1440', h = '900', y = '0', reduce] = process.argv.slice(2);
const b = await chromium.launch();
const mobile = +w < 600;
const p = await (await b.newContext({ viewport: { width: +w, height: +h }, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile, reducedMotion: reduce ? 'reduce' : 'no-preference' })).newPage();
const errs = [];
p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
p.on('pageerror', (e) => errs.push(e.message));
await p.goto((process.env.BASE_URL || 'http://localhost:3040') + route, { waitUntil: 'networkidle' });
await p.waitForTimeout(1500);
if (+y) { await p.evaluate((v) => scrollTo(0, v), +y); await p.waitForTimeout(1600); }
await p.screenshot({ path: out });
console.log('saved', out, errs.length ? 'ERRORS: ' + errs.join(' | ').slice(0, 300) : 'no console errors');
await b.close();
