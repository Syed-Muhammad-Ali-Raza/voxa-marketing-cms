import { PageHeader } from '../components/marketing/PageHeader';
import { Section } from '../components/ui/Section';
import { Spinner } from '../components/ui/Spinner';
import { FaqAccordion } from '../components/faq/FaqAccordion';
import { CtaBanner } from '../components/home/CtaBanner';
import { useFaqs } from '../hooks/useContent';

export function Faq() {
  const { data, isLoading } = useFaqs();

  return (
    <>
      <PageHeader
        eyebrow="FAQ"
        title="Answers, before you even ask"
        subtitle="Can't find what you're looking for? Reach out, and a real person answers."
      />
      <Section className="bg-mist/40">
        {isLoading ? <Spinner /> : <FaqAccordion items={data ?? []} />}
      </Section>
      <CtaBanner />
    </>
  );
}