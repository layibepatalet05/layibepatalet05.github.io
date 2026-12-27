import { ArrowUpRight, BadgeCheck, CalendarRange, ExternalLink, FileText, FlaskConical, ShieldCheck } from 'lucide-react';
import { mainExperience } from '../data/experience';
import { research } from '../data/research';
import { openProject } from '../lib/projectLink';
import { useLang } from '../i18n';
import { certifications, type Certification } from '../data/certifications';
import { asset } from '../lib/asset';
import type { Lang } from '../lib/types';
import { Section } from './ui/Section';
import { Reveal } from './ui/Reveal';

function formatDate(iso: string, lang: Lang) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

function Emblem({ cert }: { cert: Certification }) {
  return (
    <div
      className="relative grid h-24 w-24 place-items-center rounded-2xl border text-center"
      style={{ borderColor: `${cert.accent}66`, background: `linear-gradient(145deg, ${cert.accent}26, transparent)` }}
    >
      <ShieldCheck size={22} style={{ color: cert.accent }} className="absolute top-2.5" />
      <span className="mt-5 px-1 font-display text-[13px] leading-tight font-bold text-fg">{cert.short}</span>
    </div>
  );
}

export function Certifications() {
  const { t, l, lang } = useLang();
  const c = t.certifications;

  return (
    <Section id="certifications" eyebrow={c.eyebrow} title={c.title} lead={c.lead} alt>
      <h3 className="font-editorial mb-6 text-3xl text-fg">
        {c.certsTitle} <span className="font-mono text-sm text-faint not-italic">({certifications.length})</span>
      </h3>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, i) => (
          <Reveal key={cert.id} delay={(i % 3) * 0.05} className="h-full">
            <article className="card card-hover flex h-full flex-col p-6">
              <div className="flex items-start justify-between gap-4">
                {cert.badge ? (
                  <img
                    src={asset(cert.badge)}
                    alt={`${cert.name} badge`}
                    width={96}
                    height={96}
                    loading="lazy"
                    className="h-24 w-24 rounded-2xl"
                  />
                ) : (
                  <Emblem cert={cert} />
                )}
                <span className="chip border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <BadgeCheck size={13} />
                  {cert.issuer}
                </span>
              </div>

              <h3 className="mt-5 font-display text-[17px] leading-snug font-semibold text-fg">{cert.name}</h3>

              <dl className="mt-4 space-y-1.5 text-sm">
                <div className="flex gap-2">
                  <dt className="w-28 shrink-0 text-faint">{c.domain}</dt>
                  <dd className="text-muted">{l(cert.domain)}</dd>
                </div>
                {cert.issued && (
                  <div className="flex gap-2">
                    <dt className="w-28 shrink-0 text-faint">{c.issued}</dt>
                    <dd className="text-muted">{formatDate(cert.issued, lang)}</dd>
                  </div>
                )}
                {cert.validUntil && (
                  <div className="flex gap-2">
                    <dt className="w-28 shrink-0 text-faint">{c.validUntil}</dt>
                    <dd className="text-muted">{formatDate(cert.validUntil, lang)}</dd>
                  </div>
                )}
              </dl>

              {(cert.certificate || cert.verifyUrl) && (
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {cert.certificate && (
                    <a
                      href={asset(cert.certificate)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-xs font-semibold text-fg transition hover:border-accent-2/60 hover:text-accent-2"
                    >
                      <FileText size={14} /> {c.viewCertificate}
                      <span className="sr-only">{t.common.newTab}</span>
                    </a>
                  )}
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-xs font-semibold text-fg transition hover:border-accent-2/60 hover:text-accent-2"
                    >
                      <ExternalLink size={14} /> {c.verify}
                      <span className="sr-only">{t.common.newTab}</span>
                    </a>
                  )}
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>

      {/* Achievements: events and research milestone */}
      <Reveal className="mt-16">
        <h3 className="font-editorial mb-6 text-3xl text-fg">{c.achievementsTitle}</h3>
        <ul className="grid gap-4 md:grid-cols-3">
          {mainExperience.events.map((ev) => (
            <li key={ev.name} className="card card-hover flex gap-3 p-5">
              <CalendarRange size={18} className="mt-0.5 shrink-0 text-accent-2" aria-hidden />
              <div>
                <p className="font-semibold text-fg">{ev.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{l(ev.description)}</p>
              </div>
            </li>
          ))}
          <li className="card card-hover relative flex gap-3 p-5" data-cursor="view" data-cursor-label={t.common.caseStudy}>
            <FlaskConical size={18} className="mt-0.5 shrink-0 text-accent-2" aria-hidden />
            <div>
              <p className="font-mono text-[10px] text-accent-2">
                {c.researchMilestone} · {research.period}
              </p>
              <p className="mt-1 font-semibold leading-snug text-fg">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => openProject(research.projectSlug)}
                  className="text-left after:absolute after:inset-0 after:content-[''] hover:text-accent-2"
                >
                  {l(research.title)}
                </button>
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-sm text-muted">
                {research.institution} <ArrowUpRight size={13} aria-hidden />
              </p>
            </div>
          </li>
        </ul>
      </Reveal>
    </Section>
  );
}
