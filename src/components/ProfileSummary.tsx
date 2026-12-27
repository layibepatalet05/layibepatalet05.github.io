import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronUp, GraduationCap, Briefcase, Crosshair, Sprout } from 'lucide-react';
import { useLang } from '../i18n';
import { mainExperience } from '../data/experience';
import { learningItems } from '../data/learning';
import { cn } from '../lib/cn';
import { TerminalCard, type TerminalLine } from './ui/TerminalCard';

/**
 * "Profile summary" — a single collapsed bar under the portrait.
 * Hovering (mouse) or clicking / pressing it (keyboard, touch) pops the sheet up
 * over the photo. Two keyboard-accessible tabs: the profile sheet and the terminal.
 */
export function ProfileSummary({ terminal, className }: { terminal: TerminalLine[]; className?: string }) {
  const { t, l } = useLang();
  const s = t.summary;
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<0 | 1>(0);
  const baseId = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabs = [s.tabProfile, s.tabTerminal];
  const hoverable = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const next = (tab === 0 ? 1 : 0) as 0 | 1;
    setTab(next);
    refs.current[next]?.focus();
  };

  const rows = [
    { icon: GraduationCap, label: s.education, value: s.educationValue },
    { icon: Briefcase, label: s.current, value: `${l(mainExperience.role)} — ${mainExperience.organization}` },
    { icon: Crosshair, label: s.focus, value: s.focusValue },
    { icon: Sprout, label: s.learning, value: learningItems.map((i) => i.name).join(' · ') },
  ];

  return (
    <div
      className={cn('relative', className)}
      onMouseEnter={() => hoverable() && setOpen(true)}
      onMouseLeave={() => hoverable() && setOpen(false)}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id={`${baseId}-sheet`}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="card summary-sheet overflow-hidden bg-surface/95 shadow-[0_30px_60px_-30px_rgba(2,8,23,0.8)]"
          >
            <div className="flex items-center justify-end border-b border-line px-3 py-2">
              <div role="tablist" aria-label={s.title} onKeyDown={onKey} className="flex rounded-lg border border-line bg-bg/50 p-0.5">
                {tabs.map((label, i) => (
                  <button
                    key={label}
                    ref={(el) => {
                      refs.current[i] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`${baseId}-tab-${i}`}
                    aria-selected={tab === i}
                    aria-controls={`${baseId}-panel`}
                    tabIndex={tab === i ? 0 : -1}
                    onClick={() => setTab(i as 0 | 1)}
                    className={cn(
                      'rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition',
                      tab === i ? 'bg-accent-2/15 text-accent-2' : 'text-muted hover:text-fg',
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-tab-${tab}`} className="p-3">
              {tab === 0 ? (
                <ul className="space-y-2">
                  {rows.map(({ icon: Icon, label, value }) => (
                    <li key={label} className="rounded-xl border border-line/80 bg-bg/40 px-3.5 py-2.5">
                      <p className="flex items-center gap-1.5 font-mono text-[10px] text-accent-2">
                        <Icon size={12} aria-hidden /> {label}
                      </p>
                      <p className="mt-1 text-[13px] leading-snug text-fg">{value}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <TerminalCard lines={terminal} />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${baseId}-sheet`}
        onClick={() => setOpen((v) => !v)}
        className="card flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:border-accent-2/50"
      >
        <span className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="font-display text-sm font-semibold whitespace-nowrap text-fg">{s.title}</span>
          <span className="hidden text-xs whitespace-nowrap text-muted xl:inline">· {s.status}</span>
        </span>
        <ChevronUp size={16} aria-hidden className={cn('text-accent-2 transition-transform duration-300', !open && 'rotate-180')} />
      </button>
    </div>
  );
}
