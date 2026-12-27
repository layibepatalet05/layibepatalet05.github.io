import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLang } from '../i18n';
import { useScrolled } from '../hooks/useScrolled';
import { cn } from '../lib/cn';
import { profile } from '../data/profile';
import { PAGE_SECTIONS, pageHref, useRoute, type PageId } from '../lib/router';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeSwitcher } from './ThemeSwitcher';

/** Every section anchor (kept for deep links: #skills opens the Expertise page at that section). */
export const NAV_IDS = Object.values(PAGE_SECTIONS).flat();

/** Pages shown in the main navigation, grouping sections with similar content. */
export const NAV_PAGES = ['profile', 'expertise', 'journey', 'work', 'media', 'contact'] as const satisfies readonly Exclude<PageId, 'home'>[];

export function Navbar() {
  const { t } = useLang();
  const route = useRoute();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the page changes.
  useEffect(() => setOpen(false), [route.page]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={cn(
          'mx-auto max-w-6xl rounded-2xl border transition-all duration-300',
          scrolled || open
            ? 'border-line/80 bg-bg/80 shadow-[0_12px_40px_-20px_rgba(2,8,23,0.55)] backdrop-blur-xl'
            : 'border-transparent bg-transparent',
        )}
      >
        <nav aria-label="Main" className="flex h-14 items-center justify-between gap-4 px-3 sm:px-4">
          <a href={pageHref('home')} className="group flex items-center gap-2.5" aria-label={`${profile.name} — ${t.navGroups.home}`}>
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-fg font-display text-sm font-bold text-bg">
              {profile.initials}
            </span>
            <span className="hidden leading-tight sm:block lg:hidden xl:block">
              <span className="block font-display text-sm font-semibold tracking-wide whitespace-nowrap text-fg">
                {profile.displayName}
              </span>
              <span className="block font-mono text-[10px] tracking-wider text-faint">{t.navTagline}</span>
            </span>
          </a>

          <ul className="hidden items-center gap-0.5 rounded-full border border-line/70 bg-surface/50 p-1 lg:flex">
            {NAV_PAGES.map((page) => {
              const current = route.page === page;
              return (
                <li key={page}>
                  <a
                    href={pageHref(page)}
                    aria-current={current ? 'page' : undefined}
                    className={cn(
                      'relative block rounded-full px-3.5 py-1.5 text-[13px] font-medium transition',
                      current ? 'text-fg' : 'text-muted hover:text-fg',
                    )}
                  >
                    {current && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-0 rounded-full bg-fg/10"
                      />
                    )}
                    <span className="relative">{t.navGroups[page]}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <ThemeSwitcher />
            <button
              type="button"
              className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface/60 text-fg lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.common.closeMenu : t.common.openMenu}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-line/60 lg:hidden"
            >
              <div className="grid grid-cols-2 gap-x-2 gap-y-4 px-2 py-4 sm:grid-cols-3 sm:px-4">
                {NAV_PAGES.map((page) => (
                  <div key={page}>
                    <a
                      href={pageHref(page)}
                      onClick={() => setOpen(false)}
                      aria-current={route.page === page ? 'page' : undefined}
                      className={cn(
                        'block rounded-lg px-3 py-2 font-display text-base font-semibold transition',
                        route.page === page ? 'bg-fg/10 text-fg' : 'text-fg hover:bg-surface',
                      )}
                    >
                      {t.navGroups[page]}
                    </a>
                    {PAGE_SECTIONS[page].length > 1 && (
                      <ul>
                        {PAGE_SECTIONS[page].map((id) => (
                          <li key={id}>
                            <a
                              href={`#${id}`}
                              onClick={() => setOpen(false)}
                              className="block rounded-lg px-3 py-1.5 text-sm text-muted transition hover:bg-surface hover:text-fg"
                            >
                              {t.nav[id as keyof typeof t.nav]}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
