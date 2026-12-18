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
