import { BarChart3, BookOpenText, Cpu, Database, FileText, Info, Maximize2, Target } from 'lucide-react';
import { useLang } from '../i18n';
import { research } from '../data/research';
import { projects } from '../data/projects';
import { asset } from '../lib/asset';
import { openProject } from '../lib/projectLink';
import { Section } from './ui/Section';
import { Reveal } from './ui/Reveal';
import { BulletList } from './ui/BulletList';
import { ButtonLink } from './ui/Button';
import { TechTag } from './ui/Tag';

export function Research() {
  const { t, l, ll, lang } = useLang();
  const r = t.research;
  const project = projects.find((p) => p.slug === research.projectSlug);

  return (
    <Section id="research" eyebrow={r.eyebrow} title={r.title}>
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Reveal className="space-y-6">
          <div className="card p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip font-mono">
                <BookOpenText size={13} /> {research.institution}
              </span>
              <span className="chip font-mono">{research.period}</span>
            </div>
            <h3 className="mt-4 font-display text-xl leading-snug font-semibold text-fg sm:text-2xl">
              {lang === 'fr' ? `« ${l(research.title)} »` : `“${l(research.title)}”`}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {ll(research.keywords).map((k) => (
                <li key={k} className="chip">
                  {k}
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-line pt-6">
              <h4 className="eyebrow mb-2">{r.problemTitle}</h4>
              <p className="text-[15px] leading-relaxed text-muted">{l(research.problem)}</p>
            </div>

            {project && (
              <div className="mt-6 border-t border-line pt-6">
                <h4 className="eyebrow mb-3 flex items-center gap-2">
                  <Target size={14} /> {r.objectivesTitle}
                </h4>
                <BulletList items={ll(project.objectives)} />
              </div>
            )}
          </div>

          {project && (
            <div className="card p-6 sm:p-8">
              <h4 className="eyebrow mb-5">{r.methodologyTitle}</h4>
              <ol className="grid gap-3 sm:grid-cols-3">
                {ll(project.methodology).map((step, i) => (
                  <li key={step} className="relative rounded-xl border border-line bg-bg/40 p-3.5">
                    <span className="font-mono text-[11px] font-bold text-accent-2">{String(i + 1).padStart(2, '0')}</span>
                    <p className="mt-1 text-[13px] leading-snug text-muted">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </Reveal>

        <Reveal delay={0.1} className="space-y-6">
          <div className="card p-6">
            <h4 className="eyebrow mb-3 flex items-center gap-2">
              <Database size={14} /> {r.datasetTitle}
            </h4>
            <p className="font-mono text-lg font-semibold text-fg">{research.dataset}</p>
            <ul className="mt-3 grid grid-cols-3 gap-2">
              {research.classes.map((c) => (
                <li
                  key={c}
                  className={
                    c === 'Benign'
                      ? 'rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2 py-1.5 text-center font-mono text-xs text-emerald-600 dark:text-emerald-400'
                      : 'rounded-lg border border-line bg-surface-2/60 px-2 py-1.5 text-center font-mono text-xs text-muted'
                  }
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <div className="card p-6">
            <h4 className="eyebrow mb-3 flex items-center gap-2">
              <Cpu size={14} /> {r.modelsTitle}
            </h4>
            <ul className="flex flex-wrap gap-1.5">
              {research.models.map((m) => (
                <li key={m}>
                  <TechTag>{m}</TechTag>
                </li>
              ))}
            </ul>
            <h4 className="eyebrow mt-6 mb-3 flex items-center gap-2">
              <BarChart3 size={14} /> {r.metricsTitle}
            </h4>
            <ul className="flex flex-wrap gap-1.5">
              {research.metrics.map((m) => (
                <li key={m} className="chip">
                  {m}
                </li>
              ))}
            </ul>
            <h4 className="eyebrow mt-6 mb-3">{r.techTitle}</h4>
            <p className="font-mono text-xs text-muted">{research.technologies.join(' · ')}</p>
          </div>

          <div className="card p-6">
            <h4 className="eyebrow mb-3">{r.resultsTitle}</h4>
            {research.results.length > 0 ? (
              <dl className="grid grid-cols-2 gap-3">
                {research.results.map((res) => (
                  <div key={res.label} className="rounded-lg border border-line p-3">
                    <dt className="text-xs text-muted">{res.label}</dt>
                    <dd className="font-mono font-semibold text-fg">{res.value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="flex items-start gap-2 text-sm text-muted">
                <Info size={16} className="mt-0.5 shrink-0 text-accent-2" />
                {r.resultsPending}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-3">
            {research.thesis ? (
              <ButtonLink href={asset(research.thesis)} external icon={<FileText size={16} />}>
                {r.thesis}
              </ButtonLink>
            ) : (
              <ButtonLink href="#contact" variant="secondary" icon={<FileText size={16} />}>
                {r.thesisPending}
              </ButtonLink>
            )}
            <button
              type="button"
              onClick={() => openProject(research.projectSlug)}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-muted transition hover:text-accent-2"
            >
              <Maximize2 size={16} /> {r.caseStudy}
            </button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
