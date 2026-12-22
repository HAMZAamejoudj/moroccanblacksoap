'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Mail, MessageCircle } from 'lucide-react';
import type { UI } from '@/content/en/ui';
import { COMPANY } from '@/content/business';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'unavailable';
type RequestType = keyof UI['form']['types'];
type Fields = {
  companyType: string;
  type: string;
  products: string[];
  quantity: string;
  packaging: string;
  documents: string[];
  country: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
  consent: boolean;
  website: string; // honeypot
};

/**
 * Multi-step quotation form (business → products → delivery & contact).
 * Posts to /api/quote; success is shown only when the server confirms delivery.
 * Pre-fill from the URL: ?product=<slug>&type=<bulk|privateLabel|samples|documentation|other>
 */
export default function QuoteForm({
  form,
  docs,
  products,
  lang,
  source,
  defaultType = 'bulk',
  defaultProduct,
}: {
  form: UI['form'];
  docs: UI['docs'];
  products: { slug: string; name: string }[];
  lang: string;
  source: string;
  defaultType?: RequestType;
  defaultProduct?: string;
}) {
  const id = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const started = useRef(0);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const notSure = form.productAny;
  const [v, setV] = useState<Fields>({
    companyType: '',
    type: form.types[defaultType],
    products: defaultProduct ? [products.find((p) => p.slug === defaultProduct)?.name ?? ''].filter(Boolean) : [],
    quantity: '',
    packaging: '',
    documents: [],
    country: '',
    name: '',
    company: '',
    email: '',
    phone: '',
    message: '',
    consent: false,
    website: '',
  });

  // Pre-fill from ?product=&type= (e.g. "Request the spec sheet" buttons)
  useEffect(() => {
    started.current = Date.now();
    const q = new URLSearchParams(window.location.search);
    const prod = products.find((p) => p.slug === q.get('product'));
    const t = q.get('type') as RequestType | null;
    if (prod || (t && t in form.types)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time pre-fill from the URL on mount
      setV((s) => ({
        ...s,
        products: prod && !s.products.includes(prod.name) ? [...s.products, prod.name] : s.products,
        type: t && t in form.types ? form.types[t] : s.type,
        documents: t === 'documentation' ? [docs.spec, docs.coa] : s.documents,
      }));
    }
  }, [products, form.types, docs.spec, docs.coa]);

  useEffect(() => {
    if (step > 0) headingRef.current?.focus();
  }, [step]);

  const set = <K extends keyof Fields>(k: K, val: Fields[K]) => setV((s) => ({ ...s, [k]: val }));
  const toggle = (k: 'products' | 'documents', val: string) =>
    setV((s) => ({ ...s, [k]: s[k].includes(val) ? s[k].filter((x) => x !== val) : [...s[k], val] }));

  function validate(n: number) {
    const e: Record<string, string> = {};
    if (n === 0 && !v.companyType) e.companyType = form.required;
    if (n === 1 && !v.products.length) e.products = form.chooseProduct;
    if (n === 2) {
      for (const k of ['country', 'name', 'company'] as const) if (!v[k].trim()) e[k] = form.required;
      if (!v.email.trim()) e.email = form.required;
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = form.invalidEmail;
      if (!v.consent) e.consent = form.required;
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  const mailto = () => {
    const body = [
      `${form.inquiryType} ${v.type}`,
      `${form.companyType} ${v.companyType}`,
      `${form.productsLabel} ${v.products.join(', ')}`,
      `${form.quantity}: ${v.quantity}`,
      `${form.packaging}: ${v.packaging}`,
      `${form.documents}: ${v.documents.join(', ')}`,
      `${form.country} ${v.country}`,
      `${form.company} ${v.company}`,
      `${form.phone}: ${v.phone}`,
      '',
      v.message,
      '',
      `${v.name} <${v.email}>`,
    ].join('\n');
    return `mailto:${COMPANY.email}?subject=${encodeURIComponent(`Quote request — ${v.company}`)}&body=${encodeURIComponent(body)}`;
  };

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    if (step < 2) {
      if (validate(step)) setStep(step + 1);
      return;
    }
    if (!validate(2)) return;
    setStatus('sending');
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...v, lang, page: source, startedAt: started.current }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && json.ok) setStatus('success');
      else setStatus(json.error === 'not_configured' ? 'unavailable' : 'error');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] p-8">
        <Check aria-hidden className="size-6 text-[var(--color-accent)]" strokeWidth={1.75} />
        <p className="display mt-3 text-2xl">{form.successTitle}</p>
        <p className="mt-3 text-[var(--color-muted)]">{form.successText}</p>
      </div>
    );
  }

  const label = 'mb-1.5 block text-sm font-semibold text-[var(--color-ink)]';
  const err = (k: string) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className="mt-1.5 text-sm text-[var(--color-error)]">
        {errors[k]}
      </p>
    ) : null;
  const a = (k: string) => ({
    id: `${id}-${k}`,
    'aria-invalid': errors[k] ? ('true' as const) : undefined,
    'aria-describedby': errors[k] ? `${id}-${k}-err` : undefined,
  });
  const choice = (selected: boolean) =>
    `flex cursor-pointer items-center gap-2.5 rounded-md border px-4 py-3 text-[0.95rem] transition-colors ${
      selected ? 'border-[var(--color-brass)] bg-[var(--color-brass)] text-[var(--color-on-brass)]' : 'border-[var(--color-line)] bg-[var(--color-bg)] hover:border-[var(--color-ink)]'
    }`;

  return (
    <form noValidate onSubmit={submit} aria-describedby={`${id}-intro`}>
      {/* progress */}
      <ol className="mb-8 grid grid-cols-3 gap-2" aria-label={form.stepOf.replace('{n}', String(step + 1)).replace('{total}', '3')}>
        {form.steps.map((s, i) => (
          <li key={s} aria-current={i === step ? 'step' : undefined}>
            <span className={`block h-1 rounded-full ${i <= step ? 'bg-[var(--color-accent)]' : 'bg-[var(--color-line)]'}`} />
            <span className={`mt-2 block text-xs font-semibold ${i === step ? 'text-[var(--color-ink)]' : 'text-[var(--color-muted)]'}`}>
              {i + 1}. {s}
            </span>
          </li>
        ))}
      </ol>
      <p id={`${id}-intro`} className="sr-only" aria-live="polite">
        {form.stepOf.replace('{n}', String(step + 1)).replace('{total}', '3')}: {form.steps[step]}
      </p>
      <h3 ref={headingRef} tabIndex={-1} className="display mb-5 text-[1.6rem] outline-none">
        {form.steps[step]}
      </h3>
      {Object.keys(errors).length ? (
        <p role="alert" className="mb-4 text-sm font-semibold text-[var(--color-error)]">
          {form.fixErrors}
        </p>
      ) : null}

      <input type="text" name="website" value={v.website} onChange={(e) => set('website', e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

      {step === 0 ? (
        <div className="space-y-6">
          <fieldset aria-describedby={errors.companyType ? `${id}-companyType-err` : undefined}>
            <legend className={label}>{form.companyType}</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {Object.values(form.companyTypes).map((t) => (
                <label key={t} className={choice(v.companyType === t)}>
                  <input type="radio" name="companyType" value={t} checked={v.companyType === t} onChange={() => set('companyType', t)} className="sr-only" />
                  <span aria-hidden className={`size-3.5 rounded-full border ${v.companyType === t ? 'border-[var(--color-brass)] bg-[var(--color-brass)]' : 'border-[var(--color-muted)]'}`} />
                  {t}
                </label>
              ))}
            </div>
            {err('companyType')}
          </fieldset>
          <div>
            <label htmlFor={`${id}-type`} className={label}>{form.inquiryType}</label>
            <select {...a('type')} value={v.type} onChange={(e) => set('type', e.target.value)} className="field">
              {Object.values(form.types).map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
      ) : null}

      {step === 1 ? (
        <div className="space-y-6">
          <fieldset aria-describedby={errors.products ? `${id}-products-err` : undefined}>
            <legend className={label}>{form.productsLabel}</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {[...products.map((p) => p.name), notSure].map((name) => (
                <label key={name} className={choice(v.products.includes(name))}>
                  <input type="checkbox" checked={v.products.includes(name)} onChange={() => toggle('products', name)} className="sr-only" />
                  <span aria-hidden className={`flex size-4 items-center justify-center rounded-sm border ${v.products.includes(name) ? 'border-[var(--color-brass)] bg-[var(--color-brass)]' : 'border-[var(--color-muted)]'}`}>
                    {v.products.includes(name) ? <Check className="size-3 text-[var(--color-ink)]" strokeWidth={3} /> : null}
                  </span>
                  {name}
                </label>
              ))}
            </div>
            {err('products')}
          </fieldset>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-quantity`} className={label}>{form.quantity}</label>
              <input {...a('quantity')} value={v.quantity} onChange={(e) => set('quantity', e.target.value)} placeholder={form.quantityHint} className="field" />
            </div>
            <div>
              <label htmlFor={`${id}-packaging`} className={label}>{form.packaging}</label>
              <select {...a('packaging')} value={v.packaging} onChange={(e) => set('packaging', e.target.value)} className="field">
                <option value="">—</option>
                {Object.values(form.packagingOptions).map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>
          </div>
          <fieldset>
            <legend className={label}>{form.documents}</legend>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem]">
              {[docs.coa, docs.sds, docs.spec, docs.origin].map((d) => (
                <label key={d} className="inline-flex items-center gap-2">
                  <input type="checkbox" checked={v.documents.includes(d)} onChange={() => toggle('documents', d)} className="size-4 accent-[var(--color-brass)]" />
                  <span>{d}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-country`} className={label}>{form.country}</label>
              <input {...a('country')} value={v.country} onChange={(e) => set('country', e.target.value)} autoComplete="country-name" className="field" />
              {err('country')}
            </div>
            <div>
              <label htmlFor={`${id}-company`} className={label}>{form.company}</label>
              <input {...a('company')} value={v.company} onChange={(e) => set('company', e.target.value)} autoComplete="organization" className="field" />
              {err('company')}
            </div>
            <div>
              <label htmlFor={`${id}-name`} className={label}>{form.name}</label>
              <input {...a('name')} value={v.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" className="field" />
              {err('name')}
            </div>
            <div>
              <label htmlFor={`${id}-email`} className={label}>{form.email}</label>
              <input {...a('email')} type="email" inputMode="email" dir="ltr" value={v.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" className="field" />
              {err('email')}
            </div>
            <div className="sm:col-span-2">
              <label htmlFor={`${id}-phone`} className={label}>{form.phone}</label>
              <input {...a('phone')} type="tel" dir="ltr" value={v.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" className="field" />
            </div>
          </div>
          <div>
            <label htmlFor={`${id}-message`} className={label}>{form.message.replace(' *', '')}</label>
            <textarea {...a('message')} rows={4} value={v.message} onChange={(e) => set('message', e.target.value)} placeholder={form.messageHint} className="field" />
          </div>
          <div>
            <label className="flex items-start gap-3 text-[0.95rem]">
              <input
                type="checkbox"
                checked={v.consent}
                onChange={(e) => set('consent', e.target.checked)}
                aria-invalid={errors.consent ? 'true' : undefined}
                aria-describedby={errors.consent ? `${id}-consent-err` : undefined}
                className="mt-1 size-4 shrink-0 accent-[var(--color-brass)]"
              />
              <span>{form.consent}</span>
            </label>
            {err('consent')}
          </div>
        </div>
      ) : null}

      {status === 'error' || status === 'unavailable' ? (
        <div role="alert" className="mt-6 rounded-md border border-[var(--color-line-strong)] bg-[var(--color-tint)] p-5">
          <p className="font-semibold">{status === 'error' ? form.errorTitle : form.unavailableTitle}</p>
          <p className="mt-1 text-[0.95rem] text-[var(--color-muted)]">{status === 'error' ? form.errorText : form.unavailableText}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <a href={mailto()} className="btn btn-dark">
              <Mail aria-hidden className="size-4" strokeWidth={1.75} /> {form.copyMessage}
            </a>
            <a href={COMPANY.whatsapp} rel="noopener" className="btn btn-secondary">
              <MessageCircle aria-hidden className="size-4" strokeWidth={1.75} /> WhatsApp
            </a>
          </div>
        </div>
      ) : null}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        {step > 0 ? (
          <button type="button" onClick={() => { setErrors({}); setStep(step - 1); }} className="btn btn-secondary">
            <ArrowLeft aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} />
            {form.back}
          </button>
        ) : (
          <span />
        )}
        <button type="submit" disabled={status === 'sending'} className="btn btn-primary disabled:opacity-60">
          {step < 2 ? form.next : status === 'sending' ? form.sending : form.submit}
          {step < 2 ? <ArrowRight aria-hidden className="size-4 rtl:-scale-x-100" strokeWidth={1.75} /> : null}
        </button>
      </div>
    </form>
  );
}
