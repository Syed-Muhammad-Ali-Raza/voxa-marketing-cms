import type { ReactNode } from 'react';

export function SectionLabel({ children, index }: { children: ReactNode; index?: string }) {
  return (
    <p className="eyebrow flex items-center gap-3">
      {index && <span className="text-muted">{index}</span>}
      <span className="h-px w-7 bg-navy/40" />
      {children}
    </p>
  );
}
