// First-load JS on a route, split into framework (React DOM, Next runtime) and ours, gzip sizes.
// Scripts requested after load (Flip on idle) are listed separately.
import { chromium } from 'playwright-core'; import zlib from 'node:zlib';
const route = process.argv[2] || '/';
const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
const res = []; let loaded = false;
p.on('response', async (r) => { try { if (r.request().resourceType() === 'script') { const late = loaded; res.push({ late, body: (await r.body()).toString() }); } } catch {} });
p.on('load', () => { loaded = true; });
await p.goto('http://localhost:3040' + route, { waitUntil: 'networkidle' }); await p.waitForTimeout(2500);
const fw = (s) => /scheduleUpdateOnFiber|__reactFiber|react-dom/.test(s) || (/__next|next-router|nextjs/.test(s) && !/_gsap|lucide|SplitText|lenis/.test(s));
let a = 0, o = 0, late = 0;
for (const r of res) { const g = zlib.gzipSync(r.body).length; if (r.late) late += g; else if (fw(r.body)) a += g; else o += g; }
console.log(`${route}  framework ${(a / 1024).toFixed(1)} KB · ours first-load ${(o / 1024).toFixed(1)} KB · after load ${(late / 1024).toFixed(1)} KB (gzip)`);
await b.close();
