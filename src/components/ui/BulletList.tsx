import { cn } from '../../lib/cn';

export function BulletList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('space-y-2', className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted">
          <span aria-hidden className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
