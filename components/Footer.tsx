export function Footer() {
  return (
    <footer className="border-t border-amber-100 bg-white/80">
      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 md:grid-cols-3 md:px-6">
        <div>
          <h3 className="text-lg font-bold text-ink">Kimberly&apos;s Kreations</h3>
          <p className="mt-2 text-sm text-ink/75">McAllen, TX</p>
          <a href="tel:+19569967581" className="mt-1 block text-sm font-medium text-gold">
            Text: 956-996-7581
          </a>
          <a
            href="https://www.facebook.com/kimberly.mua.10"
            target="_blank"
            rel="noreferrer"
            className="mt-1 block text-sm font-medium text-gold"
          >
            Facebook Page
          </a>
        </div>

        <div>
          <h4 className="font-semibold text-ink">Quick links</h4>
          <div className="mt-2 space-y-1 text-sm text-ink/75">
            <a href="#services" className="block hover:text-ink">
              Services
            </a>
            <a href="#gallery" className="block hover:text-ink">
              Gallery
            </a>
            <a href="#contact" className="block hover:text-ink">
              Request a Quote
            </a>
            <a href="/privacy" className="block hover:text-ink">
              Privacy
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-ink">Inquiries only</h4>
          <p className="mt-2 text-sm text-ink/75">This site is for inquiries only.</p>
        </div>
      </div>
    </footer>
  );
}
