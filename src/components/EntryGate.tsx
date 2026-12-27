import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Fingerprint } from 'lucide-react';
import { useLang } from '../i18n';
import { profile } from '../data/profile';
import { RingsBackdrop } from './ui/RingsBackdrop';

const STORAGE_KEY = 'entry-gate-seen';
const HOLD_MS = 1100;
const CIRC = 2 * Math.PI * 34;

function alreadySeen(): boolean {
  try {
    if (window.location.hash.length > 1) return true; // deep links go straight to the content
    return localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function ndjamenaTime() {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'Africa/Ndjamena',
  }).format(new Date());
}

/**
 * Editorial entry screen shown once per visitor: press and hold the seal,
 * press Enter, or click "Skip". Stored in localStorage so it never comes back.
 */
export function EntryGate() {
  const { t, l, lang } = useLang();
  const g = t.gate;
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(() => !alreadySeen());
  const [progress, setProgress] = useState(0);
  const [clock, setClock] = useState(ndjamenaTime);
  const holding = useRef(false);
  const frame = useRef(0);
  const start = useRef(0);
  const sealRef = useRef<HTMLButtonElement>(null);

  const enter = useCallback(() => {
    cancelAnimationFrame(frame.current);
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      /* ignore */
    }
    setOpen(false);
  }, []);

  // Lock page scroll, keyboard shortcuts, live clock.
  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    sealRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === 'Escape') {
        e.preventDefault();
        enter();
      }
    };
    window.addEventListener('keydown', onKey);
    const id = window.setInterval(() => setClock(ndjamenaTime()), 1000);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
      window.clearInterval(id);
      cancelAnimationFrame(frame.current);
    };
  }, [open, enter]);

  const tick = useCallback(() => {
    const p = Math.min(1, (performance.now() - start.current) / HOLD_MS);
    setProgress(p);
    if (p >= 1) enter();
    else if (holding.current) frame.current = requestAnimationFrame(tick);
  }, [enter]);

  const beginHold = () => {
    if (reduce) return enter();
    holding.current = true;
    start.current = performance.now();
    frame.current = requestAnimationFrame(tick);
  };
  const endHold = () => {
    holding.current = false;
    cancelAnimationFrame(frame.current);
    setProgress(0);
  };

  const rows: [string, string][] = [
    [g.rows.role, t.hero.role],
    [g.rows.base, l(profile.location)],
    [g.rows.focus, g.focusValue],
    [g.rows.languages, g.languagesValue],
    [g.rows.access, g.accessValue],
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gate-title"
          aria-describedby="gate-desc"
          className="fixed inset-0 z-[120] grid place-items-center overflow-y-auto bg-bg px-4 py-8"
          initial={{ opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
          transition={{ duration: reduce ? 0.15 : 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <RingsBackdrop className="absolute top-1/2 left-1/2 h-[150vmax] w-[150vmax] -translate-x-1/2 -translate-y-1/2" count={22} />

          <motion.div
            className="card relative w-full max-w-lg p-6 sm:p-8"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between font-mono text-[11px] tracking-wider text-muted">
              <span>{g.form}</span>
              <span aria-label="N'Djamena" className="tabular-nums">
                {clock}
              </span>
            </div>

            <h2 id="gate-title" className="font-editorial mt-6 text-4xl text-fg sm:text-5xl">
              {profile.name}
            </h2>
            <p id="gate-desc" className="font-editorial mt-2 text-lg text-muted italic">
              {g.subtitle}
            </p>

            <dl className="mt-6 divide-y divide-line/70 border-y border-line/70 font-mono text-[12px]">
              {rows.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 py-2">
                  <dt className="text-faint">{k}</dt>
                  <dd className="text-right text-fg">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex items-center justify-between gap-5">
              <div className="text-sm text-muted">
                <p>{g.hold}</p>
                <p className="mt-2 flex flex-wrap items-center gap-2 font-mono text-xs">
                  {g.keyHint}
                  <kbd className="rounded border border-line-strong bg-surface-2 px-1.5 py-0.5 text-fg">
                    {lang === 'fr' ? 'Entrée' : 'Enter'}
                  </kbd>
                  <span aria-hidden>·</span>
                  <button type="button" onClick={enter} className="underline decoration-dotted underline-offset-4 hover:text-accent-2">
                    {t.common.skip}
                  </button>
                </p>
              </div>

              <button
                ref={sealRef}
                type="button"
                aria-label={`${t.common.enter} — ${g.holdLabel}`}
                onPointerDown={beginHold}
                onPointerUp={endHold}
                onPointerLeave={endHold}
                onPointerCancel={endHold}
                onKeyDown={(e) => {
                  if (e.key === ' ') {
                    e.preventDefault();
                    enter();
                  }
                }}
                onContextMenu={(e) => e.preventDefault()}
                className="relative grid h-24 w-24 shrink-0 touch-none place-items-center rounded-full border border-line-strong bg-surface-2 text-accent-2 transition select-none hover:border-accent-2/60"
              >
                <svg aria-hidden viewBox="0 0 80 80" className="absolute inset-0 h-full w-full -rotate-90">
                  <circle cx="40" cy="40" r="34" fill="none" stroke="var(--border)" strokeWidth="2" />
                  <circle
                    className="gate-seal-progress"
                    cx="40"
                    cy="40"
                    r="34"
                    fill="none"
                    stroke="var(--accent-2)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={CIRC}
                    strokeDashoffset={CIRC * (1 - progress)}
                  />
                </svg>
                <span className="flex flex-col items-center gap-1">
                  <Fingerprint size={24} />
                  <span className="font-mono text-[9px]">{g.holdLabel}</span>
                </span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
