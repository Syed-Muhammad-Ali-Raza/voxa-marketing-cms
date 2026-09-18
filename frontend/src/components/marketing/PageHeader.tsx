import { Container } from '../ui/Container';
import { Reveal } from '../ui/Reveal';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}

export function PageHeader({ eyebrow, title, subtitle, children }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/5 bg-zinc-950 py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 60% at 50% 0%, rgba(139,92,246,0.18), transparent 70%)',
        }}
      />
      <Container className="relative text-center">
        <Reveal>
          {eyebrow && (
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-400">{eyebrow}</p>
          )}
          <h1 className="font-display mx-auto max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-zinc-400">{subtitle}</p>
          )}
          {children}
        </Reveal>
      </Container>
    </section>
  );
}