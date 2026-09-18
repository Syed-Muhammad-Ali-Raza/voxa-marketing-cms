import { Section } from '../ui/Section';
import { Spinner } from '../ui/Spinner';
import { FaqAccordion } from '../faq/FaqAccordion';
import { useFaqs } from '../../hooks/useContent';

export function FaqSection() {
  const { data, isLoading } = useFaqs();

  return (
    <Section
      eyebrow="FAQ"
      title="Frequently asked questions"
      subtitle="Everything you need to know about deploying voice agents with Voxa."
    >
      {isLoading ? <Spinner /> : <FaqAccordion items={data ?? []} />}
    </Section>
  );
}