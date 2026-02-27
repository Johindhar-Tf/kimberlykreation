import Link from 'next/link';

export default function ThanksPage() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center px-4 py-16">
      <div className="w-full max-w-xl rounded-3xl border border-amber-100 bg-white p-8 text-center shadow-soft">
        <p className="text-sm font-semibold uppercase tracking-widest text-gold">Request received</p>
        <h1 className="mt-2 text-4xl font-bold text-ink">Thank you!</h1>
        <p className="mt-4 text-ink/75">
          Kimberly&apos;s Kreations received your inquiry and will reach out soon via your preferred contact method.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="rounded-full bg-gold px-5 py-3 text-sm font-semibold text-white">
            Back to Home
          </Link>
          <a
            href="https://www.facebook.com/kimberly.mua.10"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-gold/40 px-5 py-3 text-sm font-semibold text-ink"
          >
            Message on Facebook
          </a>
        </div>
      </div>
    </main>
  );
}
