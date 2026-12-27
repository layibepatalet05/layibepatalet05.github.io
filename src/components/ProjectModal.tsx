import type { ReactNode } from 'react';
import { FileText, ImageIcon, Info, ShieldAlert } from 'lucide-react';
import { Github } from './ui/BrandIcons';
import { useLang } from '../i18n';
import type { Project } from '../data/projects';
import { asset } from '../lib/asset';
import { Modal } from './ui/Modal';
import { TechTag } from './ui/Tag';
import { BulletList } from './ui/BulletList';
import { ButtonLink } from './ui/Button';

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line pt-6">
      <h3 className="eyebrow mb-3">{title}</h3>
      {children}
    </section>
  );
}

function Pending({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-start gap-2.5 rounded-xl border border-dashed border-line-strong bg-surface-2/40 p-4 text-sm text-muted">
      <Info size={16} className="mt-0.5 shrink-0 text-accent-2" />
      {children}
    </p>
  );
}

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const { t, l, ll } = useLang();
  const s = t.projects.sections;
  const p = t.projects;

  return (
    <Modal open={!!project} onClose={onClose} labelledBy="project-modal-title">
      {project && (
        <article>
          <header className="bg-grid border-b border-line px-6 pt-8 pb-7 sm:px-10">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl border border-accent-2/30 bg-bg/60 text-accent-2">
                <project.icon size={22} />
              </span>
              <span className="eyebrow">{l(project.kind)}</span>
            </div>
            <h2 id="project-modal-title" className="mt-4 pr-10 text-2xl font-bold text-fg sm:text-3xl">
              {l(project.title)}
            </h2>
            <p className="mt-2 text-muted">{l(project.summary)}</p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {project.technologies.map((tech) => (
                <TechTag key={tech}>{tech}</TechTag>
              ))}
            </div>
          </header>

          <div className="space-y-6 px-6 py-8 sm:px-10">
            <section>
              <h3 className="eyebrow mb-3">{s.overview}</h3>
              <p className="leading-relaxed text-fg/90">{l(project.overview)}</p>
            </section>

            <Block title={s.context}>
              <p className="text-sm leading-relaxed text-muted">{l(project.context)}</p>
            </Block>

            <div className="grid gap-6 border-t border-line pt-6 md:grid-cols-2">
              <div>
                <h3 className="eyebrow mb-3">{s.objectives}</h3>
                <BulletList items={ll(project.objectives)} />
              </div>
              <div>
                <h3 className="eyebrow mb-3">{s.methodology}</h3>
                <ol className="space-y-2">
                  {ll(project.methodology).map((step, i) => (
                    <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md bg-accent-2/15 font-mono text-[10px] font-bold text-accent-2">
                        {i + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <Block title={s.implementation}>
              <BulletList items={ll(project.implementation)} />
            </Block>

            <Block title={s.results}>
              {project.results ? <BulletList items={ll(project.results)} /> : <Pending>{p.resultsPending}</Pending>}
            </Block>

            <Block title={s.lessons}>
              <BulletList items={ll(project.lessons)} />
            </Block>

            <Block title={s.screenshots}>
              {project.screenshots.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {project.screenshots.map((shot) => (
                    <figure key={shot.src} className="overflow-hidden rounded-xl border border-line">
                      <img src={asset(shot.src)} alt={l(shot.alt)} loading="lazy" className="w-full" />
                      {shot.caption && <figcaption className="p-3 text-xs text-muted">{l(shot.caption)}</figcaption>}
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="flex items-center gap-3 rounded-xl border border-dashed border-line-strong bg-surface-2/40 p-5 text-sm text-muted">
                  <ImageIcon size={20} className="shrink-0 text-faint" />
                  {p.screenshotsPending}
                </div>
              )}
            </Block>

            <Block title={s.resources}>
              <div className="flex flex-wrap gap-3">
                {project.github ? (
                  <ButtonLink href={project.github} external variant="secondary" icon={<Github size={16} />}>
                    {p.github}
                  </ButtonLink>
                ) : (
                  <span className="chip px-3 py-2">
                    <Github size={14} /> {p.noRepo}
                  </span>
                )}
                {project.document && (
                  <ButtonLink href={asset(project.document)} external variant="secondary" icon={<FileText size={16} />}>
                    {p.document}
                  </ButtonLink>
                )}
              </div>
              <p className="mt-4 flex items-start gap-2 text-xs text-faint">
                <ShieldAlert size={13} className="mt-0.5 shrink-0" />
                {p.confidential}
              </p>
            </Block>
          </div>
        </article>
      )}
    </Modal>
  );
}
