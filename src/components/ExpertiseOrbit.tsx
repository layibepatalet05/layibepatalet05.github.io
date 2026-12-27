import { ShieldCheck } from 'lucide-react';
import { expertiseBadges, type ExpertiseBadge } from '../data/expertiseBadges';
import { asset } from '../lib/asset';

function Token({ b, size }: { b: ExpertiseBadge; size: number }) {
  return (
    <span
      className="grid place-items-center rounded-full border border-line bg-surface text-center"
      style={{ width: size, height: size }}
    >
      {b.badge ? (
        <img src={asset(b.badge)} alt="" className="h-[78%] w-[78%] rounded-full object-contain" />
      ) : (
        <span className="leading-tight">
          <span className="block font-display text-[12px] font-semibold text-fg">
            {b.name}
          </span>
          <span className="block font-mono text-[9px] text-muted">{b.caption}</span>
        </span>
      )}
    </span>
  );
}

function Ring({ items, radius, size, duration, reverse }: { items: ExpertiseBadge[]; radius: number; size: number; duration: number; reverse?: boolean }) {
  return (
    <div className="orbit absolute inset-0" style={{ animationDuration: `${duration}s`, animationDirection: reverse ? 'reverse' : 'normal' }}>
      <div aria-hidden className="absolute top-1/2 left-1/2 rounded-full border border-line" style={{ width: radius * 2, height: radius * 2, margin: -radius }} />
      {items.map((b, i) => {
        const a = (i / items.length) * Math.PI * 2;
        return (
          <div
            key={b.name}
            className="absolute top-1/2 left-1/2"
            style={{ transform: `translate(${Math.cos(a) * radius - size / 2}px, ${Math.sin(a) * radius - size / 2}px)` }}
          >
            {/* counter-rotation keeps each badge upright */}
            <div className="orbit" style={{ animationDuration: `${duration}s`, animationDirection: reverse ? 'normal' : 'reverse' }}>
              <Token b={b} size={size} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Two counter-rotating rings of technology badges around a shield (Expertise page header). */
export function ExpertiseOrbit({ label }: { label: string }) {
  const all = [...expertiseBadges.inner, ...expertiseBadges.outer];
  return (
    <figure className="relative mx-auto -my-14 -ml-[15px] h-[420px] w-[420px] shrink-0 scale-[0.72] sm:mx-auto sm:my-0 sm:scale-100" aria-label={label}>
            <Ring items={expertiseBadges.outer} radius={186} size={64} duration={60} reverse />
      <Ring items={expertiseBadges.inner} radius={110} size={74} duration={38} />
      <div className="absolute top-1/2 left-1/2 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-line-strong bg-surface text-fg">
        <ShieldCheck size={40} aria-hidden />
      </div>
      <figcaption className="sr-only">{all.map((b) => `${b.name} ${b.caption}`).join(', ')}</figcaption>
    </figure>
  );
}
