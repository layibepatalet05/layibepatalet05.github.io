import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';

/**
 * Card wrapper. It used to add a 3D tilt and a cursor spotlight; both were removed
 * for a calmer, more professional look. Kept as a wrapper so existing markup is unchanged.
 */
export function Tilt({ children, className }: { children: ReactNode; className?: string; max?: number }) {
  return <div className={cn('relative', className)}>{children}</div>;
}
