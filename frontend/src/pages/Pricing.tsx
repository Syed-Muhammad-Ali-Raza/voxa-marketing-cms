import { PageHeader } from '../components/marketing/PageHeader';
import { PricingSection } from '../components/home/PricingSection';
import { CtaBanner } from '../components/home/CtaBanner';
import { Section } from '../components/ui/Section';

const included = ['Official LLM integrations', 'Web + WhatsApp channels', 'Call analytics dashboard', 'Human handoff', 'Compliance-ready recording', 'REST API access'];

export function Pricing() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Pay for calls, not complexity"
        subtitle="Every plan includes the full platform. Your volume determines the price — nothing is locked behind 'Enterprise'."
      />
      <PricingSection />
      <Section eyebrow="Included" title="On every plan" className="bg-zinc-900/30">
        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {included.map((item) => (
            <div key={item} className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-zinc-300">
              {item}
            </div>
          ))}
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}