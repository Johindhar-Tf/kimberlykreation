import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { buildCustomerConfirmationHtml, buildOwnerEmailHtml } from '@/lib/emailTemplates';
import { validateInquiry } from '@/lib/validators';

// Best-effort in-memory limit. In serverless, this may reset between instances.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

type Bucket = {
  count: number;
  expiresAt: number;
};

declare global {
  // eslint-disable-next-line no-var
  var __kk_rate_limit: Map<string, Bucket> | undefined;
}

const rateLimitMap = globalThis.__kk_rate_limit ?? new Map<string, Bucket>();
if (!globalThis.__kk_rate_limit) {
  globalThis.__kk_rate_limit = rateLimitMap;
}

function getClientIp(request: NextRequest): string {
  const xff = request.headers.get('x-forwarded-for');
  if (xff) return xff.split(',')[0].trim();
  return request.headers.get('x-real-ip') ?? 'unknown';
}

function isRateLimited(key: string, now: number): boolean {
  const bucket = rateLimitMap.get(key);

  if (!bucket || now > bucket.expiresAt) {
    rateLimitMap.set(key, { count: 1, expiresAt: now + WINDOW_MS });
    return false;
  }

  if (bucket.count >= MAX_REQUESTS) {
    return true;
  }

  bucket.count += 1;
  rateLimitMap.set(key, bucket);
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const { data, errors } = validateInquiry(payload);

    // Honeypot: pretend success when bot fills hidden field.
    if (typeof payload?.company === 'string' && payload.company.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    if (errors.length || !data) {
      return NextResponse.json({ ok: false, error: errors[0] ?? 'Invalid request.' }, { status: 400 });
    }

    const ip = getClientIp(request);
    if (isRateLimited(ip, Date.now())) {
      return NextResponse.json({ ok: false, error: 'Too many requests. Please try again later.' }, { status: 429 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.ORDER_TO_EMAIL;
    const fromEmail = process.env.ORDER_FROM_EMAIL;

    if (!apiKey || !toEmail || !fromEmail) {
      console.error('Missing required email env vars.');
      return NextResponse.json({ ok: false, error: 'Server email is not configured.' }, { status: 500 });
    }

    const resend = new Resend(apiKey);
    const timestamp = new Date().toISOString();

    await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      subject: `New Quote Request — Kimberly’s Kreations — ${data.fullName}`,
      html: buildOwnerEmailHtml(data, timestamp),
      replyTo: data.email || undefined
    });

    if (data.email) {
      await resend.emails.send({
        from: fromEmail,
        to: [data.email],
        subject: 'We received your request — Kimberly’s Kreations',
        html: buildCustomerConfirmationHtml(data.fullName)
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json({ ok: false, error: 'Failed to send your request. Please try again.' }, { status: 500 });
  }
}
