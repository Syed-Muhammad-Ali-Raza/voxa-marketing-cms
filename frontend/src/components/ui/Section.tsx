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
  const hasHeader = Boolean(eyebrow || title || subtitle);

  return (
    <section id={id} className={cn('py-20 sm:py-28', className)}>
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10">
        {hasHeader && (
          <div className="mb-12 grid gap-5 border-b border-line pb-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
            <Reveal>
              {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
              {title && <h2 className="display text-3xl leading-[1.08] sm:text-4xl lg:text-[2.75rem]">{title}</h2>}
            </Reveal>
            {subtitle && (
              <Reveal delay={0.08}>
                <p className="max-w-xl text-base leading-relaxed text-muted lg:justify-self-end">{subtitle}</p>
              </Reveal>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
