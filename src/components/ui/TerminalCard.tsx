import { motion, useReducedMotion } from 'motion/react';
import { cn } from '../../lib/cn';

export type TerminalLine = { cmd: string; out: string };

/** Small terminal-styled profile summary (decorative, but its text is readable by screen readers). */
export function TerminalCard({ lines, className, title = 'profile.sh' }: { lines: TerminalLine[]; className?: string; title?: string }) {
  const reduce = useReducedMotion();
  return (
    <div className={cn('terminal overflow-hidden rounded-2xl border border-line-strong font-mono text-[12px] leading-relaxed', className)}>
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3.5 py-2">
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-[11px] text-slate-400">{title}</span>
      </div>
      <dl className="space-y-1.5 px-4 py-3.5">
        {lines.map((line, i) => (
          <motion.div
            key={line.cmd}
            {...(reduce
              ? {}
              : {
                  initial: { opacity: 0, x: -6 },
                  animate: { opacity: 1, x: 0 },
                  transition: { delay: 0.6 + i * 0.18, duration: 0.35 },
                })}
          >
            <dt className="text-slate-400">
              <span className="text-cyan">$</span> {line.cmd}
            </dt>
            <dd className="pl-3 text-slate-100">{line.out}</dd>
          </motion.div>
        ))}
        <div aria-hidden className="pt-0.5 text-cyan">
          $ <span className="terminal-caret" />
        </div>
      </dl>
    </div>
  );
}
