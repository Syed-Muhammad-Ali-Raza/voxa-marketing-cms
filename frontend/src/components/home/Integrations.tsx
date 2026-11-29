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
      title="Works with the tools you already use"
      subtitle="Connect your calendar, CRM and helpdesk, or use the API when your stack has its own shape."
      className="bg-paper"
    >
      <Reveal>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3 lg:grid-cols-4">
          {integrations.map((i) => (
            <span
              key={i.name}
              className="flex items-center bg-paper px-5 py-4 font-mono text-xs uppercase tracking-[0.1em] text-navy transition-colors hover:bg-mist/40 hover:text-deep"
            >
              {i.name}
            </span>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
