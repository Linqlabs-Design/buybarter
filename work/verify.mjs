// BuyBarter verification gate. Run against the BUILT site, never the dev server:
//   npx next build && (npx next start -p 3040 &) && BASE_URL=http://localhost:3040 node work/verify.mjs
// Four passes: desktop 1440, mobile 390 @2x touch, reduced motion, reduced motion on a slow network.
// Every check prints one line; the script ends "ALL PASS" or exits 1 with the FAIL count.
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import { execSync } from 'node:child_process';
import sharp from 'sharp';

const BASE = process.env.BASE_URL || 'http://localhost:3040';
const ROOT = new URL('..', import.meta.url).pathname;
const browser = await chromium.launch({ headless: true });
let failed = 0;
const line = (ok, label, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${label.padEnd(58)} ${detail}`.trimEnd());
};

const ROUTES = [
  '/', '/explore', '/category/clothing-accessories', '/item/5', '/about-us', '/contact-us',
  '/auth/login', '/auth/signup', '/privacy-policy', '/design-system',
];

// The 16 category names on the live homepage capture (references/buybarter-live-2026-09-15.png),
// word for word. The spec's "17" is these plus the "Trade" tile.
const SPEC_CATEGORIES = [
  'Baby', 'Beauty', 'Clothing & Accessories', 'Consumables', 'Electronics', 'Furniture', 'Office',
  'Sports & Outdoors', 'Tools & Equipments', 'Video Games', 'Phones & Gadgets', 'Agriculture',
  'Hospitality', 'AutoMobile', 'Services', 'Real Estate',
];
const SPEC_FAQ_ANSWER = "Buybarter is an all-in-one platform where you can buy, sell, or barter goods and services with real people.";

// About a mid 3G phone: reveal races only show when assets arrive late.
const SLOW = { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 };
const ANDROID_UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36';

const internalLinks = new Set();
const listingImages = new Map(); // item id -> image key

// Normalise an <img> src (plain or /_next/image?url=...) to a stable key.
function imageKey(src) {
  try {
    const u = new URL(src, BASE);
    const inner = u.pathname.startsWith('/_next/image') ? new URL(u.searchParams.get('url'), BASE) : u;
    return inner.hostname === 'images.unsplash.com' ? inner.pathname : inner.pathname;
  } catch { return src; }
}

// Is this element really on screen: opacity, visibility, size, and no descendant still
// translated out of a SplitText mask.
const visibleFn = (el) => {
  let o = 1;
  for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
    const cs = getComputedStyle(n);
    o *= parseFloat(cs.opacity);
    if (cs.visibility === 'hidden' || cs.display === 'none') return { ok: false, why: 'hidden' };
  }
  const r = el.getBoundingClientRect();
  if (r.width < 1 || r.height < 1) return { ok: false, why: 'zero size' };
  if (o < 0.5) return { ok: false, why: `opacity ${o.toFixed(2)}` };
  for (const d of el.querySelectorAll('*')) {
    const t = getComputedStyle(d).transform;
    if (t && t !== 'none') {
      const m = new DOMMatrixReadOnly(t);
      if (Math.abs(m.m42) > 2 || Math.abs(m.m41) > 2) return { ok: false, why: `child translated ${m.m41.toFixed(0)},${m.m42.toFixed(0)}` };
    }
  }
  return { ok: true };
};

async function heroLuminance(page) {
  const hero = page.locator('[data-hero]').first().or(page.locator('h1').first().locator('xpath=ancestor::section[1]'));
  const box = await hero.first().boundingBox();
  if (!box) return { lum: 0, photoShare: 0 };
  const vp = page.viewportSize();
  const clip = { x: 0, y: Math.max(0, box.y), width: vp.width, height: Math.min(box.height, vp.height - Math.max(0, box.y)) };
  const png = await page.screenshot({ clip });
  const { data, info } = await sharp(png).resize(160).raw().toBuffer({ resolveWithObject: true });
  let sum = 0;
  for (let i = 0; i < data.length; i += info.channels) sum += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
  const lum = sum / (data.length / info.channels) / 255;
  // Share of the first-viewport hero area covered by a fully opaque, loaded photo.
  const photoShare = await page.evaluate(({ clip }) => {
    const area = clip.width * clip.height;
    let best = 0;
    for (const img of document.querySelectorAll('img')) {
      const r = img.getBoundingClientRect();
      if (!img.complete || !img.naturalWidth) continue;
      let o = 1;
      for (let n = img; n && n.nodeType === 1; n = n.parentElement) o *= parseFloat(getComputedStyle(n).opacity);
      if (o < 0.95) continue;
      const w = Math.max(0, Math.min(r.right, clip.x + clip.width) - Math.max(r.left, clip.x));
      const h = Math.max(0, Math.min(r.bottom, clip.y + clip.height) - Math.max(r.top, clip.y));
      best = Math.max(best, (w * h) / area);
    }
    return best;
  }, { clip });
  return { lum, photoShare };
}

async function swipe(page, cdp, x, y, dx) {
  const pt = (px) => [{ x: px, y, radiusX: 4, radiusY: 4, force: 1, id: 1 }];
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pt(x) });
  for (let s = 1; s <= 8; s++) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: pt(x + (dx * s) / 8) });
    await page.waitForTimeout(16);
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}

async function run(name, ctxOpts, { reducedMotion = false, throttle = false, desktopChecks = false } = {}) {
  console.log(`\n== ${name} ==`);
  const ctx = await browser.newContext({ ...ctxOpts, reducedMotion: reducedMotion ? 'reduce' : 'no-preference' });
  const mobile = !!ctxOpts.isMobile;
  const settle = reducedMotion ? 300 : 1300;

  for (const route of ROUTES) {
    const page = await ctx.newPage();
    const cdp = await ctx.newCDPSession(page);
    page.setDefaultTimeout(10000);
    if (throttle) {
      await cdp.send('Network.enable');
      await cdp.send('Network.emulateNetworkConditions', SLOW);
      page.setDefaultTimeout(120000);
    }
    const errors = [];
    const bad = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('response', (r) => { if (r.status() >= 400) bad.push(`${r.status()} ${r.url().slice(0, 90)}`); });
    page.on('requestfailed', (r) => {
      const f = r.failure()?.errorText || '';
      if (!f.includes('ERR_ABORTED')) bad.push(`${f} ${r.url().slice(0, 90)}`);
    });

    const res = await page.goto(`${BASE}${route}`, { waitUntil: throttle ? 'load' : 'networkidle', timeout: throttle ? 180000 : 45000 });
    await page.waitForTimeout(settle);
    const tag = route.padEnd(30);
    line(res?.status() === 200, `${tag} HTTP 200`, String(res?.status()));

    if (route === '/') {
      const h1 = await page.locator('h1').first().evaluate(visibleFn).catch(() => ({ ok: false, why: 'no h1' }));
      line(h1.ok, `${tag} hero headline visible after load`, h1.why || '');
      if (!reducedMotion || desktopChecks || mobile) {
        const { lum, photoShare } = await heroLuminance(page);
        line(lum >= 0.5, `${tag} hero luminance >= 0.50`, lum.toFixed(3));
        line(photoShare >= (mobile ? 0.2 : 0.3), `${tag} hero photo opaque, >= ${mobile ? 20 : 30}% of hero`, `${(photoShare * 100).toFixed(0)}%`);
      }
      if (mobile) {
        const fold = await page.evaluate(() => {
          const vh = innerHeight;
          const pick = (el) => el && el.getBoundingClientRect().bottom <= vh && el.getBoundingClientRect().top >= 0;
          const cta = [...document.querySelectorAll('a,button')].find((e) => /view item|get started/i.test(e.textContent));
          return { h1: pick(document.querySelector('h1')), cta: pick(cta) };
        });
        line(fold.h1 && fold.cta, `${tag} 390x844: headline and CTA inside first screen`, JSON.stringify(fold));
      }
    }

    // Scroll through every h1/h2 so scroll-triggered reveals play, then check none stays hidden.
    const heads = page.locator('h1, h2');
    const n = await heads.count();
    const hidden = [];
    for (let i = 0; i < n; i++) {
      const h = heads.nth(i);
      if (!(await h.isVisible().catch(() => false)) && !(await h.evaluate((e) => getComputedStyle(e).visibility === 'hidden' || parseFloat(getComputedStyle(e).opacity) < 0.5))) continue; // display:none (e.g. closed dialog)
      await h.scrollIntoViewIfNeeded().catch(() => {});
      // "Stays hidden" means still hidden once its reveal has had time to finish: poll up to 2.5 s.
      let v = { ok: false };
      for (let t = 0; t < (reducedMotion ? 1 : 10) && !v.ok; t++) {
        await page.waitForTimeout(reducedMotion ? 120 : 250);
        v = await h.evaluate(visibleFn);
      }
      if (!v.ok) hidden.push(`"${(await h.innerText()).slice(0, 28)}" ${v.why}`);
    }
    line(hidden.length === 0, `${tag} every h1/h2 visible after scroll (${n})`, hidden.join('; '));

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    line(overflow <= 0, `${tag} no horizontal overflow`, overflow > 0 ? `+${overflow}px` : '');
    line(errors.length === 0, `${tag} no console errors`, errors.slice(0, 2).join(' | ').slice(0, 160));
    line(bad.length === 0, `${tag} no failed requests`, bad.slice(0, 3).join(' | '));

    if (desktopChecks) {
      for (const href of await page.$$eval('a[href^="/"]', (as) => as.map((a) => a.getAttribute('href')))) internalLinks.add(href.split('#')[0] || '/');
      for (const [id, src] of await page.$$eval('a[href^="/item/"] img', (imgs) => imgs.map((i) => [i.closest('a').getAttribute('href').split('/').pop(), i.currentSrc || i.src]))) {
        const key = imageKey(src);
        if (!listingImages.has(id)) listingImages.set(id, key);
      }
    }

    // ---------- route-specific checks (an exception is a FAIL line, never a crash) ----------
    try {
    if (route === '/') {
      // Hero carousel: button, autoplay, swipe.
      const hero = page.locator('[data-hero]').first().or(page.locator('h1').first().locator('xpath=ancestor::section[1]')).first();
      await hero.scrollIntoViewIfNeeded();
      const t0 = await hero.innerText();
      const next = page.getByRole('button', { name: /next slide/i }).first();
      if (mobile) await next.tap(); else await next.click();
      await page.waitForTimeout(reducedMotion ? 300 : 1200);
      const t1 = await hero.innerText();
      line(t0 !== t1, `${tag} hero carousel advances by button`);
      if (mobile) {
        const b = await hero.boundingBox();
        const img = await page.locator('[data-hero-media]').first().boundingBox().catch(() => null);
        const y = img ? img.y + img.height / 2 : b.y + b.height * 0.7;
        await swipe(page, cdp, b.width * 0.8, y, -b.width * 0.55);
        await page.waitForTimeout(reducedMotion ? 300 : 1200);
        const t2 = await hero.innerText();
        line(t2 !== t1, `${tag} hero carousel advances by swipe`);
      }
      if (!mobile) {
        await page.mouse.move(5, 890);
        const ta = await hero.innerText();
        await page.waitForTimeout(7500);
        const tb = await hero.innerText();
        if (reducedMotion) line(ta === tb, `${tag} hero does not autoplay under reduced motion`);
        else line(ta !== tb, `${tag} hero autoplays when idle`);
      }

      // Mobile menu: the sheet starts at or below the header's real bottom edge, and nothing covers
      // the logo or the close button (the strip above the header once pushed the header down).
      if (mobile) {
        await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(300);
        await page.getByRole('button', { name: /toggle menu/i }).tap();
        await page.waitForTimeout(reducedMotion ? 300 : 700);
        const m = await page.evaluate(() => {
          const hb = document.querySelector('header').getBoundingClientRect().bottom;
          const panel = document.getElementById('mobile-menu')?.getBoundingClientRect();
          const hit = (el) => { const r = el.getBoundingClientRect(); const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!t && (el === t || el.contains(t)); };
          const btn = document.querySelector('button[aria-controls="mobile-menu"]');
          const logo = document.querySelector('header a[aria-label="BuyBarter home"]');
          return { headerBottom: Math.round(hb), panelTop: panel ? Math.round(panel.top) : -1, closeClear: hit(btn), logoClear: hit(logo) };
        });
        line(m.panelTop >= m.headerBottom - 1 && m.closeClear && m.logoClear, `${tag} mobile menu sheet clears the header`, JSON.stringify(m));
        await page.getByRole('button', { name: /toggle menu/i }).tap();
        await page.waitForTimeout(400);
      }

      // Category tiles: names from the spec, one SVG icon each, the Trade tile present.
      const tiles = await page.evaluate(() => {
        const h = [...document.querySelectorAll('h2')].find((e) => e.textContent.trim() === 'Categories');
        const sec = h?.closest('section');
        if (!sec) return [];
        return [...sec.querySelectorAll('a')].map((a) => ({ name: a.innerText.trim().split('\n').pop().trim(), svg: !!a.querySelector('svg') }));
      });
      const names = tiles.map((t) => t.name);
      const stray = names.filter((x) => !SPEC_CATEGORIES.includes(x) && x !== 'Trade');
      const missing = SPEC_CATEGORIES.filter((x) => !names.includes(x));
      line(tiles.length > 0 && stray.length === 0, `${tag} every category name is in the spec list`, stray.join(', '));
      line(missing.length === 0 && names.includes('Trade'), `${tag} all 16 spec categories plus Trade shown`, `${names.length} tiles; missing: ${[...missing, ...(names.includes('Trade') ? [] : ['Trade'])].join(', ')}`);
      const noIcon = tiles.filter((t) => !t.svg).map((t) => t.name);
      line(tiles.length > 0 && noIcon.length === 0, `${tag} every category tile has an SVG icon`, noIcon.slice(0, 6).join(', '));

      // FAQ accordion opens and closes; the one answer the spec quotes is word for word.
      const q = page.locator('summary, button').filter({ hasText: /^\s*What is Buybarter\?/ }).first();
      await q.scrollIntoViewIfNeeded();
      // Open means the answer is actually rendered with height, not just an aria flag.
      const state = () => q.evaluate((e) => {
        const d = e.closest('details');
        if (d) return d.open;
        const b = e.closest('button');
        const region = document.getElementById(b?.getAttribute('aria-controls') || '');
        const h = region ? region.getBoundingClientRect().height : -1;
        const aria = b?.getAttribute('aria-expanded') === 'true';
        return aria && h > 8 ? true : !aria && h >= 0 && h < 2 ? false : `inconsistent aria=${aria} h=${h.toFixed(0)}`;
      });
      if (mobile) await q.tap(); else await q.click();
      await page.waitForTimeout(reducedMotion ? 200 : 700);
      const opened = await state();
      const answerShown = await page.getByText(SPEC_FAQ_ANSWER, { exact: false }).first().isVisible().catch(() => false);
      if (mobile) await q.tap(); else await q.click();
      await page.waitForTimeout(reducedMotion ? 200 : 700);
      const closedState = await state();
      const closed = closedState === false;
      line(opened === true && closed, `${tag} FAQ accordion opens and closes (rendered height)`, `open=${opened} closed=${closedState}`);
      line(answerShown, `${tag} FAQ "What is Buybarter?" answer is the live copy`);

      if (desktopChecks && !reducedMotion) {
        // Marquee scrolls; header is frosted; magnetic CTA and card tilt answer the cursor.
        const mq = page.locator('[data-marquee-track]').first();
        let moved = false;
        if (await mq.count()) {
          await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(400);
          const a = await mq.evaluate((e) => getComputedStyle(e).transform);
          await page.waitForTimeout(1000);
          const b = await mq.evaluate((e) => getComputedStyle(e).transform);
          moved = a !== b;
        }
        line(moved, `${tag} marquee track scrolls`);
        const frost = await page.evaluate(() => {
          const h = document.querySelector('header');
          if (!h) return '';
          const pick = (cs) => cs.backdropFilter || cs.webkitBackdropFilter || '';
          return pick(getComputedStyle(h)) + pick(getComputedStyle(h, '::before'));
        });
        line(/blur/.test(frost), `${tag} header is frosted (backdrop blur)`, frost);
        const mag = page.locator('[data-magnetic]').first();
        if (await mag.count()) {
          await mag.scrollIntoViewIfNeeded(); await page.waitForTimeout(300);
          const bb = await mag.boundingBox();
          const before = await mag.evaluate((e) => getComputedStyle(e).transform);
          await page.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2);
          await page.mouse.move(bb.x + bb.width * 0.95, bb.y + bb.height * 0.1, { steps: 6 });
          await page.waitForTimeout(500);
          const after = await mag.evaluate((e) => getComputedStyle(e).transform);
          line(before !== after, `${tag} magnetic button follows the cursor`, `${before} -> ${after}`.slice(0, 80));
        } else line(false, `${tag} magnetic button follows the cursor`, 'no [data-magnetic]');
        const card = page.locator('[data-tilt]').first();
        if (await card.count()) {
          await card.scrollIntoViewIfNeeded(); await page.waitForTimeout(900);
          const bb = await card.boundingBox();
          await page.mouse.move(bb.x + bb.width * 0.5, bb.y + bb.height * 0.5);
          await page.mouse.move(bb.x + bb.width * 0.9, bb.y + bb.height * 0.15, { steps: 6 });
          await page.waitForTimeout(500);
          const tf = await card.evaluate((e) => getComputedStyle(e).transform);
          line(tf.startsWith('matrix3d'), `${tag} listing card tilts toward the cursor`, tf.slice(0, 40));
        } else line(false, `${tag} listing card tilts toward the cursor`, 'no [data-tilt]');
        const lenis = await page.evaluate(() => document.documentElement.classList.contains('lenis'));
        line(lenis, `${tag} Lenis smooth scroll active`);
      }
      if (reducedMotion) {
        const lenis = await page.evaluate(() => document.documentElement.classList.contains('lenis'));
        line(!lenis, `${tag} Lenis off under reduced motion`);
      }

      if (desktopChecks && !reducedMotion) {
        // og tags and image.
        const og = await page.evaluate(() => Object.fromEntries(['og:title', 'og:description', 'og:image'].map((p) => [p, document.querySelector(`meta[property="${p}"]`)?.content || ''])));
        const ogOk = og['og:title'] && og['og:description'] && og['og:image'];
        let ogImg = 0;
        if (og['og:image']) ogImg = (await fetch(new URL(og['og:image'], BASE).href.replace(/^https?:\/\/[^/]+/, BASE))).status;
        line(!!ogOk && ogImg === 200, `${tag} og:title, og:description, og:image (200)`, `img ${ogImg}`);

        // CSS: unprefixed backdrop-filter at least as often as prefixed.
        const css = await page.$$eval('link[rel="stylesheet"]', (ls) => ls.map((l) => l.href));
        let txt = '';
        for (const h of css) txt += await (await fetch(h)).text();
        const un = (txt.match(/(?<!-webkit-)backdrop-filter\s*:/g) || []).length;
        const wk = (txt.match(/-webkit-backdrop-filter\s*:/g) || []).length;
        line(un >= wk && un > 0, `${tag} served CSS: backdrop-filter >= -webkit- (and > 0)`, `${un} vs ${wk}`);

        // GSAP and Lenis are in the client bundle.
        const js = await page.$$eval('script[src]', (s) => s.map((e) => e.src));
        let bundle = '';
        for (const h of js) bundle += await (await fetch(h)).text();
        line(/_gsap/.test(bundle) && /ScrollTrigger/.test(bundle), `${tag} gsap + ScrollTrigger in the client bundle`);
        line(/lenis-smooth/.test(bundle), `${tag} lenis in the client bundle`);
      }
    }

    if (route === '/explore') {
      const cards = () => page.$$eval('main a[href^="/item/"]', (as) => new Set(as.map((a) => a.getAttribute('href'))).size);
      const c0 = await cards();
      const tab = page.getByRole('tab', { name: /for barter/i }).first();
      if (mobile) await tab.tap(); else await tab.click();
      await page.waitForURL(/filter=barter/, { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(reducedMotion ? 400 : 1200);
      const c1 = await cards();
      line(c1 > 0 && c1 !== c0, `${tag} category filter changes the grid`, `${c0} -> ${c1}`);
    }

    if (route === '/item/5') {
      const btn = page.getByRole('button', { name: /propose a trade/i }).first();
      await btn.scrollIntoViewIfNeeded();
      if (mobile) await btn.tap(); else await btn.click();
      await page.waitForTimeout(reducedMotion ? 300 : 900);
      const dlg = page.getByRole('dialog').first();
      const open = await dlg.isVisible().catch(() => false);
      const dv = open ? await dlg.evaluate(visibleFn) : { ok: false };
      line(open && dv.ok, `${tag} Propose a trade opens the sheet`, dv.why || '');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(reducedMotion ? 300 : 900);
      const gone = !(await page.getByRole('dialog').first().isVisible().catch(() => false));
      line(gone, `${tag} trade sheet closes with Esc`);
      const img = await page.locator('main img').first().evaluate((i) => i.currentSrc || i.src).catch(() => '');
      line(/sonata/i.test(img) || /item-5|listings\/5\b|\/5\./.test(img), `${tag} item 5 shows its own photo file`, imageKey(img));
    }

    if (route === '/auth/signup') {
      const submit = page.locator('form button[type="submit"]').first();
      await submit.scrollIntoViewIfNeeded();
      if (mobile) await submit.tap(); else await submit.click();
      await page.waitForTimeout(400);
      const shown = await page.evaluate(() => {
        const inv = document.querySelectorAll('[aria-invalid="true"]').length;
        const alerts = [...document.querySelectorAll('[role="alert"]')].filter((a) => a.textContent.trim() && a.getBoundingClientRect().height > 0).length;
        return { inv, alerts };
      });
      line(shown.inv > 0 && shown.alerts > 0, `${tag} empty submit shows visible validation`, JSON.stringify(shown));
    }

    if (route === '/privacy-policy') {
      const text = await page.innerText('body');
      line(text.includes("BuyBarter's Privacy Policy will appear here. Contact support@buybarter.co for the current policy."), `${tag} labelled placeholder, no invented policy`);
    }

    if (route === '/design-system') {
      const sw = await page.locator('[data-swatch]').count();
      line(sw >= 9, `${tag} at least 9 colour swatches`, String(sw));
      const need = ['type', 'buttons', 'filter-tabs', 'listing-card', 'category-tile', 'category-rail', 'marquee', 'empty-state', 'trade-action', 'detail-actions', 'motion', 'contrast'];
      const have = await page.$$eval('[data-ds]', (e) => e.map((x) => x.getAttribute('data-ds')));
      const miss = need.filter((x) => !have.includes(x));
      line(miss.length === 0, `${tag} every component sample rendered`, miss.length ? `missing: ${miss.join(', ')}` : `${need.length} of ${need.length}`);
    }

    } catch (e) {
      line(false, `${tag} interaction threw`, String(e.message).split('\n')[0].slice(0, 140));
    }
    await page.close();
  }
  await ctx.close();
}

// ---------- outside the browser ----------
console.log('== static ==');
const pkg = JSON.parse(fs.readFileSync(`${ROOT}package.json`, 'utf8'));
const deps = { ...pkg.dependencies, ...pkg.devDependencies };
line(!deps['@studio-freight/lenis'] && !!deps.lenis, 'package.json: lenis (not deprecated @studio-freight/lenis)');
line(!!deps['@gsap/react'], 'package.json: @gsap/react');
const dash = execSync(`grep -rn "$(printf '\\342\\200\\224')" app components data lib | wc -l`, { cwd: ROOT, shell: '/bin/bash' }).toString().trim();
line(dash === '0', 'no em dash in app components data lib', dash);
const scratch = ['search_images.mjs', 'server.log', 'work/fix.mjs', 'work/refresh.mjs', 'work/scrape.mjs'].filter((f) => fs.existsSync(`${ROOT}${f}`));
line(scratch.length === 0, 'no scratch files in the repo', scratch.join(', '));

await run('desktop 1440x900', { viewport: { width: 1440, height: 900 } }, { desktopChecks: true });
await run('mobile 390x844 @2x touch', { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, userAgent: ANDROID_UA });
await run('reduced motion 1440x900', { viewport: { width: 1440, height: 900 } }, { reducedMotion: true });
await run('reduced motion, slow network 1440x900', { viewport: { width: 1440, height: 900 } }, { reducedMotion: true, throttle: true });

// Listing photos: every listing its own photo, across / and /explore.
console.log('\n== cross-route ==');
const byKey = new Map();
for (const [id, key] of listingImages) byKey.set(key, [...(byKey.get(key) || []), id]);
const dupes = [...byKey].filter(([, ids]) => ids.length > 1).map(([k, ids]) => `items ${ids.join('+')} share ${k.slice(-28)}`);
line(listingImages.size >= 14 && dupes.length === 0, 'no listing photo used for two listings', `${listingImages.size} listings; ${dupes.join('; ')}`);

const broken = [];
for (const href of internalLinks) {
  const r = await fetch(`${BASE}${href}`, { redirect: 'manual' });
  if (r.status >= 400) broken.push(`${r.status} ${href}`);
}
line(broken.length === 0, `every internal link resolves (${internalLinks.size})`, broken.slice(0, 6).join(', '));

await browser.close();
console.log(failed ? `\n${failed} FAIL` : '\nALL PASS');
process.exit(failed ? 1 : 0);
