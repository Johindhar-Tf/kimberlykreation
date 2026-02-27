'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const items = [
  {
    q: 'What kind of items do you make?',
    a: 'We create custom stickers, logos, cups, shirts, hoodies, keychains, rosaries, and more personalized items.'
  },
  {
    q: 'How do I request a quote?',
    a: 'Use the Request a Quote form, message on Facebook, or text us at 956-996-7581.'
  },
  {
    q: 'How long does it take?',
    a: 'Turnaround time depends on the item type and quantity. We confirm timeline details when reviewing your request.'
  },
  {
    q: 'Can you make items for events/businesses?',
    a: 'Yes. We can create personalized items for parties, gifts, schools, and business branding.'
  },
  {
    q: 'Do you do custom designs/logos?',
    a: 'Yes. Share your concept, colors, and style preferences and we will discuss design options with you.'
  },
  {
    q: 'What is the best way to contact you?',
    a: 'Facebook message or text are the fastest options. You can also submit the quote form on this site.'
  }
];

export function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-4xl px-4 py-16 md:px-6">
      <div className="mb-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold">FAQ</p>
        <h2 className="mt-2 text-3xl font-bold text-ink">Common questions</h2>
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => {
          const open = openIdx === idx;
          return (
            <article key={item.q} className="rounded-2xl border border-amber-100 bg-white shadow-soft">
              <button
                type="button"
                onClick={() => setOpenIdx(open ? null : idx)}
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                aria-expanded={open}
              >
                <span className="font-semibold text-ink">{item.q}</span>
                <ChevronDown className={`h-4 w-4 text-ink/65 transition ${open ? 'rotate-180' : ''}`} />
              </button>
              {open && <p className="px-5 pb-4 text-sm text-ink/75">{item.a}</p>}
            </article>
          );
        })}
      </div>
    </section>
  );
}
