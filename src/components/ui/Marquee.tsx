import { useReducedMotion } from 'motion/react';
import { cn } from '../../lib/cn';

/**
 * Infinite horizontal band of labels. Pauses on hover / focus.
 * With reduced motion it becomes a static, wrapping list.
 */
export function Marquee({ items, label, reverse, className }: { items: string[]; label: string; reverse?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  const pill = 'shrink-0 rounded-full border border-line bg-surface/70 px-4 py-2 font-mono text-[13px] text-muted';

  if (reduce) {
    return (
      <ul aria-label={label} className={cn('flex flex-wrap justify-center gap-2', className)}>
        {items.map((it) => (
          <li key={it} className={pill}>
            {it}
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className={cn('marquee', reverse && 'marquee-reverse', className)}>
      <ul aria-label={label} className="marquee-track">
        {items.map((it) => (
          <li key={it} className={pill}>
            {it}
          </li>
        ))}
      </ul>
      <ul aria-hidden className="marquee-track">
        {items.map((it) => (
          <li key={it} className={pill}>
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}
