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
      <Section eyebrow="Comparison" title="Voxa vs. a traditional phone team" className="bg-mist/40">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-line-strong bg-paper">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line-strong bg-mist/40">
                <th className="px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted">Capability</th>
                <th className="border-l border-line px-6 py-4 text-center font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted">Human team</th>
                <th className="border-l border-line px-6 py-4 text-center font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-navy">Voxa</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.capability} className="border-b border-line last:border-0">
                  <td className="px-6 py-4 text-deep">{row.capability}</td>
                  <td className="border-l border-line px-6 py-4 text-center font-mono text-muted">{row.human}</td>
                  <td className="border-l border-line bg-mist/40 px-6 py-4 text-center font-mono font-semibold text-navy">{row.voxa}</td>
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
