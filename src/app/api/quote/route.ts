import { NextResponse } from 'next/server';
import { COMPANY } from '@/content/business';

/**
 * Quotation endpoint. Validates on the server, drops spam (honeypot + timing), and forwards to Web3Forms
 * with a SERVER-ONLY key (WEB3FORMS_ACCESS_KEY — never exposed to the browser).
 * Returns { ok: true } only when the delivery service confirms; otherwise an honest error code.
 */
export const runtime = 'nodejs';

type Payload = Record<string, unknown>;
const str = (v: unknown, max = 2000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

export async function POST(req: Request) {
  let data: Payload;
  try {
    data = (await req.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid' }, { status: 400 });
  }

  // Spam: honeypot filled, or submitted faster than a human can fill three steps.
  const startedAt = Number(data.startedAt);
  if (str(data.website) || (Number.isFinite(startedAt) && Date.now() - startedAt < 3000)) {
    return NextResponse.json({ ok: true }); // pretend success to bots; nothing is sent
  }

  const f = {
    name: str(data.name, 120),
    company: str(data.company, 160),
    email: str(data.email, 200),
    phone: str(data.phone, 60),
    country: str(data.country, 80),
    companyType: str(data.companyType, 80),
    type: str(data.type, 120),
    products: Array.isArray(data.products) ? data.products.map((p) => str(p, 120)).filter(Boolean).slice(0, 12) : [],
    quantity: str(data.quantity, 200),
    packaging: str(data.packaging, 120),
    documents: Array.isArray(data.documents) ? data.documents.map((p) => str(p, 120)).filter(Boolean).slice(0, 6) : [],
    message: str(data.message, 4000),
    lang: str(data.lang, 5),
    page: str(data.page, 200),
    consent: data.consent === true,
  };
  const errors: string[] = [];
  if (!f.name) errors.push('name');
  if (!f.company) errors.push('company');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email)) errors.push('email');
  if (!f.country) errors.push('country');
  if (!f.companyType) errors.push('companyType');
  if (!f.products.length) errors.push('products');
  if (!f.consent) errors.push('consent');
  if (errors.length) return NextResponse.json({ ok: false, error: 'validation', fields: errors }, { status: 422 });

  const key = process.env.WEB3FORMS_ACCESS_KEY;
  if (!key) return NextResponse.json({ ok: false, error: 'not_configured' }, { status: 503 });

  const body = [
    `Request type: ${f.type || '-'}`,
    `Business type: ${f.companyType}`,
    `Products: ${f.products.join(', ')}`,
    `Quantity: ${f.quantity || '-'}`,
    `Packaging: ${f.packaging || '-'}`,
    `Documents: ${f.documents.join(', ') || '-'}`,
    `Destination country: ${f.country}`,
    `Company: ${f.company}`,
    `Phone / WhatsApp: ${f.phone || '-'}`,
    `Language / page: ${f.lang} ${f.page}`,
    '',
    f.message || '(no message)',
  ].join('\n');

  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: key,
        subject: `[moroccanblacksoap.com] ${f.type || 'Quote'} — ${f.company} (${f.country})`,
        from_name: `${COMPANY.brand} website`,
        replyto: f.email,
        name: f.name,
        email: f.email,
        message: body,
      }),
    });
    const json = (await res.json().catch(() => ({}))) as { success?: boolean };
    if (res.ok && json.success) return NextResponse.json({ ok: true });
    return NextResponse.json({ ok: false, error: 'delivery_failed' }, { status: 502 });
  } catch {
    return NextResponse.json({ ok: false, error: 'delivery_failed' }, { status: 502 });
  }
}
