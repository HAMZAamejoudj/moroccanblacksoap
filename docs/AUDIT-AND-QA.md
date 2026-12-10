# MoroccanBlackSoap.com — audit, implementation and QA report

Date: 10 December 2026 · Branch: `redesign/black-soap-2026` · Nothing has been deployed.

Companion documents: [OWNER-CHECKLIST.md](OWNER-CHECKLIST.md) (decisions and documents needed from you, certification matrix) · [asset-inventory.md](asset-inventory.md) · research in [research/](research/) (competitors, SEO/GEO guidance, keyword map, backlinks, claims evidence) · screenshots in [screenshots/](screenshots/).

---

## 1. What was inspected

| Source | How |
|---|---|
| Repository `HAMZAamejoudj/moroccanblacksoap` (commit `80f973c`) | Full code review: Next.js 16.1, React 19, Tailwind 4, `output: 'export'`, EN/FR/AR JSON dictionaries, hard-coded English product data |
| Live site www.moroccanblacksoap.com | Fetched pages, sitemap and robots.txt; response headers read in a real browser |
| Hosting | Confirmed **Vercel** (`server: Vercel`, `x-vercel-id`), static export. The repo's `.htaccess` (cPanel) is not in use |
| Competitors | moroccancosmetic.com, zineglob.com, soukcosmetics.com, cosmeticsofmorocco.com + 5 more found in search — see `research/competitors.md` |

No Search Console, GA4, Bing Webmaster, Ahrefs or Semrush access was available, so there is **no traffic, ranking, keyword-volume or backlink-count baseline** in this report. Nothing in the documents invents those numbers.

## 2. Page inventory (live site before the work)

| URL (×3 locales en/fr/ar) | Type | Status | Content quality | SEO issues | Design issues | Action taken |
|---|---|---|---|---|---|---|
| `/` | Root | 200, **noindex "Redirecting…" stub, JS-only redirect** | none | P0: root URL not a real page | Unstyled spinner | Server-side 308 → `/en` (vercel.json), meta-refresh fallback |
| `/{l}` | Home | 200 | Good English copy; FR/AR partly | Title OK; FR/AR home OG image missing | Generic emerald/amber template, glass cards | Rebuilt, content preserved & restructured |
| `/{l}/about` | About | 200 | Good, some unverifiable claims | — | Long, card-heavy | Rewritten, claims neutralised |
| `/{l}/benefits` | Benefits | 200 | **Detox, anti-ageing, nail, hair, absorption, "all skin types", "100% Pure Organic" claims** | Description repeats claims | Icon-per-heading | Rewritten as evidence-graded guide, same URL |
| `/{l}/bulk-order` | Bulk | 200 | Detox claims, ECOCERT/USDA claims, 25 kg vs 5 kg MOQ conflict, published prices | — | — | Rewritten; prices hidden pending confirmation |
| `/{l}/private-label` | Private label | 200 | "Certified organic", "proven anti-aging", MOQ 50 / 50–100 / 200–500, lead 4–8 days vs 7–21 | — | — | Rewritten with 3 clear supply levels |
| `/{l}/moroccan-black-soap-wholesale` | B2B guide (nav "Blog") | 200 | Useful; "100% olive", "vitamin E rich" | Was the only "blog" | — | **Preserved at same URL**, cleaned, linked from Journal |
| `/{l}/faq` | FAQ | 200 | MOQ 50 units / **25 kg**, lead 4–8 days, "suitable for sensitive skin", "MSDS & organic certificates" | — | — | Rewritten from the central facts |
| `/{l}/contact` | Contact | 200 | — | — | — | **P0: form showed success without sending anything** → real form |
| `/{l}/products/{6 slugs}` | Product | 200 | Decent EN, generic; "detox" positioning | **FR/AR pages served English body under fr/ar URLs and hreflang** | — | All 24 pages rebuilt and localised, same URLs |
| `/{l}/products` | — | **404** (no catalogue page) | — | — | — | Created |
| `/{l}/blog` | — | **404** | — | — | — | Created (Journal + 10 articles) |
| `/de/*` | — | 404 | — | — | — | German added on every page |
| `/es/*` | — | 404 (never existed) | — | — | — | Nothing to preserve |

## 3. Issues found, by priority

