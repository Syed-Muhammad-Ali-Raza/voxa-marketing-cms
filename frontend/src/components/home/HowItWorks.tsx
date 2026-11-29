import { Bot, Handshake, Workflow } from 'lucide-react';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';

const steps = [
  {
    icon: Workflow,
    title: 'Tell us about your business',
    description: 'Answer a few questions about your customers and the calls you want handled. Voxa builds the first version of the agent and its knowledge base.',
  },
  {
    icon: Bot,
    title: 'Make it sound like you',
    description: 'Add your FAQs, opening hours, calendar and CRM fields. Adjust the greeting and pace until the agent feels right for your team.',
  },
  {
    icon: Handshake,
    title: 'Put it on the phone',
    description: 'Connect a number, add the web widget or switch on WhatsApp. Watch the first calls in the dashboard and step in whenever you want.',
  },
];

export function HowItWorks() {
  return (
    <Section
      eyebrow="How it works"
      title="From signup to real calls in three steps"
      subtitle="No implementation project and no engineering ticket. You bring the business details. Voxa turns them into an agent your team can shape."
      className="bg-mist/40"
    >
      <div className="grid gap-8 border-t border-line pt-10 md:grid-cols-3 md:gap-0">
        {steps.map((step, index) => (
          <Reveal
            key={step.title}
            delay={index * 0.1}
            className="md:border-l md:border-line md:pl-8 md:first:border-l-0 md:first:pl-0"
          >
            <div className="flex flex-col">
              <div className="mb-6 flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-line bg-paper text-navy">
                  <step.icon size={22} />
                </span>
                <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <h3 className="display text-lg">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
