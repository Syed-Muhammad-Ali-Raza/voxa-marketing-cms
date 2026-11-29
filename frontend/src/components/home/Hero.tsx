import { motion } from 'framer-motion';
import { ArrowRight, AudioLines, Mic, Phone } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Waveform } from '../ui/Waveform';

export function Hero() {
  return (
    <section className="border-b border-line bg-paper">
      <Container className="grid gap-14 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-20 lg:py-24">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-7 inline-flex items-center gap-2 rounded-lg border border-line bg-mist/40 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-navy"
          >
            <AudioLines size={14} />
            Built for real calls, not demos
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="display max-w-2xl text-4xl leading-[1.06] sm:text-5xl lg:text-[3.4rem]"
          >
            AI voice agents that answer like{' '}
            <span className="text-navy">your best teammate</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Voxa picks up the phone, works out what the caller needs, books the next step, and loops in your team when a person is the right call. It sounds natural in more than 30 languages, day or night.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button to="/contact" size="lg">
              Start your trial <ArrowRight size={18} />
            </Button>
            <Button to="/pricing" variant="secondary" size="lg">
              See pricing
            </Button>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
          >
            14-day free trial · No credit card · Set up in minutes
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative lg:ml-auto lg:w-full lg:max-w-[520px]"
        >
          <div className="card overflow-hidden">
            <div className="flex items-center gap-2 border-b border-line bg-mist/30 px-5 py-3.5">
              <span className="h-2 w-2 rounded-full border border-line-strong bg-paper" />
              <span className="h-2 w-2 rounded-full border border-line-strong bg-paper" />
              <span className="h-2 w-2 rounded-full border border-line-strong bg-paper" />
              <span className="ml-2 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                <Phone size={12} /> Incoming call: Support line
              </span>
            </div>
            <div className="border-b border-line px-5 py-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-mist/40 text-navy">
                  <Mic size={18} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-deep">Voxa Agent · English</p>
                  <p className="text-xs text-muted">Call from Sarah at Northwind Retail</p>
                </div>
              </div>
              <Waveform className="mt-6" />
            </div>
            <div className="px-5 py-5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-navy">
                <span className="h-1.5 w-1.5 rounded-full bg-navy" />
                Transcribing
              </div>
              <p className="mt-2 text-sm text-muted">"Hi, I need help with a refund from my last order."</p>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
