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
      className="bg-zinc-900/30"
    >
      <div className="grid gap-10 md:grid-cols-3">
        {steps.map((step, index) => (
          <Reveal key={step.title} delay={index * 0.1} className="relative">
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-6">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10 text-violet-400">
                  <step.icon size={26} />
                </span>
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-xs font-bold text-white">
                  {index + 1}
                </span>
              </div>
              <h3 className="mb-3 font-display text-xl font-semibold text-white">{step.title}</h3>
              <p className="max-w-sm text-sm leading-relaxed text-zinc-400">{step.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}