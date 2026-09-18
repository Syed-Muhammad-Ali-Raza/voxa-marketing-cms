import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { Faq } from '../../types';
import { cn } from '../../lib/cn';

export function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(items[0]?.id ?? null);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item) => {
        const isOpen = open === item.id;
        return (
          <div
            key={item.id}
            className={cn(
              'overflow-hidden rounded-xl border transition-colors',
              isOpen ? 'border-violet-500/40 bg-violet-500/[0.06]' : 'border-white/10 bg-white/[0.03]',
            )}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-medium text-white">{item.question}</span>
              <ChevronDown
                size={18}
                className={cn('shrink-0 text-zinc-500 transition-transform duration-200', isOpen && 'rotate-180')}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5">
                <p className="text-sm leading-relaxed text-zinc-400">{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}