import { PageHeader } from '../components/marketing/PageHeader';
import { UseCases } from '../components/home/UseCases';
import { HowItWorks } from '../components/home/HowItWorks';
import { CtaBanner } from '../components/home/CtaBanner';

export function Solutions() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title="Deploy voice AI where it matters most"
        subtitle="One platform, four proven patterns. Pick the workflow you want to automate and let Voxa handle the calls."
      />
      <UseCases />
      <div className="border-t border-line" aria-hidden="true" />
      <HowItWorks />
      <CtaBanner />
    </>
  );
}