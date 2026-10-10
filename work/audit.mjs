// Audit evidence on the BUILT site: budgets, LCP and its preload, layout shift, long tasks while
// scrolling at 4x CPU throttle, axe (serious + critical). BASE_URL=http://localhost:3040 node work/audit.mjs
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import zlib from 'node:zlib';
const BASE = process.env.BASE_URL || 'http://localhost:3040';
const axeSrc = fs.readFileSync(new URL('../node_modules/axe-core/axe.min.js', import.meta.url), 'utf8');
const routes = ['/', '/explore', '/category/clothing-accessories', '/item/5', '/about-us', '/contact-us', '/auth/login', '/auth/signup', '/privacy-policy', '/design-system'];
const b = await chromium.launch();
const gz = (buf) => zlib.gzipSync(buf).length;

// Budgets from the home page's network.
{
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const res = [];
  p.on('response', async (r) => { try { const t = r.request().resourceType(); if (['script', 'stylesheet', 'font'].includes(t)) res.push({ t, url: r.url(), body: await r.body() }); } catch {} });
  await p.goto(BASE + '/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  const js = res.filter((r) => r.t === 'script');
  const isFw = (u, body) => /react-dom|scheduler|next\/dist|webpack|turbopack|polyfill/.test(u) || /react-dom\.production|__next_f|ReactDOM/.test(body.toString('utf8', 0, 4000));
  let fw = 0, own = 0;
  for (const r of js) { const g = gz(r.body); if (isFw(r.url, r.body)) fw += g; else own += g; }
  const css = res.filter((r) => r.t === 'stylesheet').reduce((a, r) => a + gz(r.body), 0);
  const fonts = res.filter((r) => r.t === 'font').reduce((a, r) => a + r.body.length, 0);
  console.log(`budget  JS gz total ${((fw + own) / 1024).toFixed(1)} KB (framework-looking ${(fw / 1024).toFixed(1)}, rest ${(own / 1024).toFixed(1)}) in ${js.length} files`);
  console.log(`budget  CSS gz ${(css / 1024).toFixed(1)} KB · fonts ${(fonts / 1024).toFixed(1)} KB in ${res.filter((r) => r.t === 'font').length} files`);
  const pre = await p.$$eval('link[rel=preload][as=image]', (l) => l.map((x) => x.getAttribute('imagesrcset')?.slice(0, 60) || x.href.slice(0, 60)));
  console.log(`lcp     image preloads on /: ${pre.length} ${pre[0] || ''}`);
  await ctx.close();
}

for (const r of routes) {
  for (const [name, opts] of [['1440', { viewport: { width: 1440, height: 900 } }], ['390', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }]]) {
    const ctx = await b.newContext(opts);
    const p = await ctx.newPage();
    await p.addInitScript(() => {
      window.__cls = 0; window.__lcp = null; window.__long = [];
      new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
      new PerformanceObserver((l) => { const e = l.getEntries().at(-1); window.__lcp = { t: Math.round(e.startTime), el: e.element ? (e.element.tagName + (e.element.currentSrc ? ' ' + e.element.currentSrc.split('url=')[1]?.slice(0, 40) : ' ' + (e.element.textContent || '').slice(0, 30))) : '?' }; }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__long.push(Math.round(e.duration)); }).observe({ type: 'longtask', buffered: true });
    });
    const cdp = await ctx.newCDPSession(p);
    await p.goto(BASE + r, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
    const load = await p.evaluate(() => ({ cls: window.__cls, lcp: window.__lcp }));
    await p.evaluate(() => { window.__long = []; });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const h = await p.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 120) { await p.mouse.wheel(0, 120); await p.waitForTimeout(16); }
    await p.waitForTimeout(800);
    const long = await p.evaluate(() => window.__long);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
    let axe = '';
    if (name === '1440') {
      await p.evaluate(axeSrc);
      const v = await p.evaluate(async () => (await window.axe.run(document, { resultTypes: ['violations'] })).violations.filter((x) => ['serious', 'critical'].includes(x.impact)).map((x) => `${x.id}(${x.nodes.length})`));
      axe = ` axe serious+critical: ${v.length ? v.join(', ') : 'none'}`;
    }
    console.log(`${r.padEnd(31)} ${name.padEnd(4)} CLS ${load.cls.toFixed(3)} LCP ${load.lcp?.t}ms ${load.lcp?.el} | long tasks @4x while scrolling: ${long.length} (max ${Math.max(0, ...long)}ms)${axe}`);
    await ctx.close();
  }
}
await b.close();
