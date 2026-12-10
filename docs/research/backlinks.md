# Backlink audit and competitor link-gap (honestly scoped)

- **Research date:** 2026-12-10
- **What this is not:** No backlink index (Ahrefs, Semrush, Majestic, Moz) or Google Search Console was available. **No backlink counts, referring-domain totals, Domain Rating/Authority, "toxicity" or traffic figures are given.** Everything below is what could be confirmed by searching and opening pages one by one.
- **Verification Status key:** *Page exists* = page opened and content read; *Competitor link seen* = an outbound link to a competitor domain was actually observed; *Competitor listing seen (no link)* = competitor/peer is listed but no outbound website link was visible; *Not verified* = page could not be fetched (robots/err) or content not seen.
- Priority = analyst judgement (*qualitative*): relevance to B2B black-soap buyers × legitimacy × effort.

---

## 1. Current state of moroccanblacksoap.com (what we could verify)

- WebSearch for `"moroccanblacksoap.com"` (2026-12-10) returned **no pages mentioning the domain** (only unrelated black soap pages). This is consistent with very few or no referring domains, but it is **not** a backlink count.
- The owner's sister site moroccanorganica.com has a black soap wholesale page (https://www.moroccanorganica.com/organica/moroccan-black-soap-suppliers-wholesale) that **does not link** to moroccanblacksoap.com (checked 2026-12-10).
- docs/SEO-backlinks.md in the repo already lists profile links (Instagram, Facebook, TikTok, WhatsApp, Google Business Profile). Note: social-profile links are mostly nofollow/ugc; they help discovery and brand consistency (and `sameAs` in Organization markup) more than ranking.

## 2. Competitor links we could actually see

