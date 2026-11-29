import { PageHeader } from '../components/marketing/PageHeader';
import { Section } from '../components/ui/Section';
import { Spinner } from '../components/ui/Spinner';
import { FaqAccordion } from '../components/faq/FaqAccordion';
import { CtaBanner } from '../components/home/CtaBanner';
import { useFaqs } from '../hooks/useContent';
import { useSeo } from '../hooks/useSeo';

export function Faq() {
  const { data, isLoading } = useFaqs();

  useSeo({
    title: 'Frequently Asked Questions',
    description:
      'Get straight answers about Voxa pricing, setup time, supported channels, human handoff, customer data, and whether you need engineers.',
    path: '/faq',
    structuredData: data?.length
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: data.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
          })),
        }
      : undefined,
  });

  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Straight answers, no phone menu"
        subtitle="Pricing, setup, handoff, security. If something is still unclear, ask the assistant or send us a note."
      />
      <Section className="bg-mist/40">
        {isLoading ? <Spinner /> : <FaqAccordion items={data ?? []} />}
      </Section>
      <CtaBanner />
    </>
  );
}
