# SEO and "GEO" (AI search) guidance: current official sources and what they mean for MoroccanBlackSoap.com

- **Research date:** 2026-12-10. "Last updated" dates are as displayed on each Google page when fetched.
- **Scope:** Official Google Search Central documentation, the Google Search Status Dashboard, the Search Central blog, plus Search Engine Journal (SEJ) as supplementary reporting. Recommendations are limited to what these sources say; nothing here is a ranking prediction.

---

## 1. Helpful, people-first content

Source: https://developers.google.com/search/docs/fundamentals/creating-helpful-content (last updated 2026-10-05)

Key points:
- Create content primarily for people; ask whether an existing or intended audience would find it useful if they came to the site directly, and whether it shows first-hand expertise.
- Warning signs of "search-engine-first" content: many unrelated topics hoping some rank, extensive automation, writing about trends you would not otherwise cover, aiming for a word count (Google says it has no preferred word count), and **changing page dates to look fresh without substantial changes**.
- E-E-A-T is not itself a ranking factor, but systems use signals aligned with it; **trust is the most important element**; YMYL topics (health, safety, finance) get extra weight.
- **Who / How / Why:** make authorship clear where readers expect it; fabricated author profiles (AI headshots, invented credentials) are deceptive; explain how content was produced; disclose automation/AI use where readers would reasonably wonder.
- AI-generated content is not banned; generating lots of text without oversight shows low effort, and using automation primarily to manipulate rankings is spam (scaled content abuse).
- Titles and headings should summarise content accurately without exaggeration.

**Implications for this site**
- Every blog article needs a real, named author or a clearly identified team (e.g., "Quality team, [company]") with an About page describing actual roles — no invented personas.
- Skin-related claims touch health (YMYL-adjacent): cite sources, avoid medical claims (see claims-evidence.md).
- Only update `dateModified` when content substantively changes.
- Write from first-hand supply knowledge (batches, packaging, documentation, real spa usage feedback) rather than generic "benefits" lists.

## 2. Spam policies (incl. link spam and scaled content abuse)

Source: https://developers.google.com/search/docs/essentials/spam-policies (last updated 2026-11-23)

