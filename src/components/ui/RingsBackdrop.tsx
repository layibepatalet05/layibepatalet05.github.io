import { cn } from '../../lib/cn';

/**
 * Concentric "seal" rings — an editorial motif drawn in SVG.
 * The outer set turns very slowly, the inner set breathes; both are CSS-only
 * and stop automatically with prefers-reduced-motion.
 */
export function RingsBackdrop({ className, count = 14 }: { className?: string; count?: number }) {
  const radii = Array.from({ length: count }, (_, i) => 40 + i * 22);
  const max = radii[radii.length - 1] + 4;
  return (
    <svg aria-hidden viewBox={`${-max} ${-max} ${max * 2} ${max * 2}`} className={cn('rings pointer-events-none', className)}>
      <g className="rings-spin">
        {radii.map((r, i) => (
          <circle
            key={r}
            r={r}
            strokeOpacity={0.05 + (i % 3 === 0 ? 0.12 : 0.05)}
            strokeWidth={i % 4 === 0 ? 1.4 : 0.8}
            strokeDasharray={i % 3 === 1 ? '2 7' : undefined}
          />
        ))}
      </g>
      <g className="rings-breathe">
        {radii.slice(0, 4).map((r) => (
          <circle key={`b${r}`} r={r * 0.62} strokeOpacity={0.22} strokeWidth={1} />
        ))}
      </g>
    </svg>
  );
}
