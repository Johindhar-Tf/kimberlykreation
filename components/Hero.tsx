import { MapPin, MessageCircle, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-16 pt-14 md:px-6 md:pt-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(244,217,233,0.6),transparent_45%),radial-gradient(circle_at_bottom_left,_rgba(184,139,74,0.2),transparent_40%)]" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2">
        <div className="animate-fade-up">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gold">
            <Sparkles className="h-4 w-4" /> Custom handmade vibes
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-ink md:text-5xl">Kimberly&apos;s Kreations</h1>
          <p className="mt-4 max-w-xl text-lg text-ink/80">
            Where creativity comes to life <span aria-hidden>💕</span> Custom stickers, logos, cups, shirts &amp; more.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#contact" className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:brightness-110">
              Request a Quote
            </a>
            <a
              href="https://www.facebook.com/kimberly.mua.10"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-gold/35 bg-white px-5 py-3 text-sm font-semibold text-ink transition hover:border-gold"
            >
              Message on Facebook
            </a>
            <a href="tel:+19569967581" className="text-sm font-semibold text-plum underline-offset-4 hover:underline">
              Text: 956-996-7581
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-2 text-xs font-semibold text-ink/80">
            <span className="rounded-full bg-white px-3 py-1 shadow-soft">Custom • Personalized</span>
            <span className="rounded-full bg-white px-3 py-1 shadow-soft">Made to order</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 shadow-soft">
              <MapPin className="h-3.5 w-3.5" /> McAllen, TX
            </span>
          </div>
        </div>

        <div className="relative animate-fade-up [animation-delay:130ms]">
          <div className="overflow-hidden rounded-3xl border border-white/60 bg-gradient-to-br from-white to-beige p-2 shadow-soft">
            <div
              className="aspect-[4/5] rounded-2xl bg-cover bg-center"
              style={{
                backgroundImage:
                  "linear-gradient(160deg, rgba(247,239,226,0.95), rgba(244,217,233,0.7), rgba(184,139,74,0.25)), url('/hero.jpg')"
              }}
              role="img"
              aria-label="Custom handmade creations preview"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 rounded-2xl border border-gold/20 bg-white px-4 py-2 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-wide text-gold">Primary Contact</p>
            <p className="inline-flex items-center gap-1 text-sm font-medium text-ink">
              <MessageCircle className="h-4 w-4" /> Salinas Kimberly
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
