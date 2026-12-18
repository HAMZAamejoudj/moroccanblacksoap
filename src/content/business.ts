/**
 * SINGLE SOURCE OF TRUTH for commercial facts shown on the website.
 *
 * Every value below was taken from what the live site already published (Nov–Dec 2026).
 * The old site contradicted itself (bulk MOQ 5 kg vs 25 kg, private label 50 vs 50–100 vs 200–500
 * units, lead time 4–8 days vs 7–21 days). The values kept here are the reconciled ones; each
 * carries `verified: false` until the owner confirms it (see docs/OWNER-CHECKLIST.md).
 *
 * Pages, product pages, FAQ answers and forms read from this file. Do not hard-code MOQs,
 * lead times, contact details or document lists anywhere else.
 */

export const COMPANY = {
  brand: 'Moroccan Black Soap',
  /** One brand line used in header, footer, alt texts, JSON-LD and About. */
  brandLine: 'Moroccan Black Soap — by Moroccan Organica', // TODO(HAMZA): confirm brand line (jars, email domain and social accounts say "Moroccan Organica"; TikTok is @moroccanbeauty_shop)
  operator: 'Moroccan Organica', // product labels, email domain and social profiles
  legalName: 'TODO(HAMZA): legal company name',
  registration: 'TODO(HAMZA): ICE / RC registration number',
  email: 'inquiry@moroccanorganica.com',
  phoneE164: '+212638168637',
  phoneDisplay: '+212 638 168 637',
  whatsapp: 'https://wa.me/212638168637',
  address: {
    street: 'Lot 377 N°3/6, Sidi Ghanem Industrial Zone',
    city: 'Marrakesh',
    country: 'MA',
    countryName: 'Morocco',
  },
  hours: 'Mon–Fri, 09:00–18:00 (GMT+1)',
  sameAs: [
    'https://www.facebook.com/moroccanorganica/',
    'https://www.instagram.com/moroccanorganic/',
    'https://www.tiktok.com/@moroccanbeauty_shop',
  ],
  verified: false,
} as const;

/** Supply formats. Kilogram-based bulk and piece-based private label are never mixed. */
export const SUPPLY = {
  bulk: {
    moqKg: 5,
    tubSizesKg: [2, 5, 10, 25],
    cartonKg: '25–50',
    drums: true, // 200 L drum photographed on the old site; offered on request for container volumes
    verified: false,
  },
  retailJars: {
    sizesG: [100, 200, 250, 500, 1000],
    verified: false,
  },
  privateLabel: {
    /** Shown in the trust bar exactly as the live site states it. */
    rangeLabel: '50–100',
    readyToBrand: { moqPieces: 50, verified: false }, // your label on our standard jars and formulations
    customPackaging: { moqPieces: 100, verified: false }, // other jar / lid / printed label or carton
    customFormulation: { moqPiecesFrom: 200, moqPiecesTo: 500, verified: false }, // bespoke formula, quoted per project
  },
  samples: {
    sizeG: '250–500', // TODO(HAMZA): sample size — the live homepage says "a 5 kg sample is available", the old private-label page said 250–500 g pots
    policy: 'TODO(HAMZA): are samples free or paid? who pays shipping?',
    verified: false,
  },
  leadTimes: {
    quoteReplyBusinessDays: '1–2',
    standardDays: '7–21', // preparation and QC, depending on volume and labelling
    customFormulationWeeks: 'quoted after sample approval',
    verified: false,
  },
  incoterms: ['EXW', 'FOB', 'CIF', 'DDP'],
  shipping: ['express courier', 'air freight', 'sea freight (LCL / FCL)'],
  payment: ['bank transfer', 'card', 'Western Union', 'MoneyGram'],
  verified: false,
} as const;

/**
 * Wholesale price table — values copied unchanged from the live English homepage (18 Dec 2026).
 * Packaging labels are translated in each locale's pages.home.pricing.rows; the numbers here are not.
 */
export const PRICE_TABLE = {
  currency: 'USD',
  rows: [
    { quantity: '10–49 kg', price: '$6–8' },
    { quantity: '50–199 kg', price: '$5–6' },
    { quantity: '200–999 kg', price: '$4–5' },
    { quantity: '1,000+ kg', price: null }, // "Custom quote" (translated)
  ],
  verified: false, // TODO(HAMZA): confirm these prices are still current before launch
} as const;

/**
 * Technical documents. These are documents, NOT certifications.
 * Status "on-request" = the old site said they exist; the owner must confirm a sample of each.
 */
export const DOCUMENTS = [
  { key: 'coa', status: 'on-request' },
  { key: 'sds', status: 'on-request' },
  { key: 'spec', status: 'on-request' }, // technical data sheet incl. INCI
  { key: 'origin', status: 'on-request' }, // certificate of origin for export shipments
] as const;

/**
 * Certifications. None is displayed on the site until verified with certificate number,
 * holder, scope covering black soap, and expiry. See docs/certification-matrix.md.
 */
export const CERTIFICATIONS: {
  name: string;
  issuer: string;
  holder: string | null;
  number: string | null;
  scopeCoversBlackSoap: boolean | null;
  expires: string | null;
  verified: boolean;
  display: boolean;
}[] = [
  { name: 'ECOCERT / organic', issuer: 'ECOCERT', holder: null, number: null, scopeCoversBlackSoap: null, expires: null, verified: false, display: false },
  { name: 'USDA Organic', issuer: 'USDA NOP certifier', holder: null, number: null, scopeCoversBlackSoap: null, expires: null, verified: false, display: false },
];

/** Editorial identity used as article author (an organization, not an invented person). */
export const EDITORIAL = {
  author: 'Moroccan Black Soap editorial team',
  reviewedBy: null as string | null, // add a real, named reviewer when the owner provides one
  publishedISO: '2026-12-10',
};

/** Web3Forms public access key (safe to expose; it only allows sending to the owner's inbox). */
export const FORM_ENDPOINT = {
  url: 'https://api.web3forms.com/submit',
  accessKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '',
};
