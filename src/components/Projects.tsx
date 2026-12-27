import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../i18n';
import { projectCategories, projects, type ProjectCategory } from '../data/projects';
import { cn } from '../lib/cn';
import { Section } from './ui/Section';
import { Reveal } from './ui/Reveal';
import { TechTag } from './ui/Tag';
import { Tilt } from './ui/Tilt';
import { ProjectVisual } from './ui/ProjectVisual';
import { Github } from './ui/BrandIcons';
import { ProjectModal } from './ProjectModal';
import { openProject, PROJECT_HASH_PREFIX } from '../lib/projectLink';


function slugFromHash(): string | null {
  const h = window.location.hash;
  if (!h.startsWith(PROJECT_HASH_PREFIX)) return null;
  const slug = decodeURIComponent(h.slice(PROJECT_HASH_PREFIX.length));
  return projects.some((p) => p.slug === slug) ? slug : null;
}

export function Projects() {
  const { t, l, ll } = useLang();
  const p = t.projects;
  const [filter, setFilter] = useState<ProjectCategory | 'all'>('all');
  const [openSlug, setOpenSlug] = useState<string | null>(slugFromHash);

  useEffect(() => {
    const sync = () => setOpenSlug(slugFromHash());
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);


  const close = useCallback(() => {
    setOpenSlug(null);
    if (window.location.hash.startsWith(PROJECT_HASH_PREFIX)) {
      window.history.replaceState(null, '', '#/work');
    }
  }, []);

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((pr) => pr.category === filter)),
    [filter],
  );
  const usedCategories = projectCategories.filter((c) => projects.some((pr) => pr.category === c.id));
  const current = projects.find((pr) => pr.slug === openSlug) ?? null;

  return (
    <Section id="projects" eyebrow={p.eyebrow} title={p.title} lead={p.lead} alt>
      <div role="group" aria-label="Filter" className="mb-8 flex flex-wrap gap-2">
        {[{ id: 'all' as const, label: p.filterAll }, ...usedCategories.map((c) => ({ id: c.id, label: l(c.label) }))].map(
          (c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={cn(
                'rounded-full border px-4 py-1.5 text-sm font-medium transition',
                filter === c.id
                  ? 'border-accent-2/60 bg-accent-2/15 text-accent-2'
                  : 'border-line text-muted hover:border-line-strong hover:text-fg',
              )}
            >
              {c.label}
            </button>
          ),
        )}
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((pr, i) => {
          const Icon = pr.icon;
          const featured = i === 0 && filter === 'all';
          return (
            <Reveal key={pr.slug} delay={(i % 3) * 0.05} className={cn('h-full', featured && 'md:col-span-2')}>
              <Tilt className="h-full">
                <article
                  data-cursor="view"
                  data-cursor-label={p.openCase}
                  className={cn(
                    'card group relative flex h-full w-full flex-col overflow-hidden p-6 text-left transition duration-300 hover:border-line-strong',
                    featured && 'md:grid md:grid-cols-[1fr_1.05fr] md:gap-x-7',
                  )}
                >
                  {/* Generated visual header */}
                  <div
                    aria-hidden
                    className={cn(
                      'relative -mx-6 -mt-6 mb-5 overflow-hidden border-b border-line',
                      featured ? 'h-44 md:row-span-2 md:mr-0 md:-mb-6 md:h-auto md:min-h-[320px] md:border-r md:border-b-0' : 'h-40',
                    )}
                  >
                    <div className="absolute inset-0 transition duration-700 ease-out group-hover:scale-[1.06] group-hover:rotate-[0.6deg]">
                      <ProjectVisual category={pr.category} />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-accent-2/30 bg-bg/80 px-2.5 py-1 font-mono text-[10px] text-accent-2 backdrop-blur">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent-2" />
                      </span>
                      <Icon size={12} />
                      {l(pr.kind)}
                    </span>
                    <span className="absolute top-3 right-3 font-mono text-[10px] text-faint">
                      {String(i + 1).padStart(2, '0')} / {String(visible.length).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-semibold text-fg">
                        {/* Stretched button: the whole card opens the case study */}
                        <button
                          type="button"
                          onClick={() => openProject(pr.slug)}
                          aria-haspopup="dialog"
                          className="text-left after:absolute after:inset-0 after:z-[1] after:content-[''] focus-visible:outline-none focus-visible:after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:outline-accent-2"
                        >
                          {l(pr.title)}
                        </button>
                      </h3>
                      <ArrowUpRight
                        size={18}
                        aria-hidden
                        className="mt-1 shrink-0 text-faint transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent-2"
                      />
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{l(pr.summary)}</p>
                    {featured && <div className="mt-4">
                      <p className="eyebrow mb-2">{p.keyPoints}</p>
                      <ul className="space-y-1.5">
                        {ll(pr.objectives)
                          .slice(0, 3)
                          .map((o) => (
                            <li key={o} className="flex gap-2 text-sm text-muted">
                              <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-2" />
                              {o}
                            </li>
                          ))}
                      </ul>
                    </div>}
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                      {pr.technologies.slice(0, featured ? 6 : 4).map((tech) => (
                        <TechTag key={tech}>{tech}</TechTag>
                      ))}
                    </div>
                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line/70 pt-4 text-xs font-semibold">
                      <span aria-hidden className="inline-flex items-center gap-1 text-accent-2 transition group-hover:gap-2">
                        {p.openCase} <ArrowUpRight size={13} />
                      </span>
                      {pr.github && (
                        <a
                          href={pr.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="link"
                          className="relative z-[2] inline-flex items-center gap-1 text-muted hover:text-accent-2"
                        >
                          <Github size={13} /> {p.viewRepo}
                          <span className="sr-only">{t.common.newTab}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Tilt>
            </Reveal>
          );
        })}
      </div>

      <ProjectModal project={current} onClose={close} />
    </Section>
  );
}
