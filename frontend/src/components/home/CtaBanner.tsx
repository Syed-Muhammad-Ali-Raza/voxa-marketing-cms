import { ArrowRight, PhoneCall } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';

export function CtaBanner() {
  return (
    <section className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-violet-500/30 bg-gradient-to-br from-violet-600/25 via-indigo-600/15 to-cyan-500/10 px-8 py-16 text-center shadow-2xl shadow-violet-950/50 sm:px-16">
            <div
              className="pointer-events-none absolute inset-0"
              style={{ background: 'radial-gradient(50% 80% at 50% 0%, rgba(255,255,255,0.08), transparent 70%)' }}
            />
            <div className="relative">
              <span className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white">
                <PhoneCall size={26} />
              </span>
              <h2 className="font-display mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to never miss a call again?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-zinc-300">
                Join 3,000+ businesses already scaling their conversations with Voxa.
                Your first agent can be live within an hour.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button to="/contact" size="lg">
                  Book a live demo <ArrowRight size={18} />
                </Button>
                <Button to="/pricing" variant="secondary" size="lg">
                  View pricing
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}