'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { enquiryTypes, targetLevels, type EnquiryIntent } from '@/data/programme';
import {
  ENQUIRY_EVENT,
  buildMailto,
  submitEnquiry,
  validateEnquiry,
  type EnquiryData,
  type EnquiryErrors,
} from '@/lib/enquiry';

type Status = 'idle' | 'submitting' | 'success' | 'error' | 'not-configured';

const initial: EnquiryData = { name: '', email: '', level: '', type: 'demo', message: '', consent: false };

export default function EnquiryForm() {
  const [data, setData] = useState<EnquiryData>(initial);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const nameRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // CTA buttons elsewhere on the page pre-select the enquiry type and move focus here.
  useEffect(() => {
    const onIntent = (event: Event) => {
      const intent = (event as CustomEvent<EnquiryIntent>).detail;
      setData((current) => ({ ...current, type: intent }));
      setStatus((current) => (current === 'success' ? 'idle' : current));
      window.setTimeout(() => nameRef.current?.focus({ preventScroll: true }), 700);
    };
    window.addEventListener(ENQUIRY_EVENT, onIntent);
    return () => window.removeEventListener(ENQUIRY_EVENT, onIntent);
  }, []);

  useEffect(() => {
    if (status === 'success' || status === 'error' || status === 'not-configured') statusRef.current?.focus();
  }, [status]);

  const update = <K extends keyof EnquiryData>(key: K, value: EnquiryData[K]) => {
    setData((current) => ({ ...current, [key]: value }));
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validateEnquiry(data);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      document.getElementById(`enquiry-${firstInvalid}`)?.focus();
      return;
    }
    setStatus('submitting');
    const result = await submitEnquiry(data);
    if (result.status === 'error') setServerMessage(result.message);
    setStatus(result.status);
    if (result.status === 'success') setData(initial);
  };

  const describedBy = (key: keyof EnquiryData) => (errors[key] ? `enquiry-${key}-error` : undefined);

  if (status === 'success') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="flex min-h-[420px] flex-col items-center justify-center text-center focus:outline-none">
        <span className="grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 aria-hidden size={32} />
        </span>
        <h3 className="mt-5 text-2xl font-extrabold text-ink">Thank you – enquiry received</h3>
        <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-muted">
          Our academic team will review your details and contact you by email.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-6 text-sm font-semibold text-royal hover:underline">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby="enquiry-title" className="space-y-5">
      <div>
        <h3 id="enquiry-title" className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
          Send us an enquiry
        </h3>
        <p className="mt-1 text-sm text-muted">Fields marked * are required.</p>
      </div>

      <fieldset>
        <legend className="mb-2 block text-sm font-semibold text-ink">I would like to *</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {enquiryTypes.map((type) => (
            <label
              key={type.value}
              className={`flex cursor-pointer items-center justify-center rounded-xl border px-3 py-2.5 text-center text-[13px] font-semibold transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-royal/20 ${
                data.type === type.value
                  ? 'border-royal bg-lavender-soft text-deep'
                  : 'border-line bg-white text-muted hover:border-lavender'
              }`}
            >
              <input
                type="radio"
                name="type"
                value={type.value}
                checked={data.type === type.value}
                onChange={() => update('type', type.value)}
                className="sr-only"
              />
              {type.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="enquiry-name" className="mb-2 block text-sm font-semibold text-ink">
            Parent / guardian name *
          </label>
          <input
            ref={nameRef}
            id="enquiry-name"
            name="name"
            autoComplete="name"
            value={data.name}
            onChange={(e) => update('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy('name')}
            className="field"
            placeholder="Your full name"
          />
          <FieldError id="enquiry-name-error" message={errors.name} />
        </div>
        <div>
          <label htmlFor="enquiry-email" className="mb-2 block text-sm font-semibold text-ink">
            Email address *
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={data.email}
            onChange={(e) => update('email', e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy('email')}
            className="field"
            placeholder="you@example.com"
          />
          <FieldError id="enquiry-email-error" message={errors.email} />
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-level" className="mb-2 block text-sm font-semibold text-ink">
          Target level *
        </label>
        <select
          id="enquiry-level"
          name="level"
          value={data.level}
          onChange={(e) => update('level', e.target.value)}
          aria-invalid={Boolean(errors.level)}
          aria-describedby={describedBy('level')}
          className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2220%22 height=%2220%22 fill=%22none%22 stroke=%22%236a3cf0%22 stroke-width=%222%22 viewBox=%220 0 24 24%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[position:right_1rem_center] bg-no-repeat pr-11"
        >
          <option value="" disabled>
            Select the level your child is preparing for
          </option>
          {targetLevels.map((level) => (
            <option key={level} value={level}>
              {level}
            </option>
          ))}
        </select>
        <FieldError id="enquiry-level-error" message={errors.level} />
      </div>

      <div>
        <label htmlFor="enquiry-message" className="mb-2 block text-sm font-semibold text-ink">
          Message <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={4}
          value={data.message}
          onChange={(e) => update('message', e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={describedBy('message')}
          className="field resize-y"
          placeholder="Tell us about your child's current level, timeline or any questions."
        />
        <FieldError id="enquiry-message-error" message={errors.message} />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted">
          <input
            id="enquiry-consent"
            type="checkbox"
            checked={data.consent}
            onChange={(e) => update('consent', e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={describedBy('consent')}
            className="mt-0.5 size-5 shrink-0 cursor-pointer rounded accent-royal"
          />
          I agree that Intellia360 may contact me about this enquiry. *
        </label>
        <FieldError id="enquiry-consent-error" message={errors.consent} />
      </div>

      <AnimatePresence>
        {(status === 'error' || status === 'not-configured') && (
          <motion.div
            ref={statusRef}
            tabIndex={-1}
            role="alert"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`rounded-2xl border p-4 text-sm leading-relaxed focus:outline-none ${
              status === 'error' ? 'border-red-200 bg-red-50 text-red-800' : 'border-amber-200 bg-amber-50 text-amber-900'
            }`}
          >
            <p className="flex items-start gap-2 font-semibold">
              <AlertCircle aria-hidden size={18} className="mt-0.5 shrink-0" />
              {status === 'error'
                ? 'Sorry, your enquiry could not be sent.'
                : 'Online enquiries are not connected yet, so your details have not been sent.'}
            </p>
            <p className="mt-1 pl-6">
              {status === 'error' && <>{serverMessage} </>}
              You can email our team directly instead – your details will be pre-filled.
            </p>
            <a
              href={buildMailto(data)}
              className="ml-6 mt-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-deep shadow-sm hover:bg-lavender-soft"
            >
              <Mail aria-hidden size={16} /> Email {siteConfig.contactEmail}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-royal px-6 text-[15px] font-semibold text-white shadow-[0_12px_30px_-10px_rgb(106_60_240/0.7)] transition hover:bg-royal-dark disabled:cursor-wait disabled:opacity-70"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 aria-hidden size={18} className="animate-spin" /> Sending…
          </>
        ) : (
          <>
            Send enquiry <Send aria-hidden size={17} />
          </>
        )}
      </button>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-red-600">
      <AlertCircle aria-hidden size={14} /> {message}
    </p>
  );
}
