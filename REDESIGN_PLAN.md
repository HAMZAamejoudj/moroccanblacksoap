# REDESIGN_PLAN — redesign-2027

Branch `redesign-2027`, started from `redesign/black-soap-2026` (10 Dec 2026 rebuild, never deployed). Live production is still `master` (`80f973c`). Nothing in this branch is deployed.

## 1. What I found

| Topic | Live site (`master`) | Starting point (`redesign/black-soap-2026`) |
|---|---|---|
| Framework | Next.js 16.1, React 19, App Router, `output: 'export'` (static files on Vercel) | same |
| Routing / i18n | `src/app/[lang]/…`, locales en/fr/ar; JSON dictionaries in `src/locales/*`; `<html lang>` set by client JS | `[lang]` is the root layout, server-rendered `<html lang dir>`; en/fr/ar/de; typed TS content in `src/content/{en,fr,ar,de}` checked against the English shape |
| Content / products | Product data hard-coded in English in `src/lib/products.ts` | `src/content/catalog.ts` (locale-independent) + `src/content/<locale>/products.ts`; business facts in `src/content/business.ts` |
| Metadata / sitemap | Per-page `generateMetadata`, sitemap with one fake `lastmod`, no alternates; no JSON-LD; root `/` = noindex "Redirecting…" stub | hreflang + canonicals, sitemap with alternates, JSON-LD graph; root redirect only via `vercel.json` |
| Styling | Tailwind 4 + CSS variables (emerald/amber template) | Tailwind 4 `@theme` tokens (olive/stone), Bodoni + Manrope |
| Images | `<img>`/`next/image` with `unoptimized: true` (no AVIF/WebP pipeline) | `<img>` with pre-built 640 px WebP variants |
| Forms | Fake success (setTimeout) | Client-side Web3Forms post, key public |

## 2. Decisions for 2027

1. **Leave static export** and run as a normal Next.js app on Vercel. This allows:
   - real **308 redirects** in `next.config.ts`: `/` → `/en`, and bare domain → `www` for every path;
   - `next/image` optimisation (AVIF/WebP, responsive sizes);
   - a server route `/api/quote` with server-side validation and a secret key;
   - `npm run start` for local verification.

   Pages stay pre-rendered (`generateStaticParams`, `dynamicParams = false`). `vercel.json` and `public/.htaccess` (Apache/static leftovers) are removed.
2. **Locales:** en, fr, ar as required. German is kept (owner decision 18 Dec 2026), with every new string also in German. hreflang = en, fr, ar, de and x-default → en.
3. **Single product data source:** `src/content/catalog.ts` (slug, status `live|draft`, family Classic/Scented/Enriched, colour dot, images, related, lastmod) plus one typed per-locale content entry per product in `src/content/<locale>/products.ts`. TypeScript enforces the same fields in every locale. Range grid, product pages, sitemap, quote-form product list and JSON-LD are all generated from it.
4. **Placeholders:** every unknown fact is a string starting with `TODO(HAMZA):` in code or content. On a preview build (`NEXT_PUBLIC_SHOW_TODOS=1`) it renders as a highlighted chip. In production it renders as a neutral, localised "on request — confirmed in your quotation", so no "TODO" text reaches visitors. `TODO_HAMZA.md` lists all of them with file and line.
5. **Design system (new brief):** olive-black `#1F2A1F`, sand background, terracotta accent, brass CTAs. Cormorant Garamond for headings, Inter for body, IBM Plex Sans Arabic only for `ar`, all through `next/font/local` (self-hosted). An original zellige-inspired SVG pattern at low opacity.
6. **Photos:** the owner's 4 texture photos (argan, aker fassi, eucalyptus, nila) become the product close-ups. Missing photos use a pattern placeholder tile plus a TODO entry.
7. **Blog:** the existing wholesale guide is listed first, then the 10 finished articles. The 3 requested drafts are built with outline + `TODO(HAMZA)` bodies but marked `draft`: `noindex`, not in the sitemap or the listing, until written. They overlap with existing finished articles; see TODO_HAMZA.md.

## 3. Work order

