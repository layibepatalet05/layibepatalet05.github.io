import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { JourneyTimeline } from './JourneyTimeline';
import { AnimatePresence, motion } from 'motion/react';
import { Building2, CalendarDays, CalendarRange, Lock, MapPin } from 'lucide-react';
import { useLang } from '../i18n';
import { mainExperience } from '../data/experience';
import { cn } from '../lib/cn';
import { Section } from './ui/Section';
import { Reveal } from './ui/Reveal';
import { BulletList } from './ui/BulletList';

export function Experience() {
  const { t, l, ll } = useLang();
  const e = t.experience;
  const exp = mainExperience;
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const facet = exp.facets[active];
  const FacetIcon = facet.icon;

  const onKeyDown = (ev: KeyboardEvent<HTMLDivElement>) => {
    const n = exp.facets.length;
    let next = active;
    if (ev.key === 'ArrowDown' || ev.key === 'ArrowRight') next = (active + 1) % n;
    else if (ev.key === 'ArrowUp' || ev.key === 'ArrowLeft') next = (active - 1 + n) % n;
    else if (ev.key === 'Home') next = 0;
    else if (ev.key === 'End') next = n - 1;
    else return;
    ev.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <Section id="experience" eyebrow={e.eyebrow} title={e.title} lead={e.lead}>
      <Reveal>
        <article className="card overflow-hidden">
          {/* Header */}
          <header className="flex flex-col gap-4 border-b border-line p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-fg text-bg">
                <Building2 size={24} />
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold text-fg">{l(exp.role)}</h3>
                <p className="font-semibold text-accent-2">{exp.organization}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="chip">
                <CalendarDays size={13} /> {l(exp.period)}
              </span>
              <span className="chip">
                <MapPin size={13} /> {l(exp.location)}
              </span>
            </div>
          </header>

          <p className="px-6 pt-6 text-[15px] leading-relaxed text-muted sm:px-8">{l(exp.summary)}</p>

          {/* Facets as accessible tabs */}
          <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[280px_1fr]">
            <div>
              <p className="eyebrow mb-3">{e.responsibilities}</p>
              <div
                role="tablist"
                aria-orientation="vertical"
                aria-label={e.responsibilities}
                onKeyDown={onKeyDown}
                className="grid gap-1.5 sm:flex sm:flex-wrap lg:flex-col"
              >
                {exp.facets.map((f, i) => {
                  const Icon = f.icon;
                  const selected = i === active;
                  return (
                    <button
                      key={f.id}
                      ref={(el) => {
                        tabRefs.current[i] = el;
                      }}
                      role="tab"
                      id={`${baseId}-tab-${i}`}
                      aria-selected={selected}
                      aria-controls={`${baseId}-panel`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActive(i)}
                      className={cn(
                        'flex min-w-0 items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition',
                        selected
                          ? 'border-accent-2/50 bg-accent-2/10 text-fg'
                          : 'border-transparent text-muted hover:border-line hover:bg-surface-2/60 hover:text-fg',
                      )}
                    >
                      <Icon size={16} className={cn('shrink-0', selected && 'text-accent-2')} />
                      <span>{l(f.title)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              role="tabpanel"
              id={`${baseId}-panel`}
              aria-labelledby={`${baseId}-tab-${active}`}
              tabIndex={0}
              className="min-h-[280px] rounded-2xl border border-line bg-bg/40 p-6"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={facet.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-2/10 text-accent-2">
                      <FacetIcon size={19} />
                    </span>
                    <h4 className="font-display text-lg font-semibold text-fg">{l(facet.title)}</h4>
                  </div>
                  <BulletList items={ll(facet.bullets)} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Events */}
          <div className="border-t border-line p-6 sm:p-8">
            <p className="eyebrow mb-4">{e.eventsTitle}</p>
            <div className="grid gap-3 md:grid-cols-2">
              {exp.events.map((ev) => (
                <div key={ev.name} className="flex gap-3 rounded-xl border border-line bg-surface-2/40 p-4">
                  <CalendarRange size={18} className="mt-0.5 shrink-0 text-accent-2" />
                  <div>
                    <p className="font-semibold text-fg">{ev.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{l(ev.description)}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-faint">
              <Lock size={13} className="mt-0.5 shrink-0" />
              {e.confidentiality}
            </p>
          </div>
        </article>
      </Reveal>

      {/* Unified journey: work, teaching and education in one chronology */}
      <JourneyTimeline />
    </Section>
  );
}
