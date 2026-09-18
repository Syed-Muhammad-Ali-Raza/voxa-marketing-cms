import { Reveal } from './Reveal';
import { cn } from '../../lib/cn';
import type { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  className?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  children?: ReactNode;
}

export function Section({ id, className, eyebrow, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className={cn('py-20 sm:py-28', className)}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {(eyebrow || title) && (
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            {eyebrow && (
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-violet-400">{eyebrow}</p>
            )}
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
            {subtitle && <p className="mt-4 text-lg leading-relaxed text-zinc-400">{subtitle}</p>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}