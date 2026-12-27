import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { useLang } from '../i18n';
import { PAGE_SECTIONS, pageHref, type PageId } from '../lib/router';
import { RingsBackdrop } from './ui/RingsBackdrop';

/** Editorial header shown at the top of every inner page. */
export function PageHeader({ page, aside }: { page: Exclude<PageId, 'home'>; aside?: ReactNode }) {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const meta = t.pages[page];
  const sections = PAGE_SECTIONS[page];
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <header className="relative overflow-hidden border-b border-line/60 pt-32 pb-14 sm:pt-40 sm:pb-20">
      {!aside && <RingsBackdrop className="absolute top-1/2 right-[-12%] h-[720px] w-[720px] -translate-y-1/2 opacity-80" />}
      <div className="container-x relative lg:flex lg:items-center lg:justify-between lg:gap-10">
        <div className="min-w-0">
        <motion.nav {...rise(0)} aria-label="Breadcrumb" className="mb-8 font-mono text-[11px] tracking-wider text-muted">
          <ol className="flex items-center gap-2">
            <li>
              <a href={pageHref('home')} className="hover:text-accent-2">
                {t.common.home}
              </a>
            </li>
            <li aria-hidden>
              <ChevronRight size={12} />
            </li>
            <li aria-current="page" className="text-accent-2">
              {meta.title}
            </li>
          </ol>
        </motion.nav>

        <div className="flex items-end gap-6">
          <motion.h1 {...rise(0.1)} className="font-editorial text-6xl leading-[0.95] text-fg sm:text-7xl lg:text-[7.5rem]">
            {meta.title}
          </motion.h1>
        </div>
        <motion.p {...rise(0.2)} className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
          {meta.lead}
        </motion.p>

        {sections.length > 1 && (
          <motion.div {...rise(0.3)} className="mt-8 flex flex-wrap items-center gap-2">
            <span className="mr-1 font-mono text-[11px] tracking-wider text-faint">{t.common.onThisPage}</span>
            {sections.map((id) => (
              <a key={id} href={`#${id}`} className="rounded-full border border-line bg-surface/60 px-3.5 py-1.5 text-sm text-muted transition hover:border-accent-2/60 hover:text-accent-2">
                {t.nav[id as keyof typeof t.nav]}
              </a>
            ))}
          </motion.div>
        )}
        </div>
        {aside && (
          <motion.div {...rise(0.25)} className="mt-10 lg:mt-0">
            {aside}
          </motion.div>
        )}
      </div>
    </header>
  );
}
