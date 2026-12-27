import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Briefcase, GraduationCap, Presentation, type LucideIcon } from 'lucide-react';
import { useLang } from '../i18n';
import { mainExperience, otherExperiences } from '../data/experience';
import { education } from '../data/profile';
import { cn } from '../lib/cn';
import { Reveal } from './ui/Reveal';
import { BulletList } from './ui/BulletList';

type Kind = 'work' | 'teaching' | 'education';

type Entry = {
  key: string;
  kind: Kind;
  start: string;
  title: string;
  org: string;
  place?: string;
  period: string;
  bullets?: string[];
  text?: string;
  chips?: string[];
};

const kindStyle: Record<Kind, { icon: LucideIcon; cls: string }> = {
  work: { icon: Briefcase, cls: 'border-accent-2/40 bg-accent-2/10 text-accent-2' },
  teaching: { icon: Presentation, cls: 'border-electric/40 bg-electric/10 text-accent' },
  education: { icon: GraduationCap, cls: 'border-line-strong bg-surface-2 text-muted' },
};

/** One chronology for work, teaching and education (most recent first). */
export function JourneyTimeline() {
  const { t, l, ll } = useLang();
  const e = t.experience;
  const reduce = useReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 80%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  const entries: Entry[] = [
    {
      key: 'main',
      kind: 'work' as const,
      start: mainExperience.start,
      title: l(mainExperience.role),
      org: mainExperience.organization,
      place: l(mainExperience.location),
      period: l(mainExperience.period),
      chips: mainExperience.facets.map((f) => l(f.title)),
    },
    ...otherExperiences.map((o) => ({
      key: o.organization,
      kind: 'teaching' as const,
      start: o.start,
      title: l(o.role),
      org: o.organization,
      place: o.location ? l(o.location) : undefined,
      period: l(o.period),
      bullets: ll(o.bullets).slice(0, 1),
    })),
    ...education.map((ed) => ({
      key: ed.school,
      kind: 'education' as const,
      start: ed.start,
      title: l(ed.degree),
      org: ed.faculty ? `${ed.school} — ${l(ed.faculty)}` : ed.school,
      period: ed.period,
      text: ed.focus ? l(ed.focus) : undefined,
    })),
  ].sort((a, b) => b.start.localeCompare(a.start));

  return (
    <Reveal className="mt-16">
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h3 className="font-editorial text-3xl text-fg sm:text-4xl">{e.timelineTitle}</h3>
        <p className="max-w-md text-sm text-muted">{e.timelineLead}</p>
      </div>

      <ol ref={listRef} className="relative">
        <span aria-hidden className="absolute top-0 bottom-0 left-[4.75rem] w-px bg-line sm:left-[6.75rem]" />
        <motion.span
          aria-hidden
          style={{ scaleY: reduce ? 1 : progress }}
          className="absolute top-0 bottom-0 left-[4.75rem] w-px origin-top bg-accent sm:left-[6.75rem]"
        />
        {entries.map((en, i) => {
          const { icon: Icon, cls } = kindStyle[en.kind];
          const year = en.start.slice(0, 4);
          const showYear = i === 0 || entries[i - 1].start.slice(0, 4) !== year;
          return (
            <li key={en.key} className="relative grid grid-cols-[4.75rem_1fr] pb-6 last:pb-0 sm:grid-cols-[6.75rem_1fr]">
              <div className="pt-4 pr-4 text-right">
                {showYear && <span className="font-editorial text-2xl text-fg sm:text-3xl">{year}</span>}
              </div>
              <span
                aria-hidden
                className={cn(
                  'absolute top-6 left-[4.75rem] h-3 w-3 -translate-x-1/2 rounded-full border-2 bg-bg shadow-[0_0_0_4px_var(--bg)] sm:left-[6.75rem]',
                  en.kind === 'education' ? 'border-faint' : 'border-accent-2',
                )}
              />
              <Reveal delay={0.04} className="pl-6 sm:pl-8">
                <article className="card card-hover p-5 sm:p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                    <div>
                      <span className={cn('mb-2 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px]', cls)}>
                        <Icon size={12} aria-hidden /> {e.kinds[en.kind]}
                      </span>
                      <h4 className="font-semibold leading-snug text-fg">{en.title}</h4>
                      <p className="text-sm text-accent-2">
                        {en.org}
                        {en.place && <span className="text-muted"> · {en.place}</span>}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-muted">{en.period}</span>
                  </div>
                  {en.text && <p className="mt-3 text-sm leading-relaxed text-muted">{en.text}</p>}
                  {en.bullets && <BulletList items={en.bullets} className="mt-3" />}
                  {en.chips && (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {en.chips.map((c) => (
                        <li key={c} className="chip">
                          {c}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Reveal>
  );
}
