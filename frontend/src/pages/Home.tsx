import { Hero } from '../components/home/Hero';
import { TrustedBy } from '../components/home/TrustedBy';
import { FeatureGrid } from '../components/home/FeatureGrid';
import { HowItWorks } from '../components/home/HowItWorks';
import { ProductDemo } from '../components/home/ProductDemo';
import { UseCases } from '../components/home/UseCases';
import { Integrations } from '../components/home/Integrations';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { PricingSection } from '../components/home/PricingSection';
import { FaqSection } from '../components/home/FaqSection';
import { CtaBanner } from '../components/home/CtaBanner';

export function Home() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <FeatureGrid />
      <HowItWorks />
      <ProductDemo />
      <UseCases />
      <Integrations />
      <TestimonialsSection />
      <PricingSection />
      <FaqSection />
      <CtaBanner />
    </>
  );
}