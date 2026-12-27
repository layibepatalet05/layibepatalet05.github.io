import { ArrowUpRight } from 'lucide-react';
import { useLang } from '../i18n';
import { pageHref, type PageId } from '../lib/router';
import { cn } from '../lib/cn';
import { Section } from './ui/Section';
import { Reveal } from './ui/Reveal';
import { Tilt } from './ui/Tilt';

const ORDER: Exclude<PageId, 'home'>[] = ['profile', 'expertise', 'journey', 'work', 'media', 'contact'];

/** Home page index: one card per page of the site. */
export function ExploreGrid() {
  const { t } = useLang();
  const h = t.home;
  return (
    <Section id="explore" eyebrow={h.exploreEyebrow} title={h.exploreTitle} lead={h.exploreLead} alt>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ORDER.map((page, i) => {
                    return (
            <li key={page}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <Tilt className="h-full">
                  <a
                    href={pageHref(page)}
                    data-cursor="view"
                    data-cursor-label={t.common.open}
                    data-no-magnet
                    className={cn(
                      'card group relative flex h-full sm:min-h-[200px] flex-col overflow-hidden p-6 transition duration-300 hover:border-line-strong',
                      i === 3 && 'lg:col-span-1',
                    )}
                  >
                    <span className="flex items-center justify-between text-sm text-faint">
                      <span>{String(i + 1).padStart(2, '0')}</span>
                      <ArrowUpRight size={18} className="transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
                    </span>
                    <span className="font-editorial mt-auto pt-6 text-3xl sm:pt-10 sm:text-4xl text-fg">{t.pages[page].title}</span>
                    <span className="mt-2 text-sm leading-relaxed text-muted">{t.pages[page].lead}</span>
                  </a>
                </Tilt>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
