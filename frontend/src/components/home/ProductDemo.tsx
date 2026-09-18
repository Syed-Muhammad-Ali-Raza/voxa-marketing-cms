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
      subtitle="Every metric you care about — calls, sentiment, resolution rate and cost per interaction — is one click away."
    >
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <Reveal>
          <div className="relative rounded-2xl border border-white/10 bg-zinc-900/70 p-6 shadow-2xl shadow-violet-950/30">
            <div className="mb-4 flex items-center justify-between border-b border-white/5 pb-4">
              <p className="text-sm font-semibold text-white">Live dashboard</p>
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                ● Live
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Active calls', value: '342' },
                { label: 'Resolved', value: '91%' },
                { label: 'Avg sentiment', value: '8.4 / 10' },
                { label: 'Time saved', value: '41 hrs' },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                  <p className="text-2xl font-bold text-white">{s.value}</p>
                  <p className="mt-1 text-xs text-zinc-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid gap-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 0.07}>
              <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400">
                  <stat.icon size={20} />
                </span>
                <div>
                  <p className="text-xl font-bold text-white">{stat.value}</p>
                  <p className="text-xs text-zinc-500">{stat.label}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}