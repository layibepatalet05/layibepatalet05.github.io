import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useLang } from '../i18n';

export function ThemeSwitcher() {
  const { theme, toggle } = useTheme();
  const { t } = useLang();
  const label = theme === 'dark' ? t.common.switchToLight : t.common.switchToDark;
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface/60 text-muted transition hover:border-accent-2/50 hover:text-accent-2"
    >
      {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
