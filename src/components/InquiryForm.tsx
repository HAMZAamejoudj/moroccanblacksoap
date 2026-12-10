'use client';

import { useId, useState } from 'react';
import { Mail, MessageCircle } from 'lucide-react';
import type { UI } from '@/content/en/ui';
import { COMPANY, FORM_ENDPOINT } from '@/content/business';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'unavailable';
type InquiryType = keyof UI['form']['types'];

/**
 * Quotation form. Sends through Web3Forms (works on a static export) when
 * NEXT_PUBLIC_WEB3FORMS_KEY is set. Success is only shown when the service confirms delivery;
 * without a key the form says so honestly and offers email / WhatsApp with the text kept.
 */
export default function InquiryForm({
  form,
  docs,
  products,
  defaultType = 'bulk',
  defaultProduct = '',
  lang,
  source,
}: {
  form: UI['form'];
  docs: UI['docs'];
  products: { slug: string; name: string }[];
  defaultType?: InquiryType;
  defaultProduct?: string;
  lang: string;
  source: string;
}) {
  const id = useId();
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [mailto, setMailto] = useState('');

  function validate(data: FormData) {
    const e: Record<string, string> = {};
    for (const k of ['name', 'company', 'email', 'country', 'message']) {
      if (!String(data.get(k) ?? '').trim()) e[k] = form.required;
    }
    const email = String(data.get('email') ?? '').trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = form.invalidEmail;
    const msg = String(data.get('message') ?? '').trim();
    if (msg && msg.length < 20) e.message = form.tooShort;
    if (!data.get('consent')) e.consent = form.required;
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const el = ev.currentTarget;
    const data = new FormData(el);
    if (data.get('botcheck')) return; // honeypot
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) {
      const first = el.querySelector<HTMLElement>('[aria-invalid="true"]');
      first?.focus();
      return;
    }
    const docs = data.getAll('documents').join(', ');
    const lines = [
      `Type: ${data.get('type')}`,
      `Product: ${data.get('product') || '-'}`,
      `Quantity: ${data.get('quantity') || '-'}`,
      `Packaging: ${data.get('packaging') || '-'}`,
      `Documents: ${docs || '-'}`,
      `Country: ${data.get('country')}`,
      `Company: ${data.get('company')}`,
      `Phone: ${data.get('phone') || '-'}`,
      '',
      String(data.get('message')),
    ];
    const body = lines.join('\n');
    setMailto(
      `mailto:${COMPANY.email}?subject=${encodeURIComponent(`Quote request — ${data.get('company')}`)}&body=${encodeURIComponent(
        `${body}\n\n${data.get('name')} <${data.get('email')}>`,
      )}`,
    );

    if (!FORM_ENDPOINT.accessKey) {
      setStatus('unavailable');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: FORM_ENDPOINT.accessKey,
          subject: `[moroccanblacksoap.com] ${data.get('type')} — ${data.get('company')} (${data.get('country')})`,
          from_name: 'Moroccan Black Soap website',
          replyto: data.get('email'),
          name: data.get('name'),
          email: data.get('email'),
          message: body,
          language: lang,
          page: source,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) {
        setStatus('success');
        el.reset();
      } else setStatus('error');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="rounded-md border border-[var(--color-line)] bg-[var(--color-paper)] p-8">
        <p className="display text-2xl">{form.successTitle}</p>
        <p className="mt-3 text-[var(--color-muted)]">{form.successText}</p>
      </div>
    );
  }

  const field = (name: string) => ({
    id: `${id}-${name}`,
    name,
    'aria-invalid': errors[name] ? ('true' as const) : undefined,
    'aria-describedby': errors[name] ? `${id}-${name}-err` : undefined,
  });
  const err = (name: string) =>
    errors[name] ? (
      <p id={`${id}-${name}-err`} className="mt-1.5 text-sm text-[#9b3b2a]">
        {errors[name]}
      </p>
    ) : null;
  const label = 'mb-1.5 block text-sm font-semibold text-[var(--color-ink)]';

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5" aria-describedby={`${id}-intro`}>
      <p id={`${id}-intro`} className="text-sm text-[var(--color-muted)]">{form.intro}</p>
      {Object.keys(errors).length ? (
        <p role="alert" className="text-sm font-semibold text-[#9b3b2a]">{form.fixErrors}</p>
      ) : null}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={label}>{form.name}</label>
          <input {...field('name')} autoComplete="name" className="field" />
          {err('name')}
        </div>
        <div>
          <label htmlFor={`${id}-company`} className={label}>{form.company}</label>
          <input {...field('company')} autoComplete="organization" className="field" />
          {err('company')}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={label}>{form.email}</label>
          <input {...field('email')} type="email" autoComplete="email" inputMode="email" dir="ltr" className="field" />
          {err('email')}
        </div>
        <div>
          <label htmlFor={`${id}-phone`} className={label}>{form.phone}</label>
          <input {...field('phone')} type="tel" autoComplete="tel" dir="ltr" className="field" />
        </div>
        <div>
          <label htmlFor={`${id}-country`} className={label}>{form.country}</label>
          <input {...field('country')} autoComplete="country-name" className="field" />
          {err('country')}
        </div>
        <div>
          <label htmlFor={`${id}-type`} className={label}>{form.inquiryType}</label>
          <select {...field('type')} defaultValue={form.types[defaultType]} className="field">
            {Object.entries(form.types).map(([k, v]) => (
              <option key={k} value={v}>{v}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-product`} className={label}>{form.product}</label>
          <select {...field('product')} defaultValue={products.find((p) => p.slug === defaultProduct)?.name ?? ''} className="field">
            <option value="">{form.productAny}</option>
            {products.map((p) => (
              <option key={p.slug} value={p.name}>{p.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${id}-quantity`} className={label}>{form.quantity}</label>
          <input {...field('quantity')} placeholder={form.quantityHint} className="field" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${id}-packaging`} className={label}>{form.packaging}</label>
          <select {...field('packaging')} className="field">
            {Object.values(form.packagingOptions).map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>
      </div>
      <fieldset>
        <legend className={label}>{form.documents}</legend>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem]">
          {[docs.coa, docs.sds, docs.spec, docs.origin].map((d) => (
            <label key={d} className="inline-flex items-center gap-2">
              <input type="checkbox" name="documents" value={d} className="size-4 accent-[var(--color-olive-deep)]" />
              <span>{d}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor={`${id}-message`} className={label}>{form.message}</label>
        <textarea {...field('message')} rows={5} placeholder={form.messageHint} className="field" />
        {err('message')}
      </div>
      <div>
        <label className="flex items-start gap-3 text-[0.95rem]">
          <input
            type="checkbox"
            name="consent"
            aria-invalid={errors.consent ? 'true' : undefined}
            className="mt-1 size-4 shrink-0 accent-[var(--color-olive-deep)]"
          />
          <span>{form.consent}</span>
        </label>
        {err('consent')}
      </div>

      {status === 'error' || status === 'unavailable' ? (
        <div role="alert" className="rounded-md border border-[#e4c9b8] bg-[#fbf3ee] p-5">
          <p className="font-semibold">{status === 'error' ? form.errorTitle : form.unavailableTitle}</p>
          <p className="mt-1 text-[0.95rem] text-[var(--color-muted)]">{status === 'error' ? form.errorText : form.unavailableText}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {mailto ? (
              <a href={mailto} className="btn btn-primary">
                <Mail aria-hidden className="size-4" strokeWidth={1.75} /> {form.copyMessage}
              </a>
            ) : null}
            <a href={COMPANY.whatsapp} rel="noopener" className="btn btn-secondary">
              <MessageCircle aria-hidden className="size-4" strokeWidth={1.75} /> WhatsApp
            </a>
          </div>
        </div>
      ) : null}

      <button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full sm:w-auto disabled:opacity-60">
        {status === 'sending' ? form.sending : form.submit}
      </button>
    </form>
  );
}
