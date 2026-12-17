import { siteConfig } from '@/config/site';
import type { EnquiryIntent } from '@/data/programme';

export const ENQUIRY_EVENT = 'intellia:enquiry';

/** Ask the enquiry form to pre-select an enquiry type and take focus. */
export function requestEnquiry(intent: EnquiryIntent) {
  window.dispatchEvent(new CustomEvent<EnquiryIntent>(ENQUIRY_EVENT, { detail: intent }));
}

export type EnquiryData = {
  name: string;
  email: string;
  level: string;
  type: EnquiryIntent;
  message: string;
  consent: boolean;
};

export type EnquiryErrors = Partial<Record<keyof EnquiryData, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEnquiry(data: EnquiryData): EnquiryErrors {
  const errors: EnquiryErrors = {};
  if (data.name.trim().length < 2) errors.name = 'Please enter your full name.';
  if (!data.email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(data.email.trim())) errors.email = 'Please enter a valid email address.';
  if (!data.level) errors.level = 'Please select the target level.';
  if (data.message.length > 1000) errors.message = 'Please keep your message under 1,000 characters.';
  if (!data.consent) errors.consent = 'Please confirm we may contact you about this enquiry.';
  return errors;
}

export type SubmitResult = { status: 'success' } | { status: 'error'; message: string } | { status: 'not-configured' };

/**
 * Sends the enquiry to NEXT_PUBLIC_ENQUIRY_ENDPOINT as JSON.
 * If no endpoint is configured we say so honestly instead of pretending it was sent.
 */
export async function submitEnquiry(data: EnquiryData): Promise<SubmitResult> {
  if (!siteConfig.enquiryEndpoint) return { status: 'not-configured' };

  try {
    const response = await fetch(siteConfig.enquiryEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...data, source: 'aeis-homepage', submittedAt: new Date().toISOString() }),
    });
    if (!response.ok) return { status: 'error', message: `The server responded with status ${response.status}.` };
    return { status: 'success' };
  } catch {
    return { status: 'error', message: 'We could not reach the enquiry service. Please check your connection.' };
  }
}

export function buildMailto(data: EnquiryData) {
  const subject = `AEIS enquiry – ${data.level || 'Target level not specified'}`;
  const body = [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Target level: ${data.level}`,
    `Enquiry type: ${data.type}`,
    '',
    data.message,
  ].join('\n');
  return `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
