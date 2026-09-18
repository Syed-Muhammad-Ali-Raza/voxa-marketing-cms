import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';

const integrations = [
  { name: 'Salesforce' },
  { name: 'HubSpot' },
  { name: 'Calendly' },
  { name: 'Slack' },
  { name: 'Zapier' },
  { name: 'Stripe' },
  { name: 'Twilio' },
  { name: 'OpenAI' },
  { name: 'Anthropic' },
  { name: 'Google Calendar' },
  { name: 'Notion' },
  { name: 'Webflow' },
];

export function Integrations() {
  return (
    <Section
      eyebrow="Integrations"
      title="Plays nicely with your stack"
      subtitle="Native integrations and a REST API mean Voxa fits into the tools you already use."
    >
      <Reveal>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {integrations.map((i) => (
            <span
              key={i.name}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-medium text-zinc-300 transition-colors hover:border-violet-500/40 hover:text-white"
            >
              {i.name}
            </span>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}