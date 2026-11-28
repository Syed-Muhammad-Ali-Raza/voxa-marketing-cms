import { motion } from 'framer-motion';
import { ArrowRight, AudioLines, Mic, Phone } from 'lucide-react';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 55% at 50% 0%, rgba(139,92,246,0.22), transparent 70%), radial-gradient(40% 40% at 85% 30%, rgba(6,182,212,0.12), transparent 70%)',
        }}
      />
      <Container className="relative pt-20 pb-16 text-center sm:pt-28 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-sm text-violet-300"
        >
          <AudioLines size={14} />
          Now with GPT-5 voice models
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display mx-auto max-w-4xl text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          AI voice agents for{' '}
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
            modern businesses
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400"
        >
          Voxa answers every call with human-sounding AI agents that book appointments,
          qualify leads and support customers — instantly, in any language, 24/7.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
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
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-6 text-sm text-zinc-500"
        >
          Free 14-day trial · No credit card required · Set up in minutes
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative mx-auto mt-16 max-w-4xl"
        >
          <div
            className="rounded-2xl border border-white/10 bg-zinc-900/80 p-2 shadow-2xl shadow-violet-950/40 backdrop-blur"
          >
            <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
              <span className="ml-3 flex items-center gap-2 text-xs text-zinc-500">
                <Phone size={12} /> Incoming call — Support line
              </span>
            </div>
            <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-white">
                  <Mic size={20} />
                </span>
                <div className="text-left">
                  <p className="font-semibold text-white">Voxa Agent · English</p>
                  <p className="text-sm text-zinc-400">Call from Sarah at Northwind Retail</p>
                </div>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/5 px-4 py-3">
                <span className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-cyan-400" />
                </span>
                <div className="text-left">
                  <p className="text-xs font-medium text-cyan-300">Transcribing…</p>
                  <p className="text-xs text-zinc-500">“Hi! I'd like to book a refund, please—”</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-r from-violet-600/30 to-cyan-500/30 blur-2xl" />
        </motion.div>
      </Container>
    </section>
  );
}