- **Link spam:** links intended to manipulate rankings, including buying/selling links (money, goods or services), **excessive link exchanges** and cross-linking "partner pages", automated link creation, requiring links in ToS/contracts, optimised anchor text in paid advertorials/guest posts/press releases on other sites, keyword-rich links in widely distributed widgets, footers or templates. Paid links are fine when qualified with `rel="sponsored"` or `rel="nofollow"`.
- **Scaled content abuse:** many pages generated primarily to manipulate rankings without adding value — including generative-AI pages "without adding value for users", scraping/synonymising/**translating** content, stitching content, and **creating multiple sites to hide the scaled nature of the content**.
- **Doorway abuse:** includes **multiple sites/domains** with slight variations aimed at the same queries, and substantially similar pages closer to search results than a browsable hierarchy.
- **Expired domain abuse** and **site reputation abuse** (third-party content exploiting a host's signals). Per the Search Central blog post "Update to the Site Reputation Policy" (2026-08-28, Google Search Quality team, https://developers.google.com/search/blog/2026/08/update-site-reputation-policy), from 30 Aug 2026 enforcement differs inside the EEA (affected sections may be separated and rank independently rather than receiving manual-action impact) versus outside the EEA (manual action affecting that section).

**Implications for this site**
- The owner operates ~10 related domains (black soap, hammam products, beauty wholesale, private label, skincare, nila, prickly pear, sidr, rose water, organica). Google's policies on doorways (multiple domains for the same queries) and scaled content (multiple sites hiding scaled content) make it important that **each domain has a distinct purpose and does not duplicate or lightly reword the others' pages**, and that cross-links are few, contextual and useful (see backlinks.md).
- Translations for FR/AR/DE must be genuinely localised and reviewed, not machine output published at scale.
- Do not buy links, run link exchanges, or put keyword-anchor links in partner footers.

## 3. AI features (AI Overviews / AI Mode) — the "AI optimization" guide

Current URLs (both returned the same guide on 2026-12-10):
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide (canonical; title "Google's Guide to Optimizing for Generative AI Features on Google Search"; last updated 2026-12-02)
- https://developers.google.com/search/docs/appearance/ai-features (older "AI features and your website" URL; now serves the same content titled "Optimizing your website for generative AI features on Google Search")

Key points:
- No special optimisation is required: Google states that optimising for generative AI search is optimising for the search experience, "and thus still SEO".
- Eligibility: a page must be **indexed and eligible to be shown with a snippet**; inclusion is not guaranteed. Sites must also be included in Search generative AI features (a Search Console control is referenced).
- **Structured data is not required** for generative AI features and there is no special schema; it is still recommended for rich-result eligibility.
- **llms.txt and other "AI text files" are not needed — Google Search ignores them**; creating them for other services is fine.
- Popular "GEO/AEO hacks" are described as ineffective: llms.txt, chunking content into small pieces, rewriting content for AI systems. Seeking inauthentic "mentions" is unhelpful; scaled content designed to manipulate AI answers violates spam policy.
- Measurement: Search Console now reports performance in AI Overviews/AI Mode (Insights report, query groups, impression share for generative AI responses). Blog posts in Dec 2026 announced generative-AI performance data in Search Console and its API:
  - https://developers.google.com/search/blog/2026/12/search-generative-ai-insights
  - https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms

Related Search Central blog guidance: "How to be heard within the AI search conversation" (Danny Sullivan, 2026-12-01, https://developers.google.com/search/blog/2026/12/the-ai-search-conversation): AI features are built on core ranking/quality systems; create "unique, non-commodity content"; pair text with quality images/video (multimodal search); participate on social/video platforms and connect them in Search Console; join discussions "in an appropriate and authentic way" without undisclosed paid endorsements.

Earlier related post: "Top ways to ensure your content performs well in Google's AI experiences on Search" (May 2025): https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search (body not retrievable via our tool; cited by title only).

## 4. AI crawlers, Google-Extended and llms.txt

- **Google-Extended** (https://developers.google.com/crawling/docs/google-extended, last updated 2026-11-24): a robots.txt product token controlling whether crawled content is used for **training** future Gemini models and grounding in non-Search Google AI products. Google states it "doesn't impact a site's inclusion in Google Search nor is it used as a ranking signal". Grounding for AI Overviews/AI Mode is controlled separately via the Search Console "Search generative AI control". Google plans to support a shared training-preference signal (`__usage_ai-training`) in early 2027 (see also blog: https://developers.google.com/search/blog/2026/10/ai-training-control).
- **llms.txt:** per the AI optimization guide, Google Search ignores it and it is not required; **it is not a ranking factor** for Google Search.
- SEJ supplementary:
  - "Google's llms.txt guidance depends on which product you ask" (Matt G. Southern, 2026-05-20): Google Search says skip it; Lighthouse 13.3 added an experimental agentic-browsing audit that checks for llms.txt — relevant to browser agents, not Search ranking. https://searchenginejournal.com/googles-llms-txt-guidance-depends-on-which-product-you-ask/575431/
  - "llms.txt shows no clear effect on AI citations based on 300k domains" (2025-11-20), reporting an SE Ranking study: ~10% adoption, no measurable link to LLM citation frequency. https://www.searchenginejournal.com/llms-txt-shows-no-clear-effect-on-ai-citations-based-on-300k-domains/

**Recommendation:** an llms.txt file is optional, low-cost and harmless; treat it as a convenience for non-Google agents only and do not expect ranking or AI-Overview effects. Decide AI-training opt-out (Google-Extended, GPTBot, CCBot, etc.) as a **business/licensing choice**, not an SEO lever; blocking Googlebot itself would remove the site from Search and AI features.

## 5. Structured data

| Type | Source (last updated) | Key rules relevant here |
|---|---|---|
| Product (snippets vs merchant listings) | https://developers.google.com/search/docs/appearance/structured-data/product (2025-12-10) ; https://developers.google.com/search/docs/appearance/structured-data/product-snippet (2026-09-08) | Product snippets are for pages where users **cannot purchase directly** (fits a quote-only B2B catalogue); merchant listings are for purchasable pages. Product snippet requires `name` plus one of `review`, `aggregateRating` or `offers`; if `offers` is used, `price` is required. A quote-only page with no genuine reviews and no price will likely **not** be eligible for product rich results — do not invent prices, ratings or reviews to qualify. Follow Review snippet and general structured data guidelines. |
| Article | https://developers.google.com/search/docs/appearance/structured-data/article (2026-09-08) | No required properties; recommended `headline`, `image` (multiple ratios), `datePublished`, `dateModified` (ISO 8601 with timezone), `author` (Person or Organization with `name` and `url`/`sameAs`); list each author separately; author name only in `author.name`. |
| FAQPage | Search Central changelog; SEJ "Google Drops FAQ Rich Results From Search" (Matt G. Southern, 2026-05-10) https://www.searchenginejournal.com/google-drops-faq-rich-results/574429/ | **FAQ rich results were deprecated: they stopped appearing in Google Search on 2026-05-07**; documentation removed 2026-06-15; Rich Results Test / report support dropped June 2026; Search Console API support ends Aug 2026. (Background, not re-verified in this session: from Aug 2023 Google had already limited FAQ rich results to well-known government and health sites.) FAQPage markup is harmless and remains valid Schema.org, but yields no Google rich result. Keep visible FAQ content because it helps users; do not expect FAQ snippets. |
| Organization | https://developers.google.com/search/docs/appearance/structured-data/organization (2026-09-08) | No required properties; recommended `name`, `legalName`, `url`, `logo` (≥112×112), `sameAs`, `address`, `contactPoint`, `email`, `telephone`, identifiers (`vatID`, `taxID`, `duns`, etc.), `foundingDate`. Place on home or About page only (not every page). Use the most specific subtype. |
| BreadcrumbList | https://developers.google.com/search/docs/appearance/structured-data/breadcrumb (2026-09-08) | `itemListElement` with ≥2 `ListItem`s (`name`, `position`, `item` except for last). Model a typical user path, not necessarily the URL. Shown on desktop in all regions/languages. Guideline violations can lead to manual action. |

General: markup must match visible content; never mark up content users cannot see.

## 6. International / hreflang

Source: https://developers.google.com/search/docs/specialty/international/localized-versions (last updated 2026-09-21)

- Three equivalent methods: HTML `<link rel="alternate" hreflang>`, HTTP headers, XML sitemap.
- Each language version must list **itself and all other versions**; links must be **reciprocal** or they are ignored.
- Codes: ISO 639-1 language (+ optional ISO 3166-1 alpha-2 region); a region code alone is invalid. `x-default` for unmatched users; Google recommends a fallback (x-default) especially for auto-redirecting home pages / language selectors.
- Localised pages are only treated as duplicates if the main content stays untranslated.

**Status in this repo (read-only check):** `src/lib/seo.ts` already generates a self-referencing canonical, reciprocal hreflang for every locale and an `x-default` pointing to English. When German is added, confirm `de` is included in `LOCALES` so all existing EN/FR/AR pages automatically gain the `de` alternate and vice versa, and that untranslated DE pages are not published with English body text.

## 7. Confirmed Google ranking updates, 2025–2026

Source: Google Search Status Dashboard, Ranking history: https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history (developers.google.com/search/updates/ranking redirects here). Durations as listed by Google; end dates computed only where Google stated completion.

| Update | Start (US/Pacific) | Duration / completion as listed |
|---|---|---|
| March 2025 core update | 13 Mar 2025 | 13 days, 21 hours |
| June 2025 core update | 30 Jun 2025 | 16 days, 18 hours |
| August 2025 spam update | 26 Aug 2025 | 26 days, 15 hours |
| December 2025 core update | 11 Dec 2025 | 18 days, 2 hours |
| February 2026 Discover update | 5 Feb 2026 | 21 days, 17 hours |
| March 2026 spam update | 24 Mar 2026 | 19 hours, 30 minutes |
| March 2026 core update | 27 Mar 2026 | 12 days, 4 hours |
| May 2026 core update | 21 May 2026 | 11 days, 21 hours |
| June 2026 spam update | 24 Jun 2026 | 2 days, 1 hour |
| August 2026 spam update | 18 Aug 2026 | 2 days, 16 hours |
| September 2026 spam update | 24 Sep 2026 | 13 days, 16 hours |
| November 2026 core update | 10 Nov 2026 | 13 days, 20 hours (dashboard: "complete as of November 24, 2026") |
| December 2026 core update | **Pre-announced** 24 Nov 2026 | Incident https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X says it is "scheduled to be released in December 2026" (aims include longer/complex queries and personalised results for users with personalisation on). Not yet listed as rolling out at research date. |
| December 2026 spam update | 8 Dec 2026 | Released globally, all languages; "rollout was complete as of December 9, 2026" (https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z) |

SEJ supplementary: "Google's November 2026 core update is complete" (Matt G. Southern, 2026-11-24), https://www.searchenginejournal.com/google-november-2026-core-update-complete/598751/ — notes Google's advice to wait a full week after completion before comparing Search Console data (e.g., compare 25 Nov–1 Dec vs 3–9 Nov) and not to change content that is already performing well.

**Implication:** If the site's GSC data is reviewed, annotate these dates; a core update is expected in December 2026, so avoid attributing December changes to site edits without comparing like-for-like weeks.

## 8. Concrete, non-speculative implementation recommendations

Grounded in the sources above:

1. **Indexability first:** every important page indexable, snippet-eligible (no `nosnippet` on commercial pages), in the sitemap, with self-canonical + reciprocal hreflang (already implemented; extend to `de`).
2. **One primary intent per URL** (see keyword-map.md) — avoids near-duplicate pages that could look like doorways, especially across the owner's sister domains.
3. **Authorship and trust:** named author/reviewer on articles, About page with company facts (legal name, address, role of the team, real photos of production/stock), clear contact and quote process, documentation policy. No invented credentials.
4. **Accurate, sourced claims** — cosmetic-only wording, references on evidence pages (claims-evidence.md). This serves both people-first guidance and trust.
5. **Structured data:** Organization (home/About), BreadcrumbList (all inner pages), Article (blog posts, with real author and genuine dates), Product markup only with truthful properties — for quote-only products, do not fabricate `offers.price` or ratings; accept that product rich results may not show. FAQPage markup optional/harmless; no FAQ rich results since 7 May 2026.
6. **Localisation, not mass translation:** FR/AR/DE pages reviewed by fluent speakers, with local terminology (keyword-map.md); do not publish machine translations at scale.
7. **Images/video:** original photos of the product texture, packaging formats, kessa use, documentation samples (multimodal search; Search Central Dec 2026 post).
8. **Measurement:** verify the property in Search Console, submit the sitemap, use the generative-AI performance/Insights reports; annotate update dates from §7.
9. **llms.txt:** optional; no Google ranking or AI Overview effect. AI-training opt-outs (Google-Extended etc.) are business decisions with no Search ranking effect.
10. **Links:** earn links via genuinely useful resources and legitimate directory/association listings; never buy or exchange links (backlinks.md).

---

### Sources (accessed 2026-12-10)
- https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- https://developers.google.com/search/docs/essentials/spam-policies
- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.google.com/search/docs/appearance/ai-features
- https://developers.google.com/crawling/docs/google-extended
- https://developers.google.com/search/docs/appearance/structured-data/product
- https://developers.google.com/search/docs/appearance/structured-data/product-snippet
- https://developers.google.com/search/docs/appearance/structured-data/faqpage (changelog content)
- https://developers.google.com/search/docs/appearance/structured-data/organization
- https://developers.google.com/search/docs/appearance/structured-data/breadcrumb
- https://developers.google.com/search/docs/appearance/structured-data/article
- https://developers.google.com/search/docs/specialty/international/localized-versions
- https://status.search.google.com/products/rGHU1u87FJnkP6W2GwMi/history ; https://status.search.google.com/summary ; incidents AXrqxXXdtSjj3672ux7X and heo3hA3QQ3rnMjqxFW5z
- https://developers.google.com/search/blog (archive) ; /2026/12/the-ai-search-conversation ; /2026/08/update-site-reputation-policy ; /2026/12/search-generative-ai-insights ; /2026/12/search-console-api-ai-platforms ; /2026/10/ai-training-control ; /2025/05/succeeding-in-ai-search
- SEJ: https://www.searchenginejournal.com/google-drops-faq-rich-results/574429/ ; https://www.searchenginejournal.com/google-november-2026-core-update-complete/598751/ ; https://searchenginejournal.com/googles-llms-txt-guidance-depends-on-which-product-you-ask/575431/ ; https://www.searchenginejournal.com/llms-txt-shows-no-clear-effect-on-ai-citations-based-on-300k-domains/
