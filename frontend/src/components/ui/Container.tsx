import { cn } from '../../lib/cn';
import type { ReactNode } from 'react';

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-10', className)}>{children}</div>;
}
