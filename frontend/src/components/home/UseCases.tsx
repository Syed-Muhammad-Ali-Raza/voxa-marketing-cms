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
      className="bg-paper"
    >
      <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
        {cases.map((c, index) => (
          <Reveal key={c.title} delay={index * 0.07}>
            <Link
              to="/solutions"
              className="group flex h-full flex-col bg-paper p-7 transition-colors duration-300 hover:bg-mist/30"
            >
              <div className="mb-6 flex items-start justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-mist/40 text-navy transition-colors group-hover:border-line-strong">
                  <c.icon size={20} />
                </span>
                <span className="rounded-lg border border-line px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  {c.tag}
                </span>
              </div>
              <h3 className="display text-lg">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.description}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
