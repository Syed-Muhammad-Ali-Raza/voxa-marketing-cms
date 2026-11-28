import { cn } from '../../lib/cn';

const heights = [18, 30, 44, 26, 58, 38, 22, 48, 64, 34, 20, 52, 40, 28, 60, 36, 24, 46, 30, 16];

export function Waveform({ className }: { className?: string }) {
  return (
    <div className={cn('flex h-16 items-center gap-1', className)} aria-hidden="true">
      {heights.map((height, index) => (
        <span
          key={index}
          className="w-1 rounded-full bg-navy/60"
          style={{ height: `${height}%`, opacity: 0.35 + (index % 4) * 0.15 }}
        />
      ))}
    </div>
  );
}
