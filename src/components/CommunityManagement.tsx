import { CheckCircle2, Megaphone } from 'lucide-react';
import { useLang } from '../i18n';
import { communityHighlights, communitySkills, communityWorks } from '../data/community';
import { asset } from '../lib/asset';
import { Section } from './ui/Section';
import { Reveal } from './ui/Reveal';

export function CommunityManagement() {
  const { t, l } = useLang();
  const c = t.community;

  return (
    <Section id="community" eyebrow={c.eyebrow} title={c.title} lead={c.lead} alt>
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="card p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-2">
            <Megaphone size={18} className="text-accent-2" />
            <h3 className="font-display font-semibold text-fg">{c.skillsTitle}</h3>
          </div>
          <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {communitySkills.map((s) => (
              <li key={s.en} className="flex gap-2.5 text-sm text-muted">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent-2" />
                {l(s)}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="grid gap-4">
          {communityHighlights.map((h, i) => (
            <Reveal key={h.title.en} delay={i * 0.05}>
              <div className="card card-hover flex gap-4 p-5">
                <span className="font-mono text-2xl font-bold text-accent-2/40">0{i + 1}</span>
                <div>
                  <h4 className="font-display font-semibold text-fg">{l(h.title)}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{l(h.text)}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {communityWorks.length > 0 && (
      <Reveal className="mt-12">
        <h3 className="mb-5 font-display text-xl font-semibold text-fg">{c.galleryTitle}</h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {communityWorks.map((w) => (
              <article key={w.image} className="card card-hover overflow-hidden">
                <img src={asset(w.image)} alt={l(w.title)} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                <div className="space-y-2 p-5 text-sm">
                  <h4 className="font-display text-base font-semibold text-fg">{l(w.title)}</h4>
                  <p className="text-muted">
                    <span className="font-semibold text-fg/80">{c.contextLabel} — </span>
                    {l(w.context)}
                  </p>
                  <p className="text-muted">
                    <span className="font-semibold text-fg/80">{c.goalLabel} — </span>
                    {l(w.goal)}
                  </p>
                  <p className="text-muted">
                    <span className="font-semibold text-fg/80">{c.contributionLabel} — </span>
                    {l(w.contribution)}
                  </p>
                </div>
              </article>
            ))}
          </div>
      </Reveal>
      )}
    </Section>
  );
}
