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
          'relative flex h-full flex-col p-7',
          plan.popular ? 'bg-mist/40' : 'bg-paper',
        )}
      >
        {plan.popular && (
          <>
            <span className="absolute inset-x-0 top-0 h-1 bg-navy" />
            <span className="absolute right-6 top-5 rounded-lg bg-navy px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-paper">
              Most popular
            </span>
          </>
        )}
        <div className="min-h-28 border-b border-line pb-6 pt-2">
          <h3 className={cn('display text-lg', plan.popular && 'pr-24')}>{plan.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{plan.description}</p>
        </div>
        <div className="flex items-baseline gap-1.5 border-b border-line py-6">
          <span className={cn('display text-4xl', plan.popular ? 'text-navy' : 'text-deep')}>
            ${plan.price}
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">/ {plan.period}</span>
        </div>
        <ul className="flex-1 space-y-3 py-6">
          {(plan.features as string[]).map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-sm text-muted">
              <Check size={16} className="mt-0.5 shrink-0 text-navy" />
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
      title="Pricing that follows your call volume"
      subtitle="Start with the plan that fits today. Move up when your agent starts taking more calls. The same core platform comes with every plan."
      className="bg-mist/40"
    >
      {isLoading ? (
        <Spinner />
      ) : (
        <div className="mx-auto mt-4 grid max-w-5xl gap-px overflow-hidden rounded-xl border border-line bg-line lg:grid-cols-3 lg:items-stretch">
          {(data ?? []).map((plan, index) => (
            <PlanCard key={plan.id} plan={plan} index={index} />
          ))}
        </div>
      )}
    </Section>
  );
}
