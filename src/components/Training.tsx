import { HeartHandshake, Presentation, Sparkles } from 'lucide-react';
import { Youtube } from './ui/BrandIcons';
import { useLang } from '../i18n';
import { teachingAbilities, teachingDomains } from '../data/training';
import { mainExperience, otherExperiences } from '../data/experience';
import { Section } from './ui/Section';
import { Reveal } from './ui/Reveal';

export function Training() {
  const { t, l } = useLang();
  const tr = t.training;
  const inclusion = mainExperience.facets.find((f) => f.id === 'inclusion');

  const places = [
    ...otherExperiences.map((o) => ({ name: o.organization, role: l(o.role), period: l(o.period), icon: Presentation })),
    ...(inclusion
      ? [
          {
            name: 'EBENYX TCHAD',
            role: l(inclusion.title),
            period: 'Moyen-Chari · Am Timan',
            icon: HeartHandshake,
          },
        ]
      : []),
  ];

  return (
    <Section id="training" eyebrow={tr.eyebrow} title={tr.title} lead={tr.lead}>
      <div className="grid gap-6 lg:grid-cols-3">
        <Reveal className="card p-6">
          <h3 className="mb-4 font-display font-semibold text-fg">{tr.domainsTitle}</h3>
          <ul className="flex flex-wrap gap-2">
            {teachingDomains.map((d) => (
              <li key={d.en} className="chip px-3 py-1.5 text-[13px]">
                {l(d)}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.05} className="card p-6">
          <h3 className="mb-4 font-display font-semibold text-fg">{tr.abilitiesTitle}</h3>
          <ul className="space-y-2.5">
            {teachingAbilities.map((a) => (
              <li key={a.en} className="flex gap-2.5 text-sm text-muted">
                <Sparkles size={15} className="mt-0.5 shrink-0 text-accent-2" />
                {l(a)}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="card p-6">
          <h3 className="mb-4 font-display font-semibold text-fg">{tr.experiencesTitle}</h3>
          <ul className="space-y-4">
            {places.map(({ name, role, period, icon: Icon }) => (
              <li key={name} className="flex gap-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent-2/10 text-accent-2">
                  <Icon size={16} />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-fg">{name}</p>
                  <p className="text-xs text-muted">{role}</p>
                  <p className="font-mono text-[11px] text-faint">{period}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal className="mt-6">
        <a
          href="#content"
          className="card card-hover group flex items-center justify-between gap-4 p-5"
        >
          <span className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-red-500/15 text-red-500">
              <Youtube size={20} />
            </span>
            <span className="font-medium text-fg">{tr.youtubeLink}</span>
          </span>
          <span aria-hidden className="text-accent-2 transition group-hover:translate-x-1">
            →
          </span>
        </a>
      </Reveal>
    </Section>
  );
}
