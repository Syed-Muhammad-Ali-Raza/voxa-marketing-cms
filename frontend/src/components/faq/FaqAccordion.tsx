import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import type { Faq } from '../../types';
import { cn } from '../../lib/cn';

export function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(items[0]?.id ?? null);

  return (
    <div className="mx-auto max-w-3xl border-t border-line">
      {items.map((item) => {
        const isOpen = open === item.id;
        return (
          <div key={item.id} className="border-b border-line">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : item.id)}
              className="flex w-full items-center justify-between gap-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className={cn('text-base font-medium transition-colors', isOpen ? 'text-navy' : 'text-deep')}>
                {item.question}
              </span>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line text-navy">
                {isOpen ? <Minus size={15} /> : <Plus size={15} />}
              </span>
            </button>
            {isOpen && <p className="max-w-2xl pb-6 text-sm leading-relaxed text-muted">{item.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}
