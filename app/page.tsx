import { LenisProvider } from '@/app/providers/LenisProvider';
import { Navigation } from '@/app/components/Navigation';
import { Hero } from '@/app/components/Hero';
import { Features } from '@/app/components/Features';
import { HowItWorks } from '@/app/components/HowItWorks';
import { Community } from '@/app/components/Community';
import { FAQ } from '@/app/components/FAQ';
import { Footer } from '@/app/components/Footer';

export default function Home() {
  return (
    <LenisProvider>
      <div className="relative w-full bg-background text-foreground overflow-hidden">
        <Navigation />
        <Hero />
        <Features />
        <HowItWorks />
        <Community />
        <FAQ />
        <Footer />
      </div>
    </LenisProvider>
  );
}
