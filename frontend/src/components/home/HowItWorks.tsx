import { Bot, Handshake, Workflow } from 'lucide-react';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';

const steps = [
  {
    icon: Workflow,
    title: 'Build your agent',
    description: 'Describe your business in plain English. Voxa generates the agent, its knowledge base and its conversation flow for you.',
  },
  {
    icon: Bot,
    title: 'Train it on your business',
    description: 'Upload FAQs, connect your calendar and CRM, and define handoff rules. Fine-tune the tone until it sounds exactly like you.',
  },
  {
    icon: Handshake,
    title: 'Go live in minutes',
    description: 'Get a phone number, embed a web widget or add a WhatsApp channel. Your agent starts taking calls immediately.',
  },
];

export function HowItWorks() {
  return (
    <Section
      eyebrow="How it works"
      title="Live in three steps"
      subtitle="No engineers, no months of implementation. Most customers are handling real calls the same day they sign up."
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
