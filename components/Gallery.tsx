'use client';

import { useMemo, useState } from 'react';
import { Lightbox } from '@/components/Lightbox';

const galleryImages = ['/gallery/1.jpg', '/gallery/2.jpg', '/gallery/3.jpg', '/gallery/4.jpg', '/gallery/5.jpg', '/gallery/6.jpg'];

export function Gallery() {
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const [selected, setSelected] = useState<string | null>(null);

  const availableImages = useMemo(() => galleryImages.filter((src) => !failed[src]), [failed]);
  const noImages = availableImages.length === 0;

  return (
    <section id="gallery" className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <div className="mb-8 flex items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">Gallery</p>
          <h2 className="mt-2 text-3xl font-bold text-ink">Recent custom creations</h2>
        </div>
      </div>

      {!noImages && (
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {availableImages.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => setSelected(src)}
              className="group mb-4 block w-full overflow-hidden rounded-2xl border border-amber-100 bg-white text-left shadow-soft"
            >
              <img
                src={src}
                alt={`Kimberly's Kreations gallery item ${index + 1}`}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                onError={() => setFailed((prev) => ({ ...prev, [src]: true }))}
              />
            </button>
          ))}
        </div>
      )}

      {noImages && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="aspect-[4/5] rounded-2xl border border-dashed border-gold/35 bg-gradient-to-br from-white to-beige p-4 shadow-soft"
            >
              <p className="text-sm font-semibold text-ink">Gallery image placeholder</p>
              <p className="mt-1 text-xs text-ink/70">Replace with your own custom work in `/public/gallery`.</p>
            </div>
          ))}
          <div className="sm:col-span-2 lg:col-span-3">
            <a
              href="https://www.facebook.com/kimberly.mua.10"
              target="_blank"
              rel="noreferrer"
              className="inline-flex rounded-full bg-gold px-5 py-3 text-sm font-semibold text-white"
            >
              View Gallery on Facebook
            </a>
          </div>
        </div>
      )}

      {selected && <Lightbox src={selected} alt="Selected gallery item" onClose={() => setSelected(null)} />}
    </section>
  );
}
