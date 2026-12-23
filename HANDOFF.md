# BuyBarter: handover (refresh v2)

> **Repo:** `~/Desktop/Projects/buybarter` · **Remote:** `Linqlabs-Design/buybarter` · **Branch:** `main`
> **Updated:** 10 October 2026 · **Model:** `claude-opus-5-5` (refresh v2, card `prompts/coldstart/2026-10-09-buybarter-refresh-v2.md`)
> **State:** the redesign lifted to our best pitch-site bar. Gate ALL PASS (286 checks, four passes) on `next start -p 3040`.
> No deploy is connected; hosting is KingFizzy's side (Cloudflare) and Alex says when.

## 1. Run it, gate it, look at it

```bash
cd ~/Desktop/Projects/buybarter
work/serve.sh                                         # next build, then next start on :3040 (leaves :3000 alone)
BASE_URL=http://localhost:3040 node work/verify.mjs   # must end "ALL PASS"
grep -rn "$(printf '\342\200\224')" app components data lib | wc -l   # must print 0
BASE_URL=http://localhost:3040 node work/shoot.mjs <out-dir> after    # before/after contact sheets
BASE_URL=http://localhost:3040 node work/audit.mjs    # budgets, LCP, CLS, long tasks at 4x CPU, axe
BASE_URL=http://localhost:3040 node work/states.mjs <out-dir>        # trade sheet, menu, validation shots
node work/keys.mjs / 30                               # keyboard path: each Tab stop, ring, on screen
node work/budget.mjs /                                # first-load JS: framework vs ours
```

The gate (`work/verify.mjs`) runs desktop 1440, mobile 390 @2x with touch, reduced motion, and reduced motion on a
150 ms / 1.6 Mbps network. Every new check was first seen failing (pass 1 tree: 52 FAIL; the FAQ height check was
proven against the broken accordion before the fix).

## 2. What v2 did (9 checkpoint commits after `f39e4ae`)

| Commit | What |
|---|---|
| `0e80560` | Gate and contact-sheet scripts; pass 1 scratch moved to the Trash; `lenis` replaces deprecated `@studio-freight/lenis` |
| `b3c9cc6` | `/design-system` restored (pass 1 had wiped 123 lines) |
| `b840dab` | One checked photo per listing, self-hosted in `public/img/listings`; About hero |
| `b201697` | Bright photographic hero, tokens with AA pairs, Bricolage Grotesque display face, motion root, frosted header, moving marquee, honest legal placeholders |
| `617f334` | The 16 spec categories plus Trade (no "Others"), kebab slugs, one Lucide icon each |
| `3b675e9` | One card system, one sheet dialog (Flip from the opener), live copy everywhere, honest states, real validation |
| `f1dbe42` | Audit script; Flip loads on idle |
| `9ecc8eb` | Explore search at 390, Naira sign in the cash field, state shots |
| `4b7ac76` | Keyboard path reaches every tile and card, skip link, colour literals to tokens, sample-data label |

## 3. Photo table (all 14 listings, plus the About hero)

Every photo is Unsplash (free licence), opened and looked at before use, self-hosted in `public/img/listings/`.

| Item | File | Unsplash id | What the photo shows |
|---|---|---|---|
| 1 Modern Security Door | `1-security-door.jpg` | `photo-1582211793969-3842cc8215b5` | Dark steel-faced door with a lever handle and lock plate |
| 2 Gold Chafing Dish Set | `2-chafing-dishes.jpg` | `photo-1770990409935-17f1ae739b21` | Two stainless chafing dishes with domed lids on a buffet counter (stainless, not gold) |
| 3 Native wears and palms | `3-native-wear.jpg` | `photo-1751374881982-2a69257bd207` | Man in a light blue senator-style top with navy embroidery |
| 4 Building Materials | `4-zinc-sheets.jpg` | `photo-1533069174012-17e2fefc8e2a` | Corrugated zinc roofing sheet, close up |
| 5 Hyundai Sonata 2015 | `5-hyundai-sonata.jpg` | `photo-1523939706065-fa4ac466210d` | Silver Sonata of the 2015 (LF) generation on a misty road |
| 6 Leather Slippers | `6-leather-palms.jpg` | `photo-1568347619798-2008f2ce5b94` | Pair of handmade brown leather T-strap palms on a wooden floor |
| 7 L-shaped Fabric Sofa | `7-l-shaped-sofa.jpg` | `photo-1759722665614-265fdf133b37` | Light grey L-shaped fabric sectional with cushions |
| 8 Oxford Lace-ups | `8-brown-lace-ups.jpg` | `photo-1614253429340-98120bd6d753` | Pair of brown leather brogue lace-ups |
| 9 iPhone 13 Pro Sierra Blue | `9-iphone-13-pro.jpg` | `photo-1686657377704-3a888b5473d8` | Hand holding a Sierra Blue iPhone 13 Pro, back view |
| 10 PS5 with 2 controllers | `10-ps5.jpg` | `photo-1606144042614-b2417e99c4e3` | White PS5 with a DualSense controller on top (one controller in shot) |
| 11 Shea Butter and Oil Set | `11-shea-butter-set.jpg` | `photo-1638130981545-39e109d88315` | Whipped body butter jars and body oil pump bottles |
| 12 Baby Stroller | `12-stroller.jpg` | `photo-1559135141-2bea6465fccf` | Foldable stroller with a red canopy on a garden path |
| 13 Lekki Apartment | `13-apartment.jpg` | `photo-1522708323590-d24dbb6b0267` | Bright serviced apartment living room with a red armchair (kept from pass 1, it matched) |
| 14 Maize and Fertilizer | `14-maize.jpg` | `photo-1651667343153-6dc318e27e41` | Yellow maize cob on a bed of dried kernels |
| About hero | `about-handshake.jpg` | `photo-1521791136064-7986c2920216` | Two people shaking hands across a desk |

