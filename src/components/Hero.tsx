import { motion, useReducedMotion } from 'motion/react';
import { Award, Download, FolderGit2, GraduationCap, Layers, MapPin, ShieldCheck } from 'lucide-react';
import type { ReactNode } from 'react';
import { useLang } from '../i18n';
import { profile } from '../data/profile';
import { certifications } from '../data/certifications';
import { asset } from '../lib/asset';
import { ButtonLink } from './ui/Button';
import { CountUp } from './ui/CountUp';
import { RingsBackdrop } from './ui/RingsBackdrop';
import { ProfileSummary } from './ProfileSummary';

export function Hero() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const h = t.hero;

  const fade = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  const indicators: { icon: typeof Award; value: ReactNode; label: string }[] = [
    { icon: GraduationCap, value: h.indicators.degree.value, label: h.indicators.degree.label },
    { icon: Award, value: <CountUp to={certifications.length} />, label: h.indicators.certs.label },
    { icon: ShieldCheck, value: h.indicators.field.value, label: h.indicators.field.label },
    { icon: Layers, value: h.indicators.domains.value, label: h.indicators.domains.label },
  ];

  const terminal = [
    { cmd: 'whoami', out: 'layibe_patalet' },
    { cmd: 'cat role.txt', out: `${h.role} @ EBENYX TCHAD` },
    { cmd: 'ls certs/', out: certifications.map((c) => c.short).join('  ') },
    { cmd: 'echo $FOCUS', out: 'audit · vuln-assessment · pam · ai-ids' },
  ];

  // Name split into words for a staggered reveal.
  const nameWords = profile.name.split(' ');

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">

      <div className="container-x relative">
        {/* Record line */}
        <motion.ul
          {...fade(0)}
          className="mb-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-line/70 pb-4 font-mono text-[11px] tracking-wider text-muted"
        >
          <li className="flex items-center gap-1.5">
            <MapPin size={12} className="text-accent-2" />
            {h.available}
          </li>
          <li className="hidden sm:block">{h.record}</li>
          <li className="flex items-center gap-2 sm:ml-auto">
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {h.open}
          </li>
        </motion.ul>

        <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <div>
            <h1 aria-label={profile.name} className="font-editorial text-[3.4rem] leading-[0.95] text-fg sm:text-7xl lg:text-[6.5rem]">
              {nameWords.map((w, i) => (
                <motion.span
                  key={w}
                  aria-hidden
                  className="mr-[0.25em] inline-block last:mr-0"
                  {...(reduce
                    ? {}
                    : {
                        initial: { opacity: 0, y: '0.4em', filter: 'blur(6px)' },
                        animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
                        transition: { duration: 0.7, delay: 0.05 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
                      })}
                >
                  {i === nameWords.length - 1 ? <em>{w}</em> : w}
                </motion.span>
              ))}
            </h1>

            <motion.div {...fade(0.2)} className="mt-4">
              <p className="text-gradient font-display text-2xl font-semibold sm:text-3xl">{h.role}</p>
              <p className="mt-1 font-mono text-sm text-muted sm:text-base">{h.subRole}</p>
            </motion.div>

            <motion.blockquote
              {...fade(0.26)}
              className="font-editorial mt-7 border-l-2 border-accent-2 pl-4 text-xl text-fg italic sm:text-2xl"
            >
              {lang === 'fr' ? `« ${h.tagline} »` : `“${h.tagline}”`}
            </motion.blockquote>

            <motion.div {...fade(0.32)} className="mt-6 max-w-2xl space-y-3 text-[15px] leading-relaxed text-muted sm:text-base">
              <p>{h.intro}</p>
            </motion.div>

            <motion.div {...fade(0.4)} className="mt-9 grid gap-3 sm:flex sm:flex-wrap sm:items-center">
              <ButtonLink href="#/work" icon={<FolderGit2 size={16} />}>
                {h.ctaProjects}
              </ButtonLink>
              <ButtonLink
                href={asset(profile.cv)}
                download="Layibe_Patalet_CV.pdf"
                variant="secondary"
                icon={<Download size={16} />}
              >
                {h.ctaCv}
              </ButtonLink>
            </motion.div>
          </div>

          {/* Portrait + terminal summary */}
          <motion.div
            {...(reduce
              ? {}
              : {
                  initial: { opacity: 0, scale: 0.96 },
                  animate: { opacity: 1, scale: 1 },
                  transition: { duration: 0.7, delay: 0.15 },
                })}
            className="relative mx-auto w-full max-w-[380px] lg:max-w-none"
          >
            <RingsBackdrop className="absolute top-[34%] left-1/2 -z-10 h-[820px] w-[820px] -translate-x-1/2 -translate-y-1/2" />
            {/* Cut-out portrait, no frame: a closer crop that fades out at the bottom */}
            <div className="relative lg:-mr-6 lg:ml-auto lg:w-[108%]">
              <picture>
                <source srcSet={asset(profile.photo)} type="image/webp" />
                <img
                  src={asset(profile.photoFallback)}
                  alt={h.photoAlt}
                  width={720}
                  height={720}
                  fetchPriority="high"
                  className="portrait-fade aspect-square w-full object-contain object-bottom"
                />
              </picture>
            </div>
            <ProfileSummary terminal={terminal} className="relative z-10 -mt-6 lg:ml-auto lg:w-[86%]" />
          </motion.div>
        </div>

        {/* Indicators — factual only */}
        <motion.ul {...fade(0.5)} className="mt-16 grid grid-cols-2 gap-3 lg:mt-12 lg:grid-cols-4">
          {indicators.map(({ value, label }) => (
            <li key={label} className="card card-hover flex items-start gap-3 p-4 sm:p-5">
              <div className="min-w-0">
                <p className="font-editorial text-xl leading-tight text-fg sm:text-2xl">{value}</p>
                <p className="mt-0.5 text-xs leading-snug text-muted sm:text-sm">{label}</p>
              </div>
            </li>
          ))}
        </motion.ul>

      </div>
    </section>
  );
}
