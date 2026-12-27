import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Github, Linkedin, Youtube } from './ui/BrandIcons';
import { useLang } from '../i18n';
import { profile } from '../data/profile';
import { cn } from '../lib/cn';
import { Section } from './ui/Section';
import { Reveal } from './ui/Reveal';
import { ButtonLink } from './ui/Button';

type Status = 'idle' | 'sending' | 'success' | 'error' | 'invalid';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Contact() {
  const { t, l } = useLang();
  const c = t.contact;
  const f = c.form;
  const [status, setStatus] = useState<Status>('idle');

  const channels = [
    profile.email && { icon: Mail, label: c.email, value: profile.email, href: `mailto:${profile.email}` },
    { icon: Linkedin, label: c.linkedin, value: 'Layibé Patalet', href: profile.links.linkedin, external: true },
    { icon: Github, label: c.github, value: 'layibepatalet05', href: profile.links.github, external: true },
    { icon: Youtube, label: c.youtube, value: 'MARVELOUS TECHNOLOGY', href: profile.links.youtube, external: true },
    profile.phone && { icon: Phone, label: c.phone, value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: MapPin, label: c.location, value: l(profile.location) },
  ].filter(Boolean) as { icon: typeof Mail; label: string; value: string; href?: string; external?: boolean }[];

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const subject = String(data.get('subject') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    if (data.get('_gotcha')) return; // honeypot: silently ignore bots
    if (!name || !subject || !message || !EMAIL_RE.test(email)) {
      setStatus('invalid');
      return;
    }

    // No backend configured: open the visitor's email client with a pre-filled message.
    if (!profile.formspreeId) {
      const body = `${message}\n\n— ${name} <${email}>`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  const inputCls =
    'w-full rounded-xl border border-line bg-bg/60 px-4 py-3 text-sm text-fg placeholder:text-faint transition focus:border-accent-2/70 focus:outline-none focus:ring-2 focus:ring-accent-2/20';

  return (
    <Section id="contact" eyebrow={c.eyebrow} title={c.title} lead={c.lead} alt>
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="min-w-0 space-y-3">
          {channels.map(({ icon: Icon, label, value, href, external }) => {
            const inner = (
              <>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line text-accent-2">
                  <Icon size={19} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-faint">{label}</span>
                  <span className="block truncate font-medium text-fg">{value}</span>
                </span>
              </>
            );
            return href ? (
              <a
                key={label}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="card card-hover flex items-center gap-4 p-4"
              >
                {inner}
                {external && <span className="sr-only">{t.common.newTab}</span>}
              </a>
            ) : (
              <div key={label} className="card flex items-center gap-4 p-4">
                {inner}
              </div>
            );
          })}
          {profile.email && (
            <ButtonLink href={`mailto:${profile.email}`} className="mt-2 w-full" icon={<Mail size={16} />}>
              {c.sendEmail}
            </ButtonLink>
          )}
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="card space-y-4 p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-fg">{f.title}</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-muted">{f.name}</span>
                <input name="name" autoComplete="name" required maxLength={100} className={inputCls} />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-muted">{f.email}</span>
                <input name="email" type="email" autoComplete="email" required maxLength={150} className={inputCls} />
              </label>
            </div>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-muted">{f.subject}</span>
              <input name="subject" required maxLength={150} className={inputCls} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-medium text-muted">{f.message}</span>
              <textarea name="message" required rows={5} maxLength={4000} className={cn(inputCls, 'resize-y')} />
            </label>
            {/* Honeypot field, hidden from humans */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

            <div aria-live="polite" className="min-h-5 text-sm">
              {status === 'invalid' && <p className="text-amber-600 dark:text-amber-400">{f.required}</p>}
              {status === 'error' && <p className="text-red-600 dark:text-red-400">{f.error}</p>}
              {status === 'success' && (
                <p className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 size={16} /> {f.success}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-fg px-6 py-3 text-sm font-semibold whitespace-nowrap text-bg transition hover:bg-fg/85 disabled:opacity-60"
              >
                {status === 'sending' ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                {status === 'sending' ? f.sending : f.submit}
              </button>
              {!profile.formspreeId && <p className="text-xs text-faint sm:text-right">{f.mailtoNote}</p>}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