| Competitor | Where seen | Link to competitor domain? |
|---|---|---|
| zineglob.com | ExportHub profile https://www.exporthub.com/zineglob-sarl/ | **Yes** – "Company Website: https://www.zineglob.com" |
| zineglob.com | Annuaire Gratuit Maroc https://www.annuaire-gratuit.ma/annuaire/zineglob-producteur-et-exportateur-d-huile-d-argan-s238345.html | **Yes** – "Site web" → zineglob.com |
| zineglob.com | b2brazil/b2usa hotsite (https://b2brazil.com/hotsite/zineglob/prickly-pear-oil-), tradekorea | Listing seen in search; link not verified |
| zineglob.com | xiranskincare.com "Top 9 cosmetics manufacturers in Morocco" (2026-02-06) | Named, **no link** |
| cosmeticsofmorocco.com | goafricaonline.com profile (search result https://www.goafricaonline.com/ma/user/738019-cosmetics-of-morocco) | Not verified (fetch failed) |
| moroccancosmetic.com | — | No third-party mentions surfaced |
| soukcosmetics.com | — | No third-party mentions surfaced (a "SOUK" result on dermascope.com is a different brand, soukskincare.com) |
| Peers (Oriental Group, BioProGreen) | Beautetrade, Tradewheel, Tradeindia, b2brazil, Espaceagro, Destockplus, Marjane Mall | Listings seen, **no external website links** shown |

Takeaway (*qualitative*): the visible link profile of this niche is built mostly on **B2B directories and marketplaces**; no competitor showed editorial links from beauty/spa publications in our checks. Editorial links are therefore a realistic differentiator.

## 3. Prospect table (individually checked)

| # | Referring Domain | Source URL | Competitor Linked | Link Type | Industry Relevance | Acquisition Method | Priority | Verification Status |
|---|---|---|---|---|---|---|---|---|
| 1 | exporthub.com | https://www.exporthub.com/zineglob-sarl/ | zineglob.com | Directory profile with website field | Medium (general B2B export) | Free supplier profile | Medium | Page exists; competitor link seen |
| 2 | annuaire-gratuit.ma | https://www.annuaire-gratuit.ma/annuaire/zineglob-producteur-et-exportateur-d-huile-d-argan-s238345.html | zineglob.com | Local business directory, website field | Medium (Moroccan local trust/NAP) | Free listing ("inscrivez votre activité gratuitement") | Medium | Page exists; competitor link seen |
| 3 | beautetrade.com | https://beautetrade.com/products/organic-moroccan-black-soap-wholesale/47636 | Oriental Group (peer) | B2B beauty marketplace listing | High (beauty B2B) | Free join; premium tiers exist | Medium | Page exists; listing seen, no external link shown |
| 4 | tradewheel.com | https://www.tradewheel.com/co/bioprogreen-596322/ | BioProGreen (peer) | B2B marketplace profile | Medium | Free/paid profile | Low | Page exists; "Website: Show" placeholder, no link seen |
| 5 | b2brazil.com / b2usa.com | https://b2brazil.com/hotsite/bioprogreen | BioProGreen, Oriental Group, Zineglob (peers) | B2B hotsite | Low–Medium | Profile | Low | Page exists; no domain shown |
| 6 | tradeindia.com | https://www.tradeindia.com/products/bulk-black-soap-wholesale-supplier-authentic-moroccan-black-soap-8686575.html | Argan Oil Morocco, Oriental Group, Grandever (peers) | Marketplace listing | Low–Medium | Profile | Low | Page exists; no external links on profiles |
| 7 | espaceagro.com | https://www.espaceagro.com/savon-noir-marocain/exp-savon-noir-marocain.html | BioProGreen and unnamed Moroccan producers | FR/MA B2B classifieds | Medium (FR-speaking buyers) | Free registration | Low | Page exists; no website links visible |
| 8 | destockplus.com | https://www.destockplus.com/acheter/c-949885-savon-noir-marocain-en-gros.html | Soprosav (peer) | FR B2B wholesale classifieds | Medium (ranks for FR "en gros") | Listing | Low | Page exists; no seller website link |
| 9 | faire.com | https://www.faire.com/product/p_apkxpr65gs | Natural Elephant (brand) | Wholesale marketplace (retail-ready brands) | High for retail-ready PL/brand, low for bulk | Brand application (only if a retail-ready brand exists) | Low | Page exists; no external brand link |
| 10 | ankorstore.com | https://www.ankorstore.com/brand/naturamana-21090/savon-noir-tradition-2346970 | Naturamana (brand) | EU wholesale marketplace | Medium (EU retailers) | Brand application | Low | Page exists (product content read); link behaviour not verified |
| 11 | kerix.net | https://kerix.net/fr/annuaire-entreprise/savons-menagers-et-de-toilette.html?page=2 | H&M (Casablanca black soap maker) | Moroccan business directory | Medium (local) | Listing | Low | Page exists; profiles show no external link on list page |
| 12 | ma.kompass.com | https://ma.kompass.com/ | — | Business directory (Morocco) | Medium | Registration; paid visibility products | Medium | Page exists; free listing/website-link policy not confirmed |
| 13 | kompass.com (category) | https://www.kompass.com/a/soaps/3416001/ | — | Directory category | Medium | — | Low | Not verified (fetch error) |
| 14 | europages.co.uk | https://www.europages.co.uk/ | — | EU B2B directory | High (EU importers) | Company registration | High | Home page exists; some profiles mention websites; free-listing terms not confirmed; category page blocked (robots) |
| 15 | asmex.org | https://www.asmex.org/ | — | Trade association member directory ("Annuaire des membres") | High (Moroccan exporters) | Membership | High | Page exists; directory content/links not visible |
| 16 | moroccofoodex.ma | https://www.moroccofoodex.ma/ | — | Export control body (EACCE) | Medium (export compliance; Lotus Lab cites "Foodex") | Registration as exporter if applicable (not a link scheme) | Medium | Not verified (robots unreachable) |
| 17 | morocconow.com | https://www.morocconow.com/ | — | National investment/export promotion | Medium | Export programmes, roadshows | Low | Page exists; no exporter directory seen |
| 18 | cfcim.org | https://www.cfcim.org/ | — | Franco-Moroccan chamber; "Annuaire des adhérents" | High for FR market | Membership | Medium | Page exists; directory link fields not confirmed |
| 19 | marokko.ahk.de | https://marokko.ahk.de/ | — | German-Moroccan chamber; Mitgliederverzeichnis; Messeservice | High for DE launch | Membership | High | Page exists; directory contents not confirmed |
| 20 | in-cosmetics.com | https://www.in-cosmetics.com/global/en-gb.html | — | Trade-fair exhibitor directory (ingredients) | High (raw-material buyers) | Exhibit (6–8 Apr 2027, Barcelona) | Medium (cost) | Page exists; exhibitor directory linked, not inspected |
| 21 | cosmoprof.com | https://www.cosmoprof.com/en/ | — | Trade-fair digital directory | High (PL/brands) | Exhibit (18–21 Mar 2027, Bologna) | Medium (cost) | Page exists; directory not inspected |
| 22 | beautyworld-dubai.ae.messefrankfurt.com | https://beautyworld-dubai.ae.messefrankfurt.com/dubai/en.html | — | Trade-fair exhibitor search; country pavilions | High (Gulf/AR market) | Exhibit/pavilion (19–21 Oct 2027) | Medium | Page exists; no Moroccan pavilion seen on home |
| 23 | biofach.de (VIVANESS) | https://www.biofach.de/de-de/vivaness | — | Natural-cosmetics fair exhibitor list | High (DE natural cosmetics) | Exhibit (16–19 Feb 2027, Nuremberg); eligibility criteria to confirm | Medium | Page exists |
| 24 | experienceispa.com | https://experienceispa.com/ | — | Spa association; member directory, Pulse magazine | High (spa buyers) | Membership (category for suppliers to confirm) | Medium | Page exists; supplier membership not confirmed |
| 25 | europeanspas.eu | https://europeanspas.eu/ | — | Spa association | Medium (medical spas) | Membership is for spa operators; partner route unclear | Low | Page exists; no supplier tier seen |
| 26 | globalwellnessinstitute.org | https://globalwellnessinstitute.org/ | — | Wellness research nonprofit; Wellness Evidence database, blog | Medium | Contribute expertise / data where genuinely relevant | Low | Page exists |
| 27 | spabusiness.com | https://www.spabusiness.com/ | — | Spa trade media: product news, press releases, directory (Spa-kit.net) | High | Editorial product-news pitch; paid directory possible (must be rel=sponsored) | High | Page exists; submission terms not stated |
| 28 | hospitalitynet.org | https://www.hospitalitynet.org/ | — | Hospitality media; supplier news & supplier directory (membership) | Medium (hotel spas) | Membership/paid distribution (sponsored) or editorial | Medium | Page exists |
| 29 | beauty-forum.com | https://www.beauty-forum.com/ | — | German pro-beauty media & events (Festival 24–25 Oct 2026, Munich) | High for DE | Editorial pitch; "Produkthighlights" are ads | Medium | Page exists |
| 30 | nouvellesesthetiques.com | https://www.nouvellesesthetiques.com/ | — | French spa/esthetics trade magazine | High for FR | Editorial pitch | Medium | Not verified (robots unreachable) |
| 31 | cosmebio.org | https://www.cosmebio.org/fr/ | Hosts Karawan Authentic / Aroma-Zone black soap product pages (seen in SERPs) | Label/association product directory with brand pages | High for FR organic | Only if products are Cosmébio-labelled (membership + certification) | Low (eligibility) | Page exists; Moroccan eligibility unknown |
| 32 | lifeverde.de | https://www.lifeverde.de/gruene-unternehmen/naturkosmetik/aleppo-pure/b2b | Aleppo Pure (soap brand) | DE sustainability company directory, links out | Medium for DE | Listing appears to be advertising ("Anzeige") → would need rel=sponsored | Low | Page exists; outbound link to aleppo-pure.de seen |
| 33 | specialchem.com | https://www.specialchem.com/cosmetics/inci-ingredients/clay | — | Ingredient supplier database | Medium (formulators) | Supplier listing (terms unknown) | Low | Page exists; listing policy not visible |
| 34 | cosmeticsdesign-europe.com | https://www.cosmeticsdesign-europe.com/ | — | Industry news (ingredients) | Medium | Newsworthy story only (e.g., traceability data) | Low | Page exists (teasers only) |
| 35 | xiranskincare.com / xirancosmetics.com | https://xiranskincare.com/top-9-cosmetics-manufacturers-in-the-moroccan/ | Zineglob, Oriental Group, Moroccan Organica named | Competitor-authored listicle | Low (commercial competitor's blog) | Not recommended | Low | Page exists; only Azbane linked |
| 36 | dermascope.com | https://dermascope.com/masks/11724-souk | soukskincare.com (different brand) | Pro esthetics magazine; paid/sponsored product feature model | Medium | Only as clearly labelled sponsored content (rel=sponsored) if at all | Low | Page exists |
| 37 | marjanemall.ma | https://www.marjanemall.ma/savon-noir-marocain-bio-naturel-1kg-aaaaf21029 | BioProGreen products | Moroccan retail marketplace | Low for B2B | Seller account (only with retail-ready SKUs) | Low | Seen in search results; not opened |
| 38 | goafricaonline.com | https://www.goafricaonline.com/ma/user/738019-cosmetics-of-morocco | cosmeticsofmorocco.com (expected) | African business directory | Medium | Free profile | Medium | Not verified (fetch failed; seen in search) |
| 39 | solostocks.ma | https://www.solostocks.ma/vente-produits/soins-peau/exfoliants-le-corps/moroccan-black-soap-supplier-wholesale-10098275 | Unknown seller | MA B2B marketplace | Low–Medium | Listing | Low | Not verified (fetch error) |
| 40 | fingerlakes1.com | https://www.fingerlakes1.com/2026/08/18/bulk-argan-oil-distributors-the-best-sources-available-online/ | wholesalebotanics.com (not a Moroccan competitor) | Undisclosed "best sources" list article on a local news site | Low | **Avoid** – pattern resembles paid placement without sponsored disclosure | Avoid | Page exists |

Count of individually checked prospects: 40 (of which 33 opened successfully).

## 4. Outreach templates — **NOT SENT. Owner approval required before any use.**

Replace bracketed fields; personalise each message; send only from the owner's real business address. Never offer payment or a reciprocal link in exchange for a followed link.

### 4.1 Directory listing (e.g., Europages / ASMEX member directory / Annuaire Gratuit)
> **Subject:** Listing request – [Company legal name], Moroccan black soap (savon beldi) supplier
>
> Hello [Name / Directory team],
>
> We are [Company legal name], a [manufacturer / supplier] of Moroccan black soap (savon beldi) based in [city], Morocco, supplying [spas, hammams, distributors and private-label brands] in [markets]. We would like to create/verify our company profile in [directory name] under [category, e.g., "Soaps / Cosmetics – Morocco"].
>
> Company details: [legal name, registration/ICE number, address, phone, website https://www.moroccanblacksoap.com/[locale]]. Products: natural and eucalyptus black soap in [formats]. Documentation available: [COA/TDS/SDS as actually available].
>
> Could you confirm the listing steps and any verification documents you need?
>
> Kind regards, [Name, role, phone]

### 4.2 Editorial resource pitch (beauty/ingredient publication or blogger who wrote about black soap)
> **Subject:** A sourced reference on Moroccan black soap for your article "[article title]"
>
> Hi [Author first name],
>
> I read your piece "[title]" ([URL]) — especially your point about [specific detail]. We supply Moroccan black soap from [city] and recently published [resource name, e.g., "Moroccan black soap: what the evidence supports"] ([URL]), which separates documented cleansing/hammam use from claims that aren't supported, with references to dermatology and soap-pH studies.
>
> If it's useful to your readers, feel free to reference it; if anything in it looks wrong to you, I'd genuinely like to hear it. Happy to share original photos of [production / texture / kessa use] you can use with credit.
>
> Best, [Name, role]

### 4.3 Trade association membership (e.g., ASMEX, CFCIM, AHK Marokko)
> **Subject:** Membership enquiry – [Company], natural cosmetics exporter
>
> Dear [Membership team],
>
> [Company] exports Moroccan black soap and hammam products to [countries] and is preparing to expand in [France/Germany/Gulf]. We would like information on membership for [SME exporters], the member directory, and services such as [trade-fair support / B2B meetings / export training].
>
> Could you share the eligibility conditions, fees and documents required?
>
> Regards, [Name, role, company registration details]

### 4.4 Spa / hospitality publication (Spa Business, Les Nouvelles Esthétiques, Beauty Forum, Hospitality Net)
> **Subject:** Story idea: costing a traditional hammam black-soap ritual for hotel spas
>
> Hello [Editor name],
>
> Your coverage of [recent article/topic] made me think your readers might value practical data on traditional Moroccan hammam rituals. We can provide [e.g., a step-by-step protocol, product usage per treatment (grams), shelf-life and storage guidance, and a checklist of documents a spa should request from suppliers], written by [named person, role, experience].
>
> This is offered as editorial content without payment; if your format for supplier contributions is a paid or sponsored slot, please let me know and we'll treat it as such (clearly labelled).
>
> Best regards, [Name, role, contact]

## 5. Link-worthy resource ideas (built on the site, useful without links)

1. **Evidence review: what Moroccan black soap does and doesn't do** (from claims-evidence.md) — references, plain-language verdicts. Linkable by bloggers and journalists.
2. **Hammam ritual protocol for spas** (PDF + page): steps, timings, grams per treatment, hygiene, contraindication notes (patch test, avoid eyes/broken skin).
3. **Buyer's documentation checklist** (COA/TDS/SDS/COO, what each should contain, red flags such as "FDA approved").
4. **Glossary in 4 languages** (beldi, savon noir, kessa/kees, hammam/hamam, rhassoul/ghassoul, nila, aker fassi) — helps translators and journalists; disambiguates from African black soap.
5. **Original photography library** (texture, pails, jars, kessa use) under a clear licence with attribution request.
6. **Packaging/format calculator** (grams per treatment × treatments per month → kg to order).

## 6. 90-day acquisition and measurement roadmap

| Weeks | Actions | Measurement |
|---|---|---|
| 0–2 | Verify GSC property and sitemap; set GA4 (or equivalent) goals for quote/WhatsApp clicks; complete Organization `sameAs`; claim Google Business Profile (if eligible); decide sister-site roles (§8) and add the 2–4 justified cross-links. | GSC baseline: indexed pages, queries, impressions per locale; record current Links report (external + internal) as baseline. |
| 2–4 | Submit/refresh 6–8 legitimate directory profiles with consistent NAP: Europages, Kompass MA, Annuaire Gratuit, ExportHub, goafricaonline, Beautetrade (and Espaceagro/Destockplus for FR visibility, accepting they may not link). | Log each in a sheet: date, URL, link present (Y/N), rel attribute. |
| 3–6 | Publish resources 1–3 from §5 (with authors, references). Start ASMEX / CFCIM / AHK Marokko membership enquiries (template 4.3). | Pages indexed; impressions for informational queries in GSC. |
| 6–10 | Editorial outreach to 15–25 hand-picked targets (bloggers who wrote about Moroccan black soap, FR/DE spa trade media) using templates 4.2/4.4, max ~5/week, personalised. | Replies, mentions, links (GSC Links report refresh lags; also manual checks). |
| 8–12 | Evaluate trade-fair presence for 2027 (VIVANESS Feb, Cosmoprof Mar, in-cosmetics Apr, Beautyworld Oct) — exhibitor listings are a by-product, not the reason. | Cost per qualified lead; exhibitor-directory link status. |
| 12 | Review: referring domains in GSC Links, quote requests by source, rankings for mapped keywords via GSC average position (not third-party tools). | Compare against week-0 baseline; adjust. |

## 7. What NOT to do (with Google's policy basis)

Google's link spam policy (https://developers.google.com/search/docs/essentials/spam-policies, updated 2026-11-23) treats links intended to manipulate rankings as spam, including:
- **Buying or selling links** (money, goods, services, free products) — any paid placement must be `rel="sponsored"`/`nofollow`.
- **Excessive link exchanges** ("link to me and I'll link to you") and partner pages made for cross-linking.
- **Private blog networks (PBNs)** and **automated link building** (automated programs/services creating links). PBNs are not named verbatim on the page but fall under links built to manipulate rankings and automated/unnatural linking.
- **Large-scale guest posting / advertorials / press releases with optimised anchor text**.
- **Keyword-rich links in widgets, footers or templates** distributed across many sites — including the owner's own sister sites.
- **Requiring links** in terms of service/contracts (e.g., forcing distributors to link with exact-match anchors).
- **Expired-domain abuse** — buying old domains to redirect or repurpose for links.
- **Undisclosed sponsored "best supplier" listicles** (see #40) — same issue as paid links.
- **Automated disavow based on third-party "toxicity" scores:** no tool-computed toxicity score is a Google metric. Google's Search Console Help page "Disavow links to your site" (https://support.google.com/webmasters/answer/2648487, read 2026-12-10) says "most sites will not need to use this tool", and recommends it only when a site has a considerable number of spammy, artificial or low-quality links **and** those links have caused, or are likely to cause, a manual action; remove bad links at the source first. Do not disavow links in bulk because an SEO tool flags them; review manually and only act on links you know were built manipulatively.
- **Wikipedia link insertion** for promotion (Wikipedia external links are nofollow and promotional edits violate its policies).

## 8. Sister sites: genuinely useful, non-manipulative cross-links

Owner domains: moroccanhammamproducts.com, moroccanbeautywholesale.com, moroccanprivatelabel.com, moroccanskinecare.com, moroccannilapowder.com, pricklypearoilwholesale.com, sidrpowder.com, moroccorosewater.com, moroccanorganica.com.

Policy context: Google's spam policies flag doorway abuse via **multiple domains targeting the same queries**, scaled content abuse including **creating multiple sites to hide scaled content**, and **excessive cross-linking / sitewide template links**. Same-owner links are not forbidden; they must be few, contextual and useful.

Recommendations:
1. **Define one owner per topic.** moroccanblacksoap.com = black soap (all formats). Others own their ingredient (nila, sidr, rose water, prickly pear) or service (private label, general wholesale). Avoid each sister site publishing its own "Moroccan black soap wholesale" page; where one already exists (moroccanorganica.com/organica/moroccan-black-soap-suppliers-wholesale), either keep it as a short catalogue entry that links to moroccanblacksoap.com as the specialist page, or consolidate (owner decision; consider a 301 if the page is redundant).
2. **Contextual links only, where a buyer would want them:**
   - Black soap ↔ **moroccanhammamproducts.com** (kessa gloves, hammam kits) from the hammam how-to and spa guide.
   - Black soap → **moroccannilapowder.com** only if a nila black soap variant is actually offered, or from an ingredient glossary.
   - Black soap → **moroccorosewater.com** from the rose/orange blossom product page (ingredient origin), and back from rose water's "uses" content if natural.
   - Black soap → **moroccanprivatelabel.com** from /private-label only if that site offers broader PL services the buyer needs (otherwise don't duplicate).
   - **sidrpowder.com / pricklypearoilwholesale.com / moroccanskinecare.com**: link only where content genuinely references them (e.g., a "complete hammam ritual" article).
3. **No sitewide footer/blogroll links** across the network with keyword anchors; use the brand name or descriptive natural anchors.
4. **Distinct content:** don't reuse the same product descriptions or translated copies across domains.
5. Disclose ownership (e.g., "Our sister company…"), which is honest and helps users.
