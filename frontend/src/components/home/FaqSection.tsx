import { Section } from '../ui/Section';
import { Spinner } from '../ui/Spinner';
import { FaqAccordion } from '../faq/FaqAccordion';
import { useFaqs } from '../../hooks/useContent';

export function FaqSection() {
  const { data, isLoading } = useFaqs();

  return (
    <Section
      eyebrow="FAQ"
      title="Questions people ask before they try Voxa"
      subtitle="Here is the short version. If yours is not here, the assistant can answer from our help content, or a person can step in."
    >
      {isLoading ? <Spinner /> : <FaqAccordion items={data ?? []} />}
    </Section>
  );
}
