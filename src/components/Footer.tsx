import { useEffect, useState } from 'react';
import { ArrowUp, Clock, Mail } from 'lucide-react';
import { Github, Linkedin, Youtube } from './ui/BrandIcons';
import { useLang } from '../i18n';
import { profile } from '../data/profile';
import { NAV_PAGES } from './Navbar';
import { pageHref } from '../lib/router';

/** Live clock in N'Djamena (WAT, UTC+1). */
function LocalClock({ label }: { label: string }) {
  const { lang } = useLang();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const time = new Intl.DateTimeFormat(lang === 'fr' ? 'fr-FR' : 'en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'Africa/Ndjamena',
  }).format(now);
  return (
    <p className="inline-flex items-center gap-1.5 font-mono" title={label}>
      <Clock size={13} className="text-accent-2" />
      <span className="sr-only">{label} :</span>
      <span className="tabular-nums">{time}</span> WAT
    </p>
  );
}

export function Footer() {
  const { t } = useLang();
  const year = new Date().getFullYear();
  const socials = [
    { icon: Linkedin, href: profile.links.linkedin, label: 'LinkedIn' },
    { icon: Github, href: profile.links.github, label: 'GitHub' },
    { icon: Youtube, href: profile.links.youtube, label: 'YouTube' },
    ...(profile.email ? [{ icon: Mail, href: `mailto:${profile.email}`, label: 'Email' }] : []),
  ];

  return (
    <footer className="border-t border-line bg-bg">
      <div className="container-x py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-fg font-display text-sm font-bold text-bg">
                {profile.initials}
              </span>
              <span className="font-display font-semibold text-fg">{profile.displayName}</span>
            </div>
            <p className="mt-3 text-sm text-muted">{t.footer.tagline}</p>
            <ul className="mt-5 flex gap-2">
              {socials.map(({ icon: Icon, href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-line text-muted transition hover:border-accent-2/60 hover:text-accent-2"
                  >
                    <Icon size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 sm:grid-cols-3">
              {NAV_PAGES.map((page) => (
                <li key={page}>
                  <a href={pageHref(page)} className="text-sm text-muted transition hover:text-accent-2">
                    {t.navGroups[page]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {profile.name}. {t.footer.rights}
          </p>
          <div className="flex items-center gap-5">
            <LocalClock label={t.footer.localTime} />
            <a href="#top" className="inline-flex items-center gap-1.5 hover:text-accent-2">
              <ArrowUp size={13} /> {t.common.backToTop}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
