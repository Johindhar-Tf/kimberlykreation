import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, Cormorant_Garamond } from 'next/font/google';
import './globals.css';

const bodyFont = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-body' });
const displayFont = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display'
});

export const metadata: Metadata = {
  title: "Kimberly's Kreations | Custom Crafts in McAllen, TX",
  description:
    "Where creativity comes to life. Request custom stickers, logos, cups, shirts, hoodies, keychains and more from Kimberly's Kreations.",
  openGraph: {
    title: "Kimberly's Kreations",
    description: 'Custom stickers, logos, cups, shirts and more. Request a quote today.',
    url: 'https://www.facebook.com/kimberly.mua.10',
    siteName: "Kimberly's Kreations",
    locale: 'en_US',
    type: 'website'
  },
  icons: {
    icon: '/favicon.svg'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bodyFont.variable} ${displayFont.variable} bg-cream text-ink antialiased`}>{children}</body>
    </html>
  );
}
