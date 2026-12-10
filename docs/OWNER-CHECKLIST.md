# Owner verification checklist — MoroccanBlackSoap.com

Everything below is either hidden on the site or shown with neutral wording ("on request", "confirmed in your quotation") until you confirm it. When an item is confirmed, edit **`src/content/business.ts`** (and set `verified: true`); the change flows to every page and language automatically.

## Legal and identity
- [ ] **L1** Legal operator name, company registration (RC/ICE) and the relationship between MoroccanBlackSoap.com and Moroccan Organica. The site says "Operated by Moroccan Organica, Marrakesh".
- [ ] **L2** Full postal address incl. postal code (site shows "Lot 377 N°3/6, Sidi Ghanem Industrial Zone, Marrakesh").
- [ ] **L3** Native-speaker review of French, Arabic and German (pages, product pages, 10 articles each).
- [ ] **L4** Privacy policy and terms reviewed by your adviser (Moroccan Law 09-08 / CNDP; GDPR if you target the EU).

## Commercial facts (`SUPPLY` in business.ts)
- [ ] **M1** Bulk MOQ **5 kg** (old FAQ said 25 kg).
- [ ] **M2** Bulk tub sizes 2 / 5 / 10 / 25 kg, 25–50 kg cartons, drums on request.
- [ ] **M3** Jar sizes 100 / 200 / 250 / 500 g / 1 kg; materials (PET/PP, glass).
- [ ] **M4** Private label: ready-to-brand **50 pcs**, custom packaging **100 pcs**, custom formulation **200–500 pcs** (quoted).
- [ ] **M5** Samples: 250–500 g — free or paid? who pays shipping?
- [ ] **M6** Preparation time 7–21 days; quote reply 1–2 business days; Incoterms offered (EXW/FOB/CIF/DDP); payment methods (bank transfer, card, Western Union, MoneyGram — old footer image).
- [ ] **M7** Indicative bulk prices (old site: USD 5–6/kg at 50–199 kg, 4–5 at 200–999 kg). Hidden now; set `INDICATIVE_PRICES.show = true` only if current.

## Product identity (needed for the specification rows)
- [ ] **P1** Technical data sheet per soap with INCI declaration (the site says "INCI on the TDS supplied with your quotation").
- [ ] **P2** Sample COA (which parameters: pH, moisture, appearance, microbiology?).
- [ ] **P3** SDS for each soap.
- [ ] **P4** Shelf life / PAO and storage statement per soap.
- [ ] **P5** Exact scent ingredients of the rose & orange blossom soap (floral water, essential oil or fragrance?) and argan-oil percentage; fragrance-allergen lists for scented soaps (EU allergen labelling rules apply from 31 July 2026).
- [ ] **P6** Do you actually supply any of: nila (blue) black soap, aker fassi, turmeric, liquid black soap, lavender? Competitors list them. Add at most 2–4, only if real.
- [ ] **P7** Production model: own workshop, partner cooperatives, or both? (Site says "partner workshops and cooperatives".)

## Certifications — matrix (nothing is displayed until verified)

| Certification | Issuer | Holder | Certificate no. | Scope covers black soap? | Expires | Verified | Logo use authorised |
|---|---|---|---|---|---|---|---|
| ECOCERT / COSMOS organic | ECOCERT | ? | ? | ? | ? | ❌ | ❌ |
| USDA Organic (NOP) | Certifier ? | ? | ? | ? | ? | ❌ | ❌ |
| CCPB | CCPB | ? | ? | ? | ? | ❌ | ❌ |
| ISO 22716 (cosmetic GMP) | ? | ? | ? | ? | ? | ❌ | ❌ |
| FDA facility registration (if any) | US FDA | ? | ? | n/a — registration is **not** product approval | — | ❌ | never as "FDA approved" |

Certificates held by a sister company or for other products (e.g. argan oil) do **not** apply to black soap. Send the certificate PDFs; each verified line can then be shown on the Quality sections.

## Assets
- [ ] **A1** Confirm the product renders (`product-*.webp`) and hammam scenes show your real products/packaging (several look like composites; labels say "Moroccan Organica").
- [ ] **A2** Real photos to commission: production/curing, bulk tubs with batch labels, paste close-ups per soap, team, warehouse, a hammam session (with model release).
- [ ] **A3** Approve deleting ~72 MB of sister-site images/videos in `/public` (list in `asset-inventory.md`).

## Deployment
- [ ] **D1** Create a free Web3Forms access key for `inquiry@moroccanorganica.com` and add it in Vercel as `NEXT_PUBLIC_WEB3FORMS_KEY` (Production + Preview). Then send one real test from /contact, /bulk-order, /private-label and a product page. Until then forms say online sending is unavailable and offer email/WhatsApp.
- [ ] **D2** Review the Vercel preview of branch `redesign/black-soap-2026`; check `/` → `/en` (308).
- [ ] **D3** Keep `www.moroccanblacksoap.com` as primary domain in Vercel (apex redirects to www — already the case).
- [ ] **D4** Search Console + Bing: submit `/sitemap.xml`; give access for a baseline report.
- [ ] **D5** GA4 or another analytics tool? (none installed; would need a consent banner for EU visitors).
- [ ] **D6** AI crawlers: currently all allowed (good for AI search visibility). Block training-only bots (GPTBot, Google-Extended, CCBot) in `src/app/robots.ts` if you prefer.

## Backlinks / outreach (nothing has been sent or bought)
- [ ] **B1** Approve the prospect list and outreach templates in `research/backlinks.md` before any contact, listing or payment.
- [ ] **B2** moroccanorganica.com currently competes for "black soap wholesale" and does not link here. Decide which site owns that query; add one contextual link from moroccanorganica.com's black soap page to moroccanblacksoap.com.
- [ ] **B3** Profiles (Facebook, Instagram, TikTok, WhatsApp Business, Google Business Profile) → link to `https://www.moroccanblacksoap.com/en`.
