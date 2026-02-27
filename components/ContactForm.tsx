'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { MessageCircle, Phone } from 'lucide-react';
import { SERVICE_OPTIONS } from '@/lib/validators';

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  quantity: string;
  notes: string;
  preferredContact: 'Facebook' | 'Text' | 'Email';
  consent: boolean;
  company: string;
};

const initialState: FormState = {
  fullName: '',
  phone: '',
  email: '',
  service: 'Stickers',
  quantity: '',
  notes: '',
  preferredContact: 'Facebook',
  consent: false,
  company: ''
};

export function ContactForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const json = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !json.ok) {
        throw new Error(json.error || 'Unable to submit right now.');
      }

      setSuccess('Request sent successfully. Redirecting...');
      setForm(initialState);
      window.setTimeout(() => router.push('/thanks'), 900);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <div className="mb-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold">Request a Quote</p>
        <h2 className="mt-2 text-3xl font-bold text-ink">Tell us about your custom project</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-[1fr,1.4fr]">
        <aside className="space-y-4 rounded-2xl border border-amber-100 bg-white p-5 shadow-soft">
          <h3 className="text-lg font-semibold text-ink">Quick contact options</h3>
          <a
            href="https://www.facebook.com/kimberly.mua.10"
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/40 bg-white px-4 py-3 text-sm font-semibold text-ink transition hover:border-gold"
          >
            <MessageCircle className="h-4 w-4 text-gold" /> Message on Facebook
          </a>
          <a
            href="tel:+19569967581"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-4 py-3 text-sm font-semibold text-white"
          >
            <Phone className="h-4 w-4" /> Text Us
          </a>
          <p className="text-sm text-ink/75">Owner: Salinas Kimberly</p>
          <p className="text-sm text-ink/75">McAllen, TX</p>
        </aside>

        <form onSubmit={onSubmit} className="rounded-2xl border border-amber-100 bg-white p-5 shadow-soft">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-medium text-ink">
              Full Name *
              <input
                required
                value={form.fullName}
                onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-amber-200 px-3 py-2 outline-none ring-gold/50 focus:ring"
              />
            </label>

            <label className="text-sm font-medium text-ink">
              Phone *
              <input
                required
                value={form.phone}
                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-amber-200 px-3 py-2 outline-none ring-gold/50 focus:ring"
              />
            </label>

            <label className="text-sm font-medium text-ink sm:col-span-2">
              Email (optional)
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-amber-200 px-3 py-2 outline-none ring-gold/50 focus:ring"
              />
            </label>

            <label className="text-sm font-medium text-ink">
              What are you looking for? *
              <select
                required
                value={form.service}
                onChange={(e) => setForm((prev) => ({ ...prev, service: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-amber-200 px-3 py-2 outline-none ring-gold/50 focus:ring"
              >
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-sm font-medium text-ink">
              Quantity
              <input
                value={form.quantity}
                onChange={(e) => setForm((prev) => ({ ...prev, quantity: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-amber-200 px-3 py-2 outline-none ring-gold/50 focus:ring"
              />
            </label>

            <label className="text-sm font-medium text-ink sm:col-span-2">
              Notes *
              <textarea
                required
                rows={5}
                value={form.notes}
                onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                className="mt-1 w-full rounded-xl border border-amber-200 px-3 py-2 outline-none ring-gold/50 focus:ring"
              />
            </label>

            <label className="text-sm font-medium text-ink sm:col-span-2">
              Preferred contact method *
              <select
                required
                value={form.preferredContact}
                onChange={(e) => setForm((prev) => ({ ...prev, preferredContact: e.target.value as FormState['preferredContact'] }))}
                className="mt-1 w-full rounded-xl border border-amber-200 px-3 py-2 outline-none ring-gold/50 focus:ring"
              >
                <option value="Facebook">Facebook</option>
                <option value="Text">Text</option>
                <option value="Email">Email</option>
              </select>
            </label>

            <label className="hidden" aria-hidden>
              Company
              <input
                value={form.company}
                onChange={(e) => setForm((prev) => ({ ...prev, company: e.target.value }))}
                tabIndex={-1}
                autoComplete="off"
              />
            </label>

            <label className="sm:col-span-2 flex items-start gap-2 text-sm text-ink">
              <input
                type="checkbox"
                required
                checked={form.consent}
                onChange={(e) => setForm((prev) => ({ ...prev, consent: e.target.checked }))}
                className="mt-1"
              />
              I agree to be contacted about my request.
            </label>
          </div>

          {error && <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          {success && <p className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{success}</p>}

          <button
            disabled={loading}
            type="submit"
            className="mt-5 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-65"
          >
            {loading ? 'Sending...' : 'Submit Request'}
          </button>
        </form>
      </div>
    </section>
  );
}
