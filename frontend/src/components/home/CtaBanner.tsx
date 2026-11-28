import { ArrowRight, PhoneCall } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';

export function CtaBanner() {
  return (
    <section className="bg-deep py-20 text-paper sm:py-24">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-lg border border-paper/25 text-paper">
              <PhoneCall size={24} />
            </span>
            <h2 className="display text-3xl text-paper sm:text-4xl">
              Ready to never miss a call again?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-paper/70">
              Join 3,000+ businesses already scaling their conversations with Voxa.
              Your first agent can be live within an hour.
            </p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button to="/contact" size="lg">
                Book a live demo <ArrowRight size={18} />
              </Button>
              <Button to="/pricing" variant="secondary" size="lg">
                View pricing
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
