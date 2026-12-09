import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { Icon } from './Icon';

export type TonoBadge = 'success' | 'warning' | 'danger' | 'neutral' | 'gold' | 'dark';

const TONOS: Record<TonoBadge, string> = {
  success: 'bg-primary text-on-primary',
  warning: 'bg-gold text-on-gold',
  danger: 'bg-error text-on-error',
  neutral: 'bg-cream border border-outline-light text-muted-light',
  gold: 'border border-gold/60 bg-emerald-glass text-gold',
  dark: 'bg-emerald-deep text-on-emerald-deep',
};

interface Props {
  tono?: TonoBadge;
  icono?: string;
  children: ReactNode;
  className?: string;
}

export function Badge({ tono = 'neutral', icono, children, className }: Props) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-label text-label-sm whitespace-nowrap',
        TONOS[tono],
        className,
      )}
    >
      {icono && <Icon nombre={icono} className="text-[16px]" />}
      {children}
    </span>
  );
}
