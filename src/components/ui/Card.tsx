import type { HTMLAttributes } from 'react';
import { cn } from '../../utils/cn';

export type VarianteCard = 'light' | 'cream' | 'glass';

const VARIANTES: Record<VarianteCard, string> = {
  // Tarjeta sobre fondo crema.
  light: 'bg-cream-dark text-on-cream-dark border border-outline-light shadow-[0_8px_24px_-12px_rgba(11,61,46,0.18)]',
  // Tarjeta clara sobre fondo cream-dark.
  cream: 'bg-cream text-on-cream border border-outline-light',
  // Tarjeta de vidrio sobre fondo oscuro.
  glass: 'bg-emerald-glass/80 text-on-emerald-glass border border-gold/50 backdrop-blur-md',
};

interface Props extends HTMLAttributes<HTMLDivElement> {
  variante?: VarianteCard;
  /** Efecto hover de elevación (tarjetas clicables). */
  interactiva?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const PADDING = { none: '', sm: 'p-gutter-md', md: 'p-5 sm:p-gutter-lg', lg: 'p-7 sm:p-10' };

export function Card({ variante = 'light', interactiva, padding = 'md', className, ...resto }: Props) {
  return (
    <div
      className={cn(
        'rounded-lg',
        VARIANTES[variante],
        PADDING[padding],
        interactiva &&
          'transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-gold',
        className,
      )}
      {...resto}
    />
  );
}
