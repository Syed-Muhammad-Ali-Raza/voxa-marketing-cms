import { CalendarCheck, HeartPulse, LifeBuoy, ShoppingBag } from 'lucide-react';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { Link } from 'react-router-dom';

const cases = [
  {
    icon: ShoppingBag,
    title: 'E-commerce',
    description: 'Track orders, process returns and recover abandoned carts before the caller hangs up.',
    tag: 'Retail & D2C',
  },
  {
    icon: CalendarCheck,
    title: 'Appointments',
    description: 'Booking, rescheduling and reminders for clinics, salons and service businesses.',
    tag: 'Healthcare & Services',
  },
  {
    icon: LifeBuoy,
    title: 'Customer support',
    description: 'Deflect routine tickets with instant answers while escalating what really matters.',
    tag: 'Support teams',
  },
  {
    icon: HeartPulse,
    title: 'Patient intake',
    description: 'Capture triage information and schedule follow-ups with zero hold time.',
    tag: 'Clinical operations',
  },
];

export function UseCases() {
  return (
    <Section
      eyebrow="Use cases"
      title="Built for real businesses"
      subtitle="Whatever your industry, if your phone rings, Voxa makes it work harder."
      className="bg-zinc-900/30"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        {cases.map((c, index) => (
          <Reveal key={c.title} delay={index * 0.07}>
            <Link
              to="/solutions"
              className="group flex h-full flex-col rounded-2xl border border-white/5 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/40 hover:bg-white/[0.05]"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500/20 to-cyan-500/20 text-fuchsia-400 transition-colors group-hover:from-fuchsia-500 group-hover:to-cyan-500 group-hover:text-white">
                  <c.icon size={22} />
                </span>
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400">{c.tag}</span>
              </div>
              <h3 className="mb-2 font-display text-lg font-semibold text-white">{c.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400">{c.description}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}