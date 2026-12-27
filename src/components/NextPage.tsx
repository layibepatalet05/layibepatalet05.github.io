import { ArrowRight } from 'lucide-react';
import { useLang } from '../i18n';
import { PAGES, pageHref, type PageId } from '../lib/router';

/** Large "next page" link at the bottom of each inner page, so visitors can read the site in order. */
export function NextPage({ page }: { page: PageId }) {
  const { t } = useLang();
  const i = PAGES.indexOf(page);
  const next = PAGES[(i + 1) % PAGES.length];
  const label = next === 'home' ? t.navGroups.home : t.pages[next].title;

  return (
    <section className="border-t border-line/60">
      <a href={pageHref(next)} data-cursor="view" data-cursor-label={t.common.open} className="group container-x block py-16 sm:py-24">
        <span className="font-mono text-xs tracking-wider text-muted">{t.common.nextPage}</span>
        <span className="mt-3 flex items-center justify-between gap-4 sm:gap-6">
          <span className="font-editorial min-w-0 text-[2.6rem] leading-none break-words text-fg transition-colors duration-500 group-hover:text-accent-2 sm:text-7xl lg:text-8xl">
            {label}
          </span>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line-strong text-fg transition duration-500 group-hover:-rotate-45 group-hover:border-fg group-hover:bg-fg group-hover:text-bg sm:h-24 sm:w-24">
            <ArrowRight size={24} />
          </span>
        </span>
        <span aria-hidden className="mt-8 block h-px origin-left scale-x-0 bg-accent transition-transform duration-700 group-hover:scale-x-100" />
      </a>
    </section>
  );
}
