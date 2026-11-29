import { PageHeader } from '../components/marketing/PageHeader';
import { UseCases } from '../components/home/UseCases';
import { HowItWorks } from '../components/home/HowItWorks';
import { CtaBanner } from '../components/home/CtaBanner';
import { useSeo } from '../hooks/useSeo';

export function Solutions() {
  useSeo({
    title: 'Voice AI Solutions for Support, Sales, and Bookings',
    description:
      'Put Voxa to work on the calls that pile up: order questions, appointment booking, routine support, and patient intake. Start with one workflow and add more later.',
    path: '/solutions',
  });

  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title="Put voice AI to work where calls pile up"
        subtitle="Start with one repeatable workflow. Once it is working, add another. Voxa keeps the same voice and the same handoff rules across all of them."
      />
      <UseCases />
      <div className="border-t border-line" aria-hidden="true" />
      <HowItWorks />
      <CtaBanner />
    </>
  );
}
