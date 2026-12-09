import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

export interface PropsCampo {
  etiqueta: string;
  /** Mensaje de error (activa aria-invalid). */
  error?: string;
  /** Texto de ayuda debajo del campo. */
  ayuda?: string;
  /** Marca visual de campo obligatorio. */
  obligatorio?: boolean;
}

interface Props extends PropsCampo {
  id: string;
  children: ReactNode;
  className?: string;
}

/** Envoltura de un campo: label siempre visible, ayuda y error asociados con aria-describedby. */
export function Field({ id, etiqueta, error, ayuda, obligatorio, children, className }: Props) {
  return (
    <div className={cn('flex flex-col gap-gutter-xs', className)}>
      <label htmlFor={id} className="font-label text-label-md text-on-cream-dark">
        {etiqueta}
        {obligatorio && (
          <span className="text-error" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>
      {children}
      {ayuda && !error && (
        <p id={`${id}-ayuda`} className="text-body-sm text-muted-light">
          {ayuda}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-body-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}
