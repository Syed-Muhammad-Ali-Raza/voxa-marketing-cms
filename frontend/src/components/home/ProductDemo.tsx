import { Activity, BrainCircuit, Gauge, MessagesSquare } from 'lucide-react';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';

const stats = [
  { icon: Gauge, value: '0.4s', label: 'Median first reply' },
  { icon: BrainCircuit, value: '97%', label: 'Calls finished without a handoff' },
  { icon: MessagesSquare, value: '30+', label: 'Languages supported' },
  { icon: Activity, value: '99.99%', label: 'Uptime target' },
];

export function ProductDemo() {
  return (
    <Section
      eyebrow="Product demo"
      title="See what happens after the call comes in"
      subtitle="Follow each call from the first greeting to the next step. You get the transcript, the outcome and the context your team needs if a person takes over."
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-14">
        <Reveal>
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <p className="text-sm font-semibold text-deep">Live dashboard</p>
              <span className="rounded-lg border border-line bg-mist/40 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-navy">
                Live
              </span>
            </div>
            <div className="grid grid-cols-2 gap-px bg-line">
              {[
                { label: 'Active calls', value: '342' },
                { label: 'Resolved', value: '91%' },
                { label: 'Avg sentiment', value: '8.4 / 10' },
                { label: 'Time given back', value: '41 hrs' },
              ].map((s) => (
                <div key={s.label} className="bg-paper p-5">
                  <p className="display text-2xl">{s.value}</p>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="divide-y divide-line border-y border-line">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.07}>
              <div className="flex items-center gap-4 py-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-mist/40 text-navy">
                  <stat.icon size={19} />
                </span>
                <div>
                  <p className="display text-lg">{stat.value}</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">{stat.label}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
