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
      className="group rounded-2xl border border-white/5 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:bg-white/[0.05]"
    >
      <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 text-violet-400 transition-colors group-hover:from-violet-500 group-hover:to-indigo-500 group-hover:text-white">
        <Icon name={feature.icon} size={22} />
      </span>
      <h3 className="mb-2 font-display text-lg font-semibold text-white">{feature.title}</h3>
      <p className="text-sm leading-relaxed text-zinc-400">{feature.description}</p>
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
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(data ?? []).map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>
      )}
    </Section>
  );
}