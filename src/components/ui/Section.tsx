import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Reveal } from './Reveal';

type Props = {
  id: string;
  /** e.g. "04 — Projects": a leading number becomes an editorial "§ 04" mark. */
  eyebrow: string;
  title: string;
  /** Kept for compatibility; not displayed (each page header already introduces its content). */
  lead?: string;
  children: ReactNode;
  className?: string;
  /** Alternate background band. */
  alt?: boolean;
};

function splitEyebrow(eyebrow: string): { num: string | null; label: string } {
  const m = eyebrow.match(/^(\d+)\s*[—–-]\s*(.+)$/);
  return m ? { num: m[1], label: m[2] } : { num: null, label: eyebrow };
}

export function Section({ id, eyebrow, title, children, className, alt }: Props) {
  const { label } = splitEyebrow(eyebrow);
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('relative py-20 sm:py-28', alt && 'border-y border-line/60 bg-elevated/60', className)}
    >
      <div className="container-x">
        <Reveal className="mb-12">
          <div className="mb-5 flex items-center gap-3 font-mono text-xs">
            <span className="text-muted">{label}</span>
            <span aria-hidden className="section-rule" />
          </div>
          <div className="grid gap-4">
            <h2 id={`${id}-title`} className="font-editorial max-w-3xl text-[2.4rem] leading-[1.05] text-fg sm:text-5xl lg:text-[3.6rem]">
              {title}
            </h2>
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
