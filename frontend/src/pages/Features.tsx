import { PageHeader } from '../components/marketing/PageHeader';
import { FeatureGrid } from '../components/home/FeatureGrid';
import { CtaBanner } from '../components/home/CtaBanner';
import { Section } from '../components/ui/Section';
import { useSeo } from '../hooks/useSeo';

const comparison = [
  { capability: 'Picks up on the first ring', human: 'During office hours', voxa: 'Any time' },
  { capability: 'Remembers the last question', human: 'Depends on the agent', voxa: 'Every call' },
  { capability: 'Books and moves appointments', human: 'Manual follow-up', voxa: 'Handled in the call' },
  { capability: 'Answers repeat questions', human: 'Uses up a person', voxa: 'Handled end to end' },
  { capability: 'Escalates with context', human: 'Caller starts over', voxa: 'Full transcript follows' },
  { capability: 'Cost of a busy hour', human: 'High', voxa: 'About 90% lower' },
];

export function Features() {
  useSeo({
    title: 'Voice Agent Features',
    description:
      'See how Voxa handles natural conversations, 24/7 answering, human handoff, phone and WhatsApp channels, analytics, and secure call data.',
    path: '/features',
  });

  return (
    <>
      <PageHeader
        eyebrow="Features"
        title="Built for the calls your team cannot take"
        subtitle="Voxa listens, answers, books the next step, and brings a person in when it matters. No menus for callers to fight through, no dead ends."
      />
      <FeatureGrid />
      <Section eyebrow="Comparison" title="What changes when the phone picks itself up" className="bg-mist/40">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-xl border border-line-strong bg-paper">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-line-strong bg-mist/40">
                <th scope="col" className="px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted">Capability</th>
                <th scope="col" className="border-l border-line px-6 py-4 text-center font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-muted">Human team</th>
                <th scope="col" className="border-l border-line px-6 py-4 text-center font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-navy">Voxa</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.capability} className="border-b border-line last:border-0">
                  <td className="px-6 py-4 text-deep">{row.capability}</td>
                  <td className="border-l border-line px-6 py-4 text-center text-sm text-muted">{row.human}</td>
                  <td className="border-l border-line bg-mist/40 px-6 py-4 text-center text-sm font-medium text-navy">{row.voxa}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-sm leading-relaxed text-muted">
          The goal is not to hide your team. It is to let them spend their day on the calls that need judgment, patience, and a human voice.
        </p>
      </Section>
      <CtaBanner />
    </>
  );
}
