import { Activity, BrainCircuit, Gauge, MessagesSquare } from 'lucide-react';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';

const stats = [
  { icon: Gauge, value: '0.4s', label: 'Average response time' },
  { icon: BrainCircuit, value: '97%', label: 'Call resolution without human help' },
  { icon: MessagesSquare, value: '30+', label: 'Languages supported' },
  { icon: Activity, value: '99.99%', label: 'Uptime SLA' },
];

export function ProductDemo() {
  return (
    <Section
      eyebrow="Product demo"
      title="Watch it handle real conversations"
      subtitle="Every metric you care about, including calls, sentiment, resolution rate, and cost per interaction, is one click away."
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-14">
        <Reveal>
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <p className="text-sm font-semibold text-deep">Live dashboard</p>
              <span className="rounded-lg border border-line bg-mist/40 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.12em] text-navy">
                ● Live
              </span>
            </div>
            <div className="grid grid-cols-2 gap-px bg-line">
              {[
                { label: 'Active calls', value: '342' },
                { label: 'Resolved', value: '91%' },
                { label: 'Avg sentiment', value: '8.4 / 10' },
                { label: 'Time saved', value: '41 hrs' },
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
