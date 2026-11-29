import { CalendarCheck, HeartPulse, LifeBuoy, ShoppingBag } from 'lucide-react';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { Link } from 'react-router-dom';

const cases = [
  {
    icon: ShoppingBag,
    title: 'E-commerce',
    description: 'Answer "where is my order?", process returns, and follow up on carts while the shopper is still on the line.',
    tag: 'Retail & D2C',
  },
  {
    icon: CalendarCheck,
    title: 'Appointments',
    description: 'Book, move and confirm visits for clinics, salons and service teams without putting callers through a menu.',
    tag: 'Healthcare & Services',
  },
  {
    icon: LifeBuoy,
    title: 'Customer support',
    description: 'Handle the repeat questions first, then pass the tricky ones to a person with the full conversation attached.',
    tag: 'Support teams',
  },
  {
    icon: HeartPulse,
    title: 'Patient intake',
    description: 'Collect the basics before the call reaches your team, confirm the next appointment and keep the line moving.',
    tag: 'Clinical operations',
  },
];

export function UseCases() {
  return (
    <Section
      eyebrow="Use cases"
      title="Where teams put Voxa to work"
      subtitle="Start with the calls that eat up the day: order questions, bookings, routine support and intake."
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
