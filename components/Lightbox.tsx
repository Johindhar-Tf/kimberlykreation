'use client';

import { X } from 'lucide-react';
import { useEffect } from 'react';

type LightboxProps = {
  src: string;
  alt: string;
  onClose: () => void;
};

export function Lightbox({ src, alt, onClose }: LightboxProps) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/75 p-4" role="dialog" aria-modal="true" aria-label="Image preview">
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-20 rounded-full bg-white/90 p-2 text-ink transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        aria-label="Close image preview"
      >
        <X className="h-5 w-5" />
      </button>

      <button type="button" className="absolute inset-0 z-0 cursor-default" aria-label="Close" onClick={onClose} />

      <img src={src} alt={alt} className="relative z-10 max-h-[85vh] w-auto max-w-full rounded-2xl object-contain shadow-soft" />
    </div>
  );
}
