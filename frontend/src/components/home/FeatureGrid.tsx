import type { Feature } from '../../types';
import { Icon } from '../ui/Icon';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { Spinner } from '../ui/Spinner';
import { useFeatures } from '../../hooks/useContent';

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  return (
    <Reveal
      delay={index * 0.06}
      className="group flex h-full flex-col bg-paper p-7 transition-colors duration-300 hover:bg-mist/30"
    >
      <div className="mb-6 flex items-start justify-between gap-4">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-mist/40 text-navy transition-colors group-hover:border-line-strong">
          <Icon name={feature.icon} size={20} />
        </span>
        <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <h3 className="display text-lg">{feature.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{feature.description}</p>
    </Reveal>
  );
}

export function FeatureGrid() {
  const { data, isLoading } = useFeatures();

  return (
    <Section
      id="features"
      eyebrow="Features"
      title="Everything your phone should have handled already"
      subtitle="Voxa combines the latest LLMs with a battle-tested telephony layer, so your AI agent sounds natural and gets things done."
    >
      {isLoading ? (
        <Spinner />
      ) : (
        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {(data ?? []).map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>
      )}
    </Section>
  );
}
