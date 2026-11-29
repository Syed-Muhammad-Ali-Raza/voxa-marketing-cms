import { Globe2, HeartHandshake, Rocket, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/marketing/PageHeader';
import { CtaBanner } from '../components/home/CtaBanner';
import { Section } from '../components/ui/Section';
import { Reveal } from '../components/ui/Reveal';
import { useSeo } from '../hooks/useSeo';

const values = [
  {
    icon: Rocket,
    title: 'Ship fast',
    description: 'A useful change should not wait two quarters. We would rather put it in front of customers this week than debate it for a month.',
  },
  {
    icon: HeartHandshake,
    title: 'Humans first',
    description: 'The best calls still need people. We automate the repeat work so your team has time for the conversations that build trust.',
  },
  {
    icon: ShieldCheck,
    title: 'Take trust seriously',
    description: 'Call recordings and transcripts are sensitive. We limit access, keep clear audit trails, and treat every conversation like our own.',
  },
  {
    icon: Globe2,
    title: 'Meet callers where they are',
    description: 'Customers do not all speak the same language. Your agent should sound at home in the language they choose.',
  },
];

const stats = [
  { value: '3,000+', label: 'Active businesses' },
  { value: '12M+', label: 'Calls answered' },
  { value: '96%', label: 'Customer satisfaction' },
  { value: '40', label: 'Countries served' },
];

export function About() {
  useSeo({
    title: 'About Voxa',
    description:
      'Voxa started in 2024 to fix missed calls and long hold times. Learn why we build voice agents that handle repeat work and leave the important calls to people.',
    path: '/about',
  });

  return (
    <>
      <PageHeader
        eyebrow="About"
        title="The phone should not be the worst part of your day"
        subtitle="Voxa started in 2024 with a small team who had spent too long listening to hold music and watching good calls go unanswered."
      />

      <Section eyebrow="Why we exist" title="Missed calls cost more than a voicemail">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="text-lg leading-relaxed text-muted">
              Every business that lives on the phone knows the feeling. The line rings while the team is in a meeting, a caller gets voicemail, and the lead is gone by morning.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              We built Voxa to catch those moments. It answers clearly, handles the simple work, and brings your team in only when a person is the right choice.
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

      <Section eyebrow="Values" title="How we make decisions" className="bg-mist/40">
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
