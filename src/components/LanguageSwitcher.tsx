import { useLang } from '../i18n';
import { cn } from '../lib/cn';

export function LanguageSwitcher() {
  const { lang, setLang, t } = useLang();
  return (
    <div
      role="group"
      aria-label={t.common.switchLanguage}
      className="flex h-9 items-center rounded-lg border border-line bg-surface/60 p-0.5 font-mono text-xs"
    >
      {(['fr', 'en'] as const).map((code) => (
        <button
          key={code}
          type="button"
          lang={code}
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={cn(
            'h-full rounded-md px-2.5 font-semibold transition',
            lang === code ? 'bg-fg text-bg' : 'text-muted hover:text-fg',
          )}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