1. Infrastructure: next.config (redirects, headers, images), remove export, `/api/quote`, favicon set + manifest, per-page OG images, localised 404, sitemap with real per-page `lastmod`.
2. Design tokens, fonts, zellige pattern, components (header, trust bar, filter chips, product cards, ritual icons, sourcing timeline, price table, private-label before/after, documents section, FAQ, CTA band, floating WhatsApp, multi-step quote form, product template with sticky mobile bar).
3. Content: brand line, short hero H1, footer legal block, 3 new products, eucalyptus/argan spec rows, form options matching the MOQ, price table restored from the live EN homepage, documents section, blog drafts — EN first, then FR/AR/DE.
4. Verification: lint, tsc, build, `npm run start` + curl checks, JSON-LD parse, sitemap/robots, screenshots at 375 and 1440 px in en/ar, claims grep, TODO_HAMZA.md, before/after SEO summary.

## 4. What changed — SEO before / after

| Check | Before (live `master`, 18 Dec 2026) | After (`redesign-2027`, verified locally with `npm run start`) |
|---|---|---|
| `https://www.moroccanblacksoap.com/` | 200 "Redirecting…" page, `noindex, nofollow`, no title | **308 → `/en`** (server redirect, no HTML page) |
| Bare domain `moroccanblacksoap.com/*` | redirect to www | **308 → `https://www.…/*`** in `next.config.ts` (and set in the Vercel domain settings) |
| `<html lang dir>` | set by client JavaScript | server-rendered `lang` on every page; `dir="rtl"` on /ar |
| hreflang | none | en, fr, ar, de + x-default (→ en) on every page and in the sitemap |
| Canonical | partial | self-referencing on every page |
| Sitemap | 42 URLs, one fake `lastmod`, no alternates | 124 URLs, `xhtml:link` alternates on each, `lastmod` from real content-change dates, drafts excluded |
| Structured data | none | Organization (logo, contactPoint with email/WhatsApp, address, sameAs), WebSite, WebPage types, BreadcrumbList, Product (no fake offers/ratings/SKU), Service, FAQPage, Blog, Article/BlogPosting, ItemList — all blocks parse |
| Titles / descriptions | duplicates; FR/AR older text; footer sentence used as snippet | unique on all 124 pages; titles ≤ 60 characters; descriptions 140–155; footer sentence rewritten without "organic"/"certified" |
| Organic / ECOCERT / "100%" claims | on FR/AR homepages and several pages | removed everywhere; remaining mentions are negations, document names or claims-guide examples (grep audit in the final report) |
| Favicon / icons | low-contrast olive icon | `icon.svg` (simplified mark — the mandala logo is unreadable below 64 px), favicon.ico 16/32/48, 192/512 PNG, maskable, apple-touch 180, `manifest.webmanifest` |
| Open Graph images | one generic image | per page: home, products, every product, bulk order, private label, benefits, journal (`public/og/`, `scripts/build-og-images.py`) |
| Blog | "Blog" → one sales page | `/[locale]/blog` with the wholesale guide first + 10 articles; 3 outline drafts (noindex) |
| 404 | default | localized 404 in en/fr/ar/de (status 404, correct `lang`/`dir`) |
| Products | 6 | 10 pages per locale (+ Aker Fassi, Nila; 19 Dec: Classic Green removed, Aker Fassi Sabounia, Nila Sabounia and Dried Rose Buds added), generated from one data source |
| Forms | fake success | multi-step form → `/api/quote` (server validation, honeypot, server-only key); success only on confirmed delivery |
| Images | unoptimized | `next/image` AVIF/WebP, responsive `sizes`, `priority` only on the LCP image |

Measured locally (production build, Chrome): 0 axe-core WCAG 2.1 AA violations on 7 sampled pages after one fix; no horizontal overflow at 375 px; no console errors. Lighthouse was not available in this environment — run it on the Vercel preview.

## 22 December 2026 — black and gold design (branch `redesign-emd`)

- Same content, URLs, prices and SEO fields; only the visual layer changed.
- Tokens in `src/styles/globals.css`: black #0c0c0d, warm white #f3ede2, gold #d2ab5f.
- Type: Hanken Grotesk for everything (open licence, `src/fonts`), IBM Plex Sans Arabic on `/ar`.
- `src/components/CinematicHero.tsx`: full-width opening used by Home, Benefits, Private Label, Bulk Order and About.
- Hero video: put a landscape loop at `public/video/hero.mp4`, then set `HERO_VIDEO = '/video/hero.mp4'` in `src/app/[lang]/page.tsx`.
- Fixed: the mobile menu opened with no visible content.
