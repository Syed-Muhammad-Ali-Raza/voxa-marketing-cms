import { PageHeader } from '../components/marketing/PageHeader';
import { PricingSection } from '../components/home/PricingSection';
import { CtaBanner } from '../components/home/CtaBanner';
import { Section } from '../components/ui/Section';
import { useSeo } from '../hooks/useSeo';

const included = [
  'Official LLM integrations',
  'Phone, web and WhatsApp channels',
  'Call, sentiment and conversion reports',
  'Human handoff with full context',
  'Call recording controls',
  'REST API and webhooks',
];

export function Pricing() {
  useSeo({
    title: 'Pricing Based on Call Volume',
    description:
      'Voxa plans start at 29 dollars per month for 200 call minutes. Every plan includes the full platform, call reports, human handoff, and API access.',
    path: '/pricing',
  });

  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Simple plans, based on the calls you actually take"
        subtitle="Every plan includes the full platform. Start small, move up when your call volume grows, and keep the same setup."
      />
      <PricingSection />
      <Section eyebrow="Included" title="On every plan" className="bg-mist/40">
        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {included.map((item) => (
            <div key={item} className="card px-5 py-4 text-sm text-deep">
              {item}
            </div>
          ))}
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}
