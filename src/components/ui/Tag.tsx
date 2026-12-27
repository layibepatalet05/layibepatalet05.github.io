import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('chip', className)}>{children}</span>;
}

export function TechTag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] font-medium text-muted">
      {children}
    </span>
  );
}
