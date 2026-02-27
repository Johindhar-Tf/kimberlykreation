'use client';

import { Menu, X, Facebook } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

const links = [
  { href: '#services', label: 'Services' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' }
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [showImage, setShowImage] = useState(true);

  return (
    <header className="sticky top-0 z-50 border-b border-amber-100/70 bg-cream/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Link href="#top" className="flex items-center gap-3 font-semibold text-ink">
          {showImage && (
            <Image
              src="/logo.png"
              width={40}
              height={40}
              alt="Kimberly's Kreations logo"
              className="rounded-full border border-gold/30 object-cover"
              onError={() => setShowImage(false)}
            />
          )}
          <span className="text-lg">Kimberly&apos;s Kreations</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-ink/80 transition hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href="#contact"
            className="rounded-full bg-gold px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Request a Quote
          </a>
          <a
            href="https://www.facebook.com/kimberly.mua.10"
            target="_blank"
            rel="noreferrer"
            aria-label="Visit Facebook page"
            className="rounded-full border border-gold/40 p-2 text-gold transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <Facebook className="h-4 w-4" />
          </a>
        </div>

        <button
          type="button"
          className="rounded-full border border-gold/40 p-2 text-ink md:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-amber-100 bg-cream px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-lg px-2 py-1 text-sm font-medium text-ink/85 hover:bg-white"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="rounded-full bg-gold px-4 py-2 text-center text-sm font-semibold text-white">
              Request a Quote
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
