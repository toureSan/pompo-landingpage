import { CtaFooter } from '@/components/landing/CtaFooter';
import { FamiliesSection } from '@/components/landing/FamiliesSection';
import { FeaturesSection } from '@/components/landing/FeaturesSection';
import { Header } from '@/components/landing/Header';
import { HeroSection } from '@/components/landing/HeroSection';
import { SecuritySection } from '@/components/landing/SecuritySection';

export function LandingPage() {
  return (
    <div className="min-h-screen w-full bg-pompo-cream">
      <Header />
      <main className="w-full">
        <HeroSection />
        <FeaturesSection />
        <FamiliesSection />
        <SecuritySection />
        <CtaFooter />
      </main>
    </div>
  );
}
