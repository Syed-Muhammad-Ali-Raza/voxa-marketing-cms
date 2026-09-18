import { PageHeader } from '../components/marketing/PageHeader';
import { FeatureGrid } from '../components/home/FeatureGrid';
import { CtaBanner } from '../components/home/CtaBanner';
import { Section } from '../components/ui/Section';

const comparison = [
  { capability: 'Human-sounding voice', human: '✔', voxa: '✔' },
  { capability: '24/7 availability', human: '✕', voxa: '✔' },
  { capability: 'No wait times', human: '✕', voxa: '✔' },
  { capability: 'Consistent brand tone', human: '~', voxa: '✔' },
  { capability: 'Scales with call volume', human: '✕', voxa: '✔' },
  { capability: 'Cost per call', human: 'High', voxa: '~90% lower' },
];

export function Features() {
  return (
    <>
      <PageHeader
        eyebrow="Features"
        title="Capabilities that sound, well… human"
        subtitle="We obsess over the details of great phone conversations so your customers never notice they're talking to an AI."
      />
      <FeatureGrid />
      <Section eyebrow="Comparison" title="Voxa vs. a traditional phone team" className="bg-zinc-900/30">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.04]">
                <th className="px-6 py-4 font-medium text-zinc-300">Capability</th>
                <th className="px-6 py-4 text-center font-medium text-zinc-500">Human team</th>
                <th className="px-6 py-4 text-center font-medium text-violet-400">Voxa</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.capability} className="border-b border-white/5 last:border-0">
                  <td className="px-6 py-4 text-zinc-300">{row.capability}</td>
                  <td className="px-6 py-4 text-center text-zinc-500">{row.human}</td>
                  <td className="px-6 py-4 text-center font-semibold text-emerald-400">{row.voxa}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <CtaBanner />
    </>
  );
}