## 4. Copy: where every word comes from

- **Frozen** (headings, labels, CTAs, form fields, section order): `mailbox/attachments/2026-09-29/buybarter/frozen-ux-spec.md`.
- **Body copy** (home Features, Benefits, How it Works, FAQ answers, "Got a question?", About, Contact, Login, Signup,
  footer tagline, social handles): read from the live www.buybarter.com.ng on 9 October 2026.
- **Corrected on the way** (spelling and punctuation only): em dashes set as commas or colons; "trade by bater" to
  "barter"; "qualitiy", "befiting", "neccessary"; "you cart and and" to "your cart and"; "options , Buyers" spacing;
  "08:00am- 06:00pm" to "08:00am to 06:00pm"; footer "with convenient" to "with a convenient". Listed for Alex below.
- **Removed as invented** (pass 1 or builds 1 to 3): About steps and mission text, signup feature bullets and the four
  extra signup fields, the footer blurb, a seller phone number and email, the NDPA/NDPR compliance line.
- **Placeholders, labelled on the page:** Privacy Policy and Terms of Service; listings are sample data (footer says so);
  every form's success state says the preview sends nothing.

## 5. Decisions taken in v2 (reversible)

| Decision | Why |
|---|---|
| 16 categories plus Trade | The live capture shows 16 named categories and the Trade tile, which is the spec's 17 |
| Header search bar removed | The spec's header has none; the brief rejected adding one |
| Navy labels on orange buttons | White on `#ff5722` is 3.2:1 and fails AA at button size; navy is 5.4:1 |
| Show Contact Info leads to log in | The spec never captured what it reveals logged out; nothing invents a seller's details |
| Signup asks only for the account type, then Continue | The live page has no other fields at this step |
| Trade tile and Trade Now / Request Now go to log in | Listing creation and requests are logged-in flows |
| "More FAQ's" goes to /about-us | The live /faq page is not in the spec's page inventory |

## 6. Open: Alex's calls (also in the submission under "Pushed to Third Seat")

1. **Display face.** Shipped: Bricolage Grotesque (headings) with Lato (body). Alternative: Lato 900 at -0.03em. Swap is
   one line in `app/layout.tsx` plus `--font-display` in `app/globals.css`.
2. **Button label colour.** Shipped: navy on orange (AA). Alternative: white on orange at 18.7 px bold or larger only.
3. **Copy corrections** in section 4: confirm they can stand.
4. **Item 2 photo** is stainless, the title says gold. **Item 10** shows one controller, the title says two.
5. Hosting, domain, real legal text, Barter Coin flows, `tradeMode: real` backend: out of scope here.

## 7. Where things are

- Tokens: `app/globals.css` (one source; `/design-system` renders them and measures contrast live).
- Motion: `components/motion/MotionRoot.tsx` (data-reveal, data-magnetic, data-tilt, data-sheet, data-scrub-line),
  `lib/motion.ts` (plugin registration, Lenis, lazy Flip).
- Trade switch: `lib/config.ts` (`NEXT_PUBLIC_TRADE_MODE` = off | visual | real; default visual).
- Data: `data/categories.ts`, `data/seed.ts` (sample listings behind the `ListingSource` interface in `data/types.ts`).
- Evidence: `~/Desktop/Projects/alex-workspace/tasks/out/2026-10-09-buybarter-refresh/`.
