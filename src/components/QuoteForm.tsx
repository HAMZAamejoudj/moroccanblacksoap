'use client';

import { useEffect, useId, useState } from 'react';
import { ArrowRight, Check, Mail, MessageCircle } from 'lucide-react';
import type { UI } from '@/content/en/ui';
import { COMPANY } from '@/content/business';

type Status = 'idle' | 'sending' | 'success' | 'error';
type RequestType = keyof UI['form']['types'];

const WEB3FORMS_KEY = 'a2af5bd3-e290-4f0b-87eb-93f9d9bf3a64';

/**
 * Clean, single-step quotation & contact form.
 * Submits directly to Web3Forms so it works reliably on Vercel and static exports.
 */
export default function QuoteForm({
  form,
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
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [v, setV] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    type: form.types[defaultType],
    product: defaultProduct ? products.find((p) => p.slug === defaultProduct)?.name ?? '' : '',
    message: '',
    consent: false,
    botcheck: '',
  });

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const prod = products.find((p) => p.slug === q.get('product'));
    const t = q.get('type') as RequestType | null;
    if (prod || (t && t in form.types)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time URL pre-fill
      setV((s) => ({
        ...s,
        product: prod ? prod.name : s.product,
        type: t && t in form.types ? form.types[t] : s.type,
      }));
    }
  }, [products, form.types]);

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (!v.name.trim()) next.name = form.required;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) next.email = form.invalidEmail;
    if (!v.message.trim()) next.message = form.required;
    if (!v.consent) next.consent = form.required;
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    if (v.botcheck) return;

    setStatus('sending');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[moroccanblacksoap.com] ${v.type} — ${v.company || v.name}`,
          from_name: `${COMPANY.brand} website`,
          replyto: v.email.trim(),
          name: v.name.trim(),
          email: v.email.trim(),
          phone: v.phone.trim() || '-',
          company: v.company.trim() || '-',
          request_type: v.type,
          product: v.product || '-',
          language: lang,
          page: source,
          message: v.message.trim(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (res.ok && data.success) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  const inputClass =
    'mt-1.5 w-full rounded-md border border-[var(--color-line)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus:border-[var(--color-brass)] focus:outline-none';

  if (status === 'success') {
    return (
      <div className="rounded-lg border border-[var(--color-brass)]/40 bg-[var(--color-surface)] p-8 text-center">
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-[var(--color-brass)] text-[var(--color-on-brass)]">
          <Check className="size-6" />
        </div>
        <h3 className="text-xl font-semibold text-[var(--color-ink)]">{form.successTitle}</h3>
        <p className="mt-2 text-sm text-[var(--color-muted)]">{form.successText}</p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setV((s) => ({ ...s, message: '' }));
          }}
          className="mt-6 rounded-full border border-[var(--color-line)] px-5 py-2 text-sm font-medium text-[var(--color-ink)] hover:border-[var(--color-brass)]"
        >
          {form.submit}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-8">
      <input
        type="checkbox"
        name="botcheck"
        checked={Boolean(v.botcheck)}
        onChange={(e) => setV((s) => ({ ...s, botcheck: e.target.checked ? '1' : '' }))}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="block text-sm font-medium text-[var(--color-ink)]">
            {form.name} *
          </label>
          <input
            id={`${id}-name`}
            type="text"
            required
            value={v.name}
            onChange={(e) => setV((s) => ({ ...s, name: e.target.value }))}
            className={inputClass}
          />
          {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor={`${id}-email`} className="block text-sm font-medium text-[var(--color-ink)]">
            {form.email} *
          </label>
          <input
            id={`${id}-email`}
            type="email"
            required
            value={v.email}
            onChange={(e) => setV((s) => ({ ...s, email: e.target.value }))}
            className={inputClass}
          />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-phone`} className="block text-sm font-medium text-[var(--color-ink)]">
            {form.phone}
          </label>
          <input
            id={`${id}-phone`}
            type="tel"
            value={v.phone}
            onChange={(e) => setV((s) => ({ ...s, phone: e.target.value }))}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`${id}-company`} className="block text-sm font-medium text-[var(--color-ink)]">
            {form.company}
          </label>
          <input
            id={`${id}-company`}
            type="text"
            value={v.company}
            onChange={(e) => setV((s) => ({ ...s, company: e.target.value }))}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-type`} className="block text-sm font-medium text-[var(--color-ink)]">
            {form.inquiryType}
          </label>
          <select
            id={`${id}-type`}
            value={v.type}
            onChange={(e) => setV((s) => ({ ...s, type: e.target.value }))}
            className={inputClass}
          >
            {Object.values(form.types).map((label) => (
              <option key={label} value={label}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${id}-product`} className="block text-sm font-medium text-[var(--color-ink)]">
            {form.productsLabel}
          </label>
          <select
            id={`${id}-product`}
            value={v.product}
            onChange={(e) => setV((s) => ({ ...s, product: e.target.value }))}
            className={inputClass}
          >
            <option value="">{form.productAny}</option>
            {products.map((p) => (
              <option key={p.slug} value={p.name}>
                {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${id}-message`} className="block text-sm font-medium text-[var(--color-ink)]">
          {form.message} *
        </label>
        <textarea
          id={`${id}-message`}
          rows={4}
          required
          value={v.message}
          onChange={(e) => setV((s) => ({ ...s, message: e.target.value }))}
          className={inputClass}
        />
        {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-[var(--color-muted)] cursor-pointer">
          <input
            type="checkbox"
            checked={v.consent}
            onChange={(e) => setV((s) => ({ ...s, consent: e.target.checked }))}
            className="mt-1 size-4 accent-[var(--color-brass)]"
          />
          <span>{form.consent} *</span>
        </label>
        {errors.consent && <p className="mt-1 text-xs text-red-400">{errors.consent}</p>}
      </div>

      {status === 'error' && (
        <div className="rounded-md border border-[var(--color-line)] bg-[var(--color-bg)] p-4 space-y-3">
          <p className="text-sm font-medium text-[var(--color-ink)]">{form.errorTitle}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(v.type)}&body=${encodeURIComponent(v.message)}`}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] px-4 py-2 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-brass)]"
            >
              <Mail className="size-3.5" />
              Email
            </a>
            <a
              href={COMPANY.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] px-4 py-2 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-brass)]"
            >
              <MessageCircle className="size-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[var(--color-brass)] px-7 py-3 text-sm font-semibold text-[var(--color-on-brass)] transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer"
      >
        <span>{status === 'sending' ? form.sending : form.submit}</span>
        <ArrowRight className="size-4" />
      </button>
    </form>
  );
}
