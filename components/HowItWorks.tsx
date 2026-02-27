const steps = [
  {
    title: 'Tell us what you want',
    desc: 'Share the product type and your idea so we can understand your vision.'
  },
  {
    title: 'We confirm details and pricing',
    desc: 'We review your request and confirm pricing, timeline, and options with you.'
  },
  {
    title: 'We create your custom order',
    desc: 'Pickup/delivery details shared during confirmation.'
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <div className="mb-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold">How It Works</p>
        <h2 className="mt-2 text-3xl font-bold text-ink">Three simple steps</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <article key={step.title} className="rounded-2xl border border-amber-100 bg-white p-5 shadow-soft">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-blush text-sm font-bold text-ink">{index + 1}</span>
            <h3 className="mt-3 text-lg font-semibold text-ink">{step.title}</h3>
            <p className="mt-2 text-sm text-ink/75">{step.desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
