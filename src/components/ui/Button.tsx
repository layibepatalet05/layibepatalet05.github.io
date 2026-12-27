import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost';

const styles: Record<Variant, string> = {
  primary: 'bg-fg text-bg hover:bg-fg/85',
  secondary: 'border border-line-strong text-fg hover:border-fg',
  ghost: 'text-muted hover:text-accent-2',
};

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  icon?: ReactNode;
  external?: boolean;
};

export function ButtonLink({ variant = 'primary', icon, external, className, children, ...rest }: Props) {
  // The magnetic hover effect is applied site-wide by useGlobalMagnetic (App.tsx).
  return (
    <a
      data-cursor="link"
      {...rest}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-[color,background-color,border-color,box-shadow,filter,transform] duration-200 ease-out active:scale-[0.98]',
        styles[variant],
        className,
      )}
    >
      {icon}
      {children}
    </a>
  );
}
