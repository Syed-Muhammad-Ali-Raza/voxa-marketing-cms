import { Loader2 } from 'lucide-react';
import { cn } from '../../lib/cn';

export function Spinner({ className, label = 'Loading' }: { className?: string; label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-muted">
      <Loader2 className={cn('h-6 w-6 animate-spin text-navy', className)} />
      {label && <span className="font-mono text-[11px] uppercase tracking-[0.16em]">{label}</span>}
    </div>
  );
}