**P0 — critical**
1. Root URL served a noindex JS redirect page. → **Fixed**: permanent server redirect `/` → `/en` in `vercel.json` (+ `.htaccess` for Apache).
2. Contact form faked success (`setTimeout` → "Thank you"). Inquiries were silently lost. → **Fixed**: Web3Forms delivery; success only when the service confirms; honest fallback (email/WhatsApp, text kept) when the key is not configured. *Needs your Web3Forms key — see checklist D1.*
3. FR/AR product pages contained English content while declared as French/Arabic in hreflang. → **Fixed**: all content localised, `<html lang/dir>` rendered server-side (old site set them with JavaScript).
4. `.htaccess` redirected **www → non-www**, the opposite of every canonical tag. Harmless on Vercel, but would have broken canonicals on cPanel. → **Fixed** to non-www → www.
5. Unsupported medical/cosmetic claims (detox, anti-ageing, sensitive skin, nails, hair, absorption, "100% organic", ECOCERT/USDA "available"). → **Removed** across all pages and languages; see `research/claims-evidence.md`.

**P1 — important**
6. Contradictory commercial facts (bulk MOQ 5 kg vs 25 kg; PL 50 vs 50–100 vs 200–500; lead time 4–8 vs 7–21 days; "free samples"). → One source of truth: `src/content/business.ts` (values flagged `verified: false` until you confirm).
7. No product catalogue page; no real blog. → `/products` (with comparison table) and `/blog` + 10 articles × 4 languages.
8. No German. → Complete German locale.
9. Product content English-only, hard-coded in a component. → Structured, localised product model.
10. Organization schema duplicated with different names; Product schema had no locale. → One `@graph` per page with stable `@id`s.

**P2 — design / performance**
11. Shared template look (emerald + amber, glass cards, icon on every heading), Inter/Playfair/Cairo from Google Fonts. → New identity (see §6), self-hosted fonts with size-adjusted fallbacks.
12. `framer-motion` and `country-flag-icons` shipped to every page. → Removed.
13. Images unoptimised (`images.unoptimized`) with no dimensions. → Intrinsic width/height, 640-px WebP variants via `srcset`, lazy loading except the LCP image.

**P3 — optional / later**
14. ~72 MB of sister-site images and videos in `/public`. Kept; listed for removal with approval.
15. Localised URL slugs (e.g. `/fr/produits/...`). Not done — current English slugs are indexed; changing them needs redirects and offers little benefit.
16. Arabic CLS 0.047 from the Arabic web-font swap (below the 0.1 threshold). Could preload the Arabic font on `/ar` only.

## 4. Commercial source of truth (reconciled)

| Fact | Old site said | Now shown | File |
|---|---|---|---|
| Bulk MOQ | 5 kg (home, meta) / 25 kg (FAQ, form) | **From 5 kg** | `business.ts → SUPPLY.bulk.moqKg` |
| Bulk formats | tubs 2/5/10/25 kg, cartons 25–50 kg, drums | same | `SUPPLY.bulk` |
| Retail / PL jars | 100 g–1 kg | 100, 200, 250, 500 g, 1 kg | `SUPPLY.retailJars` |
| Private label | 50 / 50–100 / 200–500 | **Ready-to-brand from 50 pcs · custom packaging from 100 pcs · custom formulation quoted (typically 200–500)** | `SUPPLY.privateLabel` |
| Samples | "free sample order" / 250–500 g | 250–500 g on request, conditions in the quote | `SUPPLY.samples` |
| Lead time | 4–8 days / 7–21 days / 1–2 weeks | Usually 7–21 days; custom formulation quoted after samples | `SUPPLY.leadTimes` |
| Quote reply | 24 h / 24–48 h | 1–2 business days | `SUPPLY.leadTimes` |
| Prices | USD/kg tiers published | **Hidden** (`INDICATIVE_PRICES.show = false`) | `INDICATIVE_PRICES` |
| Certifications | ECOCERT, USDA "available", "certified" | **None displayed**; neutral note on every commercial page | `CERTIFICATIONS` |

## 5. Product inventory

| Product (URL slug) | Type | Kept | Notes |
|---|---|---|---|
| Natural Beldi Soap (`natural-beldi-soap`) | Product | Yes | Reference unscented grade |
| Eucalyptus Black Soap (`eucalyptus-black-soap`) | Product | Yes | Allergen note added |
| Argan Oil Black Soap (`argan-oil-black-soap`) | Product | Yes | No unsubstantiated moisturising claim |
| Rose and Orange Blossom Black Soap (`rose-orange-blossom-black-soap`) | Product | Yes | Exact scent ingredients deferred to TDS |
| Black Soap with Rhassoul Clay (`rhassoul-black-soap`) | Product | Yes | "Detox" positioning removed |
| Custom Formulations (`custom-formulations`) | **Service** | Yes | Presented as a service with `Service` schema; no invented specs |

**No new formulations were added.** Competitors sell nila (blue tansy), aker fassi, turmeric, unscented-labelled, liquid and lavender black soap (`research/competitors.md §7`). Add any of them only if you actually supply it — checklist P6.

