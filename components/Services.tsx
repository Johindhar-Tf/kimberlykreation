import {
  Bookmark,
  CupSoda,
  Shirt,
  FlaskConical,
  Coffee,
  Sticker,
  KeyRound,
  HeartHandshake,
  Mouse,
  Rabbit,
  Sparkles
} from 'lucide-react';

const services = [
  { name: 'Bookmarks', icon: Bookmark },
  { name: 'Glass cups', icon: CupSoda },
  { name: 'Shirts', icon: Shirt },
  { name: 'Tumblers', icon: FlaskConical },
  { name: 'Mugs', icon: Coffee },
  { name: 'Customized stickers', icon: Sticker },
  { name: 'Keychains (photo of choice)', icon: KeyRound },
  { name: 'Rosaries (photo of choice)', icon: HeartHandshake },
  { name: 'Mouse pads', icon: Mouse },
  { name: 'Crewneck / Hoodies', icon: Rabbit },
  { name: 'And many more!', icon: Sparkles }
];

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <div className="mb-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold">Services</p>
        <h2 className="mt-2 text-3xl font-bold text-ink">Crafted for gifts, events, and brands</h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <article key={service.name} className="rounded-2xl border border-amber-100 bg-white/90 p-5 shadow-soft transition hover:-translate-y-0.5">
              <Icon className="h-6 w-6 text-gold" />
              <h3 className="mt-3 text-lg font-semibold text-ink">{service.name}</h3>
              <p className="mt-2 text-sm text-ink/70">Perfect for gifts, events, and small businesses.</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
