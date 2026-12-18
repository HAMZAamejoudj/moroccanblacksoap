import type { ArticleContent } from '../../types';

const article: ArticleContent = {
  slug: 'black-soap-marketing-claims-guide',
  category: 'quality',
  "metaTitle": "Black Soap Claims: What Your Brand Can Say",
  title: 'Moroccan Black Soap Claims: What Your Brand Can and Cannot Say',
  description:
    'Which Moroccan black soap claims are cosmetic, which turn a product into a drug, and safer label wording for private-label brands under EU, UK, US rules.',
  excerpt:
    'A practical guide for brands writing labels and product pages for Moroccan black soap: compliant cosmetic claims, risky medical claims and safer alternatives.',
  image: '/image/about-labeling-line.webp',
  imageAlt:
    'Gloved hands applying a round Moroccan Black Soap label to an amber jar, with a roll of labels and a row of labelled jars on a steel workbench',
  date: '2026-12-10',
  relatedProducts: ['natural-beldi-soap', 'custom-formulations', 'eucalyptus-black-soap'],
  relatedArticles: [
    'private-label-black-soap-launch-guide',
    'black-soap-quality-documentation-guide',
    'what-is-moroccan-black-soap',
  ],
  body: [
    {
      t: 'p',
      text: "Your brand can say that Moroccan black soap **cleanses** the skin, that it is a soft olive-oil soap used in the hammam to soften and prepare the skin before exfoliation with a kessa glove, and describe its texture, scent and ingredients. It cannot say that the soap treats, cures or prevents any condition, detoxifies the body or works on the skin's structure, because those are medical or drug claims. Everything between those two poles has to be true, evidenced and understandable to an ordinary consumer.",
    },
    {
      t: 'p',
      text: 'This guide is written for brand owners and private-label buyers preparing labels, product pages and marketplace listings. It summarises the rules in the EU, the UK and the US as they apply to a soap paste like Beldi soap. It is general information, not legal advice: have your final artwork and copy checked by your Responsible Person or a regulatory consultant.',
    },
    { t: 'h2', text: 'Cosmetic claims versus drug or medical claims', id: 'cosmetic-vs-drug-claims' },
    {
      t: 'p',
      text: 'Regulators classify a product by what it is **intended** to do, and your claims are the main evidence of that intention. A product meant to cleanse, perfume, protect or improve appearance is a cosmetic. A product meant to treat or prevent disease, or to change how the body works, is a medicine or drug, whatever the jar looks like.',
    },
    { t: 'h3', text: 'European Union' },
    {
      t: 'p',
      text: 'Regulation (EC) No 1223/2009 forbids labels, advertising and other marketing from suggesting characteristics or functions the product does not have (Article 20). Regulation (EU) No 655/2013 adds six common criteria every cosmetic claim must meet: legal compliance, truthfulness, evidential support, honesty, fairness and informed decision-making. The criteria apply to words, product names, trademarks, pictures and other signs, explicit or implied, in any medium. Claims are judged by how an average, reasonably informed consumer would understand them.',
    },
    { t: 'h3', text: 'United Kingdom' },
    {
      t: 'p',
      text: 'Great Britain applies an EU-derived version of the cosmetics regulation. The government guidance states that claims must not imply characteristics or functions the product does not have, and that the Responsible Person must be able to prove marketing claims are correct. In practice, wording that passes the EU criteria is a sound starting point for the UK.',
    },
    { t: 'h3', text: 'United States' },
    {
      t: 'p',
      text: 'The FDA distinguishes cosmetics from drugs by intended use, established through labeling, advertising, websites and other promotion. A claim such as restoring hair growth or treating acne makes a product a drug. The FDA also uses a narrow definition of "soap": a product whose cleansing action comes mainly from alkali salts of fatty acids and that is labelled and sold **solely as soap**. Beldi soap is chemically a true soap, but as soon as you add claims such as moisturising or fragrancing it is treated as a cosmetic, and with treatment claims it becomes a drug.',
    },
    { t: 'h2', text: 'Claims that need substantiation', id: 'claims-that-need-substantiation' },
    {
      t: 'p',
      text: 'Even legitimate cosmetic claims need proof proportionate to what they promise. A descriptive statement ("olive-oil soap paste", "used in the traditional Moroccan hammam") rests on composition and documented use. A performance statement ("leaves skin feeling soft", "rinses off easily") needs at least consumer-use or sensory evidence. Quantified or comparative claims ("48-hour softness", "twice as cleansing") need properly designed tests, and you must hold the evidence in your Product Information File before the claim goes live.',
    },
    {
      t: 'ul',
      items: [
        '**Low risk:** composition, origin, texture, scent, traditional use, how to use it with a kessa glove.',
        '**Needs evidence:** skin-feel and sensory claims, "gentle", "suitable for daily use", "dermatologically tested".',
        '**Avoid unless you have robust, product-specific studies:** numbers, percentages, durations, comparisons with other products.',
        '**Never on a cosmetic:** treating, curing, preventing or healing any disease or condition.',
      ],
    },
    { t: 'h2', text: 'Popular black soap claims that are unsupported', id: 'unsupported-claims' },
    {
      t: 'p',
      text: 'Much of the copy circulating online for black soap mixes tradition, folklore and medical language. The table below lists the claims we see most often, why they create risk, and wording that describes the product honestly.',
    },
    {
      t: 'table',
      head: ['Unsupported claim', "Why it's a problem", 'Safer wording'],
      rows: [
        [
          'Detoxifies the skin / removes toxins',
          'Implies a physiological effect; no defined "toxin" that soap removes. Fails truthfulness and evidence criteria.',
          'Cleanses the skin and helps rinse away impurities and dead skin loosened by the kessa glove.',
        ],
        [
          'Cures or treats eczema, psoriasis or acne',
          'Treating a disease is a drug or medicinal claim in the EU, UK and US.',
          'A cleansing soap for the hammam ritual. (Do not mention skin conditions at all.)',
        ],
        [
          'Anti-aging / reduces wrinkles',
          'Implies an effect on skin structure; would need strong evidence and can tip into drug territory in the US.',
          'Leaves skin feeling clean and soft after rinsing.',
        ],
        [
          'Suitable for all skin types, including sensitive skin',
          'True soaps are alkaline; some people react to soap or to added fragrance. An absolute claim cannot be evidenced.',
          'Patch test before first use. Not recommended on broken or irritated skin.',
        ],
        [
          'Promotes hair growth',
          'Cited by the FDA as a typical drug claim.',
          'Can be used to cleanse the body during the hammam ritual. (Leave hair benefits out.)',
        ],
        [
          'Strengthens nails',
          'Structure or function claim with no evidence for a rinse-off soap.',
          'Omit; describe only how the soap is used.',
        ],
        [
          'Boosts absorption of oils and serums',
          'Implies changing the skin barrier; unproven and borderline medicinal.',
          'Prepares the skin for exfoliation with a kessa glove; follow with your usual body oil.',
        ],
      ],
      caption: 'Common black soap claims and compliant alternatives (general guidance, not legal advice).',
    },
    {
      t: 'note',
      title: 'Watch implied claims',
      text: 'Before-and-after photos, product names such as "Acne Clear Black Soap", hashtags and customer reviews you repost all count as claims. Remove them from listings if they suggest effects you could not prove.',
    },
    { t: 'h2', text: 'The "natural", "organic" and "chemical-free" traps', id: 'natural-organic-chemical-free' },
    {
      t: 'p',
      text: 'Beldi soap is made by saponifying olive oil with an alkali, so it is the product of a chemical reaction. **"Chemical-free"** is therefore false for any soap, and it also disparages legally used ingredients, which the fairness criterion prohibits.',
    },
    {
      t: 'ul',
      items: [
        '**"100% natural":** avoid absolutes. If you use the word "natural", be ready to explain the basis, for example a recognised natural-origin calculation, and keep it consistent with the INCI list.',
        '**"Organic":** only use it if the product or ingredient is covered by a valid certificate you can produce. A supplier saying "organic olive oil" is not enough; ask for the certificate number, scope and expiry, and check them with the certifier. Our [supplier selection guide](/blog/choose-moroccan-black-soap-supplier) explains how.',
        '**"Free from" claims:** "free from parabens" on a soap that never contained them can mislead consumers into thinking competing products are unsafe. Use them sparingly and only where informative.',
        '**"pH balanced":** true soaps are alkaline. Do not claim a skin-neutral pH; the actual value is reported on the batch COA.',
      ],
    },
    { t: 'h2', text: 'How supplier documents support your label', id: 'supplier-documents' },
    {
      t: 'p',
      text: "Your claims and mandatory label information should trace back to documents. A competent supplier gives you the raw material, but you build the evidence file. For our [Natural Beldi Soap](/products/natural-beldi-soap) and other formulas, these documents are available on request:",
    },
    {
      t: 'ul',
      items: [
        '**Technical data sheet (TDS) with INCI:** the basis for your ingredient list, which in the EU must use INCI names in descending order of weight.',
        '**Certificate of analysis (COA) per batch:** appearance, odour, pH and other parameters for the specific batch. Use it to keep your label and safety assessment consistent with what you actually received, and record the batch number.',
        '**Safety data sheet (SDS):** handling and storage information for your warehouse and repacking staff.',
        '**Certificate of origin:** supports a "Made in Morocco" statement and customs clearance.',
      ],
    },
    {
      t: 'p',
      text: 'Our [quality documentation guide](/blog/black-soap-quality-documentation-guide) explains how to read each document and what to check before you sign off a label.',
    },
    { t: 'h2', text: 'Who is legally responsible', id: 'legal-responsibility' },
    {
      t: 'p',
      text: 'In the EU, every cosmetic placed on the market needs a **Responsible Person** established in the EU. A distributor or brand that sells the product under its own name, or modifies it, takes on that role. The Responsible Person ensures compliance with safety, good manufacturing practice, the Product Information File, labelling and claims, and notifies the product through the **CPNP** (Cosmetic Products Notification Portal) before it is sold. Great Britain has an equivalent role with notification through the SCPN service.',
    },
    {
      t: 'p',
      text: 'For a [private label](/private-label) project, this means the brand owner, not the manufacturer in Morocco, answers for the wording on the jar and the website. We can supply documents and adapt the formula, but we do not approve claims on your behalf.',
    },
    { t: 'h2', text: 'A pre-launch claims checklist', id: 'pre-launch-checklist' },
    {
      t: 'ol',
      items: [
        'List every claim on the label, carton, website, marketplace listing and social posts, including images and product names.',
        'Remove anything that mentions a disease, symptom or body function.',
        'Remove absolutes ("all skin types", "100%", "chemical-free").',
        'For each remaining claim, note the evidence and file it with the Product Information File.',
        'Check the INCI list against the supplier TDS and the batch COA.',
        'Have the safety assessor and Responsible Person approve the final artwork before notification.',
      ],
    },
  ],
  faq: [
    {
      q: 'Can I say the soap is "traditional" or "used for centuries in Morocco"?',
      a: 'Describing traditional use in the hammam is acceptable if it is accurate and does not imply a proven effect. Avoid specific historical numbers you cannot document, and never link tradition to a health benefit.',
    },
    {
      q: 'Do customer reviews on my product page count as my claims?',
      a: 'Regulators can treat reviews and testimonials you select, highlight or repost as part of your marketing. If a review mentions curing a skin condition, do not feature it.',
    },
    {
      q: 'Is "dermatologically tested" a safe claim?',
      a: 'Only if the finished product was actually tested under dermatological supervision and you hold the report. It describes a test, not a result, so do not turn it into "safe for sensitive skin".',
    },
    {
      q: 'Can the supplier write my claims for me?',
      a: 'A supplier can share composition and use information, but the brand owner and Responsible Person decide and answer for the claims. Have them reviewed by a regulatory professional in your market.',
    },
  ],
  sources: [
    {
      label: 'Commission Regulation (EU) No 655/2013 — common criteria for cosmetic claims (EUR-Lex)',
      url: 'https://eur-lex.europa.eu/eli/reg/2013/655/oj',
    },
    {
      label: 'Regulation (EC) No 1223/2009 on cosmetic products (EUR-Lex)',
      url: 'https://eur-lex.europa.eu/eli/reg/2009/1223/oj',
    },
    {
      label: 'FDA — Is It a Cosmetic, a Drug, or Both? (Or Is It Soap?)',
      url: 'https://www.fda.gov/cosmetics/cosmetics-laws-regulations/it-cosmetic-drug-or-both-or-it-soap',
    },
    {
      label: 'GOV.UK — Making cosmetic products available to consumers in Great Britain',
      url: 'https://www.gov.uk/guidance/making-cosmetic-products-available-to-consumers-in-great-britain',
    },
  ],
  cta: {
    title: 'Preparing a black soap label?',
    text: 'Request the TDS with INCI, a sample COA and the SDS for the formula you plan to launch, so your Responsible Person can review claims against real documents.',
    label: 'Request Product Documentation',
    href: '/contact',
  },
};

export default article;
