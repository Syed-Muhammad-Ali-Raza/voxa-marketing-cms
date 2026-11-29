import { PageHeader } from '../components/marketing/PageHeader';
import { UseCases } from '../components/home/UseCases';
import { HowItWorks } from '../components/home/HowItWorks';
import { CtaBanner } from '../components/home/CtaBanner';

export function Solutions() {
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
