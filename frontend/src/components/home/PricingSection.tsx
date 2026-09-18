import { Check } from 'lucide-react';
import type { PricingPlan } from '../../types';
import { Button } from '../ui/Button';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { Spinner } from '../ui/Spinner';
import { cn } from '../../lib/cn';
import { usePricing } from '../../hooks/useContent';

function PlanCard({ plan, index }: { plan: PricingPlan; index: number }) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <div
        className={cn(
          'relative flex h-full flex-col rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1',
          plan.popular
            ? 'border-violet-500/60 bg-gradient-to-b from-violet-500/15 to-indigo-500/5 shadow-xl shadow-violet-950/40'
            : 'border-white/10 bg-white/[0.03]',
        )}
      >
        {plan.popular && (
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 px-4 py-1 text-xs font-semibold text-white">
            Most popular
          </span>
        )}
        <h3 className="font-display text-lg font-semibold text-white">{plan.name}</h3>
        <p className="mt-1 text-sm text-zinc-400">{plan.description}</p>
        <div className="mt-6 flex items-baseline gap-1">
          <span className="font-display text-4xl font-bold text-white">${plan.price}</span>
          <span className="text-sm text-zinc-500">/ {plan.period}</span>
        </div>
        <ul className="mt-8 mb-8 flex-1 space-y-3">
          {(plan.features as string[]).map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm text-zinc-300">
              <Check size={16} className="mt-0.5 shrink-0 text-violet-400" />
              {feature}
            </li>
          ))}
        </ul>
        <Button
          to="/contact"
          variant={plan.popular ? 'primary' : 'secondary'}
          className="w-full"
          size="md"
        >
          Get started
        </Button>
      </div>
    </Reveal>
  );
}

export function PricingSection() {
  const { data, isLoading } = usePricing();

  return (
    <Section
      id="pricing"
      eyebrow="Pricing"
      title="Simple pricing that scales with you"
      subtitle="Start free, upgrade when your voice volume grows. Every plan includes the same core agent platform."
      className="bg-zinc-900/30"
    >
      {isLoading ? (
        <Spinner />
      ) : (
        <div className="mx-auto grid max-w-5xl gap-8 pt-4 lg:grid-cols-3 lg:items-stretch">
          {(data ?? []).map((plan, index) => (
            <PlanCard key={plan.id} plan={plan} index={index} />
          ))}
        </div>
      )}
    </Section>
  );
}