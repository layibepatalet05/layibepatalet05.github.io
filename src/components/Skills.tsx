import { FlaskConical, BookOpen, Briefcase, Wrench } from 'lucide-react';
import { useLang } from '../i18n';
import { securityTools, skillCategories, type ToolLevel } from '../data/skills';
import { cn } from '../lib/cn';
import { Section } from './ui/Section';
import { Reveal } from './ui/Reveal';
import { Marquee } from './ui/Marquee';
import { projects } from '../data/projects';

const levelStyle: Record<ToolLevel, { icon: typeof Briefcase; cls: string; dot: string }> = {
  professional: { icon: Briefcase, cls: 'border-cyan/40 bg-cyan/10 text-accent-2', dot: 'bg-cyan' },
  lab: { icon: FlaskConical, cls: 'border-electric/40 bg-electric/10 text-accent', dot: 'bg-electric' },
  studied: { icon: BookOpen, cls: 'border-line-strong bg-surface-2 text-muted', dot: 'bg-faint' },
};

export function Skills() {
  const { t, l } = useLang();
  const s = t.skills;
  const levels: ToolLevel[] = ['professional', 'lab', 'studied'];
  // Tools and technologies actually used in the projects and the tools list (deduplicated).
  const stack = [...new Set([...securityTools.map((x) => x.name), ...projects.flatMap((pr) => pr.technologies)])];
  const half = Math.ceil(stack.length / 2);

  return (
    <Section id="skills" eyebrow={s.eyebrow} title={s.title} lead={s.lead} alt>
      <Reveal className="-mx-5 mb-10 space-y-3 sm:-mx-8">
        <Marquee items={stack.slice(0, half)} label={s.marqueeLabel} />
        <Marquee items={stack.slice(half)} label={s.marqueeLabel} reverse />
      </Reveal>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat, i) => {
          const Icon = cat.icon;
          return (
            <Reveal key={cat.id} delay={(i % 3) * 0.05}>
              <article
                className={cn(
                  'card card-hover flex h-full flex-col p-6',
                  cat.core && 'border-accent-2/30',
                )}
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-accent-2">
                    <Icon size={20} />
                  </span>
                  <h3 className="flex-1 pt-0.5 font-display text-[17px] leading-snug font-semibold text-fg">{l(cat.title)}</h3>
                  <span aria-hidden className="pt-1 font-mono text-[11px] text-faint">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{l(cat.description)}</p>
                <p className="mt-4 font-mono text-[10px] tracking-wider text-faint">
                  {cat.items.length} {s.itemsLabel}
                </p>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <li key={typeof item === 'string' ? item : item.en} className="chip">
                      {l(item)}
                    </li>
                  ))}
                </ul>
                {cat.tools && (
                  <p className="mt-auto pt-4 text-xs text-faint">
                    <span className="font-semibold text-muted">{s.creativeTools}</span> — {cat.tools.join(' · ')}
                  </p>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* Security tools with honest usage levels */}
      <Reveal className="mt-12">
        <div className="card p-6 sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <Wrench size={18} className="text-accent-2" />
                <h3 className="font-display text-xl font-semibold text-fg">{s.toolsTitle}</h3>
              </div>
              <p className="mt-1.5 text-sm text-muted">{s.toolsLead}</p>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Legend">
              {levels.map((lv) => (
                <li key={lv} className="flex items-center gap-2 text-xs text-muted">
                  <span className={cn('h-2.5 w-2.5 rounded-full', levelStyle[lv].dot)} />
                  {s.levels[lv]}
                </li>
              ))}
            </ul>
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {securityTools.map((tool) => {
              const st = levelStyle[tool.level];
              const LvIcon = st.icon;
              return (
                <li key={tool.name} className={cn('rounded-xl border p-3.5', st.cls)}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-semibold text-fg">{tool.name}</span>
                    <LvIcon size={14} aria-hidden />
                  </div>
                  <p className="mt-1 text-xs text-muted">{l(tool.note)}</p>
                  <p className="sr-only">{s.levels[tool.level]}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
