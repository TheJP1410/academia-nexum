import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { Icon } from './Icon';

interface Props {
  icono?: string;
  titulo: string;
  descripcion?: ReactNode;
  accion?: ReactNode;
  /** Estilo de error (ej. no se pudo cargar). */
  error?: boolean;
  className?: string;
}

/** Estado vacío o de error de una lista o pantalla. */
export function EmptyState({ icono = 'inbox', titulo, descripcion, accion, error, className }: Props) {
  return (
    <div
      role={error ? 'alert' : undefined}
      className={cn(
        'flex flex-col items-center gap-gutter-sm rounded-lg border border-dashed px-gutter-lg py-section-sm text-center',
        error ? 'border-error/60 bg-error/5' : 'border-outline-light bg-cream',
        className,
      )}
    >
      <Icon nombre={error ? 'error' : icono} className={cn('text-[40px]', error ? 'text-error' : 'text-gold')} />
      <p className="font-title text-title-md text-on-cream">{titulo}</p>
      {descripcion && <div className="max-w-prose text-body-sm text-muted-light">{descripcion}</div>}
      {accion && <div className="mt-gutter-sm">{accion}</div>}
    </div>
  );
}