## 6. Design system (distinct from the sister sites)

- Palette from olive oil, black soap and warm stone: background `#F5F3ED`, surface `#FFFFFF`, olive `#626C4A`, CTA `#333C29`, text `#272B22`, secondary `#62665C`, border `#E3E1D8`, plus one black-soap brown `#2B211A` used only for the closing CTA band. One background across all pages; hierarchy from hairlines, type and photography.
- Type: Bodoni Moda (regular weight, italic accents) for editorial headings only; Manrope for everything else; IBM Plex Sans Arabic for RTL. Self-hosted via `next/font/local` (no layout-shift fallback swap).
- No glassmorphism except a light translucent sticky header; Lucide icons only where they carry meaning (trust strip, contact, language, menu).
- Layouts vary per section: editorial split hero, ruled trust strip, 3-up product grid (2-up on phones), full-bleed ritual band with numbered horizontal timeline, typography-led definition lists, two-path commercial block, ruled application grid, comparison tables, numbered process timelines.

## 7. Technical SEO implemented

- 112 indexable URLs (28 per locale) — every old URL kept; new: `/products`, `/blog`, 10 articles, `/privacy-policy`, `/terms`, all of `/de/*`.
- Self-referencing canonicals; reciprocal hreflang `en/fr/ar/de` + `x-default` (English) in `<head>` **and** in the sitemap.
- `<html lang dir>` rendered on the server for every locale (RTL for Arabic).
- Unique `<title>` and meta description on every page (verified by crawl), one `<h1>` per page, breadcrumbs with `BreadcrumbList`.
- JSON-LD (every block parses): `Organization` + `WebSite` sitewide; `WebPage`/`CollectionPage`/`ItemPage`/`AboutPage`/`ContactPage`; `Product` (no price/rating/availability fabricated); `Service` (custom formulation, bulk, private label); `Blog` + `BlogPosting`; `Article` (benefits, guide); `FAQPage` on /faq only (Google stopped showing FAQ rich results on 7 May 2026 — kept as accurate markup only); `ItemList` on /products.
- `robots.txt` allows all crawlers (current owner setting) and points to the sitemap; AI-crawler choice is checklist D6.
- Internal linking: every product links to related products and articles; every article links to products, pillar pages and 2–3 related articles; 4,107 internal links crawled, **0 broken**.
- Open Graph + Twitter card per page with the page's own image.

## 8. GEO (AI search) implemented

Factual, quotable answers in the first paragraph of each article; one consistent vocabulary (Moroccan black soap / Beldi soap / savon beldi; never conflated with African black soap); a dedicated comparison article; evidence table on /benefits; buyer questions answered directly (what it is, where to buy wholesale, Beldi vs African, hammam use, packaging, private-label launch, documents to request, formulation differences); source lists on articles; clean server-rendered HTML with no content hidden behind JavaScript. No `llms.txt` was added — Google states it does not use it (see `research/seo-geo-guidance.md`). Nothing here guarantees AI citations.

## 9. Content delivered

| Item | EN | FR | AR | DE |
|---|---|---|---|---|
| Core pages (home, products, benefits, bulk, PL, guide, about, FAQ, contact, journal, privacy, terms) | ✓ | ✓ | ✓ | ✓ |
| 6 product/service pages (overview, identity, texture/aroma, difference, traditional use, applications, usage, precautions, formats, PL, MOQ, samples, lead time, documents, storage, FAQ) | ✓ | ✓ | ✓ | ✓ |
| 10 journal articles (with FAQ, sources, related links, CTA) | ✓ | ✓ | ✓ | ✓ |

Articles: What is Moroccan black soap · How to use it in a hammam ritual · Black soap claims: what your brand can and cannot say · Beldi soap vs African black soap · Comparing the five formulations · How to choose a supplier · Bulk vs retail-ready formats · Private-label launch guide · Hammam products for professional spas · Evaluating quality and documentation. Plus the preserved wholesale guide.

Translations were produced by specialised translation passes with locale terminology rules (e.g. "savon noir marocain" — plain "savon noir" means household cleaner in France; "marokkanische schwarze Seife" — plain "schwarze Seife" usually means African soap in Germany). **A native-speaker review before launch is still recommended** (checklist L3).

## 10. QA results (what actually ran)

