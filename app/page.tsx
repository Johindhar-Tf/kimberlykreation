import { ContactForm } from '@/components/ContactForm';
import { FAQ } from '@/components/FAQ';
import { Footer } from '@/components/Footer';
import { Gallery } from '@/components/Gallery';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { HowItWorks } from '@/components/HowItWorks';
import { Services } from '@/components/Services';

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <HowItWorks />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
