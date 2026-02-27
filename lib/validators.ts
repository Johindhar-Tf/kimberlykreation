export type InquiryPayload = {
  fullName: string;
  phone: string;
  email?: string;
  service: string;
  quantity?: string;
  notes: string;
  preferredContact: 'Facebook' | 'Text' | 'Email';
  consent: boolean;
  company?: string;
};

export const SERVICE_OPTIONS = [
  'Stickers',
  'Logos',
  'Glass cups',
  'Tumblers',
  'Shirts',
  'Hoodies/Crewnecks',
  'Mugs',
  'Keychains',
  'Rosaries',
  'Mouse pads',
  'Bookmarks',
  'Other'
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MAX_LEN = {
  fullName: 100,
  phone: 30,
  email: 120,
  service: 60,
  quantity: 40,
  notes: 2000,
  preferredContact: 20,
  company: 120
};

function sanitizeText(value: unknown, max: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, max);
}

function sanitizeMultiline(value: unknown, max: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\r/g, '').trim().slice(0, max);
}

export function validateInquiry(input: unknown): { data?: InquiryPayload; errors: string[] } {
  const body = (input ?? {}) as Record<string, unknown>;

  const fullName = sanitizeText(body.fullName, MAX_LEN.fullName);
  const phone = sanitizeText(body.phone, MAX_LEN.phone);
  const email = sanitizeText(body.email, MAX_LEN.email);
  const service = sanitizeText(body.service, MAX_LEN.service);
  const quantity = sanitizeText(body.quantity, MAX_LEN.quantity);
  const notes = sanitizeMultiline(body.notes, MAX_LEN.notes);
  const preferredContact = sanitizeText(body.preferredContact, MAX_LEN.preferredContact);
  const company = sanitizeText(body.company, MAX_LEN.company);
  const consent = Boolean(body.consent);

  const errors: string[] = [];

  if (!fullName) errors.push('Full name is required.');
  if (!phone) errors.push('Phone is required.');
  if (!service) errors.push('Requested item is required.');
  if (!notes) errors.push('Notes are required.');
  if (!consent) errors.push('Consent is required.');

  if (email && !EMAIL_RE.test(email)) {
    errors.push('Email format looks invalid.');
  }

  if (!['Facebook', 'Text', 'Email'].includes(preferredContact)) {
    errors.push('Preferred contact method is invalid.');
  }

  if (!(SERVICE_OPTIONS as readonly string[]).includes(service)) {
    errors.push('Requested item is invalid.');
  }

  if (errors.length > 0) {
    return { errors };
  }

  return {
    data: {
      fullName,
      phone,
      email: email || undefined,
      service,
      quantity: quantity || undefined,
      notes,
      preferredContact: preferredContact as InquiryPayload['preferredContact'],
      consent,
      company: company || undefined
    },
    errors: []
  };
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