| Check | Result |
|---|---|
| `next build` (static export, 118 routes) | ✅ passes |
| TypeScript `tsc --noEmit` (all four locales type-checked against the English content model) | ✅ 0 errors |
| ESLint | ✅ 0 problems |
| Internal link + image crawl of the built site | ✅ 115 HTML files, 4,107 internal links, 0 broken; 0 missing images |
| Duplicate titles / descriptions, H1 count | ✅ none duplicated; exactly one H1 per indexable page |
| JSON-LD parse | ✅ all blocks valid JSON |
| Horizontal overflow at 390 px, every page | ✅ 0 pages overflow (one bug found and fixed: TOC grid column) |
| Console errors / hydration errors (Chrome, key pages, desktop + mobile) | ✅ none |
| Form: empty submit, invalid email, valid submit without key | ✅ errors announced and focused; no fake success; no network call; email/WhatsApp fallback shown |
| Form: real delivery | ⏳ **not tested — needs your Web3Forms key** |
| Language switcher keeps the same page; `lang`/`dir` change (EN→DE→AR→FR) | ✅ |
| Mobile menu (open, links, Esc closes) | ✅ |
| Root `/` redirect | ✅ tested on a local server mimicking `vercel.json`; ⏳ confirm on a Vercel preview |
| Lab performance (Chrome, mobile viewport, 4× CPU throttle, ~1.6 Mbps/150 ms) | LCP 1.68–2.08 s, CLS 0–0.047 on home, product, benefits (DE), article, Arabic home |
| Lighthouse | ⏳ not run in this environment — run on the Vercel preview |
| Field data (CrUX / Search Console Core Web Vitals) | ⏳ only available after launch |
| INP | ⏳ needs field data; the site ships no heavy client JS (largest interactive pieces: form, menu, language switcher, journal filter) |

Screenshots (desktop 1440 px and mobile 390 px) are in `docs/screenshots/`.

## 11. Files changed (summary)

- **Added:** `src/content/` (business facts, catalogue, types, image manifest, `en|fr|ar|de` × ui/pages/products/10 articles), `src/components/` (Header, Footer, LanguageSwitcher, MobileMenu, NavLink, Img, RichText, Faq, Breadcrumbs, Cards, Section, CtaBand, Commerce, InquiryForm, ArticleFilter, JsonLd), `src/lib/` (i18n, seo, schema, page, fonts, site), new routes (`products`, `blog`, `blog/[slug]`, `privacy-policy`, `terms`, `(root)`, `global-not-found`, `[lang]/not-found`), `src/fonts/`, `vercel.json`, `scripts/build-image-variants.py`, 640-px image variants, 2 cropped photos, `docs/`.
- **Rewritten:** every page under `src/app/[lang]/`, `sitemap.ts`, `robots.ts`, `globals.css`, `next.config.ts`, `public/.htaccess`, `README.md`.
- **Removed:** `src/locales/*` (old JSON dictionaries), old `src/components/sections/*` and `ui/*`, `src/lib/{dictionaries,products,seo,site,utils}.ts`, `src/app/layout.tsx`, `src/app/page.tsx`, `tailwind.config.ts` (unused with Tailwind 4), `framer-motion`, `country-flag-icons`.

`git diff --stat 80f973c..HEAD` gives the exact list.

## 12. Deployment readiness

Ready for a **Vercel preview** now. Before production:
1. Add `NEXT_PUBLIC_WEB3FORMS_KEY` in Vercel (Production + Preview) and send a real test inquiry from each form.
2. Confirm the facts marked `verified: false` in `src/content/business.ts` (checklist M1–M6).
3. Open the preview: check `/` returns 308 → `/en`, run Lighthouse on 3–4 pages, test the forms.
4. Merge to `main`; Vercel deploys. Then submit `/sitemap.xml` in Search Console and Bing.
5. Request indexing for `/en/products`, `/en/blog`, `/de` and the 10 English articles.

## 13. Measurement plan (30 / 60 / 90 / 180 days)

Baseline on launch day: Search Console (impressions, clicks, CTR, average position, indexed pages per locale), Bing Webmaster, GA4 (if added — with consent banner), referring domains (any backlink tool), Core Web Vitals report.

| Milestone | Check |
|---|---|
| Day 30 | All 112 URLs indexed? hreflang errors in GSC? First impressions for `/de/*` and new articles; form inquiries received vs. sent (Web3Forms log) |
| Day 60 | Non-branded queries by page vs. `research/keyword-map.md`; cannibalisation between home / bulk / guide; first outreach results (`research/backlinks.md` roadmap) |
| Day 90 | Qualified wholesale and private-label inquiries per month; referring domains gained; CrUX field CWV; update articles with real FAQs from inquiries |
| Day 180 | Rankings for priority commercial terms per language; decide on new formulations, localised slugs, additional articles |

Improvement claims should only be made from these measurements — this report makes none.
