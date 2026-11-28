import { Globe2, HeartHandshake, Rocket, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/marketing/PageHeader';
import { CtaBanner } from '../components/home/CtaBanner';
import { Section } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';

const values = [
  {
    icon: Rocket,
    title: 'Ship fast',
    description: 'We believe great products ship in days, not years. Every feature at Voxa should be live within a sprint.',
  },
  {
    icon: HeartHandshake,
    title: 'Humans first',
    description: 'Automation isn\u2019t about replacing people. It\u2019s about freeing them for the moments that matter.',
  },
  {
    icon: ShieldCheck,
    title: 'Radical trust',
    description: 'Your data is yours. We guard customer conversations like our own and are audited to prove it.',
  },
  {
    icon: Globe2,
    title: 'Every language',
    description: 'Great service has no borders. We build agents that speak the way your customers do.',
  },
];

const stats = [
  { value: '3,000+', label: 'Active businesses' },
  { value: '12M+', label: 'Calls handled' },
  { value: '96%', label: 'Customer satisfaction' },
  { value: '40', label: 'Countries served' },
];

export function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="The phone is the last great customer experience — we're fixing it"
        subtitle="Voxa was founded in 2024 by a team of voice, ML and call-center refugees who were tired of bad phone menus."
      />

      <Section eyebrow="Why we exist" title="Missed calls are lost revenue, everywhere">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="text-lg leading-relaxed text-muted">
              Every business that relies on the phone loses customers daily — to voicemail, to hold music, to
              confusing IVR trees. Meanwhile the technology to talk to machines naturally has arrived.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              We built Voxa so any business — two people or two thousand — can deploy an agent that answers like
              the best person on their team, every single time.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="card p-6 text-center">
                  <p className="border-b border-line pb-3 font-mono text-3xl font-semibold tracking-[-0.04em] text-navy">
                    {s.value}
                  </p>
                  <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      <Section eyebrow="Values" title="What we stand for" className="bg-mist/40">
        <div className="grid gap-6 sm:grid-cols-2">
          {values.map((v, index) => (
            <Reveal key={v.title} delay={index * 0.07}>
              <div className="card h-full p-7">
                <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-mist/40 text-navy">
                  <v.icon size={20} />
                </span>
                <h3 className="display mb-2 text-lg">{v.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{v.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
