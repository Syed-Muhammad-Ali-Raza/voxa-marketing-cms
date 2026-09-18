import { Loader2 } from 'lucide-react';
import { cn } from '../../lib/cn';

export function Spinner({ className, label = 'Loading' }: { className?: string; label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-zinc-500">
      <Loader2 className={cn('h-7 w-7 animate-spin text-violet-400', className)} />
      {label && <span className="text-sm">{label}</span>}
    </div>
  );
}