import { Briefcase, Download, Globe2, Mail, MapPin, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useLang } from '../i18n';
import { education, interests, profile } from '../data/profile';
import { mainExperience } from '../data/experience';
import { asset } from '../lib/asset';
import { pageHref } from '../lib/router';
import { Reveal } from './ui/Reveal';
import { ButtonLink } from './ui/Button';
import { Marquee } from './ui/Marquee';
import { RingsBackdrop } from './ui/RingsBackdrop';

const NUMBERS = ['1', '2', '3', '4', '5', '6'];

/**
 * Profile page, built as an editorial spread:
 * portrait + key facts → what I bring → vision → education → interests.
 */
export function About() {
  const { t, l } = useLang();
  const a = t.about;
  const reduce = useReducedMotion();

  const facts = [
    { icon: Briefcase, label: t.gate.rows.role, value: `${t.hero.role} — ${mainExperience.organization}` },
    { icon: MapPin, label: t.gate.rows.base, value: l(profile.location) },
    { icon: Globe2, label: t.gate.rows.languages, value: t.gate.languagesValue },
    { icon: Sparkles, label: t.gate.rows.focus, value: t.gate.focusValue },
  ];

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-x-clip">
      {/* 1 — Portrait and key facts */}
      <div className="container-x grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
        <Reveal className="about-portrait relative mx-auto w-full max-w-[460px]">
          <RingsBackdrop className="absolute top-[42%] left-1/2 -z-10 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2" />
          <picture>
            <source srcSet={asset(profile.photo)} type="image/webp" />
            <img
              src={asset(profile.photoFallback)}
              alt={t.hero.photoAlt}
              width={720}
              height={720}
              loading="lazy"
              className="portrait-fade aspect-square w-full object-contain object-bottom"
            />
          </picture>
          <p className="font-editorial absolute bottom-2 left-1/2 -translate-x-1/2 text-center text-3xl whitespace-nowrap text-fg">
            {profile.name}
          </p>
        </Reveal>

          <Reveal className="about-intro">
            <p className="eyebrow mb-4">{a.eyebrow.replace(/^\d+\s*[—–-]\s*/, '')}</p>
            <h2 id="about-title" className="font-editorial text-4xl leading-[1.05] text-fg sm:text-5xl">
              {a.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">{a.lead}</p>
          </Reveal>

          <Reveal delay={0.1} className="about-facts">
            <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-surface p-4">
                  <dt className="flex items-center gap-1.5 font-mono text-[10px] text-accent-2">
                    <Icon size={12} aria-hidden /> {label}
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-fg">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
              <ButtonLink href={asset(profile.cv)} download="Layibe_Patalet_CV.pdf" icon={<Download size={16} />}>
                {t.hero.ctaCv}
              </ButtonLink>
              <ButtonLink href={pageHref('contact')} variant="secondary" icon={<Mail size={16} />}>
                {t.hero.ctaContact}
              </ButtonLink>
            </div>
          </Reveal>
      </div>

      {/* 2 — What I bring */}
      <div className="border-y border-line/60 bg-elevated/60">
        <div className="container-x py-16 sm:py-20">
          <Reveal>
            <h3 className="font-editorial text-3xl text-fg sm:text-4xl">{a.strengthsTitle}</h3>
          </Reveal>
          <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
            {a.strengths.map((s, i) => (
              <li key={s}>
                <Reveal delay={i * 0.06} className="border-t border-line-strong pt-4">
                  <span className="font-editorial grid h-11 w-11 place-items-center rounded-full border border-accent-2/50 text-2xl leading-none text-accent-2 not-italic">{NUMBERS[i]}</span>
                  <p className="mt-2 text-[15px] leading-snug text-fg">{s}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* 3 — Vision */}
      <div className="container-x py-20 sm:py-28">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="eyebrow">{a.visionTitle}</p>
          <motion.blockquote
            className="font-editorial mt-6 text-2xl leading-[1.3] text-fg sm:text-[2.6rem] sm:leading-[1.2]"
            {...(reduce ? {} : { initial: { opacity: 0.4 }, whileInView: { opacity: 1 }, viewport: { once: true }, transition: { duration: 1 } })}
          >
            “{a.vision}”
          </motion.blockquote>
        </Reveal>
      </div>

      {/* 4 — Education */}
      <div className="container-x pb-16 sm:pb-20">
        <Reveal>
          <h3 className="font-editorial text-3xl text-fg sm:text-4xl">{a.educationTitle}</h3>
        </Reveal>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {education.map((e, i) => (
            <li key={e.school}>
              <Reveal delay={i * 0.08} className="card card-hover relative h-full overflow-hidden p-6 sm:p-8">
                <p className="font-mono text-xs text-accent-2">{e.period}</p>
                <p className="mt-3 max-w-md text-lg leading-snug font-semibold text-fg">{l(e.degree)}</p>
                <p className="mt-1 text-sm text-muted">
                  {e.school}
                  {e.faculty && ` — ${l(e.faculty)}`}
                </p>
                {e.focus && <p className="mt-4 border-t border-line pt-4 text-sm text-faint">{l(e.focus)}</p>}
              </Reveal>
            </li>
          ))}
        </ul>
      </div>

      {/* 5 — Interests */}
      <div className="pb-20 sm:pb-24">
        <Reveal className="container-x mb-6">
          <h3 className="font-editorial text-3xl text-fg sm:text-4xl">{a.interestsTitle}</h3>
        </Reveal>
        <Marquee items={interests.map((i) => l(i))} label={a.interestsTitle} />
      </div>
    </section>
  );
}
