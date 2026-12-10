# Moroccan Black Soap (B2B) — www.moroccanblacksoap.com

Specialist B2B site for Moroccan black soap (Beldi soap): bulk supply, private label, hammam education. EN / FR / AR (RTL) / DE.

Next.js 16 static export, deployed on Vercel (root redirect and headers in `vercel.json`; `public/.htaccess` keeps it deployable on Apache).

## Develop

```bash
npm install
npm run dev        # http://localhost:3000/en
npm run build      # static site in out/
npm run lint
```

## Where things live

| What | Where |
|---|---|
| MOQs, sizes, lead times, contact details, certifications (single source of truth) | `src/content/business.ts` |
| Product catalogue (slugs, images, related items) | `src/content/catalog.ts` |
| Text per language | `src/content/{en,fr,ar,de}/` — `ui.ts`, `pages.ts`, `products.ts`, `articles/*.ts` (English defines the shape; other locales are type-checked against it) |
| Image sizes / responsive variants | run `python3 scripts/build-image-variants.py` after adding images |
| Audit, QA, owner checklist, research | `docs/` |

## Environment

- `NEXT_PUBLIC_WEB3FORMS_KEY` — Web3Forms access key for the quotation forms. Without it the forms explain that online sending is unavailable and offer email/WhatsApp.

## Contact

inquiry@moroccanorganica.com · WhatsApp +212 638 168 637
